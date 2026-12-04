import { useEffect, useState } from "react";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";

import daisy from "@/assets/daisy-head.png";
import texture from "@/assets/sunflower-texture.jpg";
import { PROFILE } from "@/data/portfolioData";

export function Marquee() {
  const items = [
    "S1 Teknik Informatika · UNISBA",
    "IPK 3.70 / 4.00",
    "Administrasi & Data Entry",
    "UI/UX Prototyping",
    "ERP Odoo 17 · MSIB 7",
    "2 Publikasi Ilmiah",
  ];
  return (
    <div className="no-print overflow-hidden border-y border-ink/20 bg-primary py-3.5">
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {[...items, ...items, ...items].map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-10 font-display text-lg text-primary-foreground italic md:text-2xl"
          >
            {item}
            <img
              src={daisy}
              alt=""
              width={700}
              height={700}
              loading="lazy"
              className="h-7 w-7 shrink-0 object-contain"
            />
          </span>
        ))}
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="tentang" className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-20">
      <div className="grid items-center gap-10 md:grid-cols-[0.95fr_1.05fr]">
        {/* Concise 20% Text + Key Stats */}
        <div className="reveal space-y-5">
          <p className="text-xs font-semibold tracking-[0.28em] text-muted-foreground uppercase">
            About Me &amp; Career Goal
          </p>
          <h2 className="font-display text-3xl leading-[1.08] md:text-5xl">
            Rapi di <em className="text-petal">data</em>, jelas di{" "}
            <em className="text-petal">antarmuka</em>.
          </h2>
          <p className="text-sm leading-relaxed text-foreground/85 md:text-base">
            {PROFILE.honestSummary} {PROFILE.careerGoal}
          </p>

          <div className="grid grid-cols-3 gap-3 pt-2">
            {[
              ["3.70", "IPK S1 TI"],
              ["908", "Jam MSIB ERP"],
              ["2", "Publikasi Ilmiah"],
            ].map(([num, label]) => (
              <div key={label} className="rounded-2xl border border-ink/20 bg-card px-4 py-4">
                <div className="font-display text-2xl text-foreground md:text-3xl">{num}</div>
                <div className="mt-0.5 text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                  {label}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-ink/15 bg-secondary/60 px-4 py-3 text-xs text-foreground">
            <div className="font-semibold">
              {PROFILE.university} · {PROFILE.years}
            </div>
            <div className="mt-0.5 text-muted-foreground">{PROFILE.highSchool}</div>
          </div>
        </div>

        {/* Dominant 80% Visual Block */}
        <div className="reveal relative overflow-hidden rounded-[2rem] border-[1.5px] border-ink bg-card">
          <img
            src={texture}
            alt="Makro kelopak bunga matahari"
            width={1400}
            height={700}
            loading="lazy"
            className="h-72 w-full object-cover md:h-[22rem]"
          />
          <div className="border-t border-ink/15 bg-card/95 px-6 py-4">
            <p className="font-display text-lg leading-snug italic md:text-xl">
              “Terbuka belajar dari nol, teliti menjaga alur kerja tim.”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function useBlitarClock() {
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
  const time = useBlitarClock();

  const contactLinks = [
    {
      label: "Email",
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
      icon: Mail,
    },
    {
      label: "WhatsApp",
      value: PROFILE.phoneDisplay,
      href: PROFILE.whatsappUrl,
      icon: MessageCircle,
    },
    {
      label: "LinkedIn",
      value: PROFILE.linkedinDisplay,
      href: PROFILE.linkedinUrl,
      icon: ArrowUpRight,
    },
  ];

  return (
    <footer id="kontak" className="grain border-t border-ink/20 bg-primary/75">
      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-20">
        <div className="reveal flex flex-wrap items-center justify-between gap-4">
          <img
            src={daisy}
            alt=""
            width={700}
            height={700}
            loading="lazy"
            className="spin-slow h-14 w-14 object-contain"
          />
          <div className="border border-ink/30 bg-background/85 px-4 py-2 text-xs font-medium tracking-[0.18em] text-foreground uppercase">
            {PROFILE.city} · {time || "--:--"} WIB · Siap Wawancara
          </div>
        </div>

        <h2 className="reveal mt-6 font-display text-4xl leading-[0.98] md:text-6xl">
          Mari berdiskusi atau <span className="italic">jadwalkan wawancara.</span>
        </h2>

        <div className="reveal mt-10 divide-y divide-ink/20 border-y border-ink/20">
          {contactLinks.map(({ label, value, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              data-bloom={label}
              className="group flex flex-wrap items-center justify-between gap-4 py-4"
            >
              <span className="flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-foreground/80 uppercase">
                <Icon className="h-4 w-4" />
                {label}
              </span>
              <span className="flex items-center gap-3 font-display text-lg text-foreground md:text-2xl">
                {value}
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
                  ↗
                </span>
              </span>
            </a>
          ))}
        </div>

        <p className="mt-10 text-xs tracking-[0.16em] text-foreground/70 uppercase">
          © {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.degree} · {PROFILE.university}
        </p>
      </div>
    </footer>
  );
}
