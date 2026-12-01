// Build the PDFs from the HTML sources in this folder.
// Usage (from the repository root):  node proposal-source/build-pdf.js
// Requires Playwright with Chromium.
const { chromium } = require('playwright');
const path = require('path');
const dir = __dirname;
(async () => {
  const b = await chromium.launch();
  const jobs = [
    ['proposal.html', path.join(dir, 'TAOVEL-Services-and-Introductory-Proposal.pdf')],
    ['services-and-rates.html', path.join(dir, '..', 'services-and-rates.pdf')], // tip: add PDF title/author metadata afterwards (e.g. with pypdf)
  ];
  for (const [src, out] of jobs) {
    const pg = await b.newPage();
    await pg.goto('file://' + path.join(dir, src), { waitUntil: 'load' });
    await pg.waitForTimeout(500);
    await pg.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
    console.log('built', out);
  }
  await b.close();
})();
