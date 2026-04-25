# InboxLedger — Development Specification
> Full-stack technical blueprint for one-shot AI build

---

## 1. Tech Stack

### Frontend
- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS + shadcn/ui
- **State:** Zustand
- **Charts:** Recharts
- **Forms:** React Hook Form + Zod
- **Animations:** Framer Motion

### Backend
- **Runtime:** Next.js API Routes (Edge where possible)
- **Auth:** Clerk (Google OAuth + email OTP)
- **Database:** Supabase (PostgreSQL)
- **Cache/Queue:** Upstash Redis (BullMQ-style queues via Upstash QStash)
- **Email Parsing Engine:** Custom Node.js service on Vercel Functions
- **AI/NLP:** OpenAI GPT-4o mini (primary), with fallback regex parser
- **Vector Search:** Pinecone (for merchant name fuzzy matching)

### Integrations
- **Gmail API** — Google OAuth 2.0, read-only scope (`gmail.readonly`)
- **Microsoft Graph API** — Outlook/Office 365 (Phase 2)
- **WhatsApp:** Gupshup API (weekly digest delivery)
- **Payments:** Razorpay (subscriptions)
- **Export:** xlsx, CSV, Tally XML generator

### Infrastructure
- **Hosting:** Vercel (frontend + API routes)
- **Database:** Supabase (AWS ap-south-1 Mumbai)
- **Storage:** Supabase Storage (for cached parsed data)
- **Monitoring:** Sentry + Vercel Analytics
- **Email (transactional):** Resend

---

## 2. Database Schema (Supabase PostgreSQL)

```sql
-- Users (managed by Clerk, extended here)
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clerk_user_id TEXT UNIQUE NOT NULL,
  email TEXT NOT NULL,
  full_name TEXT,
  plan TEXT DEFAULT 'free' CHECK (plan IN ('free', 'pro', 'business', 'ca_whitelabel')),
  razorpay_customer_id TEXT,
  razorpay_subscription_id TEXT,
  whatsapp_number TEXT,
  whatsapp_enabled BOOLEAN DEFAULT FALSE,
  transactions_this_month INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Connected email accounts
CREATE TABLE email_accounts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  provider TEXT NOT NULL CHECK (provider IN ('gmail', 'outlook')),
  email_address TEXT NOT NULL,
  access_token TEXT NOT NULL, -- encrypted
  refresh_token TEXT NOT NULL, -- encrypted
  token_expiry TIMESTAMPTZ,
  last_synced_at TIMESTAMPTZ,
  sync_enabled BOOLEAN DEFAULT TRUE,
  history_id TEXT, -- Gmail history ID for incremental sync
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, email_address)
);

-- Raw transactions extracted from emails
CREATE TABLE transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  email_account_id UUID REFERENCES email_accounts(id),
  gmail_message_id TEXT, -- dedup
  amount DECIMAL(12,2) NOT NULL,
  currency TEXT DEFAULT 'INR',
  transaction_type TEXT CHECK (transaction_type IN ('debit', 'credit', 'refund', 'unknown')),
  merchant_name TEXT,
  merchant_normalized TEXT, -- cleaned merchant name
  category TEXT, -- see categories enum
  subcategory TEXT,
  description TEXT,
  transaction_date TIMESTAMPTZ NOT NULL,
  source TEXT, -- 'hdfc_bank', 'phonepe', 'amazon_india', etc.
  payment_method TEXT, -- 'upi', 'credit_card', 'debit_card', 'netbanking', 'wallet'
  reference_number TEXT,
  is_gst_applicable BOOLEAN DEFAULT FALSE,
  gst_amount DECIMAL(10,2),
  raw_email_snippet TEXT, -- first 500 chars for debugging
  parser_confidence DECIMAL(3,2), -- 0.00 to 1.00
  is_verified BOOLEAN DEFAULT FALSE, -- user manually confirmed
  is_deleted BOOLEAN DEFAULT FALSE,
  notes TEXT,
  tags TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Categories master
CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id), -- NULL = system default
  name TEXT NOT NULL,
  slug TEXT NOT NULL,
  parent_slug TEXT,
  icon TEXT,
  color TEXT,
  is_system BOOLEAN DEFAULT TRUE
);

-- Email parsing templates (our proprietary parser)
CREATE TABLE email_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_name TEXT NOT NULL, -- 'hdfc_bank_debit_alert'
  sender_email TEXT, -- 'alerts@hdfcbank.net'
  sender_domain TEXT, -- 'hdfcbank.net'
  subject_pattern TEXT, -- regex
  amount_regex TEXT,
  merchant_regex TEXT,
  date_regex TEXT,
  reference_regex TEXT,
  transaction_type TEXT,
  payment_method TEXT,
  confidence_score DECIMAL(3,2) DEFAULT 0.95,
  is_active BOOLEAN DEFAULT TRUE,
  match_count INTEGER DEFAULT 0, -- telemetry
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Merchant normalization lookup
CREATE TABLE merchants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  raw_name TEXT NOT NULL,
  normalized_name TEXT NOT NULL,
  category_slug TEXT,
  subcategory_slug TEXT,
  logo_url TEXT,
  is_indian BOOLEAN DEFAULT TRUE,
  UNIQUE(raw_name)
);

-- Sync jobs
CREATE TABLE sync_jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  email_account_id UUID REFERENCES email_accounts(id),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'running', 'completed', 'failed')),
  emails_scanned INTEGER DEFAULT 0,
  transactions_found INTEGER DEFAULT 0,
  error_message TEXT,
  started_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- CA White-label client relationships
CREATE TABLE ca_clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ca_user_id UUID REFERENCES users(id),
  client_user_id UUID REFERENCES users(id),
  client_name TEXT,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_transactions_user_id ON transactions(user_id);
CREATE INDEX idx_transactions_date ON transactions(transaction_date DESC);
CREATE INDEX idx_transactions_category ON transactions(category);
CREATE INDEX idx_transactions_source ON transactions(source);
CREATE INDEX idx_email_accounts_user ON email_accounts(user_id);
```

