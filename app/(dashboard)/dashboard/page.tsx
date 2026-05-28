import { Activity, ArrowUpRight, IndianRupee, ReceiptText } from "lucide-react";
import { Card } from "@/components/ui/card";
import { categories, getDashboardStats, sampleTransactions } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { SpendingChart } from "@/components/spending-chart";

export default function DashboardPage() {
  const stats = getDashboardStats();
  const categoryRows = categories
    .map((category) => ({
      ...category,
      value: sampleTransactions.filter((transaction) => transaction.category === category.slug).reduce((sum, item) => sum + item.amount, 0)
    }))
    .filter((category) => category.value > 0);

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-4">
        {[
          ["Spent", formatCurrency(stats.totalSpent), IndianRupee],
          ["Received", formatCurrency(stats.totalReceived), ArrowUpRight],
          ["Net flow", formatCurrency(stats.netFlow), Activity],
          ["Transactions", String(stats.transactionCount), ReceiptText]
        ].map(([label, value, Icon]) => (
          <Card key={label as string}>
            <Icon className="text-ledger-600" size={22} />
            <p className="mt-5 text-sm font-semibold text-graphite-500">{label as string}</p>
            <p className="mt-2 text-2xl font-semibold">{value as string}</p>
          </Card>
        ))}
      </section>
      <section className="grid gap-4 lg:grid-cols-[1.4fr_0.8fr]">
        <Card>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Monthly spend trend</h2>
              <p className="text-sm text-graphite-500">Seeded demo data until Gmail sync is connected.</p>
            </div>
          </div>
          <SpendingChart />
        </Card>
        <Card>
          <h2 className="text-xl font-semibold">Category breakdown</h2>
          <div className="mt-6 space-y-4">
            {categoryRows.map((category) => (
              <div key={category.slug}>
                <div className="flex justify-between text-sm">
                  <span>{category.label}</span>
                  <span className="font-semibold">{formatCurrency(category.value)}</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-graphite-100">
                  <div className="h-2 rounded-full" style={{ width: `${Math.min(100, category.value / 75)}%`, backgroundColor: category.color }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </div>
  );
}
