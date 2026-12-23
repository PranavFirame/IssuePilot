import { Terminal, Layers, CheckCircle2 } from "lucide-react";

const STEPS = [
  {
    number: "01",
    icon: Terminal,
    title: "Connect",
    description: "Enter any public repository to fetch live issues and PRs.",
    color: "text-[#0071E3]",
    bgColor: "bg-[#0071E3]/10",
  },
  {
    number: "02",
    icon: Layers,
    title: "Analyze",
    description: "Score maintenance health and surface duplicate tickets.",
    color: "text-[#5856D6]",
    bgColor: "bg-[#5856D6]/10",
  },
  {
    number: "03",
    icon: CheckCircle2,
    title: "Triage",
    description: "Classify with AI and export clean CSV or Markdown reports.",
    color: "text-[#248A3D]",
    bgColor: "bg-[#34C759]/12",
  },
];

export function WorkflowPreview() {
  return (
    <section className="py-16 sm:py-24 border-t border-black/[0.05] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-foreground mb-2.5">
            Three simple steps.
          </h2>
          <p className="text-base text-muted-foreground">
            From repository URL to structured action.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="rounded-3xl bg-[#F5F5F7] border border-black/[0.04] p-7 flex flex-col gap-4 transition-all duration-200 hover:bg-[#EFEFF4]"
              >
                <div className="flex items-center justify-between">
                  <div className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl ${step.bgColor} ${step.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-mono font-semibold text-muted-foreground/70 tabular-nums">
                    {step.number}
                  </span>
                </div>
                <div>
                  <h3 className="text-[17px] font-semibold text-foreground mb-1 tracking-[-0.015em]">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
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
