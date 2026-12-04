import { useEffect, useState } from "react";

import daisy from "@/assets/daisy-head.png";

/** A stem on the left edge that grows as the page is scrolled. */
export function ScrollStem() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-3 z-40 hidden h-screen w-10 flex-col items-center justify-center lg:flex"
    >
      <div className="relative h-[60vh] w-px bg-ink/15">
        <div
          className="absolute top-0 left-0 w-px bg-leaf transition-[height] duration-150 ease-out"
          style={{ height: `${progress * 100}%` }}
        />
        <img
          src={daisy}
          alt=""
          width={700}
          height={700}
          className="absolute left-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 object-contain transition-[top] duration-150 ease-out"
          style={{ top: `${progress * 100}%`, rotate: `${progress * 540}deg` }}
        />
      </div>
      <span className="mt-5 font-display text-[11px] tracking-[0.25em] text-muted-foreground">
        {String(Math.round(progress * 100)).padStart(2, "0")}
      </span>
    </div>
  );
}
