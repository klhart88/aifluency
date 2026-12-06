// Sign-in and cross-device sync through Supabase, for self-hosted copies of the app.
// The claude.ai version keeps using the Claude account storage in app.js (initCaps) and never loads this.
// Loaded before app.js; everything here runs only after app.js has defined S, CASES, store, CB, save() and render().
const SYNC = {
  on: false,        // true when this copy has Supabase settings and isn't running inside claude.ai
  client: null, user: null,
  step: "email",    // signed-out form: "email" → "sent" (sign-in link emailed)
  fromLink: false,  // this page load came from clicking the emailed sign-in link
  email: "", busy: false, msg: "", err: "",
  conflict: null,   // first sign-in on a device where both this browser and the account hold progress
  lastSync: 0, pulling: false
};
const SYNC_USER_KEY = "aift-sync-user";   // the account this browser last synced with
const SYNC_LIB = "js/vendor/supabase-2.119.2.js";

function syncConfigured() {
  const c = typeof SUPABASE_CONFIG === "object" && SUPABASE_CONFIG;
  return !!(c && /^https:\/\/\S+$/.test(c.url || "") && (c.anonKey || "").length > 20);
}
function syncLoadLib() {
  if (window.supabase && window.supabase.createClient) return Promise.resolve();
  return new Promise((ok, bad) => { const s = document.createElement("script"); s.src = SYNC_LIB; s.onload = ok; s.onerror = () => bad(new Error("lib")); document.head.appendChild(s); });
}
function hasProgress(st, cases) {
  if (!st) return !!(cases && cases.items && cases.items.length);
  const n = o => Object.keys(o || {}).length;
  return (st.answers || []).length > 0 || Object.values(st.cando || {}).some(Boolean) || n(st.baseline) > 0 || n(st.practice) > 0 || n(st.cards) > 0
    || (st.debriefs || []).length > 0 || (st.flags || []).length > 0 || n(st.scenes) > 0 || n(st.applied && st.applied.weeks) > 0 || !!(cases && cases.items && cases.items.length);
}

SYNC.init = async function () {
  if (window.claude && window.claude.use) return;           // claude.ai: account storage is handled by initCaps
  if (!syncConfigured()) { setStatus("local"); return; }
  SYNC.on = true; setStatus("signedout");
  try { await syncLoadLib(); }
  catch (e) { SYNC.on = false; setStatus("local"); console.warn("Sync library failed to load; staying browser-only."); return; }
  const httpPage = /^https?:$/.test(location.protocol);
  // The emailed link returns here with #access_token=… (signed in) or #error=… (expired or already used).
  // Implicit flow: the link works in whichever browser opens it, including a phone's mail app.
  const h = new URLSearchParams(location.hash.slice(1));
  if (h.get("error") || h.get("error_description")) {
    SYNC.err = /expired|invalid/i.test(h.get("error_code") + " " + h.get("error_description")) ? "That sign-in link has expired or was already used. Send yourself a new one below." : "That sign-in link didn't work (" + (h.get("error_description") || h.get("error")) + "). Send yourself a new one below.";
    history.replaceState(null, "", location.pathname + "#data"); render();
  } else if (h.get("access_token")) SYNC.fromLink = true;
  SYNC.client = window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: httpPage, flowType: "implicit" }
  });
  SYNC.client.auth.onAuthStateChange((event, session) => {
    if (event === "SIGNED_OUT") { syncDetach(); render(); }
    else if (session && session.user && (!SYNC.user || SYNC.user.id !== session.user.id)) setTimeout(() => syncAttach(session.user), 0);
  });
  try { const { data, error } = await SYNC.client.auth.getSession(); if (data && data.session) await syncAttach(data.session.user); else if (error && SYNC.fromLink) SYNC.err = syncErrText(error); } catch (e) {}
  if (SYNC.fromLink) { SYNC.fromLink = false; if (location.hash.slice(1) !== "data") { history.replaceState(null, "", location.pathname + "#data"); } if (SYNC.user && !SYNC.conflict) toast("Signed in. Sync is on."); }
  render();
};

