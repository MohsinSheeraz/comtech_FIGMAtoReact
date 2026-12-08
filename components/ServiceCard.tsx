import Image from "next/image";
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

export const StatementCard = ({ className = "" }: { className?: string }) => (
  <article className={`h-137 p-10! gap-12! card svc fill relative! overflow-hidden! isolate! flex flex-col justify-items-center ${className}`}>
    <LiquidBg />
    <h2 className="h2 relative z-10">
      We work across five connected disciplines because modern IT
      infrastructure isn&apos;t five separate problems; it&apos;s one system.
    </h2>
    <div className="relative z-10">
      <Btn href="/contact-us">Connect with Us</Btn>
    </div>
  </article>
);
