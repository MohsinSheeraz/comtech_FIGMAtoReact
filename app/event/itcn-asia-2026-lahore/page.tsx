import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/page-seo";
import { CtaPanel } from "@/components/CtaPanel";
import { EventPageHero } from "@/components/EventPageHero";
import { Glow, PageGlows } from "@/components/Glow";
import { Reveal } from "@/components/Reveal";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { SecHead } from "@/components/SecHead";
import { itcnLahore as d } from "@/lib/itcnLahoreData";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/events/itcn-asia-2026-lahore", {
    alternates: {
      canonical: "https://comtech.net.pk/events/itcn-asia-2026-lahore",
    },
  });
}

const frameBg =
  "linear-gradient(180deg, transparent 8.06%, rgba(69, 22, 187, 0.42) 43.03%, #040404 80.62%)";

const P = "text-[18px] leading-[31px] tracking-tighter";

type Person = { name: string; role: string; image?: string };

const initials = (n: string) =>
  n
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

function PersonCard({ p }: { p: Person }) {
  return (
    <div className="w-full p-2">
      <div className="gborder-new relative mx-auto aspect-square w-full max-w-[250px] rounded-full">
        <div className="absolute inset-[1px] overflow-hidden rounded-full bg-gradient-to-b from-[#1a0f3d] to-[#0d0a15]">
          {p.image ? (
            <Image
              src={p.image}
              alt={p.name}
              fill
              sizes="250px"
              className="object-cover object-center"
            />
          ) : (
            <span
              aria-hidden
              className="absolute inset-0 grid place-items-center text-[64px] font-medium text-white/25"
            >
              {initials(p.name)}
            </span>
          )}
        </div>
      </div>
      <h3 className="mt-5 text-center text-[24px] font-medium leading-[30px] tracking-tighter">
        {p.name}
      </h3>
      <p className="mx-auto mt-2 max-w-[260px] text-center text-[14px] uppercase tracking-wide text-[#b79cff]">
        {p.role}
      </p>
    </div>
  );
}

function Team({
  label,
  title,
  people,
}: {
  label: string;
  title: string;
  people: Person[];
}) {
  return (
    <Reveal as="section" className="wrap sec">
      <SectionEyebrow center className="mb-5">
        {label}
      </SectionEyebrow>
      <SecHead title={title} />
      <div
        className={`mx-auto grid w-full gap-6 ${
          people.length > 3
            ? "sm:grid-cols-2 md:grid-cols-3 min-[1101px]:grid-cols-4"
            : "max-w-[640px] sm:grid-cols-2"
        }`}
      >
        {people.map((p) => (
          <PersonCard key={p.name} p={p} />
        ))}
      </div>
    </Reveal>
  );
}

