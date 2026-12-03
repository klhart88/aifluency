// Structural checks for leveled domains. Usage: node tools/check_bank.js [domainId ...]
// Loads js/core.js and every content/d*.js the way the page does, then validates each leveled domain.
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const ctx = { console }; vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(path.join(root, f), "utf8").replace(/^const /gm, "var "), ctx, { filename: f });
run("js/core.js");
fs.readdirSync(path.join(root, "content")).filter(f => /^d\d\d-.*\.js$/.test(f)).sort().forEach(f => run("content/" + f));
const DOMAINS = ctx.DOMAINS, want = process.argv.slice(2);
const allTerms = new Set(DOMAINS.flatMap(d => d.terms.map(t => t.t)));
let problems = 0;
const bad = (d, msg) => { problems++; console.log(`  ✗ ${d.code} ${msg}`); };
for (const d of DOMAINS) {
  if (want.length && !want.includes(d.id)) continue;
  const leveled = d.quiz.some(q => q.lv);
  if (!leveled) { if (want.length) console.log(`${d.code} ${d.id}: not leveled yet`); continue; }
  console.log(`${d.code} ${d.title}`);
  const ids = new Set();
  for (const L of [1, 2, 3]) { const n = d.quiz.filter(q => q.lv === L).length; if (n !== 4) bad(d, `level ${L} has ${n} questions (want 4)`); }
  d.quiz.forEach((q, i) => {
    const tag = q.id || `#${i}`;
    if (!q.id) bad(d, `${tag} has no id`); else if (ids.has(q.id)) bad(d, `${tag} duplicate id`); else ids.add(q.id);
    if (!Array.isArray(q.opts) || q.opts.length !== 4) bad(d, `${tag} needs 4 options`);
    if (!(q.a >= 0 && q.a < (q.opts || []).length)) bad(d, `${tag} answer index out of range`);
    if (new Set(q.opts).size !== q.opts.length) bad(d, `${tag} has duplicate options`);
    if (!q.term || !q.def) bad(d, `${tag} missing term/def`);
    if (!q.why) bad(d, `${tag} missing why`);
    if (q.sec == null || !d.primer[q.sec]) bad(d, `${tag} sec ${q.sec} is not a primer section`);
    if (q.card && !allTerms.has(q.card)) bad(d, `${tag} card "${q.card}" matches no term card`);
    if (q.twin) { const t = q.twin; if (!t.q || !t.why || !Array.isArray(t.opts) || t.opts.length !== 4 || !(t.a >= 0 && t.a < 4)) bad(d, `${tag} twin is incomplete`); }
  });
  const answerSpread = [0, 1, 2, 3].map(k => d.quiz.filter(q => q.a === k).length);
  if (Math.max(...answerSpread) > 5) bad(d, `answer positions are lopsided ${JSON.stringify(answerSpread)}`);
  if (!Array.isArray(d.keyQs) || typeof d.keyQs[0] === "string") bad(d, "keyQs not leveled");
  else d.keyQs.forEach((k, i) => { if (!k.lv || !k.q || !k.when) bad(d, `keyQ ${i} incomplete`); if (k.sec != null && !d.primer[k.sec]) bad(d, `keyQ ${i} sec invalid`); });
  const sc = d.scene;
  if (!sc) bad(d, "no scene");
  else {
    const pi = sc.beats.findIndex(b => b.pause), aids = new Set();
    if (!sc.beats[0] || !sc.beats[0].intro) bad(d, "scene should open with an intro beat");
    if (pi < 0) bad(d, "scene has no pause");
    else {
      const opts = sc.beats[pi].options;
      if ([1, 2, 3].some(L => !opts.find(o => o.lv === L))) bad(d, "pause needs one option per level");
      opts.forEach(o => { if (!o.note || !o.outcome || !Array.isArray(o.branch) || !o.branch.length) bad(d, `option L${o.lv} incomplete`); });
    }
    if (!sc.beats.find(b => b.end)) bad(d, "scene has no end beat");
    const castIds = new Set(sc.cast.map(c => c.id));
    const beats = sc.beats.concat(pi >= 0 ? sc.beats[pi].options.flatMap(o => o.branch) : []);
    beats.forEach((b, i) => {
      if (b.who && !castIds.has(b.who)) bad(d, `beat ${i} speaker "${b.who}" not in cast`);
      if (b.action) { if (aids.has(b.action.aid)) bad(d, `duplicate action id ${b.action.aid}`); aids.add(b.action.aid); if (!b.action.label || !b.action.a) bad(d, `action ${b.action.aid} incomplete`); }
    });
  }
  console.log(problems ? "" : "  ✓ all checks pass");
}
process.exitCode = problems ? 1 : 0;
