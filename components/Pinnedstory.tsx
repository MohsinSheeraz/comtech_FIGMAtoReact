"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import "@/app/pinned-story.css";

const AUTOPLAY_INTERVAL = 6500;
const ease = [0.22, 1, 0.36, 1] as const;

const slideVariants = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 38 }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction * -38 }),
};

type Props = {
  glow?: ReactNode;
  head: ReactNode;
  cards: ReactNode[];
  media: ReactNode;
};

function Arrow({ direction }: { direction: "previous" | "next" }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={direction === "previous" ? "rotate-180" : ""}
    >
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}

export function PinnedStory({ glow, head, cards, media }: Props) {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const hovered = useRef(false);
  const focused = useRef(false);
  const reduceMotion = useReducedMotion();
  const count = cards.length;

  useEffect(() => {
    if (paused || reduceMotion || count < 2) return;

    const timer = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      setDirection(1);
      setActive((current) => (current + 1) % count);
    }, AUTOPLAY_INTERVAL);

    return () => window.clearInterval(timer);
  }, [count, paused, reduceMotion]);

  if (count === 0) return null;

  const move = (step: number) => {
    setDirection(step);
    setActive((current) => (current + step + count) % count);
  };

  const select = (index: number) => {
    if (index === active) return;
    setDirection(index > active ? 1 : -1);
    setActive(index);
  };

  return (
    <section
      className="relative isolate wrap sec"
      onMouseEnter={() => {
        hovered.current = true;
        setPaused(true);
      }}
      onMouseLeave={() => {
        hovered.current = false;
        if (!focused.current) setPaused(false);
      }}
      onFocusCapture={() => {
        focused.current = true;
        setPaused(true);
      }}
      onBlurCapture={(event) => {
        if (
          event.relatedTarget instanceof Node &&
          event.currentTarget.contains(event.relatedTarget)
        ) {
          return;
        }
        focused.current = false;
        if (!hovered.current) setPaused(false);
      }}
    >
      {glow}
      <div className="why">
        <div className="min-w-0">
          {head}
          <div
            className="why-slider"
            role="region"
            aria-roledescription="carousel"
            aria-label="Why businesses choose Comtech Associates"
          >
            <div className="stack">
              {/* invisible copies of every card size the stack to the tallest one, so the
                  visible card sits at the top with no empty band and nothing below jumps */}
              {cards.map((card, index) => (
                <div key={`size-${index}`} className="pin-card pin-sizer" aria-hidden="true" inert>
                  {card}
                </div>
              ))}
              <AnimatePresence initial={false} mode="wait" custom={direction}>
                <motion.div
                  key={active}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    duration: reduceMotion ? 0 : 0.42,
                    ease,
                  }}
                  className="pin-card"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${active + 1} of ${count}`}
                >
                  {cards[active]}
                </motion.div>
              </AnimatePresence>
            </div>
            {/* controls under the card: dots + counter on the left, arrows side by side on the right */}
            <div className="why-controls">
              <div className="why-pagination">
                <div className="why-dots" aria-label="Choose a reason">
                  {cards.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => select(index)}
                      aria-label={`Go to reason ${index + 1}`}
                      aria-current={index === active ? "true" : undefined}
                    >
                      <span />
                    </button>
                  ))}
                </div>
                <div className="why-count">
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(count).padStart(2, "0")}
                </div>
              </div>
              <div className="why-arrows">
                <button
                  type="button"
                  onClick={() => move(-1)}
                  aria-label="Previous reason"
                  className="why-slider-arrow"
                >
                  <Arrow direction="previous" />
                </button>
                <button
                  type="button"
                  onClick={() => move(1)}
                  aria-label="Next reason"
                  className="why-slider-arrow"
                >
                  <Arrow direction="next" />
                </button>
              </div>
            </div>
          </div>
        </div>
        {media}
      </div>
    </section>
  );
}
