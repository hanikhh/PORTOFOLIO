import { Fragment, type ReactNode, useEffect, useState } from "react";
import { ExternalLink, Globe } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { MultiImageGallery } from "@/components/portfolio/MultiImageGallery";
import { PdfDocumentCard } from "@/components/portfolio/PdfDocumentCard";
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

function renderInlineFormatting(text: string): ReactNode[] {
  return text.split(/(\*\*.+?\*\*|\*.+?\*)/g).map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }

    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }

    return <Fragment key={index}>{part}</Fragment>;
  });
}

function ProjectValidationTable({
  table,
}: {
  table: NonNullable<FlagshipProject["validationTable"]>;
}) {
  const columnWidths =
    table.headers.length === 3
      ? ["42%", "29%", "29%"]
      : table.headers.length === 4
        ? ["7%", "28%", "43%", "22%"]
        : undefined;

  return (
    <div className="min-w-0 overflow-x-auto rounded-lg border border-ink/15">
      <table
        className={`w-full ${
          table.headers.length === 3 ? "min-w-[480px]" : "min-w-[560px]"
        } table-fixed border-collapse text-[10px]`}
      >
        <colgroup>
          {table.headers.map((header, index) => (
            <col
              key={`${header}-${index}`}
              style={columnWidths ? { width: columnWidths[index] } : undefined}
            />
          ))}
        </colgroup>
        <thead>
          <tr className="bg-accent/75 text-accent-foreground">
            {table.headers.map((header, index) => (
              <th
                key={`${header}-${index}`}
                scope="col"
                className="border-r border-ink/15 px-2 py-2 text-center font-bold last:border-r-0"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIndex) => (
            <tr key={rowIndex} className={rowIndex % 2 === 0 ? "bg-card" : "bg-secondary/40"}>
              {table.headers.map((_, columnIndex) => (
                <td
                  key={columnIndex}
                  className={`h-10 border-t border-r border-ink/10 px-3 py-2 align-middle leading-relaxed last:border-r-0 ${
                    table.headers.length === 3 && columnIndex > 0
                      ? "text-center whitespace-nowrap"
                      : ""
                  }`}
                >
                  {row[columnIndex] ?? ""}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ScoreBreakdownChart({
  data,
  highlightGroup,
  mounted,
}: {
  data: { group: string; score: number }[];
  highlightGroup: string;
  mounted: boolean;
}) {
  return (
    <div className="h-64 w-full">
      {mounted ? (
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 4, right: 18, left: 4, bottom: 4 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.8 0.03 85)" />
            <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 10 }} />
            <YAxis type="category" dataKey="group" width={115} tick={{ fontSize: 10 }} />
            <Tooltip formatter={(val: number) => [`${val}%`, "Skor"]} />
            <Bar dataKey="score" radius={[0, 6, 6, 0]}>
              {data.map((entry) => {
                const isHighlighted = entry.group === highlightGroup;
                const fill = isHighlighted ? "oklch(0.72 0.17 62)" : "oklch(0.82 0.16 88)";

                return (
                  <Cell
                    key={entry.group}
                    fill={fill}
                    stroke="oklch(0.245 0.03 70)"
                    strokeWidth={1}
                  />
                );
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      ) : (
        <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
          Memuat grafik...
        </div>
      )}
    </div>
  );
}

const DATA_SCIENCE_TABS = [
  { id: "understanding", label: "Eksplorasi Data" },
  { id: "cleansing", label: "Data Cleansing" },
  { id: "annotation", label: "Data Annotation" },
] as const;

type DataScienceTab = (typeof DATA_SCIENCE_TABS)[number]["id"];

const DATA_SCIENCE_SIZE_DISTRIBUTION = [
  { category: "XL", count: 164, fill: "oklch(0.72 0.17 62)" },
  { category: "M", count: 92, fill: "oklch(0.82 0.16 88)" },
  { category: "L", count: 91, fill: "oklch(0.82 0.16 88)" },
  { category: "One Size", count: 45, fill: "oklch(0.82 0.16 88)" },
  { category: "2XL", count: 43, fill: "oklch(0.82 0.16 88)" },
  { category: "3XL", count: 40, fill: "oklch(0.82 0.16 88)" },
  { category: "Kosong", count: 37, fill: "oklch(0.68 0.14 25)" },
  { category: "4XL", count: 9, fill: "oklch(0.82 0.16 88)" },
  { category: "One SIze", count: 5, fill: "oklch(0.68 0.14 25)" },
  { category: "S", count: 1, fill: "oklch(0.82 0.16 88)" },
];

const DATA_SCIENCE_CROSSTAB = [
  { sentiment: "Positif", values: [9, 0, 0, 0] },
  { sentiment: "Netral", values: [0, 3, 0, 0] },
  { sentiment: "Negatif", values: [0, 0, 4, 4] },
];

function DataScienceVisual({ tab }: { tab: DataScienceTab }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const heading = {
    understanding: {
      eyebrow: "Dataset · Women's Clothing E-Commerce",
      title: "Memahami Struktur & Kualitas Data Penjualan",
      description: "Telaah atribut · Cek kelengkapan · Validasi konsistensi revenue",
    },
    cleansing: {
      eyebrow: "Dataset · Insurance",
      title: "Membersihkan Data Anomali, Nilai Kosong & Outlier",
      description: "Filter data salah · Imputasi mean/median/mode · Clipping IQR",
    },
    annotation: {
      eyebrow: "Dataset · Ulasan Pelanggan",
      title: "Pelabelan Data Ulasan Sesuai Standar SOP",
      description: "Klasifikasi sentimen · Aturan prioritas · Audit kesesuaian SOP",
    },
  }[tab];

  return (
    <div className="flex h-full min-w-0 flex-col gap-3 overflow-hidden rounded-2xl border border-ink/20 bg-background p-3 md:p-4">
      <div className="relative overflow-hidden rounded-xl bg-ink p-4 text-background md:p-5">
        <div
          aria-hidden="true"
          className="absolute -top-12 -right-8 h-40 w-40 rounded-full border border-background/15"
        />
        <div
          aria-hidden="true"
          className="absolute -top-5 -right-1 h-28 w-28 rounded-full border border-background/15"
        />
        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[10px] font-semibold tracking-[0.2em] text-background/70 uppercase">
              Data Lab · Python
            </span>
            <span className="rounded-full border border-background/25 px-2 py-1 text-[9px] font-medium tracking-wider text-background/80 uppercase">
              0{DATA_SCIENCE_TABS.findIndex((item) => item.id === tab) + 1} / 03
            </span>
          </div>
          <p className="mt-4 text-[9px] font-semibold tracking-[0.16em] text-background/65 uppercase">
            {heading.eyebrow}
          </p>
          <h4 className="mt-1 max-w-md font-display text-2xl leading-tight md:text-3xl">
            {heading.title}
          </h4>
          <p className="mt-2 max-w-lg text-[11px] leading-relaxed text-background/70">
            {heading.description}
          </p>
        </div>
      </div>

      <div className="min-h-0 flex-1 rounded-xl border border-ink/15 bg-card p-3 md:p-4">
        {tab === "understanding" ? (
          <>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.14em] text-foreground uppercase">
                  Distribusi Ukuran Produk
                </p>
                <p className="mt-1 text-[10px] text-muted-foreground">
                  Menampilkan seluruh kategori size asli termasuk nilai kosong dan penulisan tidak
                  konsisten
                </p>
              </div>
              <span className="rounded-md border border-ink/15 bg-secondary px-2 py-1 font-mono text-[9px] text-foreground">
                527 baris
              </span>
            </div>
            <div className="mt-2 h-64 w-full">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={DATA_SCIENCE_SIZE_DISTRIBUTION}
                    layout="vertical"
                    margin={{ top: 2, right: 14, left: 0, bottom: 0 }}
                  >
                    <CartesianGrid horizontal={false} stroke="oklch(0.8 0.03 85)" />
                    <XAxis type="number" domain={[0, 180]} hide />
                    <YAxis
                      type="category"
                      dataKey="category"
                      width={68}
                      tick={{ fontSize: 9, fill: "oklch(0.35 0.03 70)" }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      formatter={(value: {number}) => [
                        <>
                          <strong>{value}</strong> baris
                        </>,
                        "Jumlah",
                      ]}
                      contentStyle={{ fontSize: 10 }}
                      labelStyle={{ fontSize: 10, fontWeight: 700 }}
                      itemStyle={{ fontSize: 10 }}
                    />
                    <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={13}>
                      {DATA_SCIENCE_SIZE_DISTRIBUTION.map((entry) => (
                        <Cell key={entry.category} fill={entry.fill} />
                      ))}
                      <LabelList
                        dataKey="count"
                        position="right"
                        fill="oklch(0.35 0.03 70)"
                        fontSize={9}
                      />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full items-center justify-center text-[10px] text-muted-foreground">
                  Menyiapkan distribusi ukuran...
                </div>
              )}
            </div>
          </>
        ) : null}

        {tab === "cleansing" ? (
          <>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-ink/15 bg-secondary/50 p-2.5">
                <p className="text-[9px] font-semibold tracking-wider text-muted-foreground uppercase">
                  Baris
                </p>
                <p className="mt-1 font-display text-xl text-foreground">1.338 → 1.336</p>
                <p className="mt-0.5 text-[9px] text-muted-foreground">2 anomali dihapus</p>
              </div>
              <div className="rounded-lg border border-ink/15 bg-secondary/50 p-2.5">
                <p className="text-[9px] font-semibold tracking-wider text-muted-foreground uppercase">
                  Nilai Kosong
                </p>
                <p className="mt-1 font-display text-xl text-foreground">0 Tersisa</p>
                <p className="mt-0.5 text-[9px] text-muted-foreground">Semua terimputasi</p>
              </div>
            </div>

            <div className="mt-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[10px] font-semibold tracking-[0.14em] text-foreground uppercase">
                  JUMLAH OUTLIER YANG DIKOREKSI (IQR CLIPPING)
                </p>
                <span className="font-mono text-[9px] text-muted-foreground">IQR · 148 total</span>
              </div>
              <div className="mt-2 h-44 w-full">
                {mounted ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={[
                        {
                          field: "BMI",
                          count: 9,
                          lowerBound: "13,77",
                          upperBound: "47,23",
                          fill: "oklch(0.82 0.16 88)",
                        },
                        {
                          field: "Charges",
                          count: 139,
                          lowerBound: "-13.170,23",
                          upperBound: "34.601,92",
                          fill: "oklch(0.72 0.17 62)",
                        },
                      ]}
                      layout="vertical"
                      margin={{ top: 2, right: 14, left: 0, bottom: 0 }}
                    >
                      <CartesianGrid horizontal={false} stroke="oklch(0.8 0.03 85)" />
                      <XAxis type="number" domain={[0, 160]} hide />
                      <YAxis
                        type="category"
                        dataKey="field"
                        width={68}
                        tick={{ fontSize: 10, fill: "oklch(0.35 0.03 70)" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        content={({ active, payload }) => {
                          const entry = payload?.[0];
                          if (!active || !entry) return null;

                          return (
                            <div className="rounded-md border border-ink/15 bg-card px-2 py-1 text-[10px] text-foreground shadow-sm">
                              <p>
                                {entry.payload.field}: <strong>{entry.value}</strong> nilai di-clip
                              </p>
                              <p>
                                Batas : [
                                <strong>{entry.payload.lowerBound}</strong> -{" "}
                                <strong>{entry.payload.upperBound}</strong>]
                              </p>
                            </div>
                          );
                        }}
                      />
                      <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={19}>
                        {[9, 139].map((value, index) => (
                          <Cell
                            key={value}
                            fill={index === 0 ? "oklch(0.82 0.16 88)" : "oklch(0.72 0.17 62)"}
                          />
                        ))}
                        <LabelList
                          dataKey="count"
                          position="right"
                          fill="oklch(0.35 0.03 70)"
                          fontSize={10}
                        />
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex h-full items-center justify-center text-[10px] text-muted-foreground">
                    Menyiapkan ringkasan clipping...
                  </div>
                )}
              </div>
              <div  className="mt-2 text-[10px] leading-relaxed text-muted-foreground">
                <p>
                  <strong className="font-semibold text-foreground">148 nilai</strong>{" "}
                  dibatasi ke rentang <strong className="font-semibold text-foreground">IQR</strong>{" "}
                  (<strong className="font-semibold text-foreground">BMI: 9</strong> dan{" "}
                  <strong className="font-semibold text-foreground">Charges: 139</strong>) tanpa
                  menghapus baris.
                </p>
                <p>
                  Angka negatif pada batas bawah Charges murni hasil perhitungan{" "}
                <strong className="font-semibold text-foreground">Q1 - 1,5 × IQR</strong>.
                </p>
              </div>
            </div>
          </>
        ) : null}
        {tab === "annotation" ? (
          <>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.14em] text-foreground uppercase">
                  Sentimen × Prioritas Tindak Lanjut
                </p>
                <p className="mt-1 text-[10px] text-muted-foreground">
                   Jumlah ulasan pada setiap kombinasi label berdasarkan aturan SOP (20 total)
                </p>
              </div>
              <span className="rounded-md border border-ink/15 bg-secondary px-2 py-1 font-mono text-[9px] text-foreground">
                TABEL SILANG
              </span>
            </div>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[440px] border-collapse text-[9px]">
                <thead>
                  <tr className="bg-accent/75 text-accent-foreground">
                    {["Sentimen", "Tidak Perlu", "Rendah", "Sedang", "Tinggi"].map((header) => (
                      <th
                        key={header}
                        scope="col"
                        className="border border-ink/15 px-2 py-2 text-center font-semibold"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {DATA_SCIENCE_CROSSTAB.map((row) => (
                    <tr key={row.sentiment}>
                      <th
                        scope="row"
                        className="border border-ink/10 bg-secondary/60 px-2 py-2 text-left font-semibold"
                      >
                        {row.sentiment}
                      </th>
                      {row.values.map((value, index) => (
                        <td
                          key={`${row.sentiment}-${index}`}
                          className={`border border-ink/10 px-2 py-4 text-center font-mono text-sm ${
                            value === 0
                              ? "bg-card text-muted-foreground"
                              : value >= 8
                                ? "bg-primary/60 text-foreground"
                                : "bg-primary/25 text-foreground"
                          }`}
                        >
                          {value}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <div  className="mt-2 text-[10px] leading-relaxed text-muted-foreground">
                <p>
                  Dari <strong className="font-semibold text-foreground">20 ulasan</strong>, <strong className="font-semibold text-foreground">9 </strong> 
                  berlabel <strong className="font-semibold text-foreground">Positif</strong>{" "}
                  (tidak perlu tindak lanjut), <strong className="font-semibold text-foreground">3 Netral</strong>{" "}
                  (prioritas rendah), dan 8 <strong className="font-semibold text-foreground">Negatif</strong> dan{" "}
                  yang terbagi rata ke prioritas <strong className="font-semibold text-foreground">Sedang (4)</strong> dan 
                  <strong className="font-semibold text-foreground">Tinggi (4)</strong> untuk kendala produk atau pengiriman.
                </p>
              </div>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}

function DataScienceNarrative({ project, tab }: { project: FlagshipProject; tab: DataScienceTab }) {
  const content = {
    understanding: {
      title: "Eksplorasi Data",
      summary:
        "Tahap awal (*Data Understanding*) untuk memahami struktur dataset transaksi pakaian wanita sebelum proses pembersihan. Pemeriksaan mencakup dimensi data (**527 baris, 8 kolom**), tipe data, statistik deskriptif, duplikasi, nilai kosong, dan konsistensi rumus **revenue = unit_price × quantity**.",
      note: "Grafik menampilkan **data mentah apa adanya** (belum dibersihkan). Ditemukan **37 nilai kosong** (7,02%) dan **5 baris salah kapitalisasi** (One SIze), sementara **tidak ada duplikat penuh maupun salah hitung** revenue.",
      files: {
        script: "eksplorasi_data.py",
        dataset: "women_clothing_ecommerce_sales.csv",
        report: "Laporan%20Praktikum%20Menelaah",
      },
    },
    cleansing: {
      title: "Data Cleansing",
      summary:
        "Implementasi pembersihan data pada dataset asuransi kesehatan yang mencakup data numerik, kategorikal, dan teks (**catatan_medis**). Tahapannya meliputi penghapusan baris bernilai tidak logis, pengisian nilai hilang, serta penyesuaian nilai ekstrem agar distribusi data lebih stabil.",
      note: "**2 baris anomali negatif** dihapus sebelum imputasi. Nilai kosong diisi sesuai karakteristik kolom (**mean** untuk *BMI*, **median** untuk *charges*, **mode** untuk *region* & *catatan_medis*). Metode **IQR clipping** digunakan untuk membatasi rentang nilai tanpa membuang baris nasabah.",
      files: {
        script: "data_cleanising.py",
        dataset: "insurance.csv",
        report: "Laporan%20Praktikum%20Data%20Cleansing",
      },
    },
    annotation: {
      title: "Data Annotation",
      summary:
        "Proses pelabelan terprogram pada 20 ulasan pelanggan yang memuat data numerik, kategorikal, dan teks. Setiap ulasan diberi label sentimen dan prioritas tindak lanjut mengikuti panduan SOP untuk menjaga konsistensi hasil.",
      note: "Label sentimen ditentukan dari **rating**, sedangkan prioritas tindak lanjut dari kombinasi **sentimen** dan **aspek**. Audit otomatis menunjukkan **100% baris sesuai SOP** tanpa nilai kosong (0 NaN) dan seluruh kategori valid.",
      files: {
        script: "data_annatation.py",
        dataset: "ulasan_pelanggan_berlabel.csv",
        report: "Laporan%20Praktikum%20Data%20Annotation",
      },
    },
  }[tab];

  const artifacts = [
    {
      type: "Python",
      resource: project.resources?.find((resource) => resource.href.endsWith(content.files.script)),
    },
    {
      type: "CSV",
      resource: project.resources?.find((resource) =>
        resource.href.endsWith(content.files.dataset),
      ),
    },
    {
      type: "Laporan PDF",
      resource: project.resources?.find((resource) => resource.href.includes(content.files.report)),
    },
  ];

  return (
    <aside className="flex min-w-0 flex-col gap-3 text-xs leading-relaxed">
      <section className="rounded-xl border border-ink/12 bg-background/80 p-4">
        <p className="text-[10px] font-semibold tracking-[0.16em] text-petal uppercase">
          Tentang Proyek
        </p>
        <h4 className="mt-1 font-display text-xl leading-snug text-foreground">{content.title}</h4>
        <p className="mt-2 text-foreground/80">{renderInlineFormatting(content.summary)}</p>
        <div className="mt-3 rounded-lg border border-ink/10 bg-secondary/50 p-3">
          <p className="text-[10px] font-semibold tracking-wider text-petal uppercase">Catatan</p>
          <p className="mt-1 text-[11px] leading-relaxed text-foreground/80">
            {renderInlineFormatting(content.note)}
          </p>
        </div>
      </section>

      <section className="rounded-xl border border-ink/12 bg-background/80 p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10px] font-semibold tracking-[0.16em] text-petal uppercase">
            Bahan Proyek
          </p>
        </div>
        <div className="mt-2 flex flex-col gap-2">
          {artifacts.map(({ type, resource }) =>
            resource ? (
              <a
                key={resource.href}
                href={resource.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 rounded-lg border border-ink/20 bg-secondary/60 px-3 py-2 text-foreground transition-colors hover:border-ink/50 hover:bg-secondary"
              >
                <span className="min-w-0">
                  <span className="block text-[9px] font-semibold tracking-wider text-petal uppercase">
                    {type}
                  </span>
                  <span className="block text-[10px] leading-snug">{resource.label}</span>
                </span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
              </a>
            ) : (
              <p
                key={type}
                role="alert"
                className="rounded-lg border border-destructive/40 bg-destructive/5 px-3 py-2 text-[10px] text-destructive"
              >
                Berkas {type} belum tersedia.
              </p>
            ),
          )}
        </div>
      </section>
    </aside>
  );
}

function Slide2Visual({ project }: { project: FlagshipProject }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (project.kind === "figma") {
    return <MultiImageGallery images={project.resultGallery} altPrefix={project.title} />;
  }

  if (project.kind === "konveksi") {
    const validationTable = project.validationTable;

    return (
      <div className="flex h-full min-w-0 flex-col gap-4 rounded-2xl border border-ink/20 bg-background p-4">
        <details open className="rounded-xl border border-ink/15 bg-card">
          <summary className="cursor-pointer select-none px-3 py-2 text-[11px] font-semibold text-foreground">
            Galeri Hasil
          </summary>
          <div className="px-3 pb-3">
            <MultiImageGallery images={project.resultGallery} altPrefix={project.title} />
          </div>
        </details>

        {validationTable ? (
          <details className="rounded-xl border border-ink/15 bg-card">
            <summary className="cursor-pointer select-none px-3 py-2 text-[11px] font-semibold text-foreground">
              Black Box Testing
            </summary>
            <div className="px-3 pb-3">
              <ProjectValidationTable table={validationTable} />
            </div>
          </details>
        ) : null}
      </div>
    );
  }

  return (
    <div className="flex h-full min-w-0 flex-col gap-4 rounded-2xl border border-ink/20 bg-background p-4">
      <details open className="rounded-xl border border-ink/15 bg-card">
        <summary className="cursor-pointer select-none px-3 py-2 text-[11px] font-semibold text-foreground">
          Galeri Hasil ({project.resultGallery.length})
        </summary>
        <div className="px-3 pb-3">
          <MultiImageGallery images={project.resultGallery} altPrefix={project.title} />
        </div>
      </details>

      {project.validationTable ? (
        <details className="rounded-xl border border-ink/15 bg-card">
          <summary className="cursor-pointer select-none px-3 py-2 text-[11px] font-semibold text-foreground">
            Black Box Testing
          </summary>
          <div className="px-3 pb-3">
            <ProjectValidationTable table={project.validationTable} />
          </div>
        </details>
      ) : null}

      <details className="rounded-xl border border-ink/15 bg-card">
        <summary className="cursor-pointer select-none px-3 py-2 text-[11px] font-semibold text-foreground">
          User Acceptance Testing <b>(n=30)</b>
        </summary>
        <div className="px-3 pb-3">
          <ScoreBreakdownChart
            data={BATIK_UAT_BREAKDOWN}
            highlightGroup="Total UAT (n=30)"
            mounted={mounted}
          />
        </div>
      </details>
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
  const [dataScienceTab, setDataScienceTab] = useState<DataScienceTab>("understanding");
  const hasSlide1Media = project.galleryImages.length > 0;
  const hasSlide1Visual =
    hasSlide1Media || project.kind === "batik" || project.kind === "data-science";
  const projectGridClass =
    project.kind === "data-science"
      ? "min-w-0 lg:grid-cols-[minmax(0,7fr)_minmax(0,3fr)]"
      : "min-w-0 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)]";

  return (
    <article
      className="reveal rounded-[2.25rem] border-[1.5px] border-ink bg-card p-6 md:p-8"
      style={{ boxShadow: "var(--shadow-soft)" }}
    >
      {/* Top Bar */}
      <div className="flex flex-col items-start gap-3 border-b border-ink/15 pb-4">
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
          <p className="mt-0.5 text-xs text-muted-foreground">
            {project.subtitle.split("·").map((part, index) => (
              <span key={index}>
                {index > 0 ? <span className="mx-2">·</span> : null}
                {part.trim()}
              </span>
            ))}
          </p>
        </div>
      </div>

      <div
        className="no-print mt-4 flex w-full flex-wrap items-center gap-1.5 rounded-xl border border-ink/20 bg-secondary/70 p-1 sm:w-fit"
        aria-label={
          project.kind === "data-science"
            ? "Pilih studi kasus Data Science"
            : "Navigasi tampilan proyek"
        }
      >
        {project.kind === "data-science" ? (
          DATA_SCIENCE_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={dataScienceTab === tab.id}
              onClick={() => setDataScienceTab(tab.id)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                dataScienceTab === tab.id
                  ? "bg-ink text-background"
                  : "text-foreground/75 hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))
        ) : (
          <>
            <button
              type="button"
              aria-pressed={slide === 1}
              onClick={() => setSlide(1)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                slide === 1 ? "bg-ink text-background" : "text-foreground/75 hover:text-foreground"
              }`}
            >
              Rancangan
            </button>
            <button
              type="button"
              aria-pressed={slide === 2}
              onClick={() => setSlide(2)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                slide === 2 ? "bg-ink text-background" : "text-foreground/75 hover:text-foreground"
              }`}
            >
              Implementasi
            </button>
          </>
        )}
      </div>

      <div
        className={`${project.kind === "data-science" ? "mt-4" : "mt-6"} grid items-stretch gap-6 ${
          slide === 1 && !hasSlide1Visual ? "min-w-0 grid-cols-1" : projectGridClass
        } print:hidden`}
      >
        {project.kind === "data-science" ? (
          <DataScienceVisual tab={dataScienceTab} />
        ) : slide === 1 ? (
          hasSlide1Media ? (
            <MultiImageGallery images={project.galleryImages} altPrefix={project.title} />
          ) : project.kind === "batik" ? (
            <div
              role="img"
              aria-label="Pratinjau gambar rancangan Batik Djojo Koesoemo belum tersedia"
              className="relative flex h-80 items-center justify-center overflow-hidden rounded-2xl border border-ink/20 bg-secondary/45 p-6 text-center md:h-[22rem]"
            >
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-xl border border-ink/10"
              />
              <div className="relative rounded-xl border border-ink/15 bg-background/85 p-6 shadow-sm">
                <p className="text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                  Pratinjau Rancangan
                </p>
                <p className="mt-2 text-sm text-foreground/75">Gambar rancangan belum tersedia.</p>
              </div>
            </div>
          ) : null
        ) : (
          <Slide2Visual project={project} />
        )}

        {project.kind === "data-science" ? (
          <DataScienceNarrative project={project} tab={dataScienceTab} />
        ) : (
          <div className="flex min-w-0 flex-col justify-between gap-4">
            {slide === 1 ? (
              <div
                className={`text-xs leading-relaxed ${
                  hasSlide1Visual ? "space-y-3" : "grid grid-cols-1 gap-3 md:grid-cols-2"
                }`}
              >
                <div className="rounded-xl border border-ink/12 bg-background/80 p-3">
                  <span className="font-semibold tracking-wider text-petal uppercase">Masalah</span>
                  <p className="mt-1 text-foreground/85">
                    {renderInlineFormatting(project.slide1.problem)}
                  </p>
                </div>
                <div className="rounded-xl border border-ink/12 bg-background/80 p-3">
                  <span className="font-semibold tracking-wider text-petal uppercase">Solusi</span>
                  <p className="mt-1 text-foreground/85">
                    {renderInlineFormatting(project.slide1.solution)}
                  </p>
                </div>
                {project.honestNote ? (
                  <div
                    className={`rounded-xl border border-ink/15 bg-secondary/70 px-3 py-2 text-[11px] text-foreground/80 ${
                      hasSlide1Visual ? "" : "md:col-span-2"
                    }`}
                  >
                    {project.honestNote}
                  </div>
                ) : null}
                <div
                  className={`flex flex-wrap gap-1.5 pt-0.5 ${hasSlide1Visual ? "" : "md:col-span-2"}`}
                >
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
                  <p className="mt-1 text-foreground/85">
                    {renderInlineFormatting(project.slide2.result)}
                  </p>
                </div>
                <div className="rounded-xl border border-ink/12 bg-background/80 p-3">
                  <span className="font-semibold tracking-wider text-petal uppercase">Manfaat</span>
                  <p className="mt-1 text-foreground/85">
                    {renderInlineFormatting(project.slide2.learning)}
                  </p>
                </div>
                {project.doi ? (
                  <a
                    href={`https://doi.org/${project.doi}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Buka DOI ${project.doi}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground underline decoration-ink/40 underline-offset-4 transition hover:text-petal"
                  >
                    DOI: {project.doi}
                  </a>
                ) : null}
                {project.kind === "figma" ? (
                  project.figmaUrl ? (
                    <a
                      href={project.figmaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sticker inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Link
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="sticker inline-flex w-full cursor-not-allowed items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Link
                    </button>
                  )
                ) : null}
              </div>
            )}

            {slide === 2 && (project.externalUrl || project.githubUrl !== undefined) ? (
              <div className="flex flex-nowrap gap-2 border-t border-ink/15 pt-3">
                {project.externalUrl ? (
                  <a
                    href={project.externalUrl.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sticker inline-flex min-w-0 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-ink px-2 py-1.5 text-[11px] font-semibold text-background"
                  >
                    <Globe className="h-3.5 w-3.5 shrink-0" />
                    {project.externalUrl.label}
                  </a>
                ) : null}
                {project.githubUrl !== undefined ? (
                  project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sticker inline-flex min-w-0 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-primary px-2 py-1.5 text-[11px] font-semibold text-primary-foreground"
                    >
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                      GitHub
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="sticker inline-flex min-w-0 flex-1 cursor-not-allowed items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-primary px-2 py-1.5 text-[11px] font-semibold text-primary-foreground"
                    >
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                      GitHub
                    </button>
                  )
                ) : null}
              </div>
            ) : null}
          </div>
        )}
      </div>

      {/* Separated Documents Grid Below Card (Matching ExperienceSection) */}
      {project.documents.length > 0 ? (
        <div className="mt-8 border-t border-ink/15 pt-6">
          <p className="text-xs font-semibold tracking-[0.22em] text-muted-foreground uppercase">
            {project.kind === "figma" ? "Dokumen Prototipe Desain (Figma)" : "Dokumen Pendukung"}
          </p>

          <div className="mt-4 grid gap-6 md:grid-cols-2">
            {project.documents.map((docRef, idx) => {
              const doc = PDF_DOCUMENTS[docRef.docId];
              if (!doc) return null;
              return (
                <PdfDocumentCard
                  key={doc.id}
                  label={`0${idx + 1} · ${docRef.label}`}
                  date={doc.date}
                  title={doc.title}
                  certificateNumber={doc.credentialCode}
                  previewImage={doc.previewImages?.[0]}
                  documentUrl={doc.url}
                  metadata={doc.durationOrScore}
                  actionLabel="Lihat PDF"
                  highlighted={idx % 2 === 1}
                  onOpen={() => onOpenPdf(doc)}
                />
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
            Dokumentasi, alur masalah hingga hasil, serta tautan dokumen pendukung.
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
