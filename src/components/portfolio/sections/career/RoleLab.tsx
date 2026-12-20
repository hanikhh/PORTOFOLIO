import { useState } from "react";
import { Compass } from "lucide-react";

import { CAREER_EXPLORATIONS } from "@/data/portfolioData";

export function RoleLab() {
  const [active, setActive] = useState(0);
  const role = CAREER_EXPLORATIONS[active] ?? CAREER_EXPLORATIONS[0]!;

  return (
    <section id="arah-karier" className="border-y border-ink/15 bg-secondary/50">
      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-20">
        <div className="reveal flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.28em] text-muted-foreground uppercase">
              Minat Bidang
            </p>
            <h2 className="mt-2 font-display text-3xl leading-[1.08] md:text-4xl">
              Bidang yang <span className="italic text-petal">siap dipelajari</span>.
            </h2>
          </div>

          <div className="no-print flex flex-wrap gap-2">
            {CAREER_EXPLORATIONS.map((item, i) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setActive(i)}
                data-bloom={item.tag}
                aria-pressed={i === active}
                className={`cursor-pointer rounded-xl px-4 py-2 font-display text-xs transition-all md:text-sm ${
                  i === active
                    ? "sticker bg-primary font-semibold text-primary-foreground"
                    : "border border-ink/25 bg-card text-foreground/80 hover:border-ink/60"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div
          key={role.key}
          className="mt-8 grid items-center gap-6 rounded-[2rem] border border-ink/20 bg-card p-6 md:grid-cols-[1.1fr_0.9fr] md:p-8 print:hidden"
          style={{ boxShadow: "var(--shadow-soft)" }}
        >
          <div>
            <div className="flex items-center gap-2.5">
              <span
                className="inline-block h-2.5 w-8 border border-ink/25"
                style={{ background: role.accent }}
              />
              <span className="text-[11px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                {role.tag}
              </span>
            </div>
            <h3 className="mt-3 font-display text-2xl leading-snug md:text-3xl">{role.headline}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{role.summary}</p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-ink/15 bg-secondary/60 px-3 py-1.5 text-xs text-foreground">
              <Compass className="h-3.5 w-3.5 shrink-0 text-petal" />
              <span>{role.readinessNote}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {role.activities.map((activity, i) => (
              <div
                key={activity.title}
                className="rounded-xl border border-ink/15 bg-background/80 p-3.5"
              >
                <div className="flex items-start gap-2">
                  <span className="shrink-0 font-mono text-xs font-semibold text-petal">
                    0{i + 1}
                  </span>
                  <h4 className="text-xs font-bold leading-snug text-foreground">
                    {activity.title}
                  </h4>
                </div>
                {activity.detail ? (
                  <p className="mt-1.5 text-xs font-normal leading-relaxed text-foreground/80">
                    {activity.detail}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 hidden gap-4 print:grid print:grid-cols-3">
          {CAREER_EXPLORATIONS.map((item) => (
            <div key={item.key} className="rounded-xl border border-ink/25 bg-card p-4">
              <h3 className="font-display text-sm font-semibold">{item.label}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{item.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
