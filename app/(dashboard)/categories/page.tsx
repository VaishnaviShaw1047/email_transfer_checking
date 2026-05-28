import { Card } from "@/components/ui/card";
import { categories } from "@/lib/data";

export default function CategoriesPage() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {categories.map((category) => (
        <Card key={category.slug}>
          <div className="size-3 rounded-full" style={{ backgroundColor: category.color }} />
          <h2 className="mt-5 text-xl font-semibold">{category.label}</h2>
          <p className="mt-2 text-sm text-graphite-500">{category.slug}</p>
        </Card>
      ))}
    </div>
  );
}
