# Changelog

## 2.1.0 — project repair

- Reworked the AI Pages Function with request validation, bounded inputs, JSON response validation, safer error handling, explicit no-key and quota messages, and optional Cloudflare KV IP throttling.
- Added `.env.example`, `.gitignore`, and a Cloudflare Pages `wrangler.toml` starter configuration.
- Replaced deployment notes with a step-by-step free-tier setup guide and server-secret warnings.
- Rebuilt the Supabase schema to be re-runnable, added indexes and an `updated_at` trigger, strengthened ownership checks for related records, and limited public reference-data reads to verified entries.
- Changed the fee and deadline screens to show verified records only; added a verified authority directory backed by Supabase.
- Added safer external-link attributes and clearer fallback/empty-state messaging.
- Kept unverified fees, deadlines, and department contacts out of the seed data rather than fabricating legal information.
