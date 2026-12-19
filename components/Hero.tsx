import { Btn } from "@/components/Button";
import { HeroLogos } from "@/components/HeroLogos";
import { DeferredGlobe } from "@/components/three/DeferredGlobe";
import { HeroCarousel, type HeroSlide } from "@/components/HeroCarousel";
import type { ReactNode } from "react";

const LAYOUT_CLASS = /^(?:[^:\s]+:)*!?(?:p|pt|pb|py|mt|h|min-h)-/;
const safeClass = (c = "") =>
  c
    .split(/\s+/)
    .filter((t) => t && !LAYOUT_CLASS.test(t))
    .join(" ");

export const Hero = ({
  pill,
  eyebrow,
  small,
  title,
  text,
  primary,
  primaryHref = "/contact-us",
  primaryModal = false,
  secondary,
  secondaryHref = "/services",
  secondaryDownload,
  slides,
  globe,
  logos = true,
  className,
}: {
  pill?: string;
  eyebrow?: ReactNode;
  small?: string;
  title: ReactNode;
  text?: ReactNode;
  primary?: string;
  primaryHref?: string;
  primaryModal?: boolean;
  secondary?: string;
  secondaryHref?: string;
  secondaryDownload?: string;
  slides?: HeroSlide[];
  globe?: boolean;
  logos?: boolean;
  className?: string;
}) => (
  <section
    className={`mx-auto w-full wrap hero ${globe ? "g max-sm:min-h-0!" : ""} ${safeClass(className)}`}
  >
    <span
      className={`pill ${(eyebrow ?? pill) ? "" : "invisible"}`}
      aria-hidden={(eyebrow ?? pill) ? undefined : true}
    >
      {(eyebrow ?? pill) ?? "\u00A0"}
    </span>
    {small ? (
      <p className="sm text-[24px] font-light!">{small}</p>
    ) : (eyebrow ?? pill) ? (
      <span aria-hidden="true" className="block h-0" />
    ) : (
      <p
        className="sm text-[24px] font-light! invisible"
        aria-hidden="true"
      >
        {"\u00A0"}
      </p>
    )}

    {slides ? (
      <HeroCarousel
        slides={slides}
        primary={primary}
        primaryHref={primaryHref}
        primaryModal={primaryModal}
      />
    ) : (
      <>
        <h1 className="text-[42px] leading-[49px] md:text-[64px] pb-5 pt-4 md:py-auto font-medium tracking-tighter md:leading-[75px]">
          {title}
        </h1>
        {text && (
          <p className="body mt-5! text-[18px]! font-normal! tracking-tighter! leading-[31px]">
            {text}
          </p>
        )}
        <div className="row" style={{ marginTop: globe ? 24 : 0 }}>
          <Btn href={primaryHref}>{primary}</Btn>
          {secondary && (
            secondaryDownload ? (
              <a
                className="btn o hidden! lg:flex!"
                href={secondaryHref}
                download={secondaryDownload}
                title="Action"
              >
                {secondary}
              </a>
            ) : (
              <Btn className="hidden! lg:flex!" v="o" href={secondaryHref}>
                {secondary}
              </Btn>
            )
          )}
        </div>
      </>
    )}
    {globe && (
      <DeferredGlobe
        className="globe max-sm:hidden [mask-image:linear-gradient(to_bottom,#000_45%,transparent)]"
        fallbackSrc="/images/globe-hero-poster.webp"
        animatedSrc="/images/globe-hero.webp"
        animateRevealMs={2100}
        priority
        sizes="(max-width: 768px) 170vw, 906px"
        style={{ aspectRatio: "1672 / 941" }}
        intro
      />
    )}

    {logos && (
      <HeroLogos className={globe ? "mt-12 mb-10 sm:mt-96 sm:mb-1" : "mt-14"} />
    )}
  </section>
);