function syncAdapters(uid) {
  const up = async row => { const { error } = await SYNC.client.from("trainer_progress").upsert(Object.assign({ user_id: uid }, row), { onConflict: "user_id" }); if (error) throw error; SYNC.lastSync = Date.now(); };
  store.ref = { set: d => up({ state: JSON.parse(d.state), state_updated: d.updated || Date.now() }) };
  CB.ref = { set: d => up({ casebook: JSON.parse(d.cases), cases_updated: d.updated || Date.now() }) };
}
async function syncFetch() {
  const { data, error } = await SYNC.client.from("trainer_progress").select("state,state_updated,casebook,cases_updated").maybeSingle();
  if (error) throw error;
  return data;
}
async function syncAttach(user) {
  if (SYNC.user && SYNC.user.id === user.id) return;
  SYNC.user = user; SYNC.err = ""; SYNC.msg = ""; SYNC.step = "email"; SYNC.pwErr = ""; SYNC.pwMsg = ""; SYNC.pwOpen = false;
  let remote;
  try { remote = await syncFetch(); }
  catch (e) { SYNC.err = syncErrText(e); setStatus("local"); render(); return; }
  let linked = null; try { linked = localStorage.getItem(SYNC_USER_KEY); } catch (e) {}
  const remoteHas = remote && hasProgress(remote.state, remote.casebook), localHas = hasProgress(S, CASES);
  if (linked !== user.id && remoteHas && localHas) {
    // First sync on this browser and both sides have progress: let the person choose rather than guess.
    SYNC.conflict = { remote };
    setStatus("signedout"); render(); return;
  }
  syncLink(user.id);
  await syncMerge(remote);
}
function syncLink(uid) { try { localStorage.setItem(SYNC_USER_KEY, uid); } catch (e) {} syncAdapters(uid); setStatus("account"); }
function syncDetach() { SYNC.user = null; SYNC.conflict = null; store.ref = null; CB.ref = null; setStatus(SYNC.on ? "signedout" : "local"); }

// Newest copy wins, per part (progress, casebook) — the same rule the claude.ai version uses.
async function syncMerge(remote) {
  let pushS = false, pushC = false, changed = false;
  if (remote && remote.state && (remote.state_updated || 0) >= (S.updated || 0)) {
    if ((remote.state_updated || 0) !== (S.updated || 0)) { S = hydrate(remote.state); S.updated = remote.state_updated; changed = true; }
  } else if (S.updated) pushS = true;
  if (remote && remote.casebook && (remote.cases_updated || 0) >= (CASES.updated || 0)) {
    if ((remote.cases_updated || 0) !== (CASES.updated || 0)) { CASES = remote.casebook; CASES.updated = remote.cases_updated; if (!Array.isArray(CASES.items)) CASES.items = []; changed = true; }
  } else if (CASES.updated || (CASES.items || []).length) pushC = true;
  if (changed) {
    try { localStorage.setItem(KEY_STATE, JSON.stringify(S)); localStorage.setItem(KEY_CASES, JSON.stringify(CASES)); } catch (e) {}
    syncQuizCards(); syncCaseCards(); backfillLightReview();
  }
  if (pushS) await flush();
  if (pushC) { if (!CASES.updated) CASES.updated = Date.now(); await cbFlush(); }
  SYNC.lastSync = Date.now();
  if (changed || pushS || pushC) render();
  return changed;
}
async function syncResolve(choice) {
  const c = SYNC.conflict; if (!c || !SYNC.user) return;
  SYNC.busy = true; render();
  if (choice === "account") { S.updated = 0; CASES.updated = 0; }          // let the account copy win
  else { S.updated = Date.now(); CASES.updated = Date.now(); }             // let this browser's copy win
  SYNC.conflict = null; syncLink(SYNC.user.id);
  try { await syncMerge(c.remote); SYNC.msg = choice === "account" ? "Done. This browser now has your account's progress." : "Done. Your account now has this browser's progress."; }
  catch (e) { SYNC.err = syncErrText(e); }
  SYNC.busy = false; render();
}
// Pick up changes made on another device when you come back to this tab or reconnect.
async function syncPull() {
  // Skip while a local change is still on its way up, so a pull never undoes it.
  if (!SYNC.user || !store.ref || SYNC.pulling || store.saving || store.pending || CB.saving || CB.pending || Date.now() - Math.max(S.updated || 0, CASES.updated || 0) < 2500) return;
  SYNC.pulling = true;
  try { const remote = await syncFetch(); if (await syncMerge(remote)) toast("Updated from your other device"); setStatus("account"); }
  catch (e) { setStatus("local"); }
  SYNC.pulling = false;
}
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") syncPull(); });
window.addEventListener("online", () => { if (SYNC.user) { flush(); cbFlush(); syncPull(); } });

