import {
  CopyCheck,
  BrainCircuit,
  Gauge,
  ShieldAlert,
  Sparkles,
  BookmarkCheck,
} from "lucide-react";

const FEATURES = [
  {
    icon: Sparkles,
    title: "Starter Discovery",
    description: "Find good first issues matched to your stack.",
    accent: "text-[#0071E3]",
    bg: "bg-[#0071E3]/10",
  },
  {
    icon: BookmarkCheck,
    title: "Personal Workspace",
    description: "Track issues, notes, goals, and linked PRs.",
    accent: "text-[#248A3D]",
    bg: "bg-[#34C759]/12",
  },
  {
    icon: Gauge,
    title: "Health Scoring",
    description: "Instant A+ to F grades from live repo velocity.",
    accent: "text-[#5856D6]",
    bg: "bg-[#5856D6]/10",
  },
  {
    icon: CopyCheck,
    title: "Duplicate Radar",
    description: "Spot related and duplicate tickets with TF-IDF.",
    accent: "text-[#0071E3]",
    bg: "bg-[#0071E3]/10",
  },
  {
    icon: BrainCircuit,
    title: "AI Backlog Triage",
    description: "Auto-classify priority, labels, and missing details.",
    accent: "text-[#AF52DE]",
    bg: "bg-[#AF52DE]/10",
  },
  {
    icon: ShieldAlert,
    title: "Security First",
    description: "Read-only access with strict prompt isolation.",
    accent: "text-[#D70015]",
    bg: "bg-[#FF3B30]/10",
  },
];

export function FeatureGrid() {
  return (
    <section className="py-16 sm:py-24 border-t border-black/[0.05] bg-[#F5F5F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-foreground mb-2.5">
            Built for clarity.
          </h2>
          <p className="text-base text-muted-foreground">
            Clear signals and actionable triage — zero clutter.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={i}
                className="glass-card-interactive p-6 sm:p-7 space-y-3.5 group rounded-3xl"
              >
                <div className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${f.bg} ${f.accent} group-hover:scale-105 transition-transform`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-[17px] font-semibold text-foreground mb-1 tracking-[-0.015em]">
                    {f.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {f.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
