import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy, Download, Eye, FileDown, MapPin, Menu, X } from "lucide-react";
import { toast } from "sonner";

import daisy from "@/assets/daisy-head.png";
import daisyFlowers from "@/assets/daisy.png";
import heroPortrait from "@/assets/images/Hanik Profil.png";
import { About, Contact, Marquee } from "@/components/portfolio/Bits";
import { CertificatesSection } from "@/components/portfolio/CertificatesSection";
import { CoreSkillsSection } from "@/components/portfolio/CoreSkillsSection";
import { CursorBloom } from "@/components/portfolio/CursorBloom";
import { EducationSection } from "@/components/portfolio/EducationSection";
import { ExperienceSection } from "@/components/portfolio/ExperienceSection";
import { ManualImageSlot } from "@/components/portfolio/ManualImageSlot";
import { PdfPreviewDialog } from "@/components/portfolio/PdfPreviewDialog";
import { ProjectDeckSection } from "@/components/portfolio/ProjectDeckSection";
import { RoleLab } from "@/components/portfolio/RoleLab";
import { ScrollStem } from "@/components/portfolio/ScrollStem";
import { PDF_DOCUMENTS, PROFILE, type PdfDocumentItem } from "@/data/portfolioData";
import { useReveal } from "@/hooks/useReveal";

const title = "Hanik Hatul Halimah";
const description =
  "Portofolio Hanik Hatul Halimah";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

const navLinks = [
  ["Tentang", "#tentang"],
  ["Keahlian", "#keahlian"],
  ["Proyek", "#proyek"],
  ["Pengalaman", "#pengalaman"],
  ["Pendidikan", "#pendidikan"],
  ["Sertifikat", "#sertifikat"],
] as const;

function HopWord({ word, className = "" }: { word: string; className?: string }) {
  return (
    <span className={className}>
      {word.split("").map((ch, i) => (
        <span key={`${ch}-${i}`} className="letter-hop">
          {ch}
        </span>
      ))}
    </span>
  );
}

function SeedBadge() {
  return (
    <div className="relative hidden h-28 w-28 shrink-0 md:block">
      <svg viewBox="0 0 120 120" className="spin-slow h-full w-full">
        <defs>
          <path id="ring" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
        </defs>
        <text className="fill-ink font-sans text-[9.5px] font-semibold tracking-[0.26em] uppercase">
          <textPath href="#ring">Siap Bekerja  ·  Open to Work  ·  2026   ·  </textPath>
        </text>
      </svg>
      <img
        src={daisy}
        alt=""
        width={700}
        height={700}
        className="absolute inset-0 m-auto h-11 w-11 object-contain"
      />
    </div>
  );
}

function computeAgeYearsWib(nowMs: number): number {
  const wib = new Date(nowMs + 7 * 3600 * 1000);
  const year = wib.getUTCFullYear();
  const month = wib.getUTCMonth(); // 0-indexed (Oktober = 9)
  const day = wib.getUTCDate();

  let age = year - 2003;
  if (month < 9 || (month === 9 && day < 2)) {
    age -= 1;
  }
  return age;
}