function syncErrText(e) {
  const m = (e && (e.message || e.msg || e.error_description)) || String(e || "");
  if (/invalid login credentials/i.test(m)) return "Email or password is wrong. If you haven't set a password yet, or forgot it, use \"Email me a sign-in link\" below, then set a password once you're signed in.";
  if (/email not confirmed/i.test(m)) return "This email address hasn't been confirmed yet. Use \"Email me a sign-in link\" below to confirm it and sign in.";
  if (/password.*(at least|short|weak|characters)|weak.?password/i.test(m)) return "Supabase didn't accept that password: " + m;
  if (/same.*password|different from the old/i.test(m)) return "That's already your password. Choose a different one, or leave it as is.";
  if (/reauthenticat/i.test(m)) return "For safety, Supabase needs a fresh sign-in before changing the password. Sign out, sign in again with an emailed link, then set the password.";
  if (/rate limit|too many|security purposes/i.test(m)) return "Supabase limits how many sign-in emails it sends (a few an hour on the free plan). Use the newest link you already have, or try again later.";
  if (/expired|invalid.*(otp|token)|token.*(invalid|expired)/i.test(m)) return "That sign-in link has expired or was already used. Send yourself a new one below.";
  if (/signups? not allowed|not allowed for otp/i.test(m)) return "New sign-ups are turned off for this app. Use the email address that already has an account.";
  if (/relation .*trainer_progress|does not exist|schema cache/i.test(m)) return "The sync table isn't set up yet. Run supabase/setup.sql in the Supabase SQL Editor (see SUPABASE-SETUP.md).";
  if (/failed to fetch|network|load failed/i.test(m)) return "Couldn't reach Supabase. Check your connection; your progress is still saved in this browser.";
  return "Something went wrong: " + m;
}

