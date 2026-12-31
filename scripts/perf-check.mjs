import { spawn } from "node:child_process";
import { chromium } from "playwright-core";

const srv = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", "3131"], { stdio: "ignore" });
for (let i = 0; i < 40; i++) {
  try { const r = await fetch("http://127.0.0.1:3131"); if (r.ok) break; } catch {}
  await new Promise((r) => setTimeout(r, 300));
}
const b = await chromium.launch({ executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", headless: true, args: ["--no-sandbox"] });
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const p = await ctx.newPage();
await p.addInitScript(() => {
  window.__lcp = 0;
  window.__cls = 0;
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) window.__lcp = entry.startTime;
  }).observe({ type: "largest-contentful-paint", buffered: true });
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__cls += entry.value;
  }).observe({ type: "layout-shift", buffered: true });
});
await p.goto("http://127.0.0.1:3131", { waitUntil: "networkidle" });
await p.waitForTimeout(1500);
const res = await p.evaluate(() => ({
  lcp: Math.round(window.__lcp),
  cls: Number(window.__cls.toFixed(4)),
  fcp: Math.round(performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? 0),
  tbtScripts: performance.getEntriesByType("resource").filter((r) => r.initiatorType === "script").length,
}));
console.log(JSON.stringify(res));
await b.close();
srv.kill("SIGTERM");
