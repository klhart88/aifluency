// App engine: state, views, events. Loaded last.
// ---------- Start here guide ----------
function viewGuide() {
  const step = (n, title, body, link) => `<div class="week"><div class="wn"><b>${n}</b></div><div class="body"><h3>${title}</h3><div class="prose">${body}</div>${link || ""}</div></div>`;
  return `<div class="page-head"><div class="eyebrow">Start here</div><h1>How to use the trainer</h1><p>The trainer has two halves. The <b>curriculum</b> builds your knowledge across 16 subject areas, called domains. The <b>applied track</b> is your real 13-week discovery plan. They're linked: each week of the plan tells you which domains to study first.</p></div>

  <div class="panel"><h2>Three things that confuse people</h2>
  <div class="sec"><h3>"D01, D02…" means Domain, not Day</h3><p class="prose">There are 16 domains (subject areas), numbered D01 to D16. They are not days or weeks. The applied track is the only part on a calendar, and it uses <b>weeks 1–13</b>. Work through domains at your own pace, in order or following the weekly plan.</p></div>
  <div class="sec"><h3>L1–L3 are maturity levels</h3><div class="prose"><p>Each domain has the same three-step scale:</p>
  <div class="tbl"><table><thead><tr><th>Level</th><th>Meaning</th><th>In a meeting, you can…</th></tr></thead><tbody>
  <tr><td><b>L1 Aware</b></td><td>You recognize the terms</td><td>Follow the conversation</td></tr>
  <tr><td><b>L2 Conversant</b></td><td>You can explain it accurately</td><td>Explain it to a colleague and tell look-alike terms apart</td></tr>
  <tr><td><b>L3 Fluent</b></td><td>You can use it</td><td>Ask the right question at the right moment and catch a weak claim</td></tr>
  </tbody></table></div><p>Choosing 0 means you haven't encountered the domain yet. A fourth level, <b>Advisory</b> (making and defending recommendations), is planned for a future V2-Expert release.</p></div></div>
  <div class="sec"><h3>Two different scores per domain</h3><p class="prose"><b>Baseline</b> is a quick self-rating you give once at the start (the orange tick on the map). <b>Your level</b> is earned in each domain's quiz: pass a level with 3 of its 4 questions, at that level and every level below. D01 has the new leveled quiz; the other domains still use can-do checks until theirs arrive. The gap between baseline and level shows where you overrated or underrated yourself.</p></div></div>

  <div class="panel"><h2>Getting started (about 30 minutes)</h2>
  ${step(1, "Set your baseline (5 minutes)", `<p>Open <b>Baseline</b>. For <b>each</b> of the 16 domains, click <b>one</b> button, 0 to L3, for where you honestly are today. One click per row. Skip any you're unsure of; you can change them later.</p>`, `<div class="row"><a class="btn primary" href="#assess">Open Baseline</a></div>`)}
  ${step(2, "Pick a role lens (optional)", `<p>On the Dashboard or Curriculum, the chips at the top filter domains to one of your roles: Scrum Master, Cyber AI Leader or Audit/Risk GRC. "All roles" shows everything.</p>`)}
  ${step(3, "Do your first module", `<p>Open the module the Dashboard recommends (or D01) and work through its tabs from left to right (see below).</p>`, `<div class="row"><a class="btn" href="#m-foundations">Open D01</a></div>`)}
  ${step(4, "Open the applied track, week 1", `<p>Week 1 starts Monday, November 16. Each week has a numbered task checklist, with scripts and templates shown right inside the task.</p>`, `<div class="row"><a class="btn" href="#applied">Open Applied track</a></div>`)}
  </div>

  <div class="panel"><h2>Inside a module: the five tabs</h2>
  <div class="tbl"><table><thead><tr><th>Tab</th><th>What to do</th><th>Time</th></tr></thead><tbody>
  <tr><td><b>Learn</b></td><td>Read the primer, then try the "questions fluent people ask": decide what you'd ask before revealing each one. These questions are the ones to use in real meetings.</td><td>20–40 min</td></tr>
  <tr><td><b>Can-do</b></td><td>Check each statement you could genuinely demonstrate. Your level is the highest level where <i>every</i> statement is checked. Start with L1 and L2; leave L3 until you've done the practice.</td><td>5 min</td></tr>
  <tr><td><b>Quiz</b></td><td>Pick an answer, then say how sure you are to lock it in. The explanation starts with a plain definition of the key term. If you miss one, say whether you didn't know the term (it goes into today's flashcards) or chose wrong (you get a link to the right primer section). Retake any time; your best score is kept.</td><td>5 min</td></tr>
  <tr><td><b>Practice</b></td><td><b>Explain it back</b>: write a concept in your own words and get it graded. <b>Scenario drill</b>: answer a realistic situation, then get feedback or reveal the key points. <b>Decode the pitch</b>: translate a vendor claim.</td><td>20–30 min</td></tr>
  <tr><td><b>Terms</b></td><td>The key vocabulary. These go into your flashcard deck automatically.</td><td>5 min</td></tr>
  </tbody></table></div>
  <p class="muted" style="font-size:.85rem">A fair rule: check L3 statements once you've scored L3 on that module's scenario or explain-back, or held the matching role-play.</p></div>

  <div class="panel"><h2>Other pages</h2>
  <div class="tbl"><table><tbody>
  <tr><td><b>Practice studio</b></td><td>Pick a counterpart (CISO, Chief Audit Executive, your Fraud & Risk Director…). They open the conversation; you reply in the box and click Send. After a few exchanges, click <b>Debrief me</b> for a scored review. The capstone case is at the bottom.</td></tr>
  <tr><td><b>Flashcards</b></td><td>Read the term, say the definition aloud, flip, then rate yourself. <i>Again</i> brings it back today, <i>Got it</i> spaces it out, <i>Easy</i> spaces it further. 10 minutes a day is plenty.</td></tr>
  <tr><td><b>Applied track</b></td><td>Your 13-week plan. Work the numbered tasks in each week, then tick Action and Exit evidence when done. The other tabs (Conversations, Findings register, AI exposure map, Gates) are where the tasks send you to record things.</td></tr>
  <tr><td><b>Field notes</b></td><td>Your private casebook. Log a real encounter from work, in sanitized form, and it becomes a drill you can answer and a role-play you can replay. Drills from your cases also appear on the Practice tab of the domains they're tagged to.</td></tr>
  <tr><td><b>Glossary</b></td><td>Search every term across all domains.</td></tr>
  </tbody></table></div></div>

  <div class="panel"><h2>How to structure your answers</h2>
  <div class="tbl"><table><thead><tr><th>Exercise</th><th>Structure</th><th>Notes</th></tr></thead><tbody>
  <tr><td><b>Scenario drills</b></td><td>Clarify → Classify → Consequences → Controls → Next step</td><td>Ask the 2–3 facts you need before giving a verdict. Scale it down for narrow questions.</td></tr>
  <tr><td><b>Decode the pitch</b></td><td>Decode → Discriminating questions → Evidence that would convince you</td><td>Say what the claim most likely means technically, ask the 3–4 questions that tell the versions apart, then name the proof you'd accept.</td></tr>
  <tr><td><b>Explain it back</b></td><td>Definition → What it's confused with → Why it matters</td><td>Precision beats length. Tie it to risk or decisions.</td></tr>
  <tr><td><b>Role-play / real meetings</b></td><td>Lead with a question; let the structure surface naturally</td><td>Don't recite a framework. People hear good questions.</td></tr>
  </tbody></table></div></div>

  <div class="panel"><h2>A suggested weekly rhythm (3–5 hours)</h2>
  <ul class="pts">
  <li><b>Monday</b>: open the applied track's current week and read its tasks. Do the "Prep" tasks first; they point to the modules you need.</li>
  <li><b>During the week</b>: complete one module (Learn → Can-do → Quiz → Practice), plus the week's outreach tasks.</li>
  <li><b>Daily, 10 minutes</b>: flashcards.</li>
  <li><b>Once a week</b>: one role-play matched to that week's conversation.</li>
  <li><b>Friday</b>: the weekly check-in, then tick Action and Exit evidence.</li>
  </ul></div>`;
}

// ---------- Field notes / private casebook ----------
let CASES = { items: [] };
try { const r = localStorage.getItem("aift-cases-v2"); if (r) CASES = JSON.parse(r); } catch (e) {}
const CB = { ref: null, saving: false, pending: false, timer: null, view: "list", openId: null, draft: blankDraft(), flags: null, checking: false, busy: {}, delArm: null, msg: "" };
function blankDraft() { return { mode: "participant", title: "", date: localISO(), setting: "Meeting", role: "", happened: "", response: "", outcome: "", wish: "", unfamiliar: "", domains: [], confirmed: false }; }
function syncCaseCards() {
  for (let i = CARDS.length - 1; i >= 0; i--) if (CARDS[i].key.startsWith("case:")) CARDS.splice(i, 1);
  for (const c of CASES.items) (c.drill && c.drill.concepts || []).forEach((k, i) => {
    const dom = D[k.domain] ? k.domain : (c.drill.domains || []).find(x => D[x]); if (!dom || !k.term) return;
    CARDS.push({ key: `case:${c.id}:${i}`, dom, t: k.term, d: k.explain || "" });
  });
}

async function initCasebook(db, id) {
  const ref = db.doc("data/users/" + id + "/" + DOC_CASES);
  try {
    const snap = await ref.get();
    if (snap.exists) { let remote = null; try { remote = JSON.parse(snap.data().cases); } catch (e) {} if (remote && (remote.updated || 0) >= (CASES.updated || 0)) CASES = remote; else if (CASES.items.length) setTimeout(cbFlush, 0); }
    else if (CASES.items.length) setTimeout(cbFlush, 0);
    CB.ref = ref;
  } catch (e) {}
  syncCaseCards();
}
function cbSave() {
  CASES.updated = Date.now(); syncCaseCards();
  try { localStorage.setItem(KEY_CASES, JSON.stringify(CASES)); } catch (e) {}
  if (CB.ref) { clearTimeout(CB.timer); CB.timer = setTimeout(cbFlush, 1000); }
}
async function cbFlush() {
  if (!CB.ref) return;
  if (CB.saving) { CB.pending = true; return; }
  CB.saving = true;
  syncCaseCards();
  try { await CB.ref.set({ cases: JSON.stringify(CASES), updated: CASES.updated || Date.now() }); } catch (e) {}
  CB.saving = false;
  if (CB.pending) { CB.pending = false; cbFlush(); }
}
function caseById(id) { return CASES.items.find(c => c.id === id); }
function casesFor(domainId) { return CASES.items.filter(c => c.drill && (c.drill.domains || []).includes(domainId)); }

function getPersona(id) {
  if (id && id.startsWith("case:")) {
    const c = caseById(id.slice(5));
    if (c && c.drill) return { id, name: c.drill.counterpart || c.role || "Counterpart", tag: "Your case", rules: `You are ${c.drill.counterpart || c.role || "a senior stakeholder"} in a large US enterprise. Situation: ${c.drill.setup} ${c.drill.persona_rules || ""} Recreate the dynamics of this encounter realistically, using only generic, fictional details.` };
  }
  return PERSONAS.find(x => x.id === id);
}

const SETTINGS = ["Meeting", "1:1", "Email / chat", "Vendor call", "Steering / governance forum", "Other"];
function viewCasebook() {
  let h = `<div class="page-head"><div class="eyebrow">Field notes</div><h1>Your casebook</h1><p>Log real encounters from work: a question you were asked, a claim someone made, a conversation that went sideways. Each one becomes a private drill and a role-play you can replay. The casebook is visible only to you.</p></div>
  <div class="note">Sanitize before you save: no names of people, vendors, applications or internal systems, and no security details, audit specifics or figures. Write roles instead ("a business-unit VP", "an HR SaaS vendor"). ${SAMPLE ? "Use <b>Check for sensitive details</b>: Claude flags what to generalize. Your draft is sent to Claude on your account for that check." : ""}</div>
  <div class="tabs"><button class="${CB.view === "list" ? "on" : ""}" data-act="cbview" data-v="list">Casebook (${CASES.items.length})</button><button class="${CB.view === "new" ? "on" : ""}" data-act="cbview" data-v="new">Log an encounter</button>${CB.openId && caseById(CB.openId) ? `<button class="${CB.view === "case" ? "on" : ""}" data-act="cbview" data-v="case">Open case</button>` : ""}</div>`;
  if (CB.view === "new") h += cbForm();
  else if (CB.view === "case" && caseById(CB.openId)) h += cbCase(caseById(CB.openId));
  else h += cbList();
  return h;
}
function cbList() {
  if (!CASES.items.length) return `<div class="panel"><h3>No cases yet</h3><p class="muted">Your first case could be the Director conversation in week 1: what she said about AI scoping and how you responded.</p><div class="row"><button class="btn primary" data-act="cbview" data-v="new">Log an encounter</button></div></div>`;
  return `<div class="panel">${CASES.items.slice().sort((a, b) => (b.date || "").localeCompare(a.date || "")).map(c => `<div class="assess-row"><div><div class="eyebrow">${esc(c.date)} · ${esc(c.setting)}${c.role ? " · " + esc(c.role) : ""}</div><b>${esc(c.drill ? c.drill.title : c.title || "Untitled encounter")}</b><div class="row" style="margin-top:4px">${(c.drill ? c.drill.domains : c.domains || []).filter(d => D[d]).map(d => `<span class="tag">${D[d].code}</span>`).join("")}${c.mode === "observer" ? `<span class="status">Observed</span>` : ""}${c.drill ? `<span class="status Done">Drill ready</span>` : `<span class="status">Notes only</span>`}${c.res ? `<span class="status">Best L${c.res.level}</span>` : ""}</div></div><div class="row"><button class="btn" data-act="cbopen" data-id="${c.id}">Open</button></div></div>`).join("")}</div>`;
}
function cbForm() {
  const d = CB.draft;
  const ta = (k, label, ph) => `<label class="fl" for="cbf-${k}">${label}<textarea id="cbf-${k}" data-act="cbfield" data-k="${k}" placeholder="${ph}">${esc(d[k])}</textarea></label>`;
  const obs = d.mode === "observer";
  let h = `<div class="panel"><div class="fl">Your role in this encounter<div class="row"><button class="chip ${!obs ? "on" : ""}" data-act="cbmode" data-v="participant">I took part</button><button class="chip ${obs ? "on" : ""}" data-act="cbmode" data-v="observer">I observed</button></div></div>
  <p class="muted" style="font-size:.85rem">${obs ? "Observer mode: capture what you saw and what was new to you. Claude explains the unfamiliar concepts, adds them to your flashcards, links them to the right domain, and builds a drill where you step into the role of the person who had to handle it." : "Participant mode: Claude builds a drill from what you said, including what a fluent (level-3) response would have added."}</p>
  <div class="grid2" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)">
    <label class="fl" for="cbf-title">Short title<input type="text" id="cbf-title" data-act="cbfield" data-k="title" value="${esc(d.title)}" placeholder="e.g. Pushback on AI intake ownership"></label>
    <label class="fl" for="cbf-role">${obs ? "Who was involved (roles, no names)" : "Counterpart's role (no names)"}<input type="text" id="cbf-role" data-act="cbfield" data-k="role" value="${esc(d.role)}" placeholder="e.g. Director, Fraud & Risk"></label>
    <label class="fl" for="cbf-date">Date<input type="text" id="cbf-date" data-act="cbfield" data-k="date" value="${esc(d.date)}"></label>
    <label class="fl" for="cbf-setting">Setting<select id="cbf-setting" data-act="cbfield" data-k="setting">${SETTINGS.map(s => `<option ${d.setting === s ? "selected" : ""}>${s}</option>`).join("")}</select></label></div>
    ${ta("happened", "What happened: what was asked, claimed or proposed", obs ? "Describe the discussion you witnessed…" : "Describe the situation and what the other person said…")}
    ${obs ? ta("response", "How it was handled (by others in the room)", "What the people involved said or decided…") : ta("response", "How you responded", "What you actually said or did…")}
    ${ta("outcome", "Outcome", "Where it landed, and any next step…")}
    ${obs ? ta("unfamiliar", "What was new or unfamiliar to you", "Terms, concepts, frameworks or arguments you didn't recognize, or want to understand better…") : ta("wish", "What you wish you'd said or asked (optional)", "With hindsight…")}
    <div class="fl">Related domains (optional; Claude will suggest them too)<div class="row">${DOMAINS.map(x => `<button class="chip ${d.domains.includes(x.id) ? "on" : ""}" data-act="cbdom" data-v="${x.id}" title="${esc(x.title)}">${x.code}</button>`).join("")}</div></div>
    <div class="row">${SAMPLE ? `<button class="btn" data-act="cbcheck" ${CB.checking ? "disabled" : ""}>${CB.checking ? "Checking…" : "Check for sensitive details"}</button>` : ""}</div>
    <div id="cbflags">${cbFlagsHTML()}</div>
    <label class="check ${d.confirmed ? "done" : ""}"><input type="checkbox" id="cbf-confirm" data-act="cbconfirm" ${d.confirmed ? "checked" : ""}><span>I've removed names of people, vendors, applications and systems, and any security, audit or financial specifics.</span></label>
    ${CB.msg ? `<div class="note">${esc(CB.msg)}</div>` : ""}
    <div class="row"><button class="btn primary" data-act="cbsave" ${d.confirmed && d.happened.trim() ? "" : "disabled"}>Save to casebook${SAMPLE ? " and build drill" : ""}</button><button class="btn ghost" data-act="cbclear">Clear form</button></div></div>`;
  return h;
}
function cbFlagsHTML() {
  if (!CB.flags) return "";
  if (!CB.flags.length) return `<div class="fb"><p>No sensitive details spotted. Still give it a final read yourself.</p></div>`;
  return `<div class="fb"><h4>Suggested generalizations</h4><ul>${CB.flags.map(f => `<li><b>${esc(f.text)}</b> → ${esc(f.replace)} <span class="muted">(${esc(f.why)})</span></li>`).join("")}</ul><div class="row"><button class="btn sm primary" data-act="cbapply">Apply all replacements</button></div></div>`;
}
function cbCase(c) {
  const dr = c.drill;
  let h = `<div class="panel"><div class="row between"><div><div class="eyebrow">${esc(c.date)} · ${esc(c.setting)}${c.role ? " · " + esc(c.role) : ""}</div><h2>${esc(dr ? dr.title : c.title || "Untitled encounter")}</h2></div><div class="row">${dr && SAMPLE ? `<button class="btn" data-act="cbreplay" data-id="${c.id}">Replay as role-play</button>` : ""}<button class="btn ghost" data-act="cbdel" data-id="${c.id}">${CB.delArm === c.id ? "Confirm delete" : "Delete"}</button></div></div>
  <details><summary>Your original notes${c.mode === "observer" ? " (observed)" : ""}</summary><div class="stk"><p><b>What happened:</b> ${esc(c.happened)}</p><p><b>${c.mode === "observer" ? "How it was handled" : "Your response"}:</b> ${esc(c.response)}</p><p><b>Outcome:</b> ${esc(c.outcome)}</p>${c.wish ? `<p><b>Wish I'd said:</b> ${esc(c.wish)}</p>` : ""}${c.unfamiliar ? `<p><b>New to me:</b> ${esc(c.unfamiliar)}</p>` : ""}</div></details></div>`;
  if (dr && dr.concepts && dr.concepts.length) {
    h += `<div class="panel"><div class="eyebrow">New concepts from this encounter · added to your flashcards</div>${dr.concepts.map(k => { const d = D[k.domain]; const lv = d ? level(d.id) : null; return `<div class="sec"><h3>${esc(k.term)}</h3><p class="prose">${esc(k.explain)}</p>${d ? `<div class="row"><a class="chip" href="#m-${d.id}">${d.code} ${esc(d.title)}</a><span class="muted" style="font-size:.82rem">${lv < 2 ? `You're at L${lv} here. This domain covers it in depth, so it's a good one to bring forward.` : `You're at L${lv} here. Revisit the primer to connect it.`}</span></div>` : ""}</div>`; }).join("")}</div>`;
  }
  if (!dr) {
    h += `<div class="panel"><p class="muted">${SAMPLE ? "This case has no drill yet." : "Drills are generated by Claude, which isn't available in this view. Your notes are saved."}</p>${SAMPLE ? `<div class="row"><button class="btn primary" data-act="cbbuild" data-id="${c.id}" ${CB.busy[c.id] ? "disabled" : ""}>${CB.busy[c.id] ? "Building…" : "Build drill"}</button></div>` : ""}</div>`;
    return h;
  }
  h += `<div class="panel"><div class="eyebrow">Drill from your casebook</div><p>${esc(dr.setup)}</p><p><b>${esc(dr.ask)}</b></p><div class="row">${(dr.domains || []).filter(x => D[x]).map(x => `<a class="chip" href="#m-${x}">${D[x].code} ${esc(D[x].title)}</a>`).join("")}</div>
  <label class="fl" for="cbans-${c.id}">${c.mode === "observer" ? "How would you have handled it?" : "Your answer"} (try Clarify → Classify → Consequences → Controls → Next step)<textarea id="cbans-${c.id}" data-act="cbans" data-id="${c.id}" placeholder="Answer as you'd want to in the room…">${esc(c.answer || "")}</textarea></label>
  <div class="row">${SAMPLE ? `<button class="btn primary" data-act="cbgrade" data-id="${c.id}" ${CB.busy[c.id] ? "disabled" : ""}>${CB.busy[c.id] ? "Reviewing…" : "Get feedback from Claude"}</button>` : ""}<button class="btn" data-act="cbreveal" data-id="${c.id}">${c.revealed ? "Hide key points" : "Reveal key points"}</button></div>
  <div id="cbout-${c.id}">${c.res ? fbHTML(c.res, "scenario") : ""}</div>
  ${c.revealed ? `<div class="fb"><h4>Key points</h4><ul>${dr.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul></div>` : ""}</div>`;
  return h;
}

async function cbBuildDrill(c) {
  if (c.mode === "observer") {
    const lv = DOMAINS.map(d => `${d.id} (${d.title}): learner level L${level(d.id)}`).join("; ");
    const p2 = `You turn a sanitized work encounter that the learner OBSERVED (they did not take part) into learning material for ${LEARNER}.\n${RUBRIC}\nDomains with the learner's current level: ${lv}.\n\nEncounter (setting: ${c.setting}; people involved: ${c.role || "unspecified"}):\nWhat happened: """${c.happened}"""\nHow others handled it: """${c.response}"""\nOutcome: """${c.outcome}"""\nWhat was new or unfamiliar to the learner: """${c.unfamiliar || ""}"""\n\nDo three things. (1) Explain each unfamiliar concept, plus any other key concept the encounter depends on, in 2-3 plain sentences, and map each to the best-fitting domain id. (2) Write a generic, third-person scenario keeping the real dynamics but no names, and ask the learner how THEY would have handled it if they were the person responsible. (3) Write reference points a fluent (level-3) practitioner would cover, noting where the people observed did well or missed something.\nReply with only JSON: {"title":"short title","concepts":[{"term":"...","explain":"2-3 sentences","domain":"domain id"}],"setup":"3-5 sentences","ask":"the question","points":["6-8 reference points"],"domains":["1-3 domain ids"],"counterpart":"generic role of the person who raised the issue","persona_rules":"2-3 sentences on how this counterpart behaves, for a role-play where the learner handles it"}`;
    const r2 = await SAMPLE.json(p2, { cache: false });
    if (!r2 || !r2.setup || !Array.isArray(r2.points)) throw { code: "invalid_json" };
    r2.domains = (r2.domains || []).filter(x => D[x]); if (!r2.domains.length) r2.domains = c.domains.slice(0, 3);
    r2.concepts = Array.isArray(r2.concepts) ? r2.concepts.filter(k => k && k.term) : [];
    return r2;
  }
  const prompt = `You turn a learner's sanitized work encounter into a practice scenario for ${LEARNER}.\n${RUBRIC}\nDomains available (use ids): ${DOMAINS.map(d => d.id + " = " + d.title).join("; ")}.\n\nEncounter (setting: ${c.setting}; counterpart role: ${c.role || "unspecified"}):\nWhat happened: """${c.happened}"""\nHow the learner responded: """${c.response}"""\nOutcome: """${c.outcome}"""\nWhat they wish they'd said: """${c.wish || ""}"""\n\nWrite a generic, third-person scenario that keeps the real dynamics but no names or identifying details. The reference points should be what a fluent (level-3) practitioner would say or ask, including what the learner's actual response missed.\nReply with only JSON: {"title":"short title","setup":"3-5 sentences","ask":"the question to answer","points":["6-8 reference points"],"domains":["1-3 domain ids"],"counterpart":"generic role","persona_rules":"2-3 sentences on how this counterpart behaves, for a role-play replay"}`;
  const r = await SAMPLE.json(prompt, { cache: false });
  if (!r || !r.setup || !Array.isArray(r.points)) throw { code: "invalid_json" };
  r.domains = (r.domains || []).filter(x => D[x]);
  if (!r.domains.length) r.domains = c.domains.slice(0, 3);
  return r;
}

