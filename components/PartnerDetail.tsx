import Image from "next/image";
import type { ReactNode } from "react";
import { PageGlows } from "@/components/Glow";
import { PartnerHero } from "@/components/PartnerHero";
import { PartnerLockup } from "@/components/PartnerLockup";
import { Btn } from "@/components/Button";
import { CtaPanel } from "@/components/CtaPanel";
import { PinnedFaq } from "@/components/PinnedFaq";
import { NumberedCards } from "@/components/NumberedCards";
import { PartnerStage } from "@/components/PartnerStage";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import {
  BORDER_GRADIENT,
  CardText,
  Container,
  GlowCard,
  SectionHeading,
  SectionIntro,
} from "@/components/PartnersUI";

type Card = { title: string; text: string };






export type PartnerDetailData = {
  hero: { title: ReactNode; text: ReactNode; cta: string };
  intro: { title: ReactNode; paragraphs: string[]; tagline: string };
  audience: {
    title: ReactNode;
    sub?: string;
    items: Card[];
    image?: { src: string; alt: string };
  };
  comparisonTable?: {
    subtitle: string;
    leftHeader: string;
    rightHeader: string;
    rows: [string, string][];
  };
  layers: { title: ReactNode; sub: string; items: Card[] }; // EVEN number of cards
  
  why: { title: ReactNode; items: Card[] }; // 4 cards (numbered 01-04)
  beforeFaq?: {
    title: ReactNode;
    sub?: string;
    centered?: boolean;
    items: (Card & { cta?: { label: string; href: string } })[];
  }[];
  hideStatus?: boolean;
  status: {
    title: string;
    sub: string;
    stats: { big: string; small: string }[];
  };
  faq: { title: ReactNode; items: [string, string][] };
  cta: { title: string; text: string; label: string };
    credentials?: {
    eyebrow?: string;
    /** "beforeFaq" renders the block right above the FAQ instead of after the solution cards */
    placement?: "afterLayers" | "beforeFaq";
    title: string;
    text: string;
    stats: { big: string; small: string }[];
    badge?: { src: string; alt: string };
    /** header of the credential card shown when a badge/certificate image is given */
    seal?: { logo: string; logoAlt: string; program: string; status: string; pill: string };
    letter: { href: string; viewLabel: string; downloadLabel: string };
    specializationsTitle?: string;
    specializations: { big: string; small: string }[];
  };
};

const FAQ_TEXT =
  "Have questions? Our FAQ section has you covered with quick answers to the most common inquiries.";


// static class names so Tailwind keeps them; picks columns from the number of cards
const COLS: Record<number, string> = {
  1: "grid-cols-1 mx-auto max-w-[420px]",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 md:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
};
const colsFor = (n: number) => COLS[Math.min(Math.max(n, 1), 4)];

function CredCard({ big, small }: { big: string; small: string }) {
  return (
    <div
      className="flex min-h-[150px] rounded-[24px] p-px"
      style={{ background: BORDER_GRADIENT }}
    >
      <div
        className="flex w-full flex-1 flex-col items-center justify-center rounded-[23px] px-5 py-6 text-center"
        style={{ background: "linear-gradient(180deg,#0a0a0a 0%,#050505 100%)" }}
      >
        <p className="text-[24px] font-normal leading-[30px] text-white lg:text-[28px] lg:leading-[34px]">
          {big}
        </p>
        <p className="mt-2 text-[15px] leading-[22px] text-white/80 lg:text-[16px]">
          {small}
        </p>
      </div>
    </div>
  );
}
  

