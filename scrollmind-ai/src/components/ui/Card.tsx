import React from "react";
import { cn } from "@/lib/utils/helpers";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "glass" | "bordered";
  hoverable?: boolean;
}

export function Card({
  variant = "glass",
  hoverable = true,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl transition-all duration-300",
        variant === "glass" && "bg-glass-card",
        variant === "default" && "bg-white/80 border border-slate-200",
        variant === "bordered" && "border border-slate-200 bg-white/60",
        hoverable && "hover:border-indigo-300/50 hover:shadow-[0_8px_30px_rgba(99,102,241,0.12)] hover:-translate-y-0.5",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("p-6 pb-4 border-b border-indigo-100/80", className)} {...props}>
      {children}
    </div>
  );
}

export function CardContent({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("p-6", className)} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("p-6 pt-4 border-t border-indigo-100/80", className)} {...props}>
      {children}
    </div>
  );
}
