"use client";

import { UserButton } from "@clerk/nextjs";
import { BarChart3, CreditCard, FileDown, Home, Mail, Settings, Tags } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/logo";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/transactions", label: "Transactions", icon: CreditCard },
  { href: "/accounts", label: "Accounts", icon: Mail },
  { href: "/categories", label: "Categories", icon: Tags },
  { href: "/reports", label: "Reports", icon: BarChart3 },
  { href: "/export", label: "Export", icon: FileDown },
  { href: "/settings", label: "Settings", icon: Settings }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hasClerk = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

  return (
    <div className="min-h-screen bg-graphite-50 text-graphite-950">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-graphite-200 bg-white px-4 py-5 lg:block">
        <Logo />
        <nav className="mt-10 space-y-1">
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-3 rounded-[8px] px-3 py-3 text-sm font-semibold transition",
                  active ? "bg-graphite-950 text-white" : "text-graphite-600 hover:bg-graphite-100 hover:text-graphite-950"
                )}
              >
                <Icon size={18} />
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="absolute inset-x-4 bottom-5 rounded-[8px] bg-ledger-50 p-4 text-sm text-ledger-800">
          <p className="font-semibold">Free plan</p>
          <p className="mt-1">163 of 200 transactions used this month.</p>
        </div>
      </aside>
      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-graphite-200 bg-graphite-50/85 px-4 backdrop-blur-xl sm:px-6">
          <div>
            <p className="text-sm font-semibold text-graphite-500">InboxLedger</p>
            <h1 className="text-lg font-semibold">Your inbox, your ledger</h1>
          </div>
          {hasClerk ? (
            <UserButton afterSignOutUrl="/" />
          ) : (
            <div className="rounded-full bg-graphite-200 px-3 py-2 text-xs font-semibold text-graphite-600">Local MVP</div>
          )}
        </header>
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">{children}</main>
      </div>
    </div>
  );
}
