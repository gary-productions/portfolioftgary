import puppeteer from "puppeteer";
import fs from "fs";
import path from "path";

const brainDir =
  "C:\\Users\\lenovo\\.gemini\\antigravity\\brain\\b979954b-eb2f-4930-9195-b67d87aedb8e";
const BASE_URL = "http://localhost:3000";

function luminance(r, g, b) {
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

async function measureRoute(page, url, label, throttleMobile = false) {
  const client = await page.createCDPSession();
  if (throttleMobile) {
    await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 });
    await client.send("Emulation.setCPUThrottlingRate", { rate: 4 });
    await client.send("Network.emulateNetworkConditions", {
      offline: false,
      downloadThroughput: (1.6 * 1024 * 1024) / 8, // ~1.6 Mbps Slow 4G
      uploadThroughput: (750 * 1024) / 8,
      latency: 150,
    });
  } else {
    await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
    await client.send("Emulation.setCPUThrottlingRate", { rate: 1 });
    await client.send("Network.emulateNetworkConditions", {
      offline: false,
      downloadThroughput: -1,
      uploadThroughput: -1,
      latency: 0,
    });
  }

  await page.evaluateOnNewDocument(() => {
    window.__cwv = { lcp: 0, cls: 0 };
    try {
      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const last = entries[entries.length - 1];
        if (last) window.__cwv.lcp = Math.round(last.startTime);
      }).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) window.__cwv.cls += entry.value;
        }
      }).observe({ type: "layout-shift", buffered: true });
    } catch {}
  });

  const resp = await page.goto(`${BASE_URL}${url}`, {
    waitUntil: "load",
    timeout: 60000,
  });
  await new Promise((r) => setTimeout(r, 1200));

  const data = await page.evaluate(() => {
    const nav = performance.getEntriesByType("navigation")[0];
    const paint = performance.getEntriesByType("paint");
    const fcp = Math.round(
      paint.find((p) => p.name === "first-contentful-paint")?.startTime || 0
    );
    const title = document.title;
    const h1 = document.querySelector("h1")?.textContent?.trim() || "";
    const canonical =
      document.querySelector('link[rel="canonical"]')?.getAttribute("href") ||
      "";
    const ogTitle =
      document
        .querySelector('meta[property="og:title"]')
        ?.getAttribute("content") || "";
    const jsonLdCount = document.querySelectorAll(
      'script[type="application/ld+json"]'
    ).length;

    return {
      domContentLoaded: Math.round(nav.domContentLoadedEventEnd - nav.startTime),
      loadComplete: Math.round(nav.loadEventEnd - nav.startTime),
      fcp,
      lcp: window.__cwv?.lcp || fcp,
      cls: Number((window.__cwv?.cls || 0).toFixed(4)),
      title,
      h1,
      canonical,
      ogTitle,
      jsonLdCount,
    };
  });

  // Measure 3D FPS if canvas exists
  let fps = null;
  if (url === "/") {
    fps = await page.evaluate(async () => {
      const canvas = document.querySelector("canvas");
      if (!canvas) return null;
      let frames = 0;
      const start = performance.now();
      return await new Promise((resolve) => {
        function tick() {
          frames++;
          const elapsed = performance.now() - start;
          if (elapsed >= 1000) {
            resolve(Math.round((frames * 1000) / elapsed));
          } else {
            requestAnimationFrame(tick);
          }
        }
        requestAnimationFrame(tick);
      });
    });
  }

  await client.detach();
  return {
    label,
    status: resp?.status(),
    headers: resp?.headers(),
    ...data,
    fps,
  };
}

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

  const consoleErrors = [];
  const pageErrors = [];
  const page = await browser.newPage();

  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });
  page.on("pageerror", (err) => pageErrors.push(err.toString()));

  // 1. Multi-width responsive & screenshots at 390, 768, 1440, 1920
  const targetWidths = [390, 768, 1440, 1920];
  const allWidths = [360, 390, 768, 1024, 1440, 1920, 2560];
  const responsiveResults = [];

  for (const w of allWidths) {
    await page.setViewport({ width: w, height: 900, deviceScaleFactor: 1 });
    await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle2" });
    await new Promise((r) => setTimeout(r, 600));

    // Dismiss intro gate if present
    await page.evaluate(() => {
      sessionStorage.setItem("om_pawar_intro_seen", "true");
    });
    await page.reload({ waitUntil: "networkidle2" });
    await new Promise((r) => setTimeout(r, 600));

    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      hasOverflow: document.documentElement.scrollWidth > window.innerWidth,
    }));
    responsiveResults.push({ width: w, ...overflow });

    if (targetWidths.includes(w)) {
      await page.screenshot({
        path: path.join(brainDir, `redesign-v2-${w}px.png`),
        fullPage: false,
      });
      console.log(`Captured screenshot: redesign-v2-${w}px.png`);
    }
  }

  // 2. Contrast & WCAG Check
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle2" });
  const a11yCheck = await page.evaluate(() => {
    const issues = [];
    const textEls = Array.from(
      document.querySelectorAll("p, span, a, h1, h2, h3, label, button, li")
    );
    for (const el of textEls) {
      const style = window.getComputedStyle(el);
      if (
        style.display === "none" ||
        style.visibility === "hidden" ||
        parseFloat(style.opacity) === 0 ||
        !el.textContent?.trim()
      ) {
        continue;
      }
      const m = style.color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      if (!m) continue;
      const fg = [Number(m[1]), Number(m[2]), Number(m[3])];
      let cur = el;
      let bg = [8, 8, 8];
      while (cur) {
        const bgStyle = window.getComputedStyle(cur).backgroundColor;
        const bm = bgStyle.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
        if (bm && (bm[4] === undefined || parseFloat(bm[4]) > 0.5)) {
          bg = [Number(bm[1]), Number(bm[2]), Number(bm[3])];
          break;
        }
        cur = cur.parentElement;
      }
      function lum(c) {
        const [rs, gs, bs] = c.map((v) => {
          const s = v / 255;
          return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
        });
        return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
      }
      const l1 = Math.max(lum(fg), lum(bg));
      const l2 = Math.min(lum(fg), lum(bg));
      const ratio = Number(((l1 + 0.05) / (l2 + 0.05)).toFixed(2));
      if (ratio < 4.5 && ratio > 1.1) {
        issues.push({
          text: el.textContent.trim().slice(0, 30),
          ratio,
          fg: style.color,
          bg: `rgb(${bg.join(",")})`,
        });
      }
    }
    return {
      contrastFailures: issues.slice(0, 5),
      totalContrastFailures: issues.length,
      linksCount: document.querySelectorAll("a").length,
    };
  });

  // 3. Performance & CWV across key routes
  const p1 = await measureRoute(page, "/", "Home (Desktop)", false);
  const p2 = await measureRoute(page, "/", "Home (Throttled Mobile Slow4G+4xCPU)", true);
  const p3 = await measureRoute(page, "/projects/roar-extreme", "Case Study: Roar Extreme", false);
  const p4 = await measureRoute(page, "/projects/notenest", "Case Study: NoteNest", false);

  // 4. Security Headers
  const sec = p1.headers || {};
  const securityHeaders = {
    csp: Boolean(sec["content-security-policy"]),
    xContentTypeOptions: sec["x-content-type-options"] || "missing",
    xFrameOptions: sec["x-frame-options"] || "missing",
    referrerPolicy: sec["referrer-policy"] || "missing",
    permissionsPolicy: Boolean(sec["permissions-policy"]),
  };

  const results = {
    responsiveResults,
    a11yCheck,
    securityHeaders,
    performance: [p1, p2, p3, p4],
    consoleErrorsCount: consoleErrors.length,
    consoleErrors: consoleErrors.slice(0, 10),
    pageErrorsCount: pageErrors.length,
  };

  console.log(JSON.stringify(results, null, 2));
  await browser.close();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
