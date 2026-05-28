import { NextResponse } from "next/server";
import { sampleTransactions } from "@/lib/data";

export async function GET() {
  return NextResponse.json({ transactions: sampleTransactions, total: sampleTransactions.length });
}
