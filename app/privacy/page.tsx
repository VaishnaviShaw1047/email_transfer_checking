export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="font-display text-4xl font-semibold">Privacy Policy</h1>
      <p className="mt-6 leading-7 text-graphite-600">
        InboxLedger requests read-only Gmail access only to detect financial transaction emails. The MVP stores extracted transaction fields, encrypted OAuth tokens, and account metadata. It does not store full raw email bodies.
      </p>
    </main>
  );
}
