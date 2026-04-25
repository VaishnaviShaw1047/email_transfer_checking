# InboxLedger — Research & Market Intelligence
> AI-powered financial transaction extraction from emails. Auto-categorize, organize, and analyze your money — directly from your inbox.

---

## 1. Product Vision

**One-liner:** InboxLedger connects to your Gmail/Outlook, reads every transaction email, and auto-builds your personal or business financial ledger — no manual entry, no bank integrations required.

**The core insight:** Every bank, wallet, UPI app, credit card, and e-commerce platform sends email receipts. These emails contain 100% of a person's financial life — but no tool extracts and organizes them intelligently at scale. InboxLedger does exactly that.

**India-specific opportunity:**
- 500M+ Gmail users in India
- UPI sends email receipts for every transaction (PhonePe, GPay, Paytm)
- HDFC, ICICI, SBI, Axis all send transactional emails
- Amazon, Flipkart, Swiggy, Zomato, MakeMyTrip — all email-based receipts
- GST invoices arrive via email for B2B customers
- CA firms manually reconcile clients' email statements today — massive pain point

---

## 2. Problem Statement

### For Individuals (B2C)
- Manual expense tracking apps require you to log every transaction
- Bank statement exports are ugly PDFs with no context
- UPI apps (PhonePe, GPay) don't export usable data
- No tool gives a unified view of cash + UPI + card + wallet

### For Freelancers & Small Businesses (B2B/SMB)
- Accountants charge ₹5,000–15,000/month for basic bookkeeping
- Manually forwarding invoices / statements to CAs is tedious
- GST reconciliation requires cross-referencing emails vs tally
- Missed deductions because expenses aren't tracked properly

### For CA Firms (B2B2C)
- CA firms manage 50–200 clients each
- Manual data entry from client emails = 60% of junior CA time
- No automated pipeline from client inbox → tally/zoho books

---

## 3. Target Customer Segments

### Primary (MVP focus)
| Segment | Size | Willingness to Pay | Pain Level |
|---|---|---|---|
| Urban freelancers & consultants | 15M India | ₹299–499/mo | High |
| Small business owners (GST-registered) | 8M India | ₹499–999/mo | Very High |
| CA firms (white-label) | 80,000 firms | ₹2,000–5,000/mo | Extreme |

### Secondary (Post-PMF)
- Salaried professionals wanting expense clarity
- NRIs tracking India investments/family expenses
- Finance teams at 10–50 person startups

---

## 4. Competitive Landscape

| Product | Country | What they do | Gap |
|---|---|---|---|
| Walnut | India | SMS-based expense tracking | Dead/acquired, no email |
| Money View | India | Bank statement analysis | Requires bank login, not email-native |
| Fi Money | India | Neo-bank with analytics | Only works for Fi account holders |
| Tally | India | Accounting software | Manual entry, no email parsing |
| Expensify | USA | Receipt scanning | Photo-based, not email-native |
| Mailparser | USA | Generic email data extraction | Not finance-specific, no AI |
| Monarch Money | USA | Personal finance | No email parsing, US-only |
| Zoho Books | India | Accounting | No automatic email ingestion |

**Whitespace:** Zero products do **AI-native email → financial ledger** for India specifically. This is a genuine gap.

---

## 5. Business Model

### Pricing Tiers

**Starter — Free**
- Connect 1 email account
- Last 90 days of transactions
- Up to 200 transactions/month
- Basic categories
- CSV export

**Pro — ₹399/month (₹3,499/year)**
- Unlimited email accounts
- Full transaction history
- 2,000 transactions/month
- Smart subcategories + merchant recognition
- GST tagging
- Tally export (XML)
- WhatsApp weekly summary
- Priority support

**Business — ₹999/month (₹8,999/year)**
- Everything in Pro
- Unlimited transactions
- Multi-user (up to 5 seats)
- Zoho Books / QuickBooks sync
- Custom categories
- API access
- Dedicated onboarding

**CA White-Label — ₹2,999/month**
- Manage up to 50 client inboxes
- Branded client portal
- Bulk export for all clients
- CA-specific GST reconciliation dashboard
- Priority support + SLA

### Revenue Projections (18 months)
- Month 1–3: 100 Pro users → ₹40,000/mo ARR
- Month 4–6: 500 Pro + 20 Business → ₹3,00,000/mo ARR
- Month 7–12: 2,000 Pro + 100 Business + 10 CA firms → ₹15,00,000/mo ARR
- Month 13–18: 5,000 Pro + 300 Business + 50 CA firms → ₹45,00,000/mo ARR (~₹5.4 Cr ARR)

---

## 6. India-Specific Integrations & Tech Signals

### Email Sources to Parse (MVP)
- **UPI apps:** PhonePe, Google Pay, Paytm, BHIM
- **Banks:** HDFC, ICICI, SBI, Axis, Kotak, Yes Bank
- **Credit cards:** HDFC CC, ICICI CC, SBI Card, AMEX India
- **E-commerce:** Amazon India, Flipkart, Meesho, Ajio
- **Food/delivery:** Swiggy, Zomato, Blinkit, BigBasket
- **Travel:** MakeMyTrip, Ixigo, RedBus, OYO
- **Utilities:** Airtel, Jio, BESCOM, MSEDCL (electricity bills)
- **Recharges & subscriptions:** Netflix India, Hotstar, Spotify India

