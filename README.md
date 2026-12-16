# Farewell slambook

Full step-by-step instructions are in **SETUP.md**.

React + Vite (JavaScript), Supabase, Vercel.

## One-time setup (in this order)
1. Create a Supabase project. In Authentication, turn **sign-ups off**, then create your one user and turn on **two-factor (TOTP)** for it. Copy that user's id.
2. Put your user id in `supabase/migrations/001_init.sql` (replace `OWNER_USER_UUID`) and run the file in the SQL editor.
3. Deploy the function: `supabase functions deploy submit-entry`, then `supabase secrets set ALLOWED_ORIGIN=https://your-site-domain`.
4. Copy `.env.example` to `.env` and fill in the project URL and anon key. The service-role key never goes in the frontend.
5. `npm install`, `npm run dev`. Deploy to Vercel and add the same two env vars.

## Security rules this code relies on
- Visitors can only call `submit-entry`; no table lets them read entries.
- Only your user (via `is_owner()`) can read entries and doodles; doodles are in a private bucket.
- The deadline is checked in the database and in the function, not only in the browser.
- The only public data is `wall_names` (display name + position), and only while signing is open.
- Everything typed by visitors is rendered as text, never as HTML.

## Reading the book (phase 4)
- Run `supabase/migrations/002_reader_security.sql` after `001`.
- Open `https://your-site/#read`, sign in with your email and password, and set up two-factor with an authenticator app on first visit. Reading is refused by the database unless you are signed in with two-factor.
- Before the deadline you see only the names of people who have signed. After 31 Dec midnight (IST) the full book opens. Doodles open as short-lived private links.
