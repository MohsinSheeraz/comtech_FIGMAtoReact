import { partnerTabs } from "@/lib/partner-catalog";

type Logo = { name: string; src: string };
const supplementalLogoSources: Record<string, string> = {
  "HP Poly": "/images/PolycomLogoTransparent.png",
};
const logos: Logo[] = partnerTabs.flatMap(({ partners }) =>
  partners.map(({ name, logo }) => {
    const src = logo ?? supplementalLogoSources[name];
    if (!src) throw new Error(`Missing official partner logo for ${name}`);
    return { name, src };
  }),
);
const Card = ({ l }: { l: Logo }) => (
  <div className="partner-card group/card relative flex h-[108px] w-[170px] shrink-0 flex-col items-center justify-center rounded-[28px] border border-[#5b3bd1]/80 bg-gradient-to-b from-[#05010d] to-[#0b0722] sm:h-[132px] sm:w-[240px] sm:rounded-[40px] gborder-new">
    <span aria-hidden className="partner-halo" />
    <span aria-hidden className="partner-wave" />
    <span aria-hidden className="partner-wave partner-wave-2" />
    <span aria-hidden className="partner-wave partner-wave-3" />
    <span className="relative z-10 flex h-[58px] w-[145px] items-center justify-center sm:h-[74px] sm:w-[190px]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={l.src}
        alt={`${l.name} logo`}
        className="max-h-full max-w-full object-contain"
      />
    </span>
    <span className="relative z-10 mt-1 text-[10px] leading-none text-white/60 sm:text-[11px]">
      Technology Partner
    </span>
  </div>
);

export function PartnerSlider() {
  const list = (aria: boolean) => (
    <div
      className="flex shrink-0 gap-[26px] pr-[26px]"
      aria-hidden={aria || undefined}
    >
      {logos.map((l) => (
        <Card key={l.name} l={l} />
      ))}
    </div>
  );
  return (
    <div className="group/slider mt-8 overflow-hidden py-8 sm:mt-14 sm:py-14 [mask-image:linear-gradient(90deg,transparent,#000_5%,#000_95%,transparent)]">
      <style>{`@keyframes partner-marquee{to{transform:translateX(-50%)}}
@keyframes edge-wave{
  0%{opacity:1;box-shadow:0 0 0 0 rgba(124,88,230,.36),0 0 0 1px rgba(210,190,255,.9),0 0 28px 7px rgba(121,80,226,.68)}
  100%{opacity:0;box-shadow:0 0 0 48px rgba(124,88,230,0),0 0 0 49px rgba(190,165,255,0),0 0 52px 18px rgba(121,80,226,0)}
}

.partner-card:hover{z-index:20}
.partner-halo,.partner-wave{position:absolute;inset:-1px;border-radius:inherit;pointer-events:none;opacity:0}

/* steady glow: outer violet halo + inner edge light + thin bright rim */
.partner-halo{
  transition:opacity .35s ease;
  box-shadow:
    0 0 64px 16px rgba(121,80,226,.56),
    0 0 128px 30px rgba(87,36,216,.32),
    0 0 190px 48px rgba(87,36,216,.14),
    inset 0 0 42px 12px rgba(150,110,255,.44),
    inset 0 0 0 1px rgba(210,190,255,.74);
}
.partner-card:hover .partner-halo{opacity:1}

/* glassy rings radiating from the border, staggered so one is always on its way out */
.partner-card:hover .partner-wave{animation:edge-wave 2.4s ease-out infinite}
.partner-card:hover .partner-wave-2{animation-delay:.8s}
.partner-card:hover .partner-wave-3{animation-delay:1.6s}

@media (prefers-reduced-motion:reduce){
  .partner-card:hover .partner-wave{animation:none;opacity:0}
}`}</style>
      <div className="flex w-max will-change-transform [animation:partner-marquee_40s_linear_infinite] group-hover/slider:[animation-play-state:paused] motion-reduce:animate-none">
        {list(false)}
        {list(true)}
      </div>
    </div>
  );
}
