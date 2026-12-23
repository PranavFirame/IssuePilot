"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Search,
  AlertCircle,
  Compass,
  GitPullRequest,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { Button } from "../ui/button";
import { parseRepositoryUrl } from "@/lib/github/url-parser";

const SAMPLE_REPOS = [
  { name: "facebook/react", desc: "UI Library" },
  { name: "vercel/next.js", desc: "Next.js" },
  { name: "tailwindlabs/tailwindcss", desc: "Tailwind" },
  { name: "shadcn-ui/ui", desc: "shadcn/ui" },
];

export function HeroSearch() {
  const router = useRouter();
  const [input, setInput] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);

  const handleSubmit = (e?: React.FormEvent, customRepo?: string) => {
    if (e) e.preventDefault();
    const target = customRepo || input;
    setError(null);

    const parsed = parseRepositoryUrl(target);
    if (!parsed.isValid || !parsed.data) {
      setError(parsed.error || "Please enter a valid GitHub repository.");
      return;
    }

    setIsLoading(true);
    router.push(`/repo/${parsed.data.owner}/${parsed.data.repo}`);
  };

  const handleSelectSample = (repoName: string) => {
    setInput(repoName);
    handleSubmit(undefined, repoName);
  };

  return (
    <section
      className="relative -mt-[4.25rem] pt-20 sm:pt-24 w-full min-h-[100dvh] flex flex-col justify-center overflow-hidden bg-white"
      style={{
        backgroundImage:
          "radial-gradient(circle at 18% 20%, rgba(66, 133, 244, 0.22) 0%, transparent 48%), radial-gradient(circle at 82% 18%, rgba(234, 67, 53, 0.20) 0%, transparent 46%), radial-gradient(circle at 22% 76%, rgba(251, 188, 5, 0.20) 0%, transparent 48%), radial-gradient(circle at 82% 74%, rgba(52, 168, 83, 0.22) 0%, transparent 48%), linear-gradient(180deg, rgba(255,255,255,0) 75%, #F5F5F7 100%)",
      }}
    >
      {/* Architectural Dot Grid Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.45]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(rgba(0, 0, 0, 0.14) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage:
            "radial-gradient(ellipse 75% 65% at 50% 45%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 65% at 50% 45%, black 35%, transparent 100%)",
        }}
      />

      {/* Google Rainbow Ambient Light Orbs (Scaled to keep all 4 colors visible on phone & desktop) */}
      <div
        className="hero-orb w-[55vw] h-[55vw] max-w-[520px] max-h-[420px] bg-[#4285F4] top-[-4%] left-[-8%] opacity-[0.20]"
        aria-hidden="true"
      />
      <div
        className="hero-orb w-[52vw] h-[52vw] max-w-[460px] max-h-[380px] bg-[#EA4335] top-[-2%] right-[-6%] opacity-[0.18]"
        aria-hidden="true"
      />
      <div
        className="hero-orb w-[52vw] h-[52vw] max-w-[460px] max-h-[360px] bg-[#FBBC05] bottom-[8%] left-[-4%] opacity-[0.18]"
        aria-hidden="true"
      />
      <div
        className="hero-orb w-[55vw] h-[55vw] max-w-[500px] max-h-[420px] bg-[#34A853] bottom-[4%] right-[-6%] opacity-[0.20]"
        aria-hidden="true"
      />

      {/* Precision Orbital Rings SVG */}
      <svg
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] sm:w-[920px] sm:h-[920px] text-black/[0.045]"
        viewBox="0 0 920 920"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="460" cy="460" r="240" stroke="currentColor" strokeWidth="1" />
        <circle
          cx="460"
          cy="460"
          r="340"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="6 8"
        />
        <circle cx="460" cy="460" r="440" stroke="currentColor" strokeWidth="1" />
        <circle cx="290" cy="290" r="5" fill="#4285F4" fillOpacity="0.55" />
        <circle cx="700" cy="220" r="5" fill="#EA4335" fillOpacity="0.55" />
        <circle cx="695" cy="695" r="5" fill="#FBBC05" fillOpacity="0.55" />
        <circle cx="215" cy="630" r="5" fill="#34A853" fillOpacity="0.55" />
      </svg>

      {/* Floating Frosted Glass Graphic Objects (Asymmetric placement on phone & desktop, clear of text) */}
      <div
        className="pointer-events-none absolute inset-0 w-full"
        aria-hidden="true"
      >
        {/* Upper-Left: Health Grade */}
        <div className="animate-float-slow absolute top-[4.5rem] left-[6%] sm:top-24 sm:left-[5%] rounded-xl sm:rounded-2xl border border-[#34C759]/25 bg-white/85 backdrop-blur-xl px-2.5 py-1.5 sm:px-4 sm:py-3 shadow-[0_10px_26px_rgba(52,199,89,0.12)] flex items-center gap-2 sm:gap-3 -rotate-6 sm:-rotate-3">
          <div className="flex h-6 w-6 sm:h-9 sm:w-9 items-center justify-center rounded-lg sm:rounded-xl bg-[#34C759]/15 text-[#1E7E34] font-mono text-[11px] sm:text-sm font-semibold">
            A+
          </div>
          <div className="text-left">
            <div className="text-[10px] sm:text-xs font-semibold text-foreground leading-tight">Health</div>
            <div className="text-[9px] sm:text-[11px] text-muted-foreground tabular-nums leading-tight">94 / 100</div>
          </div>
        </div>

        {/* Lower-Left (Phone: offset higher) / Mid-Left (Desktop) */}
        <div className="animate-float-reverse absolute bottom-10 left-[4%] sm:bottom-auto sm:top-[52%] sm:left-[6%] rounded-xl sm:rounded-2xl border border-[#AF52DE]/20 bg-white/85 backdrop-blur-xl px-2.5 py-1.5 sm:px-3.5 sm:py-2.5 shadow-[0_10px_26px_rgba(175,82,222,0.12)] flex items-center gap-1.5 sm:gap-2.5 rotate-3 sm:rotate-6">
          <div className="flex h-5 w-5 sm:h-7 sm:w-7 items-center justify-center rounded-md sm:rounded-lg bg-[#AF52DE]/12 text-[#8933B5]">
            <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
          </div>
          <span className="text-[10px] sm:text-xs font-medium text-foreground">good first issue</span>
          <span className="rounded-full bg-[#AF52DE]/12 px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-mono font-semibold text-[#8933B5]">
            98%
          </span>
        </div>

        {/* Lower-Left Compass (Desktop only) */}
        <div className="hidden xl:flex animate-float-slow absolute bottom-14 left-[18%] rounded-2xl border border-[#0071E3]/20 bg-white/85 backdrop-blur-xl p-2.5 shadow-[0_12px_28px_rgba(0,113,227,0.12)] -rotate-6">
          <Compass className="h-5 w-5 text-[#0071E3]" />
        </div>

        {/* Upper-Right: PR Velocity (Phone: offset lower than left card) */}
        <div className="animate-float-reverse absolute top-[6.25rem] right-[4%] sm:top-28 sm:right-[6%] rounded-xl sm:rounded-2xl border border-[#FF9500]/25 bg-white/85 backdrop-blur-xl px-2.5 py-1.5 sm:px-4 sm:py-3 shadow-[0_10px_26px_rgba(255,149,0,0.12)] flex items-center gap-2 sm:gap-3 rotate-3">
          <div className="flex h-6 w-6 sm:h-9 sm:w-9 items-center justify-center rounded-lg sm:rounded-xl bg-[#FF9500]/15 text-[#B25E00]">
            <GitPullRequest className="h-3 w-3 sm:h-4 sm:w-4" />
          </div>
          <div className="text-left">
            <div className="text-[10px] sm:text-xs font-semibold text-foreground leading-tight">PR Velocity</div>
            <div className="text-[9px] sm:text-[11px] text-muted-foreground tabular-nums leading-tight">Fast cadence</div>
          </div>
        </div>

        {/* Lower-Right (Phone: tucked low-right) / Mid-Right (Desktop) */}
        <div className="animate-float-slow absolute bottom-3 right-[7%] sm:bottom-auto sm:top-[58%] sm:right-[5%] rounded-full border border-[#30B0C7]/25 bg-white/85 backdrop-blur-xl px-2.5 py-1.5 sm:px-4 sm:py-2.5 shadow-[0_10px_26px_rgba(48,176,199,0.14)] flex items-center gap-1.5 sm:gap-2 -rotate-3">
          <CheckCircle2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#0071E3]" />
          <span className="text-[10px] sm:text-xs font-medium text-foreground">AI Triage</span>
          <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-[#30B0C7]" />
        </div>

        {/* Lower-Right Pill (Desktop only) */}
        <div className="hidden xl:flex animate-float-reverse absolute bottom-12 right-[19%] rounded-full border border-[#FF375F]/20 bg-white/85 backdrop-blur-xl px-3 py-1.5 shadow-[0_10px_26px_rgba(255,55,95,0.12)] items-center gap-1.5 rotate-6">
          <span className="h-2 w-2 rounded-full bg-[#FF375F]" />
          <span className="text-[11px] font-mono font-medium text-foreground">0 duplicates</span>
        </div>
      </div>

      <div className="relative w-full mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24 sm:py-16 lg:py-20 text-center">
        <div className="mx-auto max-w-3xl">
        {/* Eyebrow pill */}
        <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-black/[0.06] shadow-[0_2px_10px_rgba(0,0,0,0.03)] text-[11px] sm:text-xs font-medium text-muted-foreground mb-5 sm:mb-8">
          <Compass className="h-3.5 w-3.5 text-primary shrink-0" />
          <span>Repository Intelligence</span>
        </div>

        {/* Display Headline */}
        <h1 className="text-[2rem] sm:text-5xl md:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.035em] text-foreground leading-[1.08] sm:leading-[1.06] mb-3.5 sm:mb-5">
          GitHub backlogs,{" "}
          <br className="hidden sm:block" />
          with clarity.
        </h1>

        {/* Supporting copy */}
        <p className="text-[15px] sm:text-xl text-muted-foreground max-w-[34ch] sm:max-w-[40ch] mx-auto mb-7 sm:mb-10 leading-relaxed font-normal tracking-[-0.01em]">
          Health scoring, duplicate radar, and AI triage for any public repository.
        </p>

        {/* Spotlight-style Unified Search Bar */}
        <form
          onSubmit={(e) => handleSubmit(e)}
          className="max-w-xl mx-auto mb-5 sm:mb-6"
        >
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-2 sm:rounded-full sm:bg-white sm:p-1.5 sm:border sm:border-black/[0.08] sm:shadow-[0_10px_34px_rgba(0,0,0,0.06)] sm:focus-within:border-primary/50 sm:focus-within:ring-4 sm:focus-within:ring-primary/12 transition-all">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              <input
                type="text"
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="owner/repo or GitHub URL"
                className="w-full rounded-full border border-black/[0.08] sm:border-0 bg-white sm:bg-transparent pl-11 pr-4 py-3.5 sm:py-2.5 text-base sm:text-[15px] text-foreground placeholder:text-muted-foreground/65 focus:outline-none shadow-sm sm:shadow-none"
                autoFocus
              />
            </div>

            <Button
              type="submit"
              isLoading={isLoading}
              size="lg"
              className="h-12 sm:h-10 px-6 font-medium text-[15px] sm:text-[14px] gap-1.5 rounded-full shrink-0 w-full sm:w-auto"
            >
              <span>Analyze</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </form>

        {/* Validation error */}
        {error && (
          <div className="max-w-xl mx-auto mb-6 flex items-center justify-center gap-2 text-sm text-[#C41E14] p-3 rounded-2xl border border-[#FF3B30]/20 bg-[#FF3B30]/10">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Sample repos + explore link */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-sm text-muted-foreground">
          <span className="text-muted-foreground text-xs mr-0.5 hidden sm:inline">Try:</span>
          {SAMPLE_REPOS.map((sample) => (
            <button
              key={sample.name}
              type="button"
              onClick={() => handleSelectSample(sample.name)}
              className="font-mono text-[11px] sm:text-xs px-3 py-1.5 rounded-full border border-black/[0.07] bg-white text-foreground/80 hover:text-foreground hover:border-black/[0.15] hover:shadow-sm transition-all cursor-pointer"
            >
              {sample.name}
            </button>
          ))}
          <span className="text-black/15 hidden sm:inline mx-1">|</span>
          <button
            type="button"
            onClick={() => router.push("/explore")}
            className="text-primary hover:text-[#0077ED] font-medium transition-colors inline-flex items-center justify-center gap-1 cursor-pointer text-xs sm:text-[13px] px-2 py-1.5 w-full sm:w-auto mt-1 sm:mt-0"
          >
            <span>Browse beginner issues</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
        </div>
      </div>
    </section>
  );
}
