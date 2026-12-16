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
    title: string;
    text: string;
    stats: { big: string; small: string }[];
    badge?: { src: string; alt: string };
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
  

export function PartnerDetail({ d }: { d: PartnerDetailData }) {
  return (
    <main>
      <PageGlows variant="inner" />
      <PartnerHero title={d.hero.title} text={d.hero.text} cta={d.hero.cta} />

      {/* intro */}
      <section className="pb-10 pt-10 lg:pb-0 lg:pt-[60px]">
        <Container>
          <SectionHeading>{d.intro.title}</SectionHeading>
          <div className="mx-auto mt-5 max-w-4xl! space-y-2 text-center text-lg leading-7 text-white lg:mt-[29px] lg:text-[18px] lg:leading-[32px]">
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
          <section className="pb-10 pt-10 lg:pb-0 lg:pt-[60px]">
            <Container>
              <p className="mb-6 italic text-[15px] leading-6 text-white/70 md:text-[17px]">
                {d.comparisonTable.subtitle}
              </p>
              <div className="overflow-x-auto rounded-[24px] border border-[#2a2a2a] bg-[#080808] p-[10px]">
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
            <section className="pb-10 pt-16 lg:pb-[40px] lg:pt-[110px]">
              <Container>
                <SectionHeading>{d.audience.title}</SectionHeading>
                {d.audience.sub && (
                  <SectionIntro
                    intro={d.audience.sub}
                    className="mt-4 lg:mt-[24px]"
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
        <section className="pb-10 pt-16 lg:pb-0 lg:pt-[130px]">
          <Container>
            <SectionHeading>{d.layers.title}</SectionHeading>
            <SectionIntro intro={d.layers.sub} className="mt-4 lg:mt-[24px]" />
            <PartnerStage cards={d.layers.items} />
          </Container>
        </section>


        
                  {/* credentials + authorization letter (optional) */}
        {/* credentials + authorization letter (optional) */}
        {d.credentials && (
          <section className="pb-10 pt-16 lg:pb-0 lg:pt-[130px]">
            <Container>
              <SectionHeading>{d.credentials.title}</SectionHeading>
              <SectionIntro
                intro={d.credentials.text}
                className="mt-4 max-w-4xl! lg:mt-[24px]"
              />

              {d.credentials.stats.length > 0 && (
                <div className="mt-10 rounded-[32px] border border-[#212121] bg-[#080808] p-[10px] lg:mt-[48px]">
                  <div className={`grid gap-4 p-4 ${colsFor(d.credentials.stats.length)}`}>
                    {d.credentials.stats.map((s) => (
                      <CredCard key={s.big + s.small} {...s} />
                    ))}
                  </div>
                </div>
              )}

              {(d.credentials.badge || d.credentials.letter) && (
                <div className="mt-10 flex flex-col items-center gap-6">
                  {d.credentials.badge && (
                    <Image
                      src={d.credentials.badge.src}
                      alt={d.credentials.badge.alt}
                      width={220}
                      height={220}
                      className="h-auto w-[160px] lg:w-[200px]"
                    />
                  )}
                  <div className="flex flex-wrap justify-center gap-3">
                    <a
                      href={d.credentials.letter.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn p"
                    >
                      {d.credentials.letter.viewLabel}
                    </a>
                    <a href={d.credentials.letter.href} download className="btn o">
                      {d.credentials.letter.downloadLabel}
                    </a>
                  </div>
                </div>
              )}

              {/* only rendered when there are specializations */}
              {!!d.credentials.specializations?.length && (
                <div className="mt-12 rounded-[32px] border border-[#212121] bg-[#080808] p-[10px]">
                  <div className={`grid gap-4 p-4 ${colsFor(d.credentials.specializations.length)}`}>
                    {d.credentials.specializations.map((s) => (
                      <CredCard key={s.big + s.small} {...s} />
                    ))}
                  </div>
                </div>
              )}
            </Container>
          </section>
        )}






        {/* why Comtech Associates (numbered 01-04) */}
        {d.why.items.length > 0 && (
          <section className="pb-10 pt-16 lg:pb-0 lg:pt-[130px]">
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
          <section className="pb-10 pt-16 lg:pb-0 lg:pt-[130px]">
            <Container className="">
              <SectionHeading>{d.status.title}</SectionHeading>
              <SectionIntro intro={d.status.sub} className="mt-4 lg:mt-[20px]" />
              <div
                className={`mx-auto mt-10 w-full rounded-[32px] border border-[#212121] bg-[#080808] p-[10px] lg:mt-[48px] ${
                  d.status.stats.length === 2 ? "max-w-[700px]" : ""
                }`}
              >
                <div
                  className={`grid w-full gap-[10px] p-4 ${
                    d.status.stats.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
                  }`}
                >
                  {d.status.stats.map((s) => (
                    <div
                      key={s.big + s.small}
                      className="rounded-[24px] p-px h-40 mx-2"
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
            className="pb-10 pt-16 lg:pb-0 lg:pt-[130px]"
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
