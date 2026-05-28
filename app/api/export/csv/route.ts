import { NextResponse } from "next/server";
import { sampleTransactions } from "@/lib/data";
import { transactionsToCsv } from "@/lib/export";

export async function GET() {
  return new NextResponse(transactionsToCsv(sampleTransactions), {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": "attachment; filename=inboxledger-export.csv"
    }
  });
}
