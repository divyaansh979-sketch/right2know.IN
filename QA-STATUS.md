# QA status for RIGHT2KNOW 2.1.1

## Checks completed in this workspace

- `node --check` passed for the AI library, Pages Function entry point, and standalone Worker entry point.
- `package.json` parsed successfully as JSON.
- Confirmed the Pages Function is located at `functions/api/ai.js`.
- Added a `dev:pages` script and clarified the Wrangler local-testing instructions.
- AI requests now fail closed when the `RATE_LIMIT` KV binding is missing, rather than leaving an unmetered public endpoint available.
- Added `SETUP-GUIDE.md` with local setup, Supabase, Gemini, Cloudflare and pre-launch checks.
- Updated deployment documentation to describe the required KV binding accurately.

## Not completed

- `npm install` timed out in this environment. Consequently, `npm run build` and browser-level tests could not be run here.
- No user-owned Supabase, Gemini, GitHub, or Cloudflare account credentials were available. Live authentication, database policies, AI requests, KV limiting, and deployment remain untested.
- The seven starter jurisdiction links and labels have not been comprehensively re-verified as a legal database. No fee/deadline/authority records are preloaded.

## Required before public launch

1. Run `npm install`, `npm run check:server`, and `npm run build` on a computer with package-registry access.
2. Apply the SQL to a test Supabase project and test user isolation with two accounts.
3. Configure `GEMINI_API_KEY` as a server-side Cloudflare secret and bind the `RATE_LIMIT` KV namespace.
4. Verify all jurisdiction-specific law, authority, fee, deadline, and official portal data from current official sources.
5. Test AI output, PDF/DOCX downloads, saved drafts, reply analysis, appeals, mobile layout, and error handling before inviting users.
