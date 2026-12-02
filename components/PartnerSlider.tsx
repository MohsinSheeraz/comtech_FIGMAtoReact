import type { ReactNode } from "react";
import { partnerLogos } from "@/lib/partner-catalog";

type Logo = { name: string; src?: string; mark?: ReactNode };

// Homepage-only legacy vendors; the shared partner catalog stays unchanged.
const legacyHomepageLogos: Logo[] = [
  {
    name: "Grandstream",
    mark: (
      <span className="text-[13px] font-medium tracking-[.3em] text-white">
        GRANDSTREAM
      </span>
    ),
  },
  {
    name: "Symantec",
    mark: (
      <span className="flex items-center gap-1 text-[26px] font-medium text-white">
        <i className="size-9 rounded-full border-[5px] border-[#fdc015]" />
        Symantec.
      </span>
    ),
  },
  {
    name: "HP",
    mark: (
      <span className="grid size-[56px] place-items-center rounded-full bg-[#0096d6] text-[30px] leading-none font-bold italic text-white">
        hp
      </span>
    ),
  },
  {
    name: "Lenovo",
    mark: (
      <span className="text-[46px] leading-none font-bold tracking-[-.04em] text-white">
        Lenovo
      </span>
    ),
  },
  {
    name: "Semtech",
    mark: (
      <span className="text-[22px] font-medium tracking-[.2em] text-white">
        SEMTECH
      </span>
    ),
  },
  {
    name: "Emerson",
    mark: (
      <span className="text-[22px] font-bold tracking-[.02em] text-white">
        EMERSON
      </span>
    ),
  },
];

const whiteWordmark = (
  name: string,
  iconSrc: string,
  wordmark: string,
  iconSize: string,
): Logo => ({
  name,
  mark: (
    <span className="flex items-center gap-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={iconSrc}
        alt=""
        className={`${iconSize} shrink-0 object-contain`}
      />
      <span className="text-[18px] font-semibold tracking-tight text-white sm:text-[20px]">
        {wordmark}
      </span>
    </span>
  ),
});

const homepageLogoOverrides: Record<string, Logo> = {
  Fortinet: {
    name: "Fortinet",
    src: "/images/partner-logos/fortinet-marquee.png",
  },
  Huawei: whiteWordmark(
    "Huawei",
    "/images/huaweiLogo.png",
    "HUAWEI",
    "h-[48px] w-[48px] sm:h-[58px] sm:w-[58px]",
  ),
  Ubiquiti: whiteWordmark(
    "Ubiquiti",
    "/images/uniquitiLogo.png",
    "Ubiquiti",
    "h-[48px] w-[48px] sm:h-[58px] sm:w-[58px]",
  ),
  Sangfor: whiteWordmark(
    "Sangfor",
    "/images/partner-logos/sangfor-transparent.png",
    "Sangfor",
    "h-[38px] w-[38px] sm:h-[44px] sm:w-[44px]",
  ),
  "TP-Link": whiteWordmark(
    "TP-Link",
    "/images/tplinkLogo.png",
    "tp-link",
    "h-[38px] w-[38px] sm:h-[44px] sm:w-[44px]",
  ),
};

const logos: Logo[] = [
  ...partnerLogos.slice(0, 1),
  ...legacyHomepageLogos,
  ...partnerLogos.slice(1),
].map((logo) => homepageLogoOverrides[logo.name] ?? logo);

/* Hover effect: violet halo on the card + glassy rings (translucent band with a bright rim) that keep
   expanding outward from the card's border while the pointer is on it. Nothing inside the card.
   All layers are separate spans, so the gradient border (gborder-new) is untouched. */
const Card = ({ l }: { l: Logo }) => (
  <div className="partner-card group/card relative flex h-[84px] w-[170px] sm:h-[113px] sm:w-[240px] shrink-0 items-center justify-center rounded-[28px] sm:rounded-[40px] border border-[#5b3bd1]/80 bg-gradient-to-b from-[#05010d] to-[#0b0722] cursor-pointer gborder-new">
    <span aria-hidden className="partner-halo" />
    <span aria-hidden className="partner-wave" />
    <span aria-hidden className="partner-wave partner-wave-2" />
    <span aria-hidden className="partner-wave partner-wave-3" />
    <span className="relative z-10 flex items-center justify-center">
      {l.src ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={l.src}
          alt={`${l.name} logo`}
          className={
            l.name === "Fortinet"
              ? "h-[38px] w-[150px] object-contain sm:h-[42px] sm:w-[210px]"
              : "h-[54px] w-[130px] object-contain sm:h-[72px] sm:w-[180px]"
          }
        />
      ) : (
        l.mark
      )}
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