"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CaseStudyCard, ClientBadge } from "@/components/CaseStudyCard";
import { GlowCard } from "@/components/PartnersUI";
import { SecHead } from "@/components/SecHead";
import {
  capabilities,
  featuredProjects,
  moreProjects,
  sectors,
  type MoreProject,
} from "@/lib/caseStudyData";

/** Auto-scroll speed of the "More Client Projects" strip, in px per second. */
const MARQUEE_SPEED = 50;

const frameBg =
  "linear-gradient(180deg, transparent 8.06%, rgba(69, 22, 187, 0.42) 43.03%, #040404 80.62%)";

/* ---------- filter dropdown ---------- */

function FilterSelect({
  id,
  label,
  allLabel,
  options,
  value,
  onChange,
}: {
  id: string;
  label: string;
  allLabel: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="min-w-0 flex-1">
      <label
        htmlFor={id}
        className="mb-2 block text-[16px] font-medium leading-[24px] tracking-tight text-white/85"
      >
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-[56px] w-full cursor-pointer appearance-none rounded-2xl border border-white/10 bg-black px-5 pr-12 text-[18px] tracking-tight text-white outline-none transition-colors hover:border-[#7950e2] focus-visible:border-[#7950e2] focus-visible:ring-2 focus-visible:ring-[#7950e2]/40"
        >
          <option value="">{allLabel}</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
          className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-white/70"
        >
          <path d="M3 6l5 5 5-5" />
        </svg>
      </div>
    </div>
  );
}

/* ---------- cards ---------- */

const MoreProjectCard = ({ tag, client, logo, text }: MoreProject) => (
  <div className="w-full">
    <GlowCard className="relative h-full">
      {/* circular client logo, same placement as the featured cards */}
      <ClientBadge client={client} logo={logo} />
      <p className="max-w-[60%] text-[13px] font-medium tracking-[0.12em] text-white/75 sm:text-[14px]">
        {tag}
      </p>
      <h3 className="mt-5 text-[24px] font-medium leading-[32px] tracking-tight text-white">
        {client}
      </h3>
      <p className="mt-3 text-[18px] leading-[28px] text-white/90">{text}</p>
    </GlowCard>
  </div>
);

/**
 * Looping strip that scrolls by itself and can also be moved by hand:
 * swipe on touch, drag with the mouse, or use the trackpad / shift+wheel.
 * It waits while you hover, touch or drag, and carries on when you let go.
 */
function Marquee({ items }: { items: MoreProject[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const hold = useRef(0); // >0 = auto-scroll waits
  const hovered = useRef(false);
  const drag = useRef<{ x: number; left: number } | null>(null);
  const resume = useRef<number | undefined>(undefined);
  const [grabbing, setGrabbing] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const half = () => el.scrollWidth / 2;
    let pos = (el.scrollLeft = 1);
    let last = performance.now();
    let raf = 0;

    const tick = (t: number) => {
      const dt = Math.min(t - last, 64);
      last = t;
      if (hold.current > 0 || hovered.current || drag.current || reduce) {
        pos = el.scrollLeft; // follow the user's hand
      } else {
        pos += (MARQUEE_SPEED * dt) / 1000;
        el.scrollLeft = pos;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // endless loop in both directions: the track holds two identical copies
    const onScroll = () => {
      const h = half();
      if (el.scrollLeft >= h) {
        el.scrollLeft -= h;
        pos = el.scrollLeft;
      } else if (el.scrollLeft < 1) {
        el.scrollLeft += h;
        pos = el.scrollLeft;
      }
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", onScroll);
    };
  }, []);

  const wait = (ms = 1800) => {
    hold.current += 1;
    window.clearTimeout(resume.current);
    resume.current = window.setTimeout(() => (hold.current = 0), ms);
  };

  return (
    <div
      ref={ref}
      className={`cs-marquee mt-4 select-none overflow-x-auto overflow-y-hidden pt-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden touch-pan-x ${grabbing ? "cursor-grabbing" : "cursor-grab"
        }`}
      role="region"
      aria-label="More client projects. Scroll or drag sideways to browse."
      onMouseEnter={() => (hovered.current = true)}
      onMouseLeave={() => (hovered.current = false)}
      onTouchStart={() => wait(3000)}
      onTouchMove={() => wait(3000)}
      onWheel={() => wait()}
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse" || e.button !== 0) return;
        drag.current = { x: e.clientX, left: ref.current!.scrollLeft };
        setGrabbing(true);
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!drag.current) return;
        ref.current!.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
      }}
      onPointerUp={() => {
        drag.current = null;
        setGrabbing(false);
      }}
      onPointerCancel={() => {
        drag.current = null;
        setGrabbing(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          wait(3000);
          ref.current!.scrollBy({
            left: e.key === "ArrowRight" ? 400 : -400,
            behavior: "smooth",
          });
        }
      }}
      tabIndex={0}
    >
      <div className="flex w-max gap-6 pr-6">
        {/* two copies: scrolling past the first wraps back to the start */}
        {[...items, ...items].map((p, i) => (
          <div
            key={i}
            className="flex w-[320px] shrink-0 sm:w-[380px]"
            aria-hidden={i >= items.length || undefined}
          >
            <MoreProjectCard {...p} />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- explorer ---------- */

export function CaseStudyExplorer() {
  const [sector, setSector] = useState("");
  const [capability, setCapability] = useState("");
  const filtering = !!(sector || capability);

  const match = (p: { sector: string; capabilities: readonly string[] }) =>
    (!sector || p.sector === sector) &&
    (!capability || p.capabilities.includes(capability));

  const featured = useMemo(
    () => featuredProjects.filter(match),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [sector, capability],
  );
  const more = useMemo(
    () => moreProjects.filter(match),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [sector, capability],
  );
  const total = featured.length + more.length;
  const all = featuredProjects.length + moreProjects.length;

  return (
    <>
<<<<<<< Updated upstream
    <div
      className="relative isolate mx-auto mt-14 w-[94%] max-w-[1764px] rounded-[40px] pb-16 max-sm:mt-16 max-sm:mb-8 max-sm:pb-0"
      // fixed: the purple glow stays put while the cards scroll over it
      style={{ background: frameBg, backgroundAttachment: "fixed" }}
    >
      <section
        id="featured-projects"
        className="wrap flex scroll-mt-28 flex-col items-start gap-10 pt-12 lg:flex-row lg:gap-12 lg:pt-20"
=======
      <div
        className="relative isolate mx-auto mt-14 w-[94%] max-w-[1764px] rounded-[40px] pb-16"
        // fixed: the purple glow stays put while the cards scroll over it
        style={{ background: frameBg, backgroundAttachment: "fixed" }}
>>>>>>> Stashed changes
      >
        <section
          id="featured-projects"
          className="wrap flex scroll-mt-28 flex-col items-start gap-10 pt-12 lg:flex-row lg:gap-12 lg:pt-20"
        >
<<<<<<< Updated upstream
          <div className="rounded-[28px] border border-white/10 bg-[#080808] p-6 sm:p-8">
            <h2 className="text-[26px] font-medium leading-[32px] tracking-tight text-white">
              Featured Projects
            </h2>
            <p className="mt-2 text-[16px] leading-[24px] text-white/70">
              Each card opens to the full case study. Narrow the list by sector
              or by what we delivered.
            </p>
            <div className="mt-6 flex flex-col gap-5">
              <FilterSelect
                id="cs-sector"
                label="Filter by Sector"
                allLabel="All Sectors"
                options={sectors}
                value={sector}
                onChange={setSector}
              />
              <FilterSelect
                id="cs-capability"
                label="Filter by Capability"
                allLabel="All Capabilities"
                options={capabilities}
                value={capability}
                onChange={setCapability}
              />
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
              {/* <p
=======
          {/* controls: 35% on desktop. mt-9 lines it up with the first card (cards have pt-9 for the logo badge); top-32 is the gap it keeps from the top of the screen while scrolling */}
          <aside
            aria-label="Filter case studies"
            className="w-full lg:sticky lg:top-32 lg:mt-9 lg:w-[35%] lg:shrink-0"
          >
            <div className="rounded-[28px] border border-white/10 bg-[#080808] p-6 sm:p-8">
              <h2 className="text-[26px] font-medium leading-[32px] tracking-tight text-white">
                Case Studies
              </h2>
              <p className="mt-2 text-[16px] leading-[24px] text-white/70">
                Narrow the list by sector or by what we delivered.
              </p>
              <div className="mt-6 flex flex-col gap-5">
                <FilterSelect
                  id="cs-sector"
                  label="Filter by Sector"
                  allLabel="All Sectors"
                  options={sectors}
                  value={sector}
                  onChange={setSector}
                />
                <FilterSelect
                  id="cs-capability"
                  label="Filter by Capability"
                  allLabel="All Capabilities"
                  options={capabilities}
                  value={capability}
                  onChange={setCapability}
                />
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                {/* <p
>>>>>>> Stashed changes
                className="text-[18px] font-medium tracking-tight text-white"
                aria-live="polite"
              >
                {filtering
                  ? `Showing ${total} of ${all} case studies`
                  : `Showing all ${all} case studies`}
              </p> */}
                {filtering && (
                  <button
                    type="button"
                    onClick={() => {
                      setSector("");
                      setCapability("");
                    }}
                    className="text-[16px] text-[#c4adff] underline-offset-4 transition-colors hover:text-white hover:underline"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            </div>
          </aside>

          {/* cards: 65%, one per row. gap-y > 36px so the logo badges clear the card above */}
          <div className="flex w-full min-w-0 flex-col gap-y-16 pt-9 lg:w-[65%]">
            {total === 0 && (
              <p className="rounded-[28px] border border-white/10 bg-[#080808] p-8 text-center text-[20px] text-white/80">
                No case studies match these filters yet. Try another sector or
                capability.
              </p>
            )}
            {featured.map((p) => (
              <CaseStudyCard key={p.slug} p={p} />
            ))}
            {/* the other projects join the column only while a filter is on; the strip below always shows all */}
            {filtering &&
              more.map((p) => <MoreProjectCard key={p.client} {...p} />)}
          </div>
        </section>
      </div>

      {/* more client projects: always the full sliding strip */}
      <section className="sec" aria-labelledby="more-projects">
        <div className="wrap">
          <SecHead
            title={<span id="more-projects">More Client Projects</span>}
            sub="Further projects delivered across sectors, each with a line on what we delivered."
          />
        </div>
        <Marquee items={moreProjects} />
      </section>
    </>
  );
}
