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
  },
  {
    name: "Mid Mobile (390px, 4x CPU, Fast 3G)",
    key: "mid-mobile",
    width: 390,
    height: 844,
    dpr: 2.0,
    cpuThrottle: 4,
    network: "fast3G",
  },
  {
    name: "Low Mobile (360px, 6x CPU, Slow 4G)",
    key: "low-mobile",
    width: 360,
    height: 640,
    dpr: 1.5,
    cpuThrottle: 6,
    network: "slow4G",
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
  await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForSelector("#main-content", { timeout: 15000 }).catch(() => {});
  await new Promise((r) => setTimeout(r, 1500));
  console.log(`- Page loaded in ${Date.now() - startTime}ms`);

  // Dismiss Intro Gate if present
  try {
    await page.keyboard.press("Enter");
    await new Promise((r) => setTimeout(r, 1200));
  } catch {}

  // 4. Inject Performance Recording in page context
  await page.evaluate(() => {
    window.__perfData = {
      frameTimes: [],
      longTasks: [],
    };

    // Track Long Tasks
    if ("PerformanceObserver" in window) {
      try {
        const observer = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            window.__perfData.longTasks.push({
              duration: entry.duration,
              startTime: entry.startTime,
            });
          }
        });
        observer.observe({ entryTypes: ["longtask"] });
      } catch {}
    }
  });

  // 5. Scripted Smooth Scroll with High-Resolution rAF Frame Time Logging
  console.log(`- Executing scripted full-page smooth scroll...`);
  const scrollResults = await page.evaluate(async (cpuThrottle) => {
    const frameDeltas = [];
    let lastTime = performance.now();
    let animId;

    function onFrame(now) {
      const delta = now - lastTime;
      if (delta > 0 && delta < 500) {
        frameDeltas.push(delta);
      }
      lastTime = now;
      animId = requestAnimationFrame(onFrame);
    }

    animId = requestAnimationFrame(onFrame);

    // Scroll smoothly through entire page duration
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const scrollDuration = cpuThrottle > 1 ? 3500 : 2500;
    const startScrollTime = performance.now();

    await new Promise((resolve) => {
      function step(now) {
        const elapsed = now - startScrollTime;
        const progress = Math.min(1, elapsed / scrollDuration);
        // Eased scroll progress
        const eased = progress < 0.5 ? 2 * progress * progress : -1 + (4 - 2 * progress) * progress;
        window.scrollTo(0, maxScroll * eased);

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          resolve();
        }
      }
      requestAnimationFrame(step);
    });

    // Settle for 300ms
    await new Promise((r) => setTimeout(r, 300));
    cancelAnimationFrame(animId);

    // Collect WebGL Stats from Canvas if available
    let webglInfo = null;
    const canvas = document.querySelector("canvas");
    if (canvas && canvas.__r3f && canvas.__r3f.root) {
      try {
        const renderer = canvas.__r3f.root.getState().gl;
        if (renderer && renderer.info) {
          webglInfo = {
            drawCalls: renderer.info.render.calls,
            triangles: renderer.info.render.triangles,
            geometries: renderer.info.memory.geometries,
            textures: renderer.info.memory.textures,
            programs: renderer.info.programs?.length || 0,
          };
        }
      } catch {}
    }

    // Collect JS Heap if performance.memory exists
    const memory = performance.memory
      ? {
          usedJSHeapSize: Math.round(performance.memory.usedJSHeapSize / 1024 / 1024),
          totalJSHeapSize: Math.round(performance.memory.totalJSHeapSize / 1024 / 1024),
        }
      : null;

    // Collect Paint timings
    const paint = performance.getEntriesByType("paint");
    const fcp = paint.find((p) => p.name === "first-contentful-paint")?.startTime || 0;

    return {
      frameDeltas,
      webglInfo,
      memory,
      fcp: Math.round(fcp),
      longTasks: window.__perfData?.longTasks || [],
    };
  }, profile.cpuThrottle);

  // 6. Compute Stats
  const frameStats = calculatePercentiles(scrollResults.frameDeltas);
  const totalLongTasks = scrollResults.longTasks.length;
  const maxLongTask = scrollResults.longTasks.reduce((max, t) => Math.max(max, t.duration), 0);

  console.log(`- Total frames recorded: ${frameStats.totalFrames}`);
  console.log(`- Frame times: p50: ${frameStats.p50}ms | p95: ${frameStats.p95}ms | p99: ${frameStats.p99}ms | Max: ${frameStats.max}ms`);
  console.log(`- Frames > 50ms: ${frameStats.over50ms}`);
  console.log(`- Long Tasks: ${totalLongTasks} (Max: ${Math.round(maxLongTask)}ms)`);
  if (scrollResults.webglInfo) {
    console.log(`- WebGL: Calls: ${scrollResults.webglInfo.drawCalls} | Triangles: ${scrollResults.webglInfo.triangles} | Textures: ${scrollResults.webglInfo.textures}`);
  }

  await client.detach();
  await page.close();

  return {
    profile: profile.name,
    key: profile.key,
    width: profile.width,
    dpr: profile.dpr,
    cpuThrottle: `${profile.cpuThrottle}x`,
    frameStats,
    longTasks: {
      count: totalLongTasks,
      maxDurationMs: Math.round(maxLongTask),
    },
    webgl: scrollResults.webglInfo,
    memory: scrollResults.memory,
    fcp: scrollResults.fcp,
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

  const outputPath = path.join(artifactDir, "perf-baseline-results.json");
  fs.writeFileSync(outputPath, JSON.stringify(results, null, 2), "utf8");
  console.log(`\nAll baseline results saved to: ${outputPath}`);

  // Summary Table
  console.log("\n==========================================================================================");
  console.log("PHASE A — BASELINE PERFORMANCE DIAGNOSIS TABLE (EMULATED)");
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
  console.log("Note: Emulation on headless Chrome with CDP does not equal real silicon hardware.");
}

main().catch(console.error);
