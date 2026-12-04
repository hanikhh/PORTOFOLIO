import { useEffect, useState } from "react";

import daisy from "@/assets/daisy-head.png";
import texture from "@/assets/sunflower-texture.jpg";

export function Marquee() {
  const items = [
    "UI/UX Designer",
    "Frontend Developer",
    "Back Office",
    "S.Kom · Teknik Informatika",
  ];
  return (
    <div className="overflow-hidden border-y border-ink/20 bg-primary py-5">
      <div className="marquee-track flex w-max items-center gap-12 whitespace-nowrap">
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-12 font-display text-xl text-primary-foreground italic md:text-3xl"
          >
            {item}
            <img
              src={daisy}
              alt=""
              width={700}
              height={700}
              loading="lazy"
              className="h-9 w-9 shrink-0 object-contain"
            />
          </span>
        ))}
      </div>
    </div>
  );
}

const facts = [
  ["Suka warna", "kuning matahari"],
  ["Bunga favorit", "daisy & sunflower"],
  ["Alat harian", "Figma + VS Code"],
  ["Prinsip", "rapi itu ramah"],
];

export function About() {
  const [open, setOpen] = useState(0);

  return (
    <section id="tentang" className="mx-auto max-w-6xl px-6 py-24 md:px-10">
      <div className="grid gap-14 md:grid-cols-[1.05fr_0.95fr]">
        <div className="reveal">
          <p className="text-xs tracking-[0.35em] text-muted-foreground uppercase">Tentang</p>
          <h2 className="mt-6 font-display text-3xl leading-[1.05] md:text-5xl">
            Tumbuh di antara <em className="text-petal">logika</em> dan{" "}
            <em className="text-petal">kelopak</em>.
          </h2>
          <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
            Saya Aulia — lulusan Teknik Informatika yang tidak bisa memilih antara membaca kode dan
            menata warna, jadi saya mengerjakan keduanya. Produk yang baik menurut saya: hangat,
            jelas, dan tidak membuat pemakainya merasa bodoh.
          </p>

          <div className="mt-10 divide-y divide-ink/15 border-y border-ink/15">
            {facts.map(([k, v], i) => (
              <button
                key={k}
                onMouseEnter={() => setOpen(i)}
                onFocus={() => setOpen(i)}
                onClick={() => setOpen(i)}
                className="flex w-full items-center justify-between gap-6 py-4 text-left"
              >
                <span className="text-xs tracking-[0.25em] text-muted-foreground uppercase">
                  {k}
                </span>
                <span
                  className={`font-display text-lg transition-all duration-300 md:text-2xl ${
                    open === i ? "text-petal" : "text-foreground/60"
                  }`}
                  style={{ transform: open === i ? "translateX(-6px)" : "none" }}
                >
                  {v}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="reveal relative">
          <div className="overflow-hidden rounded-[2rem] border border-ink/20">
            <img
              src={texture}
              alt="Makro kelopak bunga matahari"
              width={1400}
              height={700}
              loading="lazy"
              className="h-72 w-full object-cover md:h-[26rem]"
            />
          </div>
          <div className="sticker mt-8 rounded-[2rem] bg-card p-7">
            <p className="font-display text-xl leading-snug italic md:text-2xl">
              “Menghadap cahaya, seperti bunga matahari.”
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              Cari titik terang di setiap masalah, lalu bangun pelan-pelan.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-4">
            {[
              ["12+", "Proyek"],
              ["3", "Magang"],
              ["∞", "Kopi"],
            ].map(([n, l]) => (
              <div key={l} className="rounded-2xl border border-ink/15 px-4 py-5">
                <div className="font-display text-3xl">{n}</div>
                <div className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function useJakartaClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Jakarta",
        }).format(new Date()),
      );
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export function Contact() {
  const time = useJakartaClock();
  const links = [
    ["Email", "hai@aulia.design", "mailto:hai@aulia.design"],
    ["LinkedIn", "/in/auliarahma", "#"],
    ["Dribbble", "@auliarahma", "#"],
    ["GitHub", "@auliarahma", "#"],
  ];

  return (
    <footer id="kontak" className="grain border-t border-ink/20 bg-primary/75">
      <div className="mx-auto max-w-6xl px-6 py-24 md:px-10">
        <div className="reveal flex flex-wrap items-center justify-between gap-6">
          <img
            src={daisy}
            alt="Bunga daisy"
            width={700}
            height={700}
            loading="lazy"
            className="spin-slow h-20 w-20 object-contain"
          />
          <span className="rounded-full border border-ink/30 px-4 py-2 text-xs tracking-[0.25em] uppercase">
            Jakarta · {time} · terbuka untuk tawaran
          </span>
        </div>

        <h2 className="reveal mt-10 font-display text-[2.6rem] leading-[0.95] md:text-[5.5rem]">
          Mari menanam
          <br />
          <span className="italic">sesuatu bersama.</span>
        </h2>

        <div className="reveal mt-14 divide-y divide-ink/20 border-y border-ink/20">
          {links.map(([label, value, href]) => (
            <a
              key={label}
              href={href}
              data-bloom={label}
              className="group flex items-center justify-between gap-6 py-5"
            >
              <span className="text-xs tracking-[0.3em] uppercase">{label}</span>
              <span className="flex items-center gap-4 font-display text-lg md:text-2xl">
                {value}
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-2">
                  ↗
                </span>
              </span>
            </a>
          ))}
        </div>

        <p className="mt-16 text-[10px] tracking-[0.3em] text-ink/60 uppercase">
          © {new Date().getFullYear()} Aulia Rahma · dibuat dengan kuning dan kesabaran
        </p>
      </div>
    </footer>
  );
}
