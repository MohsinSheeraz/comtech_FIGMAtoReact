import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata } from "@/lib/page-seo";
import { Btn } from "@/components/Button";
import { CtaPanel } from "@/components/CtaPanel";
import { Hero } from "@/components/Hero";
import { HowWeWork } from "@/components/HowWeWork";
import { PageGlows } from "@/components/Glow";
import { StackedFaq } from "@/components/Stackedfaq";
import { SecHead } from "@/components/SecHead";
import { Stats } from "@/components/Stats";
import { NumberedCards } from "@/components/NumberedCards";
import { GlowCard, Underline } from "@/components/PartnersUI";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/industries/banking-and-finance", {
    alternates: {
      canonical: "https://comtech.net.pk/industries/banking-and-finance",
    },
  });
}

const stats: [string, string][] = [
  ["1000+", "Projects Delivered"],
  ["10+ Years", "In Operation"],
  // ["2 Documented", "Bank Deployments"],
  ["24/7", "Security Operations"],
];

const services = [
  {
    title: "Managed IT Services for Banks",
    text: "Managed IT services for banks keep core systems, branches and back offices running, with a single team responsible when something fails. Bank IT support that does not depend on who is on shift.",
    bullets: [
      "24/7 monitoring and incident response",
      "Bank IT solutions planning and IT consulting for banking operations",
      "Asset lifecycle management, licensing and after-sales support",
    ],
  },
  {
    title: "Cybersecurity for Banking",
    text: "Cybersecurity for banks is a daily discipline, not an annual audit. Comtech Associates builds and runs banking cyber security around the threats financial institutions actually face, with information security for banks designed in from the start.",
    bullets: [
      "Next-generation firewalls and Fortinet-based network protection",
      "24/7 security operations monitoring",
      "Cybersecurity solutions for banks, from endpoint to email to the network edge",
      "Security assessments and compliance-aligned hardening",
      "Designs that support applicable State Bank of Pakistan (SBP) information security and resilience requirements",
    ],
  },
  {
    title: "Bank Data Center and Disaster Recovery",
    text: "A bank data center has to be fast, resilient and recoverable. Comtech Associates designs, migrates and supports data center environments on Cisco, HPE, Dell and Huawei platforms, with backup and disaster recovery planned before it is needed.",
    bullets: [
      "Cisco ACI data center design and deployment",
      "Disaster recovery network migration",
      "Hybrid cloud connectivity for banking workloads",
    ],
  },
  {
    title: "Branch Networks and Secure SD-WAN",
    text: "Every branch should behave like part of one network. Comtech Associates connects branches over encrypted, centrally managed links.",
    bullets: [
      "Fortinet Secure SD-WAN across branch locations",
      "Branch switching, wireless and banking IT systems integration",
      "Centralized visibility across every site",
    ],
  },
];

const deployments = [
  {
    title: "Samba Bank",
    logo: "/images/sambabankLogo.png",
    text: "Comtech Associates delivered a Pan-Pakistan SD-WAN connecting Samba Bank’s ATM network across petrol-pump locations, with secure, centrally managed connectivity.",
    cta: { label: "View Case Study", href: "/case-study/samba-bank" },
  },
  {
    title: "Karwan-e-Hayat",
    logo: "/images/karwanehayatLogo.png",
    text: "Comtech Associates built the full network infrastructure for Karwan-e-Hayat, taking a bare facility to a working, supported network, and continues to provide after-sales support.",
    cta: { label: "View Case Study", href: "/case-study/karwan-e-hayat" },
  },
];

const steps: [string, string, string][] = [
  [
    "01",
    "Assess",
    "We map your network, systems and security posture before anything is proposed.",
  ],
  [
    "02",
    "Design",
    "Architecture built around your uptime targets and compliance requirements.",
  ],
  [
    "03",
    "Deploy",
    "Staged rollouts planned around live operations, with recovery paths ready.",
  ],
  [
    "04",
    "Support",
    "Ongoing monitoring, managed IT and security operations after go-live.",
  ],
];

