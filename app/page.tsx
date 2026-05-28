import Image from "next/image";
import { ArrowRight, Building2, Check, FileSpreadsheet, LockKeyhole, MailCheck, ReceiptText, ShieldCheck, Sparkles } from "lucide-react";
import { Logo } from "@/components/logo";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MotionSection } from "@/components/landing/motion-section";

const sources = ["PhonePe", "Google Pay", "Paytm", "HDFC", "ICICI", "SBI", "Axis", "Amazon", "Flipkart", "Swiggy", "Zomato", "Airtel"];

const features = [
  { title: "Auto-sync", body: "InboxLedger scans financial emails every 6 hours and keeps the ledger fresh.", Icon: MailCheck },
  { title: "Smart categories", body: "Indian merchant recognition maps Swiggy, Ola, Netflix, Airtel, and more.", Icon: Sparkles },
  { title: "GST tagging", body: "Business expenses with tax signals are flagged for ITR and CA review.", Icon: ReceiptText },
  { title: "Tally export", body: "Download CSV, Excel, or Tally Prime-compatible XML without cleanup.", Icon: FileSpreadsheet }
];

const prices = [
  ["Free", "INR 0", "1 Gmail account, last 90 days, 200 transactions/month, CSV export"],
  ["Pro", "INR 399/mo", "Unlimited Gmail accounts, full history, GST tagging, Tally XML, WhatsApp digest"],
  ["Business", "INR 999/mo", "Unlimited transactions, 5 seats, custom categories, API access, onboarding"],
  ["CA White-label", "INR 2,999/mo", "Manage 50 client inboxes, branded portal, bulk export, SLA support"]
];

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-graphite-50 text-graphite-950">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/20 bg-graphite-50/78 backdrop-blur-2xl">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Logo />
          <div className="hidden items-center gap-8 text-sm font-medium text-graphite-600 md:flex">
            <a href="#how">How it works</a>
            <a href="#pricing">Pricing</a>
            <a href="#security">Security</a>
            <a href="#ca">For CA firms</a>
          </div>
          <ButtonLink href="/dashboard" variant="accent">
            Connect Gmail <ArrowRight size={16} />
          </ButtonLink>
        </nav>
      </header>

      <section className="relative min-h-[92vh] pt-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(23,184,119,0.18),transparent_35%),linear-gradient(180deg,#f7f7f5_0%,#e7e7e2_100%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="max-w-2xl">
            <p className="mb-5 inline-flex rounded-full border border-graphite-200 bg-white px-4 py-2 text-sm font-semibold text-ledger-800">
              Built for Indian freelancers, SMBs, and CA firms
            </p>
            <h1 className="font-display text-5xl font-semibold leading-[1.02] tracking-normal text-graphite-950 sm:text-7xl">
              Your inbox already has your entire financial life.
              <span className="block text-ledger-600">We just read it.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-graphite-600">
              Connect Gmail in 60 seconds. InboxLedger extracts UPI transfers, bank debits, card charges, and shopping receipts into a clean financial dashboard.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/dashboard" variant="accent">
                Connect Gmail free <ArrowRight size={16} />
              </ButtonLink>
              <ButtonLink href="#how" variant="outline">
                See how it works
              </ButtonLink>
            </div>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-graphite-600">
              <span className="inline-flex items-center gap-2"><LockKeyhole size={16} /> Read-only access</span>
              <span className="inline-flex items-center gap-2"><ShieldCheck size={16} /> No raw email storage</span>
              <span className="inline-flex items-center gap-2"><Check size={16} /> Cancel anytime</span>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-6 rounded-full bg-ledger-500/20 blur-3xl" />
            <Image
              src="/images/inboxledger-hero.png"
              alt="InboxLedger dashboard visual"
              width={1200}
              height={900}
              priority
              className="relative rounded-[24px] shadow-panel"
            />
          </div>
        </div>
      </section>

      <MotionSection className="border-y border-graphite-200 bg-white py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 text-sm font-semibold text-graphite-500 sm:px-6 lg:px-8">
          {sources.map((source) => <span key={source}>{source}</span>)}
        </div>
      </MotionSection>

      <MotionSection className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8" id="how">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="font-semibold text-ledger-700">The workflow</p>
            <h2 className="mt-3 font-display text-4xl font-semibold">Three steps to a complete financial picture.</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {["Connect Gmail with read-only OAuth", "Parse transaction emails with templates + AI", "Review, filter, and export your ledger"].map((step, index) => (
              <Card key={step} className="bg-graphite-950 text-white">
                <span className="font-mono text-sm text-ledger-300">0{index + 1}</span>
                <p className="mt-8 text-lg font-semibold">{step}</p>
              </Card>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="bg-graphite-950 py-24 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="font-semibold text-ledger-300">The problem today</p>
            <h2 className="mt-3 font-display text-4xl font-semibold">Your money is split across inbox alerts, UPI apps, cards, and shopping receipts.</h2>
          </div>
          <div className="grid gap-3 text-graphite-100">
            {["UPI apps only show their own history.", "Bank PDFs lose merchant context.", "GST expenses are missed during tax filing.", "CA teams waste hours copying data into Tally."].map((item) => (
              <div key={item} className="rounded-[8px] border border-white/10 bg-white/5 p-4">{item}</div>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="font-semibold text-ledger-700">Core MVP</p>
          <h2 className="mt-3 font-display text-4xl font-semibold">Everything needed to turn email receipts into books.</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {features.map(({ title, body, Icon }) => (
            <Card key={title} className="min-h-60">
              <Icon className="text-ledger-600" size={26} />
              <h3 className="mt-8 text-xl font-semibold">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-graphite-600">{body}</p>
            </Card>
          ))}
        </div>
      </MotionSection>

      <MotionSection className="bg-white py-24" id="pricing">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="font-semibold text-ledger-700">Pricing</p>
              <h2 className="mt-3 font-display text-4xl font-semibold">Start free. Upgrade when the ledger pays for itself.</h2>
            </div>
          </div>
          <div className="grid gap-4 lg:grid-cols-4">
            {prices.map(([name, price, body], index) => (
              <Card key={name} className={index === 1 ? "border-ledger-500 bg-ledger-50 shadow-glow" : ""}>
                <h3 className="text-xl font-semibold">{name}</h3>
                <p className="mt-4 text-3xl font-semibold">{price}</p>
                <p className="mt-5 text-sm leading-6 text-graphite-600">{body}</p>
              </Card>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="mx-auto grid max-w-7xl gap-8 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:px-8" id="ca">
        <Card className="bg-graphite-950 p-8 text-white">
          <Building2 className="text-ledger-300" />
          <h2 className="mt-8 font-display text-4xl font-semibold">CA firms: stop doing INR 500/hr work for INR 50/hr.</h2>
          <p className="mt-5 leading-7 text-graphite-100">Automate client inbox extraction, review exceptions, and export clean Tally-ready data in minutes instead of hours.</p>
        </Card>
        <Card className="p-8">
          <p className="text-sm font-semibold text-ledger-700">ROI example</p>
          <p className="mt-5 text-5xl font-semibold">INR 42,000</p>
          <p className="mt-3 text-graphite-600">Estimated monthly staff cost saved for a 30-client CA practice.</p>
        </Card>
      </MotionSection>

      <MotionSection className="bg-graphite-950 py-24 text-white" id="security">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-semibold text-ledger-300">Security</p>
            <h2 className="mt-3 font-display text-4xl font-semibold">Your financial data stays yours.</h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-4">
            {["Read-only Gmail access", "AES-GCM token encryption", "No raw email body storage", "India-region Supabase target"].map((item) => (
              <div key={item} className="rounded-[8px] border border-white/10 bg-white/5 p-5 text-sm text-graphite-100">{item}</div>
            ))}
          </div>
        </div>
      </MotionSection>

      <footer className="bg-graphite-50 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <Logo />
            <p className="mt-4 max-w-md text-sm text-graphite-600">Your inbox, your ledger. Built for India-first money workflows.</p>
          </div>
          <div className="flex gap-5 text-sm text-graphite-600">
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="/dashboard">Dashboard</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
