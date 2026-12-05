// Browser test for a leveled domain: plays all scene endings, runs the quiz (missing one twin item first),
// checks the level and that the primer, fluent questions and screens render. Usage: node tools/test_domain.js <domainId> [<domainId>...]
const { chromium } = require('/opt/npm-tools/node_modules/playwright');
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..');
const ctx = {}; vm.createContext(ctx);
const load = f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8').replace(/^const /gm, 'var '), ctx);
load('js/core.js'); fs.readdirSync(path.join(root, 'content')).filter(f => /^d\d\d/.test(f)).sort().forEach(f => load('content/' + f));
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  let fail = 0;
  for (const id of process.argv.slice(2)) {
    const d = ctx.DOMAINS.find(x => x.id === id);
    for (const [vw, tag] of [[1280, 'desktop'], [390, 'phone']]) {
      const p = await b.newPage({ viewport: { width: vw, height: 950 } }); const errs = []; p.on('pageerror', e => errs.push(e.message));
      await p.goto(`file://${root}/index.html#m-${id}`); await p.waitForTimeout(400);
      const S = `#scene-${id}`, out = [];
      const st0 = await p.$$eval(`#kq-${id} .kq-group .eyebrow`, x => x.map(e => e.textContent));
      if (st0[0] !== 'Your next level: focus here' || st0.slice(1).some(t => t !== 'Later')) fail++, out.push('KQ: status at level 0 ' + st0.join(' / '));
      const next = () => p.click(`${S} [data-act="scstep"][data-v="1"]`);
      const label = () => p.$eval(`${S} [data-act="scstep"][data-v="1"]`, e => e.textContent.trim()).catch(() => 'none');
      const shot = async n => { if (tag !== 'desktop' && !n.startsWith('end')) return; const el = await p.$(S); await el.scrollIntoViewIfNeeded(); await p.waitForTimeout(400); await el.screenshot({ path: `/home/claude/scratch/${id}-${tag}-${n}.png` }); };
      const walk = async name => { for (let i = 0; i < 20; i++) { const l = await label(); if (l === 'none' || l.startsWith('Pick')) return; if (l.startsWith('Tap')) { await p.click(`${S} [data-act="scact"]`); await p.waitForTimeout(1150); await shot(`${name}-tap${i}`); continue; } await next(); await p.waitForTimeout(60); } };
      await shot('intro'); await walk('shared'); await shot('pause');
      for (const lv of [1, 2, 3]) {
        if (lv > 1) await p.click(`${S} [data-act="sctry"]`);
        await p.click(`${S} [data-act="scpick"][data-v="${lv}"]`); await next(); await walk(`L${lv}`);
        const outc = await p.$eval(`${S} .sc-outcome`, e => e.textContent).catch(() => null);
        if (!outc || !outc.startsWith(`Your L${lv}`)) { fail++; out.push(`L${lv} ending missing`); }
        await shot(`end-L${lv}`);
      }
      const seen = await p.$$eval(`${S} .sc-seen .tag.on`, x => x.length);
      await p.click('[data-act="mtab"][data-v="quiz"]');
      const ans = async (k, v, c = 'sure') => { await p.click(`[data-act="qa"][data-q="${k}"][data-v="${v}"]`); await p.click(`[data-act="qconf"][data-q="${k}"][data-v="${c}"]`); };
      const ti = d.quiz.findIndex(q => q.twin);
      await ans(String(ti), (d.quiz[ti].a + 1) % 4); const twinShown = !!(await p.$(`#q-${id}-${ti}t`)); await ans(ti + 't', d.quiz[ti].twin.a);
      for (let i = 0; i < d.quiz.length; i++) if (i !== ti) await ans(String(i), d.quiz[i].a, i % 5 === 2 ? 'think' : 'sure');
      const lvl = await p.$eval('.lvbig', e => e.textContent);
      await p.click('[data-act="mtab"][data-v="learn"]');
      const kq = await p.$$eval('.kq-cue li', x => x.length);
      // Fluent-question reveal checks (situation first; per-card Reveal/Hide; Show all / Hide all acts on every card).
      const K = `#kq-${id}`, n = d.keyQs.length, kqf = [];
      const asks = () => p.$$eval(`${K} .kq-ask`, x => x.length), allLbl = () => p.$eval(`${K} [data-act="kqall"]`, e => e.textContent.trim());
      const card = i => `${K} [data-act="kq"][data-i="${i}"]`, focusOn = sel => p.$eval(sel, e => e === document.activeElement).catch(() => false);
      const kqCheck = (ok, msg) => { if (!ok) kqf.push(msg); };
      const st = await p.$$eval(`${K} .kq-group`, g => g.map(x => x.querySelector('.tag').textContent.slice(0, 2) + ':' + x.querySelector('.eyebrow').textContent));
      kqCheck(st.map(x => x.slice(0, 2)).join() === [...new Set(d.keyQs.map(x => 'L' + x.lv))].sort().join(), 'group order ' + st.join(' / '));
      kqCheck(st.every(x => x.endsWith('You hold ' + x.slice(0, 2))), 'status at L3 ' + st.join(' / '));
      kqCheck(await asks() === 0 && !(await p.$(`${K} .kq-link`)), 'questions visible on load');
      await p.click(card(0)); kqCheck(await asks() === 1 && await focusOn(card(0)), 'reveal one');
      await p.click(card(0)); kqCheck(await asks() === 0 && await focusOn(card(0)), 'hide one');
      await p.click(card(1)); await p.click(`${K} [data-act="kqall"]`); kqCheck(await asks() === n && await allLbl() === 'Hide all questions', 'show all');
      await p.click(`${K} [data-act="kqall"]`); kqCheck(await asks() === 0 && await allLbl() === 'Show all questions', 'hide all (incl. card opened alone)');
      await p.click(`${K} [data-act="kqall"]`); await p.click(card(2)); kqCheck(await asks() === n - 1 && await allLbl() === 'Show all questions', 'all open, hide one');
      await p.click(card(2)); kqCheck(await allLbl() === 'Hide all questions', 'reopen last card');
      for (let i = 0; i < n; i++) await p.click(card(i));
      kqCheck(await asks() === 0, 'hide each card one by one');
      for (let i = 0; i < n; i++) await p.click(card(i));
      kqCheck(await allLbl() === 'Hide all questions', 'open each one by one switches to Hide all');
      await p.click(`${K} [data-act="kqall"]`);
      if (kqf.length) out.push('KQ: ' + kqf.join('; '));
      if (errs.length || seen !== 3 || !twinShown || !lvl.startsWith('L3') || kq !== d.keyQs.length || kqf.length) fail++;
      console.log(`${d.code} ${tag}: endings seen ${seen}/3 | twin ${twinShown ? 'ok' : 'MISSING'} | level "${lvl}" | fluent qs ${kq}/${d.keyQs.length} | reveal ${kqf.length ? 'FAIL' : 'ok'} | ${errs.length ? 'ERRORS ' + errs.join('; ') : 'no errors'} ${out.join(' ')}`);
      await p.close();
    }
  }
  await b.close(); process.exitCode = fail ? 1 : 0; console.log(fail ? `FAILURES: ${fail}` : 'ALL PASS');
})();
