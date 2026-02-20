const { chromium } = require('playwright');

async function captureDownloadPage() {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({
    viewport: { width: 1400, height: 900 }
  });
  const page = await context.newPage();
  
  console.log('Navigating to cursor.com...');
  await page.goto('https://cursor.com', { waitUntil: 'networkidle' });
  
  // Wait a bit for animations to settle
  await page.waitForTimeout(2000);
  
  console.log('Capturing screenshot...');
  await page.screenshot({ 
    path: 'public/screenshots/lesson-2/cursor-download-page.png',
    fullPage: false
  });
  
  console.log('Screenshot saved to public/screenshots/lesson-2/cursor-download-page.png');
  
  await browser.close();
}

captureDownloadPage().catch(console.error);
