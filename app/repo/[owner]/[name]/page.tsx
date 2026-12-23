"use client";

import * as React from "react";
import { useParams, useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  CopyCheck,
  FileText,
  PieChart,
  RefreshCw,
  Search,
  Sparkles,
} from "lucide-react";
import { NormalizedIssue, RepositoryAnalysisPayload } from "@/lib/github/types";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { RepoHeader } from "@/components/dashboard/repo-header";
import { HealthScoreCard } from "@/components/dashboard/health-score-card";
import { IssueExplorer } from "@/components/dashboard/issue-explorer";
import { DuplicateDetector } from "@/components/triage/duplicate-detector";
import { ActivityCharts } from "@/components/dashboard/activity-charts";
import { AiTriageModal } from "@/components/triage/ai-triage-modal";
import { SavedReportsModal } from "@/components/reports/saved-reports-modal";
import { Button } from "@/components/ui/button";
import { AppleSegmented } from "@/components/ui/apple-segmented";

export default function RepositoryDashboardPage() {
  const params = useParams();
  const router = useRouter();

  const owner = params.owner as string;
  const name = params.name as string;

  const [data, setData] = React.useState<RepositoryAnalysisPayload | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [isRateLimit, setIsRateLimit] = React.useState(false);
  const [resetAt, setResetAt] = React.useState<string | undefined>(undefined);

  const [activeTab, setActiveTab] = React.useState<"issues" | "duplicates" | "analytics">("issues");
  const [selectedIssueForTriage, setSelectedIssueForTriage] = React.useState<NormalizedIssue | null>(null);
  const [isSavedReportsOpen, setIsSavedReportsOpen] = React.useState(false);

  const loadRepositoryData = React.useCallback(
    async (bypassCache = false) => {
      if (!owner || !name) return;
      setIsLoading(true);
      setError(null);
      setIsRateLimit(false);

      try {
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            repo: `${owner}/${name}`,
            bypassCache,
          }),
        });

        const json = await res.json();

        if (!res.ok) {
          setError(json.error || "Failed to analyze repository.");
          if (json.isRateLimit) {
            setIsRateLimit(true);
            setResetAt(json.resetAt);
          }
          return;
        }

        setData(json);
      } catch (err: unknown) {
        setError(
          err instanceof Error ? err.message : "Network error contacting IssuePilot service."
        );
      } finally {
        setIsLoading(false);
      }
    },
    [owner, name]
  );

  React.useEffect(() => {
    loadRepositoryData();
  }, [loadRepositoryData]);

  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/15 relative overflow-x-clip">
      <Navbar onOpenSavedReports={() => setIsSavedReportsOpen(true)} />

      <main className="flex-1 container mx-auto max-w-7xl px-4 sm:px-6 py-6 sm:py-8 space-y-6 relative">
        {/* Navigation Breadcrumb / Back button */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => router.push("/")}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-black/[0.08] bg-white text-xs font-medium text-muted-foreground hover:text-foreground transition-all shadow-[0_1px_3px_rgba(0,0,0,0.03)] hover:border-black/[0.15] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Analyze another repository</span>
          </button>

          {!isLoading && data && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => loadRepositoryData(true)}
              className="text-xs h-8 gap-1.5 border border-border/60 hover:bg-muted/50 rounded-lg"
            >
              <RefreshCw className="h-3 w-3" />
              <span>Refresh live data</span>
            </Button>
          )}
        </div>

        {/* Loading Skeleton (Matches Apple RepoHeader + Unified HealthScoreCard + Segmented Tabs) */}
        {isLoading && (
          <div className="space-y-6 animate-pulse">
            {/* RepoHeader Skeleton */}
            <div className="glass-card rounded-3xl p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="flex items-start gap-4 flex-1">
                <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-2xl bg-black/[0.06] shrink-0" />
                <div className="space-y-2.5 flex-1 max-w-xl">
                  <div className="h-6 w-48 rounded-lg bg-black/[0.06]" />
                  <div className="h-4 w-full rounded-lg bg-black/[0.04]" />
                  <div className="flex gap-3 pt-1">
                    <div className="h-3.5 w-14 rounded-full bg-black/[0.05]" />
                    <div className="h-3.5 w-14 rounded-full bg-black/[0.05]" />
                    <div className="h-3.5 w-20 rounded-full bg-black/[0.05]" />
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:flex gap-2 w-full lg:w-auto">
                <div className="h-11 sm:h-9 w-full sm:w-20 rounded-full bg-black/[0.05]" />
                <div className="h-11 sm:h-9 w-full sm:w-24 rounded-full bg-black/[0.05]" />
                <div className="h-11 sm:h-9 col-span-2 sm:col-auto w-full sm:w-32 rounded-full bg-black/[0.08]" />
              </div>
            </div>

            {/* Unified HealthScoreCard Skeleton */}
            <div className="glass-card rounded-3xl p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-4 md:w-72 shrink-0">
                <div className="h-14 w-16 rounded-2xl bg-black/[0.06]" />
                <div className="space-y-2">
                  <div className="h-5 w-20 rounded-lg bg-black/[0.06]" />
                  <div className="h-3 w-36 rounded-lg bg-black/[0.04]" />
                </div>
              </div>
              <div className="flex-1 space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="space-y-2">
                      <div className="h-3 w-full rounded bg-black/[0.05]" />
                      <div className="h-1.5 w-full rounded-full bg-black/[0.06]" />
                    </div>
                  ))}
                </div>
                <div className="pt-3 border-t border-black/[0.05] flex gap-5">
                  <div className="h-3 w-24 rounded bg-black/[0.04]" />
                  <div className="h-3 w-20 rounded bg-black/[0.04]" />
                  <div className="h-3 w-20 rounded bg-black/[0.04]" />
                </div>
              </div>
            </div>

            {/* Segmented Control & Issue Cards Skeleton */}
            <div className="h-10 w-80 max-w-full rounded-xl bg-black/[0.05]" />
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div key={idx} className="glass-card rounded-2xl p-5 space-y-3">
                  <div className="h-4 w-3/4 rounded-lg bg-black/[0.06]" />
                  <div className="h-3 w-1/2 rounded-lg bg-black/[0.04]" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Error State */}
        {!isLoading && error && (
          <div className="glass-card rounded-2xl border border-destructive/20 bg-destructive/5 p-8 text-center space-y-4 max-w-2xl mx-auto my-12">
            <AlertTriangle className="h-10 w-10 text-destructive mx-auto" />
            <h2 className="text-xl font-bold tracking-tight text-foreground">Analysis Request Failed</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">{error}</p>

            {isRateLimit && (
              <div className="p-4 rounded-xl glass-card text-xs text-muted-foreground text-left space-y-1.5">
                <span className="font-semibold text-foreground block">
                  Tip: Rate Limit Exceeded
                </span>
                <p className="leading-relaxed">
                  Unauthenticated GitHub requests are capped at 60 requests per hour. You can add a
                  free Personal Access Token to <code>GITHUB_TOKEN</code> in your <code>.env</code> file
                  to raise your limit to 5,000 requests per hour.
                </p>
                {resetAt && (
                  <p className="text-[11px] font-mono pt-1 text-primary">
                    Quota resets at: {new Date(resetAt).toLocaleTimeString()}
                  </p>
                )}
              </div>
            )}

            <div className="pt-2 flex items-center justify-center gap-3">
              <Button size="sm" onClick={() => loadRepositoryData(true)}>
                Retry Request
              </Button>
              <Button variant="outline" size="sm" onClick={() => router.push("/")}>
                Return Home
              </Button>
            </div>
          </div>
        )}

        {/* Success / Loaded Dashboard */}
        {!isLoading && data && (
          <div className="space-y-6">
            {/* Demo Fallback Warning Banner if Rate Limited */}
            {(data as any).isDemoFallback && (
              <div className="glass-card rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs text-amber-500 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-amber-500" />
                  <span>
                    <strong className="text-foreground">Rate Limit Active:</strong> Displaying offline demonstration snapshot. Add a{" "}
                    <code className="text-foreground">GITHUB_TOKEN</code> to your <code className="text-foreground">.env</code> file for 5,000 live requests/hour.
                  </span>
                </div>
                {data.rateLimit?.resetAt && (
                  <span className="font-mono text-[11px] shrink-0 text-muted-foreground">
                    Resets at {new Date(data.rateLimit.resetAt).toLocaleTimeString()}
                  </span>
                )}
              </div>
            )}

            {/* Header */}
            <RepoHeader data={data} onRefresh={() => loadRepositoryData(true)} />

            {/* Health Scorecard */}
            <HealthScoreCard data={data} />

            {/* Apple Segmented Tabs Navigation */}
            <div className="overflow-x-auto pb-1">
              <AppleSegmented value={activeTab}>
                <button
                  type="button"
                  onClick={() => setActiveTab("issues")}
                  className={`apple-segmented-item flex items-center gap-1.5 sm:gap-2 ${
                    activeTab === "issues" ? "apple-segmented-item-active" : ""
                  }`}
                >
                  <FileText className="h-3.5 w-3.5 shrink-0" />
                  <span>Issue Explorer</span>
                  <span className="px-1.5 py-0.2 rounded-full bg-black/[0.06] text-[10px] font-mono tabular-nums text-muted-foreground">
                    {data.issues.filter((i) => !i.isPullRequest).length}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("duplicates")}
                  className={`apple-segmented-item flex items-center gap-1.5 sm:gap-2 ${
                    activeTab === "duplicates" ? "apple-segmented-item-active" : ""
                  }`}
                >
                  <CopyCheck className="h-3.5 w-3.5 shrink-0" />
                  <span>Duplicate Radar</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("analytics")}
                  className={`apple-segmented-item flex items-center gap-1.5 sm:gap-2 ${
                    activeTab === "analytics" ? "apple-segmented-item-active" : ""
                  }`}
                >
                  <PieChart className="h-3.5 w-3.5 shrink-0" />
                  <span>Analytics</span>
                </button>
              </AppleSegmented>
            </div>

            {/* Tab Contents */}
            {activeTab === "issues" && (
              <IssueExplorer
                issues={data.issues}
                repoFullName={data.repository.fullName}
                onTriageIssue={(issue) => setSelectedIssueForTriage(issue)}
              />
            )}

            {activeTab === "duplicates" && <DuplicateDetector issues={data.issues} />}

            {activeTab === "analytics" && <ActivityCharts data={data} />}
          </div>
        )}
      </main>

      <Footer />

      {/* AI Triage Modal */}
      <AiTriageModal
        issue={selectedIssueForTriage}
        repoFullName={data?.repository.fullName || ""}
        isOpen={Boolean(selectedIssueForTriage)}
        onClose={() => setSelectedIssueForTriage(null)}
      />

      {/* Saved Reports Drawer */}
      <SavedReportsModal
        isOpen={isSavedReportsOpen}
        onClose={() => setIsSavedReportsOpen(false)}
      />
    </div>
  );
}
