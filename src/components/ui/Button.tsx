import * as React from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-foreground text-background hover:bg-foreground/90 shadow-sm",
  secondary:
    "bg-card text-foreground border border-border hover:bg-muted",
  outline:
    "border border-border text-foreground hover:bg-muted/60",
  ghost: "text-muted-foreground hover:text-foreground hover:bg-muted/50",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-14 px-8 text-base",
};

type ButtonBaseProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
};

const baseClass =
  "group inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-all duration-300 ease-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 will-change-transform active:scale-[0.98]";

export const Button = React.forwardRef<
  HTMLButtonElement,
  ButtonBaseProps & React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ variant = "primary", size = "md", className, children, ...props }, ref) => (
  <button ref={ref} className={cn(baseClass, variants[variant], sizes[size], className)} {...props}>
    {children}
  </button>
));
Button.displayName = "Button";

export const ButtonLink = React.forwardRef<
  HTMLAnchorElement,
  ButtonBaseProps & React.AnchorHTMLAttributes<HTMLAnchorElement>
>(({ variant = "primary", size = "md", className, children, ...props }, ref) => (
  <a ref={ref} className={cn(baseClass, variants[variant], sizes[size], className)} {...props}>
    {children}
  </a>
));
ButtonLink.displayName = "ButtonLink";