const why = [
  {
    title: "One Team, Branch to Data Center",
    text: "Networking, security, and data center under one accountable partner.",
  },
  {
    title: "Multi-Vendor Platforms",
    text: "Cisco, Fortinet, HPE, Dell and Huawei, selected to fit each banking workload.",
  },
  {
    title: "Security That Keeps Watching",
    text: "A 24/7 SOC covering the environment after go-live.",
  },
  {
    title: "Support Close to the Branch",
    text: "Experienced engineers and managed support for multi-branch networks.",
  },
];

const faq: [string, string][] = [
  [
    "What IT services does Comtech Associates provide for banks?",
    "Managed IT, cybersecurity, data center and disaster recovery, and branch networking, delivered by one team, from day-to-day IT support to large infrastructure projects.",
  ],
  [
    "How does Comtech Associates approach cybersecurity in banking?",
    "As an ongoing operation: firewalls and endpoint protection, 24/7 monitoring and security assessments, designed around banking threats and compliance needs.",
  ],
  [
    "Can Comtech Associates migrate a bank data center without disrupting operations?",
    "Migrations are staged and planned around live operations, with disaster recovery in place first. Comtech Associates develops migration plans around live operations and recovery requirements.",
  ],
  [
    "Can Comtech Associates connect and secure our branch network?",
    "Yes. Fortinet Secure SD-WAN links branches over encrypted, centrally managed connections, as deployed for Karakoram Bank.",
  ],
  // [
  //   "Does Comtech Associates provide ongoing support after a project ends?",
  //   "Yes. Managed IT, monitoring, and after-sales support continue after go-live.",
  // ],
];

const related = [
  {
    title: "Cybersecurity",
    text: "Managed security, SOC monitoring and compliance-aligned protection.",
    href: "/services/cyber-security",
  },
  {
    title: "Data Center & Cloud Solutions",
    text: "Design, migration, and disaster recovery for critical banking workloads.",
    href: "/services/data-center",
  },
  {
    title: "Network & IT Infrastructure",
    text: "Branch connectivity, switching, and wireless built for always-on operations.",
    href: "/services/networking-it-infrastructure",
  },
];

const frameBg =
  "linear-gradient(180deg, transparent 8.06%, rgba(69, 22, 187, 0.42) 43.03%, #040404 80.62%)";

const bandB =
  "linear-gradient(179.11deg, rgba(4, 4, 4, 0) 10.61%, rgba(69, 22, 187, 0.36) 53.31%, rgba(4, 4, 4, 0) 99.23%)";

const H2 = "text-[46px] font-medium leading-[54px] tracking-tighter";