---

## 3. Project Structure

```
inboxledger/
├── app/
│   ├── (auth)/
│   │   ├── sign-in/page.tsx
│   │   └── sign-up/page.tsx
│   ├── (dashboard)/
│   │   ├── layout.tsx               # Sidebar + header
│   │   ├── dashboard/page.tsx       # Overview + charts
│   │   ├── transactions/
│   │   │   ├── page.tsx             # Transaction table
│   │   │   └── [id]/page.tsx        # Transaction detail
│   │   ├── accounts/page.tsx        # Connected email accounts
│   │   ├── categories/page.tsx      # Category management
│   │   ├── reports/page.tsx         # Monthly/annual reports
│   │   ├── export/page.tsx          # Export CSV/Tally/Sheets
│   │   └── settings/
│   │       ├── page.tsx
│   │       ├── billing/page.tsx
│   │       └── whatsapp/page.tsx
│   ├── (landing)/
│   │   ├── page.tsx                 # Landing page
│   │   ├── pricing/page.tsx
│   │   └── demo/page.tsx            # Public demo (no login)
│   ├── (ca)/                        # CA white-label portal
│   │   ├── layout.tsx
│   │   ├── clients/page.tsx
│   │   └── clients/[id]/page.tsx
│   └── api/
│       ├── auth/
│       │   └── webhook/route.ts     # Clerk webhook
│       ├── gmail/
│       │   ├── connect/route.ts     # OAuth initiation
│       │   ├── callback/route.ts    # OAuth callback
│       │   └── sync/route.ts        # Trigger sync
│       ├── transactions/
│       │   ├── route.ts             # GET list, POST create
│       │   └── [id]/route.ts        # GET, PATCH, DELETE
│       ├── parse/
│       │   └── route.ts             # Email parsing endpoint
│       ├── export/
│       │   ├── csv/route.ts
│       │   ├── excel/route.ts
│       │   └── tally/route.ts
│       ├── webhooks/
│       │   └── razorpay/route.ts
│       └── whatsapp/
│           └── send-digest/route.ts
├── lib/
│   ├── supabase/
│   │   ├── client.ts
│   │   ├── server.ts
│   │   └── types.ts                 # Generated types
│   ├── gmail/
│   │   ├── client.ts               # Gmail API wrapper
│   │   ├── sync.ts                 # Incremental sync logic
│   │   └── search-query.ts         # Gmail search queries for financial emails
│   ├── parser/
│   │   ├── index.ts                # Parser orchestrator
│   │   ├── template-engine.ts      # Regex template-based parser
│   │   ├── ai-parser.ts            # GPT-4o mini fallback parser
│   │   ├── templates/
│   │   │   ├── hdfc-bank.ts
│   │   │   ├── icici-bank.ts
│   │   │   ├── sbi-bank.ts
│   │   │   ├── phonepe.ts
│   │   │   ├── gpay.ts
│   │   │   ├── paytm.ts
│   │   │   ├── amazon-india.ts
│   │   │   ├── flipkart.ts
│   │   │   ├── swiggy.ts
│   │   │   ├── zomato.ts
│   │   │   ├── airtel.ts
│   │   │   └── ...30+ more templates
│   │   └── merchant-normalizer.ts
│   ├── razorpay/
│   │   └── client.ts
│   ├── gupshup/
│   │   └── whatsapp.ts
│   └── utils/
│       ├── currency.ts
│       ├── date.ts
│       └── encryption.ts           # AES-256 for token storage
├── components/
│   ├── ui/                          # shadcn/ui components
│   ├── dashboard/
│   │   ├── spending-chart.tsx
│   │   ├── category-breakdown.tsx
│   │   ├── monthly-trend.tsx
│   │   └── quick-stats.tsx
│   ├── transactions/
│   │   ├── transaction-table.tsx
│   │   ├── transaction-filters.tsx
│   │   └── transaction-card.tsx
│   └── landing/
│       ├── hero.tsx
│       ├── how-it-works.tsx
│       └── india-sources.tsx
├── hooks/
│   ├── use-transactions.ts
│   ├── use-sync-status.ts
│   └── use-dashboard-stats.ts
├── stores/
│   └── use-filter-store.ts
└── types/
    └── index.ts
```

