import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/page-seo";
import { Btn } from "@/components/Button";
import { CtaPanel } from "@/components/CtaPanel";
import { Hero } from "@/components/Hero";
import { PageGlows } from "@/components/Glow";
import { StackedFaq } from "@/components/Stackedfaq";
import { SecHead } from "@/components/SecHead";
import { Stats } from "@/components/Stats";
import { NumberedCards } from "@/components/NumberedCards";
import { GlowCard, Underline } from "@/components/PartnersUI";
import Image from "next/image";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/industries", {
    alternates: { canonical: "https://comtech.net.pk/industries" },
  });
}

const stats: [string, string][] = [
  ["10+ Years", "In Operation"],
  ["1000+", "Projects Delivered"],
  ["6 Sectors", "Served"],
  ["24/7", "Security Operations Support"],
];
const ourClients: [string, string, string, string, string, string][] = [
  [
    "BankIslami Pakistan Limited",
    "Cisco ACI Fabric for the Disaster Recovery Network",
    "Comtech Associates deployed and operationalized a Cisco ACI fabric for the bank’s disaster recovery network, migrating Layer 2 and Layer 3 connectivity for the DR site’s servers, chassis and service devices. A full DR drill run on Cisco ACI confirmed the new infrastructure was ready.",
    "View Case Study",
    "/case-study/bankislami",
    "/images/bankIslamiLogo.png",
  ],
  [
    "Samba Bank",
    "Pan-Pakistan SD-WAN for a Distributed ATM Network",
    "Comtech Associates delivered an SD-WAN connecting Samba Bank’s ATMs at Aramco petrol pumps across the country. The bank manages a geographically distributed ATM estate with consistent connectivity, stronger performance and centralized control.",
    "View Case Study",
    "/case-study/samba-bank",
    "/images/sambabankLogo.png",
  ],
  [
    "Karwan-e-Hayat",
    "A Complete Network, Built From the Ground Up",
    "Comtech Associates built the full network infrastructure for Karwan-e-Hayat, taking a bare facility to a working, supported network, and continues to provide after-sales support.",
    "View Case Study",
    "/case-study/karwan-e-hayat",
    "/images/karwanehayatLogo.png",
  ],
];
const sectors = [
  {
    title: "Banking & Financial Services",
    slug: "banking-and-finance",
    text: "Mission-critical infrastructure, branch connectivity and disaster recovery for institutions where uptime and compliance are not optional.",
  },
  {
    title: "Healthcare",
    slug: "healthcare",
    text: "Always-on systems that protect patient data and support clinical operations, with servers, storage, HCI and disaster recovery.",
  },
  {
    title: "Government & Public Sector",
    slug: "government-public-sector",
    text: "Secure, standards-aligned infrastructure for the scale and accountability public sector work demands.",
  },
  {
    title: "Education",
    slug: "education",
    text: "Reliable campus-wide connectivity and IT support for classrooms, labs and administration.",
  },
  {
    title: "Telecommunications",
    slug: "telecom",
    text: "We offer carrier-grade networking and infrastructure support for operators and ISPs.",
  },
  {
    title: "Enterprise",
    slug: "enterprise",
    text: "Multi-site networking, security and data center under one accountable team.",
  },
];

const demands: [string, string][] = [
  [
    "Banking",
    "zero tolerance for downtime and audit gaps. We lead with Cisco ACI data centers, Fortinet Secure SD-WAN, and managed security.",
  ],
  [
    "Healthcare",
    "patient data that stays private and systems that stay up. We lead with disaster recovery, data protection, and compliance-aligned security.",
  ],
  [
    "Government",
    "standards, scale, and accountability. We lead with secure communications, firewalls, and standards-aligned infrastructure.",
  ],
  [
    "Education",
    "coverage across every block, hostel, and lab. We lead with campus-wide Wi-Fi 6, switching, and ongoing IT support.",
  ],
  [
    "Telecom",
    "continuity at carrier scale. We lead with carrier-grade routing, optical and GPON backbone, and 24/7 support.",
  ],
  [
    "Enterprise",
    "many departments, one standard. We lead with enterprise IT management, security, and data center infrastructure.",
  ],
];

