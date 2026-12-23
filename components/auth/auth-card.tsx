import * as React from "react";
import Link from "next/link";
import { Compass } from "lucide-react";

interface AuthCardProps {
  title: string;
  description: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export function AuthCard({ title, description, children, footer }: AuthCardProps) {
  return (
    <div className="w-full max-w-md mx-auto relative py-6">
      <div className="relative">
        {/* Brand Icon Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <Link
            href="/"
            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-b from-[#0077ED] to-[#0058B9] text-white shadow-[0_6px_18px_rgba(0,113,227,0.28)] hover:opacity-90 transition-opacity mb-5"
          >
            <Compass className="h-6 w-6" />
          </Link>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-foreground">{title}</h1>
          <p className="text-sm text-muted-foreground mt-1.5 max-w-xs leading-relaxed">{description}</p>
        </div>

        {/* Card Wrapper */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-[0_12px_40px_rgba(0,0,0,0.06)]">
          {children}

          {footer && (
            <div className="mt-6 pt-5 border-t border-black/[0.06] text-center text-xs text-muted-foreground">
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
