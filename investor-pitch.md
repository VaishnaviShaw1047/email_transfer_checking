# InboxLedger — Investor Pitch Document
> Pre-Revenue Seed Round | ₹1 Crore Ask | FinTech × AI × India

---

## The Opportunity in One Sentence

Every Indian with a Gmail account receives a perfect record of their financial life — every UPI transfer, bank alert, credit card charge, and shopping receipt — but no product turns that inbox data into actionable financial intelligence.

---

## Problem

**India's financial data is fragmented and inaccessible.**

- 500M+ Gmail users in India
- Average Indian receives 8–15 financial emails daily (UPI receipts, bank alerts, order confirmations)
- Existing solutions require either: (a) manual data entry, (b) bank account login/screen scraping, or (c) only work for one bank/app

**For individuals:** No tool gives a unified view of all money flowing in and out — UPI, cards, wallets, and cash-equivalent transactions in one place, automatically.

**For freelancers and SMBs:** Bookkeeping costs ₹5,000–15,000/month. Most expenses go untracked, deductions are missed, and CA reconciliation is a monthly nightmare.

**For CA firms (80,000 registered in India):** Junior CAs spend 50–60% of their time doing manual data entry from client emails. This is low-value work that kills profitability and creates errors.

---

## Solution: InboxLedger

**Connect Gmail. Get your complete financial ledger in 60 seconds.**

InboxLedger uses a proprietary two-layer parsing engine:
1. **Template engine** — 30+ regex templates covering every major Indian financial email sender (HDFC, ICICI, PhonePe, GPay, Amazon, Swiggy, etc.) — fast, accurate, zero AI cost
2. **GPT-4o mini fallback** — catches new senders and edge cases automatically

**Result:** Every debit, credit, refund, and bill is automatically extracted, categorized, and displayed in a clean financial dashboard — with zero manual effort.

---

## Product Demo (Public URL, No Login Required)

🔗 [inboxledger.in/demo] — Try the product with sample data before signing up

Key features shown in demo:
- Dashboard with spending by category (donut chart)
- 12-month spending trend
- Transaction table with smart filters
- India-specific merchant recognition (PhonePe, Swiggy, Airtel etc.)
- One-click Tally XML export

---

## Traction (Target Milestones Before Close)

| Milestone | Target |
|---|---|
| Beta users (free) | 500 |
| Paying Pro users | 50 |
| MRR | ₹20,000 |
| Transactions parsed | 1,000,000+ |
| CA firms piloting | 2 |
| Parser accuracy | >92% |

---

## Business Model

| Tier | Price | Target |
|---|---|---|
| Free | ₹0 | Viral growth, conversion funnel |
| Pro | ₹399/month | Individual freelancers & professionals |
| Business | ₹999/month | Small businesses, startups |
| CA White-Label | ₹2,999/month | CA firms managing client data |

**Why pricing works:** The cheapest CA bookkeeping service in India costs ₹3,000/month. InboxLedger Pro at ₹399 is 87% cheaper and faster. For CA firms, ₹2,999/month replaces 20+ hours of junior CA time per client.

---

## Market Size

- **TAM:** ₹25,000 Crore — India personal finance software + bookkeeping services market
- **SAM:** ₹3,000 Crore — Email-native financial management for India's 15M+ freelancers and GST-registered SMBs
- **SOM (3 years):** ₹100 Crore ARR — 50,000 Pro users + 3,000 Business users + 500 CA firm accounts

---

## Competitive Advantage

| vs. | Why InboxLedger wins |
|---|---|
| Manual expense apps (Walnut, Money Manager) | Zero data entry. Auto-syncs from inbox |
| Bank statement tools (Fi, Slice) | Works across ALL banks, UPI apps, and e-commerce — not just one account |
| Tally / Zoho Books | No setup, no manual entry, 60-second onboarding |
| US tools (Monarch, YNAB) | Built for India: UPI, GST, ₹, Tally export, Hinglish |
| Building it yourself | 30+ parser templates = 6 months of engineering already done |

**Proprietary moat:** India-specific email parser library with 30+ templates, growing merchant database, and CA workflow integrations create compounding data advantages.

---

## Team

**[Founder Name]** — Full-stack engineer with experience in React, Django, ML (logistic regression, spaCy NLP). Built the original version of this product as a personal project, validating the core technical hypothesis. Background in [relevant experience].

*Open roles after funding:*
- 1 backend engineer (email infrastructure + parser)
- 1 growth/partnerships hire (CA community GTM)

---

## Use of Funds — ₹1 Crore

| Category | Amount | Purpose |
|---|---|---|
| Engineering (2 hires, 12 months) | ₹40L | Scaling parser, mobile app, integrations |
| GTM + Marketing | ₹25L | CA community outreach, content, referral program |
| Infrastructure | ₹15L | AWS Mumbai, Supabase, API costs at scale |
| Legal + Compliance | ₹10L | Google OAuth verification, DPDP Act, privacy audit |
| Operations | ₹10L | Tools, office, misc |

---

## Financial Projections

| Period | MRR | Users (Paying) | ARR |
|---|---|---|---|
| Month 3 | ₹20K | 50 | ₹2.4L |
| Month 6 | ₹1.5L | 300 | ₹18L |
| Month 12 | ₹7.5L | 1,500 | ₹90L |
| Month 18 | ₹25L | 5,000 | ₹3 Cr |

---

## Key Risks + Mitigations

**Risk 1: Google restricts Gmail API access**
Mitigation: Apply for OAuth verification immediately. Build IMAP/SMTP fallback and Outlook integration in parallel.

**Risk 2: User privacy concerns**
Mitigation: Read-only OAuth scope (cannot send/delete emails). No raw email storage — only extracted fields. Transparent privacy policy. Bank-grade encryption (AES-256) for OAuth tokens.

**Risk 3: Banks change email formats**
Mitigation: Two-layer parser (template + AI fallback). New templates deployed within 24 hours of format changes. Users can flag incorrect parsing.

---

## The Investor Ask

**₹1 Crore seed at ₹8 Crore pre-money valuation**

*Comparable valuations:* Indian B2B SaaS tools with strong India-specific moats and pre-revenue traction have raised at 6–10x ARR or 8–15 Crore pre-money at seed. InboxLedger's defensible parser library, B2B CA channel, and India-first positioning justify this range.

*Why now:* India crossed 500M UPI users in 2024. WhatsApp Business API is mainstream. GPT-4o mini makes AI-powered parsing economically viable at ₹0.001/email. The timing has never been better.

---

## Appendix: Technology Stack

- **Frontend:** Next.js 14, Tailwind CSS, shadcn/ui
- **Backend:** Supabase (PostgreSQL), Clerk Auth, Vercel
- **AI/Parsing:** GPT-4o mini + proprietary regex engine
- **Payments:** Razorpay subscriptions
- **WhatsApp:** Gupshup API
- **Infrastructure:** AWS Mumbai (ap-south-1) via Supabase
- **Export:** Tally Prime XML, XLSX, CSV

*Full technical spec available on request.*
