import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
// import Image from "next/image";
import { Hero } from "@/components/Hero";
import { PageGlows, Glow } from "@/components/Glow";
import { SecHead } from "@/components/SecHead";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { Stats } from "@/components/Stats";
import { Btn } from "@/components/Button";
import { CtaPanel } from "@/components/CtaPanel";
import { CeoQuote } from "@/components/CeoQuote";
import { ServiceCard, StatementCard } from "@/components/ServiceCard";
import { services } from "@/lib/services";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/about-us", {
    alternates: { canonical: "https://comtech.net.pk/about-us" },
  });
}

const mv = [
  [
    "Mission",
    '"To deliver reliable networking, security, and IT solutions by integrating technical expertise, innovation, and exceptional service." ',
  ],
  [
    "Vision",
    '"To be a trusted leader in network and IT solutions, enabling digital transformation through innovative, secure, and scalable technologies.”',
  ],
];
const awards2026 = [
  "Cisco Beyond the Blueprint Award",
  "Cisco Cloud & AI Partner of the Year",
  "Cisco Public Sector Partner of the Year",
  "Cisco Deal (Cloud & AI Award)",
  "Cisco SMB & Mid-Market Partner of the Year",
];

const awards2025And2024: [string, string, string][] = [
  ["Cisco SMB Partner Award", "2025", "Cisco"],
  ["Cisco Individual Excellence Award", "2025", "Cisco"],
  ["Fortinet Select Champions Award", "2025", "Fortinet"],
  ["Cisco SMB Emerging Partner of the Year", "2024", "Cisco"],
];

const aboutServiceDescriptions: Record<string, string> = {
  "Network & IT Infrastructure":
    "Enterprise switching, routing, wireless and SD-WAN, designed, deployed and monitored.",
  Cybersecurity:
    "Managed security, next-generation firewalls, endpoint protection and compliance-aligned protection.",
  "Data Center & Cloud Solutions":
    "Servers and storage, HCI, backup and disaster recovery, and hybrid cloud connectivity.",
  "IT & Managed Services":
    "Staff augmentation, asset lifecycle, desktop support and after-sales support.",
  "Licensing, Support & Turnkey Deployment":
    "Enterprise licensing, warranty and technical support, with turnkey deployment from one partner.",
};

// Gradient frame behind Who We Are -> Mission/Vision -> What We Do
const frameBg =
  "linear-gradient(180deg, transparent 8.06%, rgba(69, 22, 187, 0.42) 43.03%, #040404 80.62%)";

