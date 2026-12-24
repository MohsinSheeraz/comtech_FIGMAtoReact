"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/* Site-wide section entrance: every top-level <section> inside <main> fades in and rises a little the
   first time it scrolls into view, and the cards of a grid inside it follow one after another.
   Mounted once in app/layout.tsx, so no page needs changing and new pages get it automatically.

   Left alone on purpose:
   - anything already on screen when the page loads (the hero), so nothing makes a page feel slow
   - sections with their own scroll motion (Reveal / ScrollReveal set inline opacity or --rv),
     sticky or pinned layouts, the CTA panel and the footer (ScrollScaleReveal handles those)
   - visitors with "reduce motion" turned on, and the admin
   - add data-no-reveal to any section that should never animate

   Only opacity and transform change, so layout never shifts. Once a section has finished its entrance the
   attributes are removed, so no transform is left behind (it would break sticky/fixed children). */

const SKIP_INSIDE =
  '[data-no-reveal], [style*="opacity"], [style*="--rv"], [class*="sticky"], [class*="pin"], .ctapanel';
const STAGGER_MS = 70;
const MAX_STAGGER = 8;

function topSections(main: Element): HTMLElement[] {
  return Array.from(main.querySelectorAll<HTMLElement>("section")).filter(
    (s) => !s.parentElement?.closest("main section"),
  );
}

function cardsOf(section: HTMLElement): HTMLElement[] {
  // the first grid with 3+ items, e.g. service, partner and stat cards
  for (const grid of Array.from(section.querySelectorAll<HTMLElement>(".grid"))) {
    if (grid.hasAttribute("data-sr-skip")) continue; // e.g. stacked slides that manage their own opacity
    const kids = Array.from(grid.children).filter((c): c is HTMLElement => c instanceof HTMLElement);
    // stacked panels (all in one grid cell, cross-fading) are not cards: revealing them would show every panel at once
    if (kids.length >= 2 && kids[0].offsetTop === kids[1].offsetTop && kids[0].offsetLeft === kids[1].offsetLeft) continue;
    if (kids.length >= 3) return kids;
  }
  return [];
}

export function SectionReveal() {
  const path = usePathname();

  useEffect(() => {
    if (path.startsWith("/admin")) return;
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let io: IntersectionObserver | null = null;
    const touched: HTMLElement[] = [];
    let checkPassed = () => {};
    let raf = 0;
    const onScroll = () => {
      if (!raf)
        raf = window.requestAnimationFrame(() => {
          raf = 0;
          checkPassed();
        });
    };

    const finish = (section: HTMLElement) => {
      const clean = () => {
        section.removeAttribute("data-sr");
        section.querySelectorAll("[data-sr-item]").forEach((el) => {
          el.removeAttribute("data-sr-item");
          (el as HTMLElement).style.removeProperty("--sr-d");
        });
      };
      // longest delay + transition, then clean up
      window.setTimeout(clean, 700 + MAX_STAGGER * STAGGER_MS + 100);
    };

    // wait a moment so the page transition has painted the new page
    const start = window.setTimeout(() => {
      const main = document.querySelector("main");
      if (!main) return;
      const vh = window.innerHeight;

      const targets = topSections(main).filter((s) => {
        if (s.hasAttribute("data-sr")) return false;
        if (s.getBoundingClientRect().top < vh) return false; // already visible: leave it
        if (s.matches(SKIP_INSIDE) || s.querySelector(SKIP_INSIDE)) return false;
        const pos = getComputedStyle(s).position;
        return pos !== "sticky" && pos !== "fixed";
      });
      if (!targets.length) return;

      const reveal = (sec: HTMLElement) => {
        if (sec.getAttribute("data-sr") === "in") return;
        io?.unobserve(sec);
        sec.setAttribute("data-sr", "in");
        finish(sec);
      };
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) if (e.isIntersecting) reveal(e.target as HTMLElement);
        },
        { rootMargin: "0px 0px -12% 0px" },
      );
      // safety net for fast jumps (anchor links, smooth-scroll skips): anything that has reached
      // the screen, or has already been scrolled past, is shown
      checkPassed = () => {
        const line = window.innerHeight * 0.88;
        for (const sec of touched) if (sec.getAttribute("data-sr") === "" && sec.getBoundingClientRect().top < line) reveal(sec);
      };
      window.addEventListener("scroll", onScroll, { passive: true });

      for (const s of targets) {
        s.setAttribute("data-sr", "");
        cardsOf(s).forEach((card, i) => {
          card.setAttribute("data-sr-item", "");
          card.style.setProperty("--sr-d", `${Math.min(i, MAX_STAGGER) * STAGGER_MS}ms`);
        });
        touched.push(s);
        io.observe(s);
      }
    }, 120);

    return () => {
      window.clearTimeout(start);
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
      // never leave a section hidden when leaving the page
      for (const s of touched) {
        s.removeAttribute("data-sr");
        s.querySelectorAll("[data-sr-item]").forEach((el) => el.removeAttribute("data-sr-item"));
      }
    };
  }, [path]);

  return null;
}
