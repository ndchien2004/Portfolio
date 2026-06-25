import { cn } from "@/lib/utils";

type PanelProps = {
  id: string;
  children: React.ReactNode;
  /** Allow the panel to be wider than the viewport (e.g. the timeline). */
  wide?: boolean;
  /** Remove inner padding/centering so the child controls the full frame. */
  bleed?: boolean;
  className?: string;
  /** Extra classes for the centered inner wrapper. */
  innerClassName?: string;
};

/**
 * One "page" of the deck. The deck root toggles `.deck--horizontal` /
 * `.deck--vertical`, and the CSS for those classes sizes this panel — so the
 * same markup is a full-screen horizontal slide on desktop and a normal
 * vertical section on mobile.
 */
export function Panel({ id, children, wide, bleed, className, innerClassName }: PanelProps) {
  return (
    <section
      id={id}
      data-panel
      data-wide={wide ? "" : undefined}
      className={cn("deck-panel", className)}
    >
      {bleed ? (
        <div className={cn("relative h-full w-full", innerClassName)}>{children}</div>
      ) : (
        <div className={cn("deck-panel-inner", innerClassName)}>{children}</div>
      )}
    </section>
  );
}
