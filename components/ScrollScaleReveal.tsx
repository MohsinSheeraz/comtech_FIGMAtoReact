"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/* Scroll-linked "grow in" for the CTA panel and the footer (same effect as the
   reference site): as the block scrolls into view it scales from START up to 1,
   anchored at top-center. Mounted once in app/layout.tsx; finds its targets by
   class so no page needs changing. */
const TARGETS: { selector: string; start: number }[] = [
  { selector: ".ctapanel", start: 0.85 },
  { selector: ".foot", start: 0.75 },
];

export function ScrollScaleReveal() {
  const path = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const { selector, start } of TARGETS) {
        document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
          const top = el.getBoundingClientRect().top;
          // 0 when the block's top edge enters the bottom of the screen, 1 once it has risen ~85% of the way up
          const p = Math.min(1, Math.max(0, (vh - top) / (vh * 0.85)));
          const eased = 1 - Math.pow(1 - p, 3);
          const scale = start + (1 - start) * eased;
          el.style.transformOrigin = "top center";
          el.style.willChange = scale < 1 ? "transform" : "auto";
          el.style.transform = scale >= 0.9995 ? "" : `scale(${scale.toFixed(4)})`;
        });
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [path]);

  return null;
}
