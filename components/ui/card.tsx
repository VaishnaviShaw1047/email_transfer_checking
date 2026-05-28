import { cn } from "@/lib/utils";

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("rounded-[8px] border border-graphite-200 bg-white p-5 shadow-sm", className)} {...props} />;
}
