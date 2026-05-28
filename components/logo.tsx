import { MailCheck } from "lucide-react";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="inline-flex items-center gap-2 font-display text-lg font-semibold tracking-normal text-graphite-950">
      <span className="grid size-9 place-items-center rounded-[8px] bg-graphite-950 text-ledger-300">
        <MailCheck size={19} />
      </span>
      InboxLedger
    </Link>
  );
}
