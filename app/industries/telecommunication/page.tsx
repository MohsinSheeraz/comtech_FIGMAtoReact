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
  return pageMetadata("/industries/telecommunication", {
    alternates: { canonical: "https://comtech.net.pk/industries/telecommunication" },
  });
}

const stats: [string, string][] = [
  ["24/7", "Support"],
  ["1000+", "Projects Delivered"],
  ["10+", "Years In Operation"],
  // ["5G-Ready", "Backbone Technology"],
];

const experience = [
  {
    title: "For Operators and ISPs: The Network",
    text: "Telecom infrastructure built to scale as subscribers and traffic grow. Comtech Associates works as a telecommunication infrastructure contractor for access, transport and core, using Huawei and Cisco carrier-grade lines.",
    bullets: [
      "GPON access networks for broadband expansion",
      "Optical transmission for long-haul and metro transport",
      "Enterprise and service provider routing for core and edge",
      "5G-ready backbone planning",
    ],
  },
  {
    title: "For Telecom Businesses: The IT",
    text: "Telecom IT services keep billing, support and corporate systems running behind the network, with managed IT and security for operations and offices.",
    bullets: [
      "Managed IT and 24/7 support for operations and offices",
      "Cybersecurity and security operations monitoring",
      "Wi-Fi, switching and campus networks for exchanges and corporate sites",
    ],
  },
  {
    title: "Data Center Solutions for Telecom",
    text: "Telecom workloads cannot tolerate gaps. Comtech Associates designs, migrates and supports data center environments for telecom platforms, with servers and storage, backup and disaster recovery built in.",
    bullets: [
      "Data center infrastructure on Cisco, HPE, Dell and Huawei platforms",
      "Core and edge data center switching",
      "Hybrid cloud connectivity for telecom platforms",
      "Disaster recovery planning and migration",
    ],
  },
];

const services = [
  {
    title: "Access",
    text: "Huawei GPON for broadband, plus enterprise Wi-Fi at the edge.",
  },
  {
    title: "Transport",
    text: "Huawei optical transmission and SFP-based fiber links.",
  },
  {
    title: "Core and Edge",
    text: "Huawei enterprise routing and Cisco service provider routing.",
  },
  {
    title: "Data Center and Security",
    text: "Cisco data center switching, HPE and Dell servers, next-generation firewalls and 24/7 monitoring.",
  },
];

const steps: [string, string, string][] = [
  [
    "01",
    "Map the Network",
    "Capacity, topology and growth plans before equipment is chosen.",
  ],
  ["02", "Design for Growth", "Architecture that scales without a redesign."],
  ["03", "Build and Cut Over", "Staged rollouts with fallback paths."],
  [
    "04",
    "Operate and Support",
    "Round-the-clock monitoring and responsive engineers.",
  ],
];

const why = [
  {
    title: "Network and IT, One Team",
    text: "The backbone and the business systems behind it, built by the same engineers.",
  },
  {
    title: "Carrier-Grade Technology",
    text: "Huawei and Cisco lines designed for service provider scale.",
  },
  {
    title: "Built for Growth",
    text: "Designs that expand with subscribers and traffic.",
  },
  {
    title: "Support After Go-Live",
    text: "Monitoring, maintenance and technical support after deployment.",
  },
];

const faq: [string, string][] = [
  [
    "What does Comtech Associates build for telecom?",
    "Access, transport, routing and data center infrastructure on carrier-grade Huawei and Cisco technology, plus the IT and security that run the business.",
  ],
  [
    "Does Comtech Associates work with ISPs and operators, or only enterprises?",
    "Both. Comtech Associates provides backbone infrastructure for operators and ISPs, and IT services for telecom businesses.",
  ],
  [
    "Can Comtech Associates help plan a 5G-ready network?",
    "Comtech Associates deploys Huawei enterprise routing, optical transmission and GPON technology that supports broadband expansion and 5G readiness.",
  ],
  [
    "Can you migrate our data center without risking live services?",
    "Migrations are staged with fallback paths and disaster recovery planned first.",
  ],
  [
    "Does Comtech Associates provide 24/7 support for telecom environments?",
    "Yes. Round-the-clock support and security monitoring continue after go-live.",
  ],
];

