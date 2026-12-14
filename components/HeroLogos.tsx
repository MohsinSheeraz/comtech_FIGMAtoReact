import { partnerLogos } from "@/lib/partner-catalog";
import { partnerStrip } from "@/lib/partner-strip";

/* Marks that are only an icon, so the name is printed beside them. */
const ICON_ONLY = new Set(["sangfor", "ubiquiti"]);

/* Hero logo marquee. Pure CSS, seamless loop (list rendered twice, track slides -50%).
   Every logo is a pre-normalised file in official colours (dark text lightened) (see lib/partner-strip.ts), so they all sit on the
   dark hero with equal visual weight and equal spacing: no chips, no filters. */
export function HeroLogos({ className = "" }: { className?: string }) {
  const set = (hidden: boolean) => (
    <div className="flex shrink-0 items-center pr-10 sm:pr-14" aria-hidden={hidden || undefined}>
      {partnerLogos.map((l) => {
        const d = partnerStrip[l.slug];
        return (
          <div key={l.slug} className="flex shrink-0 items-center gap-2 pl-10 hover:-translate-y-1 transition-transform duration-300 sm:pl-14">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={l.src}
              alt={`${l.name} logo`}
              width={d.w}
              height={d.h}
              className="h-auto max-w-none"
              style={{ width: d.w, height: d.h }}
            />
            {ICON_ONLY.has(l.slug) && (
              <span className="text-[14px] font-semibold leading-none text-white sm:text-[16px]">{l.name}</span>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <div
      role="group"
      aria-label="Our technology partners"
      className={`group/herologos relative z-10 mx-auto w-full min-w-0 max-w-[980px] overflow-hidden py-4 [mask-image:linear-gradient(90deg,transparent,#000_5%,#000_95%,transparent)] ${className}`}
    >
      <style>{`@keyframes hero-marquee{to{transform:translateX(-50%)}}`}</style>
      <div className="flex w-max items-center [animation:hero-marquee_46s_linear_infinite] group-hover/herologos:[animation-play-state:paused] motion-reduce:animate-none">
        {set(false)}
        {set(true)}
      </div>
    </div>
  );
}
