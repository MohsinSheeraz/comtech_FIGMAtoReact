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
  return pageMetadata("/industries/government-public-sector", {
    alternates: {
      canonical: "https://comtech.net.pk/industries/government-public-sector",
    },
  });
}

const stats: [string, string][] = [
  ["1000+", "Projects Delivered"],
  ["10+ Years", "In Operation"],
  // ["4 Cities", "Nationwide"],
  ["24/7", "Security Operations"],
];

const services: { title: string; text: string; bullets?: string[] }[] = [
  {
    title: "Government IT Infrastructure",
    text: "Government IT infrastructure that scales across departments and locations: networks, wireless, servers and the connections between sites, built to standards with complete handover documentation.",
     bullets: [
      "Wired and wireless networks for offices, campuses and field sites",
      "Secure links between departments and regional offices",
      "Standards-aligned design and complete handover documentation",
    ],
  },
  {
    title: "Secure Communications and Data Protection",
    text: "Public bodies hold data citizens never agreed to lose. Comtech Associates builds secure communication and data management systems, with firewalls and advanced threat protection watched around the clock.",
     bullets: [
      "Next-generation firewalls, endpoint protection and email security",
      "24/7 security operations monitoring",
      "Data center security solutions for sensitive public records",
    ],
  },
  {
    title: "Managed IT Services for Government Agencies",
    text: "Government managed IT services free internal teams from routine operations: helpdesk, desktop support, monitoring and maintenance, with defined service levels.",
      bullets: [
      "Managed IT services for government departments, with defined service levels",
      "Desktop support and asset lifecycle management",
      "Structured government IT outsourcing services, scoped and reported in writing",
    ],
  },
  {
    title: "IT Staff Augmentation for Government Projects",
    text: "When a project needs skilled engineers for a fixed period, Comtech Associates supplies technical specialists as part of a broader managed IT engagement.",
  },
];

const procurement = [
  {
    title: "Cisco Partner",
    text: "Networking, Security, Services, and Cloud and AI Infrastructure categories.",
  },
  {
    title: "Huawei Authorized Partner",
    text: "Enterprise networking and data center infrastructure.",
  },
  {
    title: "Technology partnerships",
    text: "15+ technology partners, including Fortinet, HPE, Dell and H3C.",
  },
  {
    title: "Documented delivery",
    text: "Enterprise projects for financial institutions, where uptime and audit trails are part of the job.",
  },
];

const steps: [string, string, string][] = [
  [
    "01",
    "We Scope",
    "A written assessment of your environment, requirements and constraints.",
  ],
  [
    "02",
    "We Specify",
    "Clear technical specifications and deliverables you can evaluate and approve.",
  ],
  [
    "03",
    "We Deliver",
    "Installation to the agreed scope, with milestones you can verify.",
  ],
  [
    "04",
    "We Support and Report",
    "Ongoing service with regular reporting, so there is always a record.",
  ],
];

const why = [
  {
    title: "One Accountable Partner",
    text: "Networking, security and managed IT from a single team.",
  },
  {
    title: "Standards First",
    text: "Design and delivery built to recognized standards.",
  },
  {
    title: "A Paper Trail by Default",
    text: "Assessments, specifications and reports documented at every stage.",
  },
  {
    title: "Multi-Vendor Capability",
    text: "Cisco, Huawei, Fortinet, HPE, Dell and H3C platforms matched to each requirement.",
  },
];

const faq: [string, string][] = [
  [
    "What IT services does Comtech Associates provide for government agencies?",
    "Infrastructure design and deployment, cybersecurity, managed IT, desktop support and technical staff augmentation, delivered by one team.",
  ],
  [
    "Can Comtech Associates provide managed IT for a public entity with multiple departments?",
    "Yes. Managed IT engagements are scoped per department or organization-wide, with defined service levels and written reporting.",
  ],
  [
    "How does Comtech Associates handle security for sensitive public data?",
    "Layered protection: firewalls, segmentation, endpoint and email security, data center security, and 24/7 monitoring, designed to your classification and policy requirements.",
  ],
  [
    "Does Comtech Associates provide IT staffing for government projects?",
    "Comtech Associates provides IT staff augmentation for technology projects, as part of managed IT. It is not a recruitment agency for general government hiring.",
  ],
  [
    "Is Comtech Associates a recognized technology partner?",
    "Yes. Comtech Associates works with 15+ technology partners, including Cisco, Huawei and Fortinet. See the Technology Partners page for each partnership.",
  ],
];

