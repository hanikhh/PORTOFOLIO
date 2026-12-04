import { createFileRoute } from "@tanstack/react-router";

import portrait from "@/assets/portrait.jpg";
import daisy from "@/assets/daisy-head.png";
import { About, Contact, Marquee } from "@/components/portfolio/Bits";
import { CursorBloom } from "@/components/portfolio/CursorBloom";
import { RoleLab } from "@/components/portfolio/RoleLab";
import { ScrollStem } from "@/components/portfolio/ScrollStem";
import { WorkRail } from "@/components/portfolio/WorkRail";
import { useReveal } from "@/hooks/useReveal";

const title = "Aulia Rahma — UI/UX Designer & Frontend Developer";
const description =
  "Portofolio Aulia Rahma, lulusan Teknik Informatika yang bekerja di UI/UX design, frontend development, dan back office.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  ["Tentang", "#tentang"],
  ["Peran", "#peran"],
  ["Karya", "#karya"],
  ["Kontak", "#kontak"],
];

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
    <div className="relative h-32 w-32 shrink-0">
      <svg viewBox="0 0 120 120" className="spin-slow h-full w-full">
        <defs>
          <path id="ring" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
        </defs>
        <text className="fill-ink font-sans text-[10px] tracking-[0.3em] uppercase">
          <textPath href="#ring">terbuka untuk kerja · 2026 ·</textPath>
        </text>
      </svg>
      <img
        src={daisy}
        alt=""
        width={700}
        height={700}
        className="absolute inset-0 m-auto h-12 w-12 object-contain"
      />
    </div>
  );
}

function Index() {
  const revealRef = useReveal<HTMLElement>();

  return (
    <main ref={revealRef} className="grid-paper min-h-screen bg-background text-foreground">
      <CursorBloom />
      <ScrollStem />

      <header className="sticky top-0 z-30 border-b border-ink/10 bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
          <a href="#top" className="font-display text-lg tracking-tight">
            aulia<span className="text-petal">.</span>
          </a>
          <nav className="hidden gap-8 text-sm md:flex">
            {nav.map(([label, href]) => (
              <a key={href} href={href} className="story-link text-muted-foreground">
                {label}
              </a>
            ))}
          </nav>
          <a
            href="#kontak"
            data-bloom="sapa saya"
            className="sticker rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground"
          >
            Hubungi saya
          </a>
        </div>
      </header>

      <section id="top" className="grain relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-24 -right-20 h-[26rem] w-[26rem] rounded-full blur-3xl"
          style={{ background: "var(--gradient-sun)", opacity: 0.4 }}
        />
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-10 md:px-10 md:pt-24">
          <p className="reveal text-xs tracking-[0.35em] text-muted-foreground uppercase">
            Aulia Rahma · S.Kom
          </p>

          <h1 className="reveal mt-6 font-display text-[3.4rem] leading-[0.88] md:text-[8rem]">
            <HopWord word="Merancang" />
            <br />
            <span className="italic text-petal">
              <HopWord word="produk" />
            </span>{" "}
            yang
            <br />
            <span className="text-outline-ink">
              <HopWord word="bertumbuh." />
            </span>
          </h1>

          <div className="reveal mt-10 grid items-end gap-10 md:grid-cols-[1fr_auto]">
            <p className="max-w-lg leading-relaxed text-muted-foreground">
              Lulusan Teknik Informatika yang merangkai desain antarmuka, kode frontend, dan
              ketelitian back office jadi satu alur kerja yang rapi. Halaman ini suka disentuh —
              ketuk, geser, dan lihat apa yang mekar.
            </p>
            <SeedBadge />
          </div>
        </div>

        <div className="reveal mx-auto grid max-w-6xl gap-4 px-6 pb-16 md:grid-cols-[1.4fr_1fr] md:px-10">
          <div className="relative overflow-hidden rounded-[2rem] border border-ink/20">
            <img
              src={portrait}
              alt="Aulia Rahma memegang bunga daisy"
              width={1024}
              height={1280}
              className="h-[22rem] w-full object-cover object-[50%_25%] md:h-[30rem]"
            />
            <span className="absolute bottom-5 left-5 rounded-full bg-background/85 px-4 py-2 text-[10px] tracking-[0.25em] uppercase backdrop-blur">
              Bandung, Indonesia
            </span>
          </div>
          <div className="grid gap-4">
            <div className="sticker flex flex-1 flex-col justify-between rounded-[2rem] bg-card p-7">
              <span className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
                Sedang mencari
              </span>
              <p className="mt-6 font-display text-2xl leading-snug">
                Peran junior di UI/UX, frontend, atau back office.
              </p>
            </div>
            <a
              href="#karya"
              data-bloom="ke kebun karya"
              className="sticker flex items-center justify-between rounded-[2rem] bg-ink px-7 py-6 font-display text-xl text-background"
            >
              Lihat karya <span>↓</span>
            </a>
          </div>
        </div>
      </section>

      <Marquee />
      <About />
      <RoleLab />
      <WorkRail />
      <Contact />
    </main>
  );
}
