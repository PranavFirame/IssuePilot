import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?:
    | "default"
    | "secondary"
    | "outline"
    | "success"
    | "warning"
    | "destructive"
    | "indigo"
    | "purple";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-[-0.005em] transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        {
          "bg-primary/10 text-[#0066CC] border border-primary/20": variant === "default",
          "bg-black/[0.05] text-foreground/80 border border-black/[0.06]": variant === "secondary",
          "border border-black/[0.1] bg-white text-foreground": variant === "outline",
          "bg-[#34C759]/12 text-[#1E7E34] border border-[#34C759]/25":
            variant === "success",
          "bg-[#FF9500]/12 text-[#B25E00] border border-[#FF9500]/25":
            variant === "warning",
          "bg-[#FF3B30]/12 text-[#C41E14] border border-[#FF3B30]/25":
            variant === "destructive",
          "bg-[#5856D6]/12 text-[#4340B8] border border-[#5856D6]/25":
            variant === "indigo",
          "bg-[#AF52DE]/12 text-[#8933B5] border border-[#AF52DE]/25":
            variant === "purple",
        },
        className
      )}
      {...props}
    />
  );
}
