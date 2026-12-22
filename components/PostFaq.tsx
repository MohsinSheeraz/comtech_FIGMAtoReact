"use client";

import { useId, useState } from "react";

export type FaqRow = { q: string; a: string };

/* FAQ block rendered in the same position as it appears in the article editor.
   One question is open at a time; opening another closes the previous one. */
export function PostFaq({
  items,
  className = "my-5",
}: {
  items: FaqRow[];
  className?: string;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const baseId = useId();
  const completeItems = items.filter(({ q, a }) => q.trim() && a.trim());
  if (completeItems.length === 0) return null;
  return (
    <section aria-label="FAQ" className={className}>
      <p className="text-lg font-medium uppercase tracking-wide text-white/60">
        FAQ
      </p>
      <div className="mt-3 divide-y divide-white/10 border-y border-white/10">
        {completeItems.map(({ q, a }, i) => {
          const isOpen = open === i;
          const panelId = `${baseId}-faq-${i}`;
          return (
            <div key={i}>
              <div>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left text-[17px] font-medium leading-[26px] tracking-tighter transition-colors hover:text-white/80"
                >
                  {q}
                  <span
                    aria-hidden
                    className={`grid size-7 shrink-0 place-items-center rounded-full border border-white/20 transition-[transform,background-color] duration-300 ease-out ${isOpen ? "rotate-45 bg-white/10" : ""}`}
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                      <path d="M6 1v10M1 6h10" />
                    </svg>
                  </span>
                </button>
              </div>
              <div
                id={panelId}
                role="region"
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
              >
                <div className="overflow-hidden">
                  <p className="pb-4 pr-11 text-md leading-[26px] tracking-tighter text-white/85">
                    {a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
