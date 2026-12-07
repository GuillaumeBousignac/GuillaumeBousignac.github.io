// Captures de vérification : site (build de production) et maquettes, mêmes largeurs.
// Usage : npm run build && node scripts/screenshots.mjs <dossier-de-sortie> [url-de-base]
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const root = resolve(import.meta.dirname, '..');
const out = resolve(process.argv[2] ?? 'captures');
const base = process.argv[3] ?? 'http://localhost:4173';
mkdirSync(out, { recursive: true });

const pages = [
  ['accueil', '/', 'Main'],
  ['projets', '/projets', 'Projets'],
  ['detail-apicil', '/projets/apicil', 'Projet-apicil'],
  ['a-propos', '/a-propos', 'Apropos'],
  ['contact', '/contact', 'Contact'],
];

const font = (pkg, file) =>
  pathToFileURL(resolve(root, 'node_modules/@fontsource', pkg, 'files', file)).href;
const localFonts = `
@font-face{font-family:'Inter';font-weight:400;src:url(${font('inter', 'inter-latin-400-normal.woff2')})}
@font-face{font-family:'Inter';font-weight:500;src:url(${font('inter', 'inter-latin-500-normal.woff2')})}
@font-face{font-family:'Inter';font-weight:600;src:url(${font('inter', 'inter-latin-600-normal.woff2')})}
@font-face{font-family:'Space Grotesk';font-weight:500;src:url(${font('space-grotesk', 'space-grotesk-latin-500-normal.woff2')})}`;

const browser = await chromium.launch();

async function shoot(name, url, width, height, { mockup = false, wait = 1200 } = {}) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  if (mockup) {
    // Aucune requête vers Google Fonts : polices locales, portrait local.
    await page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
    await page.route(/_blob\//, (r) => r.fulfill({ path: resolve(root, 'src/assets/portrait-800.webp') }));
    await page.route(/support\.js$/, (r) => r.fulfill({ body: '', contentType: 'text/javascript' }));
  }
  await page.goto(url, { waitUntil: 'networkidle' });
  if (mockup) await page.addStyleTag({ content: localFonts });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(wait);
  await page.screenshot({ path: resolve(out, `${name}.png`), fullPage: true });
  await context.close();
  console.log('capture', name);
}

for (const [name, path, mock] of pages) {
  await shoot(`site-${name}-1440`, base + path, 1440, 900, { wait: name === 'a-propos' ? 5600 : 1200 });
  await shoot(`maquette-${name}-1440`, pathToFileURL(resolve(root, 'reference/maquette', `${mock}.dc.html`)).href, 1440, 900, { mockup: true, wait: 300 });
}
await shoot('site-accueil-390', base + '/', 390, 844);
await shoot('maquette-accueil-390', pathToFileURL(resolve(root, 'reference/maquette/Mobile.dc.html')).href, 390, 844, { mockup: true, wait: 300 });

await browser.close();
