import { FileDown } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function ExportPage() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {[
        ["CSV", "/api/export/csv", "Universal spreadsheet export."],
        ["Excel", "/api/export/excel", "XLSX workbook for review."],
        ["Tally XML", "/api/export/tally", "Tally Prime-compatible vouchers."]
      ].map(([name, href, body]) => (
        <Card key={name}>
          <FileDown className="text-ledger-600" />
          <h2 className="mt-6 text-2xl font-semibold">{name}</h2>
          <p className="mt-3 text-sm text-graphite-600">{body}</p>
          <ButtonLink className="mt-6" href={href} variant="outline">Download</ButtonLink>
        </Card>
      ))}
    </div>
  );
}
