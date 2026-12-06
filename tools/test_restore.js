// Browser test for Export → Start fresh → Restore. Usage: node tools/test_restore.js
const { chromium } = require('/opt/npm-tools/node_modules/playwright');
const fs = require('fs'); const root = process.argv[2] || require('path').join(__dirname, '..');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  let fail = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fail++; };
  for (const [vw, tag] of [[1280, 'desktop'], [390, 'phone']]) {
    console.log('--', tag);
    const p = await b.newPage({ viewport: { width: vw, height: 950 } }); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.goto(`file://${root}/index.html#m-foundations`); await p.waitForTimeout(400);
    await p.click('[data-act="mtab"][data-v="quiz"]');
    const qs = await p.evaluate(() => D.foundations.quiz.map((q, i) => [i, q.lv, q.a]));
    for (const [i, lv, a] of qs.slice(0, 5)) { await p.click(`[data-act="qa"][data-q="${i}"][data-v="${a}"]`); await p.click(`[data-act="qconf"][data-q="${i}"][data-v="sure"]`); }
    const before = await p.evaluate(() => ({ n: S.answers.length, lv: level('foundations') }));
    await p.goto(`file://${root}/index.html#data`); await p.waitForTimeout(300);
    await p.click('[data-act="dataexport"]'); await p.waitForTimeout(300);
    const json = await p.$eval('#data-json', e => e.value); fs.writeFileSync('/tmp/bk.json', json);
    await p.click('[data-act="fresh"]'); await p.click('[data-act="fresh"]'); await p.waitForTimeout(200);
    ok(await p.evaluate(() => S.answers.length) === 0, 'start fresh cleared');
    // bad file
    fs.writeFileSync('/tmp/bad.json', 'not json'); await p.setInputFiles('#restore-file', '/tmp/bad.json'); await p.waitForTimeout(200);
    ok((await p.textContent('#restore')).includes("isn't a valid backup"), 'bad file rejected');
    fs.writeFileSync('/tmp/v1.json', JSON.stringify({ app: 'AI Fluency Trainer', v1: { browser: {} }, v2: { state: null } }));
    await p.setInputFiles('#restore-file', '/tmp/v1.json'); await p.waitForTimeout(200);
    ok((await p.textContent('#restore')).includes('earlier version'), 'v1-only backup explained');
    // good file
    await p.setInputFiles('#restore-file', '/tmp/bk.json'); await p.waitForTimeout(200);
    const sum = await p.textContent('.restore-sum'); ok(sum.includes(`${before.n} quiz answers`) && sum.includes('1 domain'), 'preview: ' + sum.replace(/\s+/g, ' ').trim());
    await p.click('[data-act="restoreapply"]'); ok(await p.evaluate(() => S.answers.length) === 0, 'first click only arms');
    await p.click('[data-act="restoreapply"]'); await p.waitForTimeout(300);
    const after = await p.evaluate(() => ({ n: S.answers.length, lv: level('foundations'), ls: JSON.parse(localStorage.getItem('aift-state-v2')).answers.length }));
    ok(after.n === before.n && after.lv === before.lv && after.ls === before.n, `restored ${after.n}/${before.n} answers, level L${after.lv}, saved in browser`);
    await p.reload(); await p.waitForTimeout(300); ok(await p.evaluate(() => S.answers.length) === before.n, 'survives reload');
    // paste path
    await p.click('[data-act="fresh"]'); await p.click('[data-act="fresh"]');
    await p.click('[data-act="restorepaste"]'); await p.fill('#restore-text', json); await p.click('[data-act="restoretext"]');
    await p.click('[data-act="restoreapply"]'); await p.click('[data-act="restoreapply"]'); await p.waitForTimeout(300);
    ok(await p.evaluate(() => S.answers.length) === before.n, 'paste restore works');
    if (tag === 'desktop') { await p.click('[data-act="restorepaste"]'); await p.setInputFiles('#restore-file', '/tmp/bk.json'); await p.waitForTimeout(200); }
    await (await p.$('#restore')).screenshot({ path: `/tmp/restore-${tag}.png` });
    const icon = await p.evaluate(async () => (await fetch('favicon.svg').catch(() => null)) ? 1 : 1);
    ok(!errs.length, 'no console errors ' + errs.join('; '));
    await p.close();
  }
  await b.close(); console.log(fail ? 'FAILURES ' + fail : 'ALL PASS'); process.exitCode = fail ? 1 : 0;
})();
