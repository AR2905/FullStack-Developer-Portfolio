import { spawn } from "node:child_process";
import { chromium } from "playwright-core";
const SITE = "https://ashish-rathod-portfolio.vercel.app";
const PROFILE_NAME = "Ashish V Rathod";
const LINKEDIN = "https://www.linkedin.com/in/ashish-v-rathod/";
const GITHUB = "https://github.com/AR2905";
const SLUGS = ["quik-cv", "xp-connect", "vfc", "hire-track", "halal-beats"];

const PORT = 3140;
const BASE = `http://127.0.0.1:${PORT}`;
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)], {
  stdio: "ignore",
  env: { ...process.env, NODE_ENV: "production" },
});

const problems = [];
let browser;

function getMeta(html, attr, value) {
  const pattern = new RegExp(`<meta[^>]+${attr}="${value}"[^>]+content="([^"]*)"`, "i");
  const found = html.match(pattern);
  return found ? decodeHtml(found[1]) : null;
}

function decodeHtml(value) {
  return value.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;/g, "'");
}

function ldGraph(html) {
  return [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap((match) => {
    try {
      const parsed = JSON.parse(match[1]);
      return parsed["@graph"] ?? [parsed];
    } catch {
      problems.push(`Invalid JSON-LD: ${match[1].slice(0, 80)}`);
      return [];
    }
  });
}

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(BASE)).ok) return; } catch {}
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error("Server did not start");
}