const related = [
  {
    title: "Cybersecurity",
    text: "Managed security and SOC monitoring for sensitive public data.",
    href: "/services/cyber-security",
  },
  {
    title: "Network & IT Infrastructure",
    text: "Department, campus and multi-site connectivity.",
    href: "/services/networking-it-infrastructure",
  },
  {
    title: "IT & Managed Services",
    text: "Helpdesk, desktop support, asset lifecycle and staff augmentation.",
    href: "/services/managed-it-services",
  },
];

const frameBg =
  "linear-gradient(180deg, transparent 8.06%, rgba(69, 22, 187, 0.42) 43.03%, #040404 80.62%)";
const bandB =
  "linear-gradient(179.11deg, rgba(4, 4, 4, 0) 10.61%, rgba(69, 22, 187, 0.36) 53.31%, rgba(4, 4, 4, 0) 99.23%)";
const H2 = "text-[46px] font-medium leading-[54px] tracking-tighter";

export default function Government() {
  return (
    <main>
      <PageGlows variant="inner" />
      <Hero
        logos={false}
        eyebrow="GOVERNMENT & PUBLIC SECTOR"
        title={
          <>
            Public Sector IT Built for{" "}
            <br />
            Accountability at Scale
          </>
        }
        text="Comtech Associates delivers government IT infrastructure, security and managed IT services for government agencies and public entities, specified clearly, delivered to scope and documented at every stage."
        primary="Request a Public Sector IT Consultation"
        // secondary="Explore our Services"
      />
      <Stats items={stats} interactive />

      <div
        className="relative isolate mx-auto mt-16 w-[94%] max-w-[1764px] rounded-[40px] pb-16 max-sm:mt-8 max-sm:pb-0"
        style={{ background: frameBg }}
      >
        {/* <section className="wrap sec">
          <SecHead
            title="What Public Sector IT Has to Prove"
            sub="Public systems answer to citizens, auditors, and standards, not just users. Comtech Associates' IT services and consulting for government are built to be specified clearly, delivered on scope, and documented end to end."
          />
        </section> */}

        <section className="wrap sec">
          <SecHead 
          // eyebrow="WHAT PUBLIC SECTOR IT HAS TO PROVE"
          title="What Public Sector IT Has to Prove"
          sub="Public systems answer to citizens, auditors and standards, not just users. Our IT services and consulting for government are built to be specified clearly, delivered on scope and documented end to end."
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
                  {service.bullets && (
                  <ul className="mt-5 space-y-2 text-[17px] leading-[28px] text-white/90">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="relative pl-5">
                        <span className="absolute left-0 top-[10px] size-2 rounded-full bg-[#7C58E6]" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </GlowCard>
            ))}
          </div>
        </section>

        <section className="wrap sec">
          <SecHead
            eyebrow="PROCUREMENT-READY"
            title="Procurement-Ready: What You Can Verify"
            sub="Public sector buyers need credentials they can check."
          />
          <NumberedCards items={procurement} />
        </section>

        <section className="wrap sec">
          <SecHead eyebrow="OUR APPROACH" title="How We Work With Public Sector Teams" />
          <HowWeWork steps={steps} />
        </section>

        <section className="wrap sec">
          <SecHead
          eyebrow="WHY COMTECH ASSOCIATES"
            title="Why Public Entities Choose Comtech Associates"
            sub="Public sector IT should be predictable. Comtech Associates makes it that way."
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
        title="Ready for Public Sector IT You Can Verify?"
        text="Share your project scope and constraints, and we will respond with specifications and deliverables you can evaluate and approve."
        label="Discuss a Public Sector Project"
      />
    </main>
  );
}
