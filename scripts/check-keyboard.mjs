// Vérifications clavier et comportements : filtres, frise, mouvement réduit, 404, gabarits.
// Usage : npm run build && npx vite preview --port 4173 & node scripts/check-keyboard.mjs
import { chromium } from 'playwright';

const base = process.argv[2] ?? 'http://localhost:4173';
const browser = await chromium.launch();
let failures = 0;
const check = (ok, label) => {
  console.log(`${ok ? 'OK ' : 'ÉCHEC'}  ${label}`);
  if (!ok) failures++;
};

async function open(path, options = {}) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...options });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto(base + path, { waitUntil: 'networkidle' });
  return { page, context, errors };
}

async function tabTo(page, predicate, max = 40) {
  for (let i = 0; i < max; i++) {
    await page.keyboard.press('Tab');
    if (await page.evaluate(predicate)) return true;
  }
  return false;
}

// ——— Filtres au clavier ———
{
  const { page, context, errors } = await open('/projets');
  const reached = await tabTo(page, () => document.activeElement?.textContent === 'Stage');
  check(reached, 'Filtres : « Stage » atteint à la touche Tab');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(400);
  check((await page.getAttribute('button:has-text("Stage")', 'aria-pressed')) === 'true', 'Filtres : Entrée active « Stage » (aria-pressed)');
  const titles = await page.$$eval('main h2', (els) => els.map((e) => e.textContent));
  check(titles.includes('Assistants agentiques du portail Gaïa') && !titles.includes('Electra'), `Filtres : « Stage » n'affiche qu'APICIL (${titles.join(' | ')})`);
  check(page.url().endsWith('?filtre=stage'), 'Filtres : état reflété dans l\'URL');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Space');
  await page.waitForTimeout(400);
  const perso = await page.$$eval('main h2', (els) => els.map((e) => e.textContent));
  check(perso.includes('Electra') && perso.includes('Storm Chasing') && perso.includes('Arzmania') && !perso.includes('Assistants agentiques du portail Gaïa'),
    `Filtres : Espace sur « Projets personnels » (${perso.join(' | ')})`);
  const focusVisible = await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle);
  check(focusVisible !== 'none', `Filtres : contour de focus visible (${focusVisible})`);
  check(errors.length === 0, `Projets : aucune erreur console ${errors.join(' ')}`);
  await context.close();
}

// ——— Frise au clavier ———
{
  const { page, context, errors } = await open('/a-propos');
  const first = await page.getAttribute('[aria-label="Étape 1 : Bac STI2D"]', 'aria-current');
  check(first === 'step', 'Frise : lecture automatique commence à l\'étape 1');
  await page.waitForTimeout(5000);
  check((await page.getAttribute('[aria-label="Étape 4 : 2e année"]', 'aria-current')) === 'step', 'Frise : lecture automatique arrêtée sur l\'étape 4');
  await page.focus('[aria-label="Étape 4 : 2e année"]');
  await page.keyboard.press('ArrowLeft');
  await page.waitForTimeout(200);
  const active = await page.evaluate(() => document.activeElement?.getAttribute('aria-label'));
  check(active === 'Étape 3 : APICIL', `Frise : flèche gauche déplace focus et sélection (${active})`);
  check((await page.textContent('#frise-detail')).includes('Stage à la DSI d\'APICIL'), 'Frise : panneau mis à jour (APICIL)');
  check(await page.isVisible('#frise-detail a[href="/projets/apicil"]'), 'Frise : lien « Voir le projet → » sur l\'étape APICIL');
  await page.keyboard.press('Home');
  check((await page.textContent('#frise-detail')).includes('Baccalauréat'), 'Frise : Début → étape 1');
  check(await page.isDisabled('button[aria-label="Étape précédente"]'), 'Frise : « Précédent » désactivé sur l\'étape 1');
  await page.focus('button[aria-label="Étape suivante"]');
  await page.keyboard.press('Enter');
  check((await page.textContent('#frise-detail')).includes('Bachelor Intelligence Artificielle'), 'Frise : « Suivant » au clavier → étape 2');
  await page.waitForTimeout(2000);
  check((await page.textContent('#frise-detail')).includes('Bachelor Intelligence Artificielle'), 'Frise : pas de reprise automatique après interaction');
  await page.click('text=Rejouer la frise ↻');
  check((await page.getAttribute('[aria-label="Étape 1 : Bac STI2D"]', 'aria-current')) === 'step', 'Frise : « Rejouer » repart de l\'étape 1');
  check(errors.length === 0, `À propos : aucune erreur console ${errors.join(' ')}`);
  await context.close();
}

// ——— Mouvement réduit ———
{
  const { page, context } = await open('/a-propos', { reducedMotion: 'reduce' });
  check((await page.getAttribute('[aria-label="Étape 4 : 2e année"]', 'aria-current')) === 'step', 'Mouvement réduit : frise directement sur la dernière étape');
  await context.close();
  const home = await open('/', { reducedMotion: 'reduce' });
  const duration = await home.page.evaluate(() => getComputedStyle(document.querySelector('h1').parentElement).animationDuration);
  check(parseFloat(duration) < 0.01, `Mouvement réduit : animation d'entrée neutralisée (${duration})`);
  await home.context.close();
}

// ——— Gabarits, 404, h1 unique, meta ———
for (const path of ['/', '/projets', '/projets/apicil', '/projets/electra', '/projets/storm-chasing', '/a-propos', '/contact', '/inconnu', '/projets/arzmania']) {
  const { page, context, errors } = await open(path);
  const h1 = await page.$$eval('h1', (els) => els.map((e) => e.textContent));
  const title = await page.title();
  const desc = await page.getAttribute('meta[name="description"]', 'content');
  const todo = await page.locator('text=À compléter').count();
  const imgsNoAlt = await page.$$eval('img:not([alt])', (els) => els.length);
  check(h1.length === 1 && errors.length === 0 && imgsNoAlt === 0 && todo === 0,
    `${path} : h1 « ${h1.join(' / ')} », titre « ${title} », description ${desc ? 'présente' : 'ABSENTE'}${errors.length ? ', erreurs : ' + errors.join(' ') : ''}`);
  await context.close();
}

// ——— Mobile : cibles tactiles ———
{
  const { page, context } = await open('/', { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const small = await page.$$eval('a, button', (els) =>
    els
      .filter((e) => e.offsetParent !== null || getComputedStyle(e).position === 'fixed')
      .map((e) => ({ t: e.textContent.trim().slice(0, 30), r: e.getBoundingClientRect() }))
      .filter(({ r }) => r.width > 0 && (r.height < 44 || r.width < 44))
      .map(({ t, r }) => `${t} (${Math.round(r.width)}×${Math.round(r.height)})`),
  );
  check(small.length === 0, `Mobile : cibles ≥ 44 px ${small.join(', ')}`);
  const bottomNav = await page.$$eval('nav', (els) =>
    els.some((n) => getComputedStyle(n).position === 'fixed' && n.getBoundingClientRect().bottom > window.innerHeight - 40),
  );
  check(bottomNav, 'Mobile : navigation basse fixée en bas');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  check(!overflow, 'Mobile : aucun débordement horizontal');
  await context.close();
}

await browser.close();
console.log(failures ? `\n${failures} échec(s)` : '\nTout est conforme.');
process.exit(failures ? 1 : 0);
