import puppeteer from 'puppeteer';

async function measurePerformance() {
  const browser = await puppeteer.launch({
    headless: 'new',
    executablePath: 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    args: ['--no-sandbox', '--enable-webgl', '--use-gl=angle']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  // Measure navigation timing & performance metrics
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle2' });

  const metrics = await page.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0];
    const paint = performance.getEntriesByType('paint');
    const fcp = paint.find(p => p.name === 'first-contentful-paint')?.startTime || 0;

    // Check headings & semantic landmarks
    const landmarks = {
      header: Boolean(document.querySelector('header')),
      main: Boolean(document.querySelector('main')),
      footer: Boolean(document.querySelector('footer')),
      h1Count: document.querySelectorAll('h1').length,
      h2Count: document.querySelectorAll('h2').length,
      navLinks: document.querySelectorAll('nav a').length,
      buttons: document.querySelectorAll('button').length,
    };

    return {
      domContentLoaded: nav.domContentLoadedEventEnd - nav.startTime,
      loadComplete: nav.loadEventEnd - nav.startTime,
      fcp: Math.round(fcp),
      landmarks
    };
  });

  console.log('Performance & Semantics Metrics:');
  console.log(JSON.stringify(metrics, null, 2));

  // Test Keyboard Navigation (Tab focus flow)
  console.log('\nTesting Keyboard Accessibility (Focus Sequence):');
  const focusedElements = [];
  for (let i = 0; i < 8; i++) {
    await page.keyboard.press('Tab');
    const tagInfo = await page.evaluate(() => {
      const el = document.activeElement;
      return {
        tag: el.tagName,
        text: (el.innerText || el.getAttribute('aria-label') || '').slice(0, 30).trim(),
        role: el.getAttribute('role') || el.className
      };
    });
    focusedElements.push(tagInfo);
  }
  console.log('Tab Focus Order:', JSON.stringify(focusedElements, null, 2));

  await browser.close();
}

measurePerformance().catch(console.error);
