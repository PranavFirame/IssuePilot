import { Compass, ShieldCheck, Cpu, Database } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-black/[0.06] bg-[#F5F5F7] py-12 transition-colors">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Brand + description */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Compass className="h-4 w-4 text-primary" />
              <span className="text-sm font-semibold tracking-[-0.015em] text-foreground">
                IssuePilot
              </span>
            </div>
            <p className="text-xs text-muted-foreground max-w-[38ch] leading-relaxed">
              AI-powered GitHub issue triage and repository intelligence crafted for open-source maintainers and contributors.
            </p>
          </div>

          {/* Trust signals */}
          <div className="flex flex-wrap items-center gap-5 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#248A3D]" />
              <span>Read-only by design</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Cpu className="h-3.5 w-3.5 text-primary" />
              <span>Zero-crash AI fallback</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Database className="h-3.5 w-3.5 text-[#5856D6]" />
              <span>PostgreSQL persistence</span>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-black/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>Built with Next.js, Tailwind CSS, and the GitHub REST API.</p>
          <p>Read-only — your repositories are never modified.</p>
        </div>
      </div>
    </footer>
  );
}
