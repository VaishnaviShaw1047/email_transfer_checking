import { NextResponse } from "next/server";
import { sampleTransactions } from "@/lib/data";
import { transactionsToXlsx } from "@/lib/export";

export async function GET() {
  const workbook = await transactionsToXlsx(sampleTransactions);
  return new NextResponse(new Uint8Array(workbook), {
    headers: {
      "content-type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "content-disposition": "attachment; filename=inboxledger-export.xlsx"
    }
  });
}
