"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export type GalleryItem = { day: number; name: string; w: number; h: number };

const tabs = [
  { key: 0, label: "All" },
  { key: 1, label: "Day 1" },
  { key: 2, label: "Day 2" },
  { key: 3, label: "Day 3" },
];

export function ItcnGallery({ items, alt, dir = "/images/itcn-lahore" }: { items: readonly GalleryItem[]; alt: string; dir?: string }) {
  const [day, setDay] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const [cur, setCur] = useState(0);
  const scroller = useRef<HTMLDivElement>(null);
  const list = useMemo(() => (day ? items.filter((i) => i.day === day) : [...items]), [items, day]);

  const go = useCallback((dir: 1 | -1) => {
    const el = scroller.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  }, []);
  const close = useCallback(() => setOpen(null), []);

  // jump straight to the clicked photo when the viewer opens
  useEffect(() => {
    if (open === null) return;
    const el = scroller.current;
    if (el) el.scrollTo({ left: open * el.clientWidth, behavior: "instant" as ScrollBehavior });
    setCur(open);
  }, [open]);

  useEffect(() => {
    if (open === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, go]);

  return (
    <div>
      <div className={`mb-8 flex-wrap justify-center gap-3 ${items.some((i) => i.day) ? "flex" : "hidden"}`} role="tablist" aria-label="Gallery days">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={day === t.key}
            onClick={() => setDay(t.key)}
            className={`itx-btn ${day === t.key ? "itx-btn-solid" : ""}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
        {list.map((it, i) => (
          <button
            key={it.name}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`Open photo ${i + 1} of ${list.length}`}
            className="itx-card block w-full break-inside-avoid overflow-hidden rounded-[14px]! p-0 transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#02c8ff]"
          >
            <Image
              src={`${dir}/thumb/${it.name}`}
              alt={`${alt}, photo ${i + 1}`}
              width={Math.round((it.w / Math.max(it.w, it.h)) * 640)}
              height={Math.round((it.h / Math.max(it.w, it.h)) * 640)}
              sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
              loading="lazy"
              unoptimized
              className="h-auto w-full"
            />
          </button>
        ))}
      </div>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          data-lenis-prevent
          className="fixed inset-0 z-[200] bg-[#040d18]/95"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-4 top-4 z-10 grid size-12 place-items-center rounded-full border border-[#02c8ff]/60 bg-[#09182c] text-white transition-colors hover:bg-[#02c8ff] hover:text-[#04101c]"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
          <p className="absolute left-5 top-6 z-10 text-[15px] text-white/80">
            {cur + 1} / {list.length}
          </p>

          <div
            ref={scroller}
            onScroll={(e) => {
              const el = e.currentTarget;
              setCur(Math.round(el.scrollLeft / el.clientWidth));
            }}
            className="flex h-full snap-x snap-mandatory overflow-x-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {list.map((it, i) => (
              <div
                key={it.name}
                className="flex h-full w-full shrink-0 snap-center items-center justify-center px-4 py-20 sm:px-20"
                onClick={(e) => e.target === e.currentTarget && close()}
              >
                <Image
                  src={`${dir}/full/${it.name}`}
                  alt={`${alt}, photo ${i + 1}`}
                  width={it.w}
                  height={it.h}
                  sizes="100vw"
                  loading={Math.abs(i - open) < 2 ? "eager" : "lazy"}
                  unoptimized
                  className="max-h-full w-auto max-w-full rounded-[10px] object-contain"
                />
              </div>
            ))}
          </div>

          {cur > 0 && (
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-[#09182c]/80 text-white hover:border-[#02c8ff] hover:text-[#02c8ff] sm:grid"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
          )}
          {cur < list.length - 1 && (
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-[#09182c]/80 text-white hover:border-[#02c8ff] hover:text-[#02c8ff] sm:grid"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
