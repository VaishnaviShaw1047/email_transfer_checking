import { NextResponse } from "next/server";
import { getOAuthClient } from "@/lib/gmail/client";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  if (!code) return NextResponse.json({ error: "Missing Google OAuth code" }, { status: 400 });

  const client = getOAuthClient();
  const { tokens } = await client.getToken(code);

  // Persistence is intentionally env-gated. Once Supabase keys are present, store encrypted tokens in email_accounts.
  return NextResponse.redirect(new URL(`/accounts?connected=gmail&expiry=${tokens.expiry_date || ""}`, url.origin));
}