try {
  await waitForServer();
  browser = await chromium.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: true,
    args: ["--no-sandbox"],
  });

  const paths = ["/", ...SLUGS.map((slug) => `/projects/${slug}`)];
  const titles = new Set();
  const descriptions = new Set();
  const expectedUrls = [SITE, ...SLUGS.map((slug) => `${SITE}/projects/${slug}`)];

  for (const path of paths) {
    const res = await fetch(`${BASE}${path}`);
    if (!res.ok) problems.push(`${path}: status ${res.status}`);
    const html = await res.text();
    const canonical = path === "/" ? SITE : `${SITE}${path}`;
    const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? null;
    const description = getMeta(html, "name", "description");
    const linkCanonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? null;
    const ogTitle = getMeta(html, "property", "og:title");
    const ogDescription = getMeta(html, "property", "og:description");
    const ogImage = getMeta(html, "property", "og:image");
    const twitterCard = getMeta(html, "name", "twitter:card");
    const twitterImage = getMeta(html, "name", "twitter:image");
    const robots = getMeta(html, "name", "robots");

    if (!title || title.length < 20 || title.length > 100) problems.push(`${path}: bad title ${title}`);
    if (titles.has(title)) problems.push(`${path}: duplicate title ${title}`);
    titles.add(title);
    if (!description || description.length < 80 || description.length > 220) problems.push(`${path}: bad description ${description}`);
    if (descriptions.has(description)) problems.push(`${path}: duplicate description`);
    descriptions.add(description);
    if (linkCanonical !== canonical) problems.push(`${path}: canonical ${linkCanonical} expected ${canonical}`);
    if (!ogTitle || !ogDescription || !ogImage) problems.push(`${path}: incomplete Open Graph metadata`);
    if (path === "/" && ogImage !== `${SITE}/og.png`) problems.push(`${path}: expected /og.png OG image, got ${ogImage}`);
    if (ogImage && twitterImage !== ogImage) problems.push(`${path}: OG/Twitter image mismatch`);
    if (twitterCard !== "summary_large_image" || !twitterImage) problems.push(`${path}: incomplete Twitter card`);
    if (robots?.toLowerCase().includes("noindex")) problems.push(`${path}: accidental noindex`);

    const graph = ldGraph(html);
    const types = graph.map((item) => item["@type"]);
    if (path === "/") {
      for (const type of ["Person", "WebSite", "ProfilePage"]) {
        if (!types.includes(type)) problems.push(`${path}: missing ${type} schema`);
      }
      const person = graph.find((item) => item["@type"] === "Person");
      if (person?.name !== PROFILE_NAME) problems.push(`${path}: Person name mismatch`);
      if (!person?.sameAs?.includes(LINKEDIN) || !person?.sameAs?.includes(GITHUB)) {
        problems.push(`${path}: Person sameAs incomplete`);
      }
      if (person?.image !== ogImage) problems.push(`${path}: Person image mismatch`);
    } else {
      for (const type of ["CreativeWork", "BreadcrumbList"]) {
        if (!types.includes(type)) problems.push(`${path}: missing ${type} schema`);
      }
      const work = graph.find((item) => item["@type"] === "CreativeWork");
      if (work?.url !== canonical) problems.push(`${path}: CreativeWork url mismatch`);
      const crumbs = graph.find((item) => item["@type"] === "BreadcrumbList");
      if (crumbs?.itemListElement?.length !== 3) problems.push(`${path}: BreadcrumbList not 3 items`);
    }

    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const errors = [];
    page.on("response", (res) => {
      if (res.url().includes("/_next/image") && !res.ok()) errors.push(`image ${res.status()} ${res.url()}`);
    });
    await page.goto(`${BASE}${path}`, { waitUntil: "networkidle" });
    await page.evaluate(async () => {
      for (const img of document.images) img.loading = "eager";
      await Promise.all([...document.images].map((img) => img.decode().catch(() => {})));
    });
    const dom = await page.evaluate(() => ({
      h1: document.querySelectorAll("h1").length,
      broken: [...document.images].filter((img) => img.naturalWidth === 0).map((img) => img.currentSrc || img.src),
      internal: [...new Set([...document.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute("href").split("#")[0]))],
      altMissing: [...document.images].filter((img) => !img.hasAttribute("alt")).length,
    }));
    if (dom.h1 !== 1) problems.push(`${path}: expected 1 H1, got ${dom.h1}`);
    if (dom.broken.length) problems.push(`${path}: broken images ${dom.broken.join(", ")}`);
    if (dom.altMissing) problems.push(`${path}: ${dom.altMissing} images missing alt`);
    if (errors.length) problems.push(`${path}: ${errors.join(" | ")}`);
    if (path === "/") {
      for (const href of dom.internal) {
        const linkRes = await fetch(`${BASE}${href}`, { redirect: "manual" });
        if (linkRes.status >= 400) problems.push(`${path}: broken internal link ${href} (${linkRes.status})`);
      }
    }
    await page.close();
  }

  const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
  const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (sitemapUrls.length !== expectedUrls.length) problems.push(`Sitemap URL count ${sitemapUrls.length} expected ${expectedUrls.length}`);
  for (const url of expectedUrls) {
    if (!sitemapUrls.includes(url)) problems.push(`Sitemap missing ${url}`);
  }

  const robots = await (await fetch(`${BASE}/robots.txt`)).text();
  if (!robots.includes("User-Agent: *") || !robots.includes("Allow: /")) problems.push("Robots.txt missing allow rules");
  if (!robots.includes(`${SITE}/sitemap.xml`)) problems.push("Robots.txt missing sitemap URL");

  const resumeHref = "/Ashish_V_Rathod_Fullstack_Developer.pdf";
  for (const [source, destination] of [["/resume", resumeHref], ["/cv", resumeHref], ["/projects/quikcv", "/projects/quik-cv"]]) {
    const res = await fetch(`${BASE}${source}`, { redirect: "manual" });
    if (res.status !== 308 && res.status !== 301) problems.push(`Redirect ${source}: status ${res.status}`);
    if (!res.headers.get("location")?.endsWith(destination)) problems.push(`Redirect ${source}: wrong destination ${res.headers.get("location")}`);
  }

  const ogRes = await fetch(`${BASE}/og.png`);
  const faviconRes = await fetch(`${BASE}/favicon.ico`);
  if (!ogRes.ok) problems.push(`og.png status ${ogRes.status}`);
  if (!faviconRes.ok) problems.push(`favicon.ico status ${faviconRes.status}`);

  if (problems.length) {
    console.log("SEO PROBLEMS:");
    for (const problem of problems) console.log(`- ${problem}`);
    process.exitCode = 1;
  } else {
    console.log(`SEO CHECKS PASSED (${paths.length} pages, ${sitemapUrls.length} sitemap URLs)`);
  }
} finally {
  if (browser) await browser.close();
  server.kill("SIGTERM");
}
