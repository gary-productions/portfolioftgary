import puppeteer from "puppeteer";
import path from "path";
import fs from "fs";

const artifactDir = "C:\\Users\\lenovo\\.gemini\\antigravity\\brain\\b979954b-eb2f-4930-9195-b67d87aedb8e";

const bannedKeywords = [
  "ESTD 2026",
  "ESTD",
  "Digital Studio",
  "Philosophical Anchor",
  "Transmission",
  "Commission",
  "FOCUS %",
  "60 FPS",
  "sub-500ms",
  "FCP 364 ms",
  "Console errors 0",
  "[TODO",
];

async function runAudit() {
  const browser = await puppeteer.launch({
    headless: "new",
    executablePath: "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    args: ["--no-sandbox", "--enable-webgl", "--use-gl=angle"],
  });

  const page = await browser.newPage();
  const consoleMessages = [];

  page.on("console", (msg) => {
    const text = msg.text();
    if (msg.type() === "error" || msg.type() === "warn") {
      consoleMessages.push({ type: msg.type(), text });
    }
  });

  console.log("=== 1. AUDITING INTRO GATE & HOME LOAD ===");
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle2" });

  // 1. Capture Intro Gate
  const introScreenshot = path.join(artifactDir, "v2-intro-gate.png");
  await page.screenshot({ path: introScreenshot, fullPage: false });
  console.log(`Saved: ${introScreenshot}`);

  // Dismiss Intro Gate by pressing Enter
  await page.keyboard.press("Enter");
  await new Promise((r) => setTimeout(r, 1200));

  // 2. Measure Core Web Vitals & Navigation Timings on Home
  const homeMetrics = await page.evaluate(() => {
    const nav = performance.getEntriesByType("navigation")[0];
    const paint = performance.getEntriesByType("paint");
    const fcp = paint.find((p) => p.name === "first-contentful-paint")?.startTime || 0;

    const headings = {
      h1: Array.from(document.querySelectorAll("h1")).map((h) => h.innerText.trim()),
      h2: Array.from(document.querySelectorAll("h2")).map((h) => h.innerText.trim()),
      h3: Array.from(document.querySelectorAll("h3")).map((h) => h.innerText.trim()),
    };

    const textContent = document.body.innerText;

    return {
      domContentLoaded: Math.round(nav.domContentLoadedEventEnd - nav.startTime),
      loadComplete: Math.round(nav.loadEventEnd - nav.startTime),
      fcp: Math.round(fcp),
      headings,
      fullText: textContent,
    };
  });

  console.log("Home Metrics:", JSON.stringify({
    domContentLoaded: homeMetrics.domContentLoaded,
    loadComplete: homeMetrics.loadComplete,
    fcp: homeMetrics.fcp,
    h1: homeMetrics.headings.h1,
  }, null, 2));

  // Verify Banned Keywords on Home
  console.log("\n=== 2. SCANNING LIVE DOM FOR BANNED KEYWORDS ===");
  const violations = [];
  bannedKeywords.forEach((kw) => {
    if (homeMetrics.fullText.includes(kw)) {
      violations.push(kw);
    }
  });

  if (violations.length > 0) {
    console.error("[FAIL] Found banned strings in live DOM:", violations);
  } else {
    console.log("[PASS] Zero banned strings found in live DOM.");
  }

  // 3. Test Chapter Index Overlay
  console.log("\n=== 3. CAPTURING INDEX OVERLAY & OVERVIEW TOGGLE ===");
  const indexButton = await page.$("button[aria-label='Toggle Chapter Index Overlay']");
  if (indexButton) {
    await indexButton.click();
    await new Promise((r) => setTimeout(r, 500));
    const indexScreenshot = path.join(artifactDir, "v2-index-overlay.png");
    await page.screenshot({ path: indexScreenshot, fullPage: false });
    console.log(`Saved: ${indexScreenshot}`);
    await page.keyboard.press("Escape");
    await new Promise((r) => setTimeout(r, 500));
  }

  // Scroll to Chapter 2 (Work) and toggle Overview
  await page.evaluate(() => {
    const el = document.getElementById("work");
    if (el) el.scrollIntoView({ behavior: "instant" });
  });
  await new Promise((r) => setTimeout(r, 800));

  const overviewButton = await page.$("button[aria-label='All Three Projects Overview']");
  if (overviewButton) {
    await overviewButton.click();
    await new Promise((r) => setTimeout(r, 400));
    const overviewScreenshot = path.join(artifactDir, "v2-project-overview.png");
    await page.screenshot({ path: overviewScreenshot, fullPage: false });
    console.log(`Saved: ${overviewScreenshot}`);
  }

  // 4. Measure Scroll FPS Across 4 Viewports & Capture 20 Keyframes
  console.log("\n=== 4. MULTI-VIEWPORT SCROLL STOPS CAPTURE ===");
  const viewports = [
    { width: 390, height: 844, name: "390px" },
    { width: 768, height: 1024, name: "768px" },
    { width: 1440, height: 900, name: "1440px" },
    { width: 1920, height: 1080, name: "1920px" },
  ];

  const scrollPoints = [
    { label: "p0", fraction: 0.0 },
    { label: "p25", fraction: 0.25 },
    { label: "p50", fraction: 0.50 },
    { label: "p75", fraction: 0.75 },
    { label: "p100", fraction: 1.0 },
  ];

  for (const vp of viewports) {
    await page.setViewport({ width: vp.width, height: vp.height });
    await page.evaluate(() => window.scrollTo(0, 0));
    await new Promise((r) => setTimeout(r, 500));

    const maxScroll = await page.evaluate(
      () => document.documentElement.scrollHeight - window.innerHeight
    );

    for (const sp of scrollPoints) {
      const scrollY = Math.round(maxScroll * sp.fraction);
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), scrollY);
      await new Promise((r) => setTimeout(r, 350));

      const filename = `v2-${vp.name}-${sp.label}.png`;
      const outPath = path.join(artifactDir, filename);
      await page.screenshot({ path: outPath, fullPage: false });
      console.log(`Saved: ${filename}`);
    }
  }

  // 5. Measure Desktop Scroll FPS under continuous scroll
  console.log("\n=== 5. MEASURING REAL SCROLL FPS ===");
  await page.setViewport({ width: 1920, height: 1080 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 500));

  const fpsMetrics = await page.evaluate(async () => {
    let frames = 0;
    const start = performance.now();
    let animId;

    function count() {
      frames++;
      animId = requestAnimationFrame(count);
    }
    animId = requestAnimationFrame(count);

    // Continuous smooth scroll loop over 2.5 seconds
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const scrollStart = performance.now();
    const duration = 2500;

    await new Promise((resolve) => {
      function step(now) {
        const elapsed = now - scrollStart;
        const progress = Math.min(1, elapsed / duration);
        window.scrollTo(0, maxScroll * progress);
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          resolve();
        }
      }
      requestAnimationFrame(step);
    });

    cancelAnimationFrame(animId);
    const totalTime = (performance.now() - start) / 1000;
    return {
      fps: Math.round(frames / totalTime),
      frames,
      seconds: totalTime.toFixed(2),
    };
  });

  console.log("Measured Desktop Scroll FPS:", fpsMetrics);

  // 6. Test Case Study Page
  console.log("\n=== 6. CASE STUDY ROUTE AUDIT (/projects/roar-extreme) ===");
  await page.goto("http://localhost:3000/projects/roar-extreme", { waitUntil: "networkidle2" });
  const caseStudyMetrics = await page.evaluate(() => {
    const nav = performance.getEntriesByType("navigation")[0];
    const paint = performance.getEntriesByType("paint");
    const fcp = paint.find((p) => p.name === "first-contentful-paint")?.startTime || 0;

    return {
      h1: document.querySelector("h1")?.innerText.trim(),
      fcp: Math.round(fcp),
      loadComplete: Math.round(nav.loadEventEnd - nav.startTime),
      hasDeadLinks: Array.from(document.querySelectorAll("a")).some(
        (a) => a.getAttribute("href") === "#"
      ),
    };
  });

  const caseStudyScreenshot = path.join(artifactDir, "v2-casestudy-roar.png");
  await page.screenshot({ path: caseStudyScreenshot, fullPage: false });
  console.log(`Saved: ${caseStudyScreenshot}`);
  console.log("Case Study Metrics:", caseStudyMetrics);

  console.log("\n=== 7. CONSOLE HEALTH CHECK ===");
  console.log(`Errors/Warnings logged: ${consoleMessages.length}`);
  if (consoleMessages.length > 0) {
    consoleMessages.forEach((m) => console.log(`[${m.type}] ${m.text}`));
  }

  await browser.close();
  console.log("\n=== AUDIT COMPLETE ===");
}

runAudit().catch(console.error);
