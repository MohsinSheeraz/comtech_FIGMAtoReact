import { partnerLogos } from "@/lib/partner-catalog";
import { partnerStrip } from "@/lib/partner-strip";
import { LogoMarquee } from "@/components/LogoMarquee";

/* Marks that are only an icon, so the name is printed beside them. */
const ICON_ONLY = new Set(["sangfor", "ubiquiti"]);

/* Hero logo marquee: a swipeable strip that also drifts (see LogoMarquee), seamless loop (list rendered twice).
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
    <LogoMarquee
      label="Our technology partners"
      loopSeconds={46}
      className={`relative z-10 mx-auto w-full min-w-0 max-w-[980px] ${className}`}
      scrollerClassName="py-4"
    >
      {set(false)}
      {set(true)}
    </LogoMarquee>
  );
}
