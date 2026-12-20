import { useMemo, useState } from "react";

import { PdfDocumentCard } from "@/components/portfolio/PdfDocumentCard";
import { CERTIFICATE_CATALOG_IDS, PDF_DOCUMENTS, type PdfDocumentItem } from "@/data/portfolioData";

interface CertificatesSectionProps {
  onOpenPdf: (doc: PdfDocumentItem) => void;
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
            Pratinjau sertifikat dan rincian kompetensi lengkap dengan tombol Lihat PDF.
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
          {visibleItems.map((doc, index) => (
            <PdfDocumentCard
              key={doc.id}
              label={doc.issuer}
              date={doc.date}
              title={doc.title}
              certificateNumber={doc.credentialCode}
              previewImage={doc.previewImages?.[0]}
              documentUrl={doc.url}
              actionLabel="Lihat PDF"
              highlighted={index % 2 === 1}
              showAwardIcon
              onOpen={() => onOpenPdf(doc)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
