import React from "react";
import { cn } from "@/lib/utils/helpers";

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number; // 0 to 100
  color?: "purple" | "cyan" | "blue" | "gradient";
}

export function Progress({
  value,
  color = "gradient",
  className,
  ...props
}: ProgressProps) {
  const roundedValue = Math.min(Math.max(0, value), 100);

  const colors = {
    purple: "bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]",
    cyan: "bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]",
    blue: "bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]",
    gradient: "bg-gradient-to-r from-purple-500 to-cyan-500 shadow-[0_0_15px_rgba(168,85,247,0.3)]",
  };

  return (
    <div
      className={cn("w-full h-2 rounded-full bg-white/10 overflow-hidden border border-white/5", className)}
      {...props}
    >
      <div
        className={cn("h-full transition-all duration-500 ease-out rounded-full", colors[color])}
        style={{ width: `${roundedValue}%` }}
      />
    </div>
  );
}
