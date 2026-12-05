"use client";

import { useEffect, useRef, useState } from "react";
import { gitexExpect } from "@/lib/gitexData";

/* The three meeting steps. The step nearest the middle of the screen lights up
   (01 is lit in the Figma frame); the others stay dimmed. */
export function GitexSteps() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const items = refs.current.filter(Boolean) as HTMLLIElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.index));
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <ol className="relative">
      {gitexExpect.steps.map((step, i) => (
        <li
          key={step.n}
          ref={(el) => {
            refs.current[i] = el;
          }}
          data-index={i}
          className={`gx-step relative flex gap-[23px] sm:gap-[25px] ${i < gitexExpect.steps.length - 1 ? "pb-[96px]" : ""} ${i === active ? "is-active" : ""}`}
          onMouseEnter={() => setActive(i)}
        >
          {i < gitexExpect.steps.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-[31px] top-[64px] sm:left-[41px] sm:top-[84px] border-l border-dashed border-white/50"
            />
          )}
          <span className="gx-step-dot gx-display relative z-[1] grid size-[64px] flex-none place-items-center rounded-full text-[22px] font-bold sm:size-[84px] sm:text-[28px]">
            {step.n}
          </span>
          <div className="gx-step-copy pt-[6px] sm:pt-[1px]">
            <h3 className="text-[20px] font-semibold leading-[30px] sm:text-[22px]">{step.title}</h3>
            <p className="mt-[14px] max-w-[456px] text-[16px] leading-[26px] text-white/90">{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
