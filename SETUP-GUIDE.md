# RIGHT2KNOW — beginner setup guide

This guide separates tasks that can be done on your computer from tasks that require your own service accounts. Do not send API keys, passwords, Supabase service-role keys, or recovery codes to anyone.

## 1. Install the local tools

1. Install Node.js 20 LTS or newer from the official Node.js website.
2. Install Git from the official Git website.
3. Extract the ZIP and open a terminal inside the `RIGHT2KNOW` folder.
4. Run:

   ```bash
   npm install
   npm run check:server
   npm run build
   ```

5. If `npm install` fails, check the internet connection and Node version (`node -v`, `npm -v`), then retry. Do not continue to deployment until `npm run build` succeeds.

## 2. Create and configure Supabase

1. Create a free Supabase project.
2. Open SQL Editor and run all of `supabase/schema.sql`.
3. In Authentication settings, enable Email/password sign-in.
4. Copy the Project URL and anon/publishable key from Project Settings → API.
5. Copy `.env.example` to `.env` and fill in only `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
6. Run `npm run dev`, register your own account, then use the SQL in README to make that account the first admin.
7. Test with two accounts: account A must not be able to read account B's saved applications.

The Supabase service-role key is a secret. Never put it in `.env` under a `VITE_` name, source code, screenshots, or GitHub.

## 3. Configure Gemini AI safely

1. Create a Gemini API key in Google's official developer console.
2. Keep the key server-side only. Do not add it to `.env` as a `VITE_` variable.
3. Configure it as the Cloudflare Pages secret `GEMINI_API_KEY`.
4. AI uses a free-tier model only if that model and quota are available to your Google account. Quotas can change.

## 4. Configure Cloudflare rate limiting and deployment

1. Create a Cloudflare account and a KV namespace.
2. Copy the namespace ID into `wrangler.toml` by uncommenting the `[[kv_namespaces]]` block and replacing `YOUR_KV_NAMESPACE_ID`.
3. Push the project to GitHub. Make sure `.env` and `.dev.vars` are not committed.
4. In Cloudflare Pages, connect the GitHub repository. Set build command to `npm run build` and output directory to `dist`.
5. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as Pages environment variables.
6. Add `GEMINI_API_KEY` as a server-side secret. Add `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` only if server-side usage logging is required.
7. Add the KV binding named `RATE_LIMIT` to the Pages project, or ensure the binding is picked up from the committed Wrangler configuration.
8. Deploy and check the Pages Function logs.

AI requests intentionally return a configuration error if `RATE_LIMIT` is not bound. This avoids exposing an unmetered public AI endpoint.

## 5. Verify before inviting users

- Register, sign in, sign out, and sign in again.
- Generate an AI draft and test the manual fallback.
- Download a PDF and a DOCX and open both files.
- Save an application and verify it appears only for its owner.
- Test reply analysis and appeal drafting.
- Add a test authority, fee, deadline, and official source as admin. Mark a record verified only after checking the cited official government source and recording the verification date.
- Check mobile layout, browser console, and Cloudflare function logs.

## Important boundaries

RIGHT2KNOW currently has seven starter jurisdictions, not comprehensive global coverage. It does not submit requests to government offices. No fee or deadline should be shown as authoritative until an administrator has checked the official source. AI output must be reviewed by the user and is not legal advice.
