"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/* Light mode helper (devMode experiment).
   The site was built dark-only, so many panels carry their dark colour inline or in one-off classes
   (style="background:linear-gradient(#100725,#0D0A15)", bg-[#080808], ...). Rather than editing every
   page, this looks at the rendered page once when light mode is on and tags those dark backgrounds:
     data-lt="surface"  solid / gradient dark panel  -> white card (CSS in globals.css)
     data-lt="frame"    dark-to-purple section frame -> soft lavender wash
     data-lt="shade"    decorative dark overlay/glow -> faded out
   Bright purple accents (CTA panel, gradient cards, buttons) are left alone. Tags are removed again
   when switching back to dark, so dark mode is exactly as before. */

const SKIP = ".ctapanel, .liquid, .purple, .btn, .num, .svc.fill, .why-slider-arrow, [data-lt-keep], img, video, svg, canvas, picture";

type Rgba = { r: number; g: number; b: number; a: number };

function parseColors(value: string): Rgba[] {
  return (value.match(/rgba?\([^)]*\)/g) ?? []).map((c) => {
    const [r, g, b, a = 1] = (c.match(/[\d.]+/g) ?? []).map(Number);
    return { r, g, b, a };
  });
}
const lum = ({ r, g, b }: Rgba) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
const isDark = (c: Rgba) => c.a > 0.55 && lum(c) < 0.09;
const isPurple = (c: Rgba) => c.a > 0.25 && c.b > 120 && c.b > c.g * 1.6 && lum(c) >= 0.09;

function tag(root: Element) {
  const els = root.querySelectorAll<HTMLElement>("main *, main");
  for (const el of Array.from(els)) {
    if (el.hasAttribute("data-lt") || el.closest(SKIP)) continue;
    const cs = getComputedStyle(el);
    const rect = el.getBoundingClientRect();
    if (rect.width < 60 || rect.height < 40) continue;

    const decorative =
      (cs.position === "absolute" || cs.position === "fixed") &&
      (cs.pointerEvents === "none" || el.getAttribute("aria-hidden") === "true") &&
      !el.textContent?.trim();

    const bgImg = cs.backgroundImage;
    if (bgImg !== "none" && /gradient/.test(bgImg) && !/url\(/.test(bgImg)) {
      const stops = parseColors(bgImg);
      if (!stops.some(isDark)) continue;
      if (decorative) el.setAttribute("data-lt", "shade");
      else el.setAttribute("data-lt", stops.some(isPurple) ? "frame" : "surface");
      continue;
    }
    const [bg] = parseColors(cs.backgroundColor);
    if (bg && isDark(bg)) el.setAttribute("data-lt", decorative ? "shade" : "surface");
  }
}

function untag() {
  document.querySelectorAll("[data-lt]").forEach((el) => el.removeAttribute("data-lt"));
}

export function LightAdapter() {
  const path = usePathname();

  useEffect(() => {
    if (path.startsWith("/admin")) return;
    const html = document.documentElement;
    let timers: number[] = [];

    const run = () => {
      timers.forEach((t) => window.clearTimeout(t));
      timers = [];
      if (html.dataset.theme !== "light") {
        untag();
        return;
      }
      // once now, and again after late content (carousels, lazy sections) has rendered
      for (const ms of [50, 600, 1800]) timers.push(window.setTimeout(() => tag(document.body), ms));
    };

    run();
    const mo = new MutationObserver(run);
    mo.observe(html, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      mo.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [path]);

  return null;
}
