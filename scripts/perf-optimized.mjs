import puppeteer from "puppeteer";
import fs from "fs";
import path from "path";

const artifactDir = "C:\\Users\\lenovo\\.gemini\\antigravity\\brain\\b979954b-eb2f-4930-9195-b67d87aedb8e";

// Network presets for CDP
const NETWORK_PRESETS = {
  unthrottled: undefined,
  slow4G: {
    offline: false,
    downloadThroughput: (500 * 1024) / 8, // 500 kbps
    uploadThroughput: (500 * 1024) / 8,
    latency: 400,
  },
  fast3G: {
    offline: false,
    downloadThroughput: (1.5 * 1024 * 1024) / 8, // 1.5 Mbps
    uploadThroughput: (750 * 1024) / 8,
    latency: 150,
  },
};

const PROFILES = [
  {
    name: "Desktop Unthrottled",
    key: "desktop",
    width: 1920,
    height: 1080,
    dpr: 1.0,
    cpuThrottle: 1,
    network: "unthrottled",
    tierParam: "high",
  },
  {
    name: "Mid Mobile (390px, 4x CPU, Fast 3G)",
    key: "mid-mobile",
    width: 390,
    height: 844,
    dpr: 2.0,
    cpuThrottle: 4,
    network: "fast3G",
    tierParam: "medium",
  },
  {
    name: "Low Mobile (360px, 6x CPU, Slow 4G)",
    key: "low-mobile",
    width: 360,
    height: 640,
    dpr: 1.5,
    cpuThrottle: 6,
    network: "slow4G",
    tierParam: "low",
  },
];

function calculatePercentiles(arr) {
  if (!arr.length) return { p50: 0, p95: 0, p99: 0, max: 0, over50ms: 0 };
  const sorted = [...arr].sort((a, b) => a - b);
  const p50 = sorted[Math.floor(sorted.length * 0.5)];
  const p95 = sorted[Math.floor(sorted.length * 0.95)];
  const p99 = sorted[Math.floor(sorted.length * 0.99)];
  const max = sorted[sorted.length - 1];
  const over50ms = sorted.filter((f) => f > 50).length;
  return {
    p50: Number(p50.toFixed(2)),
    p95: Number(p95.toFixed(2)),
    p99: Number(p99.toFixed(2)),
    max: Number(max.toFixed(2)),
    over50ms,
    totalFrames: sorted.length,
  };
}

