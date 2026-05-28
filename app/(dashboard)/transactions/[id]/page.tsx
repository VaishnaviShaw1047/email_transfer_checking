import { notFound } from "next/navigation";
import { Card } from "@/components/ui/card";
import { sampleTransactions } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function TransactionDetailPage({ params }: { params: { id: string } }) {
  const transaction = sampleTransactions.find((item) => item.id === params.id);
  if (!transaction) notFound();

  return (
    <Card className="max-w-3xl">
      <p className="text-sm font-semibold text-ledger-700">{transaction.source}</p>
      <h2 className="mt-2 text-3xl font-semibold">{transaction.merchant_name}</h2>
      <p className="mt-4 text-5xl font-semibold">{formatCurrency(transaction.amount)}</p>
      <dl className="mt-8 grid gap-4 sm:grid-cols-2">
        {[
          ["Date", formatDate(transaction.transaction_date)],
          ["Type", transaction.transaction_type],
          ["Category", transaction.category],
          ["Payment method", transaction.payment_method],
          ["Reference", transaction.reference_number || "Not found"],
          ["Parser confidence", `${Math.round(transaction.parser_confidence * 100)}%`],
          ["GST applicable", transaction.is_gst_applicable ? "Yes" : "No"],
          ["Verified", transaction.is_verified ? "Yes" : "Needs review"]
        ].map(([label, value]) => (
          <div key={label} className="rounded-[8px] bg-graphite-50 p-4">
            <dt className="text-sm text-graphite-500">{label}</dt>
            <dd className="mt-1 font-semibold capitalize">{value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
