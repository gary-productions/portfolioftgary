import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';

const outDir = path.resolve('public/assets/screenshots');
const brainDir = 'C:\\Users\\lenovo\\.gemini\\antigravity\\brain\\b979954b-eb2f-4930-9195-b67d87aedb8e';

fs.mkdirSync(outDir, { recursive: true });

async function runAudit() {
  console.log('Launching Puppeteer with installed Chrome...');
  
  const browser = await puppeteer.launch({
    headless: 'new',
    executablePath: 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--enable-webgl',
      '--use-gl=angle',
      '--use-angle=default'
    ]
  });

  const page = await browser.newPage();
  
  const consoleErrors = [];
  const consoleLogs = [];
  
  page.on('console', msg => {
    const text = msg.text();
    if (msg.type() === 'error') {
      consoleErrors.push(text);
      console.error('[Browser Console ERROR]:', text);
    } else {
      consoleLogs.push(text);
    }
  });

  page.on('pageerror', err => {
    consoleErrors.push(err.toString());
    console.error('[Browser Page ERROR]:', err);
  });

  // 1. Desktop Audit (1440x900)
  console.log('Testing Desktop Viewport (1440x900)...');
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 2500)); // allow WebGL shaders to compile and render

  const desktopPath = path.join(outDir, 'desktop-hero.png');
  const desktopBrainPath = path.join(brainDir, 'desktop-hero.png');
  await page.screenshot({ path: desktopPath, fullPage: false });
  fs.copyFileSync(desktopPath, desktopBrainPath);
  console.log('Saved desktop screenshot:', desktopPath);

  // 2. Tablet Audit (768x1024)
  console.log('Testing Tablet Viewport (768x1024)...');
  await page.setViewport({ width: 768, height: 1024, deviceScaleFactor: 2 });
  await page.reload({ waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 1500));
  const tabletPath = path.join(outDir, 'tablet-hero.png');
  const tabletBrainPath = path.join(brainDir, 'tablet-hero.png');
  await page.screenshot({ path: tabletPath, fullPage: false });
  fs.copyFileSync(tabletPath, tabletBrainPath);
  console.log('Saved tablet screenshot:', tabletPath);

  // 3. Mobile Audit (375x812)
  console.log('Testing Mobile Viewport (375x812)...');
  await page.setViewport({ width: 375, height: 812, deviceScaleFactor: 2 });
  await page.reload({ waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 1500));
  const mobilePath = path.join(outDir, 'mobile-hero.png');
  const mobileBrainPath = path.join(brainDir, 'mobile-hero.png');
  await page.screenshot({ path: mobilePath, fullPage: false });
  fs.copyFileSync(mobilePath, mobileBrainPath);
  console.log('Saved mobile screenshot:', mobilePath);

  // 4. Design System Audit
  console.log('Testing Design System (/design-system)...');
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  await page.goto('http://localhost:3000/design-system', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 1000));
  const dsPath = path.join(outDir, 'design-system.png');
  const dsBrainPath = path.join(brainDir, 'design-system.png');
  await page.screenshot({ path: dsPath, fullPage: true });
  fs.copyFileSync(dsPath, dsBrainPath);
  console.log('Saved design system screenshot:', dsPath);

  // Check WebGL context in browser
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle2' });
  const webglInfo = await page.evaluate(() => {
    const canvas = document.querySelector('canvas');
    if (!canvas) return { hasCanvas: false };
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return { hasCanvas: true, hasGL: false };
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    return {
      hasCanvas: true,
      hasGL: true,
      renderer: debugInfo ? gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) : 'unknown',
      vendor: debugInfo ? gl.getParameter(debugInfo.UNMASKED_VENDOR_WEBGL) : 'unknown',
      width: canvas.width,
      height: canvas.height
    };
  });

  console.log('WebGL Stage Diagnostics:', JSON.stringify(webglInfo, null, 2));
  console.log('Total Console Errors:', consoleErrors.length);

  await browser.close();
  console.log('Audit completed successfully.');
}

runAudit().catch(err => {
  console.error('Audit failed:', err);
  process.exit(1);
});
