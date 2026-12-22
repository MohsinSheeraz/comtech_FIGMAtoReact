"use client";

import { useRef, useState, type ReactNode } from "react";

function Arrow({ direction }: { direction: "previous" | "next" }) {
  return (
    <svg
      aria-hidden="true"
      className={direction === "previous" ? "rotate-180" : ""}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}

export function TechnologyCarousel({
  children,
  slideCount,
}: {
  children: ReactNode;
  slideCount: number;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const go = (direction: -1 | 1) => {
    const element = track.current;
    if (!element) return;

    const slides = Array.from(
      element.querySelectorAll<HTMLElement>("[data-tech-slide]"),
    );
    const nextIndex = Math.max(
      0,
      Math.min(slideCount - 1, activeIndex + direction),
    );
    const nextSlide = slides[nextIndex];
    if (!nextSlide) return;

    const trackCenter =
      element.getBoundingClientRect().left + element.clientWidth / 2;
    const slideBounds = nextSlide.getBoundingClientRect();
    const slideCenter = slideBounds.left + slideBounds.width / 2;

    element.scrollBy({
      left: slideCenter - trackCenter,
      behavior: "smooth",
    });
    setActiveIndex(nextIndex);
  };

  const updateActiveSlide = (element: HTMLDivElement) => {
    const slides = Array.from(
      element.querySelectorAll<HTMLElement>("[data-tech-slide]"),
    );
    if (!slides.length) return;

    const trackCenter =
      element.getBoundingClientRect().left + element.clientWidth / 2;
    const closestIndex = slides.reduce(
      (closest, slide, index) => {
        const bounds = slide.getBoundingClientRect();
        const distance = Math.abs(bounds.left + bounds.width / 2 - trackCenter);
        return distance < closest.distance
          ? { index, distance }
          : closest;
      },
      { index: 0, distance: Number.POSITIVE_INFINITY },
    ).index;

    setActiveIndex(closestIndex);
  };

  return (
    <>
      <div
        ref={track}
        role="region"
        aria-label="Cisco technology solutions"
        aria-roledescription="carousel"
        onScroll={(event) => updateActiveSlide(event.currentTarget)}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
      <div className="mt-4 flex items-center justify-between gap-4 px-4">
        <p
          aria-live="polite"
          className="text-xs tracking-wide text-white/60"
        >
          <span>
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(slideCount).padStart(2, "0")}
          </span>
          <span className="ml-2">Swipe to explore</span>
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            aria-label="Previous Cisco technology solution"
            disabled={activeIndex === 0}
            onClick={() => go(-1)}
            className="grid size-11 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition hover:border-white/30 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--p-500)] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Arrow direction="previous" />
          </button>
          <button
            type="button"
            aria-label="Next Cisco technology solution"
            disabled={activeIndex === slideCount - 1}
            onClick={() => go(1)}
            className="grid size-11 place-items-center rounded-full bg-gradient-to-b from-[var(--p-700)] to-[var(--p-500)] text-white shadow-[0_6px_24px_rgba(var(--p-700-rgb),0.35)] transition hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Arrow direction="next" />
          </button>
        </div>
      </div>
    </>
  );
}
