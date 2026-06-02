import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

const styles = {
  muted: "bg-background border border-border text-muted",
  accent: "bg-accent/15 text-accent border border-accent/30",
  success: "bg-success/10 text-success border border-success/20",
  danger: "bg-danger/10 text-danger border border-danger/20",
};

export default function Badge({
  children,
  variant = "muted",
  className,
}: {
  children: ReactNode;
  variant?: keyof typeof styles;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold", styles[variant], className)}>
      {children}
    </span>
  );
}
