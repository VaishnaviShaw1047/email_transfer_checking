# InboxLedger Setup Checklist

1. Install dependencies with `npm.cmd install`.
2. Copy `env/.env.example` to `.env.local`.
3. Create a Clerk app and add `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY`.
4. Create a Supabase project in the India/Mumbai region where available.
5. Run `supabase/migrations/001_initial_schema.sql` in the Supabase SQL editor.
6. Add Supabase URL, anon key, and service role key to `.env.local`.
7. Create a Google Cloud OAuth client.
8. Add `http://localhost:3000/api/gmail/callback` as an authorized redirect URI.
9. Add your Gmail address as an OAuth test user.
10. Add `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`.
11. Generate a 32-byte `ENCRYPTION_KEY`.
12. Optional: add `OPENAI_API_KEY` for unknown-sender parser fallback.
13. Run `npm.cmd run dev`.
14. Test `/`, `/dashboard`, `/transactions`, `/accounts`, `/export`.
15. For production, add all required envs to Vercel and repeat the Google callback URL with the production domain.
