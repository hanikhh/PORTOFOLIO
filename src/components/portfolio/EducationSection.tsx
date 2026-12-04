import { ExternalLink, Eye, GraduationCap } from "lucide-react";

import {
  EDUCATION_HISTORY,
  PDF_DOCUMENTS,
  type EducationItem,
  type PdfDocumentItem,
} from "@/data/portfolioData";

interface EducationSectionProps {
  onOpenPdf?: ((doc: PdfDocumentItem) => void) | undefined;
}

function EducationRow({
  item,
  isLast,
  onOpenPdf,
}: {
  item: EducationItem;
  isLast: boolean;
  onOpenPdf?: ((doc: PdfDocumentItem) => void) | undefined;
}) {
  const attachedDoc = item.docId ? PDF_DOCUMENTS[item.docId] : undefined;

  return (
    <article
      className={`reveal relative grid gap-4 py-6 md:grid-cols-[0.38fr_1fr] md:gap-8 ${
        !isLast ? "border-b border-ink/15" : ""
      }`}
    >
      {/* Left rail: Editorial index, logo image or level tag, and study period */}
      <div className="flex flex-wrap items-center justify-between gap-2 md:flex-col md:items-start md:justify-start">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-sm font-semibold text-petal tabular-nums">
            {item.index}
          </span>
          {item.logoUrl ? (
            <img
              src={item.logoUrl}
              alt={`Logo ${item.institution}`}
              loading="lazy"
              className="h-[1.5cm] w-[1.5cm] rounded-md border border-ink/20 object-contain bg-white p-0.5"
            />
          ) : (
            <span
              className={`border border-ink/30 px-2.5 py-0.5 text-[11px] font-semibold tracking-wider uppercase ${
                item.isPlaceholder ? "bg-secondary text-foreground/75" : "bg-primary/65 text-ink"
              }`}
            >
              {item.level}
            </span>
          )}
        </div>
        <div className="text-xs font-medium text-muted-foreground tabular-nums md:mt-2">
          {item.period}
        </div>
      </div>

      {/* Right column: Institution, program/location metadata, optional visual/doc */}
      <div className="flex flex-col justify-between gap-3">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3
                className={`font-display text-xl leading-snug md:text-2xl ${
                  item.isPlaceholder ? "text-foreground/80" : "text-foreground"
                }`}
              >
                {item.institution}
              </h3>
              <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                <span className="font-medium text-foreground/85">{item.programOrMajor}</span>
                <span aria-hidden="true">·</span>
                <span>{item.location}</span>
              </div>
              {item.highlight ? (
                <div className="mt-2.5">
                  <span className="inline-block border border-ink/25 bg-secondary px-2.5 py-1 font-mono text-xs font-semibold text-foreground tabular-nums">
                    {item.highlight}
                  </span>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {item.notes ? (
          <p className="max-w-3xl text-xs leading-relaxed text-foreground/80 md:text-sm">
            {item.notes}
          </p>
        ) : null}

        {(item.photo || attachedDoc) && (
          <div className="mt-1 flex flex-wrap items-center gap-3">
            {item.photo ? (
              <img
                src={item.photo}
                alt={`${item.level} — ${item.institution}`}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-20 w-32 rounded-xl border border-ink/20 object-cover"
              />
            ) : null}
            {attachedDoc && onOpenPdf ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenPdf(attachedDoc)}
                  className="sticker inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Lihat PDF
                </button>
                <a
                  href={attachedDoc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-ink/25 bg-background px-3 py-1.5 text-xs font-medium text-foreground hover:bg-secondary"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Link
                </a>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </article>
  );
}

export function EducationSection({ onOpenPdf }: EducationSectionProps) {
  return (
    <section id="pendidikan" className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-20">
      <div className="reveal flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.28em] text-muted-foreground uppercase">
            Pendidikan
          </p>
          <h2 className="mt-2 font-display text-3xl leading-[1.08] md:text-5xl">
            Perjalanan belajar <span className="italic text-petal">TK sampai S1.</span>
          </h2>
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-muted-foreground md:text-sm">
          Riwayat pendidikan formal dari tingkat awal hingga perguruan tinggi. Data TK–SMP disiapkan
          sebagai slot agar mudah dilengkapi di <span className="font-mono">EDUCATION_HISTORY</span>
          .
        </p>
      </div>

      <div
        className="reveal mt-10 rounded-[2.25rem] border-[1.5px] border-ink bg-card px-6 py-2 md:px-8"
        style={{ boxShadow: "var(--shadow-soft)" }}
      >
        <div className="flex items-center justify-between gap-3 border-b border-ink/15 py-4 text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
          <span className="inline-flex items-center gap-2 text-foreground">
            <GraduationCap className="h-4 w-4 text-petal" />
            Jalur Pendidikan Formal ({EDUCATION_HISTORY.length} Jenjang)
          </span>
          <span className="tabular-nums">TK → S1</span>
        </div>

        <div>
          {EDUCATION_HISTORY.map((item, idx) => (
            <EducationRow
              key={item.id}
              item={item}
              isLast={idx === EDUCATION_HISTORY.length - 1}
              onOpenPdf={onOpenPdf}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