---

## 4. Core Features — Implementation Detail

### 4.1 Gmail OAuth Connect
```typescript
// lib/gmail/client.ts
import { google } from 'googleapis'

const SCOPES = [
  'https://www.googleapis.com/auth/gmail.readonly',
  'https://www.googleapis.com/auth/userinfo.email'
]

export function getOAuthClient() {
  return new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    `${process.env.NEXT_PUBLIC_APP_URL}/api/gmail/callback`
  )
}

// Gmail search query to find financial emails (efficient — no full inbox scan)
export const FINANCIAL_EMAIL_QUERY = `
  (from:alerts@hdfcbank.net OR from:noreply@phonepe.com OR 
   from:noreply@gpay.com OR from:donotreply@paytm.com OR
   from:order-update@amazon.in OR from:noreply@swiggy.in OR
   from:no-reply@zomato.com OR from:creditcardstatement@icicibank.com OR
   subject:"transaction alert" OR subject:"payment successful" OR
   subject:"money sent" OR subject:"order confirmed" OR
   subject:"debit alert" OR subject:"credit alert" OR
   subject:"UPI transaction")
`
```

### 4.2 Email Parsing Engine
```typescript
// lib/parser/index.ts

interface ParsedTransaction {
  amount: number
  currency: string
  transaction_type: 'debit' | 'credit' | 'refund' | 'unknown'
  merchant_name: string
  category: string
  transaction_date: Date
  source: string
  payment_method: string
  reference_number?: string
  parser_confidence: number
}

export async function parseEmail(
  emailBody: string,
  senderEmail: string,
  subject: string
): Promise<ParsedTransaction | null> {
  // Step 1: Try template-based parser (fast, cheap, accurate for known senders)
  const template = findMatchingTemplate(senderEmail, subject)
  if (template) {
    const result = applyTemplate(template, emailBody)
    if (result && result.parser_confidence > 0.8) {
      return result
    }
  }

  // Step 2: AI fallback for unknown senders
  return await aiParseEmail(emailBody, senderEmail, subject)
}

// AI fallback using GPT-4o mini
async function aiParseEmail(body: string, sender: string, subject: string) {
  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    response_format: { type: 'json_object' },
    messages: [{
      role: 'system',
      content: `You are a financial email parser for Indian transactions. 
      Extract: amount (number), currency (INR/USD), transaction_type (debit/credit/refund/unknown),
      merchant_name (string), category (Food/Travel/Shopping/Bills/Healthcare/Entertainment/Transfer/Other),
      transaction_date (ISO string), payment_method (upi/credit_card/debit_card/netbanking/wallet/unknown).
      Return JSON only. If not a financial email, return {"is_financial": false}.`
    }, {
      role: 'user',
      content: `From: ${sender}\nSubject: ${subject}\n\n${body.slice(0, 2000)}`
    }],
    max_tokens: 300
  })
  
  const parsed = JSON.parse(response.choices[0].message.content!)
  if (!parsed.is_financial) return null
  return { ...parsed, parser_confidence: 0.75 }
}
```

