import ExcelJS from "exceljs";
import type { Transaction } from "@/lib/types";

export function transactionsToCsv(transactions: Transaction[]) {
  const headers = ["date", "merchant", "type", "amount", "category", "source", "payment_method", "confidence"];
  const rows = transactions.map((transaction) => [
    transaction.transaction_date,
    transaction.merchant_name,
    transaction.transaction_type,
    transaction.amount,
    transaction.category,
    transaction.source,
    transaction.payment_method,
    transaction.parser_confidence
  ]);
  return [headers, ...rows].map((row) => row.map((cell) => `"${String(cell).replace(/"/g, "\"\"")}"`).join(",")).join("\n");
}

export async function transactionsToXlsx(transactions: Transaction[]) {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Transactions");
  worksheet.columns = [
    { header: "Date", key: "transaction_date", width: 24 },
    { header: "Merchant", key: "merchant_name", width: 24 },
    { header: "Type", key: "transaction_type", width: 14 },
    { header: "Amount", key: "amount", width: 14 },
    { header: "Category", key: "category", width: 20 },
    { header: "Source", key: "source", width: 18 },
    { header: "Payment Method", key: "payment_method", width: 18 },
    { header: "Confidence", key: "parser_confidence", width: 14 }
  ];
  transactions.forEach((transaction) => worksheet.addRow(transaction));
  worksheet.getRow(1).font = { bold: true };
  const buffer = await workbook.xlsx.writeBuffer();
  return Buffer.from(buffer);
}

export function transactionsToTallyXml(transactions: Transaction[]) {
  const vouchers = transactions
    .map((transaction) => {
      const date = transaction.transaction_date.slice(0, 10).replace(/-/g, "");
      const amount = transaction.transaction_type === "debit" ? transaction.amount : -transaction.amount;
      return `
        <VOUCHER>
          <DATE>${date}</DATE>
          <VOUCHERTYPENAME>${transaction.transaction_type === "credit" ? "Receipt" : "Payment"}</VOUCHERTYPENAME>
          <NARRATION>${escapeXml(`${transaction.merchant_name} - ${transaction.description}`)}</NARRATION>
          <ALLLEDGERENTRIESLIST>
            <LEDGERNAME>${escapeXml(transaction.category)}</LEDGERNAME>
            <AMOUNT>${amount}</AMOUNT>
          </ALLLEDGERENTRIESLIST>
        </VOUCHER>`;
    })
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<ENVELOPE>
  <HEADER><TALLYREQUEST>Import Data</TALLYREQUEST></HEADER>
  <BODY>
    <IMPORTDATA>
      <REQUESTDESC><REPORTNAME>Vouchers</REPORTNAME></REQUESTDESC>
      <REQUESTDATA>${vouchers}</REQUESTDATA>
    </IMPORTDATA>
  </BODY>
</ENVELOPE>`;
}

function escapeXml(value: string) {
  return value.replace(/[<>&'"]/g, (char) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", "\"": "&quot;" })[char] || char);
}
