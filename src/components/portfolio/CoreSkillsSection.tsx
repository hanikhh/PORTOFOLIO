import { useState } from "react";
import { CheckCircle2, Cpu, Handshake, Sparkles, Wrench } from "lucide-react";

import {
  HARD_SKILL_BUTTONS,
  SOFT_SKILL_BUTTONS,
  TOOL_SHOWCASE,
  type SkillButtonItem,
  type ToolShowcaseItem,
} from "@/data/portfolioData";

function ToolLogoMark({ id }: { id: ToolShowcaseItem["id"] }) {
  switch (id) {
    case "figma":
      return (
        <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
          <path d="M12 6h6v12h-6a6 6 0 1 1 0-12Z" fill="#F24E1E" />
          <path d="M18 6h6a6 6 0 1 1 0 12h-6V6Z" fill="#FF7262" />
          <path d="M18 18a6 6 0 1 1 6 6 6 6 0 0 1-6-6Z" fill="#1ABCFE" />
          <path d="M12 18h6v12h-6a6 6 0 1 1 0-12Z" fill="#A259FF" />
          <path d="M12 24h6v6a6 6 0 1 1-6-6Z" fill="#0ACF83" />
        </svg>
      );
    case "odoo":
      return (
        <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
          <rect x="3" y="8" width="30" height="20" rx="6" fill="#714B67" />
          <circle cx="11" cy="18" r="4" fill="none" stroke="#FFFFFF" strokeWidth="2.4" />
          <circle cx="19" cy="18" r="4" fill="none" stroke="#FFFFFF" strokeWidth="2.4" />
          <circle cx="27" cy="18" r="4" fill="none" stroke="#F0EEF0" strokeWidth="2.4" />
        </svg>
      );
    case "drawio":
      return (
        <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
          <rect x="4" y="4" width="28" height="28" rx="6" fill="#F08705" />
          <rect x="13" y="8" width="10" height="6" rx="1.5" fill="#FFFFFF" />
          <rect x="7" y="22" width="9" height="6" rx="1.5" fill="#FFFFFF" />
          <rect x="20" y="22" width="9" height="6" rx="1.5" fill="#FFFFFF" />
          <path d="M18 14v4m0 0-6 4m6-4 6 4" stroke="#FFFFFF" strokeWidth="2" />
        </svg>
      );
    case "word":
      return (
        <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
          <rect x="4" y="4" width="28" height="28" rx="6" fill="#185ABD" />
          <text
            x="18"
            y="24"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="16"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            W
          </text>
        </svg>
      );
    case "ppt":
      return (
        <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
          <rect x="4" y="4" width="28" height="28" rx="6" fill="#D24726" />
          <text
            x="18"
            y="24"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="16"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            P
          </text>
        </svg>
      );
    case "excel":
      return (
        <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
          <rect x="4" y="4" width="28" height="28" rx="6" fill="#1D6F42" />
          <text
            x="18"
            y="24"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="16"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            X
          </text>
        </svg>
      );
    case "canva":
      return (
        <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
          <circle cx="18" cy="18" r="14" fill="#00C4CC" />
          <text
            x="18"
            y="23"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="15"
            fontWeight="700"
            fontStyle="italic"
            fontFamily="serif"
          >
            C
          </text>
        </svg>
      );
    case "mysql":
      return (
        <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
          <ellipse cx="18" cy="10" rx="11" ry="4.5" fill="#00758F" />
          <path d="M7 10v16c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5V10" fill="#00618A" />
          <ellipse cx="18" cy="10" rx="11" ry="4.5" fill="#F29111" opacity="0.9" />
          <path
            d="M7 18c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.6"
          />
        </svg>
      );
    case "knime":
      return (
        <svg viewBox="0 0 36 36" className="h-9 w-9" aria-hidden="true">
          <rect x="4" y="4" width="28" height="28" rx="6" fill="#FFD100" />
          <polygon points="10,26 18,9 26,26" fill="#1F1F1F" />
          <circle cx="18" cy="20" r="2.8" fill="#FFD100" />
        </svg>
      );
  }
}