### 4.3 Incremental Gmail Sync
```typescript
// lib/gmail/sync.ts
// Uses Gmail History API for incremental sync — only fetches NEW emails since last sync
// This keeps API quota usage minimal

export async function incrementalSync(account: EmailAccount) {
  const gmail = getGmailClient(account)
  
  if (!account.history_id) {
    // First sync — fetch last 1 year of financial emails
    return await fullHistorySync(account, gmail)
  }
  
  // Subsequent syncs — only new emails since last sync
  const history = await gmail.users.history.list({
    userId: 'me',
    startHistoryId: account.history_id,
    historyTypes: ['messageAdded'],
    labelId: 'INBOX'
  })
  
  // Process only new financial emails
  for (const item of history.data.history || []) {
    for (const msg of item.messagesAdded || []) {
      await processEmailMessage(msg.message.id!, account, gmail)
    }
  }
  
  // Update history ID for next incremental sync
  await supabase.from('email_accounts').update({
    history_id: history.data.historyId,
    last_synced_at: new Date().toISOString()
  }).eq('id', account.id)
}
```

### 4.4 Tally XML Export
```typescript
// app/api/export/tally/route.ts
// Generates Tally Prime-compatible XML for importing transactions

export function generateTallyXML(transactions: Transaction[]) {
  const entries = transactions.map(t => `
    <VOUCHER>
      <DATE>${format(t.transaction_date, 'yyyyMMdd')}</DATE>
      <VOUCHERTYPENAME>Payment</VOUCHERTYPENAME>
      <NARRATION>${t.merchant_name} - ${t.description}</NARRATION>
      <ALLLEDGERENTRIESLIST>
        <LEDGERNAME>${t.category}</LEDGERNAME>
        <AMOUNT>${t.transaction_type === 'debit' ? t.amount : -t.amount}</AMOUNT>
      </ALLLEDGERENTRIESLIST>
    </VOUCHER>
  `).join('')
  
  return `<?xml version="1.0" encoding="UTF-8"?>
    <ENVELOPE>
      <HEADER><TALLYREQUEST>Import Data</TALLYREQUEST></HEADER>
      <BODY><IMPORTDATA><REQUESTDESC>
        <REPORTNAME>Vouchers</REPORTNAME>
      </REQUESTDESC><REQUESTDATA>${entries}</REQUESTDATA></IMPORTDATA></BODY>
    </ENVELOPE>`
}
```

---

## 5. Transaction Categories (India-Specific)

```typescript
export const CATEGORIES = {
  food_dining: {
    label: 'Food & Dining',
    icon: '🍔',
    color: '#FF6B35',
    subcategories: ['restaurants', 'food_delivery', 'groceries', 'cafes']
  },
  travel_transport: {
    label: 'Travel & Transport',
    icon: '✈️',
    color: '#4ECDC4',
    subcategories: ['flights', 'hotels', 'cab', 'bus_train', 'fuel', 'metro']
  },
  shopping: {
    label: 'Shopping',
    icon: '🛍️',
    color: '#45B7D1',
    subcategories: ['fashion', 'electronics', 'home', 'beauty', 'sports']
  },
  bills_utilities: {
    label: 'Bills & Utilities',
    icon: '🏠',
    color: '#96CEB4',
    subcategories: ['electricity', 'mobile_recharge', 'internet', 'gas', 'water']
  },
  entertainment: {
    label: 'Entertainment',
    icon: '🎬',
    color: '#FFEAA7',
    subcategories: ['ott_subscriptions', 'movies', 'gaming', 'events']
  },
  healthcare: {
    label: 'Healthcare',
    icon: '🏥',
    color: '#DDA0DD',
    subcategories: ['medicines', 'doctor', 'lab_tests', 'insurance']
  },
  financial: {
    label: 'Financial Services',
    icon: '💰',
    color: '#98D8C8',
    subcategories: ['emi', 'insurance_premium', 'investment', 'loan_repayment']
  },
  transfer: {
    label: 'Transfers',
    icon: '↔️',
    color: '#B8B8B8',
    subcategories: ['sent_money', 'received_money', 'wallet_topup']
  },
  education: {
    label: 'Education',
    icon: '📚',
    color: '#82B4FF',
    subcategories: ['courses', 'books', 'fees', 'coaching']
  },
  other: {
    label: 'Other',
    icon: '📦',
    color: '#CCCCCC',
    subcategories: []
  }
}
```

