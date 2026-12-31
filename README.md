# RIGHT2KNOW

RIGHT2KNOW is a multi-country public-information request drafting assistant. It helps users prepare RTI / FOI / FOIA / ATI / OIA / PAIA-style request documents, save drafts, review government replies, and prepare appeal drafts. It is **not a government filing service or a law firm**. It does not submit requests on a user's behalf.

## Included in this project

- React + Vite frontend with a searchable country selector (India, United States, United Kingdom, Canada, Australia, New Zealand, South Africa).
- AI-assisted application drafting, suggested information questions, reply analysis, and appeal drafting through a server-side Cloudflare Pages Function.
- Manual drafting fallback when AI is not configured or a free-tier quota is exhausted.
- PDF and DOCX downloads; Supabase sign-in and saved applications.
- Supabase tables and row-level security for user drafts and admin-managed reference data.
- Fee and response-deadline screens that display **verified database records only**. They intentionally show no amount/deadline when no verified record has been entered.
- Admin-managed laws, authorities, fee records, deadlines, and official sources.

## Requirements

- Node.js 20 LTS or newer (Node 22 LTS recommended).
- A free Supabase project.
- A Gemini API key with access to `gemini-2.5-flash` (availability and quotas depend on Google's current account and region policies).
- A free Cloudflare account for deployment. A `*.pages.dev` address can be used without buying a domain.

## Run locally

1. Extract this ZIP and open a terminal in the `RIGHT2KNOW` folder.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from Supabase Project Settings → API.
4. Run `npm run dev` and open the local URL printed by Vite.
5. To test the Cloudflare Pages Function locally, first install Wrangler with `npm install --save-dev wrangler`, run `npm run build`, then run `npm run dev:pages`. Configure a local `.dev.vars` file with `GEMINI_API_KEY` and a local KV binding before expecting AI calls to work. Never commit `.dev.vars`.

## Supabase setup

1. Create a Supabase project.
2. Open SQL Editor and run the complete `supabase/schema.sql` file.
3. Enable Email authentication under Authentication → Providers.
4. Add the Supabase project URL and anon/publishable key to `.env` locally and to Cloudflare Pages environment variables for production.
5. Register your own account in RIGHT2KNOW.
6. To grant the first admin, run this SQL in the Supabase SQL Editor, replacing the email with the account you registered:

   ```sql
   update public.profiles
   set role = 'admin'
   where id = (select id from auth.users where email = 'YOUR_ACCOUNT_EMAIL');
   ```

   Do not expose the Supabase service-role key in frontend variables or source code.

## Cloudflare Pages deployment

1. Push the project to a private or public GitHub repository. Do not commit `.env` or real API keys.
2. In Cloudflare Dashboard, open Workers & Pages → Create → Pages → Connect to Git.
3. Select the repository. Set build command to `npm run build` and build output directory to `dist`.
4. In Pages → Settings → Environment variables, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` for the Production and Preview environments.
5. In Pages → Settings → Variables and Secrets, add `GEMINI_API_KEY` as a **secret**. Add `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` only if you want server-side AI usage logging; the service-role key must remain a secret.
6. Deploy. Cloudflare automatically detects the `functions/` directory and deploys `functions/api/ai.js` at `/api/ai`.
7. Test the deployed site: open the home page, register/sign in, create a draft, save it, and test the reply analyser.

### Optional AI rate limiting (recommended before public launch)

The AI endpoint requires a Cloudflare KV binding named `RATE_LIMIT`; without it, AI requests are rejected so an unmetered public endpoint is not exposed. Create a KV namespace in Cloudflare, uncomment `[[kv_namespaces]]` in `wrangler.toml`, replace the placeholder ID, and redeploy. Confirm the binding is visible to the Pages Function. The configured limit is 20 requests per IP per UTC day. This is a basic abuse control, not a guarantee against all automated traffic.

## Legal-data safety and administration

- Country-level starter links in the interface are general entry points, not a complete authority directory.
- No fee or deadline values are preloaded. Admins must verify each record from an official government source before setting `verification_status` to `verified` and entering `last_verified`.
- Add authority records only after confirming the relevant department's current official contact and filing method.
- AI output is a draft, not legal advice. Users must review it and check the current law and procedure before filing.
- Do not upload sensitive personal data unless necessary. Do not store passwords, identity numbers, or payment information in application text.

## Important limitations

- This version supports seven starter jurisdictions, not every country or every regional/state authority.
- The application does not electronically file requests or send email/postal submissions.
- Reply analysis is based on text pasted by the user; PDF upload/OCR is not implemented.
- Deadline calculations use calendar days and do not automatically account for weekends, holidays, extensions, or jurisdiction-specific rules.
- Free hosting, database, and AI quotas are limited and may change. No paid services are required by this project, but free-tier availability is not guaranteed forever.