export default function BankingAndFinance() {
  return (
    <main>
      <PageGlows variant="inner" />
      <Hero
        logos={false}
        title={
          <>Mission-Critical IT for Banking,{" "}
          <br />
          Without the Maintenance Window
          </>
        }
        text="Comtech Associates delivers IT services for banking: networking, cybersecurity, data center and managed IT support for institutions where uptime and compliance are not optional."
        primary="Request a Banking IT Consultation"
        // secondary="Explore our Services"
      />

      <Stats items={stats} interactive />

      <div
        className="relative isolate mx-auto mt-16 w-[94%] max-w-[1764px] rounded-[40px] pb-16 max-sm:mt-8 max-sm:pb-0"
        style={{ background: frameBg }}
      >
        <section className="wrap sec">
          <SecHead
            title="Banking IT, Handled End to End"
            sub="One accountable IT provider for banking, from the branch network to the data center."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:gap-[28px]">
            {services.map((service) => (
              <GlowCard key={service.title} className="h-full">
                <h3 className="text-[26px] font-normal leading-[31px] text-white">
                  {service.title}
                </h3>
                <Underline className="mt-[20px]" />
                <p className="mt-[21px] text-[18px] leading-[31px] text-white">
                  {service.text}
                </p>
                <ul className="mt-5 space-y-2 text-[17px] leading-[28px] text-white/90">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="relative pl-5">
                      <span className="absolute left-0 top-[10px] size-2 rounded-full bg-[#7C58E6]" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </GlowCard>
            ))}
          </div>
        </section>

        <section className="wrap sec">
          <SecHead
            title="Proven in Enterprise Banking"
            sub="Featured mission-critical infrastructure deployments delivered by Comtech Associates for leading financial institutions."
          />
          <div className="grid gap-x-6 gap-y-14 pt-12 md:grid-cols-2 lg:gap-x-[28px]">
            {deployments.map((deployment) => (
              <div key={deployment.title} className="relative h-full">
                <span className="absolute -top-9 right-10 z-10 grid size-[88px] place-items-center rounded-full bg-white shadow-[0_8px_24px_rgba(0,0,0,0.45)] sm:size-[96px]">
                  <Image
                    src={deployment.logo}
                    alt={`${deployment.title} logo`}
                    width={64}
                    height={64}
                    className="h-auto max-h-[60px] w-auto max-w-[60px] object-contain"
                  />
                </span>
              <GlowCard className="h-full">
                <h3 className="pr-20 text-[26px] font-normal leading-[31px] text-white sm:pr-24">
                  {deployment.title}
                </h3>
                <Underline className="mt-[20px]" />
                <p className="mt-[21px] text-[18px] leading-[31px] text-white">
                  {deployment.text}
                </p>
                {deployment.cta && (
                  <div className="mt-7">
                    <Btn v="o" href={deployment.cta.href}>
                      {deployment.cta.label}
                    </Btn>
                  </div>
                )}
              </GlowCard>
              </div>
            ))}
          </div>
        </section>

        <section className="wrap sec">
          <SecHead title="How We Keep Your Bank Secure and Stable" />
          <HowWeWork steps={steps} />
        </section>

        <section className="wrap sec">
          <SecHead
            title="Built Around the Standards Banks Answer To"
            sub="Delivery practices are aligned to PCI DSS requirements and applied to the frameworks your institution reports against."
          />
        </section>

        <section className="wrap sec">
          <SecHead
            title="Why Banks Choose Comtech Associates"
            sub="When uptime and compliance aren't optional, you need one team accountable for the whole stack."
          />
          <NumberedCards items={why} />
        </section>
      </div>

      <div
        className="relative isolate mx-auto mt-5 mb-20 w-[94%] max-w-[1764px] rounded-[40px] max-sm:mt-0 max-sm:mb-0"
        style={{ background: bandB }}
      >
        <section className="wrap max-sm:py-8!">
          <StackedFaq
            items={faq}
            head={
              <>
                <h2 className={H2}>
                  Banking IT, Straight{" "}
                  <br />
                  Answers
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

      <section className="wrap sec">
        <SecHead title="You Might Also Need" />
        <div className="grid gap-6 md:grid-cols-3 lg:gap-[28px]">
          {related.map((item) => (
            <GlowCard key={item.title} className="h-full">
              <div className="flex h-full flex-col">
                <h3 className="text-[26px] font-normal leading-[31px] text-white">
                  {item.title}
                </h3>
                <Underline className="mt-[20px]" />
                <p className="mt-[21px] flex-1 text-[18px] leading-[31px] text-white">
                  {item.text}
                </p>
                <div className="mt-7">
                  <Btn v="o" href={item.href}>
                    Read More
                  </Btn>
                </div>
              </div>
            </GlowCard>
          ))}
        </div>
      </section>

      <CtaPanel
        title="Let’s Strengthen Your Bank’s IT Foundation"
        text="Tell us about your branches, core systems and recovery targets, and we will map your network, security and data center before anything is proposed."
        label="Discuss My Bank's Infrastructure"
      />
    </main>
  );
}
