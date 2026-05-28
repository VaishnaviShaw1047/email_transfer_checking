import { google } from "googleapis";
import { env, requireEnv } from "@/lib/env";

export const GMAIL_SCOPES = ["https://www.googleapis.com/auth/gmail.readonly", "https://www.googleapis.com/auth/userinfo.email"];

export const FINANCIAL_EMAIL_QUERY = [
  "from:alerts@hdfcbank.net",
  "from:noreply@phonepe.com",
  "from:googlepay-noreply@google.com",
  "from:donotreply@paytm.com",
  "from:order-update@amazon.in",
  "from:noreply@swiggy.in",
  "from:no-reply@zomato.com",
  "subject:\"transaction alert\"",
  "subject:\"payment successful\"",
  "subject:\"debit alert\"",
  "subject:\"credit alert\"",
  "subject:\"UPI transaction\""
].join(" OR ");

export function getOAuthClient() {
  return new google.auth.OAuth2(
    requireEnv("GOOGLE_CLIENT_ID"),
    requireEnv("GOOGLE_CLIENT_SECRET"),
    `${env.NEXT_PUBLIC_APP_URL}/api/gmail/callback`
  );
}
