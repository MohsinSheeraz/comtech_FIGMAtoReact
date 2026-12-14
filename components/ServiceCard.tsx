import Image from "next/image";
import type { ReactNode } from "react";
import { Btn } from "./Button";
import { LiquidBg } from "@/components/LiquidBg";

type Props = {
  t: string;
  p: string;
  img: string;
  href: string;
  className?: string;
  number?: string;
  bullets?: string[];
};

export const ServiceCard = ({
  t,
  p,
  img,
  href,
  className,
  number,
  bullets,
}: Props) => (
  <article className={`card svc svc-hover ${className ?? ""}`}>
    <span className="svc-hover-bg" aria-hidden="true" />
    <span className="num">{number}</span>
    <h3 className="h3">{t}</h3>
    <p className="text-[18px]! leading-[31px]! font-normal!">{p}</p>
    {bullets && (
      <ul className="mt-4 list-disc space-y-1 pl-5 text-[16px] leading-[27px]">
        {bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    )}
    <div className="row mt-3!">
      <Btn className="btn" v="o" href={href}>
        Explore Service
      </Btn>
    </div>
    <div className="relative mt-3! aspect-[384/208] w-full overflow-hidden rounded-[30px]">
      <Image
        src={`/images/${img}.png`}
        alt={t}
        fill
        sizes="(max-width: 640px) 90vw, (max-width: 1100px) 45vw, 30vw"
        className="object-cover"
      />
    </div>
  </article>
);

type StatementCardProps = {
  className?: string;
  heading?: ReactNode;
  subheading?: ReactNode;
  description?: ReactNode;
  ctaHref?: string;
  ctaLabel?: ReactNode;
};

const DEFAULT_STATEMENT =
  "We bring five connected disciplines together because modern IT infrastructure works as one system, not four separate problems. Our network, security, data center and IT operations are designed to work together.";

export const StatementCard = ({
  className = "",
  heading = DEFAULT_STATEMENT,
  subheading,
  description,
  ctaHref = "/contact-us",
  ctaLabel = "Connect with Us",
}: StatementCardProps) => (
  /* Phones: height follows the content with even 24px padding. The fixed h-96 + 40px padding
     is for the desktop grid; on a phone the text is taller than 384px, so it ate the
     top/bottom padding and left the button touching the card edge. */
  <article
    className={`h-96 p-10! gap-5! card svc fill relative! overflow-hidden! isolate! flex flex-col justify-items-center max-md:h-auto max-md:gap-4! max-md:p-6! ${className}`}
  >
    <LiquidBg />
    <h2 className="relative z-10 text-2xl max-md:text-[22px] max-md:leading-[30px]">
      {heading}
    </h2>
    {subheading && (
      <p className="relative z-10 flex-none! -mt-2 text-[18px]! leading-[28px]! font-medium! text-white/90">
        {subheading}
      </p>
    )}
    {description && (
      <p className="relative z-10 flex-none! max-w-[520px] text-[16px]! leading-[26px]! text-white/75">
        {description}
      </p>
    )}
    <div className="relative z-10 mt-auto max-md:pt-2">
      <Btn
        className="bg-white! text-gray-700! hover:bg-[var(--g)]! hover:text-white!"
        href={ctaHref}
      >
        {ctaLabel}
      </Btn>
    </div>
  </article>
);