async function runProfile(browser, profile) {
  console.log(`\n========================================`);
  console.log(`RUNNING PROFILE: ${profile.name}`);
  console.log(`========================================`);

  const page = await browser.newPage();
  const client = await page.createCDPSession();

  // 1. Emulate Viewport & Device Scale
  await page.setViewport({
    width: profile.width,
    height: profile.height,
    deviceScaleFactor: profile.dpr,
    isMobile: profile.key !== "desktop",
  });

  // 2. Emulate CPU & Network Throttling via CDP
  if (profile.cpuThrottle > 1) {
    await client.send("Emulation.setCPUThrottlingRate", { rate: profile.cpuThrottle });
    console.log(`- CPU Throttle applied: ${profile.cpuThrottle}x`);
  }

  if (profile.network && NETWORK_PRESETS[profile.network]) {
    await client.send("Network.emulateNetworkConditions", NETWORK_PRESETS[profile.network]);
    console.log(`- Network Condition applied: ${profile.network}`);
  }

  // 3. Navigate & Wait for Scene
  const startTime = Date.now();
  const targetUrl = `http://localhost:3000?quality=${profile.tierParam}`;
  console.log(`- Navigating to: ${targetUrl}`);
  await page.goto(targetUrl, { waitUntil: "domcontentloaded", timeout: 45000 });
  await new Promise((r) => setTimeout(r, 1500));

  // Dismiss IntroGate if present
  try {
    const enterBtn = await page.$("button");
    if (enterBtn) {
      await enterBtn.click();
      console.log("- Dismissed IntroGate overlay");
      await new Promise((r) => setTimeout(r, 1200));
    }
  } catch {}

  // 4. Extract Performance Timeline Metrics (FCP, Long Tasks)
  const perfMetrics = await page.evaluate(() => {
    const entries = performance.getEntriesByType("paint");
    const fcpEntry = entries.find((e) => e.name === "first-contentful-paint");
    const fcp = fcpEntry ? fcpEntry.startTime : 0;

    let longTasks = [];
    if ("PerformanceObserver" in window) {
      const observerEntries = performance.getEntriesByType("longtask");
      longTasks = observerEntries.map((e) => ({
        duration: e.duration,
        startTime: e.startTime,
      }));
    }

    return {
      fcp: Math.round(fcp),
      longTasks,
    };
  });

  console.log(`- FCP: ${perfMetrics.fcp} ms`);
  console.log(`- Long Tasks: ${perfMetrics.longTasks.length}`);

  // 5. Setup CDP rAF Tracer for Frame Times during Scroll
  await page.evaluate(() => {
    window.__frameTimes = [];
    let lastTime = performance.now();
    window.__perfRafActive = true;

    function recordRaf(now) {
      if (!window.__perfRafActive) return;
      const delta = now - lastTime;
      lastTime = now;
      if (delta > 0 && delta < 500) {
        window.__frameTimes.push(delta);
      }
      requestAnimationFrame(recordRaf);
    }
    requestAnimationFrame(recordRaf);
  });

  // 6. Scripted Smooth Full-Page Scroll
  console.log("- Executing scripted smooth scroll down and up...");
  await page.evaluate(async () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollStep = 35;
    const stepDelay = 16;

    // Scroll Down
    for (let pos = 0; pos <= totalHeight; pos += scrollStep) {
      window.scrollTo(0, pos);
      await new Promise((r) => setTimeout(r, stepDelay));
    }

    await new Promise((r) => setTimeout(r, 600));

    // Scroll Up
    for (let pos = totalHeight; pos >= 0; pos -= scrollStep) {
      window.scrollTo(0, pos);
      await new Promise((r) => setTimeout(r, stepDelay));
    }

    await new Promise((r) => setTimeout(r, 800));
  });

  // 7. Collect Frame Statistics
  const frameTimes = await page.evaluate(() => {
    window.__perfRafActive = false;
    return window.__frameTimes || [];
  });

  const frameStats = calculatePercentiles(frameTimes);
  console.log(`- Frames recorded: ${frameStats.totalFrames}`);
  console.log(`- p50: ${frameStats.p50} ms | p95: ${frameStats.p95} ms | p99: ${frameStats.p99} ms | Max: ${frameStats.max} ms`);
  console.log(`- Frames > 50ms: ${frameStats.over50ms}`);

  // 8. Capture WebGL Context info
  const webglDetails = await page.evaluate(() => {
    const canvas = document.querySelector("canvas");
    if (!canvas) return { error: "No canvas found" };
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    if (!gl) return { error: "WebGL context unavailable" };

    const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
    return {
      renderer: debugInfo ? gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) : "Unknown",
      vendor: debugInfo ? gl.getParameter(debugInfo.UNMASKED_VENDOR_WEBGL) : "Unknown",
      canvasWidth: canvas.width,
      canvasHeight: canvas.height,
      dpr: window.devicePixelRatio,
    };
  });

  console.log(`- WebGL Renderer: ${webglDetails.renderer}`);
  console.log(`- Canvas resolution: ${webglDetails.canvasWidth}x${webglDetails.canvasHeight} (DPR ${webglDetails.dpr})`);

  // Screenshot for verification
  const screenshotPath = path.join(artifactDir, `perf-opt-${profile.key}.png`);
  await page.screenshot({ path: screenshotPath, fullPage: false });
  console.log(`- Verification screenshot: ${screenshotPath}`);

  await page.close();

  return {
    profile: profile.name,
    key: profile.key,
    frameStats,
    fcp: perfMetrics.fcp,
    longTasks: {
      count: perfMetrics.longTasks.length,
      maxDuration: perfMetrics.longTasks.reduce((max, t) => Math.max(max, t.duration), 0),
    },
    webgl: webglDetails,
    screenshotPath,
  };
}

async function main() {
  const browser = await puppeteer.launch({
    headless: "new",
    executablePath: "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    args: ["--no-sandbox", "--enable-webgl", "--use-gl=angle"],
  });

  const results = [];
  for (const profile of PROFILES) {
    const res = await runProfile(browser, profile);
    results.push(res);
  }

  await browser.close();

  const outputPath = path.join(artifactDir, "perf-optimized-results.json");
  fs.writeFileSync(outputPath, JSON.stringify(results, null, 2), "utf8");
  console.log(`\nAll optimized results saved to: ${outputPath}`);

  // Summary Table
  console.log("\n==========================================================================================");
  console.log("PHASE D — OPTIMIZED PERFORMANCE MEASUREMENT TABLE (EMULATED)");
  console.log("==========================================================================================");
  console.log("Profile | p50 (ms) | p95 (ms) | p99 (ms) | Max (ms) | >50ms | Long Tasks | FCP (ms)");
  console.log("------------------------------------------------------------------------------------------");
  results.forEach((r) => {
    console.log(
      `${r.key.padEnd(12)} | ` +
      `${String(r.frameStats.p50).padStart(7)} | ` +
      `${String(r.frameStats.p95).padStart(7)} | ` +
      `${String(r.frameStats.p99).padStart(7)} | ` +
      `${String(r.frameStats.max).padStart(7)} | ` +
      `${String(r.frameStats.over50ms).padStart(5)} | ` +
      `${String(r.longTasks.count).padStart(10)} | ` +
      `${String(r.fcp).padStart(7)}`
    );
  });
  console.log("==========================================================================================");
}

main().catch(console.error);
