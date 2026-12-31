import { spawn } from "node:child_process";
import { chromium } from "playwright-core";

const PORT = 3123;
const BASE = `http://127.0.0.1:${PORT}`;

const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)], {
  stdio: ["ignore", "pipe", "pipe"],
  env: { ...process.env, NODE_ENV: "production" },
});

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(BASE);
      if (res.ok) return;
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 400));
  }
  throw new Error("Server did not start");
}

const browser = await chromium.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
  args: ["--no-sandbox"],
});

const problems = [];

try {
  await waitForServer();
  const widths = [360, 768, 1024, 1440];
  const themes = ["light", "dark"];

  for (const width of widths) {
    for (const theme of themes) {
      const context = await browser.newContext({
        viewport: { width, height: 900 },
        colorScheme: theme,
        reducedMotion: theme === "dark" ? "reduce" : "no-preference",
      });
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (msg) => {
        if (msg.type() === "error") errors.push(msg.text());
      });
      page.on("response", (res) => {
        if (res.url().includes("/_next/image") && !res.ok()) {
          errors.push(`image ${res.status()} ${res.url()}`);
        }
      });

      await page.goto(BASE, { waitUntil: "networkidle" });
      await page.evaluate(async () => {
        await document.fonts.ready;
        for (let y = 0; y <= document.body.scrollHeight; y += 600) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 40));
        }
        window.scrollTo(0, 0);
        for (const img of document.images) img.loading = "eager";
        await Promise.all([...document.images].map((img) => img.decode().catch(() => {})));
      });
      await page.waitForLoadState("networkidle");

      const metrics = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        bg: getComputedStyle(document.body).backgroundColor,
        isDark: document.documentElement.classList.contains("dark"),
        h1: document.querySelector("h1")?.textContent?.trim(),
        images: [...document.images].filter((img) => img.naturalWidth === 0).map((img) => img.currentSrc || img.src),
      }));

      const expectedBg = theme === "dark" ? "rgb(11, 15, 25)" : "rgb(247, 248, 252)";
      if (metrics.scrollWidth > metrics.innerWidth) {
        const offenders = await page.evaluate(() =>
          [...document.querySelectorAll("*")]
            .map((el) => ({
              tag: el.tagName,
              cls: String(el.className?.baseVal ?? el.className ?? "").slice(0, 90),
              right: Math.round(el.getBoundingClientRect().right),
            }))
            .filter((item) => item.right > window.innerWidth + 0.5)
            .sort((a, b) => b.right - a.right)
            .slice(0, 8)
        );
        problems.push(`${width}px ${theme}: horizontal overflow ${metrics.scrollWidth} > ${metrics.innerWidth} :: ${JSON.stringify(offenders)}`);
      }
      if (metrics.bg !== expectedBg) {
        problems.push(`${width}px ${theme}: bg ${metrics.bg} expected ${expectedBg}`);
      }
      if (metrics.isDark !== (theme === "dark")) {
        problems.push(`${width}px ${theme}: dark class ${metrics.isDark}`);
      }
      if (metrics.images.length) {
        problems.push(`${width}px ${theme}: broken images ${metrics.images.join(", ")}`);
      }
      if (errors.length) {
        problems.push(`${width}px ${theme}: console errors ${errors.join(" | ")}`);
      }

      const setOrbitRate = (rate) =>
        page.evaluate((r) => {
          document.querySelectorAll(".orbit-ring, .orbit-counter, .radar-sweep").forEach((el) => {
            el.getAnimations().forEach((a) => {
              a.playbackRate = r;
            });
          });
        }, rate);

      if (width === 1440 && theme === "light") {
        const orbitAnim = await page.evaluate(() => {
          const el = document.querySelector(".orbit-ring");
          return el ? getComputedStyle(el).animationName : "none";
        });
        if (orbitAnim === "none") problems.push("Hero orbit animation not running");

        const wireCount = await page.locator(".thunder-wire").count();
        if (wireCount !== 13) problems.push(`Hero thunderwires expected 13, got ${wireCount}`);
        const wireVisibility = await page.evaluate(() => {
          const el = document.querySelector(".thunder-wire-base");
          return el ? { opacity: getComputedStyle(el).strokeOpacity, width: getComputedStyle(el).strokeWidth } : null;
        });
        if (!wireVisibility || wireVisibility.opacity === "0") problems.push("Hero thunderwire base not visible");
        const wireLengths = await page.evaluate(() => ({
          outer: document.querySelector(".orbit-ring:not(.orbit-ring--reverse) .thunder-wire-base")?.getTotalLength() ?? 0,
          inner: document.querySelector(".orbit-ring--reverse .thunder-wire-base")?.getTotalLength() ?? 0,
          outerNodes: document.querySelectorAll(".orbit-ring:not(.orbit-ring--reverse) .orbit-node").length,
          innerNodes: document.querySelectorAll(".orbit-ring--reverse .orbit-node").length,
        }));
        if (wireLengths.outerNodes !== 9 || wireLengths.innerNodes !== 4) problems.push(`Orbit split wrong: ${JSON.stringify(wireLengths)}`);
        if (!(wireLengths.inner < wireLengths.outer * 0.65)) problems.push(`Inner wire not shorter than outer: ${JSON.stringify(wireLengths)}`);
        const ringSizes = await page.evaluate(() => {
          const outer = document.querySelector(".orbit-ring--outer");
          const inner = document.querySelector(".orbit-ring--inner");
          return { outer: outer?.offsetWidth ?? 0, inner: inner?.offsetWidth ?? 0 };
        });
        if (!(ringSizes.inner < ringSizes.outer * 0.6)) problems.push(`Skills orbit not inside projects orbit: ${JSON.stringify(ringSizes)}`);
        await setOrbitRate(0);
        await page.waitForTimeout(100);
        const wireGaps = await page.evaluate(() =>
          [".orbit-ring--outer", ".orbit-ring--inner"].map((ring) => {
            const slot = document.querySelector(`${ring} .orbit-slot`);
            const path = slot?.querySelector(".thunder-wire-base");
            const node = slot?.querySelector(".orbit-node");
            if (!path || !node || !path.getScreenCTM()) return null;
            const end = path.getPointAtLength(path.getTotalLength());
            const pt = new DOMPoint(end.x, end.y).matrixTransform(path.getScreenCTM());
            const rect = node.getBoundingClientRect();
            return Math.hypot(pt.x - (rect.left + rect.width / 2), pt.y - (rect.top + rect.height / 2));
          })
        );
        if (wireGaps.some((gap) => gap === null || gap > 22)) problems.push(`Thunderwire does not reach node: ${JSON.stringify(wireGaps)}`);

        await page.locator(".orbit-stage").hover({ position: { x: 220, y: 220 } });
        await page.waitForTimeout(150);
        const hoverRate = await page.evaluate(() => document.querySelector(".orbit-ring")?.getAnimations()[0]?.playbackRate);
        if (hoverRate === undefined || hoverRate > 0.5) problems.push(`Hover did not slow orbit: rate=${hoverRate}`);
        await page.mouse.move(0, 0);
        await page.waitForTimeout(150);
        const normalRate = await page.evaluate(() => document.querySelector(".orbit-ring")?.getAnimations()[0]?.playbackRate);
        if (normalRate !== 1) problems.push(`Orbit did not resume normal speed: rate=${normalRate}`);

        const assetChecks = await page.evaluate(() => ({
          resumeLinks: [...document.querySelectorAll('a[href="/Ashish_V_Rathod_Fullstack_Developer.pdf"]')].length,
          favicon: document.querySelector('link[rel~="icon"]')?.getAttribute("href") ?? null,
          navLogo: document.querySelector('header img[alt="Ashish V Rathod"]')?.naturalWidth ?? 0,
          certificateImages: document.querySelectorAll('#certificates img').length,
          compactThumbs: document.querySelectorAll('#more img').length,
          compactLiveLinks: [...document.querySelectorAll('#more a[target="_blank"]')].map((a) => a.getAttribute("href")),
        }));
        if (assetChecks.resumeLinks < 2) problems.push(`Resume links expected >=2, got ${assetChecks.resumeLinks}`);
        if (!assetChecks.favicon?.includes("favicon.ico")) problems.push(`Favicon missing: ${assetChecks.favicon}`);
        if (!assetChecks.navLogo) problems.push("Nav logo did not load");
        if (assetChecks.certificateImages < 14) problems.push(`Certificate images expected >=14, got ${assetChecks.certificateImages}`);
        if (assetChecks.compactThumbs < 12) problems.push(`Compact project thumbnails expected >=12, got ${assetChecks.compactThumbs}`);
        if (assetChecks.compactLiveLinks.length < 4) problems.push(`Compact live links expected >=4, got ${assetChecks.compactLiveLinks.length}`);
        const resumeRes = await page.request.get(`${BASE}/Ashish_V_Rathod_Fullstack_Developer.pdf`);
        if (!resumeRes.ok()) problems.push(`Resume PDF status ${resumeRes.status()}`);

        const externalLinks = await page.evaluate(() =>
          [...document.querySelectorAll('#top a[target="_blank"]')].map((a) => a.getAttribute("href"))
        );
        const expectedLinks = [
          "https://shravani-pujar-portfolio.vercel.app/",
          "https://www.krunalsolanki.in/",
          "https://advtwebsite.vercel.app/",
          "https://www.tesiafoods.com/",
        ];
        for (const url of expectedLinks) {
          if (!externalLinks.includes(url)) problems.push(`Hero external portfolio link missing: ${url}`);
        }

        const skillNode = page.locator('#top a[href="#skills"]:visible').filter({ hasText: "Backend" }).first();
        await skillNode.evaluate((el) => el.dispatchEvent(new MouseEvent("mouseover", { bubbles: true })));
        await page.waitForTimeout(100);
        if (!(await page.locator(".thunder-wire.is-live").count())) problems.push("Thunderwire did not light up on hover");
        await setOrbitRate(0);
        await skillNode.click();
        await page.waitForTimeout(300);
        const selectedFilter = await page.locator('#skills button[aria-pressed="true"]').innerText();
        if (!selectedFilter.includes("Backend")) problems.push(`Hero skill link did not set filter: ${selectedFilter}`);
        const skillCount = await page.locator("#skills li").count();
        if (skillCount < 16) problems.push(`Skills backend filter count low: ${skillCount}`);

        await page.goto(BASE, { waitUntil: "networkidle" });
        await setOrbitRate(0);
        await page.getByRole("button", { name: /View React.js from Infosys/ }).click();
        await page.waitForTimeout(250);
        if (!(await page.getByRole("dialog").isVisible())) problems.push("Certificate lightbox did not open");
        const certImage = await page.locator('[role="dialog"] img').first().evaluate((img) => img.naturalWidth);
        if (!certImage) problems.push("Certificate image did not load in lightbox");
        await page.keyboard.press("Escape");
        await page.waitForTimeout(700);
        if (await page.getByRole("dialog").count()) problems.push("Certificate lightbox did not close");

        await setOrbitRate(0);
        await page.locator("#top").getByRole("link", { name: "Open Quik CV case study" }).first().click();
        try {
          await page.waitForURL("**/projects/quik-cv", { timeout: 8000 });
        } catch {
          problems.push(`Project node click did not navigate; url=${page.url()}`);
        }
        await page.locator('main h1:has-text("Quik CV")').waitFor();
        const detailTitle = await page.locator("main h1").first().innerText();
        if (detailTitle !== "Quik CV") problems.push("Detail view did not load");
        const galleryCount = await page.locator('[role="dialog"]').count();
        const galleryImages = await page.locator("main img").count();
        if (galleryImages < 9) problems.push(`Quik CV gallery images expected >=9, got ${galleryImages}`);
        if (galleryCount > 0) problems.push("Unexpected dialog on detail page");
        await page.goto(BASE, { waitUntil: "networkidle" });
      }

      if (width === 360 && theme === "light") {
        await page.getByRole("button", { name: "Open menu" }).click();
        if (!(await page.locator("#mobile-menu").isVisible())) problems.push("Mobile menu did not open");
        await page.getByRole("button", { name: "Close menu" }).click();
      }

      if (width === 1440 && theme === "dark") {
        const motions = await page.evaluate(() =>
          [".orbit-ring", ".radar-sweep", ".aurora-orb", ".shimmer-text", ".thunder-wire-surge"].map((selector) => {
            const el = document.querySelector(selector);
            return el ? getComputedStyle(el).animationName : "none";
          })
        );
        if (motions.some((name) => name !== "none")) problems.push(`Reduced motion animations active: ${JSON.stringify(motions)}`);
        await setOrbitRate(0);
        await page.locator('#top a[href="#skills"]:visible').filter({ hasText: "Database" }).first().click();
        await page.waitForTimeout(300);
        const selectedFilter = await page.locator('#skills button[aria-pressed="true"]').innerText();
        if (!selectedFilter.includes("Database")) problems.push(`Reduced motion skill link failed: ${selectedFilter}`);
        const bgAfter = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
        if (bgAfter !== "rgb(11, 15, 25)") problems.push("Theme toggle / reduced bg mismatch");
      }

      console.log(`${width}px ${theme}: scrollWidth=${metrics.scrollWidth} bg=${metrics.bg} dark=${metrics.isDark}`);
      await context.close();
    }
  }

  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await page.waitForTimeout(150);
  const toggledDark = await page.evaluate(() => document.documentElement.classList.contains("dark"));
  await page.reload({ waitUntil: "networkidle" });
  const persistedDark = await page.evaluate(() => document.documentElement.classList.contains("dark"));
  if (!toggledDark || !persistedDark) problems.push(`Theme toggle/persistence failed: ${toggledDark}/${persistedDark}`);
  console.log(`Theme toggle: dark=${toggledDark} persisted=${persistedDark}`);
  await ctx.close();
} finally {
  await browser.close();
  server.kill("SIGTERM");
}

if (problems.length) {
  console.error("PROBLEMS:\n" + problems.join("\n"));
  process.exit(1);
}
console.log("ALL CHECKS PASSED");
