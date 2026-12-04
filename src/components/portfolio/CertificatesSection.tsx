import { useMemo, useState } from "react";
import { Award, ChevronDown, ExternalLink, Eye } from "lucide-react";

import { CERTIFICATE_CATALOG_IDS, PDF_DOCUMENTS, type PdfDocumentItem } from "@/data/portfolioData";

interface CertificatesSectionProps {
  onOpenPdf: (doc: PdfDocumentItem) => void;
}

function CertificateCard({
  doc,
  onOpenPdf,
}: {
  doc: PdfDocumentItem;
  onOpenPdf: (doc: PdfDocumentItem) => void;
}) {
  const [showAllPages, setShowAllPages] = useState(false);
  const hasMultipleImages = (doc.previewImages?.length ?? 0) > 1;
  const hasMultiplePages = hasMultipleImages || (doc.totalPages ?? 1) > 1;

  return (
    <article className="flex flex-col justify-between gap-3 rounded-[1.75rem] border-[1.5px] border-ink/25 bg-card p-5 transition-colors hover:border-ink/50">
      {/* Top 80% Visual Preview Frame */}
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="text-[11px] font-medium text-muted-foreground">
            <span className="mr-2 border border-ink/20 bg-secondary px-1.5 py-0.5 font-semibold text-foreground uppercase">
              {doc.issuer}
            </span>
            {doc.date}
          </div>
          <Award className="h-4 w-4 shrink-0 text-petal" />
        </div>

        <div className="overflow-hidden rounded-2xl border border-ink/20 bg-white">
          {doc.previewImages && doc.previewImages.length > 0 ? (
            <img
              src={doc.previewImages[0]}
              alt={`Preview sertifikat ${doc.title}`}
              loading="lazy"
              className="aspect-[16/11] w-full object-contain"
            />
          ) : (
            <iframe
              src={`${doc.url}#toolbar=0&navpanes=0&view=FitH`}
              title={`Preview sertifikat ${doc.title}`}
              className={`w-full ${showAllPages ? "h-[460px]" : "aspect-[16/11]"}`}
              loading="lazy"
            />
          )}
        </div>

        {/* Multi-page expandable arrow (non-grid stacked vertical preview of all pages) */}
        {hasMultiplePages ? (
          <div className="no-print rounded-xl border border-ink/15 bg-secondary/50 px-3 py-2">
            <button
              type="button"
              onClick={() => setShowAllPages((prev) => !prev)}
              aria-expanded={showAllPages}
              className="flex w-full cursor-pointer items-center justify-between text-xs font-semibold text-foreground"
            >
              <span>
                {showAllPages
                  ? `Tutup Halaman Tambahan (${doc.totalPages} Hal)`
                  : `Lihat Seluruh Preview Halaman (${doc.totalPages} Hal)`}
              </span>
              <ChevronDown
                className={`h-4 w-4 text-petal transition-transform duration-300 ${
                  showAllPages ? "rotate-180" : ""
                }`}
              />
            </button>

            {showAllPages && hasMultipleImages && doc.previewImages ? (
              <div className="mt-3 flex flex-col gap-3 border-t border-ink/15 pt-3">
                {doc.previewImages.slice(1).map((imgUrl, idx) => (
                  <figure
                    key={imgUrl}
                    className="overflow-hidden rounded-xl border border-ink/15 bg-white"
                  >
                    <figcaption className="border-b border-ink/10 bg-card px-2.5 py-1 text-[10px] font-semibold text-muted-foreground">
                      Halaman {idx + 2} dari {doc.totalPages}
                    </figcaption>
                    <img
                      src={imgUrl}
                      alt={`${doc.title} halaman ${idx + 2}`}
                      loading="lazy"
                      className="w-full object-contain"
                    />
                  </figure>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}

        {/* Concise 20% Metadata & Core Skills */}
        <div>
          <h3 className="font-display text-lg leading-snug text-foreground">{doc.title}</h3>
          {(doc.durationOrScore || doc.credentialCode) && (
            <div className="mt-1 font-mono text-[11px] text-foreground/80">
              {doc.durationOrScore ? (
                <span className="font-semibold text-petal">{doc.durationOrScore}</span>
              ) : null}
              {doc.durationOrScore && doc.credentialCode ? " · " : ""}
              {doc.credentialCode ? `ID: ${doc.credentialCode}` : ""}
            </div>
          )}

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {doc.coreSkills.map((skill) => (
              <span
                key={skill}
                className="border border-ink/15 bg-background px-2 py-0.5 text-[10px] font-medium text-foreground"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Lihat PDF & Link */}
      <div className="flex items-center justify-between gap-2 border-t border-ink/15 pt-3">
        <button
          type="button"
          onClick={() => onOpenPdf(doc)}
          className="sticker inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground"
        >
          <Eye className="h-3.5 w-3.5" />
          Lihat PDF
        </button>
        <a
          href={doc.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-lg border border-ink/25 bg-background px-3 py-1.5 text-xs font-medium text-foreground hover:bg-secondary"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          Link
        </a>
      </div>
    </article>
  );
}

export function CertificatesSection({ onOpenPdf }: CertificatesSectionProps) {
  const [filter, setFilter] = useState<string>("Semua");

  const allItems = useMemo(
    () =>
      CERTIFICATE_CATALOG_IDS.map((id) => PDF_DOCUMENTS[id]).filter((doc): doc is PdfDocumentItem =>
        Boolean(doc),
      ),
    [],
  );

  const filterTabs = useMemo(() => {
    const categories = Array.from(new Set(allItems.map((item) => item.category)));
    return ["Semua", ...categories];
  }, [allItems]);

  const visibleItems = useMemo(() => {
    if (filter === "Semua") return allItems;
    return allItems.filter((doc) => doc.category === filter);
  }, [allItems, filter]);

  return (
    <section
      id="sertifikat"
      className="border-t border-ink/15 bg-secondary/35 px-6 py-16 md:px-10 md:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="reveal flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.28em] text-muted-foreground uppercase">
              Sertifikat
            </p>
            <h2 className="mt-2 font-display text-3xl leading-[1.08] md:text-5xl">
              Arsip <span className="italic text-petal">Sertifikat &amp; Pelatihan</span>.
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-muted-foreground md:text-sm">
            Pratinjau visual sertifikat dan rincian kompetensi, lengkap dengan opsi lihat seluruh
            halaman serta tombol Lihat PDF dan Link.
          </p>
        </div>

        <div className="no-print reveal mt-8 flex flex-wrap gap-2">
          {filterTabs.map((tab) => {
            const count =
              tab === "Semua"
                ? allItems.length
                : allItems.filter((item) => item.category === tab).length;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                aria-pressed={filter === tab}
                className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                  filter === tab
                    ? "sticker bg-primary text-primary-foreground"
                    : "border border-ink/25 bg-card text-foreground/80 hover:border-ink/60"
                }`}
              >
                {tab} ({count})
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {visibleItems.map((doc) => (
            <CertificateCard key={doc.id} doc={doc} onOpenPdf={onOpenPdf} />
          ))}
        </div>
      </div>
    </section>
  );
}
