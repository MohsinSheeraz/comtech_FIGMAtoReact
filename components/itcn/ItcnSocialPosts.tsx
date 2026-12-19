"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

type Group = { name: string; links: string[] };

const icons = { LinkedIn: FaLinkedinIn, Instagram: FaInstagram, Facebook: FaFacebookF } as const;
const verbs = { LinkedIn: "Read the post", Instagram: "See the post", Facebook: "See the post" } as const;

// Event photos stand in as the card thumbnails (the platforms' own post previews can't be loaded reliably in every browser).
const thumbs: Record<string, string[]> = {
  LinkedIn: ["d1-10", "d2-03", "d3-05", "d1-14", "d2-12"],
  Instagram: ["d2-20", "d3-11", "d1-05", "d2-27", "d3-16"],
  Facebook: ["d3-02", "d1-09", "d2-08", "d3-14", "d1-16"],
};

export function ItcnSocialPosts({
  groups,
  thumbDir = "/images/itcn-lahore/thumb",
  thumbNames,
  heading = "ITCN Asia Lahore 2026",
}: {
  groups: Group[];
  thumbDir?: string;
  thumbNames?: string[];
  heading?: string;
}) {
  const [active, setActive] = useState(0);
  const row = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ prev: false, next: false });
  const measure = useCallback(() => {
    const el = row.current;
    if (!el) return;
    setEdge({ prev: el.scrollLeft > 4, next: el.scrollLeft < el.scrollWidth - el.clientWidth - 4 });
  }, []);
  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure, active]);
  const go = (d: number) => {
    const el = row.current;
    if (el) el.scrollBy({ left: d * Math.max(el.clientWidth * 0.8, 300), behavior: "smooth" });
  };
  const g = groups[active];
  const Icon = icons[g.name as keyof typeof icons] ?? FaLinkedinIn;

  return (
    <div>
      <div className="mb-8 flex flex-wrap justify-center gap-3" role="tablist" aria-label="Social platforms">
        {groups.map((x, i) => (
          <button
            key={x.name}
            type="button"
            role="tab"
            aria-selected={active === i}
            onClick={() => {
              setActive(i);
              row.current?.scrollTo({ left: 0 });
            }}
            className={`itx-btn ${active === i ? "itx-btn-solid" : ""}`}
          >
            {x.name}
          </button>
        ))}
      </div>

      <div
        ref={row}
        data-lenis-prevent
        onScroll={measure}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-1 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {g.links.map((link, i) => {
          const thumb = thumbNames ? thumbNames[(active * 3 + i) % thumbNames.length] : (thumbs[g.name]?.[i % 5] ?? "d1-01") + ".webp";
          return (
            <a
              key={link}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="itx-card group block w-[78vw] shrink-0 snap-start overflow-hidden transition-transform duration-300 hover:-translate-y-1 sm:w-[340px]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0b1727]">
                <Image
                  src={`${thumbDir}/${thumb}`}
                  alt=""
                  fill
                  sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                  unoptimized
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full bg-[#09182c]/90 px-3 py-1.5 text-[13px] font-medium text-white">
                  <Icon className="text-[#02c8ff]" size={13} />
                  {g.name}
                </span>
              </div>
              <div className="px-5 py-4">
                <p className="text-[16px] font-semibold leading-6">{heading}</p>
                <p className="mt-1 text-[14px] text-white/70">Comtech Associates · Post {i + 1}</p>
                <p className="mt-3 text-[14px] font-medium text-[#02c8ff]">
                  {verbs[g.name as keyof typeof verbs] ?? "View"} on {g.name} ↗
                </p>
              </div>
            </a>
          );
        })}
      </div>

      <div className="mt-5 flex justify-center gap-3">
        {[-1, 1].map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => go(d)}
            disabled={d < 0 ? !edge.prev : !edge.next}
            aria-label={d < 0 ? "Previous posts" : "Next posts"}
            className="grid size-11 place-items-center rounded-full border border-[#02c8ff]/60 text-[#02c8ff] transition-colors enabled:hover:bg-[#02c8ff] enabled:hover:text-[#04101c] disabled:opacity-30"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d={d < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}
