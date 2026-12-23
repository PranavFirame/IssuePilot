import { Lock, EyeOff, ShieldCheck, DatabaseZap } from "lucide-react";

const SECURITY_ITEMS = [
  {
    icon: Lock,
    title: "Read-only",
    description: "Never modifies your repositories.",
    color: "text-[#248A3D]",
    bg: "bg-[#34C759]/12",
  },
  {
    icon: EyeOff,
    title: "Server-only tokens",
    description: "Credentials never reach browser bundles.",
    color: "text-[#0071E3]",
    bg: "bg-[#0071E3]/10",
  },
  {
    icon: ShieldCheck,
    title: "Prompt isolation",
    description: "Untrusted issue text stays strictly fenced.",
    color: "text-[#5856D6]",
    bg: "bg-[#5856D6]/10",
  },
  {
    icon: DatabaseZap,
    title: "Graceful fallback",
    description: "Core analytics work even without an AI key.",
    color: "text-[#B25E00]",
    bg: "bg-[#FF9500]/12",
  },
];

export function SecuritySection() {
  return (
    <section className="py-16 sm:py-24 border-t border-black/[0.05] bg-[#F5F5F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="glass-card rounded-3xl p-8 sm:p-12">
          <div className="mb-10 max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#248A3D] mb-2.5 flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4" />
              <span>Privacy &amp; Security</span>
            </p>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-foreground mb-2.5">
              Read-only by design.
            </h2>
            <p className="text-[15px] text-muted-foreground leading-relaxed">
              Your repositories and tokens stay untouched, private, and server-isolated.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SECURITY_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-5 rounded-2xl bg-[#F5F5F7] border border-black/[0.04] space-y-2.5"
                >
                  <div className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${item.bg} ${item.color}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground mb-0.5">
                      {item.title}
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
