// Print a domain's primer (section index + heading + text), keyQs and terms, for writing its bank.
const fs = require('fs'), vm = require('vm'), path = require('path'); const root = path.join(__dirname, '..');
const c = {}; vm.createContext(c); const L = f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8').replace(/^const /gm, 'var '), c);
L('js/core.js'); fs.readdirSync(path.join(root, 'content')).filter(f => /^d\d\d/.test(f)).sort().forEach(f => L('content/' + f));
for (const id of process.argv.slice(2)) {
  const d = c.DOMAINS.find(x => x.id === id || x.code === id);
  console.log(`\n######## ${d.code} ${d.id}: ${d.title}\nWHY: ${d.why}`);
  d.primer.forEach((s, i) => console.log(`[${i}] ${s.h}: ${s.body.replace(/<li>/g, '\n - ').replace(/<[^>]+>/g, '').replace(/\n\s*\n/g, '\n').trim()}`));
  console.log('KEYQS: ' + d.keyQs.map(q => typeof q === 'string' ? q : q.q).join(' | '));
  console.log('TERMS: ' + d.terms.map(t => t.t).join(' | '));
  console.log('PITCH/SCEN: ' + (d.scenarios || []).map(s => s.title).join(' | '));
}
