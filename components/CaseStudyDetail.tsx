import type { ReactNode } from "react";
import Link from "next/link";
import { Btn } from "@/components/Button";
import { CtaPanel } from "@/components/CtaPanel";
import { PageGlows } from "@/components/Glow";
import { Underline } from "@/components/PartnersUI";

const frameBg =
  "linear-gradient(180deg, transparent 8.06%, rgba(69, 22, 187, 0.42) 43.03%, #040404 80.62%)";

export const Tag = ({ children }: { children: ReactNode }) => (
  <span className="rounded-full border border-white/15 bg-black/25 px-3 py-1.5 text-[11px] font-medium tracking-[0.12em] text-white/75">
    {children}
  </span>
);

/** One text panel (Challenge / Approach / Outcome...). Use `wide` to span both columns. */
export const Block = ({
  title,
  wide,
  children,
}: {
  title: string;
  wide?: boolean;
  children: ReactNode;
}) => (
  <div
    className={`rounded-[22px] border border-white/10 bg-[#0b0a0f]/85 p-6 sm:p-8 ${wide ? "md:col-span-2" : ""}`}
  >
    <h2 className="text-[26px] font-medium leading-[32px] tracking-tight text-white">
      {title}
    </h2>
    <Underline className="mt-4" />
    <div className="mt-5 space-y-4 text-[16px] leading-[28px] text-white/75 sm:text-[18px] sm:leading-[31px]">
      {children}
    </div>
  </div>
);

/** Shared layout for every /case-study/<slug> page. Content is passed in as plain JSX. */
export function CaseStudyDetail({
  tags,
  client,
  title,
  summary,
  focusAreas,
  ctaLabel,
  children,
}: {
  tags: string[];
  client: string;
  title: string;
  summary: string;
  focusAreas: string[];
  ctaLabel: string;
  children: ReactNode;
}) {
  return (
    <main>
      <PageGlows variant="inner" />

      <section className="wrap mx-auto mt-14 max-w-[1080px] pb-10 text-center">
        <Link
          href="/case-study"
          className="text-[15px] text-[#c4adff] transition-colors hover:text-white"
        >
          ← All Case Studies
        </Link>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        <p className="mt-8 text-[18px] tracking-wide text-[#c4adff]">{client}</p>
        <h1 className="mt-3 text-[38px] font-medium leading-[46px] tracking-tighter md:text-[60px] md:leading-[70px]">
          {title}
        </h1>
        <p className="mx-auto mt-6 max-w-[860px] text-[18px] leading-[31px] tracking-tighter text-white/85">
          {summary}
        </p>
      </section>

      <div
        className="relative isolate mx-auto mt-6 w-[94%] max-w-[1764px] rounded-[40px] pb-16 pt-16 max-sm:mt-0 max-sm:mb-16 max-sm:pb-0"
        style={{ background: frameBg }}
      >
        <section className="wrap">
          <div className="mx-auto grid max-w-[1080px] gap-5 md:grid-cols-2">
            {children}
          </div>

          <div className="mx-auto mt-6 max-w-[1080px] rounded-[22px] border border-[#7950e2]/30 bg-[#6739DD]/10 p-6 sm:p-8">
            <p className="text-[13px] font-medium tracking-[0.14em] text-[#c4adff]">
              FOCUS AREAS
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {focusAreas.map((f) => (
                <Tag key={f}>{f}</Tag>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Btn href="/contact-us">{ctaLabel}</Btn>
            <Btn v="o" href="/case-study">
              Back to Case Studies
            </Btn>
          </div>
        </section>
      </div>

      <CtaPanel
        title="Planning a Similar Project?"
        text="Tell us about your requirements. Our team will outline the architecture, platforms and delivery approach that fit your environment."
        label="Discuss a Similar Project"
      />
    </main>
  );
}
