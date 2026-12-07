import type { Metadata } from "next";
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
  return pageMetadata("/industries/enterprise", {
    alternates: { canonical: "https://comtech.net.pk/industries/enterprise" },
  });
}

const stats: [string, string][] = [
  ["1000+", "Projects Delivered"],
  ["10+ Years", "In Operation"],
  ["24/7", "Security Operations"],
  ["4 Cities", "Nationwide"],
];

const services = [
  {
    title: "Enterprise IT Management and Support",
    text: "Enterprise IT management from a single team: helpdesk, desktop support, asset lifecycle, and monitoring, with clear service levels across every site.",
  },
  {
    title: "Enterprise Networking",
    text: "Enterprise networking services that keep every office and branch on the same design, from switching, routing and wireless to secure SD-WAN links between sites, built on Cisco, Huawei, HPE Aruba, H3C and Fortinet.",
  },
  {
    title: "Enterprise Cybersecurity",
    text: "Enterprise cyber security solutions applied the same way everywhere: next-generation firewalls, endpoint and email protection, web filtering and 24/7 monitoring, so no branch is the weak link.",
  },
  {
    title: "Enterprise Data Center",
    text: "Enterprise data center solutions for core systems: servers and storage, backup and disaster recovery, and migration on Cisco, HPE, Dell and Huawei platforms, with security built in from the start.",
  },
];

const breaks = [
  {
    title: "Too Many Vendors",
    text: "Several suppliers and contracts, with nobody owning the gaps between them.",
  },
  {
    title: "Inconsistent Sites",
    text: "Headquarters is locked down while a regional branch is not.",
  },
  {
    title: "No Single View",
    text: "No clear picture of what is running, where, or who is responsible when it stops.",
  },
];

const steps: [string, string, string][] = [
  [
    "01",
    "We Inventory",
    "What you have, where it is, and who is responsible for it.",
  ],
  [
    "02",
    "We Standardize",
    "One design and one security baseline across every site.",
  ],
  ["03", "We Consolidate", "Fewer vendors, fewer contracts, fewer gaps."],
  [
    "04",
    "We Run It",
    "Managed support and monitoring, with reporting you can read.",
  ],
];

const why = [
  {
    title: "One Accountable Team",
    text: "Networking, security, data center, and managed IT, without the finger-pointing.",
  },
  {
    title: "Same Standard Everywhere",
    text: "Every branch gets the security and support headquarters gets.",
  },
  {
    title: "Multi-Vendor Expertise",
    text: "15 technology partners, with platforms chosen to fit each requirement.",
  },
  {
    title: "Support After Go-Live",
    text: "Maintenance, licensing, warranty and technical support continue after deployment.",
  },
];

const faq: [string, string][] = [
  [
    "What does Comtech Associates' enterprise IT service cover?",
    "Networking, cybersecurity, data center, and managed IT support, delivered by one team across all your sites.",
  ],
  [
    "Can you take over IT from several existing vendors?",
    "Yes. Comtech Associates inventories what is in place, standardizes it, and consolidates where it makes sense, rather than replacing everything at once.",
  ],
  [
    "How do you keep security consistent across branches?",
    "One baseline, applied everywhere, and monitored from one 24/7 operations team.",
  ],
  [
    "Do you work alongside our in-house IT team?",
    "Yes. Many organizations keep a core team and add Comtech Associates for coverage, specialist work, or after-hours support.",
  ],
];

const related = [
  {
    title: "Data Center & Cloud Solutions",
    text: "Core infrastructure, migration, and disaster recovery.",
    href: "/services/data-center",
  },
  {
    title: "Cybersecurity",
    text: "Enterprise security controls, SOC monitoring, and incident protection.",
    href: "/services/cyber-security",
  },
  {
    title: "Network & IT Infrastructure",
    text: "One secure network design across offices and branches.",
    href: "/services/networking-it-infrastructure",
  },
];

const frameBg =
  "linear-gradient(180deg, transparent 8.06%, rgba(69, 22, 187, 0.42) 43.03%, #040404 80.62%)";