function useAgeYears() {
  const [ageYears, setAgeYears] = useState<number | null>(null);
  useEffect(() => {
    const update = () => setAgeYears(computeAgeYearsWib(Date.now()));
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);
  return ageYears;
}

function Index() {
  const revealRef = useReveal<HTMLElement>();
  const ageYears = useAgeYears();
  const [selectedDoc, setSelectedDoc] = useState<PdfDocumentItem | null>(null);
  const [copied, setCopied] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cvDoc = PDF_DOCUMENTS["cvHanik"];

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      toast.success("Tautan portofolio disalin", {
        description:
          "Pastikan izin berbagi disetel ke 'Siapa saja yang memiliki tautan dapat melihat'.",
      });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.info("Salin URL dari bilah alamat browser untuk membagikan portofolio.");
    }
  };

  const handlePrintPdf = () => {
    toast.info("Pilih 'Simpan sebagai PDF' pada dialog cetak browser.");
    setTimeout(() => window.print(), 250);
  };

  return (
    <main ref={revealRef} className="grid-paper min-h-screen bg-background text-foreground">
      <div className="no-print">
        <CursorBloom />
        <ScrollStem />
      </div>

      {/* 3-Zone Sticky Header */}
      <header className="no-print sticky top-0 z-30 border-b border-ink/15 bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3.5 md:px-10">
          <a href="#top" className="shrink-0 font-display text-xl tracking-tight text-foreground">
            hanik<span className="text-petal">.</span>
          </a>

          <nav className="hidden items-center gap-6 text-sm whitespace-nowrap md:flex">
            {navLinks.map(([label, href]) => (
              <a key={href} href={href} className="story-link text-foreground/80 hover:text-ink">
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#kontak"
              data-bloom="hubungi"
              className="sticker shrink-0 rounded-xl bg-primary px-4 py-2 text-xs font-semibold whitespace-nowrap text-primary-foreground md:text-sm"
            >
              Hubungi
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Buka menu"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-ink/25 bg-card text-foreground md:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen ? (
          <div className="border-t border-ink/10 bg-background px-6 py-4 md:hidden">
            <nav className="grid gap-3 text-sm">
              {navLinks.map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-medium text-foreground"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>
        ) : null}
      </header>

      {/* Visual-First Hero (80% Imagery/Cards, 20% Concise Text) */}
      <section id="top" className="grain relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 -right-20 h-[24rem] w-[24rem] rounded-full blur-3xl print:hidden"
          style={{ background: "var(--gradient-sun)", opacity: 0.35 }}
        />

        <div className="mx-auto max-w-6xl px-6 pt-10 pb-6 md:px-10 md:pt-10">
          <div className="reveal flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm md:text-base font-semibold tracking-[0.18em] text-muted-foreground uppercase">
              <span className="text-foreground">{PROFILE.degree}</span>
            </div>
            <SeedBadge />
          </div>

          <h1 className="reveal mt-3 font-display text-[2.7rem] leading-[0.94] md:text-[5.4rem]">
            <HopWord word="Hanik " />{" "}
            <span className="text-petal">
              <HopWord word=" Hatul " />
            </span>{" "}
            <span className="text-outline-ink">
              <HopWord word=" Halimah," />
            </span>{" "}
            <span className="text-outline-ink">
              <HopWord word=" S.Kom" />
            </span>{" "}
          </h1>

          <div className="no-print reveal mt-6 flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center rounded-xl border border-ink/25 bg-card p-0.5">
              <button
                type="button"
                onClick={handlePrintPdf}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-ink px-3.5 py-1.5 text-xs font-semibold text-background hover:opacity-90"
              >
                <FileDown className="h-3.5 w-3.5" />
                Unduh PDF
              </button>
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-secondary"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-leaf" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-petal" />
                )}
                {copied ? "Tersalin" : "Salin Tautan"}
              </button>
            </div>

            {cvDoc ? (
              <div className="inline-flex items-center rounded-xl border border-ink/25 bg-card p-0.5">
                <button
                  type="button"
                  onClick={() => setSelectedDoc(cvDoc)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Lihat CV
                </button>
                <a
                  href={cvDoc.url}
                  download="CV - Hanik Hatul Halimah.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-secondary"
                >
                  <Download className="h-3.5 w-3.5 text-petal" />
                  Unduh CV
                </a>
              </div>
            ) : null}
          </div>
        </div>

        {/* Dominant Hero Visual Grid */}
        <div className="reveal mx-auto grid max-w-6xl gap-5 px-6 pb-14 md:grid-cols-[1.15fr_0.85fr] md:px-10">
          <div className="relative overflow-hidden rounded-[2rem] border-[1.5px] border-ink bg-card">
            <img
              src={heroPortrait}
              alt="Foto Hanik Hatul Halimah"
              className="h-[22rem] w-full object-cover object-[50%_18%] md:h-[27rem]"
            />
            <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-ink/30 bg-background/90 px-3 py-1 text-xs font-semibold text-foreground backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5 text-petal" />
                {PROFILE.city}
              </span>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="sticker relative flex flex-col justify-between overflow-hidden rounded-[2rem] bg-card p-6 md:p-7">
              <div className="relative z-10">
                <span className="text-[10px] font-semibold tracking-[0.24em] text-muted-foreground uppercase">
                  Eksplorasi Karier (Tanpa Jabatan Kaku)
                </span>
                <h2 className="mt-3 font-display text-xl leading-snug text-foreground md:text-2xl">
                  Administrasi &amp; Data Entry · UI/UX Design · ERP Odoo
                </h2>

                <div className="mt-5 translate-y-4 max-w-[220px] rounded-2xl border border-ink/15 bg-secondary/60 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                      Usia
                    </span>
                  </div>
                  <div className="mt-1 font-display text-xl text-foreground tabular-nums md:text-2xl">
                    {ageYears !== null ? `${ageYears} Tahun` : "23 Tahun"}
                  </div>
                </div>
              </div>

              <div className="pointer-events-none absolute right-2 bottom-0 z-0 flex items-end">
                <img
                  src={daisyFlowers}
                  alt="Bunga daisy dan bunga matahari"
                  className="h-40 w-auto object-contain drop-shadow-sm md:h-52"
                />
              </div>
            </div>

            <a
              href="#proyek"
              data-bloom="lihat proyek"
              className="sticker flex items-center justify-center text-center rounded-[2rem] bg-ink px-7 py-5 font-display text-xl text-background"
            >
              Lihat Proyek
            </a>
          </div>
        </div>
      </section>

      <Marquee />
      <About />
      <RoleLab />
      <CoreSkillsSection />
      <ProjectDeckSection onOpenPdf={setSelectedDoc} />
      <ExperienceSection onOpenPdf={setSelectedDoc} />
      <EducationSection onOpenPdf={setSelectedDoc} />
      <CertificatesSection onOpenPdf={setSelectedDoc} />
      <Contact />

      <PdfPreviewDialog
        doc={selectedDoc}
        open={Boolean(selectedDoc)}
        onOpenChange={(open) => {
          if (!open) setSelectedDoc(null);
        }}
      />
    </main>
  );
}
