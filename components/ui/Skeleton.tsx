// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { cn } from "@/lib/cn";

export function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("shimmer rounded-xl bg-white/5", className)}
      {...props}
    />
  );
}
