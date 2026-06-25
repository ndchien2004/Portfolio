import { cn } from "@/lib/utils";

/** Small pill used for tech tags and labels. */
export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur-sm transition-colors hover:border-accent/50 hover:text-foreground",
        className
      )}
    >
      {children}
    </span>
  );
}
