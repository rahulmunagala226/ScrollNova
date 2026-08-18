import React from "react";
import { cn } from "@/lib/utils/helpers";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "primary" | "secondary" | "purple" | "cyan" | "success" | "warning";
}

export function Badge({
  variant = "primary",
  className,
  children,
  ...props
}: BadgeProps) {
  const baseStyles = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border";

  const variants = {
    primary:   "bg-indigo-50 border-indigo-200 text-indigo-700",
    secondary: "bg-slate-100 border-slate-200 text-slate-600",
    purple:    "bg-violet-50 border-violet-200 text-violet-700 shadow-[0_0_8px_rgba(124,58,237,0.08)]",
    cyan:      "bg-cyan-50 border-cyan-200 text-cyan-700 shadow-[0_0_8px_rgba(8,145,178,0.08)]",
    success:   "bg-emerald-50 border-emerald-200 text-emerald-700",
    warning:   "bg-amber-50 border-amber-200 text-amber-700",
  };

  return (
    <span className={cn(baseStyles, variants[variant], className)} {...props}>
      {children}
    </span>
  );
}
