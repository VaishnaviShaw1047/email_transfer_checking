import Link from "next/link";
import { Card } from "@/components/ui/card";
import { sampleTransactions } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function TransactionsPage() {
  return (
    <Card>
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-semibold">Transactions</h2>
          <p className="text-sm text-graphite-500">Review parsed results, confidence, GST flags, and categories.</p>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="border-b border-graphite-200 text-graphite-500">
            <tr>
              <th className="py-3">Merchant</th>
              <th>Date</th>
              <th>Category</th>
              <th>Source</th>
              <th>Confidence</th>
              <th className="text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {sampleTransactions.map((transaction) => (
              <tr key={transaction.id} className="border-b border-graphite-100">
                <td className="py-4 font-semibold">
                  <Link href={`/transactions/${transaction.id}`}>{transaction.merchant_name}</Link>
                </td>
                <td>{formatDate(transaction.transaction_date)}</td>
                <td>{transaction.category.replace("_", " ")}</td>
                <td>{transaction.source}</td>
                <td>{Math.round(transaction.parser_confidence * 100)}%</td>
                <td className={transaction.transaction_type === "credit" ? "text-right font-semibold text-ledger-700" : "text-right font-semibold"}>
                  {transaction.transaction_type === "credit" ? "+" : "-"}{formatCurrency(transaction.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
