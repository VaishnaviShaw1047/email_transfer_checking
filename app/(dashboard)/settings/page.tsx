import { Card } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card>
        <h2 className="text-2xl font-semibold">Billing</h2>
        <p className="mt-3 text-sm text-graphite-600">Razorpay subscription activation is env-gated for production.</p>
      </Card>
      <Card>
        <h2 className="text-2xl font-semibold">WhatsApp digest</h2>
        <p className="mt-3 text-sm text-graphite-600">Gupshup weekly digest is configured as an optional integration.</p>
      </Card>
    </div>
  );
}
