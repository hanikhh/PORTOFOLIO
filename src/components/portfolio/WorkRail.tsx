import { useRef, useState } from "react";

import w1 from "@/assets/work-1.jpg";
import w2 from "@/assets/work-2.jpg";
import w3 from "@/assets/work-3.jpg";
import w4 from "@/assets/work-4.jpg";

const works = [
  {
    img: w1,
    name: "Mekarsari",
    year: "2025",
    role: "UI/UX · Frontend",
    note: "Marketplace florist lokal. Alur pesan bunga dipangkas dari 7 jadi 3 langkah.",
    metric: "+38% checkout",
  },
  {
    img: w2,
    name: "Kelola",
    year: "2025",
    role: "Back Office Tools",
    note: "Dashboard rekap stok harian, menggantikan tiga file spreadsheet terpisah.",
    metric: "-4 jam/hari",
  },
  {
    img: w3,
    name: "Helianthus",
    year: "2024",
    role: "Design System",
    note: "48 komponen, token warna kuning, dan dokumentasi pemakaian untuk tim kecil.",
    metric: "48 komponen",
  },
  {
    img: w4,
    name: "Daun Bunga",
    year: "2024",
    role: "Riset · Web App",
    note: "Tugas akhir: klasifikasi penyakit daun bunga matahari berbasis citra.",
    metric: "akurasi 92%",
  },
];

export function WorkRail() {
  const rail = useRef<HTMLDivElement>(null);
  const [drag, setDrag] = useState(false);

  const onDown = (e: React.PointerEvent) => {
    const el = rail.current;
    if (!el) return;
    setDrag(true);
    const startX = e.clientX;
    const startLeft = el.scrollLeft;
    const move = (ev: PointerEvent) => {
      el.scrollLeft = startLeft - (ev.clientX - startX);
    };
    const up = () => {
      setDrag(false);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  return (
    <section id="karya" className="py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="reveal flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-4xl md:text-6xl">Kebun karya</h2>
          <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">
            Geser · seret · jelajahi
          </p>
        </div>
      </div>

      <div
        ref={rail}
        onPointerDown={onDown}
        className={`no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-6 md:px-10 ${
          drag ? "cursor-grabbing select-none" : "cursor-grab"
        }`}
      >
        <div className="hidden shrink-0 md:block md:w-[calc((100vw-72rem)/2)]" />
        {works.map((w, i) => (
          <article
            key={w.name}
            data-bloom={w.metric}
            className="reveal group relative w-[78vw] shrink-0 snap-center overflow-hidden rounded-[2rem] border border-ink/20 bg-card sm:w-[26rem]"
            style={{ transitionDelay: `${i * 90}ms` }}
          >
            <div className="relative overflow-hidden">
              <img
                src={w.img}
                alt={`Pratinjau proyek ${w.name}`}
                width={800}
                height={1000}
                loading="lazy"
                className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-80"
              />
              <span className="absolute top-4 left-4 rounded-full bg-background/85 px-3 py-1 text-[10px] tracking-[0.2em] uppercase backdrop-blur">
                {w.year}
              </span>
            </div>
            <div className="p-7">
              <p className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
                {w.role}
              </p>
              <h3 className="mt-3 font-display text-3xl">{w.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{w.note}</p>
              <div className="mt-6 flex items-center justify-between border-t border-ink/15 pt-4">
                <span className="font-display text-sm italic text-petal">{w.metric}</span>
                <span className="text-sm transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </div>
            </div>
          </article>
        ))}
        <div className="w-2 shrink-0" />
      </div>
    </section>
  );
}
