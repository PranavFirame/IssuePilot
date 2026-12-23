import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "outline" | "ghost" | "destructive" | "subtle" | "glass";
  size?: "default" | "sm" | "lg" | "icon";
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", isLoading, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          "inline-flex items-center justify-center font-medium cursor-pointer transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/20 disabled:pointer-events-none disabled:opacity-45 select-none tracking-[-0.01em] active:scale-[0.96]",
          {
            "bg-primary text-primary-foreground hover:bg-[#0077ED] shadow-[0_1px_2px_rgba(0,113,227,0.28)] hover:shadow-[0_4px_12px_rgba(0,113,227,0.3)] hover:-translate-y-[0.5px] active:translate-y-0":
              variant === "default",
            "bg-black/[0.05] text-foreground hover:bg-black/[0.09]":
              variant === "secondary",
            "border border-black/[0.1] bg-white hover:bg-[#FAFAFC] hover:border-black/[0.18] text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-[0_3px_10px_rgba(0,0,0,0.06)] hover:-translate-y-[0.5px] active:translate-y-0":
              variant === "outline",
            "hover:bg-black/[0.05] text-muted-foreground hover:text-foreground":
              variant === "ghost",
            "bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-sm hover:shadow-[0_4px_12px_rgba(255,59,48,0.25)]":
              variant === "destructive",
            "bg-black/[0.04] text-foreground hover:bg-black/[0.08]":
              variant === "subtle",
            "border border-black/[0.08] bg-white/90 hover:bg-white text-foreground shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:border-black/[0.15] hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)] hover:-translate-y-[0.5px] active:translate-y-0":
              variant === "glass",
            "h-9 px-4 py-2 text-[13px] rounded-xl": size === "default",
            "h-8 px-3 text-xs rounded-lg": size === "sm",
            "h-11 px-6 text-[15px] rounded-full font-medium": size === "lg",
            "h-9 w-9 p-0 rounded-xl": size === "icon",
          },
          className
        )}
        {...props}
      >
        {isLoading && (
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