document.addEventListener("click", async e => {
  const el = e.target.closest("[data-act]"); if (!el) return;
  const a = el.dataset.act; if (!a.startsWith("cb")) return;
  if (a === "cbview") { CB.view = el.dataset.v; CB.msg = ""; render(); }
  else if (a === "cbmode") { CB.draft.mode = el.dataset.v; render(); }
  else if (a === "cbdom") { const v = el.dataset.v, ds = CB.draft.domains; CB.draft.domains = ds.includes(v) ? ds.filter(x => x !== v) : ds.concat(v); render(); }
  else if (a === "cbclear") { CB.draft = blankDraft(); CB.flags = null; CB.msg = ""; render(); }
  else if (a === "cbcheck") {
    const d = CB.draft; if (!d.happened.trim()) { toast("Describe what happened first"); return; }
    CB.checking = true; render();
    const prompt = `Review this work-encounter note for details that should not be stored in a personal training tool: names of people; names of the company, vendors, products, applications or internal systems; security vulnerabilities, configurations or incidents; specific audit findings; financial figures; customer or employee data. Suggest a generic replacement for each (for example a role or category).\n\nTitle: ${d.title}\nCounterpart role: ${d.role}\nWhat happened: ${d.happened}\nResponse: ${d.response}\nOutcome: ${d.outcome}\nWish: ${d.wish}\nUnfamiliar: ${d.unfamiliar}\n\nReply with only JSON: {"flags":[{"text":"exact phrase as written","why":"short reason","replace":"generic replacement"}]}`;
    try { const r = await SAMPLE.json(prompt, { cache: false, modelTier: "quick" }); CB.flags = Array.isArray(r.flags) ? r.flags.filter(f => f && f.text) : []; }
    catch (err) { CB.msg = sampleErr(err) || "The check didn't complete."; }
    CB.checking = false; render();
  }
  else if (a === "cbapply") {
    const d = CB.draft;
    for (const f of CB.flags || []) for (const k of ["title", "role", "happened", "response", "outcome", "wish", "unfamiliar"]) d[k] = d[k].split(f.text).join(f.replace);
    CB.flags = null; toast("Replacements applied"); render();
  }
  else if (a === "cbsave") {
    const d = CB.draft;
    const c = Object.assign({}, d, { id: "c" + Date.now().toString(36), drill: null }); delete c.confirmed;
    CASES.items.push(c); cbSave();
    CB.draft = blankDraft(); CB.flags = null; CB.openId = c.id; CB.view = "case"; render();
    if (SAMPLE) cbBuild(c.id);
  }
  else if (a === "cbopen") { CB.openId = el.dataset.id; CB.view = "case"; CB.delArm = null; render(); window.scrollTo(0, 0); }
  else if (a === "cbbuild") { cbBuild(el.dataset.id); }
  else if (a === "cbreveal") { const c = caseById(el.dataset.id); c.revealed = !c.revealed; cbSave(); render(); }
  else if (a === "cbgrade") {
    const c = caseById(el.dataset.id), text = (c.answer || "").trim();
    if (text.length < 40) { toast("Write your answer first"); return; }
    CB.busy[c.id] = true; render();
    try { const r = await gradeJSON("scenario", { domain: (c.drill.domains || []).map(x => D[x].title).join(", "), setup: c.drill.setup, ask: c.drill.ask, points: c.drill.points, text }); c.res = r; cbSave(); }
    catch (err) { CB.busy[c.id] = false; render(); const o = $("#cbout-" + c.id); if (o) o.innerHTML = `<div class="note">${esc(sampleErr(err))}</div>`; return; }
    CB.busy[c.id] = false; render();
  }
  else if (a === "cbreplay") { if (RP.ctl) RP.ctl.abort(); RP.persona = "case:" + el.dataset.id; RP.turns = []; RP.debrief = null; RP.err = ""; location.hash = "#practice"; rpCall(); }
  else if (a === "cbdel") { const id = el.dataset.id; if (CB.delArm === id) { CASES.items = CASES.items.filter(c => c.id !== id); CB.delArm = null; CB.openId = null; CB.view = "list"; cbSave(); } else CB.delArm = id; render(); }
});
async function cbBuild(id) {
  const c = caseById(id); if (!c) return;
  CB.busy[id] = true; render();
  try { c.drill = await cbBuildDrill(c); cbSave(); }
  catch (err) { CB.msg = sampleErr(err) || "The drill couldn't be built. Try Build drill again."; }
  CB.busy[id] = false; render();
}
document.addEventListener("input", e => {
  const el = e.target, a = el.dataset && el.dataset.act; if (!a) return;
  if (a === "cbfield") { CB.draft[el.dataset.k] = el.value; const b = document.querySelector('[data-act="cbsave"]'); if (b) b.disabled = !(CB.draft.confirmed && CB.draft.happened.trim()); }
  else if (a === "cbans") { const c = caseById(el.dataset.id); if (c) { c.answer = el.value; cbSave(); } }
});
document.addEventListener("change", e => {
  const el = e.target, a = el.dataset && el.dataset.act; if (!a) return;
  if (a === "cbfield" && el.tagName === "SELECT") CB.draft[el.dataset.k] = el.value;
  else if (a === "cbconfirm") { CB.draft.confirmed = el.checked; render(); }
});

// ================= App =================
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const D = Object.fromEntries(DOMAINS.map(d => [d.id, d]));
const CARDS = DOMAINS.flatMap(d => d.terms.map((t, i) => ({ key: d.id + ":" + i, dom: d.id, t: t.t, d: t.d })));
// Cards added when a learner says "I didn't know the term" and the term has no card yet.
function syncQuizCards() {
  for (let i = CARDS.length - 1; i >= 0; i--) if (CARDS[i].key.startsWith("qterm:")) CARDS.splice(i, 1);
  for (const c of (S.qcards || [])) CARDS.push(c);
}
const BOX_DAYS = [0, 1, 2, 4, 8, 16, 32];
const LEARNER = "a Scrum Master on an AI & Robotics team inside Cybersecurity at a large US enterprise, who aspires to lead AI transformation and enablement and is exploring an Audit/Risk GRC product-owner role (LogicGate implementation, scoping AI exposure across the application portfolio)";

function localISO(d = new Date()) { const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000); return z.toISOString().slice(0, 10); }
function addDays(iso, n) { const d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() + n); return localISO(d); }

// ---------- State ----------
function defaultState() {
  return { v: 2, baseline: {}, cando: {}, quiz: {}, practice: {}, cards: {}, debriefs: [], answers: [], qcards: [], scenes: {}, flags: [],
    applied: { weeks: {}, gates: {}, stake: {}, findings: APPLIED.findingsSeed.map(f => ({ ...f })), exposure: {} },
    lens: "all", updated: 0 };
}
function hydrate(raw) {
  const s = Object.assign(defaultState(), raw || {});
  s.applied = Object.assign(defaultState().applied, (raw && raw.applied) || {});
  return s;
}
let S = defaultState();
// Schema v2 uses new storage keys, so the app starts fresh; v1 data stays where it was for "Export my data".
const KEY_STATE = "aift-state-v2", KEY_CASES = "aift-cases-v2", DOC_STATE = "trainer-v2", DOC_CASES = "casebook-v2";
const V1 = { localState: "aift-state", localCases: "aift-cases", docState: "trainer", docCases: "casebook" };
try { const r = localStorage.getItem(KEY_STATE); if (r) S = hydrate(JSON.parse(r)); } catch (e) {}
syncQuizCards();

const store = { ref: null, saving: false, pending: false, timer: null, mode: "local" };
const CAPS = { db: null, uid: null };
let SAMPLE = null;

function save() {
  S.updated = Date.now();
  try { localStorage.setItem(KEY_STATE, JSON.stringify(S)); } catch (e) {}
  if (store.ref) { clearTimeout(store.timer); store.timer = setTimeout(flush, 1200); }
}
async function flush() {
  if (!store.ref) return;
  if (store.saving) { store.pending = true; return; }
  store.saving = true;
  try { await store.ref.set({ state: JSON.stringify(S), updated: S.updated }); setStatus("account"); }
  catch (e) { setStatus("local"); }
  store.saving = false;
  if (store.pending) { store.pending = false; flush(); }
}
function setStatus(m) { store.mode = m; const el = $("#savestat"); if (el) el.innerHTML = statusHTML(); }
function statusHTML() {
  if (store.mode === "account") return `<span><span class="dot ok"></span>Progress saved to your account</span>`;
  if (store.mode === "signedout") return `<span><span class="dot"></span>Saved in this browser · <a href="#data">Sign in to sync</a></span>`;
  return `<span><span class="dot"></span>Progress saved in this browser</span>`;
}

async function initCaps() {
  if (!window.claude || !window.claude.use) return;
  try {
    const [db, user, sample] = await Promise.all([claude.use("db"), claude.use("user"), claude.use("sample")]);
    SAMPLE = sample || null;
    if (db && user) {
      const id = await user.id();
      if (id) {
        const ref = db.doc("data/users/" + id + "/" + DOC_STATE);
        CAPS.db = db; CAPS.uid = id;
        const snap = await Promise.race([ref.get(), new Promise((_, rej) => setTimeout(() => rej({ code: "timeout" }), 10000))]);
        let push = false;
        if (snap.exists) {
          const data = snap.data();
          let remote = null; try { remote = JSON.parse(data.state); } catch (e) {}
          if (remote && (remote.updated || 0) >= (S.updated || 0)) { S = hydrate(remote); try { localStorage.setItem(KEY_STATE, JSON.stringify(S)); } catch (e) {} }
          else push = true;
        } else if (S.updated) push = true;
        store.ref = ref; setStatus("account");
        await initCasebook(db, id);
        if (push) flush();
      }
    }
  } catch (e) { /* stay local */ }
  syncQuizCards(); backfillLightReview(); render();
}

