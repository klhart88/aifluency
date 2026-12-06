// Browser test for sign-in and sync against a stand-in Supabase server (no network). Usage: node tools/test_sync.js
const { chromium } = require('/opt/npm-tools/node_modules/playwright');
const fs = require('fs'), http = require('http'), path = require('path');
const root = process.argv[2] || path.join(__dirname, '..');
const server = { users: {}, rows: {}, links: {}, sent: 0 };
const pub = u => ({ id: u.id, email: u.email, user_metadata: u.user_metadata || {} });
function sb(op, p) {
  if (op === 'otp') { server.sent++; server.users[p.email] = server.users[p.email] || { id: 'u-' + Object.keys(server.users).length, email: p.email }; const t = 'tok' + server.sent; server.links[p.email] = { url: p.redirect + '#access_token=' + t + '&expires_in=3600&refresh_token=r&token_type=bearer&type=magiclink', t }; server.tokens = Object.assign(server.tokens || {}, { [t]: p.email }); return {}; }
  if (op === 'pwlogin') { const u = server.users[p.email]; return u && u.password && u.password === p.password ? { user: pub(u) } : { error: 'Invalid login credentials' }; }
  if (op === 'setpw') { const u = Object.values(server.users).find(x => x.id === p.uid); if (p.password.length < 6) return { error: 'Password should be at least 6 characters.' }; u.password = p.password; u.user_metadata = Object.assign({}, u.user_metadata, p.data); return { user: pub(u) }; }
  if (op === 'link') { const e = (server.tokens || {})[p.token]; if (!e) return { error: 'Email link is invalid or has expired' }; delete server.tokens[p.token]; return { user: pub(server.users[e]) }; }
  if (p.table !== 'trainer_progress') return { error: 'relation does not exist' };
  if (!p.uid) return { error: 'not signed in' };
  if (op === 'select') return { data: server.rows[p.uid] ? JSON.parse(JSON.stringify(server.rows[p.uid])) : null };
  if (op === 'upsert') { // emulate RLS (row.user_id must match) and the keep-newest trigger
    if (p.row.user_id !== p.uid) return { error: 'RLS violation' };
    const old = server.rows[p.uid], n = Object.assign({ state: null, state_updated: 0, casebook: null, cases_updated: 0 }, old || {});
    if ('state' in p.row && (!old || !(p.row.state == null || p.row.state_updated < old.state_updated))) { n.state = p.row.state; n.state_updated = p.row.state_updated; }
    if ('casebook' in p.row && (!old || !(p.row.casebook == null || p.row.cases_updated < old.cases_updated))) { n.casebook = p.row.casebook; n.cases_updated = p.row.cases_updated; }
    server.rows[p.uid] = n; return {};
  }
}
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png' };
const httpd = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); fs.readFile(f.endsWith('/') ? f + 'index.html' : f, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': types[path.extname(f)] || 'text/plain' }); r.end(d); } }); }).listen(8765);
const mock = fs.readFileSync(__dirname + '/mock-supabase.js', 'utf8');
const CFG = 'const SUPABASE_CONFIG = { url: "https://fake-project.supabase.co", anonKey: "sb_publishable_testkey_1234567890" };';
let fail = 0; const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fail++; };
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const device = async (name, { cfg = CFG, claude = false, vw = 1280 } = {}) => {
    const ctx = await b.newContext({ viewport: { width: vw, height: 950 } });
    await ctx.exposeFunction('__sb', (op, p) => sb(op, p));
    await ctx.route('**/js/vendor/supabase-*.js', r => r.fulfill({ contentType: 'text/javascript', body: mock }));
    await ctx.route('**/js/config.js*', r => r.fulfill({ contentType: 'text/javascript', body: cfg }));
    if (claude) await ctx.addInitScript(() => { window.claude = { use: async () => null }; });
    const p = await ctx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') p.errs.push(m.text()); });
    p.name = name; await p.goto('http://localhost:8765/index.html#data'); await p.waitForTimeout(500); return p;
  };
  const answer = async (p, idxs) => {
    await p.evaluate(() => { location.hash = '#m-foundations'; }); await p.waitForTimeout(150);
    await p.click('[data-act="mtab"][data-v="quiz"]');
    const qs = await p.evaluate(() => D.foundations.quiz.map(q => q.a));
    for (const i of idxs) { await p.click(`[data-act="qa"][data-q="${i}"][data-v="${qs[i]}"]`); await p.click(`[data-act="qconf"][data-q="${i}"][data-v="sure"]`); }
    await p.evaluate(() => { location.hash = '#data'; }); await p.waitForTimeout(150);
  };
  const signIn = async (p, email, openOn) => {
    await p.fill('#sync-email', email); await p.click('[data-act="synclink"]'); await p.waitForTimeout(200);
    const L = server.links[email]; await (openOn || p).goto('about:blank'); await (openOn || p).goto(L.url); await (openOn || p).waitForTimeout(600); return L.url;
  };
  const n = p => p.evaluate(() => S.answers.length);
  const remoteN = uid => ((server.rows[uid] || {}).state || { answers: [] }).answers.length;
  const foot = p => p.textContent('#savestat');

  console.log('-- no config: browser-only');
  const z = await device('Z', { cfg: 'const SUPABASE_CONFIG = { url: "", anonKey: "" };' });
  ok((await p_text(z, '#sync')).includes('saves progress in this browser only'), 'panel explains setup'); ok((await foot(z)).includes('saved in this browser') && !(await foot(z)).includes('Sign in'), 'footer browser-only');
  ok(!z.errs.length, 'no errors ' + z.errs.join('; '));
  console.log('-- inside claude.ai');
  const c = await device('C', { claude: true });
  ok(!(await c.$('#sync')), 'no sync panel inside claude.ai'); ok(!c.errs.length, 'no errors ' + c.errs.join('; '));

  console.log('-- device A: local progress, then first sign-in (empty account)');
  const A = await device('A');
  ok((await foot(A)).includes('Sign in to sync'), 'footer invites sign-in');
  await answer(A, [0, 1, 2]);
  await A.fill('#sync-email', 'kelvin@example.com'); await A.fill('#sync-pw', 'nope-nope'); await A.click('[data-form="syncpw"] button'); await A.waitForTimeout(250);
  ok((await p_text(A, '#sync')).includes('Email or password is wrong'), 'password sign-in before a password exists explains what to do');
  await A.click('[data-act="synclink"]'); await A.waitForTimeout(200);
  ok((await p_text(A, '#sync')).includes('Check your email'), 'link-sent message shown');
  ok(server.links['kelvin@example.com'].url.startsWith('http://localhost:8765/index.html#access_token='), 'link returns to the app address');
  await A.screenshot({ path: '/tmp/sync-sent.png' });
  const usedLink = server.links['kelvin@example.com'].url;
  await A.goto('about:blank'); await A.goto(usedLink); await A.waitForTimeout(600);
  ok((await p_text(A, '#sync')).includes('Signed in as'), 'signed in from the emailed link'); ok((await foot(A)).includes('saved to your account'), 'footer: account');
  ok(await A.evaluate(() => location.hash) === '#data' && !(await A.evaluate(() => location.href)).includes('access_token'), 'lands on Your data with the token removed from the address');
  ok(remoteN('u-0') === 3, 'local progress pushed to empty account (3)');
  console.log('-- set a password while signed in');
  ok((await p_text(A, '#sync')).includes('Set a password'), 'signed-in panel invites setting a password');
  await A.fill('#sync-newpw', 'short'); await A.fill('#sync-newpw2', 'short'); await A.click('[data-form="syncsetpw"] button'); await A.waitForTimeout(150);
  ok((await p_text(A, '#sync')).includes('at least 8 characters'), 'short password refused');
  await A.fill('#sync-newpw', 'Correct-horse-9'); await A.fill('#sync-newpw2', 'Correct-horse-8'); await A.click('[data-form="syncsetpw"] button'); await A.waitForTimeout(150);
  ok((await p_text(A, '#sync')).includes("don't match"), 'mismatched passwords refused');
  await A.fill('#sync-newpw', 'Correct-horse-9'); await A.fill('#sync-newpw2', 'Correct-horse-9'); await A.click('[data-form="syncsetpw"] button'); await A.waitForTimeout(300);
  ok((await p_text(A, '#sync')).includes('Password saved') && (await p_text(A, '#sync')).includes('Password: set'), 'password saved and shown as set');
  await A.screenshot({ path: '/tmp/sync-pw-set.png' });
  console.log('-- another device signs in with email and password (no email sent)');
  const sentBefore = server.sent, G = await device('G', { vw: 390 });
  await G.fill('#sync-email', 'kelvin@example.com'); await G.fill('#sync-pw', 'Correct-horse-9'); await G.screenshot({ path: '/tmp/sync-pw-form.png' }); await G.click('[data-form="syncpw"] button'); await G.waitForTimeout(500);
  ok((await p_text(G, '#sync')).includes('Signed in as') && await n(G) === 3 && server.sent === sentBefore, 'password sign-in works, progress arrives, no email sent');
  await G.reload(); await G.waitForTimeout(500); ok((await foot(G)).includes('saved to your account'), 'password session survives reload');

  console.log('-- device B: fresh browser signs in, picks up progress');
  const B = await device('B', { vw: 390 });
  await signIn(B, 'kelvin@example.com');
  ok(await n(B) === 3, 'device B adopted 3 answers');
  console.log('-- a used or expired link shows a clear message');
  const X = await device('X'); await X.goto('about:blank'); await X.goto(usedLink); await X.waitForTimeout(500);
  ok((await p_text(X, '#sync')).includes('expired or was already used') && !(await foot(X)).includes('saved to your account'), 'reused link refused with message');
  await X.goto('about:blank'); await X.goto('http://localhost:8765/index.html#error=access_denied&error_code=otp_expired&error_description=Email+link+is+invalid+or+has+expired'); await X.waitForTimeout(500);
  ok((await p_text(X, '#sync')).includes('expired or was already used') && await X.evaluate(() => location.hash) === '#data', 'expired-link error from Supabase handled');
  console.log('-- link requested on one device, opened on another (e.g. phone mail app)');
  const P = await device('P', { vw: 390 }), Q = await device('Q');
  await signIn(P, 'kelvin@example.com', Q);
  ok((await p_text(Q, '#sync')).includes('Signed in as') && await n(Q) === 3, 'link opened on another device signs that device in');
  await answer(B, [3, 4]); await B.waitForTimeout(1800);
  ok(remoteN('u-0') === 5, 'device B changes reached the account (5)');

  console.log('-- device A picks up B\'s changes on returning to the tab');
  await A.waitForTimeout(2600);
  await A.evaluate(() => { Object.defineProperty(document, 'visibilityState', { value: 'visible', configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }); await A.waitForTimeout(500);
  ok(await n(A) === 5, 'device A now has 5');

  console.log('-- reload keeps the session');
  await A.reload(); await A.waitForTimeout(600); ok((await foot(A)).includes('saved to your account') && await n(A) === 5, 'still signed in after reload');

  console.log('-- stale write is refused by the newest-wins rule');
  const before = server.rows['u-0'].state_updated;
  sb('upsert', { uid: 'u-0', table: 'trainer_progress', row: { user_id: 'u-0', state: { answers: [] }, state_updated: before - 100000 } });
  ok(remoteN('u-0') === 5, 'older copy did not overwrite the newer one');

  console.log('-- device D: has its own progress, first sign-in → choose account');
  const D1 = await device('D');
  await answer(D1, [0]); await signIn(D1, 'kelvin@example.com');
  ok((await p_text(D1, '#sync')).includes('choose which to keep'), 'conflict choice shown'); ok(await n(D1) === 1 && remoteN('u-0') === 5, 'nothing changed before choosing');
  await D1.evaluate(() => { location.hash = '#home'; }); await D1.waitForTimeout(150); ok(!!(await D1.$('.sync-banner')), 'banner on other pages while choice pending');
  await D1.evaluate(() => { location.hash = '#data'; }); await D1.waitForTimeout(150);
  await D1.screenshot({ path: '/tmp/sync-conflict.png', fullPage: false });
  await D1.click('[data-act="syncpick"][data-v="account"]'); await D1.waitForTimeout(500);
  ok(await n(D1) === 5 && remoteN('u-0') === 5, 'chose account: device D now has 5');

  console.log('-- device E: has its own progress, chooses this browser');
  const E = await device('E');
  await answer(E, [6, 7]); await signIn(E, 'kelvin@example.com');
  await E.click('[data-act="syncpick"][data-v="local"]'); await E.waitForTimeout(500);
  ok(remoteN('u-0') === 2, 'chose browser: account replaced with device E (2)');

  console.log('-- different account is isolated');
  const F = await device('F'); await signIn(F, 'someone@example.com');
  ok(await n(F) === 0 && remoteN('u-1') === 0, 'second user sees none of the first user\'s data');

  console.log('-- sign out and clear');
  await B.reload(); await B.waitForTimeout(600);
  await B.click('[data-act="syncoutclear"]'); await B.click('[data-act="syncoutclear"]'); await B.waitForTimeout(400);
  ok(await n(B) === 0 && (await foot(B)).includes('Sign in to sync'), 'signed out and cleared this browser');
  ok(remoteN('u-0') === 2, 'account copy untouched by sign-out');
  await B.screenshot({ path: '/tmp/sync-signin-phone.png' });
  await signIn(B, 'kelvin@example.com'); ok(await n(B) === 2, 'signing back in restores from account');
  await A.screenshot({ path: '/tmp/sync-signedin.png' });

  for (const p of [A, B, D1, E, F, Q, G]) ok(!p.errs.length, `device ${p.name}: no errors ${p.errs.join('; ')}`);
  console.log('emails sent:', server.sent);
  await b.close(); httpd.close(); console.log(fail ? 'FAILURES ' + fail : 'ALL PASS'); process.exitCode = fail ? 1 : 0;
})();
async function p_text(p, sel) { return (await p.textContent(sel).catch(() => '')) || ''; }
