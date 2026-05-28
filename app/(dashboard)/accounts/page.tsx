import { MailPlus, RefreshCw } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function AccountsPage() {
  return (
    <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
      <Card>
        <MailPlus className="text-ledger-600" />
        <h2 className="mt-6 text-2xl font-semibold">Connect Gmail</h2>
        <p className="mt-3 text-sm leading-6 text-graphite-600">
          MVP uses Google test-user OAuth with the read-only Gmail scope. Production launch needs Google verification before public users can connect.
        </p>
        <ButtonLink href="/api/gmail/connect" className="mt-6" variant="accent">Connect Gmail</ButtonLink>
      </Card>
      <Card>
        <RefreshCw className="text-ledger-600" />
        <h2 className="mt-6 text-2xl font-semibold">Sync status</h2>
        <p className="mt-3 text-sm text-graphite-600">No live account connected yet. Seeded dashboard data keeps the product usable locally.</p>
      </Card>
    </div>
  );
}