export default function ItcnAsiaLahore() {
  return (
    <main>
      <PageGlows variant="inner" />
      <EventPageHero
        compactTitle
        eyebrow={d.hero.eyebrow}
        title={d.hero.title}
        text={d.hero.text}
        href="/services"
        buttonLabel={d.hero.button}
      />

      <div
        className="relative isolate mx-auto mt-16 w-[94%] max-w-[1764px] rounded-[40px] pb-16"
        style={{ background: frameBg }}
      >
        {/* The event */}
        <Reveal as="section" id="the-event" className="wrap sec">
          <div className="card gborder-new rounded-[32px]! p-6! sm:p-10!">
            <div className="flex flex-col items-center justify-center">
              <SectionEyebrow center className="mb-5">
                {d.event.label}
              </SectionEyebrow>
              <SecHead title={d.event.title} />
              <div className="mx-auto max-w-[980px] space-y-6 text-center">
                {d.event.paragraphs.map((t) => (
                  <p key={t} className={`${P} text-white/85`}>
                    {t}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* What we showcased */}
        <Reveal as="section" id="showcase" className="wrap sec">
          <SectionEyebrow center className="mb-5">
            {d.showcase.label}
          </SectionEyebrow>
          <SecHead title={d.showcase.title} sub={d.showcase.text} />
          <ul className="mx-auto grid max-w-[1180px] gap-4 sm:grid-cols-2">
            {d.showcase.items.map((item) => (
              <li
                key={item}
                className="card gborder-new flex min-h-[88px] items-center justify-center rounded-[22px]! px-6 py-5 text-center text-[17px] font-medium leading-6 text-white/90"
              >
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Event details */}
        <Reveal as="section" id="details" className="wrap sec">
          <SectionEyebrow center className="mb-5">
            {d.details.label}
          </SectionEyebrow>
          <SecHead title={d.details.title} />
          <dl className="card gborder-new mx-auto max-w-[980px] divide-y divide-white/10 rounded-[28px]! px-6 py-2 sm:px-10">
            {d.details.rows.map(([k, v]) => (
              <div
                key={k}
                className="grid gap-1 py-5 sm:grid-cols-[220px_1fr] sm:gap-6"
              >
                <dt className="text-[14px] font-semibold uppercase tracking-wide text-[#b79cff]">
                  {k}
                </dt>
                <dd className="text-[17px] leading-7 text-white/90">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Results */}
        <Reveal as="section" id="results" className="wrap sec">
          <SectionEyebrow center className="mb-5">
            {d.results.label}
          </SectionEyebrow>
          <SecHead title={d.results.title} />
          <div className="mx-auto grid max-w-[1180px] gap-5 sm:grid-cols-2 min-[1101px]:grid-cols-4">
            {d.results.items.map((r) => (
              <article
                key={r.label}
                className="card gborder-new flex h-full flex-col items-center justify-center rounded-[24px]! px-6 py-8 text-center"
              >
                <p className="text-[54px] font-semibold leading-none tracking-tighter text-[#bba3ff]">
                  {r.value}
                </p>
                <span className="bar mt-4! mb-4!" />
                <p className="text-[16px] leading-7 text-white/85">{r.label}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-center text-[14px] italic text-white/60">
            {d.results.note}
          </p>
        </Reveal>

        {/* Highlights */}
        <Reveal as="section" id="highlights" className="wrap sec">
          <SectionEyebrow center className="mb-5">
            {d.highlights.label}
          </SectionEyebrow>
          <SecHead title={d.highlights.title} />
          <ul className="mx-auto grid max-w-[980px] gap-4">
            {d.highlights.items.map((t) => (
              <li
                key={t}
                className="card gborder-new rounded-[22px]! px-6 py-5 text-[17px] leading-7 text-white/90 sm:px-8"
              >
                {t}
              </li>
            ))}
          </ul>
        </Reveal>

        <div id="leadership" className="scroll-mt-8">
          <Team {...d.comtechTeam} />
          <Team {...d.ciscoTeam} />
        </div>

        {/* Recognition */}
        <Reveal as="section" id="recognition" className="wrap sec">
          <SectionEyebrow center className="mb-5">
            {d.recognition.label}
          </SectionEyebrow>
          <article className="card gborder-new mx-auto flex max-w-[760px] flex-col items-center rounded-[28px]! px-6 py-10 text-center sm:px-10">
            <h2 className="text-[28px] font-semibold leading-9 text-[#bba3ff] sm:text-[34px] sm:leading-[42px]">
              {d.recognition.title}
            </h2>
            <span className="bar mt-4! mb-4!" />
            <p className={`${P} text-white/85`}>{d.recognition.text}</p>
          </article>
        </Reveal>
      </div>

      <div className="relative overflow-x-clip">
        <Glow
          className="top-[6%] -left-[260px] size-[700px]"
          color="rgba(30,64,255,.4)"
        />
        <Glow
          className="bottom-[8%] -right-[260px] size-[700px]"
          color="rgba(30,64,255,.35)"
        />

        {/* Related solutions */}
        <Reveal as="section" id="solutions" className="wrap sec mt-16!">
          <SectionEyebrow center className="mb-5">
            {d.related.label}
          </SectionEyebrow>
          <SecHead title={d.related.title} />
          <div className="mx-auto flex max-w-[980px] flex-wrap justify-center gap-3">
            {d.related.items.map((s) => (
              <Link
                key={s.title}
                href={s.href}
                className="gborder-new rounded-full bg-[#0f0826] px-6 py-3 text-[16px] font-medium text-white/90 transition-colors hover:text-[#bba3ff]"
              >
                {s.title}
              </Link>
            ))}
          </div>
        </Reveal>

        {/* Social posts */}
        <Reveal as="section" id="posts" className="wrap sec">
          <SectionEyebrow center className="mb-5">
            {d.social.label}
          </SectionEyebrow>
          <SecHead title={d.social.title} />
          <div className="mx-auto grid max-w-[1180px] gap-5 md:grid-cols-3">
            {d.social.groups.map((g) => (
              <div
                key={g.name}
                className="card gborder-new rounded-[24px]! px-6 py-7"
              >
                <h3 className="text-[22px] font-semibold text-[#bba3ff]">
                  {g.name}
                </h3>
                <ul className="mt-4 space-y-2">
                  {g.links.map((href, i) => (
                    <li key={href}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[16px] text-white/85 underline-offset-4 hover:text-white hover:underline"
                      >
                        View {g.name} post {i + 1}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <CtaPanel
        title={d.cta.title}
        text={d.cta.text}
        label={d.cta.label}
        href="/contact-us"
      />
    </main>
  );
}