async function syncSendLink(email) {
  email = (email || "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { SYNC.err = "Enter a valid email address."; render(); return; }
  if (!/^https?:$/.test(location.protocol)) { SYNC.err = "Sign-in links only work when the app is opened from its web address (https://…), not from a file on your computer."; render(); return; }
  SYNC.busy = true; SYNC.err = ""; SYNC.msg = ""; SYNC.email = email; render();
  const { error } = await SYNC.client.auth.signInWithOtp({ email, options: { shouldCreateUser: true, emailRedirectTo: location.origin + location.pathname } });
  SYNC.busy = false;
  if (error) SYNC.err = syncErrText(error); else SYNC.step = "sent";
  render();
}
async function syncPasswordSignIn(email, password) {
  email = (email || "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { SYNC.err = "Enter a valid email address."; render(); return; }
  if (!password) { SYNC.err = "Enter your password, or use \"Email me a sign-in link\" if you don't have one yet."; render(); return; }
  SYNC.busy = true; SYNC.err = ""; SYNC.msg = ""; SYNC.email = email; render();
  const { data, error } = await SYNC.client.auth.signInWithPassword({ email, password });
  SYNC.busy = false;
  if (error) { SYNC.err = syncErrText(error); render(); return; }
  if (data && data.user) await syncAttach(data.user);
  if (SYNC.user && !SYNC.conflict) toast("Signed in. Sync is on.");
  render();
}
async function syncSetPassword(pw, pw2) {
  if ((pw || "").length < 8) { SYNC.pwErr = "Use at least 8 characters."; render(); return; }
  if (pw !== pw2) { SYNC.pwErr = "The two passwords don't match."; render(); return; }
  SYNC.busy = true; SYNC.pwErr = ""; SYNC.pwMsg = ""; render();
  const { data, error } = await SYNC.client.auth.updateUser({ password: pw, data: { has_password: true } });
  SYNC.busy = false;
  if (error) SYNC.pwErr = syncErrText(error);
  else { if (data && data.user) SYNC.user = data.user; SYNC.pwOpen = false; SYNC.pwMsg = "Password saved. On other devices, sign in with " + (SYNC.user.email || "your email") + " and this password."; }
  render();
}
async function syncSignOut(clear) {
  SYNC.busy = true; render();
  try { await flush(); await cbFlush(); } catch (e) {}
  try { await SYNC.client.auth.signOut(); } catch (e) {}
  try { localStorage.removeItem(SYNC_USER_KEY); } catch (e) {}
  syncDetach();
  if (clear) {
    S = defaultState(); CASES = { items: [] };
    try { localStorage.removeItem(KEY_STATE); localStorage.removeItem(KEY_CASES); } catch (e) {}
    resetSessionUI(); syncQuizCards(); syncCaseCards();
  }
  SYNC.busy = false; SYNC.step = "email"; SYNC.msg = clear ? "Signed out and removed your progress from this browser." : "Signed out. This browser keeps its own copy of your progress.";
  render();
}

// ---------- UI ----------
function syncBanner() {
  if (!SYNC.conflict || route() === "data") return "";
  return `<div class="sync-banner" role="status"><span>Signed in. Choose which progress to keep before syncing.</span><a class="btn sm primary" href="#data">Choose</a></div>`;
}
function syncPasswordBlock(dis) {
  const has = !!(SYNC.user && SYNC.user.user_metadata && SYNC.user.user_metadata.has_password);
  const msgs = (SYNC.pwErr ? `<p class="sync-err" role="alert">${esc(SYNC.pwErr)}</p>` : "") + (SYNC.pwMsg ? `<p class="muted" role="status">${esc(SYNC.pwMsg)}</p>` : "");
  const form = `<form class="sync-pw" data-form="syncsetpw"><input type="email" autocomplete="username" value="${esc(SYNC.user.email || "")}" hidden readonly>
    <input type="password" id="sync-newpw" autocomplete="new-password" placeholder="New password (8+ characters)" aria-label="New password">
    <input type="password" id="sync-newpw2" autocomplete="new-password" placeholder="Type it again" aria-label="Confirm new password">
    <div class="row"><button class="btn primary" ${dis}>${SYNC.busy ? "Saving…" : "Save password"}</button>${has ? `<button type="button" class="btn ghost" data-act="syncpwcancel">Cancel</button>` : ""}</div></form>`;
  if (has && !SYNC.pwOpen) return `<div class="sync-pwbox"><p><b>Password:</b> set. On other devices, sign in with your email and password. <a href="#" data-act="syncpwopen">Change password</a></p>${msgs}</div>`;
  return `<div class="sync-pwbox"><p><b>${has ? "Change your password" : "Set a password"}</b>${has ? "" : `: then you can sign in on other devices with your email and password, with no email to wait for.`}</p>${form}${msgs}</div>`;
}
function syncPanel() {
  if (window.claude && window.claude.use) return "";       // claude.ai version: account sync is automatic
  const head = `<div class="panel" id="sync"><h2>Sign in and sync</h2>`;
  if (!SYNC.on) return head + `<p class="muted">This copy saves progress in this browser only. To sign in and use your progress on other devices, add your Supabase settings to <code>js/config.js</code>; <code>SUPABASE-SETUP.md</code> walks through it.</p></div>`;
  const note = (SYNC.err ? `<p class="sync-err" role="alert">${esc(SYNC.err)}</p>` : "") + (SYNC.msg ? `<p class="muted" role="status">${esc(SYNC.msg)}</p>` : "");
  const dis = SYNC.busy ? "disabled" : "";
  if (SYNC.conflict) {
    const r = SYNC.conflict.remote, ra = (r.state && r.state.answers || []).length, rc = (r.casebook && r.casebook.items || []).length;
    return head + `<p>You're signed in as <b>${esc(SYNC.user.email || "")}</b>. Your account and this browser both have progress, so choose which to keep. The other copy is replaced.</p>
    <div class="sync-choice"><div><b>Your account</b><span class="muted">${ra} quiz answer${ra === 1 ? "" : "s"}, ${rc} casebook entr${rc === 1 ? "y" : "ies"}; last change ${esc(fmtWhen(r.state_updated))}</span><button class="btn primary" data-act="syncpick" data-v="account" ${dis}>Use my account's progress</button></div>
    <div><b>This browser</b><span class="muted">${S.answers.length} quiz answer${S.answers.length === 1 ? "" : "s"}, ${CASES.items.length} casebook entr${CASES.items.length === 1 ? "y" : "ies"}; last change ${esc(fmtWhen(S.updated))}</span><button class="btn" data-act="syncpick" data-v="local" ${dis}>Use this browser's progress</button></div></div>
    <p class="muted">Not sure? Export my data first (below) to keep a copy of this browser's progress. Or <a href="#" data-act="syncout">sign out</a> without changing anything.</p>${note}</div>`;
  }
  if (SYNC.user) {
    return head + `<p><span class="dot ok"></span> Signed in as <b>${esc(SYNC.user.email || "")}</b>. Your progress and casebook sync to your account, so sign in with the same account on any device to pick up where you left off.</p>
    <p class="muted">Last synced ${SYNC.lastSync ? esc(fmtWhen(SYNC.lastSync)) : "just now"}. Changes save automatically; coming back to this tab checks for changes made elsewhere.</p>
    <div class="row"><button class="btn" data-act="syncnow" ${dis}>Sync now</button><button class="btn ghost" data-act="syncout" ${dis}>Sign out</button><button class="btn ghost" data-act="syncoutclear" ${dis}>Sign out and clear this browser</button></div>${note}${syncPasswordBlock(dis)}</div>`;
  }
  if (SYNC.step === "sent") {
    return head + `<p><b>Check your email.</b> We sent a sign-in link to <b>${esc(SYNC.email)}</b>. Click <b>Sign in</b> in that email and this app opens, signed in. The link works once and expires after about an hour.</p>
    <p class="muted">Open the link on the device you want to sign in on. It can take a minute to arrive; check spam if you don't see it.</p>
    <div class="row"><button class="btn ghost sm" data-act="syncresend" ${dis}>Send a new link</button><button class="btn ghost sm" data-act="syncback" ${dis}>Use a different email</button></div>${note}</div>`;
  }
  return head + `<p class="muted">The app works without signing in, saving your progress in this browser. Sign in to also save it to your account and use it on any device.</p>
  <form class="sync-pw" data-form="syncpw"><input type="email" id="sync-email" autocomplete="username" placeholder="Email" aria-label="Email address" value="${esc(SYNC.email)}">
  <input type="password" id="sync-pw" autocomplete="current-password" placeholder="Password" aria-label="Password">
  <div class="row"><button class="btn primary" ${dis}>${SYNC.busy ? "Signing in…" : "Sign in"}</button></div></form>
  <p class="muted sync-alt">No password yet, or forgot it? <button type="button" class="btn ghost sm" data-act="synclink" ${dis}>Email me a sign-in link</button> Then set a password once you're signed in.</p>${note}</div>`;
}
document.addEventListener("input", e => {
  if (e.target.id === "sync-email") SYNC.email = e.target.value;
});
document.addEventListener("submit", e => {
  const f = e.target.closest && e.target.closest("[data-form]"); if (!f) return;
  e.preventDefault();
  const v = id => (document.getElementById(id) || {}).value || "";
  if (f.dataset.form === "syncpw") syncPasswordSignIn(v("sync-email"), v("sync-pw"));
  else if (f.dataset.form === "syncsetpw") syncSetPassword(v("sync-newpw"), v("sync-newpw2"));
});
document.addEventListener("click", e => {
  const el = e.target.closest && e.target.closest("[data-act]"); if (!el) return;
  const a = el.dataset.act;
  if (!/^sync/.test(a)) return;
  e.preventDefault();
  if (a === "syncpick") syncResolve(el.dataset.v);
  else if (a === "syncout") syncSignOut(false);
  else if (a === "syncoutclear") { if (el.dataset.armed) syncSignOut(true); else { el.dataset.armed = "1"; el.textContent = "Yes, sign out and clear"; el.classList.add("primary"); } }
  else if (a === "syncnow") { SYNC.busy = true; render(); Promise.all([flush(), cbFlush()]).then(syncPull).finally(() => { SYNC.busy = false; SYNC.msg = "Synced."; render(); }); }
  else if (a === "syncresend") syncSendLink(SYNC.email);
  else if (a === "synclink") syncSendLink((document.getElementById("sync-email") || {}).value || SYNC.email);
  else if (a === "syncpwopen") { SYNC.pwOpen = true; SYNC.pwMsg = ""; SYNC.pwErr = ""; render(); const f = document.getElementById("sync-newpw"); if (f) f.focus(); }
  else if (a === "syncpwcancel") { SYNC.pwOpen = false; SYNC.pwErr = ""; render(); }
  else if (a === "syncback") { SYNC.step = "email"; SYNC.err = ""; SYNC.msg = ""; render(); }
});
