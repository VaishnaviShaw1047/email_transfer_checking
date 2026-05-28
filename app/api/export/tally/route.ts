import { NextResponse } from "next/server";
import { sampleTransactions } from "@/lib/data";
import { transactionsToTallyXml } from "@/lib/export";

export async function GET() {
  return new NextResponse(transactionsToTallyXml(sampleTransactions), {
    headers: {
      "content-type": "application/xml; charset=utf-8",
      "content-disposition": "attachment; filename=inboxledger-tally.xml"
    }
  });
}
