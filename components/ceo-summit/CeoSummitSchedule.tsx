"use client";

import { useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { ceoSummitSchedule } from "@/lib/ceoSummitData";

const arrow =
  "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-[#00b9f5]/50 text-[#00b9f5] transition-colors hover:bg-[#00b9f5] hover:text-[#04101c] disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-[#00b9f5]";

export function CeoSummitSchedule() {
  const days = ceoSummitSchedule.days;
  const last = days.length - 1;
  const [active, setActive] = useState(0);
  const touchX = useRef<number | null>(null);

  const go = (i: number) => setActive(Math.min(last, Math.max(0, i)));

  return (
    <div
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(active - 1);
        if (e.key === "ArrowRight") go(active + 1);
      }}
    >
      <div role="tablist" aria-label="Summit days" className="flex flex-wrap justify-center gap-3">
        {days.map((x, i) => (
          <button
            key={x.tab}
            type="button"
            role="tab"
            id={`cps-day-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`cps-day-panel-${i}`}
            onClick={() => go(i)}
            className="cps-tab text-[16px]"
          >
            {x.tab}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-8 flex max-w-[1240px] items-center gap-3 sm:gap-5">
        <button
          type="button"
          aria-label="Previous day"
          className={`${arrow} max-sm:hidden`}
          disabled={active === 0}
          onClick={() => go(active - 1)}
        >
          <FiChevronLeft size={22} />
        </button>

        <div
          className="min-w-0 flex-1 overflow-hidden"
          onTouchStart={(e) => {
            touchX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1));
          }}
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${active * 100}%)` }}
          >
            {days.map((d, n) => (
              <div
                key={d.tab}
                role="tabpanel"
                id={`cps-day-panel-${n}`}
                aria-labelledby={`cps-day-tab-${n}`}
                aria-hidden={n !== active}
                className="w-full shrink-0 px-1 py-2"
              >
                <div className="cps-card p-6 sm:p-10">
                  <h3 className="text-[26px] font-semibold leading-[34px] tracking-tight">{d.tab}</h3>
                  <p className="mt-2 text-[16px] leading-[26px] text-white/70">{d.intro}</p>
                  <ol className="mt-8 divide-y divide-white/10">
                    {d.items.map((it, i) => (
                      <li key={i} className="grid gap-2 py-5 sm:grid-cols-[150px_1fr] sm:gap-8">
                        <span className="text-[18px] font-medium text-[#00b9f5]">{it.time}</span>
                        <div>
                          <p className="text-[20px] font-medium leading-[28px]">{it.title}</p>
                          {it.meta && (
                            <p className="mt-1 text-[15px] leading-[24px] text-white/60">{it.meta}</p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          aria-label="Next day"
          className={`${arrow} max-sm:hidden`}
          disabled={active === last}
          onClick={() => go(active + 1)}
        >
          <FiChevronRight size={22} />
        </button>
      </div>

      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          type="button"
          aria-label="Previous day"
          className={`${arrow} sm:hidden`}
          disabled={active === 0}
          onClick={() => go(active - 1)}
        >
          <FiChevronLeft size={22} />
        </button>
        <div className="flex gap-2" aria-hidden="true">
          {days.map((d, i) => (
            <button
              key={d.tab}
              type="button"
              tabIndex={-1}
              onClick={() => go(i)}
              className={`h-2 cursor-pointer rounded-full transition-all ${
                i === active ? "w-7 bg-[#00b9f5]" : "w-2 bg-white/25"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Next day"
          className={`${arrow} sm:hidden`}
          disabled={active === last}
          onClick={() => go(active + 1)}
        >
          <FiChevronRight size={22} />
        </button>
      </div>
    </div>
  );
}
