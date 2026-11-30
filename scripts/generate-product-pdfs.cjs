// Generate product sheets from the specifications maintained in products.html.
const fs = require('fs');
const path = require('path');
const { chromium } = require('C:/Users/sakth/.agents/skills/playwright/node_modules/playwright-core');

async function main() {
  const root = path.resolve(__dirname, '..');
  const browser = await chromium.launch({ headless: true, executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  try {
    const page = await browser.newPage();
    const source = fs.readFileSync(path.join(root, 'products.html'), 'utf8');
    const products = await page.evaluate((html) => {
      const doc = new DOMParser().parseFromString(html, 'text/html');
      return Array.from(doc.querySelectorAll('.shop-section .shop-card'), card => ({
        name: card.querySelector('h3').textContent.trim().replace(/\s+/g, ' '),
        category: card.closest('.shop-section').id,
        application: card.querySelector('.shop-card-content > p:not(.shop-card-type)').textContent.trim(),
        specs: Array.from(card.querySelectorAll('.shop-specs > div'), row => [row.querySelector('dt').textContent, row.querySelector('dd').textContent])
      }));
    }, source);
    if (products.length !== 9) throw new Error(`Expected 9 products, found ${products.length}`);
    const output = path.join(root, 'assets', 'product-pdfs');
    fs.mkdirSync(output, { recursive: true });
    const escape = value => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    for (const product of products) {
      const slug = product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      const category = { pyro: 'Pyrotechnic', industrial: 'Industrial / Air atomized', aac: 'AAC blocks' }[product.category];
      await page.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>
        @page { size: A4; margin: 18mm; } body { font: 11pt Arial, sans-serif; color: #102c42; }
        .brand { color: #147b89; font-weight: bold; letter-spacing: .15em; font-size: 10pt; }
        h1 { font-size: 29pt; margin: 16px 0 5px; } .category { color: #526a76; margin-bottom: 28px; }
        h2 { font-size: 13pt; margin-top: 24px; } table { width: 100%; border-collapse: collapse; }
        th,td { padding: 9px 10px; border-bottom: 1px solid #ccd9db; text-align: left; } th { width: 68%; font-weight: normal; } td { font-weight: bold; }
        .note { color: #526a76; font-size: 9pt; margin-top: 20px; line-height: 1.5; }
        footer { border-top: 2px solid #147b89; margin-top: 30px; padding-top: 12px; font-size: 9pt; line-height: 1.6; }
      </style></head><body><div class="brand">ROHINI METALS / PRODUCT SPECIFICATION</div><h1>${escape(product.name)}</h1><div class="category">${escape(category)} aluminium powder</div><h2>Application</h2><p>${escape(product.application)}</p><h2>Published specifications</h2><table>${product.specs.map(([label, value]) => `<tr><th scope="row">${escape(label)}</th><td>${escape(value)}</td></tr>`).join('')}</table><p class="note">Values are reproduced from the product information on the Rohini Metals website. NIL and – are shown as published. Contact our team for further details or batch-specific information.</p><footer><strong>Rohini Metals</strong><br>94/1E, Kathaliampatti Street, Virudhunagar – 626 001, Tamil Nadu, India<br>+91 4562 280105 / +91 4562 280150 · rohini@tksp.in</footer></body></html>`);
      await page.pdf({ path: path.join(output, `${slug}.pdf`), format: 'A4', printBackground: true });
      console.log(`${slug}.pdf`);
    }
  } finally { await browser.close(); }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
