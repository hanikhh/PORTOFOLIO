import { useEffect, useRef, useState } from "react";

import daisy from "@/assets/daisy-head.png";

/** A daisy that trails the pointer on devices with a real cursor. */
export function CursorBloom() {
  const dot = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setEnabled(true);

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let cx = x;
    let cy = y;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const target = (e.target as HTMLElement)?.closest?.("[data-bloom]");
      setLabel(target ? target.getAttribute("data-bloom") : null);
    };

    const tick = () => {
      cx += (x - cx) * 0.13;
      cy += (y - cy) * 0.13;
      if (dot.current) dot.current.style.transform = `translate3d(${cx - 28}px, ${cy - 28}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={dot}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 hidden h-14 w-14 items-center justify-center md:flex"
    >
      <img
        src={daisy}
        alt=""
        width={700}
        height={700}
        className={`spin-slow h-full w-full object-contain transition-all duration-300 ${
          label ? "scale-150 opacity-100" : "scale-75 opacity-70"
        }`}
      />
      {label ? (
        <span className="absolute top-full left-1/2 -translate-x-1/2 rounded-full bg-ink px-3 py-1 text-[10px] tracking-[0.2em] whitespace-nowrap text-background uppercase">
          {label}
        </span>
      ) : null}
    </div>
  );
}
