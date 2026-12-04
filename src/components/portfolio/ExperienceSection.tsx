import { useEffect, useState } from "react";
import { ChevronDown, ExternalLink, Eye, FilePlus2 } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { MultiImageGallery } from "@/components/portfolio/MultiImageGallery";
import {
  EXPERIENCES,
  PDF_DOCUMENTS,
  type ExperienceItem,
  type PdfDocumentItem,
} from "@/data/portfolioData";

interface ExperienceSectionProps {
  onOpenPdf: (doc: PdfDocumentItem) => void;
}

function ExperienceCard({
  item,
  onOpenPdf,
}: {
  item: ExperienceItem;
  onOpenPdf: (doc: PdfDocumentItem) => void;
}) {
  const [mounted, setMounted] = useState(false);
  const [visualMode, setVisualMode] = useState<"mockup" | "chart">("mockup");
  const [showPerMateri, setShowPerMateri] = useState(false);

  useEffect(() => setMounted(true), []);

  const kemendikbudDoc = item.kemendikbudDocId ? PDF_DOCUMENTS[item.kemendikbudDocId] : undefined;
  const mitraDoc = item.mitraDocId ? PDF_DOCUMENTS[item.mitraDocId] : undefined;

  return (
    <article
      className="reveal rounded-[2.25rem] border-[1.5px] border-ink bg-card p-6 md:p-8"
      style={{ boxShadow: "var(--shadow-soft)" }}
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
            <span className="border border-ink/30 bg-primary/60 px-2 py-0.5 text-ink">
              Pengalaman {item.index}
            </span>
            <span>·</span>
            <span>{item.period}</span>
          </div>
          <h3 className="mt-2 font-display text-2xl leading-snug text-foreground md:text-3xl">
            {item.title}
          </h3>
          <p className="mt-0.5 text-xs text-muted-foreground">{item.programName}</p>
        </div>

        {item.competencyScores?.length ? (
          <div className="no-print flex shrink-0 items-center gap-1.5 rounded-xl border border-ink/20 bg-secondary/70 p-1">
            <button
              type="button"
              onClick={() => setVisualMode("mockup")}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                visualMode === "mockup"
                  ? "bg-ink text-background"
                  : "text-foreground/75 hover:text-foreground"
              }`}
            >
              Galeri Visual
            </button>
            <button
              type="button"
              onClick={() => setVisualMode("chart")}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                visualMode === "chart"
                  ? "bg-ink text-background"
                  : "text-foreground/75 hover:text-foreground"
              }`}
            >
              Grafik Kompetensi
            </button>
          </div>
        ) : null}
      </div>

      <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-[1.35fr_0.65fr]">
        {visualMode === "mockup" || !item.competencyScores?.length ? (
          <MultiImageGallery
            images={item.galleryImages}
            manualReplaceHint={item.manualReplaceHint}
            altPrefix={item.title}
          />
        ) : (
          <div className="flex h-full flex-col justify-between gap-2 rounded-2xl border border-ink/20 bg-background p-4">
            <div className="flex items-center justify-between text-[11px] font-semibold text-foreground">
              <span className="font-mono">CAPAIAN 10 UNIT KOMPETENSI</span>
              <span className="border border-ink/20 bg-primary/40 px-2 py-0.5 text-[10px]">
                Nilai 89–100
              </span>
            </div>
            <div className="h-64 w-full">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={item.competencyScores}
                    margin={{ top: 6, right: 10, left: -18, bottom: 4 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.8 0.03 85)" />
                    <XAxis dataKey="code" tick={{ fontSize: 10 }} />
                    <YAxis domain={[75, 100]} tick={{ fontSize: 10 }} />
                    <Tooltip
                      formatter={(val: number) => [`${val} / 100`, "Nilai"]}
                      labelFormatter={(label) => {
                        const found = item.competencyScores?.find((s) => s.code === label);
                        return found ? `${found.code}: ${found.name}` : String(label);
                      }}
                    />
                    <Bar
                      dataKey="score"
                      fill="oklch(0.82 0.16 88)"
                      stroke="oklch(0.245 0.03 70)"
                      strokeWidth={1}
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                  Memuat grafik...
                </div>
              )}
            </div>
          </div>
        )}

        <div className="flex flex-col justify-between gap-3 text-xs leading-relaxed">
          <div className="rounded-xl border border-ink/12 bg-background/80 p-3">
            <span className="font-semibold tracking-wider text-petal uppercase">Masalah</span>
            <p className="mt-1 text-foreground/85">{item.problem}</p>
          </div>
          <div className="rounded-xl border border-ink/12 bg-background/80 p-3">
            <span className="font-semibold tracking-wider text-petal uppercase">Solusi</span>
            <p className="mt-1 text-foreground/85">{item.solution}</p>
          </div>
          <div className="rounded-xl border border-ink/12 bg-background/80 p-3">
            <span className="font-semibold tracking-wider text-petal uppercase">Hasil</span>
            <p className="mt-1 text-foreground/85">{item.result}</p>
          </div>
        </div>
      </div>

      {/* Separated Certificates (Kemendikbud & Mitra Perusahaan) */}
      {(kemendikbudDoc || mitraDoc) && (
        <div className="mt-8 border-t border-ink/15 pt-6">
          <p className="text-xs font-semibold tracking-[0.22em] text-muted-foreground uppercase">
            Sertifikat Kelulusan &amp; Kepesertaan (Mitra &amp; Penyelenggara)
          </p>

          <div className="mt-4 grid gap-6 md:grid-cols-2">
            {kemendikbudDoc ? (
              <div className="flex flex-col justify-between gap-3 rounded-2xl border border-ink/20 bg-background p-4">
                <div>
                  <span className="border border-ink/20 bg-secondary px-2 py-0.5 text-[10px] font-semibold uppercase">
                    01 · Penyelenggara (Kemendikbudristek)
                  </span>
                  <h4 className="mt-2 font-display text-lg text-foreground">
                    {kemendikbudDoc.title}
                  </h4>
                </div>
                <div className="overflow-hidden rounded-xl border border-ink/15 bg-white">
                  {kemendikbudDoc.previewImages?.[0] ? (
                    <img
                      src={kemendikbudDoc.previewImages[0]}
                      alt={kemendikbudDoc.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-64 w-full object-contain"
                    />
                  ) : (
                    <iframe
                      src={`${kemendikbudDoc.url}#toolbar=0&navpanes=0&view=FitH`}
                      title={kemendikbudDoc.title}
                      className="h-64 w-full"
                      loading="lazy"
                    />
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenPdf(kemendikbudDoc)}
                    className="sticker inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Lihat PDF
                  </button>
                  <a
                    href={kemendikbudDoc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-ink/25 bg-card px-3 py-1.5 text-xs font-medium text-foreground hover:bg-secondary"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Link
                  </a>
                </div>
              </div>
            ) : null}

            {mitraDoc ? (
              <div className="flex flex-col justify-between gap-3 rounded-2xl border border-ink/20 bg-background p-4">
                <div>
                  <span className="border border-ink/20 bg-primary/50 px-2 py-0.5 text-[10px] font-semibold uppercase">
                    02 · Mitra Perusahaan (PT Ctech ERP Indonesia)
                  </span>
                  <h4 className="mt-2 font-display text-lg text-foreground">{mitraDoc.title}</h4>
                </div>
                <div className="overflow-hidden rounded-xl border border-ink/15 bg-white">
                  <img
                    src="/assets/previews/msib_ctech_p1.png"
                    alt="Preview sertifikat kelulusan PT Ctech ERP Indonesia"
                    loading="lazy"
                    className="h-64 w-full object-contain"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenPdf(mitraDoc)}
                    className="sticker inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Lihat PDF
                  </button>
                  <a
                    href={mitraDoc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-ink/25 bg-card px-3 py-1.5 text-xs font-medium text-foreground hover:bg-secondary"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Link
                  </a>
                </div>
              </div>
            ) : null}
          </div>

          {/* Per-Materi Certificates inside Grid (Downward Arrow Dropdown) */}
          {item.perMateriSlots.length > 0 ? (
            <div className="no-print mt-5 rounded-2xl border border-ink/20 bg-secondary/50 p-4">
              <button
                type="button"
                onClick={() => setShowPerMateri((prev) => !prev)}
                aria-expanded={showPerMateri}
                className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
              >
                <div>
                  <span className="text-[11px] font-semibold tracking-wider text-petal uppercase">
                    Sertifikat per Materi · {item.perMateriSlots.length} Modul (Tampilan Grid)
                  </span>
                  <p className="mt-0.5 text-sm font-semibold text-foreground">
                    {showPerMateri
                      ? "Tutup Grid Preview Sertifikat per Materi"
                      : "Lihat Seluruh Sertifikat per Materi (Dummy · Siap Diisi)"}
                  </p>
                </div>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-ink/25 bg-card text-foreground">
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-300 ${
                      showPerMateri ? "rotate-180" : ""
                    }`}
                  />
                </span>
              </button>

              {showPerMateri ? (
                <div className="mt-5 grid gap-4 border-t border-ink/15 pt-5 sm:grid-cols-2 lg:grid-cols-3">
                  {item.perMateriSlots.map((slot) => (
                    <div
                      key={slot.id}
                      className="flex flex-col justify-between gap-3 rounded-2xl border border-ink/20 bg-background p-4"
                    >
                      <div>
                        <span className="border border-ink/20 bg-secondary px-2 py-0.5 text-[10px] font-semibold uppercase">
                          {slot.slotLabel}
                        </span>
                        <h5 className="mt-1.5 font-display text-sm leading-snug text-foreground">
                          {slot.title}
                        </h5>
                      </div>

                      {slot.previewImage ? (
                        <img
                          src={slot.previewImage}
                          alt={slot.title}
                          loading="lazy"
                          className="aspect-[16/11] w-full rounded-xl border border-ink/15 bg-white object-contain"
                        />
                      ) : slot.pdfUrl ? (
                        <iframe
                          src={`${slot.pdfUrl}#toolbar=0&navpanes=0&view=FitH`}
                          title={slot.title}
                          className="aspect-[16/11] w-full rounded-xl border border-ink/15 bg-white"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex aspect-[16/11] w-full flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-ink/25 bg-secondary/40 px-3 text-center">
                          <FilePlus2 className="h-6 w-6 text-petal" />
                          <p className="text-[11px] font-semibold text-foreground">
                            Dummy Preview Sertifikat
                          </p>
                          <p className="text-[10px] text-muted-foreground">
                            Isi gambar/PDF di <span className="font-mono">perMateriSlots</span>
                          </p>
                        </div>
                      )}

                      {slot.pdfUrl ? (
                        <a
                          href={slot.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1 rounded-lg border border-ink/25 bg-card px-2.5 py-1.5 text-[11px] font-medium text-foreground hover:bg-secondary"
                        >
                          <ExternalLink className="h-3 w-3" />
                          Link PDF
                        </a>
                      ) : null}
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      )}
    </article>
  );
}

export function ExperienceSection({ onOpenPdf }: ExperienceSectionProps) {
  return (
    <section id="pengalaman" className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-20">
      <div className="reveal flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.28em] text-muted-foreground uppercase">
            Pengalaman
          </p>
          <h2 className="mt-2 font-display text-3xl leading-[1.08] md:text-5xl">
            Rekam jejak <span className="italic text-petal">Pengalaman &amp; Program</span>.
          </h2>
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-muted-foreground md:text-sm">
          Ringkasan pengalaman lapangan, pencapaian hasil, serta arsip sertifikat dan dokumen
          terkait.
        </p>
      </div>

      <div className="mt-10 grid gap-8">
        {EXPERIENCES.map((item) => (
          <ExperienceCard key={item.id} item={item} onOpenPdf={onOpenPdf} />
        ))}
      </div>
    </section>
  );
}
