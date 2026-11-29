import puppeteer from "puppeteer";
import fs from "fs";
import path from "path";

const brainDir =
  "C:\\Users\\lenovo\\.gemini\\antigravity\\brain\\b979954b-eb2f-4930-9195-b67d87aedb8e";
const BASE_URL = "http://localhost:3000";

async function run() {
  const browser = await puppeteer.launch({
    headless: "new",
    executablePath:
      "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--enable-webgl",
      "--use-gl=angle",
      "--use-angle=default",
    ],
  });

  const page = await browser.newPage();
  const consoleErrors = [];
  page.on("console", (m) => {
    if (m.type() === "error") consoleErrors.push(m.text());
  });

  const widths = [390, 768, 1440, 1920];
  const progressPoints = [
    { p: 0.0, name: "p0" },
    { p: 0.25, name: "p25" },
    { p: 0.5, name: "p50" },
    { p: 0.75, name: "p75" },
    { p: 1.0, name: "p100" },
  ];

  console.log("Starting Phase 2 Visual QA across 4 widths and 5 scroll positions...");

  for (const w of widths) {
    const isMobile = w < 768;
    await page.setViewport({ width: w, height: 900, deviceScaleFactor: isMobile ? 2 : 1 });
    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle2" });
    await page.evaluate(() => {
      sessionStorage.setItem("om_pawar_intro_seen", "true");
    });
    await page.reload({ waitUntil: "networkidle2" });
    await new Promise((r) => setTimeout(r, 600));

    for (const { p, name } of progressPoints) {
      // Scroll to fractional progress
      await page.evaluate((targetProgress) => {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        window.scrollTo({
          top: targetProgress * maxScroll,
          behavior: "instant",
        });
      }, p);

      // Wait for Three.js interpolation & spring damping to settle
      await new Promise((r) => setTimeout(r, 800));

      const filename = `phase2-${w}px-${name}.png`;
      const savePath = path.join(brainDir, filename);
      await page.screenshot({ path: savePath, fullPage: false });
      console.log(`Saved screenshot: ${filename}`);
    }
  }

  // Measure 3D FPS during active scroll on Desktop 1440
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle2" });
  await new Promise((r) => setTimeout(r, 600));

  const scrollFps = await page.evaluate(async () => {
    let frames = 0;
    const start = performance.now();
    let scrolling = true;

    // Simulate active scroll oscillation for 1.5 seconds
    const interval = setInterval(() => {
      window.scrollBy(0, 15);
      if (window.scrollY > 1500) window.scrollTo(0, 0);
    }, 16);

    return await new Promise((resolve) => {
      function tick() {
        frames++;
        const elapsed = performance.now() - start;
        if (elapsed >= 1500) {
          clearInterval(interval);
          resolve(Math.round((frames * 1000) / elapsed));
        } else {
          requestAnimationFrame(tick);
        }
      }
      requestAnimationFrame(tick);
    });
  });

  console.log(`Measured 3D Scroll FPS (Desktop): ${scrollFps} fps`);

  // Measure CWV & Security Headers on production server
  const client = await page.createCDPSession();
  await page.setViewport({ width: 1440, height: 900 });
  const resp = await page.goto(`${BASE_URL}/`, { waitUntil: "load" });
  const metrics = await page.evaluate(() => {
    const nav = performance.getEntriesByType("navigation")[0];
    const paint = performance.getEntriesByType("paint");
    const fcp = Math.round(
      paint.find((p) => p.name === "first-contentful-paint")?.startTime || 0
    );
    return {
      domContentLoaded: Math.round(nav.domContentLoadedEventEnd - nav.startTime),
      loadComplete: Math.round(nav.loadEventEnd - nav.startTime),
      fcp,
    };
  });

  const secHeaders = resp.headers();
  const security = {
    csp: Boolean(secHeaders["content-security-policy"]),
    xContentTypeOptions: secHeaders["x-content-type-options"] || "missing",
    xFrameOptions: secHeaders["x-frame-options"] || "missing",
  };

  console.log("Performance & Security Summary:", JSON.stringify({ metrics, security, scrollFps, consoleErrors }, null, 2));

  await browser.close();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
