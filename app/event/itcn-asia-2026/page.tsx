import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import Image from "next/image";
import { Btn } from "@/components/Button";
import { CtaPanel } from "@/components/CtaPanel";
import { EventPageHero } from "@/components/EventPageHero";
import { Glow, PageGlows } from "@/components/Glow";
import { ProductShowcase } from "@/components/ProductShowcase";
import { Reveal } from "@/components/Reveal";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { SecHead } from "@/components/SecHead";
import { itcn as d } from "@/lib/itcnData";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/events/itcn-asia-2026", {
    alternates: { canonical: "https://comtech.net.pk/events/itcn-asia-2026" },
  });
}

const frameBg =
  "linear-gradient(180deg, transparent 8.06%, rgba(69, 22, 187, 0.42) 43.03%, #040404 80.62%)";

const H2 =
  "text-[34px] font-medium leading-[42px] tracking-tighter min-[1101px]:text-[46px] min-[1101px]:leading-[54px]";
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
      <p className="mt-2 text-center text-[14px] uppercase tracking-wide text-[#b79cff]">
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
            ? "sm:grid-cols-2 md:grid-cols-3 min-[1101px]:grid-cols-5"
            : "max-w-[900px] sm:grid-cols-2 md:grid-cols-3"
        }`}
      >
        {people.map((p) => (
          <PersonCard key={p.name} p={p} />
        ))}
      </div>
    </Reveal>
  );
}

export default function ItcnAsia() {
  return (
    <main>
      <PageGlows variant="inner" />
      <EventPageHero
        compactTitle
        title="Comtech Associates at ITCN Asia 2026"
        text="Comtech Associates took part in the 28th ITCN Asia at Expo Centre Karachi as Silver Sponsor with Cisco, presenting its networking, cybersecurity, data center and IT infrastructure solutions."
        // href="/events"
        // buttonLabel="View Event Gallery"
      />

      <div
        className="relative isolate mx-auto mt-16 w-[94%] max-w-[1764px] rounded-[40px] pb-16"
        style={{ background: frameBg }}
      >
        {/* The event */}
        <Reveal as="section" id="show-floor" className="wrap sec">
          <div className="card gborder-new rounded-[32px]! p-6! sm:p-10!">
            <div className="flex flex-col items-center justify-center">
              <div className="flex flex-col items-center justify-center">
                <SectionEyebrow center className="mb-5">
                  {d.showFloor.label}
                </SectionEyebrow>
                <h2 className={`${H2} text-center`}>{d.showFloor.title}</h2>
                <h3 className="mx-auto mt-4 max-w-[760px] text-center text-[22px] font-medium leading-[30px] text-[#c6a9ff] sm:text-[26px] sm:leading-[34px]">
                  {d.showFloor.sub}
                </h3>
              </div>
              <div className="mx-auto mt-8 max-w-[980px] text-center">
                <p className={`${P} text-white/85`}>
                  {d.showFloor.description}
                </p>
                <p className="mt-7 text-[16px] font-medium leading-7 text-white sm:text-[18px]">
                  {d.showFloor.partner}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Event recap */}
        <Reveal as="section" id="recap" className="wrap sec">
          <SectionEyebrow center className="mb-5">
            {d.why.label}
          </SectionEyebrow>
          <SecHead title={d.why.title} />
          <div className="mx-auto grid max-w-[1180px] gap-5 sm:grid-cols-2">
            {d.why.items.map((item) => (
              <article
                key={item.title}
                className="card gborder-new flex h-full flex-col items-center justify-center rounded-[24px]! px-6 py-7 text-center sm:px-8"
              >
                <h3 className="text-[20px] font-semibold leading-7 text-[#bba3ff] sm:text-[22px]">
                  {item.title}
                </h3>
                <span className="bar mt-4! mb-4!" />
                <p className="max-w-[440px] text-[16px] leading-7 text-white/85 sm:text-[17px]">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </Reveal>

        {/* Find us */}
        <Reveal as="section" id="find-us" className="wrap sec">
          <SectionEyebrow center className="mb-5">
            {d.find.label}
          </SectionEyebrow>
          <SecHead title={d.find.title} />
          <div className="mx-auto max-w-[900px]">
            <div className="card rounded-[35px]! p-[18px]">
              <Image
                src={d.find.image}
                alt={d.find.imageAlt}
                width={1024}
                height={910}
                className="h-auto w-full rounded-[28px]"
              />
            </div>
            <div className="gborder-new mx-auto mt-10 max-w-[520px] rounded-[20px] bg-[#0f0826] px-6 py-5 text-center">
              <p className="text-[18px] font-medium uppercase tracking-wide">
                {d.find.booth}
              </p>
              <p className="mt-1 text-[16px] tracking-tighter text-white/80">
                {d.find.hall}
              </p>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {d.find.maps.map((map) => (
                <div
                  key={map.image}
                  className="card flex min-h-[150px] items-center justify-center overflow-hidden rounded-[24px]! p-5"
                >
                  <Image
                    src={map.image}
                    alt={map.alt}
                    width={map.width}
                    height={map.height}
                    unoptimized
                    className="h-auto max-h-[360px] w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div id="leadership" className="scroll-mt-8">
          <Team {...d.comtechTeam} />
          {/* <Team {...d.ciscoTeam} /> */}
        </div>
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

        {/* Solutions */}
        <Reveal as="section" id="solutions" className="wrap sec mt-16!">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[640px]">
              <SectionEyebrow className="mb-5">
                {d.solutions.label}
              </SectionEyebrow>
              <h2 className={H2}>{d.solutions.title}</h2>
              <p className={`${P} mt-4`}>{d.solutions.sub}</p>
            </div>
            <Btn v="o" href="/services">
              View All Solutions
            </Btn>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {d.solutions.items.map((s) => (
              <div key={s.title} className="card pad-outer bg-[#080808]! p-4!">
                <div className="card svc svc-dark gborder-new flex h-full flex-col">
                  <Image
                    src={s.img}
                    alt={s.title}
                    width={384}
                    height={208}
                    className="h-[208px] w-full rounded-[24px] object-cover"
                  />
                  <h3 className="h3 mt-4 text-[26px]! leading-[34px]! tracking-tighter!">
                    {s.title}
                  </h3>
                  <p className="text-[18px]! leading-[31px]! font-normal! tracking-tighter!">
                    {s.text}
                  </p>
                  <div className="mt-auto pt-2">
                    <Btn v="o" href={s.href}>
                      View More →
                    </Btn>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Showcase */}
        <Reveal as="section" id="showcase" className="wrap sec">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[760px]">
              <h2 className={H2}>{d.showcase.title}</h2>
              <p className={`${P} mt-4`}>{d.showcase.sub}</p>
            </div>
            <Btn v="o" href="https://comtechassociates.store/">
              View All Solutions
            </Btn>
          </div>
          <ProductShowcase items={d.showcase.items} />
        </Reveal>

        {/* Why choose + awards */}
        <Reveal as="section" id="awards" className="wrap sec">
          <SecHead title={d.awards.title} sub={d.awards.sub} />
          <div className="mx-auto mt-8 grid max-w-[1180px] gap-4 sm:grid-cols-2">
            {d.awards.items.map(({ title, year }) => (
              <article
                key={title}
                className="card gborder-new flex min-h-[112px] flex-col items-center justify-center rounded-[22px]! px-5 py-5 text-center transition-colors hover:border-[#7950e2]/70 sm:px-8"
              >
                <h3 className="text-[17px] font-semibold leading-6 text-[#bba3ff] sm:text-[19px]">
                  {title}
                </h3>
                <p className="mt-1 text-[16px] leading-6 text-white/85">
                  {year}
                </p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>

      <CtaPanel
        title="Continue the Conversation"
        text="Discuss the networking, cybersecurity and data center solutions presented at ITCN Asia 2026 with our team."
        label="Discuss What You Saw at ITCN"
        href="/contact-us"
      />
    </main>
  );
}
