import { RepositoryAnalysisPayload } from "@/lib/github/types";
import { Card } from "../ui/card";

interface HealthScoreCardProps {
  data: RepositoryAnalysisPayload;
}

export function HealthScoreCard({ data }: HealthScoreCardProps) {
  const { health, repository } = data;

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case "A+":
      case "A":
        return "text-[#1E7E34] border-[#34C759]/25 bg-[#34C759]/12";
      case "B":
        return "text-[#0066CC] border-[#0071E3]/25 bg-[#0071E3]/10";
      case "C":
        return "text-[#B25E00] border-[#FF9500]/25 bg-[#FF9500]/12";
      default:
        return "text-[#C41E14] border-[#FF3B30]/25 bg-[#FF3B30]/12";
    }
  };

  const metrics = [
    { label: "Push Velocity", value: health.breakdown.activityScore, color: "bg-[#0071E3]" },
    { label: "Freshness", value: health.breakdown.stalenessScore, color: "bg-[#5856D6]" },
    { label: "Resolution", value: health.breakdown.issueHealthScore, color: "bg-[#34C759]" },
    { label: "PR Turnover", value: health.breakdown.prVelocityScore, color: "bg-[#AF52DE]" },
  ];

  return (
    <Card className="rounded-3xl p-5 sm:p-7">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        {/* Left: Grade & Summary */}
        <div className="flex items-center gap-4 md:w-72 shrink-0">
          <span
            className={`text-3xl font-semibold px-4 py-2 rounded-2xl border font-mono tabular-nums ${getGradeColor(
              health.grade
            )}`}
          >
            {health.grade}
          </span>
          <div>
            <div className="text-xl font-semibold text-foreground tabular-nums">
              {health.score}
              <span className="text-sm font-normal text-muted-foreground">/100</span>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5 leading-snug">
              {health.score >= 80
                ? "Healthy maintenance & responsiveness"
                : health.score >= 60
                ? "Moderate maintenance pace"
                : "Needs backlog attention"}
            </p>
          </div>
        </div>

        {/* Right: 4 Clean Progress Bars + Quiet Summary */}
        <div className="flex-1 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {metrics.map((m) => (
              <div key={m.label} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">{m.label}</span>
                  <span className="font-mono font-medium text-foreground tabular-nums">
                    {m.value}/25
                  </span>
                </div>
                <div className="h-1.5 w-full bg-black/[0.06] rounded-full overflow-hidden">
                  <div
                    className={`h-full ${m.color} rounded-full transition-all`}
                    style={{ width: `${(m.value / 25) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-3 border-t border-black/[0.05] text-xs text-muted-foreground tabular-nums">
            <span>
              <strong className="font-medium text-foreground">{repository.openIssuesCount.toLocaleString()}</strong> open issues
            </span>
            <span>
              <strong className="font-medium text-foreground">{repository.openPrCount.toLocaleString()}</strong> open PRs
            </span>
            <span>
              <strong className="font-medium text-foreground">{health.medianIssueAgeDays}d</strong> median age
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}
