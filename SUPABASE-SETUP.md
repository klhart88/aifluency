# Sign-in and cross-device sync with Supabase

This connects your self-hosted AI Fluency Trainer at **https://aifluency.smartiqrealty.com** to your Supabase project **aifluency**.

**How it behaves:**
- **Before you sign in:** the app works as soon as the page opens. Your progress is saved in that browser only.
- **Signing in:** turns on syncing to your account. The first time, Supabase emails you a **Sign in** link. Once you're signed in, you set a password.
- **After that:** on any other device, sign in with your **email and password**, with no email to wait for, and your progress follows you.
- **Forgot your password?** Use **Email me a sign-in link**, then set a new password.

No email setup is needed: Supabase's standard sign-in email is used as is.

Do the steps in order. After each one, run its **Check** before moving on.

---

## Step 1: Create the progress table

1. In Supabase, open **SQL Editor** (the `>_` icon in the left bar) → **New query**.
2. Paste the whole contents of `supabase/setup.sql` and click **Run**.
3. You should see "Success. No rows returned." Running it again later is safe.

**Check:** in a new query, run:

```sql
select
  (select relrowsecurity from pg_class where oid = 'public.trainer_progress'::regclass) as privacy_on,
  (select count(*) from pg_policies where tablename = 'trainer_progress') as rules,
  (select count(*) from pg_trigger where tgrelid = 'public.trainer_progress'::regclass and not tgisinternal) as newest_wins;
```

✅ One row: **privacy_on = true, rules = 4, newest_wins = 1**.

---

## Step 2: Tell Supabase where the app lives

The sign-in link sends you back to this address, so Supabase must know it.

1. Open **Authentication** → **URL Configuration** (under Configuration).
2. **Site URL:** `https://aifluency.smartiqrealty.com` → **Save changes**.
3. **Redirect URLs** → **Add URL** → `https://aifluency.smartiqrealty.com/**` → **Save URLs**.

**Check:** the page shows that Site URL, and the Redirect URLs list contains `https://aifluency.smartiqrealty.com/**`.

---

## Step 3: Confirm email sign-in is on

1. Open **Authentication** → **Sign In / Providers**.
2. Under **Auth Providers**, **Email** should say **Enabled**. If it doesn't, open it, turn it on and save.
3. On the same page, **Allow new users to sign up** must be **on** for now, so your first sign-in can create your account. You'll turn it off in Step 7.

Leave the email templates as they are; no changes are needed.

**Check:** Email shows **Enabled**, and **Allow new users to sign up** is on.

---

## Step 4: Connect the app to your project

1. Open **Project Settings** (gear icon, bottom left) → **API Keys**.
2. Copy the **Publishable key**. It starts with `sb_publishable_`. Older projects call it the **anon public** key, starting with `eyJ`.
3. Open `js/config.js` in the app folder. The Project URL is already filled in for you. Paste the key between the quotes after `anonKey:`:

   ```js
   const SUPABASE_CONFIG = {
     url: "https://kztregnxmugebqhxrwlo.supabase.co",
     anonKey: "sb_publishable_..."
   };
   ```

4. Save, then upload the app folder to aifluency.smartiqrealty.com the way you usually do.

This key is meant to be public and is safe in the app's code: the privacy rules from Step 1 protect your data. **Never** use the **Secret** key or the **service_role** key here.

**Check:** open https://aifluency.smartiqrealty.com and refresh it (Shift + Reload).
- ✅ The sidebar footer says **Saved in this browser · Sign in to sync**, and the version reads **5 Dec 2026 (d)**.
- ✅ **Your data** shows a **Sign in and sync** box with an email field.
- ❌ If the footer says only "Progress saved in this browser", the app can't see your settings. Check that `js/config.js` uploaded and that the key is inside the quotes.

---

## Step 5: Sign in on your main computer

Do this in the browser that has your current progress, so it's copied into your account.

1. On **Your data**, enter your email and click **Email me a sign-in link**. It sits under the password box, next to "No password yet, or forgot it?".
2. Open the email from Supabase. The first one may be titled "Confirm your signup"; later ones "Your sign-in link". Click **Sign in**.
3. The app opens on **Your data**, signed in.
4. Under **Set a password**, type a password of 8+ characters twice and click **Save password**. Let your browser or password manager save it if it offers.

**Check:**
- ✅ The box says **Signed in as** your email and **Password: set**, and the footer says **Progress saved to your account**.
- ✅ In Supabase, **Authentication** → **Users** lists your email.
- ✅ In **Table Editor** → **trainer_progress**, there's one row. It appears after your first saved change if this browser had no progress yet.

---

## Step 6: Sign in on a second device

1. On your phone or another computer, open https://aifluency.smartiqrealty.com → **Your data**.
2. Enter your email and password and click **Sign in**.

**Check:**
- ✅ Your progress appears there.
- ✅ Answer one quiz question on the second device, then switch back to the first device's tab. Within a few seconds it shows "Updated from your other device".

If both devices already had different progress, the app asks which to keep. Choose **Use my account's progress** unless you know this device has newer work.

---

## Step 7: Lock it down

1. Open **Authentication** → **Sign In / Providers** and turn off **Allow new users to sign up**. Save.

Your own account keeps working, and nobody else can create accounts on your project. Even with sign-ups on, nobody else could see your data.

**Check:** sign out from **Your data**, then sign back in with your email. It still works.

---

## Good to know

- **Email limits:** Supabase's free built-in email sends only a few sign-in emails an hour, which is why the password matters. Emailed links work once and expire after about an hour.
- **Free plan pauses:** free projects can pause after about a week with no activity. If sign-in stops working after a break, open the project in Supabase and click **Restore**. Your data is kept.
- **Claude features:** explain-back grading, role-plays and the casebook sensitivity check need Claude, so they only work in the claude.ai version.
- **Signing out:** **Sign out** keeps a copy of your progress in that browser. **Sign out and clear this browser** removes it from that browser; use it on shared computers. Your account copy is never touched by signing out.
- **Updating the app later:** keep your filled-in `js/config.js` when you upload a new version. Your progress lives in your account now, so reinstalling no longer loses it.
