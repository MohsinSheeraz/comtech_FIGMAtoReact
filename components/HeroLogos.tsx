import { partnerLogos } from "@/lib/partner-catalog";

const heroLogoSources: Record<string, string> = {
  Cisco: "/images/cisco-marquee-logo.png",
  Fortinet: "/images/partner-logos/fortinet-marquee.png",
  HPE: "/images/partner-logos/hpe-wordmark.svg",
};
const heroLogos = partnerLogos.map((logo) => ({
  ...logo,
  src: heroLogoSources[logo.name] ?? logo.src,
}));

/* Small, calm logo marquee for the hero. Pure CSS (no JS), seamless loop:
   the list is rendered twice and the track slides exactly -50%. */
export function HeroLogos({ className = "" }: { className?: string }) {
  const set = (hidden: boolean) => (
    <div className="flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4" aria-hidden={hidden || undefined}>
      {heroLogos.map((l) => (
        <div
          key={l.name}
          className={`hero-partner-logo flex h-[48px] w-[112px] shrink-0 items-center justify-center sm:h-[56px] sm:w-[136px] ${
            l.name === "Sangfor"
              ? "hero-partner-logo--white"
              : l.name === "HPE"
                ? "hero-partner-logo--gray"
                : ""
          }`}
        >
          {l.name === "Sangfor" || l.name === "Ubiquiti" ? (
            <span className="hero-partner-logo__lockup">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={l.src}
                alt=""
                className="hero-partner-logo__image max-h-[48px] max-w-[76%] object-contain"
                style={{ transform: "scale(0.68)" }}
              />
              <span>{l.name}</span>
            </span>
          ) : (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={l.src}
              alt={`${l.name} logo`}
              className="hero-partner-logo__image max-h-[48px] max-w-[76%] object-contain"
              style={{ transform: l.name === "Cisco" ? undefined : "scale(0.68)" }}
            />
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div
      role="group"
      aria-label="Our technology partners"
      className={`group/herologos relative z-10 mx-auto w-full max-w-[860px] overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_5%,#000_95%,transparent)] ${className}`}
    >
      <style>{`@keyframes hero-marquee{to{transform:translateX(-50%)}}
.hero-partner-logo__image{filter:brightness(0) invert(.68);transition:filter .3s ease}
.hero-partner-logo:hover .hero-partner-logo__image{filter:none}
.hero-partner-logo--gray .hero-partner-logo__image,
.hero-partner-logo--gray:hover .hero-partner-logo__image{filter:brightness(0) invert(.68)}
.hero-partner-logo--white .hero-partner-logo__image,
.hero-partner-logo--white:hover .hero-partner-logo__image{filter:brightness(0) invert(1)}
.hero-partner-logo__lockup{display:flex;align-items:center;gap:6px;color:#adadad;font-size:12px;font-weight:600;line-height:1;white-space:nowrap}
.hero-partner-logo--white .hero-partner-logo__lockup{color:#fff}`}</style>
      {/* 38s per loop = unhurried; hover pauses; reduced-motion users get a still row */}
      <div className="flex w-max items-center [animation:hero-marquee_38s_linear_infinite] group-hover/herologos:[animation-play-state:paused] motion-reduce:animate-none">
        {set(false)}
        {set(true)}
      </div>
    </div>
  );
}