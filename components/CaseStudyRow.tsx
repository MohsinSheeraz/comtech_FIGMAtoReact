"use client";
import Image from "next/image";
import { useId, useState } from "react";
import { Btn } from "@/components/Button";
import { GlowCard, Underline } from "@/components/PartnersUI";

export type Project = {
  slug: string;
  tags: string[];
  client: string;
  title: string;
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  cta: string;
  logo: string;
  focus?: string[];
  outcomeHeading?: string;
};

const Detail = ({ heading, text }: { heading: string; text: string }) => (
  <div>
    <h4 className="text-[26px] font-medium leading-[34px] tracking-tighter text-white lg:text-[32px] lg:leading-[40px]">
      {heading}
    </h4>
    <p className="mt-3 text-[18px] leading-[31px] text-white">{text}</p>
  </div>
);

/** Plus that turns into a minus: the vertical bar rotates flat and fades out. */
const PlusMinus = ({ open }: { open: boolean }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    aria-hidden
    className="ml-3 shrink-0"
  >
    <path d="M2 8h12" />
    <path
      d="M8 2v12"
      style={{
        transformOrigin: "8px 8px",
        transform: open ? "rotate(90deg)" : "rotate(0deg)",
        opacity: open ? 0 : 1,
        transition: "transform 0.45s cubic-bezier(0.22,1,0.36,1), opacity 0.45s ease",
      }}
    />
  </svg>
);

export function CaseStudyRow({
  p,
  flip,
  defaultOpen = false,
}: {
  p: Project;
  flip: boolean;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <article
      className={`grid grid-cols-1 items-center transition-[grid-template-columns,column-gap] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:gap-y-0 ${
        flip
          ? open
            ? "lg:grid-cols-[1fr_1fr] lg:gap-x-[59px]"
            : "lg:grid-cols-[0fr_1fr] lg:gap-x-0"
          : open
            ? "lg:grid-cols-[1fr_1fr] lg:gap-x-[59px]"
            : "lg:grid-cols-[1fr_0fr] lg:gap-x-0"
      }`}
    >
      <div className={`min-w-0 ${flip ? "lg:order-2" : ""}`}>
        <GlowCard className="relative h-full">
          <span className="absolute -top-9 right-8 z-10 grid size-[88px] place-items-center rounded-full bg-white shadow-[0_8px_24px_rgba(0,0,0,0.45)] sm:size-[96px]">
            <Image
              src={p.logo}
              alt={`${p.client} logo`}
              width={64}
              height={64}
              className="h-auto max-h-[60px] w-auto max-w-[60px] object-contain"
            />
          </span>
          <p className="text-[14px] font-medium tracking-[0.12em] text-white/75 sm:text-[16px] lg:text-[18px]">
            {p.tags.join("  |  ")}
          </p>
          <p className="mt-8 text-[22px] tracking-tight text-[#c4adff] lg:text-[24px]">
            {p.client}
          </p>
          <h3 className="mt-3 text-[32px] font-medium leading-[40px] tracking-tighter text-white lg:text-[46px] lg:leading-[54px]">
            {p.title}
          </h3>
          <Underline className="mt-6" />
          <p className="mt-6 max-w-[860px] text-[18px] leading-[31px] text-white">
            {p.summary}
          </p>
          <button
            type="button"
            className="btn o mt-8 w-fit cursor-pointer"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Read Less" : "Read More"}
            <PlusMinus open={open} />
          </button>
        </GlowCard>
      </div>

      <div
        id={panelId}
        inert={!open}
        className={`grid min-w-0 transition-[grid-template-rows,opacity,margin] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          flip ? "lg:order-1" : ""
        } ${
          open
            ? "mt-10 grid-rows-[1fr] opacity-100 lg:mt-0"
            : "mt-0 grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-w-0 overflow-hidden">
          <div className="flex flex-col gap-8 lg:min-w-[440px]">
            <Detail heading="The Challenge" text={p.challenge} />
            <Detail heading="Our Approach" text={p.approach} />
            <Detail heading={p.outcomeHeading ?? "The Outcome"} text={p.outcome} />
            {p.focus && (
              <p className="text-[16px] leading-[26px] text-white/80">
                <span className="mr-2 text-[13px] font-medium tracking-[0.14em] text-[#c4adff]">
                  FOCUS AREAS
                </span>
                {p.focus.join("  |  ")}
              </p>
            )}
            <div>
              <Btn v="p" href="/contact-us">
                {p.cta}
              </Btn>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
