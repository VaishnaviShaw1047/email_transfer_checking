# InboxLedger Environment Setup

Use `env/.env.example` as the source of truth. Copy values into `.env.local` for local development and into Vercel project settings for production.

| Variable | Required | Where to get it | Format | Unlocks | Missing behavior |
|---|---|---|---|---|---|
| `NEXT_PUBLIC_APP_URL` | Local + production | Local URL or Vercel domain settings | `http://localhost:3000` or `https://domain.com` | OAuth callbacks, metadata | Google callback links break |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Local + production | Clerk Dashboard > API Keys | `pk_test_...` / `pk_live_...` | Sign-in UI | Auth screens fail |
| `CLERK_SECRET_KEY` | Local + production | Clerk Dashboard > API Keys | `sk_test_...` / `sk_live_...` | Server auth verification | Protected routes fail |
| `CLERK_WEBHOOK_SECRET` | Production | Clerk Dashboard > Webhooks | `whsec_...` | User sync webhook | User profile sync disabled |
| `NEXT_PUBLIC_SUPABASE_URL` | Production | Supabase Project Settings > API | `https://...supabase.co` | Database client | App uses seeded local data only |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Production | Supabase Project Settings > API | JWT string | Browser-safe reads where needed | Client DB calls disabled |
| `SUPABASE_SERVICE_ROLE_KEY` | Production | Supabase Project Settings > API | service role JWT | Server writes, migrations, sync jobs | Gmail persistence disabled |
| `GOOGLE_CLIENT_ID` | Production | Google Cloud Console > APIs & Services > Credentials | `...apps.googleusercontent.com` | Gmail connect | `/api/gmail/connect` errors |
| `GOOGLE_CLIENT_SECRET` | Production | Google Cloud Console > OAuth client | secret string | Gmail OAuth token exchange | Callback errors |
| `OPENAI_API_KEY` | Optional local, production for fallback | OpenAI Platform > API keys | `sk-...` | AI parser fallback | Unknown senders return null |
| `OPENAI_MODEL` | Optional | OpenAI model docs | model id | Parser model choice | Defaults to `gpt-4o-mini` |
| `ENCRYPTION_KEY` | Production | Generate locally with crypto tooling | 32 bytes or 64 hex chars | OAuth token encryption | Token storage throws |
| `RAZORPAY_*` | Optional | Razorpay Dashboard > API keys/webhooks | key/secret strings | Billing activation | Billing remains a stub |
| `GUPSHUP_*` | Optional | Gupshup Dashboard | API key and app name | WhatsApp digest | WhatsApp remains a stub |
| `UPSTASH_*` | Optional | Upstash Console > Redis REST API | URL + token | Rate limiting/queue | Routes run without distributed limits |
| `RESEND_API_KEY` | Optional | Resend Dashboard > API Keys | `re_...` | Transactional email | No transactional email |
| `SENTRY_DSN` | Optional | Sentry project settings | DSN URL | Error monitoring | No Sentry reporting |
| `VERCEL_ANALYTICS_ID` | Optional | Vercel Analytics | project id | Analytics | No analytics |

## Gmail OAuth Verification

`https://www.googleapis.com/auth/gmail.readonly` is a restricted Google scope. During MVP development, add your own email as a Google OAuth test user. For public production launch, configure the OAuth consent screen, privacy policy, app domain, authorized callback URL, and complete Google's verification/security review.
