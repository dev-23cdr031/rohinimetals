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
    const logo = fs.readFileSync(path.join(root, 'assets', 'images', 'rohini-metals-logo.png')).toString('base64');
    for (const product of products) {
      const slug = product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      const category = { pyro: 'Pyrotechnic', industrial: 'Industrial / Air atomized', aac: 'AAC blocks' }[product.category];
      await page.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>
        @page { size: A4; margin: 15mm; }
        * { box-sizing: border-box; }
        body { margin: 0; color: #102c42; font: 10pt Arial, sans-serif; }
        .sheet { min-height: 265mm; display: flex; flex-direction: column; }
        .masthead { display: flex; justify-content: space-between; align-items: center; padding-bottom: 12px; border-bottom: 1px solid #d5e0e5; }
        .logo { width: 245px; height: 66px; object-fit: contain; object-position: left center; }
        .document-label { text-align: right; color: #527080; font-size: 8pt; font-weight: bold; letter-spacing: .12em; line-height: 1.6; }
        .hero { margin-top: 18px; padding: 23px 26px; background: #0b2941; color: #fff; border-left: 5px solid #4cb5c1; }
        .eyebrow { color: #a4dbe2; font-size: 8pt; font-weight: bold; letter-spacing: .14em; text-transform: uppercase; }
        h1 { margin: 9px 0 5px; font-size: 27pt; line-height: 1.1; }
        .category { color: #d3e6ee; font-size: 10pt; }
        .application { display: flex; gap: 20px; align-items: baseline; margin-top: 17px; padding-top: 14px; border-top: 1px solid rgba(164, 219, 226, .38); }
        .section-label { flex: 0 0 110px; color: #a4dbe2; font-size: 8pt; font-weight: bold; letter-spacing: .12em; text-transform: uppercase; }
        .application p { margin: 0; color: #f0f7fa; font-size: 11pt; line-height: 1.45; }
        .spec-heading { display: flex; justify-content: space-between; align-items: end; margin: 24px 2px 10px; }
        h2 { margin: 0; font-size: 15pt; }
        .spec-heading span { color: #65808b; font-size: 8pt; letter-spacing: .08em; text-transform: uppercase; }
        table { width: 100%; border-collapse: collapse; font-size: 9.5pt; }
        thead { background: #e8f1f2; color: #245367; font-size: 8pt; text-transform: uppercase; letter-spacing: .08em; }
        th, td { padding: 9px 12px; border-bottom: 1px solid #dbe5e8; text-align: left; }
        tbody th { width: 70%; font-weight: normal; }
        tbody td { color: #12354c; font-weight: bold; }
        tbody tr:nth-child(even) { background: #f7fafb; }
        footer { margin-top: auto; padding-top: 22px; }
        .footer-inner { display: flex; justify-content: space-between; gap: 22px; border-top: 2px solid #147b89; padding-top: 12px; color: #526a76; font-size: 8.5pt; line-height: 1.55; }
        .footer-inner strong { color: #102c42; }
        .footer-contact { text-align: right; white-space: nowrap; }
      </style></head><body><main class="sheet">
        <header class="masthead">
          <img class="logo" src="data:image/png;base64,${logo}" alt="Rohini Metals">
          <div class="document-label">PRODUCT<br>SPECIFICATION</div>
        </header>
        <section class="hero">
          <div class="eyebrow">Aluminium powder / Product sheet</div>
          <h1>${escape(product.name)}</h1>
          <div class="category">${escape(category)} aluminium powder</div>
          <div class="application"><div class="section-label">Application</div><p>${escape(product.application)}</p></div>
        </section>
        <section><div class="spec-heading"><h2>Published specifications</h2><span>Product data</span></div>
          <table><thead><tr><th scope="col">Parameter</th><th scope="col">Value</th></tr></thead><tbody>${product.specs.map(([label, value]) => `<tr><th scope="row">${escape(label)}</th><td>${escape(value)}</td></tr>`).join('')}</tbody></table>
        </section>
        <footer><div class="footer-inner">
          <div><strong>Rohini Metals</strong><br>94/1E, Kathaliampatti Street<br>Virudhunagar – 626 001, Tamil Nadu, India</div>
          <div class="footer-contact">+91 4562 280105 / +91 4562 280150<br>rohini@tksp.in</div>
        </div></footer>
      </main></body></html>`);
      await page.locator('.logo').evaluate(image => image.decode());
      await page.pdf({ path: path.join(output, `${slug}.pdf`), format: 'A4', printBackground: true });
      console.log(`${slug}.pdf`);
    }
  } finally { await browser.close(); }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