// ---------- Answer log (schema v2) ----------
// One record per quiz answer. conf and miss are filled in by the feedback engine (phase 2).
const quizAttempt = {};
const ANSWER_CAP = 3000;
function quizItem(d, k) {
  k = String(k);
  if (k.endsWith("t")) { const b = d.quiz[Number(k.slice(0, -1))]; return Object.assign({ term: b.term, def: b.def, sec: b.sec, card: b.card }, b.twin, { id: (b.id || `${d.id}:q${k.slice(0, -1)}`) + "-t", lv: b.lv, isTwin: true }); }
  const q = d.quiz[Number(k)]; return q.id ? q : Object.assign({ id: `${d.id}:q${k}` }, q);
}
function logAnswer(dom, k, choice, ok, conf) {
  const q = quizItem(D[dom], k);
  if (!quizAttempt[dom]) quizAttempt[dom] = dom + "-" + Date.now().toString(36);
  S.answers.push({ item: q.id, dom, lv: q.lv || null, twin: q.isTwin || undefined, choice, ok, conf: conf || null, miss: null, at: new Date().toISOString(), att: quizAttempt[dom] });
  if (S.answers.length > ANSWER_CAP) S.answers = S.answers.slice(-ANSWER_CAP);
  save();
}

// ---------- Quiz-evidenced level (phase 4) ----------
// A domain is "leveled" once its quiz items carry lv. Its level comes from the latest answer to each
// non-twin item: pass a level with PASS_AT of its items right, at that level and every level below.
const PASS_AT = 3;
function isLeveled(d) { return d.quiz.some(q => q.lv); }
function quizLevel(id) {
  const d = D[id], latest = {};
  for (const r of S.answers) if (r.dom === id && !r.twin) latest[r.item] = r.ok;
  let lv = 0, open = true; const per = [];
  for (let L = 1; L <= MAXL; L++) {
    const items = d.quiz.filter(q => q.lv === L), done = items.filter(q => q.id in latest), right = items.filter(q => latest[q.id]).length;
    const need = Math.min(PASS_AT, items.length), pass = items.length > 0 && done.length === items.length && right >= need;
    per.push({ L, total: items.length, answered: done.length, right, need, pass });
    if (open && pass) lv = L; else open = false;
  }
  return { lv, per };
}
// ---------- Quiz feedback (phase 2) ----------
const quizPend = {}, quizConf = {}, quizMiss = {};
const CONF = [["sure", "Sure"], ["think", "Think so"], ["guess", "Guessing"]];
const CONF_LABEL = { sure: "you were sure", think: "you thought so", guess: "you were guessing" };
function findCard(dom, t) { return t ? (CARDS.find(c => c.dom === dom && c.t === t) || CARDS.find(c => c.t === t)) : null; }
function quizFeedback(d, q, k, s, cf, ms) {
  const ok = s === q.a, i = k;
  let h = `<div class="explain">`;
  if (q.term) h += `<p class="defn"><b>${esc(q.term)}</b>: ${esc(q.def)}</p>`;
  h += `<p>${ok ? (cf === "guess" ? "Correct, but you were guessing. " : "Correct. ") : (cf === "sure" ? "Not quite, and you were sure, so this is worth a closer look. " : "Not quite. ")}${esc(q.why)}</p>`;
  const review = q.sec != null && d.primer[q.sec] ? `<button class="btn sm" data-act="qreview" data-d="${d.id}" data-sec="${q.sec}">Review: ${esc(d.primer[q.sec].h)}</button>` : "";
  if (!ok && q.twin && !ms) {
    h += `<p class="muted">Try the same idea in plain language, just below. It shows whether the gap is the term or the idea.</p>`;
  } else if (!ok && q.twin && ms === "term") {
    h += `<p class="muted">You got the plain-language version right, so the idea is there and the term was the gap. Added <b>${esc(q.term)}</b> to today's flashcards.</p>${review ? `<div class="row">${review}</div>` : ""}`;
  } else if (!ok && q.twin && ms === "concept") {
    h += `<p class="muted">The plain-language version was missed too, so the idea itself needs another look.</p>${review ? `<div class="row">${review}</div>` : ""}`;
  } else if (q.isTwin) {
    // the twin's verdict is reported on its jargon question above
  } else if (!ok && !ms) {
    h += `<div class="confrow"><span class="muted">Why did you miss it?</span><button class="btn sm" data-act="qmiss" data-d="${d.id}" data-q="${i}" data-v="term">I didn't know the term</button><button class="btn sm" data-act="qmiss" data-d="${d.id}" data-q="${i}" data-v="concept">I knew the term but chose wrong</button></div>`;
  } else if (!ok && ms === "term") {
    h += `<p class="muted">Added <b>${esc(q.term || "this term")}</b> to today's flashcards. ${review ? "The primer section below covers it too." : ""}</p>${review ? `<div class="row">${review}</div>` : ""}`;
  } else if (!ok && ms === "concept") {
    h += `<p class="muted">The idea is the gap, not the word. Reread the section that covers it, then retake the quiz.</p>${review ? `<div class="row">${review}</div>` : ""}`;
  } else if (ok && (cf === "guess" || cf === "think") && q.term && !q.isTwin) {
    h += `<p class="muted">Since you weren't sure, <b>${esc(q.term)}</b> will come back in your flashcards ${cf === "guess" ? "tomorrow" : "in 3 days"} for a quick review.</p>${cf === "guess" && review ? `<div class="row">${review}</div>` : ""}`;
  }
  return h + `</div>`;
}
function lockAnswer(id, k, v, cf) {
  const d = D[id], sel = quizSel[id] || (quizSel[id] = {}); if (sel[k] != null) return;
  const q = quizItem(d, k), ok = v === q.a;
  sel[k] = v; (quizConf[id] || (quizConf[id] = {}))[k] = cf;
  if (quizPend[id]) delete quizPend[id][k];
  logAnswer(id, k, v, ok, cf);
  if (ok && (cf === "think" || cf === "guess")) scheduleLightReview(id, q, cf === "guess" ? 1 : 3);
  if (q.isTwin) recordMiss(id, String(k).slice(0, -1), ok ? "term" : "concept");
  const base = d.quiz.map((_, i) => String(i));
  if (base.every(b => sel[b] != null)) { const right = base.filter(b => sel[b] === d.quiz[b].a).length; const prev = S.quiz[id]; if (!prev || prev.total !== d.quiz.length || right > prev.best) { S.quiz[id] = { best: right, total: d.quiz.length }; save(); } }
}
// Correct but unsure: bring the term's flashcard back soon (never pushes an earlier due date later).
function scheduleLightReview(id, q, days) {
  if (!q.term) return;
  let c = findCard(id, q.card || q.term);
  if (!c) { c = { key: "qterm:" + q.id, dom: id, t: q.term, d: q.def || "" }; S.qcards = (S.qcards || []).filter(x => x.key !== c.key).concat([c]); syncQuizCards(); }
  const due = addDays(localISO(), days), st = S.cards[c.key];
  if (!st || !st.due || st.due > due) S.cards[c.key] = { box: st ? Math.min(st.box || 1, 2) : 1, due };
  cardQueue = null; save();
}
// One-time catch-up for unsure-but-correct answers logged before light review existed:
// only terms whose card has never been scheduled, due 3 days (1 for a guess) after the answer.
function backfillLightReview() {
  let changed = false;
  for (const r of S.answers) {
    if (!r.ok || !(r.conf === "think" || r.conf === "guess") || r.twin || !D[r.dom]) continue;
    const q = D[r.dom].quiz.find(x => x.id === r.item); if (!q || !q.term) continue;
    let c = findCard(r.dom, q.card || q.term);
    if (c && S.cards[c.key]) continue;
    if (!c) { c = { key: "qterm:" + q.id, dom: r.dom, t: q.term, d: q.def || "" }; S.qcards = (S.qcards || []).filter(x => x.key !== c.key).concat([c]); syncQuizCards(); }
    S.cards[c.key] = { box: 1, due: addDays(localISO(new Date(r.at)), r.conf === "guess" ? 1 : 3) }; changed = true;
  }
  if (changed) { cardQueue = null; save(); }
}
function recordMiss(id, k, why) {
  const d = D[id], q = quizItem(d, k); (quizMiss[id] || (quizMiss[id] = {}))[k] = why;
  const item = q.id, att = quizAttempt[id];
  for (let k = S.answers.length - 1; k >= 0; k--) { const r = S.answers[k]; if (r.item === item && r.att === att) { r.miss = why; break; } }
  if (why === "term" && q.term) {
    let c = findCard(id, q.card || q.term);
    if (!c) { c = { key: "qterm:" + item, dom: id, t: q.term, d: q.def || "" }; S.qcards = (S.qcards || []).filter(x => x.key !== c.key).concat([c]); syncQuizCards(); }
    const st = S.cards[c.key]; S.cards[c.key] = { box: st ? Math.min(st.box, 1) || 1 : 1, due: localISO() };
    cardQueue = null;
  }
  save();
}

function quizLevelPanel(id) {
  const { lv, per } = quizLevel(id), b = S.baseline[id];
  const cell = p => `<div class="lvcell ${p.pass ? "pass" : p.answered === p.total && p.total ? "fail" : ""}"><b>L${p.L}</b><span>${p.answered < p.total ? `${p.answered}/${p.total} answered` : `${p.right}/${p.total} right`}</span><span class="muted">${p.pass ? "Passed" : p.answered < p.total ? `Need ${p.need}` : "Not yet"}</span></div>`;
  const cmp = b == null ? "Set a baseline to compare with how you rated yourself." : b === lv ? `Matches your baseline self-rating (L${b}).` : b > lv ? `You rated yourself L${b} at baseline; the quiz shows L${lv} so far.` : `The quiz shows more than your baseline self-rating (L${b}).`;
  return `<div class="lvsum"><div><div class="eyebrow">Your level from this quiz</div><div class="lvbig">${lv ? `L${lv} ${LEVELS[lv].name}` : "Not yet L1"}</div><p class="muted" style="font-size:.82rem;margin:0">${cmp} Based on your latest answer to each question.</p></div><div class="lvcells">${per.map(cell).join("")}</div></div>`;
}