### Export Integrations (Phase 2)
- Tally Prime (XML import format)
- Zoho Books API
- Razorpay reconciliation
- GSTR-2A matching
- Excel/Google Sheets export

### Vernacular Support
- Transaction labels and categories in Hindi, Marathi, Telugu, Tamil
- WhatsApp summaries in Hinglish ("Aapne is mahine ₹12,400 kharch kiye")
- Bhashini API for vernacular NLP where needed

---

## 7. Go-To-Market Strategy

### Phase 1 — Organic (Month 1–3)
- Product Hunt launch
- Twitter/X threads: "I built a tool that reads 2 years of your Gmail and shows where your money went"
- Reddit: r/IndiaInvestments, r/personalfinance_india, r/digitalnomad
- CA community WhatsApp groups / Telegram (high-leverage)
- LinkedIn content targeting freelancers and founders

### Phase 2 — Community-Led (Month 4–6)
- Partner with CA Institute (ICAI) student chapters
- Webinar series: "Automate your client bookkeeping with AI"
- Referral program: give 1 month free for each referral
- Freemium → viral loop via "Powered by InboxLedger" on exported reports

### Phase 3 — Paid + B2B (Month 7+)
- Google Ads targeting: "expense tracker India", "GST reconciliation tool"
- Direct CA firm outreach (80,000 registered firms)
- Channel partnerships with Zoho, Tally resellers

---

## 8. Landing Page Strategy

### Hero Section
- **Headline:** "Your inbox already has your entire financial life. We just read it."
- **Sub-headline:** "Connect Gmail → InboxLedger auto-extracts every UPI, bank, credit card, and shopping transaction. Zero manual entry."
- **CTA:** "Connect Gmail Free →" (OAuth, no credit card)
- **Social proof:** "2,847 transactions parsed in last 24 hours"

### Sections
1. **The Problem** — Show a messy inbox with financial emails
2. **How It Works** — 3-step animation: Connect → Parse → Dashboard
3. **Live Demo** — Interactive demo with sample transactions
4. **India-first** — Show logos of PhonePe, GPay, HDFC, Swiggy, Amazon India
5. **Pricing** — Free tier prominent, upgrade clear
6. **CA Firms Section** — Separate pitch for professional users
7. **Security** — Read-only OAuth, no password stored, SOC2 in progress
8. **FAQ** — Address privacy concerns directly

### Trust Signals
- "Read-only Gmail access — we never store your emails"
- "Processed ₹X crore in transactions"
- "Used by Y CA firms"
- SOC2 / ISO 27001 roadmap visible

---

## 9. Moat & Defensibility

1. **Proprietary email parser library** — trained on 200+ Indian email templates
2. **Merchant database** — India-specific merchant → category mapping (grows with usage)
3. **CA workflow integrations** — sticky B2B relationships
4. **Data flywheel** — more users → better merchant recognition → better product
5. **WhatsApp distribution** — hard to replicate with incumbent finance apps

---

## 10. Fundraising Angle (Pre-Revenue Seed)

**Ask:** ₹1 Crore seed at ₹8 Crore valuation

**Use of funds:**
- Engineering (2 engineers, 12 months): ₹40L
- GTM + marketing: ₹25L
- Infrastructure (AWS, APIs): ₹15L
- Legal + compliance (OAuth, data privacy): ₹10L
- Operations + misc: ₹10L

**Traction milestones to hit before raise:**
- 500 active free users
- 50 paying Pro users (₹20K MRR)
- 2 CA firms on white-label
- 1M+ transactions parsed

**Investor narrative:** "India has 500M Gmail users. Every one of them receives 5–20 financial emails per day. No product today turns that data into a usable financial picture. We do — with AI, in 60 seconds, with no bank login required."

---

## 11. Key Risks & Mitigations

| Risk | Mitigation |
|---|---|
| Google restricts Gmail API access | Build Outlook/IMAP support in parallel; apply for Google OAuth verification early |
| Privacy concerns from users | Read-only scopes; transparent data policy; local processing option |
| Email format changes by banks | Template versioning + fallback LLM extraction |
| Competition from banks themselves | Moat is multi-bank, multi-app aggregation — banks won't do this |
| Regulatory (RBI, DPDP Act) | No financial advice given; pure data organization; legal review |

---

## 12. Success Metrics

| Metric | Month 3 | Month 6 | Month 12 |
|---|---|---|---|
| MAU | 500 | 2,500 | 10,000 |
| Paying users | 50 | 300 | 1,500 |
| MRR | ₹20K | ₹1.5L | ₹7.5L |
| Transactions parsed/day | 10K | 100K | 500K |
| Parser accuracy | 90% | 95% | 98% |
| NPS | 45 | 55 | 65 |
