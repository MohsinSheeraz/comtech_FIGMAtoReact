import Image from "next/image";
import { Btn } from "@/components/Button";
import { GlowCard, Underline } from "@/components/PartnersUI";

export type Project = {
  slug: string;
  /** optional: without one the badge shows the client's initials */
  logo?: string;
  tags: string[];
  client: string;
  title: string;
  summary: string;
};

const initials = (name: string) =>
  name
    .split(/[\s-]+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

/** Round client badge on the case-study cards: the logo, or the client's initials until one is supplied. */
export function ClientBadge({ client, logo }: { client: string; logo?: string }) {
  return (
    <span className="absolute -top-9 right-8 z-10 grid size-[88px] place-items-center overflow-hidden rounded-full bg-white shadow-[0_8px_24px_rgba(0,0,0,0.45)] sm:size-[96px]">
      {logo ? (
        /* /images/clients/* are ready-made round badges: they fill the circle; other logos sit inside it */
        <Image
          src={logo}
          alt={`${client} logo`}
          width={96}
          height={96}
          className={
            logo.includes("/images/clients/")
              ? "size-full object-cover"
              : "h-auto max-h-[60px] w-auto max-w-[60px] object-contain"
          }
        />
      ) : (
        <span aria-hidden className="text-[26px] font-semibold tracking-tight text-[#2a1170]">
          {initials(client)}
        </span>
      )}
    </span>
  );
}

/** Featured case-study card. "Read More" opens the project's own page (/case-study/[slug]). */
export function CaseStudyCard({ p }: { p: Project }) {
  return (
    <GlowCard className="relative h-full">
      <ClientBadge client={p.client} logo={p.logo} />
      <div className="flex h-full flex-col">
        {/* max-w-[60%]: long tag lines wrap instead of running under the logo badge */}
        <p className="max-w-[60%] text-[14px] font-medium tracking-[0.12em] text-white/75 sm:text-[16px] lg:text-[18px]">
          {p.tags.join("  |  ")}
        </p>
        <p className="mt-8 text-[22px] tracking-tight text-[#c4adff] lg:text-[24px]">
          {p.client}
        </p>
        <h3 className="mt-3 text-[30px] font-medium leading-[38px] tracking-tighter text-white lg:text-[34px] lg:leading-[42px] xl:text-[40px] xl:leading-[48px]">
          {p.title}
        </h3>
        <Underline className="mt-6" />
        <p className="mt-6 text-[18px] leading-[31px] text-white">{p.summary}</p>
        {/* mt-auto pins the button to the card bottom, so buttons line up across a row */}
        <div className="mt-auto pt-8">
          <Btn v="o" href={`/case-study/${p.slug}`} className="w-fit">
            Read the Case Study
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
              className="ml-3 shrink-0"
            >
              <path d="M2 8h12M9 3l5 5-5 5" />
            </svg>
          </Btn>
        </div>
      </div>
    </GlowCard>
  );
}