const related = [
  {
    title: "Network & IT Infrastructure",
    text: "Routing, switching and wireless for sites and exchanges.",
    href: "/services/networking-it-infrastructure",
  },
  {
    title: "Data Center & Cloud Solutions",
    text: "Design, migration and disaster recovery for telecom platforms.",
    href: "/services/data-center",
  },
  {
    title: "Cybersecurity",
    text: "24/7 monitoring for network and corporate systems.",
    href: "/services/cyber-security",
  },
];

const frameBg =
  "linear-gradient(180deg, transparent 8.06%, rgba(69, 22, 187, 0.42) 43.03%, #040404 80.62%)";
const bandB =
  "linear-gradient(179.11deg, rgba(4, 4, 4, 0) 10.61%, rgba(69, 22, 187, 0.36) 53.31%, rgba(4, 4, 4, 0) 99.23%)";
const H2 = "text-[46px] font-medium leading-[54px] tracking-tighter";

export default function Telecom() {
  return (
    <main>
      <PageGlows variant="inner" />
      <Hero
        logos={false}
        eyebrow="TELECOMMUNICATIONS"
        title="The Backbone Behind Every Connection"
        text="Comtech Associates delivers telecom infrastructure services and telecom IT solutions: access, transport, routing and data center for operators, ISPs and telecom businesses that cannot afford a dropped connection."
        primary="Request a Telecom Infrastructure Consultation"
        // secondary="Explore our Services"
      />

      <Stats items={stats} interactive />

      <div
        className="relative isolate mx-auto mt-16 w-[94%] max-w-[1764px] rounded-[40px] pb-16 max-sm:mt-8 max-sm:pb-0"
        style={{ background: frameBg }}
      >
        <section className="wrap sec">
          <SecHead
            eyebrow="TWO SIDES OF TELECOM"
            title="Two Sides of Telecom, One Engineering Team"
            sub="A telecom company needs a network that carries traffic and IT that runs the business around it. Comtech Associates builds both."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:gap-[28px]">
            {experience.map((item, index) => (
              <GlowCard
                key={item.title}
                className={`h-full ${
                  experience.length % 2 !== 0 && index === experience.length - 1
                    ? "md:col-span-2 md:mx-auto md:w-1/2"
                    : ""
                }`}
              >
                <h3 className="text-[26px] font-normal leading-[31px] text-white">
                  {item.title}
                </h3>

                <Underline className="mt-[20px]" />

                <p className="mt-[21px] text-[18px] leading-[31px] text-white">
                  {item.text}
                </p>

                <ul className="mt-5 list-inside list-disc text-[18px] leading-[31px] text-white">
                  {item.bullets?.map((bullet, index) => (
                    <li key={index}>{bullet}</li>
                  ))}
                </ul>
              </GlowCard>
            ))}
          </div>
        </section>

        <section className="wrap sec">
          <SecHead
            eyebrow="THE STACK"
            title="The Technology Behind the Backbone"
            sub="A telecom network is a stack. This is the one Comtech Associates builds, layer by layer."
          />
          <div className="grid gap-6 md:grid-cols-4 lg:gap-[28px]">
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

        <section className="wrap sec">
          <SecHead eyebrow="OUR APPROACH" title="How We Build a Backbone" />
          <HowWeWork steps={steps} />
        </section>

        <section className="wrap sec">
          <SecHead
            eyebrow="WHY COMTECH ASSOCIATES"
            title="Why Telecom Teams Choose Comtech Associates"
            sub="Connect the network backbone and the systems behind it with a team built for service-provider scale."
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
        title="Ready to Build a Backbone That Scales?"
        text="Share your network, capacity and growth plans, and we will design a backbone that scales before anything is built."
        label="Plan My Network Build"
      />
    </main>
  );
}
