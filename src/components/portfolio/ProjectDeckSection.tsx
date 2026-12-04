import { useEffect, useState } from "react";
import { CheckCircle2, ExternalLink, Eye, Globe, Images } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { MultiImageGallery } from "@/components/portfolio/MultiImageGallery";
import {
  BATIK_UAT_BREAKDOWN,
  FLAGSHIP_PROJECTS,
  PDF_DOCUMENTS,
  type FlagshipProject,
  type PdfDocumentItem,
} from "@/data/portfolioData";

interface ProjectDeckSectionProps {
  onOpenPdf: (doc: PdfDocumentItem) => void;
}

function Slide2Visual({ project }: { project: FlagshipProject }) {
  const [mounted, setMounted] = useState(false);
  const [tab, setTab] = useState<"bukti" | "galeri">("bukti");

  useEffect(() => setMounted(true), []);

  if (project.kind === "figma") {
    return (
      <div className="flex h-full flex-col justify-between gap-2.5 rounded-2xl border border-ink/20 bg-background p-3.5">
        <div className="flex items-center justify-between text-[11px] font-semibold text-foreground">
          <span className="inline-flex items-center gap-1.5 font-mono uppercase">
            <Images className="h-3.5 w-3.5 text-petal" />
            GALERI HASIL (GESER · {project.resultGallery.length} GAMBAR)
          </span>
          <span className="border border-ink/20 bg-primary/40 px-2 py-0.5 text-[10px]">
            {project.contextLabel}
          </span>
        </div>
        <MultiImageGallery
          images={project.resultGallery}
          manualReplaceHint="Ganti Manual · Tambah Foto Hasil"
          altPrefix={project.title}
        />
      </div>
    );
  }

  const scenarios = [
    "Login & Registrasi Pelanggan",
    "Katalog Kaos & Bahan",
    "Kalkulator Estimasi Biaya",
    "Unggah Desain Custom",
    "Tracking Status Pesanan",
    "Riwayat Transaksi",
    "Panel Admin Konveksi",
  ];

  return (
    <div className="flex h-full flex-col justify-between gap-3 rounded-2xl border border-ink/20 bg-background p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 pb-2 text-[11px] font-semibold text-foreground">
        <span className="font-mono uppercase">
          {project.kind === "batik" ? "UAT (n=30) & BLACK BOX (%)" : "BLACK BOX (7/7) & LOA"}
        </span>
        <div className="no-print flex items-center gap-1 rounded-lg border border-ink/20 bg-secondary/70 p-0.5">
          <button
            type="button"
            onClick={() => setTab("bukti")}
            className={`cursor-pointer rounded-md px-2.5 py-1 text-[10px] font-semibold transition-all ${
              tab === "bukti"
                ? "bg-ink text-background"
                : "text-foreground/75 hover:text-foreground"
            }`}
          >
            {project.kind === "batik" ? "Grafik UAT" : "Validasi & LOA"}
          </button>
          <button
            type="button"
            onClick={() => setTab("galeri")}
            className={`cursor-pointer rounded-md px-2.5 py-1 text-[10px] font-semibold transition-all ${
              tab === "galeri"
                ? "bg-ink text-background"
                : "text-foreground/75 hover:text-foreground"
            }`}
          >
            Galeri Hasil ({project.resultGallery.length})
          </button>
        </div>
      </div>

      {tab === "galeri" ? (
        <MultiImageGallery
          images={project.resultGallery}
          manualReplaceHint="Ganti Manual · Tambah Foto Hasil"
          altPrefix={project.title}
        />
      ) : project.kind === "batik" ? (
        <div className="h-64 w-full">
          {mounted ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={BATIK_UAT_BREAKDOWN}
                layout="vertical"
                margin={{ top: 4, right: 18, left: 4, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.8 0.03 85)" />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 10 }} />
                <YAxis type="category" dataKey="group" width={115} tick={{ fontSize: 10 }} />
                <Tooltip formatter={(val: number) => [`${val}%`, "Skor"]} />
                <Bar dataKey="score" radius={[0, 6, 6, 0]}>
                  {BATIK_UAT_BREAKDOWN.map((entry, idx) => (
                    <Cell
                      key={entry.group}
                      fill={idx === 3 ? "oklch(0.72 0.17 62)" : "oklch(0.82 0.16 88)"}
                      stroke="oklch(0.245 0.03 70)"
                      strokeWidth={1}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
              Memuat grafik...
            </div>
          )}
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-[1.15fr_0.85fr]">
          <div className="grid gap-1.5">
            {scenarios.map((item, idx) => (
              <div
                key={item}
                className="flex items-center justify-between rounded-lg border border-ink/12 bg-card px-2.5 py-1 text-[11px]"
              >
                <span>
                  <strong className="mr-1.5 font-mono text-[10px] text-petal">0{idx + 1}</strong>
                  {item}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-leaf">
                  <CheckCircle2 className="h-3 w-3" /> Valid
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-ink/15 bg-card p-2">
            <div className="mb-1.5 text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
              Preview LOA Jurnal JATI
            </div>
            <img
              src="/assets/previews/loa_jati_p1.png"
              alt="Preview surat LOA Jurnal JATI ITN Malang"
              loading="lazy"
              className="h-52 w-full rounded-lg border border-ink/10 bg-white object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectCard({
  project,
  onOpenPdf,
}: {
  project: FlagshipProject;
  onOpenPdf: (doc: PdfDocumentItem) => void;
}) {
  const [slide, setSlide] = useState<1 | 2>(1);

  return (
    <article
      className="reveal rounded-[2.25rem] border-[1.5px] border-ink bg-card p-6 md:p-8"
      style={{ boxShadow: "var(--shadow-soft)" }}
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
            <span className="border border-ink/30 bg-primary/60 px-2 py-0.5 text-ink">
              Proyek {project.index}
            </span>
            <span>·</span>
            <span>{project.contextLabel}</span>
          </div>
          <h3 className="mt-2 font-display text-2xl leading-snug text-foreground md:text-3xl">
            {project.title}
          </h3>
          <p className="mt-0.5 text-xs text-muted-foreground">{project.subtitle}</p>
        </div>

        <div className="no-print flex shrink-0 items-center gap-1.5 rounded-xl border border-ink/20 bg-secondary/70 p-1">
          <button
            type="button"
            onClick={() => setSlide(1)}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              slide === 1 ? "bg-ink text-background" : "text-foreground/75 hover:text-foreground"
            }`}
          >
            Slide 1 · Visual &amp; Masalah
          </button>
          <button
            type="button"
            onClick={() => setSlide(2)}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              slide === 2 ? "bg-ink text-background" : "text-foreground/75 hover:text-foreground"
            }`}
          >
            Slide 2 · Bukti &amp; Hasil
          </button>
        </div>
      </div>

      {/* 80% Visual Left / 20% Concise Masalah->Solusi->Hasil Right */}
      <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-[1.35fr_0.65fr] print:hidden">
        {slide === 1 ? (
          <MultiImageGallery
            images={project.galleryImages}
            manualReplaceHint={project.manualReplaceHint}
            altPrefix={project.title}
          />
        ) : (
          <Slide2Visual project={project} />
        )}

        <div className="flex flex-col justify-between gap-4">
          {slide === 1 ? (
            <div className="space-y-3 text-xs leading-relaxed">
              <div className="rounded-xl border border-ink/12 bg-background/80 p-3">
                <span className="font-semibold tracking-wider text-petal uppercase">Masalah</span>
                <p className="mt-1 text-foreground/85">{project.slide1.problem}</p>
              </div>
              <div className="rounded-xl border border-ink/12 bg-background/80 p-3">
                <span className="font-semibold tracking-wider text-petal uppercase">Solusi</span>
                <p className="mt-1 text-foreground/85">{project.slide1.solution}</p>
              </div>
              {project.honestNote ? (
                <div className="rounded-xl border border-ink/15 bg-secondary/70 px-3 py-2 text-[11px] text-foreground/80">
                  {project.honestNote}
                </div>
              ) : null}
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {project.slide1.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-ink/20 bg-secondary px-2 py-0.5 text-[10px] font-semibold text-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-3 text-xs leading-relaxed">
              <div className="grid grid-cols-3 gap-2">
                {project.slide2.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-ink/15 bg-secondary/60 p-2.5 text-center"
                  >
                    <div className="font-display text-lg text-foreground">{m.value}</div>
                    <div className="text-[10px] text-muted-foreground">{m.label}</div>
                  </div>
                ))}
              </div>
              <div className="rounded-xl border border-ink/12 bg-background/80 p-3">
                <span className="font-semibold tracking-wider text-petal uppercase">Hasil</span>
                <p className="mt-1 text-foreground/85">{project.slide2.result}</p>
              </div>
              <div className="rounded-xl border border-ink/12 bg-background/80 p-3">
                <span className="font-semibold tracking-wider text-petal uppercase">Belajar</span>
                <p className="mt-1 text-foreground/85">{project.slide2.learning}</p>
              </div>
            </div>
          )}

          {/* External Project Link if available */}
          {project.externalUrl ? (
            <div className="flex flex-wrap items-center gap-2 border-t border-ink/15 pt-3">
              <a
                href={project.externalUrl.href}
                target="_blank"
                rel="noopener noreferrer"
                className="sticker inline-flex items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 text-xs font-semibold text-background"
              >
                <Globe className="h-3.5 w-3.5" />
                {project.externalUrl.label}
              </a>
            </div>
          ) : null}
        </div>
      </div>

      {/* Separated Documents Grid Below Card (Matching ExperienceSection) */}
      {project.documents.length > 0 ? (
        <div className="mt-8 border-t border-ink/15 pt-6">
          <p className="text-xs font-semibold tracking-[0.22em] text-muted-foreground uppercase">
            {project.kind === "figma"
              ? "Dokumen Prototipe Desain (Figma)"
              : "Jurnal Ilmiah, Surat LOA & Dokumen Pendukung"}
          </p>

          <div className="mt-4 grid gap-6 md:grid-cols-2">
            {project.documents.map((docRef, idx) => {
              const doc = PDF_DOCUMENTS[docRef.docId];
              if (!doc) return null;
              const isHighlightedTag = idx % 2 === 1;
              return (
                <div
                  key={doc.id}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-ink/20 bg-background p-4"
                >
                  <div>
                    <span
                      className={`border border-ink/20 px-2 py-0.5 text-[10px] font-semibold uppercase ${
                        isHighlightedTag ? "bg-primary/50" : "bg-secondary"
                      }`}
                    >
                      0{idx + 1} · {docRef.label}
                    </span>
                    <h4 className="mt-2 font-display text-lg text-foreground">{doc.title}</h4>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {doc.issuer} · {doc.date}
                      {doc.durationOrScore ? ` · ${doc.durationOrScore}` : ""}
                    </p>
                  </div>

                  <div className="overflow-hidden rounded-xl border border-ink/15 bg-white">
                    {doc.previewImages?.[0] ? (
                      <img
                        src={doc.previewImages[0]}
                        alt={`Preview ${doc.title}`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-64 w-full object-contain"
                      />
                    ) : (
                      <iframe
                        src={`${doc.url}#toolbar=0&navpanes=0&view=FitH`}
                        title={doc.title}
                        className="h-64 w-full"
                        loading="lazy"
                      />
                    )}
                  </div>

                  <div className="flex items-center gap-2">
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
                      className="inline-flex items-center gap-1 rounded-lg border border-ink/25 bg-card px-3 py-1.5 text-xs font-medium text-foreground hover:bg-secondary"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Link
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* Print layout */}
      <div className="mt-4 hidden gap-4 print:grid print:grid-cols-2">
        <div className="space-y-1.5 rounded-xl border border-ink/20 p-3 text-xs">
          <div>
            <strong>Masalah:</strong> {project.slide1.problem}
          </div>
          <div>
            <strong>Solusi:</strong> {project.slide1.solution}
          </div>
        </div>
        <div className="space-y-1.5 rounded-xl border border-ink/20 p-3 text-xs">
          <div>
            <strong>Hasil:</strong> {project.slide2.result}
          </div>
          <div>
            <strong>Pembelajaran:</strong> {project.slide2.learning}
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectDeckSection({ onOpenPdf }: ProjectDeckSectionProps) {
  return (
    <section id="proyek" className="border-t border-ink/15 bg-secondary/35">
      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-20">
        <div className="reveal flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.28em] text-muted-foreground uppercase">
              Proyek
            </p>
            <h2 className="mt-2 font-display text-3xl leading-[1.08] md:text-5xl">
              Kumpulan <span className="italic text-petal">Proyek &amp; Karya</span>.
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-muted-foreground md:text-sm">
            Dokumentasi visual, alur masalah hingga hasil, serta tautan dokumen dan publikasi
            pendukung.
          </p>
        </div>

        <div className="mt-10 grid gap-8">
          {FLAGSHIP_PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} onOpenPdf={onOpenPdf} />
          ))}
        </div>
      </div>
    </section>
  );
}
