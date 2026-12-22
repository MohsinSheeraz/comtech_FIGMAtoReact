import type { Metadata } from "next";
import Image from "next/image";
import { CtaPanel } from "@/components/CtaPanel";
import { EventPageHero } from "@/components/EventPageHero";
import { Team } from "@/components/EventRecap";
import { PageGlows } from "@/components/Glow";
import { Reveal } from "@/components/Reveal";
import { SecHead } from "@/components/SecHead";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import "@/components/itcn/itcn.css";
import { ItcnGallery } from "@/components/itcn/ItcnGallery";
import { ItcnSocialPosts } from "@/components/itcn/ItcnSocialPosts";
import { ItcnVideos } from "@/components/itcn/ItcnVideos";
import { agm as d } from "@/lib/agmData";
import { agmGallery } from "@/lib/agmGallery";
import { pageMetadata } from "@/lib/page-seo";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/events/7th-annual-general-meeting-2025", {
    alternates: { canonical: "https://comtech.net.pk/events/7th-annual-general-meeting-2025" },
  });
}

const frameBg =
  "linear-gradient(180deg, transparent 8.06%, rgba(var(--p-deep-rgb), 0.42) 43.03%, #040404 80.62%)";

const facts = [
  { k: "Date", v: "13 December 2025" },
  { k: "Venue", v: "Avari Tower" },
  { k: "City", v: "Karachi, Pakistan" },
  { k: "Host", v: "Comtech Associates" },
];

export default function AgmPage() {
  const happened = d.happened!;
  return (
    <main className="recap">
      <PageGlows variant="inner" />
      <EventPageHero
        compactTitle
        image="/images/agm/full/p07.webp"
        eyebrow={d.hero.eyebrow}
        title={d.hero.title}
        text={d.hero.text}
        href="#gallery"
        buttonLabel="View Gallery"
      />

      {/* quick facts, overlapping the hero edge */}
      <div className="wrap relative z-10 -mt-12">
        <dl className="mx-auto grid max-w-[1100px] grid-cols-2 gap-px overflow-hidden rounded-[24px] border border-white/10 bg-white/10 md:grid-cols-4">
          {facts.map((f) => (
            <div key={f.k} className="bg-[#0b0814] px-6 py-6 text-center">
              <dt className="text-[13px] uppercase tracking-[0.12em] text-[#b79cff]">{f.k}</dt>
              <dd className="mt-2 text-[18px] font-medium leading-6">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div
        className="relative isolate mx-auto mt-10 w-[94%] max-w-[1764px] rounded-[40px] pb-10"
        style={{ background: frameBg }}
      >
        <Reveal as="section" id="the-event" className="wrap sec">
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
            <div>
              <SectionEyebrow className="mb-4">{d.event.label}</SectionEyebrow>
              <h2 className="text-[34px] font-medium leading-[42px] tracking-tighter md:text-[44px] md:leading-[52px]">
                {d.event.title}
              </h2>
              <div className="mt-5 space-y-4">
                {d.event.paragraphs.map((t) => (
                  <p key={t} className="text-[18px] leading-[30px] tracking-tighter text-white/85">
                    {t}
                  </p>
                ))}
              </div>
            </div>
            <div className="gborder-new relative aspect-[3/2] overflow-hidden rounded-[28px]">
              <Image
                src="/images/agm/full/p03.webp"
                alt="Comtech Associates 7th Annual General Meeting 2025 stage at Avari Tower, Karachi"
                fill
                sizes="(min-width:768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>

        <Reveal as="section" id="what-happened" className="wrap sec">
          <SecHead eyebrow={happened.label.toUpperCase()} title={happened.title} />
          <div className="mx-auto grid max-w-[1180px] gap-5 sm:grid-cols-2">
            {happened.items.map((i, n) => (
              <article key={i.lead} className="card gborder-new flex gap-5 rounded-[24px]! p-6! sm:p-7!">
                <span className="num shrink-0">{String(n + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-[22px] font-medium leading-7 tracking-tight">{i.lead}</h3>
                  <p className="mt-2 text-[16px] leading-7 text-white/75">
                    {i.text.charAt(0).toUpperCase() + i.text.slice(1)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" id="gallery" className="wrap sec recap-purple">
          <SecHead eyebrow="GALLERY" title="Event Gallery" sub="Moments from the day at Avari Tower, Karachi." />
          <ItcnGallery items={agmGallery} dir="/images/agm" alt="Comtech Associates 7th Annual General Meeting 2025" />
        </Reveal>

        <Reveal as="section" id="videos" className="wrap sec recap-purple">
          <SecHead eyebrow="WATCH" title="AGM Highlights" />
          <ItcnVideos
            videos={[
              {
                src: "/videos/agm/highlights.mp4",
                poster: "/videos/agm/highlights.webp",
                title: "AGM 2025 Highlights",
                meta: "Highlights reel · 0:37",
              },
            ]}
          />
        </Reveal>

        <div id="leadership" className="scroll-mt-8">
          <Team {...d.team} />
          {d.guests && <Team {...d.guests} />}
        </div>

        {d.why && (
          <Reveal as="section" id="why-it-matters" className="wrap sec">
            <article className="card gborder-new mx-auto flex max-w-[860px] flex-col items-center rounded-[28px]! px-6 py-10 text-center sm:px-10">
              <SectionEyebrow className="mb-4">{d.why.label}</SectionEyebrow>
              <h2 className="text-[28px] font-semibold leading-9 text-[#bba3ff] sm:text-[34px] sm:leading-[42px]">
                {d.why.title}
              </h2>
              <p className="mt-4 text-[18px] leading-[31px] tracking-tighter text-white/85">{d.why.text}</p>
            </article>
          </Reveal>
        )}
      </div>

      <Reveal as="section" id="posts" className="wrap sec recap-purple">
        <SecHead eyebrow={d.social.label.toUpperCase()} title={d.social.title} />
        <ItcnSocialPosts
          groups={d.social.groups}
          thumbDir="/images/agm/thumb"
          thumbNames={["p07.webp", "p12.webp", "p15.webp"]}
          heading="7th Annual General Meeting 2025"
        />
      </Reveal>

      <CtaPanel {...d.cta} />
    </main>
  );
}