export default function About() {
  return (
    <main>
      <PageGlows variant="inner" />
      <div className="flex flex-col md:min-h-[calc(100svh-99px)] max-[1100px]:md:min-h-[calc(100svh-72px)]">
        <Hero
          className="p-40! mt-14!"
          eyebrow="About Comtech Associates"
          title="An Enterprise IT Solutions Partner"
          text={
            <>
              Comtech Associates brings together leading technology
              partnerships, technical expertise and{" "}
              <br className="hidden lg:block" />
              comprehensive IT capabilities to deliver integrated solutions for
              organizations worldwide.
            </>
          }
          primary="Connect with Us"
          secondary="Download Company Profile"
          secondaryHref="/documents/CA%20Magazine%20(Summer)_261020_202243.pdf"
          secondaryDownload="CA Magazine (Summer)_261020_202243.pdf"
        />

        <section className="wrap w-full mt-6! sm:-mt-8!">
          <div className="card gborder-new mx-auto max-w-[1080px] px-5 py-6 text-center sm:px-10 sm:py-9">
            <h2 className="text-[28px] font-medium leading-[36px] tracking-tighter text-white sm:text-[38px] sm:leading-[46px]">
              Technology Partnerships That Work as One
            </h2>
            <p className="mx-auto mt-3 max-w-[900px] text-[16px] leading-[26px] tracking-tight text-white/85 sm:text-[18px] sm:leading-[29px]">
              Fifteen leading technology partners, one accountable team. Comtech
              Associates designs, deploys and supports the combined solution, so
              your network, security, data center and communications work
              together.
            </p>
            <Btn href="/partners" v="o" className="mt-5 w-full sm:w-auto">
              Meet Our Technology Partners
            </Btn>
          </div>
        </section>
        <Stats
          className="mt-auto pt-10 pb-6! sm:pt-16"
          compact
          boxed
          interactive
          items={[
            ["10+", "years in operation"],
            ["1000+", "projects delivered"],
            ["15", "technology partners"],
            ["24/7", "security operations support"],
          ]}
        />
      </div>

      {/* Gradient frame: Who We Are + Mission/Vision + What We Do */}
      <div
        className="relative isolate mx-auto mt-10 w-[94%] md:mt-16 max-w-[1764px] rounded-[40px]"
        style={{ background: frameBg }}
      >
        <section className="wrap sec about-who">
          <div>
            <h2 className="h2 text-[34px] leading-[42px] tracking-tighter md:text-[46px] md:leading-[54px]">
              Who We Are
            </h2>
            <span className="bar mt-8!" />
            <p className="text-[18px] leading-[30px] tracking-tighter md:text-[24px] md:leading-[38px]">
              Comtech Associates has spent more than a decade designing,
              deploying and supporting the networking, security and
              infrastructure that banks, hospitals, telecom operators and large
              enterprises run on. We are a Cisco partner across Networking,
              Security, Services, and Cloud and AI Infrastructure, and work with
              15 technology partners in total.
              <br />
              <br />
              We deliver cybersecurity, networking, data center, and managed IT
              as one connected practice: we design it, secure it and support it
              for as long as our clients need us.
              <br />
              <br />
              Listen before recommending. Understand before proposing. Solve
              before selling.
            </p>
          </div>
          <img
            src="/images/globe-spin.webp"
            alt=""
            width={636}
            height={619}
            loading="lazy"
            decoding="async"
            className="mx-auto mt-8 h-auto w-full max-w-[420px] md:mt-0 md:max-w-none"
            style={{ height: "auto" }}
          />
        </section>

        <section className="wrap mt-12! md:mt-20!">
          <div className="grid gap-6 md:grid-cols-2 md:gap-10">
            {mv.map(([t, p]) => (
              <div className="card pad-outer h-full" key={t}>
                <div className="gborder-new card svc svc-dark h-full p-7! sm:p-10! lg:p-16!">
                  <h2 className="h2 h2-lg">{t}</h2>
                  <p>{p}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="wrap sec mt-16! md:mt-24!">
          <SecHead
            title="What We Do"
            
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 min-[1101px]:grid-cols-3">
            {services.map((c) => (
              <ServiceCard
                className="gborder-new bg-transparent!"
                key={c.t}
                {...c}
                p={aboutServiceDescriptions[c.t] ?? c.p}
                bullets={undefined}
              />
            ))}
            <StatementCard 
             className="col-span-1 h-auto! md:col-span-2 lg:col-span-1"
              heading="Unified Communications"
              headingClassName="text-[30px] leading-[1.15] max-md:text-[26px] max-md:leading-[32px]"
              description="IP telephony, video conferencing and collaboration on Cisco, Avaya, Poly and Grandstream, planned together with the network they run on."
              descriptionClassName="text-[18px]! leading-[28px]!"
              ctaHref="/services/unified-communications"
              ctaLabel="Explore Unified Communications"
            >
              <ul className="grid gap-3 text-[16px] leading-[24px] text-white/85">
                {[
                  "IP telephony and PBX for single offices to multi-branch sites",
                  "Meeting-room video, headsets and collaboration devices",
                  "Contact center solutions for customer-facing teams",
                  "Voice and video quality designed into your network",
                ].map((item) => (
                  <li className="flex gap-3" key={item}>
                    <span aria-hidden className="mt-[9px] size-1.5 shrink-0 rounded-full bg-white" />
                    {item}
                  </li>
                ))}
              </ul>
            </StatementCard>
          </div>
      </section>
      </div>

      <div className="relative overflow-x-clip mt-24 md:mt-40">
        <Glow className="bottom-[8%] -left-[150px] size-[600px]" />
        <CeoQuote title="Technology Should Empower People" showLeadershipLink wide slides />
      </div>

      <section className="wrap sec mt-32! max-w-6xl! md:mt-64!">
        <SecHead
          title="Recognized by Our Partners"
          sub="Recognition from Cisco and Fortinet, 2024 to 2026."
        />
        <SectionEyebrow center className="mb-4">
          2026 | INGRAM MICRO GULF x CISCO AWARDS NIGHT, PAKISTAN
        </SectionEyebrow>
        <div className="grid gap-4 lg:grid-cols-6">
          {awards2026.map((title, index) => (
            <div
              className={`card gborder-new interactive-award-card flex min-h-[140px] flex-col items-center justify-center px-6 py-7 text-center ${index < 3 ? "lg:col-span-2" : "lg:col-span-3"} ${index === 0 ? "is-active" : ""}`}
              key={title}
            >
              <h3 className="text-[20px] font-medium leading-[28px] tracking-tight">
                {title}
              </h3>
              <p className="mt-2 text-[15px] leading-5 text-white/70">
                2026 | Cisco
              </p>
            </div>
          ))}
        </div>
        <SectionEyebrow center className="mb-4 mt-10">
          2025 AND 2024
        </SectionEyebrow>
        <div className="grid gap-4 sm:grid-cols-2">
          {awards2025And2024.map(([title, year, partner]) => (
            <div
              className="card gborder-new flex min-h-[140px] flex-col items-center justify-center px-6 py-7 text-center"
              key={title}
            >
              <h3 className="text-[20px] font-medium leading-[28px] tracking-tight">
                {title}
              </h3>
              <p className="mt-2 text-[15px] leading-5 text-white/70">
                {year} | {partner}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <Btn href="/awards" v="p" >
            Explore All Awards
          </Btn>
        </div>
      </section>
      <CtaPanel
        title="Let’s Build Something That Lasts"
        text="Whether you need one service or the full range, start a conversation with our solutions team."
        label="Start a Conversation"
      />
    </main>
  );
}