function Credentials({ c }: { c: NonNullable<PartnerDetailData["credentials"]> }) {
  return (
    <section className="pb-10 pt-16 lg:pb-0 lg:pt-[160px]">
      <Container>
        {c.eyebrow && (
          <SectionEyebrow center className="mb-4">
            {c.eyebrow}
          </SectionEyebrow>
        )}
        <SectionHeading>{c.title}</SectionHeading>
        <SectionIntro intro={c.text} className="mt-4 max-w-4xl! lg:mt-[20px]" />

        {/* certificate image + facts in one framed panel */}
        {c.badge && (
          <div className="mx-auto mt-10 max-w-[1100px] rounded-[32px] border border-[#212121] bg-[#080808] p-3 lg:mt-[48px]">
            <div className="rounded-[24px] p-px" style={{ background: BORDER_GRADIENT }}>
              <div
                className="relative grid overflow-hidden rounded-[23px] lg:grid-cols-[1fr_340px]"
                style={{ background: "linear-gradient(180deg,#0a0a0a 0%,#050505 100%)" }}
              >
                {/* left: credential details */}
                <div className="flex flex-col p-6 md:p-8 lg:p-10">
                  {c.seal && (
                    <div className="flex flex-col items-start gap-4 sm:flex-row lg:gap-5">
                      <span className="flex h-14 min-w-14 shrink-0 items-center justify-center rounded-[14px] bg-white px-3 lg:h-16 lg:min-w-16">
                        <Image
                          src={c.seal.logo}
                          alt={c.seal.logoAlt}
                          width={160}
                          height={40}
                          className="h-8 w-auto object-contain lg:h-9"
                          style={{ maxWidth: 132 }}
                        />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[13px] uppercase tracking-[0.14em] text-white/55">{c.seal.program}</p>
                        <p className="mt-1 text-[24px] leading-[30px] text-white lg:text-[28px] lg:leading-[34px]">
                          {c.seal.status}
                        </p>
                        <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 text-[13px] text-emerald-300">
                          <span className="size-1.5 rounded-full bg-emerald-400" />
                          {c.seal.pill}
                        </span>
                      </div>
                    </div>
                  )}

                  <dl className="mt-8 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-[1fr_auto_1.35fr] sm:gap-0 sm:divide-x sm:divide-white/10">
                    {c.stats.map((s) => (
                      <div key={s.big + s.small} className="sm:px-6 sm:first:pl-0 sm:last:pr-0">
                        <dt className="text-[13px] uppercase tracking-[0.14em] text-white/55">{s.small}</dt>
                        <dd className="mt-2 text-[17px] leading-[26px] text-white lg:whitespace-nowrap lg:text-[18px]">{s.big}</dd>
                      </div>
                    ))}
                  </dl>

                  {!!c.specializations?.length && (
                    <div className="mt-8 border-t border-white/10 pt-8">
                      <p className="text-[13px] uppercase tracking-[0.14em] text-white/55">
                        {c.specializationsTitle ?? "Specializations"}
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {c.specializations.map((s) => (
                          <li
                            key={s.big}
                            className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[14px] text-white"
                          >
                            {s.big}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-10">
                    <a href={c.letter.href} target="_blank" rel="noopener noreferrer" className="btn p">
                      {c.letter.viewLabel}
                    </a>
                    <a href={c.letter.href} download className="btn o">
                      {c.letter.downloadLabel}
                    </a>
                  </div>
                </div>

                {/* right: certificate preview */}
                <a
                  href={c.letter.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={c.letter.viewLabel}
                  className="group relative flex cursor-pointer items-center justify-center border-t border-white/10 px-8 pb-14 pt-10 lg:border-l lg:border-t-0"
                  style={{
                    background:
                      "radial-gradient(70% 60% at 50% 50%, rgba(var(--p-500-rgb), .22) 0%, transparent 70%)",
                  }}
                >
                  <Image
                    src={c.badge.src}
                    alt={c.badge.alt}
                    width={600}
                    height={450}
                    className="h-auto max-h-[320px] w-auto max-w-[270px] -rotate-3 rounded-[8px] shadow-[0_24px_50px_-16px_rgba(0,0,0,.9)] ring-1 ring-white/10 transition-transform duration-200 ease-out group-hover:rotate-0 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-4 text-[13px] text-white/55 transition-colors duration-200 group-hover:text-white">
                    Click to view full certificate
                  </span>
                </a>
              </div>
            </div>
          </div>
        )}

        {!c.badge && c.stats.length > 0 && (
          <div className="mt-10 rounded-[32px] border border-[#212121] bg-[#080808] p-3 lg:mt-[48px]">
            <div className={`grid gap-4 ${colsFor(c.stats.length)}`}>
              {c.stats.map((s) => (
                <CredCard key={s.big + s.small} {...s} />
              ))}
            </div>
          </div>
        )}

        {!c.badge && c.letter && (
          <div className="mt-10 flex flex-col items-center gap-6">
            <div className="flex flex-wrap justify-center gap-3">
              <a href={c.letter.href} target="_blank" rel="noopener noreferrer" className="btn p">
                {c.letter.viewLabel}
              </a>
              <a href={c.letter.href} download className="btn o">
                {c.letter.downloadLabel}
              </a>
            </div>
          </div>
        )}

        {/* only rendered when there are specializations (the badge card shows them inline) */}
        {!c.badge && !!c.specializations?.length && (
          <div className="mt-12 rounded-[32px] border border-[#212121] bg-[#080808] p-3">
            <div className={`grid gap-4 ${colsFor(c.specializations.length)}`}>
              {c.specializations.map((s) => (
                <CredCard key={s.big + s.small} {...s} />
              ))}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}

export function PartnerDetail({ d }: { d: PartnerDetailData }) {
  const credBeforeFaq = d.credentials?.placement === "beforeFaq";
  return (
    <main>
      <PageGlows variant="inner" />
      <PartnerHero title={d.hero.title} text={d.hero.text} cta={d.hero.cta} />

      {/* intro */}
      <section className="pb-10 pt-10 lg:pb-0 lg:pt-[20px]">
        <Container>
          <SectionHeading>{d.intro.title}</SectionHeading>
          <div className="mx-auto mt-5 max-w-4xl! space-y-2 text-center text-lg leading-7 text-white lg:mt-[20px] lg:text-[18px] lg:leading-[32px]">
            {d.intro.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {d.intro.tagline && (
            <p className="mt-6 text-center text-[18px] font-bold leading-[32px] text-white lg:mt-[34px] lg:text-[20px]">
              {d.intro.tagline}
            </p>
          )}
        </Container>
      </section>

      <div className="relative isolate">
        {/* blue glows, like the other partner pages */}
        <div
          aria-hidden
          className="pointer-events-none absolute -z-10 hidden lg:block"
          style={{
            left: -700,
            top: "62%",
            width: 1500,
            height: 1300,
            background:
              "radial-gradient(closest-side, rgba(40,95,230,0.5), rgba(40,95,230,0) 100%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -z-10 hidden lg:block"
          style={{
            right: -600,
            top: "82%",
            width: 1400,
            height: 1400,
            background:
              "radial-gradient(closest-side, rgba(40,95,230,0.4), rgba(40,95,230,0) 100%)",
          }}
        />

        {/* audience */}
        {d.comparisonTable ? (
          <section className="pb-10 pt-10 lg:pb-[40px] lg:pt-[143px]">
            <Container>
              <p className="mb-6 italic text-[15px] leading-6 text-white/70 md:text-[17px]">
                {d.comparisonTable.subtitle}
              </p>
              <div className="overflow-x-auto rounded-[24px] border border-[#2a2a2a] bg-[#080808] p-3">
                <table className="w-full min-w-[720px] table-fixed border-collapse overflow-hidden rounded-[16px] text-left">
                  <thead>
                    <tr>
                      <th className="h-[52px] w-[38%] bg-[#242424] px-[10px] text-[15px] font-bold leading-5 text-white md:px-[14px] md:text-[16px]">
                        {d.comparisonTable.leftHeader}
                      </th>
                      <th className="h-[52px] w-[62%] bg-gradient-to-r from-[#4b2bb2] to-[#2e1d74] px-[10px] text-[15px] font-bold leading-5 text-white md:px-[14px] md:text-[16px]">
                        {d.comparisonTable.rightHeader}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {d.comparisonTable.rows.map(([left, right], index) => (
                      <tr
                        key={left}
                        className={
                          index % 2 === 0 ? "bg-[#111111]" : "bg-[#0c0c0c]"
                        }
                      >
                        <td className="border-t border-[#252525] px-[10px] py-[12px] text-[14px] leading-[24px] text-white/70 md:px-[14px] md:text-[16px] md:leading-[26px]">
                          {left}
                        </td>
                        <td className="border-t border-[#252525] px-[10px] py-[12px] text-[14px] leading-[24px] text-[#b9a9ef] md:px-[14px] md:text-[16px] md:leading-[26px]">
                          {right}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Container>
          </section>
        ) : (
          d.audience.items.length > 0 && (
            <section className="pb-10 pt-16 lg:pb-[40px] lg:pt-[160px]">
              <Container>
                <SectionHeading>{d.audience.title}</SectionHeading>
                {d.audience.sub && (
                  <SectionIntro
                    intro={d.audience.sub}
                    className="mt-4 lg:mt-[20px]"
                  />
                )}
                {d.audience.image ? (
                  <div className="mt-10 grid items-stretch gap-8 lg:mt-[56px] lg:grid-cols-[1.15fr_1fr] lg:gap-[20px]">
                    <div className="relative min-h-[260px] overflow-hidden rounded-[28px] border border-white/10 lg:min-h-[420px]">
                      <Image
                        src={d.audience.image.src}
                        alt={d.audience.image.alt}
                        fill
                        sizes="(min-width: 1024px) 55vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2 lg:gap-[20px] xl:grid-cols-2">
                      {d.audience.items.map((c) => (
                        <GlowCard key={c.title} className="h-full">
                          <CardText title={c.title} text={c.text} />
                        </GlowCard>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-[56px] lg:grid-cols-4 lg:gap-[28px]">
                    {d.audience.items.map((c) => (
                      <GlowCard key={c.title} className="h-full">
                        <CardText title={c.title} text={c.text} />
                      </GlowCard>
                    ))}
                  </div>
                )}
              </Container>
            </section>
          )
        )}

        {/* solution cards with the dashed snake */}
        <section
          className={`pb-10 pt-16 lg:pb-0 ${
            // straight after the intro (no audience block) the intro adds no bottom space, so this one carries it
            d.comparisonTable || d.audience.items.length > 0 ? "lg:pt-[125px]" : "lg:pt-[161px]"
          }`}
        >
          <Container>
            <SectionHeading>{d.layers.title}</SectionHeading>
            <SectionIntro intro={d.layers.sub} className="mt-4 lg:mt-[20px]" />
            <PartnerStage cards={d.layers.items} />
          </Container>
        </section>


        
                  {/* credentials + authorization letter (optional) */}
        {/* credentials + authorization letter (optional) */}
        {d.credentials && !credBeforeFaq && <Credentials c={d.credentials} />}






        {/* why Comtech Associates (numbered 01-04) */}
        {d.why.items.length > 0 && (
          <section className="pb-10 pt-16 lg:pb-0 lg:pt-[150px]">
            <Container>
              <SectionHeading>{d.why.title}</SectionHeading>
              <div className="mt-10 lg:mt-[59px]">
                <NumberedCards items={d.why.items} />
              </div>
            </Container>
          </section>
        )}

        {/* authorized and local */}
        {!d.hideStatus && (
          <section className="pb-10 pt-16 lg:pb-0 lg:pt-[165px]">
            <Container className="">
              <SectionHeading>{d.status.title}</SectionHeading>
              <SectionIntro intro={d.status.sub} className="mt-4 lg:mt-[20px]" />
              <div
                className={`mx-auto mt-10 w-full rounded-[32px] border border-[#212121] bg-[#080808] p-3 lg:mt-[48px] ${
                  d.status.stats.length === 2 ? "max-w-[700px]" : ""
                }`}
              >
                <div
                  className={`grid w-full gap-[10px] ${
                    d.status.stats.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
                  }`}
                >
                  {d.status.stats.map((s) => (
                    <div
                      key={s.big + s.small}
                      className="rounded-[24px] p-px h-40"
                      style={{ background: BORDER_GRADIENT }}
                    >
                      <div
                        className="flex h-full min-h-[130px] flex-col items-center justify-center rounded-[23px] px-6 py-6 text-center"
                        style={{
                          background:
                            "linear-gradient(180deg,#0a0a0a 0%,#050505 100%)",
                        }}
                      >
                        <p className="text-[28px] font-normal leading-[36px] text-white lg:text-[32px]">
                          {s.big}
                        </p>
                        <p className="mt-1 text-[16px] leading-[24px] text-white lg:text-[18px]">
                          {s.small}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Container>
          </section>
        )}

        {d.beforeFaq?.map((section) => (
          <section
            key={String(section.title)}
            className="pb-10 pt-16 lg:pb-0 lg:pt-[160px]"
          >
            <Container>
              <div className="text-center">
                <h2 className="text-[36px] font-medium leading-[1.15] text-white md:text-[44px] lg:text-[48px]">
                  {section.title}
                </h2>
                {section.sub && (
                  <p className="mt-3 text-[16px] leading-7 text-white lg:text-[18px]">
                    {section.sub}
                  </p>
                )}
              </div>
              <div
                className={`mt-10 grid gap-6 lg:mt-[56px] ${
                  section.centered
                    ? "mx-auto max-w-[620px] grid-cols-1"
                    : "sm:grid-cols-2 lg:gap-x-[46px] lg:gap-y-[48px]"
                }`}
              >
                {section.items.map((item) => (
                  <GlowCard key={item.title} className="h-full">
                    <div
                      className={
                        section.centered
                          ? "text-center [&>span]:mx-auto"
                          : undefined
                      }
                    >
                      <CardText title={item.title} text={item.text} />
                    </div>
                    {item.cta && (
                      <div
                        className={`mt-7 flex ${
                          section.centered ? "justify-center" : ""
                        }`}
                      >
                        <Btn href={item.cta.href} v="p">
                          {item.cta.label}
                        </Btn>
                      </div>
                    )}
                  </GlowCard>
                ))}
              </div>
            </Container>
          </section>
        ))}

        {d.credentials && credBeforeFaq && <Credentials c={d.credentials} />}

        {/* FAQ */}
        <section className="mt-16 py-16 lg:mt-20 lg:py-20">
          <Container>
            <PinnedFaq
              visual={<PartnerLockup layout="stack" />}
              head={
                <>
                  <h2 className="text-3xl font-normal leading-tight text-white md:text-4xl lg:text-[40px]">
                    {d.faq.title}
                  </h2>
                  <p className="mt-6 max-w-[320px] leading-5 text-white/90 ">
                    {FAQ_TEXT}
                  </p>
                </>
              }
              items={d.faq.items}
            />
          </Container>
        </section>
      </div>

      <CtaPanel title={d.cta.title} text={d.cta.text} label={d.cta.label} />
    </main>
  );
}
