import { Card } from "@/components/ui/card";
import { getDashboardStats } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export default function ReportsPage() {
  const stats = getDashboardStats();

  return (
    <Card className="max-w-3xl">
      <h2 className="text-2xl font-semibold">May 2026 report</h2>
      <p className="mt-3 text-graphite-600">A clean monthly summary for review before sending to your CA.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-[8px] bg-graphite-50 p-4"><p className="text-sm text-graphite-500">Spent</p><p className="mt-2 text-xl font-semibold">{formatCurrency(stats.totalSpent)}</p></div>
        <div className="rounded-[8px] bg-graphite-50 p-4"><p className="text-sm text-graphite-500">Received</p><p className="mt-2 text-xl font-semibold">{formatCurrency(stats.totalReceived)}</p></div>
        <div className="rounded-[8px] bg-graphite-50 p-4"><p className="text-sm text-graphite-500">Net</p><p className="mt-2 text-xl font-semibold">{formatCurrency(stats.netFlow)}</p></div>
      </div>
    </Card>
  );
}
