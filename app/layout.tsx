import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const bodyFont = Geist({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
});

const monoFont = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  title: "InboxLedger - Your inbox, your ledger",
  description:
    "Connect Gmail and auto-extract UPI, bank, credit card, and shopping transactions into a clean financial dashboard for India.",
  openGraph: {
    title: "InboxLedger",
    description: "Your inbox already has your financial life. InboxLedger organizes it.",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const publishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  const body = (
    <html lang="en" suppressHydrationWarning>
      <body className={`${bodyFont.variable} ${monoFont.variable} antialiased`}>{children}</body>
    </html>
  );

  if (!publishableKey) return body;

  return (
    <ClerkProvider publishableKey={publishableKey}>
      {body}
    </ClerkProvider>
  );
}
