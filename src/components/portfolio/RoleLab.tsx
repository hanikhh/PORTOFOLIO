import { useState } from "react";

const roles = [
  {
    key: "uiux",
    label: "UI/UX Design",
    tag: "Bunga Daisy",
    line: "Menanam ide jadi alur yang mudah dimengerti.",
    body: "Riset singkat, wireframe cepat, lalu prototipe yang bisa diklik. Saya suka menguji satu layar berkali-kali sampai orang tidak perlu bertanya “ini tombolnya di mana?”.",
    items: [
      "User flow & wireframe",
      "Design system + token",
      "Prototipe Figma",
      "Usability test kecil",
    ],
    accent: "oklch(0.82 0.16 88)",
  },
  {
    key: "fe",
    label: "Frontend Dev",
    tag: "Batang & Daun",
    line: "Menerjemahkan desain jadi kode yang rapi.",
    body: "React + TypeScript + Tailwind. Fokus pada komponen kecil, animasi hemat, aksesibilitas keyboard, dan Lighthouse yang tidak bikin malu.",
    items: [
      "React & TypeScript",
      "Tailwind & animasi CSS",
      "Integrasi REST/Supabase",
      "Responsif & a11y",
    ],
    accent: "oklch(0.58 0.1 140)",
  },
  {
    key: "bo",
    label: "Back Office",
    tag: "Akar",
    line: "Merapikan yang tidak terlihat, tapi menopang semua.",
    body: "Rekap data, SOP, dan dashboard internal. Terbiasa memegang spreadsheet besar tanpa panik dan mendokumentasikan setiap langkah.",
    items: ["Data entry & validasi", "SQL & spreadsheet", "SOP + dokumentasi", "Laporan berkala"],
    accent: "oklch(0.66 0.12 60)",
  },
  {
    key: "etc",
    label: "Dan lainnya",
    tag: "Serbuk",
    line: "Generalis yang senang mengisi celah tim.",
    body: "QA manual, konten visual, riset kompetitor, sampai jadi jembatan antara tim desain dan developer.",
    items: ["QA manual", "Konten & Canva", "Riset kompetitor", "Koordinasi proyek"],
    accent: "oklch(0.72 0.17 62)",
  },
];

export function RoleLab() {
  const [active, setActive] = useState(0);
  const role = roles[active] ?? roles[0]!;

  return (
    <section id="peran" className="border-y border-ink/15 bg-secondary/50">
      <div className="mx-auto max-w-6xl px-6 py-24 md:px-10">
        <div className="reveal grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <h2 className="font-display text-4xl md:text-5xl">
            Pilih peran,
            <br />
            <span className="italic text-petal">lihat kelopaknya terbuka.</span>
          </h2>
          <p className="max-w-xs text-sm text-muted-foreground md:justify-self-end">
            Empat arah karier yang saya kejar. Ketuk salah satu untuk mengintip isinya.
          </p>
        </div>

        <div className="reveal mt-12 flex flex-wrap gap-3">
          {roles.map((r, i) => (
            <button
              key={r.key}
              onClick={() => setActive(i)}
              data-bloom={r.tag}
              aria-pressed={i === active}
              className={`rounded-full px-5 py-2.5 font-display text-sm transition-all duration-300 ${
                i === active
                  ? "sticker bg-primary text-primary-foreground"
                  : "border border-ink/25 text-muted-foreground hover:border-ink/60 hover:text-foreground"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        <div
          key={role.key}
          className="animate-fade-in mt-10 grid gap-10 rounded-[2.5rem] border border-ink/20 bg-card p-8 md:grid-cols-[1fr_0.8fr] md:p-12"
          style={{ boxShadow: "var(--shadow-soft)" }}
        >
          <div>
            <span
              className="inline-block h-3 w-16 rounded-full"
              style={{ background: role.accent }}
            />
            <h3 className="mt-6 font-display text-3xl leading-snug md:text-4xl">{role.line}</h3>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground">
              {role.body}
            </p>
          </div>
          <ul className="grid content-start gap-3 border-t border-ink/15 pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-10">
            {role.items.map((item, i) => (
              <li key={item} className="flex items-baseline gap-4 text-sm">
                <span className="font-display text-xs text-petal">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