const sectorBenefits: [string, string][] = [
  [
    "One Accountable Team",
    "Networking, security, data center and managed IT coordinated by one partner.",
  ],
  [
    "Multi-Vendor Expertise",
    "Cisco, Fortinet, Huawei, HPE, Dell and other leading platforms.",
  ],
  [
    "Compliance-Aligned Practices",
    "Delivery built around the standards each sector answers to.",
  ],
  [
    "Support After Go-Live",
    "Maintenance, licensing, warranty and technical support.",
  ],
];

const provenDeployments: {
  title: string;
  category: string;
  text: string;
  visual: string;
  href?: string;
}[] = [
  {
    title: "BankIslami",
    category: "BANKING · DATA CENTER",
    text: "Comtech Associates delivered a Cisco ACI data center deployment paired with a disaster recovery network migration.",
    visual: "from-[#251544] via-[#121324] to-[#08090d]",
    href: "/case-study/bankislami",
  },
  {
    title: "Karakoram Bank (KCBL)",
    category: "BANKING · SECURE SD-WAN",
    text: "Comtech Associates deployed Fortinet Secure SD-WAN across branch locations, linking sites over encrypted, centrally managed connections.",
    visual: "from-[#172247] via-[#111522] to-[#08090d]",
  },
  {
    title: "University Campus",
    category: "EDUCATION · CAMPUS NETWORK",
    text: "Comtech Associates deployed Huawei switching and Wi-Fi 6 access points across a major university campus, delivering secure connectivity to more than 5,000 students and faculty.",
    visual: "from-[#15302f] via-[#101b20] to-[#08090d]",
  },
];

const why = [
  {
    title: "One Team, the Whole Stack",
    text: "Networking, security, data center, and managed IT from one accountable team, not four vendors pointing at each other.",
  },
  {
    title: "Compliance-Aligned Practices",
    text: "Delivery requirements, matched to what your sector answers to.",
    // text: "Delivery built around ISO 27001, PCI DSS, HIPAA, and GDPR requirements, matched to what your sector answers to.",
  },
  {
    title: "24/7 Security Operations",
    text: "A round-the-clock SOC watching the environment after go-live, not just at handover.",
  },
  // {
  //   title: "Present in Four Cities",
  //   text: "Karachi, Islamabad, Lahore, and Quetta, so multi-site organizations get local engineers.",
  // },
];

// TODO: answers 2-4 were not in the design; drafted from existing site copy, replace with final copy.
const faq: [string, string][] = [
  [
    "Which industries does Comtech Associates serve?",
    "Banking and finance, telecom, healthcare, government, education and large enterprises.",
  ],
  [
    "Does Comtech Associates have documented project experience in each sector?",
    "We have documented deployments in banking and education. For other sectors we apply the same enterprise infrastructure disciplines, and sector pages say so plainly.",
  ],
  [
    "Can you support multi-site organizations?",
    "Yes. We deliver consistent design, security and support across every location.",
  ],
  [
    "How do I start?",
    "Talk to our solutions team. We begin with a review of your environment before anything is proposed.",
  ],
];

const frameBg =
  "linear-gradient(180deg, transparent 8.06%, rgba(69, 22, 187, 0.42) 43.03%, #040404 80.62%)";

const bandB =
  "linear-gradient(179.11deg, rgba(4, 4, 4, 0) 10.61%, rgba(69, 22, 187, 0.36) 53.31%, rgba(4, 4, 4, 0) 99.23%)";

const H2 = "text-[46px] font-medium leading-[54px] tracking-tighter";

const Dot = ({ left }: { left: string }) => (
  <span
    aria-hidden
    className="absolute top-1/2 hidden size-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full min-[1101px]:flex"
    style={{ left, background: "rgba(124,88,230,0.45)" }}
  >
    <span className="size-[13px] rounded-full bg-[#7C58E6]" />
  </span>
);

