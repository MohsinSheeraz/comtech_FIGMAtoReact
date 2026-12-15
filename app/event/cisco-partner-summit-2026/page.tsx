import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import { CtaPanel } from "@/components/CtaPanel";
import { EventPageHero } from "@/components/EventPageHero";
import { PageGlows } from "@/components/Glow";
import { NumberedCards } from "@/components/NumberedCards";
import { Reveal } from "@/components/Reveal";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { SecHead } from "@/components/SecHead";
import { summit as s } from "@/lib/eventData";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/events/cisco-partner-summit-2026", {
    alternates: { canonical: "https://comtech.net.pk/events/cisco-partner-summit-2026" },
  });
}

const frameBg =
  "linear-gradient(180deg, transparent 8.06%, rgba(69, 22, 187, 0.42) 43.03%, #040404 80.62%)";

const H2 =
  "text-[34px] font-medium leading-[42px] tracking-tighter min-[1101px]:text-[46px] min-[1101px]:leading-[54px]";
const P = "text-[18px] leading-[31px] tracking-tighter";

export default function CiscoPartnerSummit() {
  return (
    <main>
      <PageGlows variant="inner" />
      <EventPageHero
        image="/images/CiscoPartnerSummit2026_TitleImage.webp"
        eyebrow={s.pill}
        title={s.title}
        lead={s.lead}
        href="#summit-highlights"
        buttonLabel="View Summit Highlights"
      />

      <div
        className="relative isolate mx-auto mt-16 w-[94%] max-w-[1764px] rounded-[40px] pb-16"
        style={{ background: frameBg }}
      >
        <Reveal as="section" id="the-summit" className="wrap sec">
          <div className="grid items-start gap-8 min-[1101px]:grid-cols-2 min-[1101px]:gap-16">
            <div>
              <SectionEyebrow className="mb-5">{s.about.label}</SectionEyebrow>
              <h2 className={H2}>{s.about.title}</h2>
            </div>
            <div>
              <p className={P}>{s.about.text}</p>
              <p className={`${P} mt-5`}>{s.about.partner}</p>
            </div>
          </div>
        </Reveal>

        <Reveal
          as="section"
          id="summit-highlights"
          className="wrap sec scroll-mt-8"
        >
          <SectionEyebrow center className="mb-5">
            {s.schedule.label}
          </SectionEyebrow>
          <SecHead title={s.schedule.title} sub={s.schedule.sub} />
          <div className="mx-auto grid max-w-[1240px] gap-6 md:grid-cols-3">
            {s.schedule.highlights.map((highlight) => (
              <article
                key={highlight.title}
                className="card gborder-new rounded-[24px]! p-7!"
              >
                <h3 className="text-[21px] font-semibold leading-7 text-[#bba3ff]">
                  {highlight.title}
                </h3>
                <span className="bar mt-4! mb-4!" />
                <p className="text-[16px] leading-7 text-white/85">
                  {highlight.text}
                </p>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" id="takeaways" className="wrap sec">
          <SectionEyebrow center className="mb-5">
            {s.topics.label}
          </SectionEyebrow>
          <SecHead title={s.topics.title} />
          <NumberedCards items={s.topics.items} />
        </Reveal>
      </div>

      <CtaPanel
        title={s.company.title}
        text={s.company.text}
        label="Talk to Us About Cisco"
        href="/contact-us"
      />
    </main>
  );
}
