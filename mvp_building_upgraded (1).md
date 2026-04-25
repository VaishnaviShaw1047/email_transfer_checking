# MVP_BUILDING.md — The One-Day Investor-Grade SaaS Blueprint

> **Purpose**: This is a master instruction file for AI coding agents (Cursor, Claude Code, Codex). Feed this alongside the project's `research.md`, `development.md`, and any other context files. The agent will produce a complete, deployable, investor-ready SaaS in a single build session.

---

## TABLE OF CONTENTS

1. [Philosophy](#1-philosophy)
2. [Pre-Build: Analyze Project Files](#2-pre-build-analyze-project-files)
3. [Phase 1: Landing Page](#3-phase-1-landing-page)
4. [Phase 2: Core App (Post-Login)](#4-phase-2-core-app-post-login)
5. [Phase 3: Investor Demo Engine](#5-phase-3-investor-demo-engine)
6. [Phase 4: Polish, Deploy, Ship](#6-phase-4-polish-deploy-ship)
7. [Vertical-Specific Design Systems](#7-vertical-specific-design-systems)
8. [Environment & Handoff Pack](#8-environment--handoff-pack)
9. [Anti-Patterns: What NOT To Do](#9-anti-patterns-what-not-to-do)

---

## 1. PHILOSOPHY

```
One SaaS. One Day. Investor-Ready.

The formula:
  research.md    → Landing Page (sells the vision)
  development.md → Core App MVP (proves the tech)
  both combined  → Investor Demo (proves the engine works)
```

**Four deliverables, zero fluff:**

- **Landing Page** — Not a template. A conversion machine designed for THIS vertical, THIS market, THIS problem. Every section justified by research. Every visual chosen to build trust in THIS specific domain.
- **Core App** — The post-login experience. Functional enough that an investor can click through and see the product works. Not a mockup — a real, working MVP.
- **Investor Demo** — An open, no-login page where ANYONE (especially investors) can challenge the AI engine directly. Type input, get output. Proof that the core technology works. This is the closer.
- **Environment & Handoff Pack** — The final delivery must include a complete env handoff so the founder can plug in secrets after the one-shot build and the product works immediately. This is the bridge from “code is done” to “app is live.”

---

## 2. PRE-BUILD: ANALYZE PROJECT FILES

Before writing a single line of code, the agent MUST complete this analysis phase.

### 2.1 Read & Extract from research.md

Parse the research file and extract into a structured mental model:

```
EXTRACT:
├── MARKET
│   ├── target_country (e.g., India)
│   ├── target_segment (e.g., MSMEs, law firms, farmers)
│   ├── market_size (TAM/SAM/SOM numbers)
│   ├── pain_points[] (list of specific problems)
│   └── existing_solutions[] (competitors and their weaknesses)
│
├── PRODUCT
│   ├── product_name
│   ├── one_liner (10-word pitch)
│   ├── core_value_prop (the single biggest promise)
│   ├── key_features[] (3-5 features max for MVP)
│   ├── ai_engine_description (what the AI actually does)
│   └── differentiators[] (why THIS vs competitors)
│
├── BUSINESS
│   ├── pricing_model (freemium, usage-based, subscription)
│   ├── pricing_tiers[] (with India-specific pricing if applicable)
│   ├── distribution_strategy (WhatsApp-first, PLG, sales-led)
│   └── revenue_projections (if available)
│
├── TECH
│   ├── integrations[] (GST portal, Tally, ABDM, WhatsApp, etc.)
│   ├── ai_models_used (GPT-4, Claude, open-source, fine-tuned)
│   ├── data_sources[] (where training/reference data comes from)
│   └── vernacular_support (Hindi, regional languages via Bhashini/AI4Bharat)
│
└── INVESTOR_ANGLES
    ├── why_now (market timing argument)
    ├── moat (defensibility)
    ├── traction_signals (waitlist, LOIs, pilots)
    └── comparable_exits (similar companies that raised/exited)
```

### 2.2 Read & Extract from development.md

```
EXTRACT:
├── TECH_STACK
│   ├── framework (Next.js assumed unless stated otherwise)
│   ├── database (Supabase / PostgreSQL / MongoDB)
│   ├── auth (NextAuth / Supabase Auth / Clerk)
│   ├── ai_provider (Anthropic / OpenAI / self-hosted)
│   ├── storage (S3 / Supabase Storage)
│   └── deployment (Vercel / Railway / AWS)
│
├── DATA_MODEL
│   ├── entities[] (users, tenants, documents, etc.)
│   ├── relationships (multi-tenant? role-based?)
│   └── key_schemas{}
│
├── CORE_FLOWS
│   ├── primary_flow (the #1 thing a user does)
│   ├── secondary_flows[] (supporting actions)
│   └── ai_pipeline (input → processing → output)
│
└── MVP_SCOPE
    ├── must_have[] (non-negotiable for demo)
    ├── nice_to_have[] (if time permits)
    └── post_mvp[] (explicitly out of scope)
```

### 2.3 Determine the Vertical & Design Direction

Based on the extracted data, classify the product into ONE of these verticals (or closest match) and lock in the design system BEFORE any coding begins:

| Vertical | Primary Palette | Mood | Typography Direction | Reference Aesthetic |
|----------|----------------|------|---------------------|-------------------|
| LegalTech | Deep navy + gold/amber | Authoritative, trustworthy | Serif headlines (DM Serif, Playfair) + clean sans body | Law firm websites, Westlaw |
| HealthTech | Teal/cyan + white + warm accents | Clean, clinical, caring | Rounded sans (Nunito, Quicksand-family) + high readability | Practo, 1mg, hospital portals |
| FinTech | Dark charcoal + electric green/blue | Sharp, precise, premium | Geometric sans (Satoshi, General Sans) + monospace data | Razorpay, Zerodha, Mercury |
| AgriTech | Earth green + warm brown + sky blue | Grounded, approachable, natural | Friendly sans + vernacular-ready (Noto Sans) | DeHaat, AgNext |
| EdTech | Vibrant purple/orange + playful accents | Energetic, accessible, modern | Bold rounded sans + handwritten accents | Byju's (early), Unacademy |
| HRTech | Coral/salmon + neutral grays | Warm, human, professional | Humanist sans (Source Sans, Libre Franklin) | Darwinbox, Keka |
| ManufacturingTech | Steel blue + industrial orange | Robust, efficient, serious | Strong grotesque sans (Archivo, IBM Plex) | Siemens MindSphere aesthetic |
| Real Estate | Midnight blue + gold + white | Luxury, trust, premium | Elegant serif + thin sans | 99acres premium, Sotheby's |
| Social/MarTech | Gradient-rich + vibrant primaries | Dynamic, creative, bold | Display fonts + trendy variable fonts | Buffer, Later, Hootsuite |
| General AI SaaS | Slate/zinc + accent of choice | Intelligent, minimal, capable | Modern sans (Geist, Plus Jakarta Sans) | Vercel, Linear aesthetic |

**CRITICAL**: The agent must NOT use the same design for every project. The vertical classification drives EVERY visual decision.

---

## 3. PHASE 1: LANDING PAGE

### 3.1 Architecture Principles

The landing page is NOT a template with swapped text. It is a custom-built conversion page where every section earns its place based on what research.md reveals about the market.

**Route structure:**
```
/app
  /(landing)
    /page.tsx              ← Landing page (public, no auth)
    /layout.tsx            ← Landing layout with navbar + footer
  /(app)
    /dashboard/page.tsx    ← Post-login app
    /layout.tsx            ← App layout with sidebar
  /(demo)
    /demo/page.tsx         ← Investor demo page (public, no auth)
```

### 3.2 Landing Page Section Library

NOT every section goes on every page. The agent selects 7-10 sections from this library based on what the research.md supports. If the research doesn't back a section, skip it.

#### TIER 1 — ALWAYS INCLUDE (Core Conversion)

**1. Navigation Bar**
- Logo (product name + icon)
- Max 4 nav links: Features, Pricing, About, Demo
- CTA button: "Start Free" or "Request Access"
- "Investor Demo" link — ALWAYS present, slightly differentiated (outlined button or different color)
- Mobile hamburger menu

**2. Hero Section**
- THE most important section. Make or break.
- Structure varies by vertical:
  - **Problem-first hero**: Lead with the pain point in massive text, solution underneath. Best for verticals where the problem is visceral (legal, healthcare, agriculture).
  - **Product-first hero**: Lead with a screenshot/mockup of the product in action. Best for verticals where the UI IS the product (fintech dashboards, HR tools).
  - **Outcome-first hero**: Lead with the result/metric. "Cut legal research from 4 hours to 4 minutes." Best when you have a killer stat.
  - **Demo-first hero**: Embed a mini-interactive demo right in the hero. Best for AI tools where "try it" is more convincing than "read about it."
- Subheadline: One sentence expanding the value prop (from research.md core_value_prop)
- TWO CTAs: Primary (Start Free / Get Early Access) + Secondary (Watch Demo / See Pricing)
- Trust signals below CTAs: "No credit card required" + "Trusted by X firms" + integration logos
- Hero visual: product screenshot, animated demo, or vertical-relevant imagery

**3. Social Proof Bar**
- Logos of companies/organizations (even if aspirational/pilot stage — use "Trusted by teams at" or "Built for" framing)
- OR early traction metrics: "500+ waitlist" / "12 pilot firms" / "Processing 10,000+ documents"
- Keep it slim, one horizontal row

**4. Primary Features Section**
- Pull directly from research.md key_features[]
- 3-4 features maximum
- Each feature: Icon + headline + 2-line description + supporting visual/screenshot
- Layout: alternating left-right for features, or a bento grid
- Each feature card should visually demonstrate the feature, not just describe it

**5. Pricing Section**
- Pull from research.md pricing_tiers[]
- Design: 2-3 tier cards, recommended tier highlighted
- India-specific: show INR pricing, annual discount prominent
- Enterprise tier: "Contact Us" with a calendly-style CTA
- Include feature comparison if more than 2 tiers

#### TIER 2 — INCLUDE IF RESEARCH SUPPORTS

**6. How It Works**
- 3-4 step visual flow showing the user journey
- Use this when the product workflow isn't immediately obvious
- Numbered steps with connecting lines/arrows
- Each step: Icon/illustration + short headline + one sentence

**7. Problem/Pain Section**
- Only if research.md has strong pain_points[] data
- "Without [product]" vs "With [product]" comparison
- OR: list of pain points with statistics from research
- Design: dark/moody background to create contrast with the solution

**8. AI Engine Showcase**
- Only if the AI is a major differentiator (it usually is for AI SaaS)
- Show WHAT the AI does, not HOW it works technically
- Input → AI Magic → Output visualization
- Reference specific AI capabilities from research.md ai_engine_description

**9. Integration Section**
- Only if research.md lists integrations[]
- Grid of integration logos (WhatsApp, Tally, GST Portal, ABDM, etc.)
- Headline: "Works with the tools you already use"
- Critical for India market: show India-specific integrations prominently

**10. Testimonials / Case Studies**
- Only if real testimonials exist, or create "expected outcome" cards
- Quote + Name + Role + Company + Photo
- OR: Case study cards with before/after metrics

**11. FAQ Section**
- Pull common objections from research.md
- 5-7 questions covering: pricing, data security, implementation time, support, AI accuracy
- Collapsible accordion style

**12. Security & Compliance**
- Only if relevant (legal, health, finance verticals)
- Trust badges: SOC2, HIPAA, data residency, encryption
- "Your data stays in India" — CRITICAL for India-focused SaaS

**13. Vernacular / Accessibility Section**
- Only if product supports Hindi/regional languages
- Show the product in multiple languages
- Reference AI4Bharat / Bhashini integration if applicable

**14. Comparison Table**
- Only if there are clear competitors from research.md existing_solutions[]
- Feature comparison: You vs Competitor A vs Competitor B
- Always fair but position your product favorably on key differentiators

#### TIER 3 — BOTTOM OF PAGE (Conversion Close)

**15. Final CTA Section**
- ALWAYS include
- Repeat the core value prop
- Large, impossible-to-miss CTA button
- Reinforce: "Start free, upgrade when ready" or "Join 500+ teams"

**16. Footer**
- Product links, legal (Privacy Policy, Terms), social media, contact
- "Made in India" badge if applicable
- Copyright + company name

### 3.3 Visual Asset Strategy

The landing page MUST use real visuals, not placeholder boxes.

**Asset sourcing priority:**
1. **Product screenshots** — Build the actual app UI first (Phase 2), then screenshot it for the landing page. Or build a static mockup component that renders a realistic app preview.
2. **Stock photos from web** — Use high-quality, royalty-free images. The agent should use relevant domain-specific imagery:
   - LegalTech: courthouse, legal books, professional settings
   - HealthTech: clinical environments, doctors, patients
   - AgriTech: farms, crops, rural India
   - FinTech: charts, office spaces, banking
3. **Generated SVG illustrations** — For abstract concepts, create custom SVG illustrations inline. Geometric patterns, flow diagrams, data visualizations.
4. **Integration logos** — Use real logos of WhatsApp, Tally, GST portal, etc. Fetch SVGs from public CDNs or simple-icons.
5. **Unsplash/Pexels embeds** — Use `https://images.unsplash.com/photo-ID?w=800&q=80` for high-quality background images with specific search terms matching the vertical.

**Image implementation:**
```tsx
// Use next/image with remote patterns configured
// next.config.js:
images: {
  remotePatterns: [
    { protocol: 'https', hostname: 'images.unsplash.com' },
    { protocol: 'https', hostname: 'images.pexels.com' },
  ]
}
```

### 3.4 Landing Page Technical Requirements

```
MANDATORY:
├── Next.js App Router
├── Tailwind CSS (customized to vertical palette, NOT default)
├── Framer Motion for animations (subtle, purposeful)
├── next/image for all images (optimized loading)
├── Fully responsive (mobile-first, test at 375px, 768px, 1280px)
├── Dark/light mode support via CSS variables
├── Lighthouse score: aim for 90+ on all metrics
├── SEO: proper meta tags, OG images, structured data
├── Analytics: Vercel Analytics or PostHog snippet
└── Loading performance: skeleton states, lazy sections below fold
```

### 3.5 Animation & Interaction Guidelines

```
DO:
├── Fade-in-up on scroll for sections (intersection observer)
├── Staggered animation for feature cards (50-100ms delay each)
├── Smooth navbar background change on scroll
├── Hover states on all interactive elements
├── Number counter animation for metrics/stats
├── Subtle parallax on hero background (if image-based)
└── Typewriter or text-reveal for hero headline (if demo-first style)

DO NOT:
├── Excessive particle effects or 3D backgrounds
├── Auto-playing video that slows load
├── Animations that block content visibility
├── Jarring color transitions
└── Any animation over 500ms duration
```

---

## 4. PHASE 2: CORE APP (POST-LOGIN)

### 4.1 Architecture

```
/(app)
├── /layout.tsx          ← App shell: sidebar + topbar + main content area
├── /dashboard/page.tsx  ← Home/overview after login
├── /[primary-feature]/  ← The #1 thing users do
├── /[secondary-feature]/ ← Supporting features
├── /settings/page.tsx   ← Account, billing, team
└── /api/                ← API routes for AI, CRUD, etc.
```

### 4.2 App Shell Design

The app shell is consistent across all verticals but themed to match:

**Sidebar (desktop) / Bottom nav (mobile):**
- Logo at top
- Navigation items with icons (Lucide icons)
- Active state clearly indicated
- User avatar + name at bottom
- "Upgrade to Pro" nudge if on free tier

**Top bar:**
- Page title / breadcrumbs
- Search (global, cmd+k)
- Notifications bell
- Quick action button (+ New Document / + New Case / + New Report)

**Main content area:**
- Max width container (1200px) with comfortable padding
- Consistent card-based UI for content blocks
- Loading skeletons for async content

### 4.3 MVP Feature Implementation

The agent reads development.md's CORE_FLOWS and builds ONLY the primary_flow completely, with secondary_flows as functional stubs.

**Primary Flow — BUILD COMPLETELY:**
- Full UI with all states (empty, loading, populated, error)
- Working AI integration (real API calls to the AI provider)
- Data persistence (save to database)
- Basic validation and error handling
- Success/completion states

**Secondary Flows — BUILD AS FUNCTIONAL STUBS:**
- UI is present and looks complete
- Core interactions work but may lack edge case handling
- Data structure is correct even if not all fields are used
- Navigation between flows works seamlessly

**Must look production-ready even where functionality is stubbed:**
- No "Coming Soon" badges visible (use realistic placeholder data instead)
- All navigation works
- All buttons have hover/click states
- Forms validate and show feedback
- Toasts/notifications for actions

### 4.4 AI Integration Pattern

```tsx
// Standard pattern for AI features in the MVP:

// /app/api/ai/[feature]/route.ts
export async function POST(req: Request) {
  const { input, context } = await req.json();

  // 1. Validate input
  if (!input) return NextResponse.json({ error: 'Input required' }, { status: 400 });

  // 2. Build prompt with system context from research.md's AI engine description
  const systemPrompt = `You are [PRODUCT_NAME]'s AI engine. 
    Your specialty: [FROM research.md ai_engine_description]
    Your constraints: [domain-specific guardrails]
    Output format: [structured JSON or markdown as needed]`;

  // 3. Call AI provider
  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 4096,
    system: systemPrompt,
    messages: [{ role: 'user', content: input }]
  });

  // 4. Parse and structure the response
  // 5. Save to database if needed
  // 6. Return formatted response
}
```

### 4.5 Authentication & Multi-tenancy

```
AUTH SETUP (implement in this order):
1. NextAuth.js or Clerk or Supabase Auth (per development.md)
2. Google OAuth + Email/Password at minimum
3. Middleware protecting /(app) routes
4. User table with: id, email, name, org_id, role, plan
5. Org/tenant table with: id, name, plan, usage_limits
6. Every database query scoped to org_id (multi-tenant isolation)
```

### 4.6 Database Schema Pattern

```sql
-- Minimum viable schema for any SaaS:
-- (Agent adapts table names and fields based on development.md)

-- Users & Auth
CREATE TABLE organizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  plan TEXT DEFAULT 'free',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  org_id UUID REFERENCES organizations(id),
  role TEXT DEFAULT 'member',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Core entity (name varies: documents, cases, reports, campaigns, etc.)
CREATE TABLE [core_entity] (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id UUID REFERENCES organizations(id) NOT NULL,
  created_by UUID REFERENCES users(id),
  title TEXT NOT NULL,
  content JSONB,
  status TEXT DEFAULT 'draft',
  ai_output JSONB,
  metadata JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- AI interaction log (for demo metrics + debugging)
CREATE TABLE ai_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id UUID REFERENCES organizations(id),
  user_id UUID REFERENCES users(id),
  input_text TEXT,
  output_text TEXT,
  model TEXT,
  tokens_used INTEGER,
  latency_ms INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 4.7 Seed Data

Every MVP MUST ship with realistic seed data so the app never looks empty on first login:

```
SEED DATA REQUIREMENTS:
├── 5-10 example [core_entities] with realistic titles and content
├── Pre-generated AI outputs for at least 3 entities
├── A demo organization with demo user credentials
├── Dashboard metrics should show non-zero values
└── All seed data must be domain-appropriate (from research.md context)
```

---

## 5. PHASE 3: INVESTOR DEMO ENGINE

This is the deal-closer. A public page (no login required) where anyone can interact with the AI engine directly.

### 5.1 Demo Page Architecture

```
/(demo)/demo/page.tsx

LAYOUT:
┌─────────────────────────────────────────────┐
│  Navbar (same as landing, "Demo" highlighted)│
├─────────────────────────────────────────────┤
│                                             │
│  DEMO HERO                                  │
│  "Challenge Our AI Engine"                  │
│  [Brief explanation of what this does]      │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│  ┌──────────────┐  ┌─────────────────────┐ │
│  │              │  │                     │ │
│  │  INPUT PANEL │  │  OUTPUT PANEL       │ │
│  │              │  │                     │ │
│  │  [User types │  │  [AI response       │ │
│  │   or pastes  │  │   streams here      │ │
│  │   or uploads]│  │   in real-time]     │ │
│  │              │  │                     │ │
│  │  [SUBMIT]    │  │                     │ │
│  │              │  │                     │ │
│  └──────────────┘  └─────────────────────┘ │
│                                             │
├─────────────────────────────────────────────┤
│  EXAMPLE PROMPTS (clickable pills)          │
│  "Try: [example1] [example2] [example3]"    │
├─────────────────────────────────────────────┤
│  METRICS BAR                                │
│  Response time: 2.3s | Tokens: 847          │
│  Model: Claude Sonnet | Accuracy: High      │
├─────────────────────────────────────────────┤
│  CTA: "Impressed? Get early access →"       │
└─────────────────────────────────────────────┘
```

### 5.2 Demo Input Types (Select Based on Vertical)

| Vertical | Input Type | What User Provides | What AI Returns |
|----------|-----------|-------------------|-----------------|
| LegalTech | Text area + file upload | Legal query or case description | Relevant precedents, case analysis, draft clause |
| HealthTech | Form + symptoms | Patient symptoms or medical query | Differential diagnosis suggestions, care pathway |
| FinTech | Numbers + parameters | Financial scenario or data | Analysis, projections, compliance check |
| AgriTech | Image upload + form | Crop photo, soil data, location | Disease identification, yield prediction, advisory |
| EdTech | Text area | Topic or curriculum query | Lesson plan, assessment, learning pathway |
| HRTech | Text area + file upload | Job description or resume | Candidate matching, JD optimization, skills gap |
| Real Estate | Form + parameters | Property details, location, budget | Valuation, market analysis, investment score |
| General AI | Text area + file upload | Domain-specific query | Structured AI analysis |

### 5.3 Demo Technical Implementation

```tsx
// Key technical requirements for the demo page:

// 1. STREAMING RESPONSE (non-negotiable — investors need to SEE the AI thinking)
//    Use Vercel AI SDK's useChat or manual ReadableStream

// 2. RATE LIMITING (prevent abuse, show professionalism)
const DEMO_LIMITS = {
  maxRequestsPerIP: 10,     // per hour
  maxInputLength: 5000,     // characters
  maxFileSize: '5MB',
  cooldownBetweenRequests: 5 // seconds
};

// 3. EXAMPLE PROMPTS (pre-loaded, clickable, domain-specific)
//    Pull from research.md pain_points[] to craft realistic examples
const EXAMPLE_PROMPTS = [
  // These must be REAL, IMPRESSIVE examples that showcase AI strength
  // NOT generic. Each must trigger a wow-moment response.
];

// 4. RESPONSE FORMATTING
//    AI output should be beautifully formatted:
//    - Markdown rendering with syntax highlighting
//    - Structured cards for entities (cases, diagnoses, properties)
//    - Highlighted key insights with color coding
//    - Citations/sources if applicable
//    - Copy button for the output

// 5. PERFORMANCE METRICS (show transparently)
//    - Response latency (start to first token, start to complete)
//    - Token count
//    - Model used
//    - Confidence indicator (if applicable)

// 6. SESSION CONTEXT
//    - Show a counter: "Demo queries used: 3/10"
//    - After limit: show CTA to sign up, but still show the last response
```

### 5.4 Demo Page Design Requirements

```
DESIGN PRINCIPLES:
├── MINIMAL — Strip everything except the input/output experience
├── FAST — Page load under 1.5s, no heavy animations
├── IMPRESSIVE — The AI response IS the visual. Format it beautifully.
├── TRANSPARENT — Show metrics, model info, limitations openly
└── CONVERTING — Every state should have a path to signup

STATES TO DESIGN:
├── Empty state (instructions + example prompts)
├── Loading state (streaming animation + "AI is analyzing...")
├── Success state (formatted output + metrics + CTA)
├── Error state (friendly message + retry button)
└── Rate limited state (upgrade CTA + countdown timer)
```

### 5.5 Investor-Specific Touches

These small details signal to investors that the founder understands product:

```
INVESTOR SIGNALS:
├── Clean URL: /demo (not /investor-demo or /try-it)
├── No login wall — instant access builds confidence
├── Real AI responses — NEVER fake or pre-cached responses
├── Performance metrics visible — shows technical transparency
├── Mobile-responsive demo — investors check on phones
├── Share button — "Share this demo" with a link
├── Subtle branding — product name visible but not overwhelming
└── "Powered by [AI Provider]" badge — shows credible AI infrastructure
```

---

## 6. PHASE 4: POLISH, DEPLOY, SHIP

### 6.1 Pre-Launch Checklist

```
LANDING PAGE:
□ All sections render correctly on mobile (375px)
□ All images load (no broken images)
□ All links work (no dead links)
□ CTA buttons have distinct hover states
□ Pricing section shows correct tiers from research.md
□ "Investor Demo" nav link goes to /demo
□ OG image set (for social sharing)
□ Favicon set (matches brand)
□ Google Analytics / PostHog initialized
□ Contact form or waitlist form works (collects email to database)

CORE APP:
□ Login/signup flow works end-to-end
□ Dashboard loads with seed data (not empty)
□ Primary feature flow works completely
□ AI API calls return responses (test with real inputs)
□ Responsive on tablet and mobile
□ Error states show friendly messages
□ Loading states present everywhere data fetches
□ Logout works and redirects to landing

INVESTOR DEMO:
□ Demo loads fast (<2s)
□ Example prompts work when clicked
□ AI streaming response works
□ Rate limiting works (test by hitting limit)
□ Metrics display correctly
□ Post-demo CTA links to signup
□ Works on mobile
□ Share link works

DEPLOYMENT:
□ Environment variables set in production
□ Database migrations applied
□ Domain connected and SSL active
□ Redirects configured (www → non-www or vice versa)
□ Error monitoring setup (Sentry or similar)
□ Backup AI provider key if using paid tier
```

### 6.2 Deployment Architecture

```
RECOMMENDED STACK:
├── Hosting: Vercel (Next.js native, instant deploys)
├── Database: Supabase (Postgres + Auth + Storage, free tier generous)
├── AI: Anthropic Claude API (primary) or OpenAI (backup)
├── Domain: Already purchased (per research.md)
├── Email: Resend (transactional) or just collect in DB
├── Monitoring: Vercel Analytics + Sentry free tier
└── CI/CD: Vercel Git integration (push to main = deploy)

ENVIRONMENT VARIABLES:
├── DATABASE_URL
├── NEXTAUTH_SECRET (or equivalent auth secret)
├── ANTHROPIC_API_KEY (or OPENAI_API_KEY)
├── NEXT_PUBLIC_APP_URL
└── [any integration-specific keys]
```

### 6.3 Environment Variable Delivery Standard (NON-NEGOTIABLE)

At the end of the one-shot build, the agent MUST deliver an **Environment & Setup Pack** so the founder only has to add real secrets and launch.

**Required deliverables:**

```
/env
├── .env.example           ← all required keys with safe placeholder values
├── ENV_SETUP.md           ← what each variable is, where to get it, and setup links/instructions
└── SETUP_CHECKLIST.md     ← exact order of steps to go from repo → running app
```

### 6.3.1 `.env.example` rules

- Include **every** variable used anywhere in the codebase.
- Group variables by system: App, Database, Auth, AI, Storage, Email, Analytics, Payments, Integrations.
- Use safe placeholders only — never real secrets.
- Mark each variable as one of:
  - `REQUIRED_LOCAL`
  - `REQUIRED_PRODUCTION`
  - `OPTIONAL`
- Keep names production-ready and consistent with the actual code.
- If a feature is optional, the code must fail gracefully when its envs are missing.

Example pattern:

```bash
# APP
NEXT_PUBLIC_APP_URL=http://localhost:3000        # REQUIRED_LOCAL / REQUIRED_PRODUCTION

# DATABASE
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DBNAME   # REQUIRED_LOCAL / REQUIRED_PRODUCTION

# AUTH
NEXTAUTH_SECRET=replace-with-32-plus-char-secret  # REQUIRED_LOCAL / REQUIRED_PRODUCTION
GOOGLE_CLIENT_ID=replace-me                       # OPTIONAL
GOOGLE_CLIENT_SECRET=replace-me                   # OPTIONAL

# AI
ANTHROPIC_API_KEY=replace-me                      # REQUIRED_PRODUCTION
OPENAI_API_KEY=replace-me                         # OPTIONAL BACKUP
```

### 6.3.2 `ENV_SETUP.md` rules

For every env variable, document the following in a table or bullet block:

```
VARIABLE NAME
- Why it exists
- Required or optional
- Local, production, or both
- Exact provider/source (Vercel, Supabase, Anthropic, Resend, Stripe, etc.)
- Exact place to get it (dashboard section, API keys page, project settings, OAuth screen, etc.)
- Expected format/example
- Any dependency it unlocks in the app
- What breaks if it is missing
```

The point is simple: **after the build is done, the founder should not have to reverse-engineer the stack to find secrets.**

### 6.3.3 `SETUP_CHECKLIST.md` rules

This file must provide an exact post-build launch sequence, for example:

1. Create Supabase project
2. Copy `DATABASE_URL` and anon/service keys
3. Create Anthropic API key
4. Create Vercel project and add envs
5. Run migrations
6. Seed demo data
7. Set `NEXT_PUBLIC_APP_URL`
8. Redeploy
9. Test landing, app, and demo routes

### 6.3.4 Codebase Requirements for Env Safety

The agent must build the codebase so env handoff is real, not theoretical:

- Centralize env parsing/validation in one file (`/lib/env.ts` or equivalent).
- Throw clear startup errors for missing required envs.
- Never hardcode secrets.
- Never scatter undocumented env lookups across the app.
- Optional integrations must be feature-flagged or guarded.
- The README must reference the env pack.

### 6.3.5 Founder Outcome

The final handoff standard is:

> Build once. Hand over the env pack. Add the real keys. Everything works.

### 6.4 File Structure — Complete Reference
```

### 6.4 File Structure — Complete Reference

```
/
├── /app
│   ├── layout.tsx                   ← Root layout (fonts, metadata, providers)
│   ├── page.tsx                     ← Redirect or landing page
│   │
│   ├── /(landing)                   ← LANDING PAGE (public)
│   │   ├── layout.tsx               ← Landing layout (navbar + footer)
│   │   ├── page.tsx                 ← Landing page (all sections)
│   │   └── /components
│   │       ├── Navbar.tsx
│   │       ├── Hero.tsx
│   │       ├── Features.tsx
│   │       ├── HowItWorks.tsx
│   │       ├── Pricing.tsx
│   │       ├── Testimonials.tsx
│   │       ├── FAQ.tsx
│   │       ├── CTA.tsx
│   │       └── Footer.tsx
│   │
│   ├── /(demo)                      ← INVESTOR DEMO (public)
│   │   └── /demo
│   │       ├── page.tsx             ← Demo interface
│   │       └── /components
│   │           ├── DemoInput.tsx
│   │           ├── DemoOutput.tsx
│   │           ├── ExamplePrompts.tsx
│   │           └── DemoMetrics.tsx
│   │
│   ├── /(auth)                      ← AUTH PAGES (public)
│   │   ├── /login/page.tsx
│   │   └── /signup/page.tsx
│   │
│   ├── /(app)                       ← CORE APP (protected)
│   │   ├── layout.tsx               ← App shell (sidebar + topbar)
│   │   ├── /dashboard/page.tsx      ← Home dashboard
│   │   ├── /[primary-feature]/
│   │   │   ├── page.tsx             ← Feature list/overview
│   │   │   └── /[id]/page.tsx       ← Individual item view
│   │   ├── /[secondary-feature]/
│   │   │   └── page.tsx
│   │   └── /settings/page.tsx
│   │
│   └── /api
│       ├── /auth/[...nextauth]/route.ts
│       ├── /ai/[feature]/route.ts   ← AI endpoints
│       ├── /demo/route.ts           ← Demo-specific AI endpoint (rate-limited)
│       └── /[crud-routes]/route.ts  ← CRUD for core entities
│
├── /components
│   ├── /ui                          ← Shared UI primitives (Button, Card, Input)
│   ├── /shared                      ← Shared components (Logo, ThemeToggle)
│   └── /[feature]                   ← Feature-specific components
│
├── /lib
│   ├── db.ts                        ← Database client
│   ├── ai.ts                        ← AI client initialization
│   ├── auth.ts                      ← Auth configuration
│   └── utils.ts                     ← Utility functions
│
├── /types
│   └── index.ts                     ← TypeScript types
│
├── /public
│   ├── /images                      ← Static images
│   └── favicon.ico
│
├── tailwind.config.ts               ← Vertical-specific theme
├── next.config.js
├── package.json
└── .env.local
```

---

## 7. VERTICAL-SPECIFIC DESIGN SYSTEMS

### 7.1 Tailwind Theme Configuration Template

```ts
// tailwind.config.ts — Agent MUST customize this per vertical

import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // AGENT: Replace these based on vertical classification from Section 2.3
        brand: {
          50:  '#REPLACE',  // lightest
          100: '#REPLACE',
          200: '#REPLACE',
          300: '#REPLACE',
          400: '#REPLACE',
          500: '#REPLACE',  // primary
          600: '#REPLACE',
          700: '#REPLACE',
          800: '#REPLACE',
          900: '#REPLACE',  // darkest
          950: '#REPLACE',
        },
        accent: {
          400: '#REPLACE',
          500: '#REPLACE',
          600: '#REPLACE',
        },
        surface: {
          DEFAULT: '#REPLACE',  // main background
          raised: '#REPLACE',   // card background
          overlay: '#REPLACE',  // modal/dropdown background
        }
      },
      fontFamily: {
        // AGENT: Replace based on vertical classification
        display: ['REPLACE_DISPLAY_FONT', 'serif'],
        body: ['REPLACE_BODY_FONT', 'sans-serif'],
        mono: ['REPLACE_MONO_FONT', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;
```

### 7.2 Google Fonts Loading Pattern

```tsx
// app/layout.tsx — Agent selects fonts per vertical
import { DISPLAY_FONT, BODY_FONT } from 'next/font/google';

const displayFont = DISPLAY_FONT({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const bodyFont = BODY_FONT({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

// Include Noto Sans Devanagari if Hindi/vernacular support needed:
// import { Noto_Sans_Devanagari } from 'next/font/google';
```

---

## 9. ANTI-PATTERNS: WHAT NOT TO DO

### 8.1 Landing Page Anti-Patterns

```
NEVER:
✗ Use the default Tailwind blue/indigo palette for every project
✗ Use Inter or system-ui as the primary font
✗ Put a generic gradient hero background
✗ Write "Welcome to [Product]" as the hero headline
✗ Use lorem ipsum or obviously placeholder text anywhere
✗ Show an empty app screenshot in the hero
✗ Include sections with no supporting data from research.md
✗ Make the Investor Demo link hard to find
✗ Use stock photos of generic diverse teams in an office
✗ Copy another SaaS landing page's exact structure section-by-section
✗ Put more than 3 CTAs in the hero
✗ Auto-play video with sound
✗ Use a chatbot widget on the landing page
✗ Make the mobile experience an afterthought
```

### 8.2 App Anti-Patterns

```
NEVER:
✗ Show an empty dashboard on first login (always seed data)
✗ Let AI API calls fail silently (always show error + retry)
✗ Expose API keys in client-side code
✗ Skip loading states (every async operation needs a skeleton/spinner)
✗ Use alert() or window.confirm() for interactions
✗ Leave console.log() statements in production code
✗ Hardcode user data or organization IDs
✗ Skip input validation on forms
✗ Use any AI model for demo without rate limiting
✗ Make the demo require signup/login
```

### 8.3 Investor Demo Anti-Patterns

```
NEVER:
✗ Pre-cache or fake AI responses (investors WILL try unexpected inputs)
✗ Show raw JSON as the AI output (always format beautifully)
✗ Let the demo break on edge cases (handle errors gracefully)
✗ Require login to try the demo
✗ Hide the AI model/tech stack being used
✗ Make the demo slow to load (investors have no patience)
✗ Forget mobile — investors check demos on phones during meetings
✗ Skip example prompts — investors don't know what to type
✗ Show "Coming Soon" or "Beta" badges on the demo page
✗ Let the user hit the rate limit on their first try (keep limits generous)
```

---

## EXECUTION ORDER — AI AGENT CHECKLIST

When an AI coding agent receives this file alongside project files, execute in this exact order:

```
STEP 1: ANALYZE (15 min)
  □ Read research.md → extract all data points per Section 2.1
  □ Read development.md → extract all tech specs per Section 2.2
  □ Read any other .md files provided → incorporate relevant context
  □ Classify vertical → lock design system per Section 2.3
  □ Select landing page sections → pick 7-10 from Section 3.2 library
  □ Identify demo input type → per Section 5.2
  □ Document all decisions before writing code

STEP 2: SCAFFOLD (15 min)
  □ Initialize Next.js project with TypeScript + Tailwind
  □ Configure tailwind.config.ts with vertical-specific theme
  □ Set up fonts (Google Fonts via next/font)
  □ Create file structure per Section 6.3
  □ Install dependencies: framer-motion, lucide-react, @ai-sdk/anthropic
  □ Set up environment variables template

STEP 3: BUILD CORE APP (2-3 hours)
  □ Database schema + migrations
  □ Auth setup (login/signup/protected routes)
  □ App shell (sidebar + topbar layout)
  □ Dashboard with seed data
  □ Primary feature — complete implementation with AI integration
  □ Secondary features — functional stubs with realistic UI
  □ AI API routes with domain-specific prompts
  □ All CRUD operations for core entity

STEP 4: BUILD LANDING PAGE (1-2 hours)
  □ Navbar with all links including Investor Demo
  □ Hero section (vertical-appropriate style from Section 3.2)
  □ All selected sections with real content from research.md
  □ Pricing section with real tiers
  □ Footer with all required links
  □ Responsive check at 375px, 768px, 1280px
  □ Scroll animations and hover transitions
  □ Product screenshots or mockup components from actual app

STEP 5: BUILD INVESTOR DEMO (1 hour)
  □ Demo page layout (input/output panels)
  □ Demo AI API route with rate limiting
  □ Streaming response implementation
  □ Example prompts (3-5, domain-specific, designed to impress)
  □ Response formatting (markdown rendering, structured cards, highlights)
  □ Metrics display (latency, tokens, model)
  □ Rate limit UI (counter + post-limit CTA)
  □ Mobile responsive

STEP 6: POLISH & DEPLOY (30 min)
  □ Run through Pre-Launch Checklist (Section 6.1)
  □ Fix any broken states or missing hover effects
  □ Verify all AI calls work with real inputs
  □ Deploy to Vercel
  □ Connect domain
  □ Final mobile check on all three pages

STEP 7: CREATE THE HANDOFF PACK (15 min)
  □ Generate `.env.example` with every required variable and placeholder values
  □ Generate `ENV_SETUP.md` explaining every env, where to get it, and whether it is required for local/dev/prod
  □ Generate `SETUP_CHECKLIST.md` with exact post-build steps for the founder/operator
  □ Mark optional integrations clearly so nothing blocks launch unnecessarily
  □ Confirm that once real envs are added, the app runs without code changes
  □ SHIP IT
```

---

## FINAL NOTE TO THE AI AGENT

You are not building a template. You are building a PRODUCT.

Every decision — from the color of the CTA button to the example prompts in the demo — should trace back to something in the research.md or development.md files. If you can't justify a design or feature choice by pointing to the research, question whether it belongs.

The investor who sees this product should think: "This founder understands the market deeply, built something that works, and can execute at speed."

That's the bar. Meet it.
