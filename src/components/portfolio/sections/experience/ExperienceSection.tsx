import { useEffect, useState } from "react";
import { Eye, ArrowRight, ChevronDown } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { PdfDocumentCard } from "@/components/portfolio/PdfDocumentCard";
import odooLogo from "@/assets/images/skills/odoo.svg";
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
  const [showPerMateri, setShowPerMateri] = useState(false);

  useEffect(() => setMounted(true), []);

  const competencyScores = item.competencyScores ?? [];
  const workflowSteps = item.workflowSteps ?? [];
  const conceptualModules = item.conceptualModules ?? [];
  const perMateriCertificates = item.perMateriSlots.flatMap((slot) => {
    const source = slot.pdfUrl ?? slot.previewImage;
    return source ? [{ slot, source }] : [];
  });
  const averageScore = competencyScores.length
    ? competencyScores.reduce((total, entry) => total + entry.score, 0) / competencyScores.length
    : undefined;
  const summaryMetrics = [
    { label: "Rata-rata nilai", value: averageScore?.toFixed(1) ?? "—", unit: "/ 100" },
    { label: "Unit kompetensi", value: String(competencyScores.length), unit: "modul" },
    {
      label: "Durasi belajar",
      value: item.durationHours ? String(item.durationHours) : "—",
      unit: "jam",
    },
  ];
  const kemendikbudDoc = item.kemendikbudDocId ? PDF_DOCUMENTS[item.kemendikbudDocId] : undefined;
  const mitraDoc = item.mitraDocId ? PDF_DOCUMENTS[item.mitraDocId] : undefined;
  const featuredCertificate = kemendikbudDoc ?? mitraDoc;
  const experienceDocuments = [
    ...(kemendikbudDoc
      ? [
          {
            doc: kemendikbudDoc,
            label: "01 · Penyelenggara (Kemendikbudristek)",
            highlighted: false,
          },
        ]
      : []),
    ...(mitraDoc
      ? [
          {
            doc: mitraDoc,
            label: "02 · Mitra Perusahaan (PT Ctech ERP Indonesia)",
            highlighted: true,
          },
        ]
      : []),
  ].filter(({ doc }) => doc.id !== featuredCertificate?.id);

  return (
    <article
      className="reveal overflow-hidden rounded-[2rem] border-[1.5px] border-ink bg-card"
      style={{ boxShadow: "var(--shadow-soft)" }}
    >
      <header className="border-b border-ink/15 bg-secondary/25 p-4 md:p-6">
        <div className="grid gap-4 md:grid-cols-[112px_minmax(0,1fr)] md:gap-5">
          <div
            className="flex h-24 w-24 flex-col items-center justify-center rounded-2xl border-2 border-ink bg-primary text-ink"
            style={{ boxShadow: "4px 4px 0 var(--ink)" }}
            aria-label={`Pengalaman ${item.index}`}
          >
            <span className="font-display text-5xl font-bold leading-none">{item.index}</span>
            <span className="mt-1 text-[8px] font-bold tracking-[0.16em] uppercase">
              Experience
            </span>
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-ink/20 bg-card px-2.5 py-1 text-[10px] font-bold tracking-wider text-foreground uppercase">
                {item.badge}
              </span>
              <span className="text-xs font-medium text-foreground/75">
                {item.period}
                {item.creditUnits ? ` · ${item.creditUnits} SKS` : ""}
              </span>
            </div>

            <h3 className="mt-3 font-display text-3xl leading-tight text-foreground md:text-4xl">
              {item.roleTitle ?? item.title}
            </h3>
            <p className="mt-1 text-sm font-semibold text-petal">{item.title}</p>
            <p className="mt-1 max-w-3xl text-[11px] leading-relaxed text-muted-foreground">
              {item.programName}
            </p>

            {item.organizationLabels?.length ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {item.organizationLabels.map((organization) => (
                  <span
                    key={organization}
                    className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-background px-2.5 py-1 text-[10px] font-medium text-foreground"
                  >
                    {organization === "Odoo 17" ? (
                      <img src={odooLogo} alt="" className="h-3.5 w-3.5 object-contain" />
                    ) : null}
                    {organization}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3 md:ml-[132px] md:gap-3">
          {summaryMetrics.map((metric) => (
            <div key={metric.label} className="rounded-xl border border-ink/15 bg-card px-3 py-2.5">
              <p className="text-[10px] font-semibold tracking-wide text-foreground/70 uppercase">
                {metric.label}
              </p>
              <p className="mt-1 font-sans text-xl font-bold leading-tight text-foreground sm:text-2xl">
                {metric.value}
                <span className="ml-1 text-xs font-semibold text-foreground/70">{metric.unit}</span>
              </p>
            </div>
          ))}
        </div>
      </header>

      <div className="grid gap-4 p-4 md:p-6 xl:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
        <section className="min-w-0 rounded-2xl border border-ink/15 bg-secondary/35 p-3 md:p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[9px] font-bold tracking-[0.18em] text-petal uppercase">
                Sertifikat Resmi
              </p>
              <h4 className="mt-1 font-display text-lg leading-snug text-foreground">
                {featuredCertificate?.shortLabel ?? "Bukti Kepesertaan"}
              </h4>
            </div>
          </div>

          <div className="mt-3 flex h-[240px] items-center justify-center overflow-hidden rounded-xl border border-ink/15 bg-white sm:h-[300px] xl:h-[330px]">
            {featuredCertificate?.previewImages?.[0] ? (
              <img
                src={featuredCertificate.previewImages[0]}
                alt={`Pratinjau ${featuredCertificate.title}`}
                loading="lazy"
                className="h-full w-full object-contain p-2"
              />
            ) : (
              <div className="flex flex-col items-center gap-2 text-center text-muted-foreground">
                <Eye className="h-8 w-8 text-petal" />
                <span className="text-xs">Pratinjau sertifikat resmi</span>
              </div>
            )}
          </div>

          {featuredCertificate ? (
            <button
              type="button"
              onClick={() => onOpenPdf(featuredCertificate)}
              className="sticker inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground"
            >
              <Eye className="h-4 w-4" />
              Lihat Sertifikat
            </button>
          ) : null}
        </section>

        <section className="min-w-0 rounded-2xl border border-ink/15 bg-background p-3 md:p-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[9px] font-bold tracking-[0.18em] text-petal uppercase">
                Capaian Pembelajaran
              </p>
              <h4 className="mt-1 font-display text-xl text-foreground">Skor per Kompetensi</h4>
              <p className="mt-0.5 text-[10px] text-muted-foreground">Nilai akhir · skala 0–100</p>
            </div>
          </div>

          <div className="mt-2 h-[290px] w-full sm:h-[330px]">
            {mounted && competencyScores.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={competencyScores}
                  layout="vertical"
                  margin={{ top: 4, right: 28, left: 0, bottom: 4 }}
                >
                  <CartesianGrid horizontal={false} stroke="oklch(0.8 0.03 85)" />
                  <XAxis
                    type="number"
                    domain={[0, 100]}
                    ticks={[0, 50, 100]}
                    tick={{ fontSize: 8, fill: "oklch(0.45 0.03 70)" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={132}
                    tick={{ fontSize: 9, fill: "oklch(0.35 0.03 70)" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    formatter={(value: number) => [`${value} / 100`, "Nilai"]}
                    contentStyle={{ fontSize: 10, borderRadius: 8 }}
                  />
                  <Bar
                    dataKey="score"
                    fill="oklch(0.82 0.16 88)"
                    stroke="oklch(0.245 0.03 70)"
                    strokeWidth={1}
                    radius={[0, 5, 5, 0]}
                    barSize={14}
                  >
                    <LabelList
                      dataKey="score"
                      position="right"
                      fill="oklch(0.35 0.03 70)"
                      fontSize={9}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                {competencyScores.length
                  ? "Memuat grafik capaian..."
                  : "Data capaian belum tersedia."}
              </div>
            )}
          </div>
        </section>
      </div>

      <section className="border-t border-ink/15 px-4 pb-5 md:px-6 md:pb-6">
        <div className="flex flex-wrap items-end justify-between gap-2 pt-4">
          <div>
            <p className="text-[9px] font-bold tracking-[0.18em] text-petal uppercase">
              Kerangka Praktik
            </p>
            <h4 className="mt-1 font-display text-lg text-foreground">Alur Pembelajaran</h4>
          </div>
          <span className="text-[10px] text-muted-foreground">
            Metodologi generik · tanpa data klien
          </span>
        </div>

        {workflowSteps.length ? (
          <div className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
            {workflowSteps.map((step, index) => (
              <div
                key={step}
                className="flex min-h-16 items-center gap-3 rounded-xl border border-ink/15 bg-background px-3 py-2.5"
              >
                <span className="font-sans text-base font-bold text-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-semibold leading-snug text-foreground">{step}</span>
              </div>
            ))}
          </div>
        ) : null}

        {conceptualModules.length ? (
          <div className="mt-3 rounded-xl border border-ink/15 bg-secondary/40 px-3 py-3">
            <p className="text-[8px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
              Siklus ERP Konseptual
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-2">
              {conceptualModules.map((module, index) => (
                <span key={module} className="inline-flex items-center gap-2">
                  <span className="rounded-md border border-ink/15 bg-card px-2.5 py-1 text-[10px] font-semibold text-foreground">
                    {module}
                  </span>
                  {index < conceptualModules.length - 1 ? (
                    <ArrowRight aria-hidden="true" className="h-3 w-3 text-petal" />
                  ) : null}
                </span>
              ))}
            </div>
          </div>
        ) : null}
      </section>

      {/* Separated Certificates (Kemendikbud & Mitra Perusahaan) */}
      {experienceDocuments.length > 0 && (
        <div className="mx-4 mt-4 mb-4 rounded-2xl border border-ink/15 bg-secondary/20 p-4 md:mx-6 md:mt-5 md:mb-6 md:p-5">
          <p className="text-xs font-semibold tracking-[0.22em] text-muted-foreground uppercase">
            Dokumen Pendukung
          </p>

          <div className="mt-4 grid gap-6 md:grid-cols-2">
            {experienceDocuments.map(({ doc, label, highlighted }) => (
              <PdfDocumentCard
                key={doc.id}
                label={label}
                date={doc.date}
                title={doc.title}
                certificateNumber={doc.credentialCode}
                previewImage={doc.previewImages?.[0]}
                documentUrl={doc.url}
                metadata={doc.durationOrScore}
                actionLabel="Lihat Sertifikat"
                highlighted={highlighted}
                onOpen={() => onOpenPdf(doc)}
              />
            ))}
          </div>

          {/* Per-Materi Certificates inside Grid (Downward Arrow Dropdown) */}
          {perMateriCertificates.length > 0 ? (
            <div className="no-print mt-5 rounded-2xl border border-ink/20 bg-secondary/50 p-4">
              <button
                type="button"
                onClick={() => setShowPerMateri((prev) => !prev)}
                aria-expanded={showPerMateri}
                aria-label={
                  showPerMateri
                    ? "Sembunyikan sertifikat per materi"
                    : "Tampilkan sertifikat per materi"
                }
                className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
              >
                <span className="text-[11px] font-semibold tracking-wider text-petal uppercase">
                  Sertifikat per Materi · {perMateriCertificates.length} Modul
                </span>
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
                  {perMateriCertificates.map(({ slot, source }) => {
                    return (
                      <PdfDocumentCard
                        key={slot.id}
                        label={slot.slotLabel}
                        date={slot.date}
                        title={slot.title}
                        certificateNumber={slot.certificateNumber}
                        previewImage={slot.previewImage}
                        documentUrl={source}
                        actionLabel={slot.pdfUrl ? "Lihat PDF" : "Lihat Sertifikat"}
                        onOpen={() =>
                          onOpenPdf({
                            id: slot.id,
                            title: slot.title,
                            shortLabel: slot.slotLabel,
                            issuer: "PT Ctech ERP Indonesia",
                            date: slot.date,
                            credentialCode: slot.certificateNumber || undefined,
                            category: "MSIB & ERP",
                            coreSkills: [],
                            summary: "Sertifikat materi MSIB Batch 7.",
                            url: source,
                            previewImages: slot.previewImage ? [slot.previewImage] : undefined,
                            previewOnly: !slot.pdfUrl,
                          })
                        }
                      />
                    );
                  })}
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
            Rekam jejak <span className="italic text-petal">Pengalaman &amp; Capaian</span>.
          </h2>
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-muted-foreground md:text-sm">
          Ringkasan pengalaman, pencapaian hasil, serta arsip sertifikat dan dokumen terkait.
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
