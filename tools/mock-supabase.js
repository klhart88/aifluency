// Stand-in for supabase-js used only in tests. Talks to a Node-side fake server through window.__sb.
// Emulates the implicit sign-in-link flow: the emailed link returns to the app with #access_token=…
window.supabase = { createClient(url, key, opts) {
  const LS = "sb-mock-session"; let listeners = [];
  const session = () => { try { return JSON.parse(localStorage.getItem(LS)); } catch (e) { return null; } };
  const emit = (ev, s) => listeners.forEach(f => setTimeout(() => f(ev, s), 0));
  const init = (async () => {
    const h = new URLSearchParams(location.hash.slice(1));
    if (opts.auth.detectSessionInUrl && h.get("access_token")) {
      const r = await window.__sb("link", { token: h.get("access_token") });
      location.hash = "";                       // the real library clears the hash the same way
      if (r.error) return { message: r.error };
      const s = { user: r.user, access_token: "t" }; localStorage.setItem(LS, JSON.stringify(s)); emit("SIGNED_IN", s);
    }
    return null;
  })();
  return {
    auth: {
      async getSession() { const err = await init; return { data: { session: session() }, error: err }; },
      onAuthStateChange(f) { listeners.push(f); return { data: { subscription: { unsubscribe() {} } } }; },
      async signInWithOtp({ email, options }) { const r = await window.__sb("otp", { email, redirect: options && options.emailRedirectTo }); return { data: {}, error: r.error ? { message: r.error } : null }; },
      async signInWithPassword({ email, password }) {
        const r = await window.__sb("pwlogin", { email, password }); if (r.error) return { data: {}, error: { message: r.error } };
        const s = { user: r.user, access_token: "t" }; localStorage.setItem(LS, JSON.stringify(s)); emit("SIGNED_IN", s); return { data: { user: r.user, session: s }, error: null };
      },
      async updateUser({ password, data }) {
        const se = session(); if (!se) return { data: {}, error: { message: "Auth session missing!" } };
        const r = await window.__sb("setpw", { uid: se.user.id, password, data }); if (r.error) return { data: {}, error: { message: r.error } };
        se.user = r.user; localStorage.setItem(LS, JSON.stringify(se)); return { data: { user: r.user }, error: null };
      },
      async signOut() { localStorage.removeItem(LS); emit("SIGNED_OUT", null); return { error: null }; }
    },
    from(table) { const uid = () => (session() || {}).user && session().user.id; return {
      upsert: async (row) => { const r = await window.__sb("upsert", { uid: uid(), row, table }); return { error: r.error ? { message: r.error } : null }; },
      select: () => ({ maybeSingle: async () => { const r = await window.__sb("select", { uid: uid(), table }); return { data: r.data, error: r.error ? { message: r.error } : null }; } })
    }; }
  };
} };