---

## 6. Environment Variables

```env
# App
NEXT_PUBLIC_APP_URL=https://inboxledger.in

# Clerk Auth
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
CLERK_WEBHOOK_SECRET=

# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Google OAuth (Gmail API)
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

# OpenAI (email parsing fallback)
OPENAI_API_KEY=

# Razorpay
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
RAZORPAY_WEBHOOK_SECRET=

# Gupshup (WhatsApp)
GUPSHUP_API_KEY=
GUPSHUP_APP_NAME=

# Upstash Redis (job queue)
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=

# Resend (transactional email)
RESEND_API_KEY=

# Encryption key for storing OAuth tokens
ENCRYPTION_KEY= # 32-byte AES key
```

---

## 7. Key API Routes

| Method | Route | Description | Auth |
|---|---|---|---|
| GET | /api/gmail/connect | Initiate Gmail OAuth | Required |
| GET | /api/gmail/callback | OAuth callback | Public |
| POST | /api/gmail/sync | Trigger inbox sync | Required |
| GET | /api/transactions | List transactions (filters, pagination) | Required |
| PATCH | /api/transactions/:id | Update category/notes | Required |
| GET | /api/transactions/stats | Dashboard aggregations | Required |
| GET | /api/export/csv | Download CSV | Required |
| GET | /api/export/excel | Download XLSX | Required |
| GET | /api/export/tally | Download Tally XML | Pro+ |
| POST | /api/whatsapp/send-digest | Send WhatsApp summary | Cron |
| POST | /api/webhooks/razorpay | Razorpay subscription events | Webhook |

---

## 8. Cron Jobs

```typescript
// Scheduled via Vercel Cron (vercel.json)
{
  "crons": [
    {
      "path": "/api/cron/sync-emails",
      "schedule": "0 */6 * * *"     // Every 6 hours — sync all active accounts
    },
    {
      "path": "/api/cron/whatsapp-digest",
      "schedule": "0 8 * * 1"       // Every Monday 8am IST — weekly digest
    },
    {
      "path": "/api/cron/reset-monthly-limits",
      "schedule": "0 0 1 * *"       // 1st of every month — reset free tier counters
    }
  ]
}
```

---

## 9. Security Considerations

- **OAuth tokens encrypted** with AES-256 before storing in Supabase
- **Read-only Gmail scope** — we cannot send/delete emails
- **Row-level security (RLS)** on all Supabase tables
- **Clerk JWT verification** on every API route
- **Rate limiting** via Upstash Redis on parse endpoint
- **No email body storage** — only extracted transaction fields stored
- **DPDP Act compliance** — data deletion on account close, privacy policy prominent
- **Google OAuth app verification** — submit for Google's security review

---

## 10. Phase 2 Features (Post-PMF)

- [ ] Outlook / Microsoft Graph integration
- [ ] Budget setting and overspend alerts (WhatsApp + email)
- [ ] GST invoice extraction and GSTR-2A auto-match
- [ ] Zoho Books / QuickBooks API sync
- [ ] Tax summary (80C, HRA, LTA deductions auto-identified)
- [ ] Shared household accounts (split expenses)
- [ ] Mobile app (React Native)
- [ ] Bank statement PDF upload as alternative to Gmail connect
- [ ] AI chat: "How much did I spend on food last month?" (natural language queries)