const bandB =
  "linear-gradient(179.11deg, rgba(4, 4, 4, 0) 10.61%, rgba(69, 22, 187, 0.36) 53.31%, rgba(4, 4, 4, 0) 99.23%)";
const H2 = "text-[46px] font-medium leading-[54px] tracking-tighter";

export default function Enterprise() {
  return (
    <main>
      <PageGlows variant="inner" />
      <Hero
        logos={false}
        eyebrow="Enterprise"
        title={
          <>
            One Standard for Every Department,
            <br />
            Site, and System
          </>
        }
        text="Comtech Associates delivers enterprise IT services for large, multi-site organizations:
              networking, security and data center under one accountable team, with enterprise IT support that stays consistent from headquarters to every branch."
        primary="Request an Enterprise IT Consultation"
        // secondary="Explore our Services"
      />
      {/* <Stats items={stats} interactive /> */}

      <div
        className="relative isolate mx-auto mt-16 w-[94%] max-w-[1764px] rounded-[40px] pb-16"
        style={{ background: frameBg }}
      >
        <section className="wrap sec">
          <SecHead
            title="Where Enterprise IT Usually Breaks"
            sub="Three problems appear again and again in large organizations."
          />
          <div className="grid gap-6 md:grid-cols-3 lg:gap-[28px]">
            {breaks.map((item) => (
              <GlowCard key={item.title} className="h-full">
                <h3 className="text-[26px] font-normal leading-[31px] text-white">
                  {item.title}
                </h3>
                <Underline className="mt-[20px]" />
                <p className="mt-[21px] text-[18px] leading-[31px] text-white">
                  {item.text}
                </p>
              </GlowCard>
            ))}
          </div>
        </section>

        <section className="wrap sec mt-16!">
          <SecHead title="What We Run for Enterprise" />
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
              </GlowCard>
            ))}
          </div>
        </section>

        <section className="wrap sec my-28!">
          <SecHead
            eyebrow="Scale"
            title="Scale We Have Already Run"
            sub="250+ projects delivered over 10+ years, including large multi-site work for leading financial institutions."
          />
          <div className="two">
            <div className="flex flex-col">
              <h2 className="h2 text-[34px]! leading-[44px]! tracking-tighter!">
                BankIslami
              </h2>
              <p className="text-[18px]! leading-[31px]! font-normal! tracking-tighter!">
                Comtech Associates delivered a Cisco ACI data center deployment
                paired with a disaster recovery network migration.
              </p>
              {/* <div className="mt-auto">
              <Btn v="o" href="/partners">
                See All Technology Partnerships
              </Btn>
            </div> */}
            </div>

            <i />

            <div className="flex flex-col min-[1101px]:ml-10">
              <h2 className="h2 text-[34px]! leading-[44px]! tracking-tighter!">
                Karakoram Bank (KCBL)
              </h2>
              <p className="text-[18px]! leading-[31px]! font-normal! tracking-tighter!">
                Comtech Associates deployed Fortinet Secure SD-WAN across branch
                locations, linking sites over encrypted, centrally managed
                connections.
              </p>
              {/* <div className="mt-auto">
              <Btn v="o" href="/contact-us">
                Connect With Us
              </Btn>
            </div> */}
            </div>
          </div>
        </section>

        <section className="wrap sec mt-16!">
          <SecHead title="How We Take Over Complex Environments" />
          <HowWeWork steps={steps} />
        </section>

        <section className="wrap sec mt-16!">
          <SecHead title="Why Enterprises Choose Comtech Associates" />
          <NumberedCards items={why} />
        </section>
      </div>

      <div
        className="relative isolate mx-auto mt-16 w-[94%] max-w-[1764px] rounded-[40px]"
        style={{ background: bandB }}
      >
        <section className="wrap">
          <StackedFaq
            items={faq}
            head={
              <>
                <h2 className={H2}>Straight Answers</h2>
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
        title="Ready to Put Your Whole IT Estate on One Standard?"
        text="Tell us how many sites and vendors you run today, and we will show where they differ and what to standardize first."
        label="Standardize My IT Estate"
      />
    </main>
  );
}
