// Supabase settings for a self-hosted copy of the app (sign-in and cross-device sync).
// Fill in both values from Supabase: Project Settings → API (or the "Connect" button).
//   url:     the Project URL, e.g. "https://abcdefghijklmnop.supabase.co"
//   anonKey: the "anon" / "publishable" key (starts with "eyJ" or "sb_publishable_").
// Both are meant to be public; your data is protected by the row-level security in supabase/setup.sql.
// NEVER put the "service_role" or "secret" key here.
// Leave both empty to keep this copy browser-only. The claude.ai version ignores this file.
const SUPABASE_CONFIG = {
  url: "https://kztregnxmugebqhxrwlo.supabase.co",
  anonKey: "sb_publishable_IYkSZL4Mpm_dzGBZCIjTng_70FSyZpp"
};
