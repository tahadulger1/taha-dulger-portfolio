/**
 * Elle çizilmeyen dosyaları üretir: ERP demo görseli ve iki dilde PDF özgeçmiş.
 * İçerik (content/) değişince yeniden çalıştırılmalı.
 *
 *   npm i --no-save playwright && npx playwright install chromium   (bir kez)
 *   npm run build && npm start                                      (ayrı bir uçbirimde)
 *   npm run assets
 */
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');

const root = path.join(__dirname, '..');
const site = process.env.SITE_URL ?? 'http://localhost:3000';

async function erpDemo(browser) {
  const page = await browser.newPage({viewport: {width: 1000, height: 625}, deviceScaleFactor: 1.2});
  await page.goto(pathToFileURL(path.join(__dirname, 'erp-demo.html')).href);
  const png = await page.screenshot();
  // Tarayıcının kendisiyle WebP'ye çevir; ek bağımlılık gerekmez.
  const webp = await page.evaluate(async (data) => {
    const image = new Image();
    image.src = `data:image/png;base64,${data}`;
    await image.decode();
    const canvas = Object.assign(document.createElement('canvas'), {width: image.width, height: image.height});
    canvas.getContext('2d').drawImage(image, 0, 0);
    return canvas.toDataURL('image/webp', 0.86).split(',')[1];
  }, png.toString('base64'));
  fs.writeFileSync(path.join(root, 'public/images/giresun-yumurta-erp-demo.webp'), Buffer.from(webp, 'base64'));
}

async function cv(browser, locale) {
  // Site ziyaretçinin diline göre yönlendirir; tarayıcının dili istenen dil olmalı.
  const page = await browser.newPage({locale});
  await page.goto(`${site}${locale === 'tr' ? '' : `/${locale}`}/cv`, {waitUntil: 'networkidle'});
  fs.mkdirSync(path.join(root, 'public/files'), {recursive: true});
  await page.pdf({
    path: path.join(root, `public/files/Taha-Dulger-CV-${locale.toUpperCase()}.pdf`),
    preferCSSPageSize: true,
    printBackground: true
  });
}

(async () => {
  const browser = await chromium.launch();
  try {
    await Promise.all([erpDemo(browser), cv(browser, 'tr'), cv(browser, 'en')]);
  } finally {
    await browser.close();
  }
})();