export default function Industries() {
  return (
    <main>
      <PageGlows variant="inner" />
      <Hero
        logos={false}
        title={
          <>
            Enterprise IT for Industries{" "}
            <br />
            Where Uptime Matters
          </>
        }
        text="Comtech Associates designs, secures and supports IT infrastructure for banking, healthcare, government, education, telecom and large enterprises."
        primary="Find Your Sector"
        primaryHref="#sectors"
      />

      <Stats items={stats} interactive />

      {/* gradient frame: sectors + what each sector demands + why */}
      <div
        className="relative isolate mx-auto mt-16 w-[94%] max-w-[1764px] rounded-[40px] pb-16"
        style={{ background: frameBg }}
      >
        <section id="sectors" className="wrap sec scroll-mt-28">
          <SecHead
            title={<>Sectors We Serve</>}
            sub="Each sector page covers the services, standards and delivery approach for that industry. Whole cards are clickable."
          />
          <div className="grid gap-6 md:grid-cols-3 min-[1101px]:grid-cols-3 lg:gap-x-[33px] lg:gap-y-[28px]">
            {sectors.map((s) => (
              <GlowCard key={s.slug} className="h-full">
                <div className="flex h-full flex-col">
                  <h3 className="text-[26px] font-normal leading-[31px] text-white">
                    {s.title}
                  </h3>
                  <Underline className="mt-[20px]" />
                  <p className="mt-[21px] flex-1 text-[18px] leading-[31px] text-white">
                    {s.text}
                  </p>
                  <div className="mt-7">
                    <Btn v="o" href={`/industries/${s.slug}`}>
                      Read More
                    </Btn>
                  </div>
                </div>
              </GlowCard>
            ))}
          </div>
        </section>

        <section className="wrap sec mt-16!">
          <SecHead
            title="What Each Sector Demands, and What We Lead With"
            sub="Same engineering team. A different starting point for every conversation."
          />
          <div className="relative grid gap-12 min-[1101px]:grid-cols-3 min-[1101px]:gap-y-0">
            <span
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-1/3 hidden w-[2px] -translate-x-1/2 bg-[#6739DD] min-[1101px]:block"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-2/3 hidden w-[2px] -translate-x-1/2 bg-[#6739DD] min-[1101px]:block"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-[2px] -translate-y-1/2 bg-[#6739DD]/70 min-[1101px]:block"
            />
            <Dot left="33.3333%" />
            <Dot left="66.6667%" />
            {demands.map(([t, p]) => (
              <div
                key={t}
                className="px-4 text-center min-[1101px]:px-10 min-[1101px]:py-14"
              >
                <h3 className="text-[26px] font-normal leading-[34px] tracking-tighter text-white lg:text-[30px] lg:leading-[38px]">
                  {t}
                </h3>
                <p className="mx-auto mt-5 max-w-[360px] text-[16px] leading-[28px] tracking-tighter lg:text-[18px] lg:leading-[31px]">
                  {p}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="wrap sec mt-12!">
          <SecHead
            eyebrow="WHAT EVERY SECTOR GETS"
            title="What Every Sector Gets"
            className="mb-10!"
          />
          <div className="grid gap-4 md:grid-cols-2">
            {sectorBenefits.map(([title, text], index) => (
              <article
                key={title}
                className="group relative overflow-hidden rounded-[26px] border border-white/10 bg-[#0b0a0f]/85 p-6 transition duration-300 hover:-translate-y-1 hover:border-[#7950e2]/60 sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-12 size-40 rounded-full bg-[#6739DD]/10 blur-3xl transition group-hover:bg-[#6739DD]/20"
                />
                <div className="relative flex items-start gap-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-[#7950e2]/40 bg-[#6739DD]/10 text-[13px] font-medium tracking-wide text-[#c4adff]">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="text-[21px] font-medium leading-[28px] tracking-tight text-white sm:text-[23px]">
                      {title}
                    </h3>
                    <p className="mt-3 max-w-[560px] text-[16px] leading-[27px] text-white/70">
                      {text}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

           <section className="wrap sec my-32!">
        <SecHead
          className="mb-4!"
          eyebrow="PROVEN DELIVERY"
          title={
            <>Proven Delivery</>
          }
          sub="Featured deployments delivered by Comtech Associates."
        />
        <div className="mx-auto ">
          <div className="mx-auto grid grid-cols-1 gap-x-5 gap-y-16 px-5 pb-5 pt-14 lg:grid-cols-2">
            {ourClients.map(([title, subtitle, text, cta, href, logo], index) => (
              <div
                className={`gborder-new card relative flex h-full flex-col p-8 min-[1101px]:p-10 ${index === 0 ? "f" : ""} ${
                  ourClients.length % 2 === 1 && index === ourClients.length - 1
                    ? "lg:col-span-2 lg:w-1/2 lg:justify-self-center"
                    : ""
                }`}
                key={title}
              >
                <span className="absolute -top-9 right-8 z-10 grid size-[88px] place-items-center rounded-full bg-white shadow-[0_8px_24px_rgba(0,0,0,0.45)] sm:size-[96px]">
                  <Image
                    src={logo}
                    alt={`${title} logo`}
                    width={64}
                    height={64}
                    className="h-auto max-h-[60px] w-auto max-w-[60px] object-contain"
                  />
                </span>
                <h3 className="h3 pr-16 sm:pr-20">{title}</h3>
                {subtitle && (
                  <p className="mt-2 text-[18px] leading-[28px] tracking-tighter text-white/90">
                    {subtitle}
                  </p>
                )}
                <p className="mt-4 text-[18px] leading-[27px] tracking-tighter text-white/75">
                  {text}
                </p>
                {cta && (
                  <div className="mt-auto pt-8">
                    <Btn href={href}>{cta}</Btn>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>


        {/* <section className="wrap sec mt-12!">
          <SecHead
            eyebrow="PROVEN DELIVERY"
            title="Proven Delivery"
            sub="Featured deployments delivered by Comtech Associates."
            className="mb-10!"
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {provenDeployments.map((deployment, index) => {
              const cardClassName = `flex h-full flex-col overflow-hidden rounded-[28px] border bg-[#09090d] ${
                deployment.href
                  ? "group border-white/10 transition duration-300 hover:-translate-y-1 hover:border-[#7950e2]/70 hover:shadow-[0_20px_60px_rgba(74,38,150,0.18)]"
                  : "border-white/10"
              }`;
              const cardContent = (
                <>
                  <div
                    aria-hidden="true"
                    className={`relative flex h-[154px] items-end overflow-hidden bg-gradient-to-br ${deployment.visual} p-6`}
                  >
                    <span className="absolute -right-3 -top-10 text-[150px] font-semibold leading-none tracking-tighter text-white/[0.045] transition-transform duration-500 group-hover:scale-105">
                      0{index + 1}
                    </span>
                    <span className="absolute -right-8 -top-9 size-40 rounded-full border border-white/[0.08]" />
                    <span className="absolute -right-1 top-8 size-24 rounded-full border border-white/[0.08]" />
                    <span className="absolute inset-0 bg-[linear-gradient(135deg,transparent_42%,rgba(255,255,255,0.035)_42.2%,transparent_42.6%,transparent_58%,rgba(255,255,255,0.025)_58.2%,transparent_58.6%)]" />
                    <span className="relative rounded-full border border-white/15 bg-black/25 px-3 py-1.5 text-[11px] font-medium tracking-[0.12em] text-white/75 backdrop-blur">
                      {deployment.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="text-[23px] font-medium leading-[30px] tracking-tight text-white">
                      {deployment.title}
                    </h3>
                    <p className="mt-3 flex-1 text-[16px] leading-[27px] text-white/70">
                      {deployment.text}
                    </p>
                    {deployment.href && (
                      <span className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-[#c4adff] transition-colors group-hover:text-white">
                        View Case Study <span aria-hidden="true">→</span>
                      </span>
                    )}
                  </div>
                </>
              );

              return deployment.href ? (
                <Link
                  key={deployment.title}
                  href={deployment.href}
                  aria-label={`View case study: ${deployment.title}`}
                  className={cardClassName}
                >
                  {cardContent}
                </Link>
              ) : (
                <article key={deployment.title} className={cardClassName}>
                  {cardContent}
                </article>
              );
            })}
          </div>
        </section> */}

        {/* <section className="wrap sec mt-16!">
          <SecHead
            title="Why Regulated Sectors Choose Comtech Associates"
            sub="When uptime and compliance aren’t optional, you need one team accountable for the whole stack."
          />
          <NumberedCards items={why} />
        </section> */}
      </div>

      {/* FAQ band */}
      <div
        className="relative isolate mx-auto w-[94%] max-w-[1764px] rounded-[40px]"
        style={{ background: bandB }}
      >
        <section className="wrap">
          <StackedFaq
            items={faq}
            head={
              <>
                <h2 className={H2}>
                  Industry Solutions,{" "}
                  <br />
                  Straight Answers
                </h2>
                <p className="mt-5">
                  Have questions? Our FAQ section has you covered with quick
                  answers to the most common inquiries.
                </p>
              </>
            }
          />
        </section>
      </div>

      <CtaPanel
        title="Every Sector Has Its Own Requirements"
        text="Tell us about your sector and priorities, and we will recommend the design and support model that fit how you operate."
        label="Discuss My Sector's Needs"
      />
    </main>
  );
}
