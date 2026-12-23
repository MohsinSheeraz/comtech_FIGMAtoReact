"use client";

import { Fragment, useEffect, useRef, useState } from "react";

/** Time each slide stays on screen (ms). */
const INTERVAL = 4000;
const EASE = "cubic-bezier(.22,1,.36,1)";

/**
 * Hero-style rotating text: the old slide fades out quickly, then the new one's words rise in one
 * by one out of a soft blur. Plain CSS transitions (state lives in classes), so it behaves the same
 * on first load, after hydration and on every later cycle. The box eases to the active slide's
 * height, and slides are top-anchored so the first line always sits right under the heading.
 */
export function QuoteSlides({ slides }: { slides: { text: string; lead?: boolean }[] }) {
  const [active, setActive] = useState(0);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduce || slides.length < 2) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      setActive((i) => (i + 1) % slides.length);
    }, INTERVAL);
    return () => window.clearInterval(timer);
  }, [reduce, slides.length]);

  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const [height, setHeight] = useState<number | null>(null);
  useEffect(() => {
    const el = refs.current[active];
    if (!el) return;
    const measure = () => setHeight(el.offsetHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [active]);

  return (
    <div
      className="overflow-hidden transition-[height] duration-500 motion-reduce:transition-none"
      style={{ height: height ?? undefined, transitionTimingFunction: EASE }}
    >
      <div className="grid items-start pb-1" data-sr-skip="">
        {slides.map((s, i) => {
          const on = i === active;
          const words = s.text.split(/\s+/).filter(Boolean);
          const Tag = s.lead ? "q" : "p";
          // long paragraphs get a tighter stagger so the whole slide is in within about a second
          const step = s.lead ? 40 : 14;
          return (
            <div
              key={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className="[grid-area:1/1]"
              aria-hidden={!on}
              style={{ pointerEvents: on ? "auto" : "none" }}
            >
              <Tag className="block text-[24px] italic leading-[31px] tracking-tighter text-white [quotes:none] md:text-[36px] md:leading-[39px]">
                {words.map((w, wi) => (
                  <Fragment key={wi}>
                    <span
                      className="inline-block will-change-transform"
                      style={
                        reduce
                          ? { opacity: on ? 1 : 0, transition: "opacity 200ms" }
                          : {
                              opacity: on ? 1 : 0,
                              transform: on ? "none" : "translateY(12px)",
                              filter: on ? "none" : "blur(8px)",
                              transition: on
                                ? `opacity 600ms ${EASE} ${300 + wi * step}ms, transform 600ms ${EASE} ${300 + wi * step}ms, filter 600ms ${EASE} ${300 + wi * step}ms`
                                : `opacity 280ms ${EASE}, transform 280ms ${EASE}, filter 280ms ${EASE}`,
                            }
                      }
                    >
                      {w}
                    </span>
                    {wi < words.length - 1 ? " " : null}
                  </Fragment>
                ))}
              </Tag>
            </div>
          );
        })}
      </div>
    </div>
  );
}