// ---------- Flags: the learner marks a question or scene step that felt off ----------
const FLAG = { open: null, draft: "" };
function flagKey(kind, dom, ref) { return kind + ":" + dom + ":" + ref; }
function isFlagged(key) { return (S.flags || []).some(f => f.key === key); }
function flagUI(key, label) {
  if (isFlagged(key)) return `<p class="flag-done">\u2691 Flagged. It's saved with your data, so it'll be in your next export.</p>`;
  if (FLAG.open !== key) return `<button class="flag-link" data-act="flagopen" data-k="${esc(key)}">\u2691 ${esc(label)}</button>`;
  return `<div class="flag-box"><label class="muted" for="flag-note">What felt off? (optional)</label><textarea id="flag-note" rows="2" placeholder="e.g. two answers seem right, unclear wording, slow step\u2026">${esc(FLAG.draft)}</textarea>
  <div class="row"><button class="btn sm primary" data-act="flagsave" data-k="${esc(key)}">Save flag</button><button class="btn sm ghost" data-act="flagcancel">Cancel</button></div></div>`;
}
function saveFlag(key) {
  const [kind, dom, ...rest] = key.split(":"), ref = rest.join(":"), note = (document.getElementById("flag-note") || {}).value || FLAG.draft || "";
  let context = "";
  if (kind === "q") { const d = D[dom]; try { context = quizItem(d, ref.replace(/^.*?#/, "")).q; } catch (e) {} }
  if (kind === "scene") { const d = D[dom], path = scenePath(d.scene, scenePick[dom]), b = path[Number(ref)] || {}; context = b.say || b.think || b.cap || b.prompt || b.takeaway || (b.intro ? "Intro card" : ""); }
  S.flags = (S.flags || []).filter(f => f.key !== key).concat([{ key, kind, dom, ref, note: note.trim(), context: String(context).slice(0, 200), at: new Date().toISOString() }]);
  FLAG.open = null; FLAG.draft = ""; save(); toast("Flag saved");
}

// ---------- Your data: export and start fresh ----------
const DATA = { armed: false, exportJSON: "", busy: false, msg: "" };
async function readDoc(name) {
  if (!CAPS.db || !CAPS.uid) return null;
  try { const snap = await CAPS.db.doc("data/users/" + CAPS.uid + "/" + name).get(); return snap.exists ? snap.data() : null; } catch (e) { return null; }
}
function parseMaybe(x) { if (typeof x !== "string") return x == null ? null : x; try { return JSON.parse(x); } catch (e) { return x; } }
async function dataExport() {
  DATA.busy = true; DATA.msg = ""; render();
  const local = k => { try { return parseMaybe(localStorage.getItem(k)); } catch (e) { return null; } };
  const [v1s, v1c] = await Promise.all([readDoc(V1.docState), readDoc(V1.docCases)]);
  const out = {
    exported: new Date().toISOString(), app: "AI Fluency Trainer",
    v1: { account: { state: v1s ? parseMaybe(v1s.state) : null, casebook: v1c ? parseMaybe(v1c.cases) : null }, browser: { state: local(V1.localState), casebook: local(V1.localCases) } },
    v2: { state: S, casebook: CASES }
  };
  DATA.exportJSON = JSON.stringify(out, null, 2);
  DATA.busy = false; render();
  const filename = `ai-fluency-trainer-backup-${localISO()}.json`;
  let dl = null; try { dl = window.claude && window.claude.use ? await claude.use("downloads") : null; } catch (e) {}
  if (dl) {
    try { await dl.save({ filename, data: DATA.exportJSON }); DATA.msg = "Saved: " + filename; }
    catch (e) { DATA.msg = e && e.code === "declined" ? "Download cancelled. You can still use Copy below and paste it into a text file." : e && e.code === "rate_limited" ? "A save prompt is already open. Try again in a moment." : "Download isn't available here. Use Copy below and paste it into a text file."; }
  } else if (!(window.claude && window.claude.use)) {
    // Self-hosted copy: a normal browser download.
    try { const url = URL.createObjectURL(new Blob([DATA.exportJSON], { type: "application/json" })); const a = document.createElement("a"); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000); DATA.msg = "Downloaded: " + filename + " (check your Downloads folder)."; }
    catch (e) { DATA.msg = "Download didn't start. Use Copy below and paste it into a text file."; }
  } else DATA.msg = "Download isn't available in this view. Use Copy below and paste it into a text file.";
  render();
}
function resetSessionUI() {
  for (const k in quizSel) delete quizSel[k];
  for (const k in quizAttempt) delete quizAttempt[k];
  for (const o of [quizPend, quizConf, quizMiss, sceneStep, scenePick, sceneAct]) for (const k in o) delete o[k];
  FLAG.open = null; FLAG.draft = "";
  syncQuizCards();
  for (const k in modTab) delete modTab[k];
  cardQueue = null; cardIdx = 0; cardFlip = false;
  for (const k in kqOpen) delete kqOpen[k];
}
async function persistAll() {
  try { localStorage.setItem(KEY_STATE, JSON.stringify(S)); localStorage.setItem(KEY_CASES, JSON.stringify(CASES)); } catch (e) {}
  syncCaseCards();
  if (store.ref) { clearTimeout(store.timer); await flush(); }
  if (CB.ref) { clearTimeout(CB.timer); await cbFlush(); }
}
async function startFresh() {
  DATA.busy = true; render();
  S = defaultState(); S.updated = Date.now();
  CASES = { items: [], updated: Date.now() };
  resetSessionUI(); await persistAll();
  DATA.armed = false; DATA.busy = false; DATA.exportJSON = ""; DATA.msg = "Done. Everything is cleared and you're starting fresh.";
  render(); toast("Starting fresh");
}
// ---------- Restore from a backup (the file "Export my data" makes) ----------
const RESTORE = { pending: null, armed: false, msg: "", paste: false };
function parseBackup(text) {
  let o; try { o = JSON.parse(text); } catch (e) { return { err: "That isn't a valid backup file. Choose the .json file that Export my data saved, or paste its full text." }; }
  if (!o || typeof o !== "object") return { err: "That file doesn't contain a backup." };
  let state = null, cases = null;
  if (o.v2 && typeof o.v2 === "object") { state = o.v2.state; cases = o.v2.casebook; }
  else if (Array.isArray(o.answers) && o.v === 2) state = o; // a bare state object
  if (!state || typeof state !== "object" || !Array.isArray(state.answers)) {
    return { err: o.v1 ? "This backup only holds progress from the earlier version of the app (before 30 Nov 2026), which used a different level scale, so it can't be restored here." : "No progress for this version of the app was found in that file." };
  }
  if (!cases || !Array.isArray(cases.items)) cases = { items: [] };
  const doms = new Set(state.answers.map(a => a && a.dom).filter(x => D[x]));
  return { state, cases, info: { exported: o.exported || null, updated: state.updated || 0, answers: state.answers.length, domains: doms.size, cando: Object.values(state.cando || {}).filter(Boolean).length, cases: cases.items.length, flags: (state.flags || []).length } };
}
function restoreLoad(text) {
  const r = parseBackup(text || "");
  if (r.err) { RESTORE.pending = null; RESTORE.msg = r.err; } else { RESTORE.pending = r; RESTORE.msg = ""; RESTORE.paste = false; }
  RESTORE.armed = false; render();
}
async function restoreApply() {
  const r = RESTORE.pending; if (!r) return;
  DATA.busy = true; render();
  S = hydrate(JSON.parse(JSON.stringify(r.state))); S.updated = Date.now();
  CASES = JSON.parse(JSON.stringify(r.cases)); CASES.updated = Date.now();
  resetSessionUI(); syncQuizCards(); backfillLightReview(); await persistAll();
  DATA.busy = false; RESTORE.pending = null; RESTORE.armed = false;
  RESTORE.msg = store.mode === "account" ? "Restored. Your progress is back and saved to your account." : "Restored. Your progress is back and saved in this browser.";
  render(); toast("Backup restored");
}
function fmtWhen(x) { if (!x) return "unknown"; const d = new Date(x); return isNaN(d) ? "unknown" : d.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" }); }
function restorePanel() {
  const r = RESTORE.pending, n = (k, w) => `${k} ${w}${k === 1 ? "" : "s"}`;
  let h = `<div class="panel" id="restore"><h2>Restore from a backup</h2><p class="muted">Load a file saved by Export my data to bring your progress back, on this device or a new one. It replaces what the app holds now, including your Field notes casebook.</p>`;
  if (!r) {
    h += `<div class="row"><input type="file" id="restore-file" accept=".json,application/json" data-act="restorefile" class="visually-hidden"><label class="btn primary" for="restore-file">Choose backup file…</label><button class="btn ghost" data-act="restorepaste">${RESTORE.paste ? "Hide paste box" : "Paste backup text instead"}</button></div>`;
    if (RESTORE.paste) h += `<textarea id="restore-text" placeholder="Paste the full backup text here"></textarea><div class="row"><button class="btn" data-act="restoretext">Check backup</button></div>`;
  } else {
    const i = r.info;
    h += `<div class="restore-sum"><b>Backup found</b><ul><li>Exported ${esc(fmtWhen(i.exported))}; last progress ${esc(fmtWhen(i.updated))}</li><li>${n(i.answers, "quiz answer")} across ${n(i.domains, "domain")}</li><li>${n(i.cando, "can-do check")}, ${n(i.cases, "casebook entry").replace("entrys", "entries")}, ${n(i.flags, "flag")}</li></ul></div>
    <p class="muted">You have ${n(S.answers.length, "quiz answer")} in the app now. Restoring replaces them. Export first if you want to keep a copy of what's here.</p>
    <div class="row">${RESTORE.armed ? `<button class="btn primary" data-act="restoreapply" ${DATA.busy ? "disabled" : ""}>Yes, replace with this backup</button>` : `<button class="btn primary" data-act="restoreapply">Restore this backup…</button>`}<button class="btn ghost" data-act="restorecancel">Cancel</button></div>`;
  }
  if (RESTORE.msg) h += `<p class="muted" role="status">${esc(RESTORE.msg)}</p>`;
  return h + `</div>`;
}
function flagsPanel() {
  const fl = S.flags || [];
  if (!fl.length) return `<div class="panel"><h2>Your flags</h2><p class="muted">None yet. When a question or scene step feels off, tap \u2691 Flag. Flags are included in your export.</p></div>`;
  return `<div class="panel"><h2>Your flags (${fl.length})</h2><p class="muted">These are included in your export.</p><ul class="flag-list">${fl.slice().reverse().map(f => `<li><span class="tag">${esc(D[f.dom] ? D[f.dom].code : f.dom)} \u00b7 ${f.kind === "q" ? "Question" : "Scene step " + (Number(f.ref) + 1)}</span><span>${esc(f.context || "")}${f.note ? `<small>Your note: ${esc(f.note)}</small>` : ""}</span><button class="btn ghost sm" data-act="flagdel" data-k="${esc(f.key)}">Remove</button></li>`).join("")}</ul></div>`;
}
function viewData() {
  const n = S.answers.length;
  let h = `<div class="page-head"><div class="eyebrow">Your data</div><h1>Back up, restore or start fresh</h1><p>Your progress is private to you. Export a backup at any time, restore one to bring your progress back, or clear everything to start over.</p></div>
  ${syncPanel()}
  <div class="panel"><h2>Export my data</h2><p class="muted">Downloads one JSON file with everything the app holds for you: your progress and casebook from the previous version of the app, plus anything in this version (${n} quiz answer${n === 1 ? "" : "s"} logged so far).</p>
  <div class="row"><button class="btn primary" data-act="dataexport" ${DATA.busy ? "disabled" : ""}>${DATA.busy ? "Working…" : "Export my data"}</button>${DATA.exportJSON ? `<button class="btn" data-act="datacopy">Copy to clipboard</button>` : ""}</div>
  ${DATA.msg ? `<p class="muted">${esc(DATA.msg)}</p>` : ""}
  ${DATA.exportJSON ? `<textarea id="data-json" readonly style="min-height:140px;font-family:var(--mono, monospace);font-size:.78rem">${esc(DATA.exportJSON)}</textarea>` : ""}</div>
  ${restorePanel()}
  <div class="panel"><h2>Start fresh</h2><p class="muted">Clears your baseline, can-do checks, quiz scores and answer log, practice and role-play results, flashcard progress, applied-track checklists and your Field notes casebook. This can't be undone, so export first if you want a copy.</p>
  <div class="row">${DATA.armed ? `<button class="btn primary" data-act="fresh" ${DATA.busy ? "disabled" : ""}>Yes, clear everything</button><button class="btn ghost" data-act="freshcancel">Cancel</button>` : `<button class="btn" data-act="fresh">Start fresh…</button>`}</div></div>`;
  h += flagsPanel();
  return h;
}

// ---------- Derived ----------
function level(id) {
  const d = D[id]; if (isLeveled(d)) return quizLevel(id).lv;
  let lv = 0;
  for (let L = 1; L <= MAXL; L++) { if (d.cando[L].every((_, i) => S.cando[`${id}:${L}:${i}`])) lv = L; else break; }
  return lv;
}
function inLens(d) { return S.lens === "all" || d.roles.includes(S.lens); }
function lensDomains() { return DOMAINS.filter(inLens); }
function overall() { const ds = lensDomains(); return ds.reduce((a, d) => a + level(d.id), 0) / (ds.length || 1); }
function nextDomain() {
  const ds = lensDomains();
  return ds.find(d => level(d.id) < 2 && (S.baseline[d.id] ?? 0) < 3) || ds.slice().sort((a, b) => level(a.id) - level(b.id))[0];
}
function currentWeek() {
  const start = new Date(APPLIED.start + "T00:00:00"); const now = new Date();
  const n = Math.floor((now - start) / 86400000 / 7) + 1;
  return { n: Math.max(1, Math.min(13, n)), before: now < start, after: n > 13 };
}
function dueCards(filter) {
  const today = localISO();
  const pool = CARDS.filter(c => !filter || filter === "all" || c.dom === filter);
  const due = pool.filter(c => S.cards[c.key] && S.cards[c.key].due <= today);
  const fresh = pool.filter(c => !S.cards[c.key]).slice(0, 15);
  return { due, fresh, queue: due.concat(fresh) };
}
function levelBar(id) {
  const lv = level(id), b = S.baseline[id];
  let h = `<div class="lv" title="Evidenced level ${lv}${b != null ? ", self-rated " + b : ""}">`;
  for (let i = 1; i <= MAXL; i++) h += `<i class="${i <= lv ? "f" + i : ""}"></i>`;
  if (b != null && b > 0) h += `<span class="bm" style="left:calc(${(Math.min(b, MAXL) / MAXL) * 100}% - 1px)"></span>`;
  return h + "</div>";
}
function quizStr(id) { const q = S.quiz[id]; return q ? `${q.best}/${q.total}` : "—"; }

// ---------- Sampling ----------
function sampleErr(e) {
  const c = e && e.code;
  if (c === "not_granted" || c === "sampling_disabled" || c === "capability_disabled" || c === "not_declared") { SAMPLE = null; return "Claude isn't available on this page right now. Use Reveal key points to self-check."; }
  if (c === "rate_limited") return "Too many requests right now. Try again in a minute.";
  if (c === "refused") return "Claude declined that input. Try rephrasing it.";
  if (c === "invalid_json") return "The feedback came back in an unexpected format. Try again.";
  if (c === "cancelled") return "";
  return "Something interrupted the request. Try again.";
}
const RUBRIC = "Levels: 1 Aware = recognizes terms and can say what they mean; 2 Conversant = explains accurately and distinguishes look-alikes; 3 Fluent = applies it in real situations, asks the right question at the right moment, spots weak claims. Level 3 is the top of this scale; never award a higher level.";

async function gradeJSON(kind, payload) {
  let prompt = `You are an exacting but encouraging coach building enterprise AI fluency for ${LEARNER}.\n${RUBRIC}\n\n`;
  if (kind === "explain") {
    prompt += `Task: The learner explained a concept in their own words. Grade accuracy, precision and depth. Correct any wrong or imprecise statements.\nDomain: ${payload.domain}\nConcept: ${payload.concept}\nReference material (for your grading only):\n${payload.ref}\n\nLearner's explanation:\n"""${payload.text}"""\n\n`;
    prompt += `Reply with only JSON: {"level":1-3,"verdict":"one sentence","strengths":["..."],"gaps":["..."],"fixes":["imprecise phrase -> more precise phrasing"],"stronger":"a 3-5 sentence model explanation at level 3"}`;
  } else {
    prompt += `Task: The learner answered a ${kind === "pitch" ? "decode-the-vendor-pitch exercise" : "scenario drill"}. Compare their answer with the reference points, credit valid points not in the reference, and flag risky assumptions.\nDomain: ${payload.domain}\nSetup:\n${payload.setup}\nQuestion: ${payload.ask}\nReference points:\n- ${payload.points.join("\n- ")}\n\nLearner's answer:\n"""${payload.text}"""\n\n`;
    prompt += `Reply with only JSON: {"level":1-3,"verdict":"one sentence","covered":["..."],"missed":["..."],"risky":["risky assumptions or errors, may be empty"],"coach":"2-3 sentences on how a fluent (level-3) practitioner would frame the answer"}`;
  }
  return SAMPLE.json(prompt, { cache: false });
}
function fbHTML(r, kind) {
  if (!r) return "";
  const lv = Math.max(1, Math.min(MAXL, Number(r.level) || 1));
  const list = (h, a) => a && a.length ? `<div><h4>${h}</h4><ul>${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>` : "";
  let h = `<div class="fb"><div class="lvbadge"><i>L${lv}</i>${esc(LEVELS[lv].name)}</div><p>${esc(r.verdict || "")}</p>`;
  if (kind === "explain") h += list("Strengths", r.strengths) + list("Gaps", r.gaps) + list("Precision fixes", r.fixes) + (r.stronger ? `<div><h4>A stronger version</h4><p>${esc(r.stronger)}</p></div>` : "");
  else h += list("You covered", r.covered) + list("You missed", r.missed) + list("Watch out", r.risky) + (r.coach ? `<div><h4>Coach</h4><p>${esc(r.coach)}</p></div>` : "");
  return h + "</div>";
}

// ---------- Sidebar ----------
function renderSide(route) {
  const due = dueCards().due.length;
  const nav = [["guide", "Start here"], ["home", "Dashboard"], ["assess", "Baseline"], ["path", "Curriculum"], ["practice", "Practice studio"], ["casebook", "Field notes"], ["cards", "Flashcards", due], ["applied", "Applied track"], ["glossary", "Glossary"], ["data", "Your data"]];
  let h = `<div class="brand"><b>AI Fluency Trainer</b><span>Enterprise AI · Cyber · Audit/Risk</span></div><nav class="nav">`;
  for (const [id, label, c] of nav) h += `<a href="#${id}" class="${route === id ? "on" : ""}"><span>${label}</span>${c ? `<span class="count">${c}</span>` : ""}</a>`;
  h += `<a href="advisor.html" title="Quick Response Advisor: ask a question, get a short answer to say aloud"><span>Advisor</span><span class="count">\u2197</span></a>`;
  h += `</nav><div class="eyebrow">Domains</div><div class="side-doms">`;
  for (const d of DOMAINS) {
    const lv = level(d.id);
    h += `<a href="#m-${d.id}" class="${route === "m-" + d.id ? "on" : ""}"><span class="mono">${d.code}</span><span>${esc(d.title)}</span><span class="lvmini">${[1, 2, 3].map(i => `<i class="${i <= lv ? "on" : ""}"></i>`).join("")}</span></a>`;
  }
  h += `</div><div class="side-foot"><div id="savestat">${statusHTML()}</div><div class="build">Version ${APP_BUILD}</div></div>`;
  $("#side").innerHTML = h;
}

function lensChips() {
  const opts = [["all", "All roles"], ["sm", ROLES.sm], ["cy", ROLES.cy], ["gr", ROLES.gr]];
  return `<div class="row">${opts.map(([k, l]) => `<button class="chip ${S.lens === k ? "on" : ""}" data-act="lens" data-v="${k}">${esc(l)}</button>`).join("")}</div>`;
}

// ---------- Views ----------
function viewHome() {
  const wk = currentWeek(), w = APPLIED.weeks[wk.n - 1], nd = nextDomain();
  const cd = dueCards(); const ov = overall();
  const evidenced = lensDomains().filter(d => level(d.id) >= 3).length;
  const wkState = S.applied.weeks[w.n] || {};
  let h = `<div class="page-head"><div class="eyebrow">${new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}</div><h1>Where your fluency stands</h1>
  <p>Sixteen domains, three maturity levels each. Your level in a domain comes from its quiz (D01 so far); domains still waiting for their leveled quiz use can-do checks. The orange tick shows your baseline self-rating.</p></div>
  ${Object.keys(S.baseline).length ? "" : `<div class="panel" style="border-color:var(--accent)"><h3>New here?</h3><p class="muted">Start with the two-minute guide: how the pages fit together, what L1–L3 mean, and what to do first.</p><div class="row"><a class="btn primary" href="#guide">Start here</a><a class="btn" href="#assess">Set your baseline</a></div></div>`}
  ${lensChips()}
  <div class="grid2"><div class="panel"><div class="row between"><h2>Fluency map</h2><div class="legend"><span><i class="sw" style="background:var(--l1)"></i>L1</span><span><i class="sw" style="background:var(--l2)"></i>L2</span><span><i class="sw" style="background:var(--l3)"></i>L3</span><span><i class="sw" style="background:var(--base);width:3px"></i>Baseline</span></div></div><div class="map">`;
  for (const p of PHASES) {
    const ds = DOMAINS.filter(d => d.phase === p.id && inLens(d)); if (!ds.length) continue;
    h += `<div class="map-phase">${p.id} · ${p.name}</div>`;
    for (const d of ds) h += `<a class="map-row" href="#m-${d.id}"><span class="mono">${d.code}</span><span class="t">${esc(d.title)}<br><span class="s">${d.roles.map(r => ROLES[r]).join(" · ")}</span></span>${levelBar(d.id)}<span class="mono qs" title="Best quiz score">${quizStr(d.id)}</span></a>`;
  }
  h += `</div></div><div class="stack">
  <div class="panel"><div class="kpis"><div class="kpi"><b>${ov.toFixed(1)}</b><span class="muted">avg level</span></div><div class="kpi"><b>${evidenced}</b><span class="muted">at Fluent+</span></div><div class="kpi"><b>${cd.due.length}</b><span class="muted">cards due</span></div></div></div>
  <div class="panel"><div class="eyebrow">Next module</div><h3>${nd.code} · ${esc(nd.title)}</h3><p class="muted">${esc(nd.why)}</p><div class="row"><a class="btn primary" href="#m-${nd.id}">Open module</a></div></div>
  <div class="panel"><div class="eyebrow">Applied track · ${wk.before ? "starts Mon Nov 16" : wk.after ? "complete" : "week " + w.n}</div><h3>${esc(w.action)}</h3><p class="muted">Exit evidence: ${esc(w.exit)}</p>
    <div class="row">${w.learn.map(id => `<a class="chip" href="#m-${id}">${D[id].code} ${esc(D[id].title)}</a>`).join("")}</div>
    <div class="row"><span class="status ${wkState.a && wkState.e ? "Done" : ""}">${(wkState.a ? 1 : 0) + (wkState.e ? 1 : 0)}/2 done</span><a class="btn sm" href="#applied">Open the plan</a></div></div>
  <div class="panel"><div class="eyebrow">Practice</div><p>Hold your own with a skeptical CISO, a Chief Audit Executive or your Fraud & Risk Director, then get a scored debrief.</p><div class="row"><a class="btn" href="#practice">Open the studio</a>${Object.keys(S.baseline).length ? "" : `<a class="btn ghost" href="#assess">Set your baseline</a>`}</div></div>
  </div></div>`;
  return h;
}

function viewAssess() {
  let h = `<div class="page-head"><div class="eyebrow">Baseline</div><h1>Rate where you start</h1><p>Click <b>one</b> button on <b>each</b> row: your honest level in that domain today. It takes about five minutes, you can skip rows, and you can change answers any time. This rating only sets your starting marker. Your real level is earned inside each module.</p></div>
  <div class="panel"><div class="row between"><h3>What the buttons mean</h3><span class="mono">${Object.keys(S.baseline).length} of 16 rated</span></div>
  <div class="tbl"><table><tbody><tr><td class="mono">0</td><td><b>Not yet</b></td><td>I haven't really encountered this.</td></tr>${LEVELS.slice(1).map(l => `<tr><td class="mono">${l.short}</td><td><b>${l.name}</b></td><td>${l.desc}</td></tr>`).join("")}</tbody></table></div>
  <p class="muted" style="font-size:.85rem">Example: if you know what RAG is but couldn't explain permission trimming, rate D04 as L1.</p>`;
  for (const p of PHASES) {
    h += `<div class="map-phase">${p.id} · ${p.name}</div>`;
    for (const d of DOMAINS.filter(x => x.phase === p.id)) {
      const b = S.baseline[d.id];
      h += `<div class="assess-row"><div><b>${d.code} · ${esc(d.title)}</b><p class="muted" style="font-size:.85rem">${esc(d.why)}</p></div><div class="seg">${[0, 1, 2, 3].map(n => `<button class="${b === n ? "on" : ""}" data-act="base" data-d="${d.id}" data-v="${n}" aria-label="${LEVELS[n].name}">${n === 0 ? "0" : "L" + n}</button>`).join("")}</div></div>`;
    }
  }
  return h + `</div>`;
}

function viewPath() {
  let h = `<div class="page-head"><div class="eyebrow">Curriculum</div><h1>Sixteen domains in five phases</h1><p>Work through in order, or filter to a role lens. Each module has a primer, can-do statements per level, a quiz, practice drills and terms that feed your flashcards. Tags show which NIST AI RMF functions each domain exercises.</p><p class="note">D01–D16 are <b>domains</b> (subject areas), not days. They're self-paced. The only calendar is the applied track's weeks 1–13, which tells you which domains to study each week.</p></div>${lensChips()}`;
  for (const p of PHASES) {
    const ds = DOMAINS.filter(d => d.phase === p.id && inLens(d)); if (!ds.length) continue;
    h += `<div class="stack"><div><div class="eyebrow">Phase ${p.id}</div><h2>${p.name}</h2><p class="muted">${p.blurb}</p></div><div class="personas">`;
    for (const d of ds) h += `<a class="persona" href="#m-${d.id}" style="text-decoration:none"><span class="mono">Domain ${d.code.slice(1)}</span><b>${esc(d.title)}</b><div class="row">${d.nist.map(n => `<span class="tag nist">${n}</span>`).join("")}</div>${levelBar(d.id)}<span>Quiz ${quizStr(d.id)}</span></a>`;
    h += `</div></div>`;
  }
  h += `<div class="panel"><div class="row"><span class="eyebrow">Capstone</span><span class="status">V2 preview</span></div><h3>${CAPSTONE.title}</h3><p class="muted">An end-to-end case that pulls every domain together. Find it in the Practice studio.</p><div class="row"><a class="btn" href="#practice">Go to capstone</a></div></div>`;
  return h;
}

const modTab = {};
const quizSel = {};
const LV_HOWTO = {
  learn: "Step 1 of 5. Read the primer, step through the In practice scene, then try the questions fluent people ask: decide what you'd ask before revealing each one. Your level in this domain comes from the quiz.",
  cando: "Step 2 of 5. A reflection checklist. These statements don't set your level; the quiz does. Use them to spot what you'd still struggle to do in a real conversation.",
  quiz: "Step 3 of 5. Pick an answer, then say how sure you are to lock it in. Pass a level with 3 of its 4 questions, at that level and every level below. Retake any time; your latest answers count."
};
// ---------- "In practice" scenes (v2: intro card, tap-to-act, branches per level) ----------
const sceneStep = {}, scenePick = {}, sceneAct = {};
// Session-only reveal state for "Questions fluent people ask" cards: key "<domain id>:<index in d.keyQs>". Not saved or synced.
const kqOpen = {};
const PERSON = tone => `<svg viewBox="0 0 64 64" aria-hidden="true" class="sc-fig ${tone}"><circle cx="32" cy="22" r="12"/><path d="M10 60c0-13 10-21 22-21s22 8 22 21z"/></svg>`;
function scenePauseIdx(sc) { return sc.beats.findIndex(x => x.pause); }
function scenePath(sc, pick) {
  const pi = scenePauseIdx(sc), opts = sc.beats[pi].options;
  const opt = opts.find(o => o.lv === pick) || null;
  const branch = opt ? opt.branch : opts[opts.length - 1].branch; // before a pick, size the dots on the longest-known path
  return sc.beats.slice(0, pi + 1).concat(branch, sc.beats.filter(b => b.end));
}
function actState(id, aid) { return (sceneAct[id] || {})[aid]; }
function sceneScreen(d, path, step) {
  const id = d.id, sc = d.scene; let scr = null, lastA = null, lastQ = null;
  for (let i = 0; i <= step; i++) {
    const b = path[i];
    if (b.screen) scr = b.screen;
    if (b.action) {
      const st = actState(id, b.action.aid), done = st === "done" || i < step, act = b.action;
      if (act.note) scr = done ? { doc: act.a } : st === "typing" ? { doc: null } : { empty: true, tap: act };
      else if (act.rerun) scr = done ? { split: [lastA, act.a] } : st === "typing" ? { split: [lastA, null] } : { q: lastQ, a: lastA, tap: act };
      else scr = done ? { q: act.q, a: act.a } : st === "typing" ? { q: act.q, typing: true } : { empty: true, tap: act };
      if (done && !act.rerun && !act.note) { lastQ = act.q; lastA = act.a; }
    }
  }
  if (!scr) scr = { idle: true };
  const tapBtn = t => `<button class="btn primary sc-tap pulse" data-act="scact" data-d="${id}" data-aid="${t.aid}">${esc(t.label)}${t.q ? `<small>“${esc(t.q)}”</small>` : ""}</button>`;
  let body = "";
  if (scr.idle) body = `<div class="sc-idle">${esc(typeof scr.idle === "string" ? scr.idle : (sc.idle || sc.product))}</div>`;
  else if (scr.empty) body = `<div class="sc-idle">${esc(scr.tap.note ? (sc.idle || sc.product) : sc.product + " is waiting for a question.")}</div>${tapBtn(scr.tap)}`;
  else if ("doc" in scr) body = scr.doc == null ? `<div class="sc-doc sc-typing"><i></i><i></i><i></i></div>` : `<div class="sc-doc">${esc(scr.doc)}</div>`;
  else if (scr.tally) body = `<div class="sc-tally"><span class="sc-check">✓</span><span><b class="sc-count" ${path[step].screen === scr ? `data-to="${scr.tally}"` : ""}>${scr.tally}</b> ${esc(scr.label)}</span></div>`;
  else if (scr.split) body = `<div class="sc-split">${scr.split.map((t, i) => `<div><span class="eyebrow">Run ${i + 1}</span>${t == null ? `<div class="sc-msg bot sc-typing"><i></i><i></i><i></i></div>` : `<div class="sc-msg bot">${esc(t)}</div>`}</div>`).join("")}</div>`;
  else { body = `<div class="sc-msg user">${esc(scr.q)}</div>${scr.typing ? `<div class="sc-msg bot sc-typing"><i></i><i></i><i></i></div>` : `<div class="sc-msg bot">${esc(scr.a)}</div>`}`; if (scr.tap) body += tapBtn(scr.tap); }
  return `<div class="sc-screen"><div class="sc-bar"><i></i><i></i><i></i><span>${esc(sc.product)}</span></div><div class="sc-body">${body}</div></div>`;
}
function sceneHTML(d) {
  const sc = d.scene; if (!sc) return "";
  const id = d.id, pick = scenePick[id], path = scenePath(sc, pick), n = path.length, step = Math.min(sceneStep[id] || 0, n - 1), b = path[step];
  const blockedPick = b.pause && pick == null, blockedAct = b.action && actState(id, b.action.aid) !== "done";
  let speaker = b.who, line = b.say || b.think || "", kind = b.think ? "think" : "say";
  if (b.pause && pick != null) { speaker = "you"; line = sc.beats[scenePauseIdx(sc)].options.find(o => o.lv === pick).q; kind = "say"; }
  let h = `<div class="panel scene" id="scene-${id}" tabindex="0" aria-label="In practice scene: ${esc(sc.title)}">
  <div class="row between"><div><div class="eyebrow">Step 2 · In practice</div><h3 style="margin:2px 0 0">${esc(sc.title)}</h3></div><span class="mono">${step + 1} / ${n}</span></div>`;
  if (b.intro) {
    h += `<div class="sc-introcard"><div class="eyebrow">Setting the scene</div><p class="sc-take">${esc(sc.intro)}</p>
    <div class="sc-introcast">${sc.cast.map(p => `<div class="sc-person on">${PERSON(p.tone)}<div class="sc-name"><b>${esc(p.name)}</b><span>${esc(p.role)}</span></div></div>`).join("")}</div>
    <p class="muted" style="font-size:.85rem;margin:8px 0 0">Use <b>Next</b> to move on. When ${esc(sc.product)} needs you, a button will pulse inside its window.</p></div>`;
  } else if (b.end) {
    const opt = pick != null ? sc.beats[scenePauseIdx(sc)].options.find(o => o.lv === pick) : null;
    const seen = new Set(((S.scenes[id] || {}).picks || []).concat(pick != null ? [pick] : []));
    h += `<div class="sc-end">${opt ? `<div class="eyebrow">What your question led to</div><p class="sc-outcome lv${pick}">${esc(opt.outcome)}</p>` : ""}
    <div class="eyebrow" style="margin-top:10px">The takeaway</div><p class="sc-take">${esc(b.takeaway)}</p><div class="row">${b.terms.map(t => `<span class="chip">${esc(t)}</span>`).join("")}</div>
    <div class="sc-seen"><span class="muted">Endings you've seen:</span>${[1, 2, 3].map(L => `<span class="tag ${seen.has(L) ? "on" : ""}">${seen.has(L) ? "✓ " : ""}L${L}</span>`).join("")}</div>
    <div class="row"><button class="btn sm primary ${seen.size < 3 ? "pulse" : ""}" data-act="sctry" data-d="${id}">Try a different question</button>${b.sec != null && d.primer[b.sec] ? `<button class="btn sm" data-act="qreview" data-d="${id}" data-sec="${b.sec}">Review: ${esc(d.primer[b.sec].h)}</button>` : ""}<button class="btn sm" data-act="mtab" data-d="${id}" data-v="quiz">Take the quiz</button></div></div>`;
  } else {
    const si = sc.cast.findIndex(p => p.id === speaker), tail = si < 0 ? 50 : ((si * 2 + 1) / (sc.cast.length * 2)) * 100, tone = si >= 0 ? sc.cast[si].tone : "";
    h += `<div class="sc-stage">${sceneScreen(d, path, step)}<div class="sc-right"><div class="sc-talk">${si >= 0 && line ? `<div class="sc-bubble ${kind} ${tone}" style="--tail:${tail.toFixed(1)}%" aria-live="polite"><b class="sc-who">${esc(sc.cast[si].name)}${kind === "think" ? " · thinking" : " · says"}</b>${esc(line)}</div>` : ""}</div>
    <div class="sc-cast">${sc.cast.map(p => `<div class="sc-person ${p.id === speaker ? "on" : ""} ${p.tone}">${PERSON(p.tone)}<div class="sc-name"><b>${esc(p.name)}</b><span>${esc(p.role)}</span></div></div>`).join("")}</div></div></div>`;
    if (b.cap) h += `<div class="sc-cap"><span class="sc-narr">Narrator</span>${esc(b.cap)}</div>`;
    if (b.pause) {
      h += `<div class="sc-pause"><b>${esc(b.prompt)}</b><p class="muted" style="font-size:.85rem;margin:2px 0 8px">Pick the question you'd ask. Each choice plays out differently, and you can come back and try the others.</p>${b.options.map(o => `<button class="sc-opt ${pick === o.lv ? "on" : ""}" data-act="scpick" data-d="${id}" data-v="${o.lv}"><span class="tag">L${o.lv} ${LEVELS[o.lv].name}</span><span>${esc(o.q)}<small>${esc(o.note)}</small></span></button>`).join("")}</div>`;
    }
  }
  const pi = scenePauseIdx(sc);
  const dots = path.map((x, i) => `<i class="${i === step ? "on" : i < step ? "done" : ""} ${i === pi ? "p" : ""}"></i>`).join("");
  const nextLabel = b.intro ? "Start the scene →" : blockedPick ? "Pick a question" : blockedAct ? `Tap ${esc(sc.product)} first` : b.pause ? "See how it plays out →" : "Next →";
  h += `<div class="sc-ctrl"><button class="btn sm" data-act="scstep" data-d="${id}" data-v="-1" ${step === 0 ? "disabled" : ""}>← Back</button><div class="sc-dots" aria-hidden="true">${dots}</div>
  ${b.end ? `<button class="btn sm" data-act="screplay" data-d="${id}">↺ Replay from the start</button>` : `<button class="btn sm primary ${blockedPick || blockedAct ? "" : "pulse"}" data-act="scstep" data-d="${id}" data-v="1" ${blockedPick || blockedAct ? "disabled" : ""}>${nextLabel}</button>`}</div>`;
  h += `<div class="row sc-foot">${flagUI(flagKey("scene", id, String(step)), "Flag this step")}${step > 0 && !b.end ? `<button class="btn ghost sm" data-act="screplay" data-d="${id}">\u21BA Start over</button>` : ""}</div>`;
  return h + `</div>`;
}
function sceneFocus(id) { const f = document.getElementById("scene-" + id); if (f) f.focus({ preventScroll: true }); }
function sceneCountUp(id) {
  const el = document.querySelector(`#scene-${id} .sc-count[data-to]`); if (!el || el.dataset.done) return;
  const to = Number(el.dataset.to); let n = 1; el.dataset.done = "1"; el.textContent = "1";
  const t = setInterval(() => { n++; if (!document.body.contains(el) || n > to) { clearInterval(t); return; } el.textContent = String(n); }, 110);
}
function sceneMove(id, delta) {
  const sc = D[id].scene, path = scenePath(sc, scenePick[id]), n = path.length, cur = Math.min(sceneStep[id] || 0, n - 1), b = path[cur];
  if (delta > 0 && ((b.pause && scenePick[id] == null) || (b.action && actState(id, b.action.aid) !== "done"))) return;
  const next = Math.max(0, Math.min(n - 1, cur + delta)); sceneStep[id] = next;
  if (path[next].end && delta > 0) { const prev = S.scenes[id] || {}; S.scenes[id] = { done: true, at: new Date().toISOString(), views: (prev.views || 0) + 1, picks: (prev.picks || []).concat(scenePick[id] != null ? [scenePick[id]] : []).slice(-20) }; save(); }
}
function sceneAfterRender(id) { sceneFocus(id); sceneCountUp(id); }
function sceneAct_(id, aid) {
  const a = sceneAct[id] || (sceneAct[id] = {}); if (a[aid]) return;
  a[aid] = "typing"; render(); sceneAfterRender(id);
  setTimeout(() => { a[aid] = "done"; render(); sceneAfterRender(id); }, 1000);
}
function keyQsHTML(d) {
  if (!d.keyQs.length || typeof d.keyQs[0] === "string") return `<ul class="keyqs">${d.keyQs.map(q => `<li>${esc(q)}</li>`).join("")}</ul>`;
  const id = d.id, cur = level(id), isOpen = i => !!kqOpen[id + ":" + i];
  const allOpen = d.keyQs.every((_, i) => isOpen(i));
  const status = L => L <= cur ? `You hold L${L}` : L === cur + 1 ? "Your next level: focus here" : "Later";
  let h = `<div class="kq-head"><p class="muted kq-intro">Each card is a moment you'll meet in real conversations. Decide what you would ask, then reveal the recommended question to compare. Groups run L1 to L3; the one marked for your next level is where to focus.</p><button class="btn sm" data-act="kqall" data-d="${id}" aria-pressed="${allOpen}">${allOpen ? "Hide all questions" : "Show all questions"}</button></div>`;
  for (let L = 1; L <= MAXL; L++) {
    const list = d.keyQs.map((x, i) => [x, i]).filter(([x]) => x.lv === L); if (!list.length) continue;
    h += `<div class="kq-group ${L === cur + 1 ? "now" : ""}"><div class="row"><span class="tag">L${L} ${LEVELS[L].name}</span><span class="eyebrow">${status(L)}</span></div><ul class="keyqs kq-cue">${list.map(([x, i]) => {
      const who = x.who ? `<span class="kq-who">${esc(x.who)}</span>` : "", sit = `<span class="kq-sit">${esc(x.when)}</span>`;
      if (!isOpen(i)) return `<li>${who}${sit}<button class="btn sm kq-reveal" data-act="kq" data-d="${id}" data-i="${i}" aria-expanded="false">What would you ask? Reveal</button></li>`;
      const primer = x.sec != null && d.primer[x.sec] ? `<a class="kq-link" href="#" data-act="qreview" data-d="${id}" data-sec="${x.sec}">Primer: ${esc(d.primer[x.sec].h)}</a>` : "";
      return `<li>${who}${sit}<span class="kq-ask">“${esc(x.q)}”</span><span class="row kq-actions">${primer}<button class="btn sm ghost kq-hide" data-act="kq" data-d="${id}" data-i="${i}" aria-expanded="true">Hide</button></span></li>`;
    }).join("")}</ul></div>`;
  }
  return h;
}
function kqFocus(sel) { const f = document.querySelector(sel); if (f) f.focus({ preventScroll: true }); }
function viewModule(id) {
  const d = D[id]; if (!d) return viewHome();
  const tab = modTab[id] || "learn";
  const lvd = isLeveled(d);
  const tabs = lvd ? [["learn", "1 Learn"], ["cando", "2 Reflect"], ["quiz", "3 Quiz (you: L" + level(id) + ")"], ["practice", "4 Practice"], ["terms", "5 Terms"]]
    : [["learn", "1 Learn"], ["cando", "2 Can-do (you: L" + level(id) + ")"], ["quiz", "3 Quiz"], ["practice", "4 Practice"], ["terms", "5 Terms"]];
  const howto = { learn: "Step 1 of 5. Read the primer, then try the questions fluent people ask: decide what you'd ask before revealing each one. Next, rate yourself on the Can-do tab.", cando: "Step 2 of 5. Check each statement you could genuinely demonstrate. Your level is the highest level where every statement is checked.", quiz: "Step 3 of 5. Pick an answer, then say how sure you are to lock it in. Retake any time; your best score is kept.", practice: "Step 4 of 5. Write your answer first, then get Claude's feedback or reveal the key points. These drills are the evidence for L3.", terms: "Step 5 of 5. These terms are already in your flashcard deck." };
  let h = `<div class="mod-head"><div class="row"><span class="tag">Domain ${d.code.slice(1)}</span><span class="eyebrow">Phase ${d.phase} · ${PHASES.find(p => p.id === d.phase).name}</span>${d.nist.map(n => `<span class="tag nist">NIST ${n}</span>`).join("")}</div>
  <h1>${esc(d.title)}</h1><div class="row">${d.roles.map(r => `<span class="chip">${ROLES[r]}</span>`).join("")}</div><p class="why">${esc(d.why)}</p></div>
  <div class="tabs" role="tablist">${tabs.map(([k, l]) => `<button role="tab" class="${tab === k ? "on" : ""}" data-act="mtab" data-d="${id}" data-v="${k}">${l}</button>`).join("")}</div><p class="muted" style="font-size:.88rem">${lvd && LV_HOWTO[tab] ? LV_HOWTO[tab] : howto[tab]}</p>`;
  if (tab === "learn") {
    const steps = [["primer-" + id, "Primer", "the reading"]].concat(d.scene ? [["scene-" + id, "In practice", "a short scene"]] : []).concat([["kq-" + id, "Questions fluent people ask", "test your instinct"]]);
    h += `<div class="onpage"><span class="eyebrow">On this page</span>${steps.map((st, i) => `<button class="onpage-step" data-act="jump" data-t="${st[0]}"><b>${i + 1}</b><span>${st[1]}<small>${st[2]}</small></span></button>`).join(`<span class="onpage-arrow">→</span>`)}</div>`;
    h += `<div class="panel" id="primer-${id}"><div class="eyebrow">Step 1 · Primer</div>${d.verified ? `<div class="note">${esc(d.verified)}</div>` : ""}${d.primer.map((s, si) => `<div class="sec" id="sec-${d.id}-${si}"><h2>${esc(s.h)}</h2><div class="prose">${s.body}</div></div>`).join("")}</div>
    ${sceneHTML(d)}<div class="panel" id="kq-${id}"><div class="eyebrow">Step ${steps.length} · Questions fluent people ask</div><h3 style="margin-top:2px">Questions fluent people ask</h3>${keyQsHTML(d)}</div>`;
    if (d.refs.length) h += `<div class="panel"><h3>References</h3><ul class="pts">${d.refs.map(r => `<li><a href="${esc(r.u)}" target="_blank" rel="noopener">${esc(r.t)}</a></li>`).join("")}</ul></div>`;
    h += navNext(id);
  } else if (tab === "cando") {
    h += `<div class="panel"><p class="muted">${lvd ? "Your level here comes from the quiz. Check a statement when you could demonstrate it in a real conversation; any you can't check yet are worth practicing." : "Check a statement only when you could demonstrate it in a real conversation. Your level is the highest level with every statement checked."}</p><div class="cando">`;
    for (let L = 1; L <= MAXL; L++) {
      h += `<div class="cando-l"><div class="lab"><b>L${L} ${LEVELS[L].name}</b><span>${LEVELS[L].desc}</span></div><div class="stk">`;
      d.cando[L].forEach((c, i) => { const k = `${id}:${L}:${i}`, on = !!S.cando[k]; h += `<label class="check ${on ? "done" : ""}"><input type="checkbox" id="cd-${k}" data-act="cando" data-k="${k}" ${on ? "checked" : ""}><span>${esc(c)}</span></label>`; });
      h += `</div></div>`;
    }
    h += `</div><p class="muted" style="font-size:.85rem">Evidence that supports L3: a Fluent score on this module's scenario or explain-back drill, or a strong role-play debrief. Advisory (L4) statements are parked for the V2-Expert release.</p></div>`;
  } else if (tab === "quiz") {
    const sel = quizSel[id] || (quizSel[id] = {}), pend = quizPend[id] || {}, conf = quizConf[id] || {}, miss = quizMiss[id] || {};
    const base = d.quiz.map((_, i) => String(i)), answered = base.filter(k => sel[k] != null).length, right = base.filter(k => sel[k] === d.quiz[k].a).length;
    h += `<div class="panel"><div class="row between"><h2>Check your understanding</h2><span class="mono">${answered === d.quiz.length ? `Score ${right}/${d.quiz.length}` : `${answered}/${d.quiz.length} answered`} · best ${quizStr(id)}</span></div>
    <p class="muted" style="font-size:.85rem">Pick an answer, then say how sure you are to lock it in. If you miss one, the app works out whether the gap is the term or the idea, and sends you to the right fix.</p>`;
    if (lvd) h += quizLevelPanel(id);
    const slot = (k, num, label) => {
      const q = quizItem(d, k), s = sel[k], pv = pend[k];
      let x = `<div class="q ${q.isTwin ? "twin" : ""}" id="q-${id}-${k}">${label ? `<span class="eyebrow">${label}</span>` : ""}<b>${num}. ${esc(q.q)}</b>${q.opts.map((o, j) => { let cls = ""; if (s != null) { if (j === q.a) cls = "right"; else if (j === s) cls = "wrong"; } else if (j === pv) cls = "picked"; return `<button class="opt ${cls}" data-act="qa" data-d="${id}" data-q="${k}" data-v="${j}" ${s != null ? "disabled" : ""}><span class="k">${"ABCD"[j]}</span><span>${esc(o)}</span></button>`; }).join("")}`;
      if (s == null && pv != null) x += `<div class="confrow"><span class="muted">How sure are you?</span>${CONF.map(([c, l]) => `<button class="btn sm" data-act="qconf" data-d="${id}" data-q="${k}" data-v="${c}">${l}</button>`).join("")}</div>`;
      if (s != null) x += quizFeedback(d, q, k, s, conf[k], miss[k]) + flagUI(flagKey("q", id, q.id + "#" + k), "Flag this question");
      return x + `</div>`;
    };
    let n = 0, lastL = null;
    d.quiz.forEach((q, i) => {
      const k = String(i);
      if (lvd && q.lv !== lastL) { lastL = q.lv; const p = quizLevel(id).per[q.lv - 1]; h += `<div class="lvhead"><b>L${q.lv} ${LEVELS[q.lv].name}</b><span class="muted">${esc(LEVELS[q.lv].desc)}</span><span class="mono">${p.need} of ${p.total} to pass</span></div>`; }
      n++; h += slot(k, n, "");
      if (q.twin && sel[k] != null && sel[k] !== q.a) h += slot(k + "t", n + "b", "Same idea, plain language");
    });
    h += `<div class="row"><button class="btn" data-act="qreset" data-d="${id}">Retake</button></div></div>`;
  } else if (tab === "practice") {
    h += practiceExplain(d) + d.scenarios.map((s, i) => practiceDrill(d, "scenario", i, s.title, `<p>${esc(s.setup)}</p>`, s.ask, s.points)).join("") +
      d.pitches.map((p, i) => practiceDrill(d, "pitch", i, "Decode the pitch", `<p class="pitch">“${esc(p.claim)}”</p>`, "What is really being claimed, and what would you ask before believing it?", [ "Translation: " + p.translate ].concat(p.missing))).join("") +
      casesFor(d.id).map(c => `<div class="panel"><div class="eyebrow">From your casebook</div><h3>${esc(c.drill.title)}</h3><p class="muted">${esc(c.drill.setup)}</p><div class="row"><a class="btn" href="#casebook" data-act="cbopen" data-id="${c.id}">Practice this case</a>${c.res ? `<span class="status Done">Best L${c.res.level}</span>` : ""}</div></div>`).join("");
  } else if (tab === "terms") {
    h += `<div class="panel"><p class="muted">These terms are in your flashcard deck automatically.</p>${d.terms.map(t => `<div class="gloss"><b>${esc(t.t)}</b><span class="gd">${esc(t.d)}</span><span></span></div>`).join("")}<div class="row"><a class="btn" href="#cards" data-act="cardfilter" data-v="${id}">Study these cards</a></div></div>`;
  }
  return h;
}
function navNext(id) {
  const i = DOMAINS.findIndex(d => d.id === id), n = DOMAINS[i + 1];
  return `<div class="row between">${isLeveled(D[id]) ? `<button class="btn" data-act="mtab" data-d="${id}" data-v="quiz">Take the quiz to find your level</button>` : `<button class="btn" data-act="mtab" data-d="${id}" data-v="cando">Rate yourself on the can-do statements</button>`}${n ? `<a class="btn ghost" href="#m-${n.id}">Next: ${n.code} ${esc(n.title)} →</a>` : ""}</div>`;
}
function practiceExplain(d) {
  const key = d.id + ":explain", st = S.practice[key] || {};
  const concepts = d.primer.map(s => s.h).concat(d.terms.slice(0, 6).map(t => t.t));
  return `<div class="panel"><div class="eyebrow">Explain it back</div><h3>Teach it in your own words</h3><p class="muted">Pick a concept and explain it as you would to a colleague. ${SAMPLE ? "Claude grades it against the three levels and shows a stronger version." : "Then compare with the primer."}</p>
  <label class="fl" for="ex-c-${d.id}">Concept<select id="ex-c-${d.id}" data-act="exconcept" data-d="${d.id}">${concepts.map(c => `<option ${st.concept === c ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></label>
  <label class="fl" for="ex-t-${d.id}">Your explanation<textarea id="ex-t-${d.id}" data-act="extext" data-k="${key}" placeholder="Explain it as you would in a meeting…">${esc(st.text || "")}</textarea></label>
  <div class="row">${SAMPLE ? `<button class="btn primary" data-act="exgrade" data-d="${d.id}">Get feedback from Claude</button>` : ""}<button class="btn ghost" data-act="mtab" data-d="${d.id}" data-v="learn">Back to the primer</button></div>
  <div id="exout-${d.id}">${st.res ? fbHTML(st.res, "explain") : ""}</div>${SAMPLE ? `<p class="muted" style="font-size:.78rem">What you type is sent to Claude on your account. Keep company specifics sanitized.</p>` : ""}</div>`;
}
function practiceDrill(d, kind, i, title, setupHTML, ask, points) {
  const key = `${d.id}:${kind}:${i}`, st = S.practice[key] || {};
  return `<div class="panel"><div class="eyebrow">${kind === "pitch" ? "Vendor claim" : "Scenario drill"}</div><h3>${esc(title)}</h3>${setupHTML}<p><b>${esc(ask)}</b></p>
  <label class="fl" for="dr-${key}">Your answer<textarea id="dr-${key}" data-act="drtext" data-k="${key}" placeholder="Write your answer before revealing the key points…">${esc(st.text || "")}</textarea></label>
  <div class="row">${SAMPLE ? `<button class="btn primary" data-act="drgrade" data-k="${key}" data-kind="${kind}">Get feedback from Claude</button>` : ""}<button class="btn" data-act="reveal" data-k="${key}">${st.revealed ? "Hide key points" : "Reveal key points"}</button>${st.res ? `<span class="status Done">L${st.res.level} ${LEVELS[Math.max(1, Math.min(MAXL, st.res.level || 1))].name}</span>` : ""}</div>
  <div id="drout-${key.replace(/:/g, "-")}">${st.res ? fbHTML(st.res, kind) : ""}</div>
  ${st.revealed ? `<div class="fb"><h4>Key points</h4><ul>${points.map(p => `<li>${esc(p)}</li>`).join("")}</ul></div>` : ""}</div>`;
}
function drillSource(key) {
  const [id, kind, i] = key.split(":"); const d = D[id];
  if (id === "capstone") return { domain: "All domains (capstone)", setup: CAPSTONE.setup.replace(/<[^>]+>/g, " "), ask: CAPSTONE.ask, points: CAPSTONE.points };
  if (kind === "scenario") { const s = d.scenarios[i]; return { domain: d.title, setup: s.setup, ask: s.ask, points: s.points }; }
  const p = d.pitches[i]; return { domain: d.title, setup: "Vendor claim: " + p.claim, ask: "What is really being claimed, and what would you ask before believing it?", points: ["Translation: " + p.translate].concat(p.missing) };
}

// ---------- Practice studio ----------
const RP = { draft: "", persona: null, focus: "", turns: [], busy: false, ctl: null, debrief: null, err: "" };
function viewPractice() {
  let h = `<div class="page-head"><div class="eyebrow">Practice studio</div><h1>Hold your own in the room</h1><p>Fluency shows up in conversation. Pick a counterpart, choose a focus, and talk it through. When you're done, ask for a debrief scored against the three levels.</p></div>`;
  if (!SAMPLE) h += `<div class="note">Role-play needs Claude, which isn't available in this view. The capstone below still works with Reveal key points.</div>`;
  h += `<div class="panel"><h2>Choose who you're talking to</h2><div class="personas">${PERSONAS.map(p => `<button class="persona ${RP.persona === p.id ? "on" : ""}" data-act="persona" data-v="${p.id}" ${SAMPLE ? "" : "disabled"}><span class="row"><span class="tag">${p.tag}</span>${p.v2 ? `<span class="status">V2 preview</span>` : ""}</span><b>${esc(p.name)}</b><span>${esc(p.brief)}</span></button>`).join("")}</div><p class="muted" style="font-size:.85rem">Counterparts marked <b>V2 preview</b> are executive-level conversations pitched beyond L3. Try them as a stretch; they're planned for the V2-Expert release.</p>
  <div class="row"><label class="fl" for="rp-focus">Focus domain (optional)<select id="rp-focus" data-act="rpfocus"><option value="">Their choice</option>${DOMAINS.map(d => `<option value="${d.id}" ${RP.focus === d.id ? "selected" : ""}>${d.code} ${esc(d.title)}</option>`).join("")}</select></label></div></div>`;
  if (RP.persona) {
    const p = getPersona(RP.persona);
    h += `<div class="panel"><div class="row between"><h2>${esc(p.name)}</h2><div class="row"><button class="btn" data-act="rpdebrief" ${RP.turns.length < 3 || RP.busy ? "disabled" : ""}>Debrief me</button><button class="btn ghost" data-act="rpreset">Start over</button></div></div>
    <div class="chat" id="chat">${RP.turns.map(t => `<div class="msg ${t.role === "user" ? "me" : "them"}"><span class="who">${t.role === "user" ? "You" : esc(p.name)}</span>${esc(t.content)}</div>`).join("")}${RP.busy ? `<div class="msg them thinking" id="rp-live"><span class="who">${esc(p.name)}</span>Thinking…</div>` : ""}</div>
    ${RP.err ? `<div class="note">${esc(RP.err)}</div>` : ""}
    <div class="row" style="align-items:stretch"><textarea id="rp-in" data-act="rpdraft" style="min-height:70px;flex:1" placeholder="Your reply… (Ctrl/⌘ + Enter to send)">${esc(RP.draft || "")}</textarea></div>
    <div class="row"><button class="btn primary" data-act="rpsend" ${RP.busy || !RP.turns.length ? "disabled" : ""}>Send</button>${RP.busy ? `<button class="btn ghost" data-act="rpstop">Stop</button>` : ""}<span class="muted" style="font-size:.78rem">Sent to Claude on your account. Keep company specifics sanitized.</span></div>
    <div id="rp-debrief">${RP.debrief ? debriefHTML(RP.debrief) : ""}</div></div>`;
  }
  if (S.debriefs.length) h += `<div class="panel"><h3>Recent debriefs</h3>${S.debriefs.slice(0, 8).map(x => `<div class="gloss"><b>${esc(x.persona)}</b><span class="gd">${esc(x.verdict)}</span><span class="mono">L${x.level}</span></div>`).join("")}</div>`;
  h += `<div class="note"><b>V2 preview.</b> The capstone is pitched at advisory level, beyond this version's L3 scale. It's here as a stretch exercise.</div>`;
  h += practiceDrill({ id: "capstone" }, "case", 0, CAPSTONE.title, CAPSTONE.setup, CAPSTONE.ask, CAPSTONE.points);
  return h;
}
function debriefHTML(r) {
  const lv = Math.max(1, Math.min(MAXL, Number(r.level) || 1));
  const list = (h, a) => a && a.length ? `<div><h4>${h}</h4><ul>${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>` : "";
  return `<div class="fb"><div class="lvbadge"><i>L${lv}</i>${LEVELS[lv].name}</div><p>${esc(r.verdict || "")}</p>${list("What landed", r.strengths)}${list("What to tighten", r.gaps)}${r.better ? `<div><h4>Say it better</h4><p><span class="muted">You said:</span> ${esc(r.better.original || "")}</p><p><span class="muted">Try:</span> ${esc(r.better.improved || "")}</p></div>` : ""}${list("Practice next", r.next)}</div>`;
}
function rpRules() {
  const p = getPersona(RP.persona);
  const f = RP.focus ? `Steer the conversation toward this topic: ${D[RP.focus].title}.` : "";
  return `ROLE-PLAY SETUP (keep for the whole conversation). ${p.rules}\nThe person you are talking with is ${LEARNER}. They are practicing high-level, end-to-end enterprise AI conversations. ${f}\nStay in character. Reply in 2-5 sentences of natural spoken language. Raise one pointed question or objection per turn. Become more receptive when they are precise, name trade-offs and respect other functions' ownership; press harder when they are vague or use buzzwords. Never coach, grade or break character. Use only fictional or generic company details.\nBegin now with a realistic opening line for this meeting.`;
}
async function rpCall() {
  RP.busy = true; RP.err = ""; render();
  RP.ctl = new AbortController();
  const msgs = [{ role: "user", content: rpRules() }].concat(RP.turns);
  try {
    const { text } = await SAMPLE(msgs, { cache: false, modelTier: "default", signal: RP.ctl.signal, onText: ({ text }) => { const el = $("#rp-live"); if (el) { el.classList.remove("thinking"); el.innerHTML = `<span class="who">${esc(getPersona(RP.persona).name)}</span>${esc(text)}`; scrollChat(); } } });
    RP.turns.push({ role: "assistant", content: text });
  } catch (e) { const m = sampleErr(e); if (e && e.text) RP.turns.push({ role: "assistant", content: e.text }); RP.err = m; }
  RP.busy = false; render(); scrollChat(); const i = $("#rp-in"); if (i) i.focus();
}
function scrollChat() { const c = $("#chat"); if (c) c.scrollTop = c.scrollHeight; }
async function rpDebrief() {
  const p = getPersona(RP.persona);
  const transcript = RP.turns.map(t => (t.role === "user" ? "LEARNER: " : p.name.toUpperCase() + ": ") + t.content).join("\n\n");
  const prompt = `You are a coach for ${LEARNER}. They just role-played a conversation with a ${p.name}. ${RUBRIC}\nAssess the LEARNER's turns only: accuracy, precision of vocabulary, quality of questions, handling of objections, respect for others' ownership, and whether they moved toward a decision or next step.\n\nTranscript:\n${transcript}\n\nReply with only JSON: {"level":1-3,"verdict":"one sentence","strengths":["..."],"gaps":["..."],"better":{"original":"one weak line the learner said, quoted","improved":"a stronger version"},"next":["2-3 specific things to practice"]}`;
  RP.busy = true; render();
  $("#rp-debrief").innerHTML = `<p class="thinking">Preparing your debrief…</p>`;
  try {
    const r = await SAMPLE.json(prompt, { cache: false });
    RP.debrief = r; S.debriefs.unshift({ persona: p.name, level: Math.max(1, Math.min(MAXL, Number(r.level) || 1)), verdict: r.verdict || "", at: localISO() }); S.debriefs = S.debriefs.slice(0, 30); save();
  } catch (e) { RP.err = sampleErr(e); }
  RP.busy = false; render();
}

// ---------- Flashcards ----------
let cardFilter = "all", cardIdx = 0, cardFlip = false, cardQueue = null;
function viewCards() {
  if (!cardQueue) cardQueue = dueCards(cardFilter).queue.map(c => c.key);
  const counts = [0, 0, 0, 0, 0, 0, 0]; CARDS.forEach(c => { const s = S.cards[c.key]; counts[s ? s.box : 0]++; });
  let h = `<div class="page-head"><div class="eyebrow">Flashcards</div><h1>Make the vocabulary automatic</h1><p>Every term from every module, on a spaced schedule. Cards you know come back less often; cards you miss come back tomorrow. Up to 15 new cards are added each session.</p></div>
  <div class="panel"><div class="row between"><label class="fl" for="cf">Deck<select id="cf" data-act="cardfilter2"><option value="all">All domains</option>${DOMAINS.map(d => `<option value="${d.id}" ${cardFilter === d.id ? "selected" : ""}>${d.code} ${esc(d.title)}</option>`).join("")}</select></label><span class="mono">${cardQueue.length ? `${Math.min(cardIdx + 1, cardQueue.length)} of ${cardQueue.length}` : ""}</span></div>
  <div class="boxes">${["New", "Box 1", "Box 2", "Box 3", "Box 4", "Box 5", "Mastered"].map((l, i) => `<div><b>${counts[i]}</b><span>${l}</span></div>`).join("")}</div></div>`;
  if (cardIdx >= cardQueue.length) {
    h += `<div class="panel"><h2>${cardQueue.length ? "Session complete" : "Nothing due"}</h2><p class="muted">Come back tomorrow for due reviews, or pick another deck.</p><div class="row"><button class="btn" data-act="cardnew">Start another session</button></div></div>`;
  } else {
    const c = CARDS.find(x => x.key === cardQueue[cardIdx]), st = S.cards[c.key];
    h += `<div class="card" data-act="flip" role="button" tabindex="0" aria-label="Flip card"><span class="tag">${D[c.dom].code} · ${st ? "Box " + st.box : "New"}</span><div class="term">${esc(c.t)}</div>${cardFlip ? `<div class="def">${esc(c.d)}</div>` : `<span class="muted">Say the definition out loud, then tap to flip</span>`}</div>
    ${cardFlip ? `<div class="row" style="justify-content:center"><button class="btn" data-act="rate" data-v="again">Again</button><button class="btn" data-act="rate" data-v="good">Got it</button><button class="btn primary" data-act="rate" data-v="easy">Easy</button></div>` : `<div class="row" style="justify-content:center"><button class="btn primary" data-act="flip">Show definition</button></div>`}`;
  }
  return h;
}
function rateCard(v) {
  const key = cardQueue[cardIdx]; const st = S.cards[key] || { box: 0 };
  let box = v === "again" ? 1 : v === "good" ? Math.min(6, st.box + 1) : Math.min(6, st.box + 2);
  S.cards[key] = { box, due: addDays(localISO(), BOX_DAYS[box]) };
  if (v === "again") cardQueue.push(key);
  cardIdx++; cardFlip = false; save(); render();
}

// ---------- Applied track ----------
let appTab = "plan";
function viewApplied() {
  const wk = currentWeek(); const A = S.applied;
  const doneCount = APPLIED.weeks.reduce((a, w) => a + (A.weeks[w.n]?.a ? 1 : 0) + (A.weeks[w.n]?.e ? 1 : 0), 0);
  const tabs = [["plan", "13-week plan"], ["people", "Conversations"], ["findings", "Findings register"], ["exposure", "AI exposure map"], ["gates", "Gates & guardrails"]];
  let h = `<div class="page-head"><div class="eyebrow">Applied track · Nov 16, 2026 – Feb 13, 2027</div><h1>Enterprise application & AI risk discovery</h1><p>Your 90-day plan, built in. Each week pairs a real discovery action with the domains that prepare you for it. ${wk.before ? "Week 1 starts Monday, November 16." : wk.after ? "The 13 weeks are complete." : `You're in week ${wk.n}.`} ${doneCount}/26 actions and exits complete.</p></div>
  <div class="note">Keep everything here sanitized. No confidential application, vendor, security or risk details; those belong in approved enterprise channels.</div>
  <div class="tabs">${tabs.map(([k, l]) => `<button class="${appTab === k ? "on" : ""}" data-act="atab" data-v="${k}">${l}</button>`).join("")}</div>`;
  if (appTab === "plan") {
    h += `<div class="panel"><h3>How each week works</h3><ol class="pts"><li>Open the current week (highlighted) and work its numbered tasks from top to bottom. "Prep" tasks link to the module to study first.</li><li>Where a task involves a conversation, open <b>Script</b> to see the opener and questions. Templates open the same way.</li><li>Tasks that say "log" or "update" link to the tab where you record it.</li><li>When the week's tasks are done, tick <b>Action</b> and <b>Exit evidence</b> and write the check-in.</li></ol></div><div class="panel">`;
    let ph = "";
    for (const w of APPLIED.weeks) {
      const s = A.weeks[w.n] || {};
      if (w.phase !== ph) { ph = w.phase; h += `<div class="map-phase">${ph === "Discover" ? "Days 1–30 · Discover" : ph === "Define" ? "Days 31–60 · Understand & define" : "Days 61–90 · Design & validate"}</div>`; }
      h += `<div class="week ${!wk.before && !wk.after && wk.n === w.n ? "now" : ""}" id="wk-${w.n}"><div class="wn"><b>${w.n}</b><span>${w.dates}</span></div><div class="body">${weekTasks(w.n, (!wk.before && !wk.after && wk.n === w.n) || (wk.before && w.n === 1))}
        <label class="check ${s.a ? "done" : ""}"><input type="checkbox" id="wa-${w.n}" data-act="wk" data-n="${w.n}" data-f="a" ${s.a ? "checked" : ""}><span><b>Action:</b> ${esc(w.action)}</span></label>
        <label class="check ${s.e ? "done" : ""}"><input type="checkbox" id="we-${w.n}" data-act="wk" data-n="${w.n}" data-f="e" ${s.e ? "checked" : ""}><span><b>Exit evidence:</b> ${esc(w.exit)}</span></label>
        <div class="row"><span class="eyebrow">Prepare with</span>${w.learn.map(id => `<a class="chip" href="#m-${id}">${D[id].code} ${esc(D[id].title)} · L${level(id)}</a>`).join("")}</div>
        <details ${s.notes ? "open" : ""}><summary>Weekly check-in${s.notes ? " · saved" : ""}</summary><ul class="pts muted" style="font-size:.85rem;margin-bottom:8px">${APPLIED.checkin.map(q => `<li>${esc(q)}</li>`).join("")}</ul><textarea id="wn-${w.n}" data-act="wknote" data-n="${w.n}" placeholder="Confirmed facts, open questions, next 3 actions…">${esc(s.notes || "")}</textarea></details>
      </div></div>`;
    }
    h += `</div>`;
  } else if (appTab === "people") {
    h += `<div class="stk">`;
    for (const p of APPLIED.stakeholders) {
      const s = A.stake[p.id] || {};
      h += `<div class="panel"><div class="row between"><div><div class="eyebrow">${p.when}</div><h3>${esc(p.who)}</h3></div><select id="st-${p.id}" data-act="stake" data-id="${p.id}">${["Not started", "Requested", "Scheduled", "Done", "Follow-up sent"].map(o => `<option ${s.status === o ? "selected" : ""}>${o}</option>`).join("")}</select></div>
      <p><b>Ask:</b> ${esc(p.ask)}</p><p class="muted"><b>Output:</b> ${esc(p.output)}</p>
      ${p.opener ? `<div class="copybox">“${esc(p.opener)}”</div><div class="row"><button class="btn sm" data-act="copy" data-t="${esc(p.opener)}">Copy opener</button></div>` : ""}
      <details><summary>Discovery questions (${p.qs.length})</summary><ul class="pts">${p.qs.map(q => `<li>${esc(q)}</li>`).join("")}</ul></details>
      <label class="fl" for="sn-${p.id}">Sanitized notes · confirmed / inferred / unknown<textarea id="sn-${p.id}" data-act="stnote" data-id="${p.id}" placeholder="Confirmed facts (source), gaps, owner/decision authority, LogicGate dependency, follow-up date…">${esc(s.notes || "")}</textarea></label></div>`;
    }
    h += `<div class="panel"><h3>Follow-up template</h3><div class="copybox">Thank you for walking me through [topic]. My understanding is: (1) [confirmed fact], (2) [confirmed fact], and (3) [open question]. I will reflect those points in a concise current-state map and keep any sensitive details within approved channels. Please correct anything I misunderstood. My proposed next step is [specific action].</div><div class="row"><button class="btn sm" data-act="copy" data-t="Thank you for walking me through [topic]. My understanding is: (1) [confirmed fact], (2) [confirmed fact], and (3) [open question]. I will reflect those points in a concise current-state map and keep any sensitive details within approved channels. Please correct anything I misunderstood. My proposed next step is [specific action].">Copy template</button></div></div></div>`;
  } else if (appTab === "findings") {
    h += `<div class="panel"><p class="muted">Distinguish confirmed facts from hypotheses. A finding stays a question until it has evidence and an owner.</p><div class="ftable"><table><thead><tr><th>ID</th><th>Finding / hypothesis</th><th>Evidence & owner</th><th>Confidence</th><th>Action</th><th></th></tr></thead><tbody>`;
    A.findings.forEach((f, i) => {
      h += `<tr><td><input type="text" id="f-id-${i}" data-act="fd" data-i="${i}" data-f="id" value="${esc(f.id)}"></td><td><input type="text" id="f-tx-${i}" data-act="fd" data-i="${i}" data-f="text" value="${esc(f.text)}"></td><td><input type="text" id="f-ev-${i}" data-act="fd" data-i="${i}" data-f="evidence" value="${esc(f.evidence)}"></td><td><select id="f-im-${i}" data-act="fd" data-i="${i}" data-f="impact">${["Unknown", "Hypothesis", "Inferred", "Confirmed"].map(o => `<option ${f.impact === o ? "selected" : ""}>${o}</option>`).join("")}</select></td><td><input type="text" id="f-ac-${i}" data-act="fd" data-i="${i}" data-f="action" value="${esc(f.action)}"></td><td><button class="btn sm ghost" data-act="fdel" data-i="${i}">${delArm === i ? "Confirm" : "Remove"}</button></td></tr>`;
    });
    h += `</tbody></table></div><div class="row"><button class="btn" data-act="fadd">Add finding</button></div></div>`;
  } else if (appTab === "exposure") {
    const vals = Object.values(A.exposure).map(x => x.s);
    const c = k => vals.filter(v => v === k).length;
    h += `<div class="panel"><p class="muted">Map each AI exposure dimension to the current intake questionnaire. This is section 3 of your 30-day discovery brief.</p><div class="row"><span class="status Covered">${c("Covered")} covered</span><span class="status Partial">${c("Partial")} partial</span><span class="status Not-covered">${c("Not covered")} not covered</span><span class="status">${7 - c("Covered") - c("Partial") - c("Not covered")} unknown</span></div>`;
    for (const x of APPLIED.exposure) {
      const s = A.exposure[x.id] || {};
      h += `<div class="assess-row"><div><b>${esc(x.dim)}</b><p class="muted" style="font-size:.85rem">${esc(x.prompt)}</p><input type="text" id="xn-${x.id}" data-act="xnote" data-id="${x.id}" placeholder="Where it's asked today, or the gap" value="${esc(s.n || "")}" style="margin-top:6px"></div><select id="xs-${x.id}" data-act="xs" data-id="${x.id}">${["Unknown", "Covered", "Partial", "Not covered"].map(o => `<option ${(s.s || "Unknown") === o ? "selected" : ""}>${o}</option>`).join("")}</select></div>`;
    }
    h += `</div>`;
  } else {
    h += `<div class="panel"><h2>Milestone gates</h2>${APPLIED.gates.map(g => { const s = A.gates[g.id] || {}; return `<div class="assess-row"><div><div class="eyebrow">${g.day} · ${g.name}</div><b>${esc(g.test)}</b><p class="muted" style="font-size:.85rem">If blocked: ${esc(g.blocked)}</p><input type="text" id="gn-${g.id}" data-act="gnote" data-id="${g.id}" placeholder="Decision note" value="${esc(s.n || "")}" style="margin-top:6px"></div><select id="gs-${g.id}" data-act="gs" data-id="${g.id}">${["Not reached", "Passed", "Blocked"].map(o => `<option ${(s.s || "Not reached") === o ? "selected" : ""}>${o}</option>`).join("")}</select></div>`; }).join("")}</div>
    <div class="panel"><h2>Draft RACI to validate</h2><div class="tbl"><table><thead><tr><th>Activity</th><th>Likely accountable function (not yet confirmed)</th></tr></thead><tbody>${APPLIED.raci.map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join("")}</tbody></table></div></div>
    <div class="panel"><h2>Guardrails</h2><ul class="pts">${APPLIED.guardrails.map(g => `<li>${esc(g)}</li>`).join("")}</ul></div>`;
  }
  return h;
}
let delArm = -1;
function weekTasks(n, open) {
  const ts = WEEK_TASKS[n] || []; const st = (S.applied.weeks[n] || {}).t || {};
  const done = ts.filter((_, i) => st[i]).length;
  let h = `<details ${open ? "open" : ""}><summary>Tasks for week ${n} · ${done}/${ts.length} done</summary><div class="stk">`;
  ts.forEach((t, i) => {
    let ref = "";
    const r = t.ref || {};
    if (r.mod) ref = `<a class="chip" href="#m-${r.mod}">Open ${D[r.mod].code} ${esc(D[r.mod].title)}</a>`;
    else if (r.tab) ref = `<button class="chip" data-act="atab" data-v="${r.tab}">Go to ${{ people: "Conversations", findings: "Findings register", exposure: "AI exposure map", gates: "Gates & guardrails" }[r.tab]}</button>`;
    else if (r.url) ref = `<a class="chip" href="${esc(r.url)}" ${r.url.startsWith("#") ? "" : `target="_blank" rel="noopener"`}>${esc(r.label)}</a>`;
    else if (r.rp) ref = `<button class="chip" data-act="gorp" data-v="${r.rp}">Start role-play: ${esc(PERSONAS.find(p => p.id === r.rp).name)}</button>`;
    let inline = "";
    if (r.script) { const s = APPLIED.stakeholders.find(x => x.id === r.script); inline = `<details><summary>Script: ${esc(s.who)}</summary><div class="stk"><p><b>Ask:</b> ${esc(s.ask)}</p>${s.opener ? `<div class="copybox">“${esc(s.opener)}”</div><div class="row"><button class="btn sm" data-act="copy" data-t="${esc(s.opener)}">Copy opener</button></div>` : ""}<p><b>Questions</b></p><ol class="pts">${s.qs.map(q => `<li>${esc(q)}</li>`).join("")}</ol><p class="muted"><b>Output:</b> ${esc(s.output)}</p><div class="row"><button class="chip" data-act="atab" data-v="people">Log notes on Conversations</button></div></div></details>`; }
    if (r.tpl) inline = `<details><summary>Template: follow-up recap</summary><div class="stk"><div class="copybox">${esc(FOLLOWUP_TPL)}</div><div class="row"><button class="btn sm" data-act="copy" data-t="${esc(FOLLOWUP_TPL)}">Copy template</button></div></div></details>`;
    h += `<div class="stk" style="gap:6px"><label class="check ${st[i] ? "done" : ""}"><input type="checkbox" id="tk-${n}-${i}" data-act="tk" data-n="${n}" data-i="${i}" ${st[i] ? "checked" : ""}><span><span class="mono">${i + 1}.</span> ${esc(t.t)}</span></label>${ref ? `<div class="row" style="padding-left:36px">${ref}</div>` : ""}${inline ? `<div style="padding-left:36px">${inline}</div>` : ""}</div>`;
  });
  return h + `</div></details>`;
}

function viewGlossary() {
  return `<div class="page-head"><div class="eyebrow">Glossary</div><h1>${CARDS.length} terms</h1><p>Every term from every domain. Search by word or meaning.</p></div>
  <div class="panel"><input type="text" id="gq" placeholder="Search terms…" data-act="gq" value="${esc(glossQ)}"><div id="glist">${glossList()}</div></div>`;
}
let glossQ = "";
function glossList() {
  const q = glossQ.trim().toLowerCase();
  const items = CARDS.filter(c => !q || c.t.toLowerCase().includes(q) || c.d.toLowerCase().includes(q)).sort((a, b) => a.t.localeCompare(b.t));
  return items.map(c => `<div class="gloss"><b>${esc(c.t)}</b><span class="gd">${esc(c.d)}</span><a class="mono" href="#m-${c.dom}">${D[c.dom].code}</a></div>`).join("") || `<p class="muted">No matching terms.</p>`;
}

// ---------- Router ----------
function route() { const h = (location.hash || "#home").slice(1); return h || "home"; }
let lastRoute = "";
function render() {
  const r = route();
  renderSide(r);
  let html;
  if (r === "guide") html = viewGuide();
  else if (r === "assess") html = viewAssess();
  else if (r === "path") html = viewPath();
  else if (r === "practice") html = viewPractice();
  else if (r === "casebook") html = viewCasebook();
  else if (r === "cards") html = viewCards();
  else if (r === "applied") html = viewApplied();
  else if (r === "glossary") html = viewGlossary();
  else if (r === "data") html = viewData();
  else if (r.startsWith("m-")) html = viewModule(r.slice(2));
  else html = viewHome();
  $("#main").innerHTML = `<div class="wrap">${syncBanner()}${html}</div>`;
  if (r !== lastRoute) { window.scrollTo(0, 0); lastRoute = r; }
}
window.addEventListener("hashchange", () => { if (route() === "cards") { cardQueue = null; cardIdx = 0; cardFlip = false; } render(); });

function toast(t) { const el = document.createElement("div"); el.className = "toast"; el.textContent = t; document.body.appendChild(el); setTimeout(() => el.remove(), 1800); }

// ---------- Events ----------
document.addEventListener("click", async e => {
  const el = e.target.closest("[data-act]"); if (!el) return;
  const a = el.dataset.act;
  if (a === "lens") { S.lens = el.dataset.v; save(); render(); }
  else if (a === "base") { S.baseline[el.dataset.d] = Number(el.dataset.v); save(); render(); }
  else if (a === "mtab") { modTab[el.dataset.d] = el.dataset.v; render(); }
  else if (a === "qa") {
    const id = el.dataset.d, qi = el.dataset.q, v = Number(el.dataset.v);
    if ((quizSel[id] || {})[qi] != null) return;
    (quizPend[id] || (quizPend[id] = {}))[qi] = v; render();
  }
  else if (a === "qconf") {
    const id = el.dataset.d, qi = el.dataset.q, v = (quizPend[id] || {})[qi]; if (v == null) return;
    lockAnswer(id, qi, v, el.dataset.v); render();
  }
  else if (a === "qmiss") { recordMiss(el.dataset.d, el.dataset.q, el.dataset.v); render(); if (el.dataset.v === "term") toast("Added to today's flashcards"); }
  else if (a === "kq") {
    const id = el.dataset.d, i = el.dataset.i, k = id + ":" + i;
    if (kqOpen[k]) delete kqOpen[k]; else kqOpen[k] = true;
    render(); kqFocus(`[data-act="kq"][data-d="${id}"][data-i="${i}"]`);
  }
  else if (a === "kqall") {
    const id = el.dataset.d, qs = D[id].keyQs, all = qs.every((_, i) => kqOpen[id + ":" + i]);
    qs.forEach((_, i) => { if (all) delete kqOpen[id + ":" + i]; else kqOpen[id + ":" + i] = true; });
    render(); kqFocus(`[data-act="kqall"][data-d="${id}"]`);
  }
  else if (a === "scstep") { const id = el.dataset.d; sceneMove(id, Number(el.dataset.v)); render(); sceneAfterRender(id); }
  else if (a === "scpick") { const id = el.dataset.d; scenePick[id] = Number(el.dataset.v); render(); sceneAfterRender(id); }
  else if (a === "scact") { sceneAct_(el.dataset.d, el.dataset.aid); }
  else if (a === "sctry") { const id = el.dataset.d, sc = D[id].scene; delete scenePick[id]; sceneStep[id] = scenePauseIdx(sc); for (const b of sc.beats[scenePauseIdx(sc)].options.flatMap(o => o.branch)) if (b.action && sceneAct[id]) delete sceneAct[id][b.action.aid]; render(); sceneAfterRender(id); }
  else if (a === "screplay") { const id = el.dataset.d; sceneStep[id] = 0; delete scenePick[id]; delete sceneAct[id]; render(); sceneAfterRender(id); const f = document.getElementById("scene-" + id); if (f) f.scrollIntoView({ behavior: "smooth", block: "nearest" }); }
  else if (a === "flagopen") { FLAG.open = el.dataset.k; FLAG.draft = ""; render(); const t = document.getElementById("flag-note"); if (t) t.focus({ preventScroll: true }); }
  else if (a === "flagcancel") { FLAG.open = null; FLAG.draft = ""; render(); }
  else if (a === "flagsave") { saveFlag(el.dataset.k); render(); }
  else if (a === "flagdel") { S.flags = (S.flags || []).filter(f => f.key !== el.dataset.k); save(); render(); }
  else if (a === "jump") { const t = document.getElementById(el.dataset.t); if (t) t.scrollIntoView({ behavior: "smooth", block: "start" }); }
  else if (a === "qreview") {
    e.preventDefault(); const id = el.dataset.d; modTab[id] = "learn"; render();
    const t = document.getElementById(`sec-${id}-${el.dataset.sec}`); if (t) { t.scrollIntoView({ behavior: "smooth", block: "start" }); t.classList.add("flash"); setTimeout(() => t.classList.remove("flash"), 2200); }
  }
  else if (a === "qreset") { const id = el.dataset.d; quizSel[id] = {}; delete quizPend[id]; delete quizConf[id]; delete quizMiss[id]; delete quizAttempt[id]; render(); }
  else if (a === "dataexport") { dataExport(); }
  else if (a === "datacopy") { try { await navigator.clipboard.writeText(DATA.exportJSON); toast("Copied"); } catch (e) { const t = $("#data-json"); if (t) { t.select(); toast("Selected: press Ctrl/⌘+C"); } } }
  else if (a === "fresh") { if (DATA.armed) await startFresh(); else { DATA.armed = true; render(); } }
  else if (a === "freshcancel") { DATA.armed = false; render(); }
  else if (a === "restorepaste") { RESTORE.paste = !RESTORE.paste; RESTORE.msg = ""; render(); const t = $("#restore-text"); if (t) t.focus(); }
  else if (a === "restoretext") { const t = $("#restore-text"); restoreLoad(t ? t.value : ""); }
  else if (a === "restoreapply") { if (RESTORE.armed) await restoreApply(); else { RESTORE.armed = true; render(); } }
  else if (a === "restorecancel") { RESTORE.pending = null; RESTORE.armed = false; RESTORE.msg = ""; render(); }
  else if (a === "reveal") { const k = el.dataset.k; S.practice[k] = Object.assign({}, S.practice[k], { revealed: !(S.practice[k] || {}).revealed }); save(); render(); }
  else if (a === "exgrade") {
    const d = D[el.dataset.d], key = d.id + ":explain", st = S.practice[key] || {};
    const concept = $("#ex-c-" + d.id).value, text = $("#ex-t-" + d.id).value.trim();
    if (text.length < 40) { toast("Write a few sentences first"); return; }
    const out = $("#exout-" + d.id); el.disabled = true; out.innerHTML = `<p class="thinking">Claude is reading your explanation…</p>`;
    const ref = d.primer.map(s => s.h + ": " + s.body.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ")).join("\n").slice(0, 9000) + "\nTerms: " + d.terms.map(t => t.t + " = " + t.d).join("; ");
    try { const r = await gradeJSON("explain", { domain: d.title, concept, ref, text }); S.practice[key] = { concept, text, res: r, at: localISO() }; save(); render(); }
    catch (err) { out.innerHTML = `<div class="note">${esc(sampleErr(err))}</div>`; el.disabled = false; }
  }
  else if (a === "drgrade") {
    const key = el.dataset.k, kind = el.dataset.kind, ta = document.getElementById("dr-" + key), text = ta.value.trim();
    if (text.length < 40) { toast("Write your answer first"); return; }
    const out = document.getElementById("drout-" + key.replace(/:/g, "-")); el.disabled = true; out.innerHTML = `<p class="thinking">Claude is reviewing your answer…</p>`;
    try { const r = await gradeJSON(kind === "pitch" ? "pitch" : "scenario", Object.assign(drillSource(key), { text })); S.practice[key] = Object.assign({}, S.practice[key], { text, res: r, at: localISO() }); save(); render(); }
    catch (err) { out.innerHTML = `<div class="note">${esc(sampleErr(err))}</div>`; el.disabled = false; }
  }
  else if (a === "persona") { if (RP.ctl) RP.ctl.abort(); RP.persona = el.dataset.v; RP.turns = []; RP.debrief = null; RP.err = ""; rpCall(); }
  else if (a === "rpreset") { if (RP.ctl) RP.ctl.abort(); RP.turns = []; RP.debrief = null; RP.err = ""; rpCall(); }
  else if (a === "rpstop") { if (RP.ctl) RP.ctl.abort(); }
  else if (a === "rpsend") { const i = $("#rp-in"); const t = i.value.trim(); if (!t) return; RP.turns.push({ role: "user", content: t }); RP.draft = ""; rpCall(); }
  else if (a === "rpdebrief") { rpDebrief(); }
  else if (a === "flip") { cardFlip = !cardFlip; render(); }
  else if (a === "rate") { rateCard(el.dataset.v); }
  else if (a === "cardnew") { cardQueue = null; cardIdx = 0; cardFlip = false; render(); }
  else if (a === "cardfilter") { cardFilter = el.dataset.v; cardQueue = null; cardIdx = 0; }
  else if (a === "atab") { appTab = el.dataset.v; delArm = -1; render(); window.scrollTo(0, 0); }
  else if (a === "gorp") { if (!SAMPLE) { toast("Role-play needs Claude, which isn't available here"); return; } RP.persona = el.dataset.v; RP.turns = []; RP.debrief = null; RP.err = ""; location.hash = "#practice"; rpCall(); }
  else if (a === "fadd") { S.applied.findings.push({ id: "F-" + String(S.applied.findings.length + 1).padStart(2, "0"), text: "", evidence: "", impact: "Hypothesis", action: "" }); save(); render(); }
  else if (a === "fdel") { const i = Number(el.dataset.i); if (delArm === i) { S.applied.findings.splice(i, 1); delArm = -1; save(); } else delArm = i; render(); }
  else if (a === "copy") { const t = el.dataset.t; try { await navigator.clipboard.writeText(t); toast("Copied"); } catch (err) { toast("Select the text to copy it"); } }
});
document.addEventListener("change", e => {
  const el = e.target, a = el.dataset && el.dataset.act; if (!a) return;
  if (a === "restorefile") { const f = el.files && el.files[0]; if (!f) return; if (f.size > 20e6) { RESTORE.msg = "That file is too large to be a backup from this app."; render(); return; } f.text().then(restoreLoad, () => { RESTORE.msg = "That file couldn't be read. Try again, or paste its text instead."; render(); }); }
  else if (a === "cando") { S.cando[el.dataset.k] = el.checked; save(); render(); }
  else if (a === "tk") { const n = el.dataset.n, w = Object.assign({}, S.applied.weeks[n]); w.t = Object.assign({}, w.t, { [el.dataset.i]: el.checked }); S.applied.weeks[n] = w; save(); render(); }
  else if (a === "wk") { const n = el.dataset.n; S.applied.weeks[n] = Object.assign({}, S.applied.weeks[n], { [el.dataset.f]: el.checked }); save(); render(); }
  else if (a === "stake") { const id = el.dataset.id; S.applied.stake[id] = Object.assign({}, S.applied.stake[id], { status: el.value }); save(); }
  else if (a === "fd" && el.tagName === "SELECT") { S.applied.findings[el.dataset.i][el.dataset.f] = el.value; save(); }
  else if (a === "xs") { const id = el.dataset.id; S.applied.exposure[id] = Object.assign({}, S.applied.exposure[id], { s: el.value }); save(); render(); }
  else if (a === "gs") { const id = el.dataset.id; S.applied.gates[id] = Object.assign({}, S.applied.gates[id], { s: el.value }); save(); }
  else if (a === "exconcept") { const k = el.dataset.d + ":explain"; S.practice[k] = Object.assign({}, S.practice[k], { concept: el.value }); save(); }
  else if (a === "rpfocus") { RP.focus = el.value; }
  else if (a === "cardfilter2") { cardFilter = el.value; cardQueue = null; cardIdx = 0; cardFlip = false; render(); }
});
document.addEventListener("input", e => {
  const el = e.target, a = el.dataset && el.dataset.act; if (!a) return;
  if (a === "extext" || a === "drtext") { const k = el.dataset.k; S.practice[k] = Object.assign({}, S.practice[k], { text: el.value }); save(); }
  else if (a === "wknote") { const n = el.dataset.n; S.applied.weeks[n] = Object.assign({}, S.applied.weeks[n], { notes: el.value }); save(); }
  else if (a === "stnote") { const id = el.dataset.id; S.applied.stake[id] = Object.assign({}, S.applied.stake[id], { notes: el.value }); save(); }
  else if (a === "fd") { S.applied.findings[el.dataset.i][el.dataset.f] = el.value; save(); }
  else if (a === "xnote") { const id = el.dataset.id; S.applied.exposure[id] = Object.assign({}, S.applied.exposure[id], { n: el.value }); save(); }
  else if (a === "gnote") { const id = el.dataset.id; S.applied.gates[id] = Object.assign({}, S.applied.gates[id], { n: el.value }); save(); }
  else if (a === "rpdraft") { RP.draft = el.value; }
  else if (a === "gq") { glossQ = el.value; $("#glist").innerHTML = glossList(); }
});
// flagdraft-listener: remember the note while the box is open
document.addEventListener("input", e => { if (e.target && e.target.id === "flag-note") FLAG.draft = e.target.value; });
document.addEventListener("keydown", e => {
  const scn = e.target.closest && e.target.closest(".scene");
  if (scn && (e.key === "ArrowRight" || e.key === "ArrowLeft") && e.target === scn) { e.preventDefault(); const id = scn.id.slice(6); sceneMove(id, e.key === "ArrowRight" ? 1 : -1); render(); sceneAfterRender(id); }
  if (e.target.id === "rp-in" && e.key === "Enter" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); const b = document.querySelector('[data-act="rpsend"]'); if (b && !b.disabled) b.click(); }
  if (e.target.classList && e.target.classList.contains("card") && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); cardFlip = !cardFlip; render(); }
});

syncCaseCards();
backfillLightReview();
render();
initCaps();
SYNC.init();
