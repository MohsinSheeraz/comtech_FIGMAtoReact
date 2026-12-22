"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { Btn } from "@/components/Button";
import { SolutionsRequestButton } from "@/components/SolutionsRequestModal";

/** Time each slide stays on screen (ms). Raise it for a slower hero. */
const AUTOPLAY_INTERVAL = 3000;
const ease = [0.22, 1, 0.36, 1] as const;

/**
 * title: use "\n" for a line break and {curly braces} to highlight words in purple,
 *        e.g. "Four Cisco Partner Categories.\n{One Trusted Team.}"
 * The main CTA is the same on every slide (set from the page). Each slide owns its secondary CTA.
 */
export type HeroSlide = {
  title: string;
  text: string;
  secondary: string;
  secondaryHref: string;
};

type Word = { text: string; accent: boolean };

// "A {B C}\nD" -> [[A, B(accent), C(accent)], [D]]
function parseTitle(title: string): Word[][] {
  let accent = false;
  return title.split("\n").map((line) =>
    line
      .split(/\s+/)
      .filter(Boolean)
      .map((raw) => {
        if (raw.startsWith("{")) accent = true;
        const word = { text: raw.replace(/[{}]/g, ""), accent };
        if (raw.endsWith("}")) accent = false;
        return word;
      }),
  );
}

export function HeroCarousel({
  slides,
  primary,
  primaryHref = "/contact-us",
  primaryModal = false,
}: {
  slides: HeroSlide[];
  primary?: string;
  primaryHref?: string;
  primaryModal?: boolean;
}) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || slides.length < 2) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      setActive((current) => (current + 1) % slides.length);
    }, AUTOPLAY_INTERVAL);
    return () => window.clearInterval(timer);
  }, [reduce, slides.length]);

  if (slides.length === 0) return null;

  const d = (s: number) => (reduce ? 0 : s);

  // Headline: words rise in one by one, the old slide fades first so the two never overlap.
  const titleVariants: Variants = {
    in: {
      transition: { delayChildren: d(0.35), staggerChildren: d(0.05) },
    },
    out: {
      transition: { staggerChildren: d(0.01) },
    },
  };
  const wordVariants: Variants = {
    out: {
      opacity: 0,
      y: reduce ? 0 : 14,
      filter: reduce ? "blur(0px)" : "blur(8px)",
      transition: { duration: d(0.28), ease },
    },
    in: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: d(0.7), ease },
    },
  };
  const fadeVariants = (delay: number): Variants => ({
    out: {
      opacity: 0,
      y: reduce ? 0 : 10,
      transition: { duration: d(0.25), ease },
    },
    in: {
      opacity: 1,
      y: 0,
      transition: { duration: d(0.6), ease, delay: d(delay) },
    },
  });

  return (
    <div
      role="region"
      aria-label="Featured homepage highlights"
      aria-roledescription="carousel"
    >
      {/*
        Every slide sits in the same grid cell, so each block (headline, paragraph,
        secondary CTA) is as tall as its longest slide. Nothing jumps when the text changes.
      */}
      <div className="mx-auto grid max-w-[1100px] items-center">
        {slides.map((slide, i) => {
          const on = i === active;
          const Tag = i === 0 ? "h1" : "div";
          return (
            <motion.div
              key={i}
              className="[grid-area:1/1]"
              initial={false}
              animate={on ? "in" : "out"}
              variants={titleVariants}
              aria-hidden={!on}
              inert={!on}
              style={{ pointerEvents: on ? "auto" : "none" }}
            >
              <Tag
                {...(i === 0 ? {} : { role: "heading", "aria-level": 1 })}
                className="py-5 text-[42px] font-medium leading-[49px] tracking-tighter md:text-[64px] md:leading-[75px]"
              >
                {parseTitle(slide.title).map((line, li) => (
                  <span key={li} className="block">
                    {line.map((w, wi) => (
                      <motion.span
                        key={wi}
                        variants={wordVariants}
                        className={`inline-block will-change-transform ${
                          w.accent
                            ? "bg-gradient-to-r from-[#c4adff] to-[var(--p-400)] bg-clip-text text-transparent"
                            : ""
                        }`}
                      >
                        {w.text}
                        {wi < line.length - 1 ? " " : ""}
                      </motion.span>
                    ))}
                  </span>
                ))}
              </Tag>
            </motion.div>
          );
        })}
      </div>

      <div className="mx-auto mt-4 grid max-w-[1114px] items-center">
        {slides.map((slide, i) => (
          <motion.p
            key={i}
            className="body mt-0! mb-0! [grid-area:1/1] text-[18px]! font-normal! leading-[31px]! tracking-tighter!"
            initial={false}
            animate={on(i, active) ? "in" : "out"}
            variants={fadeVariants(0.5)}
            aria-hidden={i !== active}
          >
            {slide.text}
          </motion.p>
        ))}
      </div>

      <div className="row mt-9">
        {primaryModal ? (
          <SolutionsRequestButton>{primary}</SolutionsRequestButton>
        ) : (
          <Btn href={primaryHref}>{primary}</Btn>
        )}
        {/* Secondary CTAs share one cell so the pair never shifts; all use the widest button's width. */}
        <div className="grid">
          {slides.map((slide, i) => (
            <motion.div
              key={i}
              className="[grid-area:1/1] flex"
              initial={false}
              animate={on(i, active) ? "in" : "out"}
              variants={fadeVariants(0.65)}
              aria-hidden={i !== active}
              inert={i !== active}
              style={{ pointerEvents: i === active ? "auto" : "none" }}
            >
              <Btn v="o" href={slide.secondaryHref} className="w-full justify-center">
                {slide.secondary}
              </Btn>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

const on = (i: number, active: number) => i === active;