function SkillButtonPanel({
  title,
  subtitle,
  icon: Icon,
  items,
}: {
  title: string;
  subtitle: string;
  icon: typeof Cpu;
  items: SkillButtonItem[];
}) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const activeSkill = items.find((item) => item.id === activeId) ?? items[0];

  return (
    <div
      className="reveal flex flex-col justify-between gap-4 rounded-[2rem] border border-ink/20 bg-card p-6"
      style={{ boxShadow: "var(--shadow-soft)" }}
    >
      <div>
        <div className="flex items-center justify-between gap-3 border-b border-ink/15 pb-3.5">
          <div>
            <h3 className="font-display text-xl text-foreground">{title}</h3>
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          </div>
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-ink/20 bg-primary/60 text-ink">
            <Icon className="h-4 w-4" />
          </div>
        </div>

        {/* Interactive Clickable Skill Buttons */}
        <div className="mt-4 flex flex-wrap gap-2">
          {items.map((item) => {
            const isSelected = item.id === activeSkill?.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                aria-pressed={isSelected}
                className={`cursor-pointer rounded-xl px-3.5 py-2 text-left text-xs font-semibold transition-all ${
                  isSelected
                    ? "sticker bg-primary text-primary-foreground"
                    : "border border-ink/25 bg-background text-foreground/85 hover:border-ink/60 hover:bg-secondary/60"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Skill Evidence Card */}
      {activeSkill ? (
        <div className="rounded-2xl border border-ink/20 bg-background/90 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-display text-base text-foreground">{activeSkill.label}</span>
            <span className="inline-flex items-center gap-1 border border-ink/20 bg-secondary px-2 py-0.5 font-mono text-[10px] font-semibold text-foreground">
              <CheckCircle2 className="h-3 w-3 text-leaf" />
              {activeSkill.level}
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-foreground/85">{activeSkill.proof}</p>
        </div>
      ) : null}
    </div>
  );
}

export function CoreSkillsSection() {
  const [selectedToolId, setSelectedToolId] = useState<ToolShowcaseItem["id"]>(
    TOOL_SHOWCASE[0]?.id ?? "odoo",
  );
  const activeTool = TOOL_SHOWCASE.find((tool) => tool.id === selectedToolId) ?? TOOL_SHOWCASE[0];

  return (
    <section id="keahlian" className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-20">
      <div className="reveal flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.28em] text-muted-foreground uppercase">
            Keahlian &amp; Perangkat
          </p>
          <h2 className="mt-2 font-display text-3xl leading-[1.08] md:text-4xl">
            Tools visual &amp; <span className="italic text-petal">keahlian interaktif</span>.
          </h2>
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-muted-foreground md:text-sm">
          Klik ikon tool atau tombol keahlian di bawah untuk melihat pengalaman pemakaian nyatanya.
        </p>
      </div>

      {/* 1. Interactive Visual Tools Logo Grid */}
      <div
        className="reveal mt-10 rounded-[2rem] border border-ink/20 bg-card p-6 md:p-7"
        style={{ boxShadow: "var(--shadow-soft)" }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/15 pb-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-ink/20 bg-primary/60 text-ink">
              <Wrench className="h-4 w-4" />
            </span>
            <div>
              <h3 className="font-display text-xl text-foreground">Perangkat Kerja (Tools)</h3>
              <p className="text-xs text-muted-foreground">
                Pilih logo tool untuk melihat konteks penggunaannya
              </p>
            </div>
          </div>
          {activeTool?.highlight ? (
            <span className="border border-ink/20 bg-secondary px-2.5 py-1 font-mono text-[10px] font-semibold text-foreground uppercase">
              {activeTool.highlight}
            </span>
          ) : null}
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">
          {TOOL_SHOWCASE.map((tool) => {
            const isSelected = tool.id === activeTool?.id;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => setSelectedToolId(tool.id)}
                aria-pressed={isSelected}
                className={`group flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border p-3 text-center transition-all ${
                  isSelected
                    ? "sticker bg-primary text-primary-foreground"
                    : "border-ink/20 bg-background hover:border-ink/60 hover:bg-secondary/60"
                }`}
              >
                <div className="transition-transform duration-200 group-hover:scale-105">
                  {tool.iconImage ? (
                    <img
                      src={tool.iconImage}
                      alt={`Logo ${tool.name}`}
                      loading="lazy"
                      className="h-9 w-9 object-contain"
                    />
                  ) : (
                    <ToolLogoMark id={tool.id} />
                  )}
                </div>
                <span className="text-[11px] font-semibold leading-tight">{tool.name}</span>
              </button>
            );
          })}
        </div>

        {activeTool ? (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-ink/15 bg-background/90 px-4 py-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display text-base text-foreground">{activeTool.name}</span>
                <span className="inline-flex items-center gap-1 border border-ink/20 bg-secondary px-2 py-0.5 font-mono text-[10px] font-semibold text-foreground">
                  <Sparkles className="h-3 w-3 text-petal" />
                  {activeTool.level}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-foreground/85">{activeTool.proof}</p>
            </div>
          </div>
        ) : null}
      </div>

      {/* 2. Interactive Hard Skills & Soft Skills Buttons */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <SkillButtonPanel
          title="Hard Skills"
          subtitle="Klik topik untuk melihat bukti penerapan"
          icon={Cpu}
          items={HARD_SKILL_BUTTONS}
        />
        <SkillButtonPanel
          title="Soft Skills & Bahasa"
          subtitle="Klik keahlian untuk melihat catatan pendukung"
          icon={Handshake}
          items={SOFT_SKILL_BUTTONS}
        />
      </div>
    </section>
  );
}
