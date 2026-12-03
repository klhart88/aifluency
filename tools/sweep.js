// Visit every top-level page and every tab of every domain; report page errors and empty views.
const { chromium } = require('/opt/npm-tools/node_modules/playwright');
const path = require('path'); const root = path.join(__dirname, '..');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } }); const errs = [];
  p.on('pageerror', e => errs.push(`${p.url().split('#')[1]}: ${e.message}`));
  await p.goto(`file://${root}/index.html`); await p.waitForTimeout(400);
  const routes = ['home', 'guide', 'assess', 'curriculum', 'practice', 'cases', 'cards', 'applied', 'glossary', 'data'];
  for (const r of routes) { await p.evaluate(r => location.hash = r, r); await p.waitForTimeout(150); const n = await p.evaluate(() => document.querySelector('main') ? document.querySelector('main').innerText.length : document.body.innerText.length); if (n < 200) errs.push(`${r}: almost empty (${n} chars)`); }
  const ids = await p.evaluate(() => DOMAINS.map(d => d.id));
  let leveled = 0, scenes = 0;
  for (const id of ids) {
    await p.evaluate(id => location.hash = 'm-' + id, id); await p.waitForTimeout(120);
    if (await p.$(`#scene-${id}`)) scenes++;
    for (const t of ['learn', 'cando', 'quiz', 'practice', 'terms']) { await p.click(`[data-act="mtab"][data-v="${t}"]`); await p.waitForTimeout(60); }
    if ((await p.$eval('[data-act="mtab"][data-v="quiz"]', e => e.textContent)).includes('you: L')) leveled++;
  }
  const glossary = await p.evaluate(() => { location.hash = 'glossary'; return new Promise(r => setTimeout(() => r(document.body.innerText.includes('Lethal trifecta') && document.body.innerText.includes('Questionnaire bloat')), 200)); });
  const cards = await p.evaluate(() => CARDS.length);
  console.log(`domains: ${ids.length} | leveled quiz tabs: ${leveled} | scenes: ${scenes} | flashcards: ${cards} | new terms in glossary: ${glossary}`);
  console.log(errs.length ? 'ERRORS:\n' + errs.join('\n') : 'no errors on any page or tab');
  await b.close();
})();
