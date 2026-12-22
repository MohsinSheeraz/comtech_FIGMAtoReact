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
  return pageMetadata("/industries/healthcare", {
    alternates: { canonical: "https://comtech.net.pk/industries/healthcare" },
  });
}

const stats: [string, string][] = [
  ["24/7", "Security Operations"],
  ["1000+", "Projects Delivered"],
  ["10+", "Years in Operation"],
  // ["HIPAA-Aligned", "Practices"],
];

const services = [
  {
    title: "Cybersecurity for Healthcare",
    text: "Cybersecurity for healthcare means protecting the records, devices, and connections clinicians rely on, without slowing them down. Comtech Associates builds healthcare IT security around the cyber security threats in healthcare that matter most, from ransomware to stolen patient records.",
    bullets: [
      "Cybersecurity for hospitals: next-generation firewalls, endpoint protection and network segmentation",
      "Healthcare data breach prevention: email security, web filtering, access control and monitoring",
      "24/7 security operations monitoring",
      "Security assessments aligned to the data protection standards your facility answers to",
    ],
  },
  {
    title: "Hospital and Clinic IT Infrastructure",
    text: "Healthcare IT infrastructure has to perform around the clock. Comtech Associates designs and supports networks, wireless and servers for hospitals, multi-site clinics and laboratories, so records, imaging and scheduling stay available.",
      bullets: [
      "Reliable wired and wireless networks across wards and departments",
      "Secure links between clinics, laboratories and head office",
      "Hospital IT infrastructure monitoring and support",
    ],
  },
  {
    title: "Healthcare Data Center and Disaster Recovery",
    text: "Clinical systems cannot afford extended downtime. Comtech Associates designs, migrates and supports healthcare data center environments with disaster recovery built in, drawing on servers and storage, hyper-converged infrastructure, and backup and disaster recovery platforms from Cisco, HPE, Dell, Huawei and H3C.",
     bullets: [
      "Servers and storage for clinical, imaging and administrative workloads",
      "Hyper-converged infrastructure (HCI) for consolidated, scalable deployments",
      "Backup and disaster recovery planned and tested before it is needed",
      "On-premises and hybrid cloud infrastructure",
      "Migration with recovery paths ready first",

    ],
  },
  {
    title: "Managed IT for Healthcare",
    text: "Managed IT services for healthcare take routine IT off clinical and administrative teams. As a managed service provider, Comtech Associates handles helpdesk, desktop support and monitoring, with responsive IT support for medical staff.",
     bullets: [
      "Helpdesk and on-site support",
      "Asset lifecycle management for workstations and devices",
      "Monitoring, patching and reporting",
    ],
  },
];

const experience = [
  {
    title: "Disaster Recovery",
    text: "A Cisco ACI data center deployment with a disaster recovery network migration, delivered for a leading financial institution, applies directly to hospital continuity planning.",
  },
  {
    title: "Secure Multi-Site Networking",
    text: "Fortinet Secure SD-WAN across branch locations for a leading bank is the same model that connects clinics and hospital sites.",
  },
];

const steps: [string, string, string][] = [
  [
    "01",
    "Review",
    "Where patient data lives, who can reach it, and what would stop if a system failed.",
  ],
  [
    "02",
    "Protect",
    "Security controls matched to the risks in your environment.",
  ],
  [
    "03",
    "Prepare",
    "Backup and recovery plans tested before you need them.",
  ],
  ["04", "Monitor", "Round-the-clock monitoring with a team that responds."],
];

const why = [
  {
    title: "Privacy and Uptime, Together",
    text: "One partner covering security and infrastructure, so neither is traded for the other.",
  },
  {
    title: "Compliance-Aligned Practices",
    text: "Delivery designed to support the standards your facility answers to: applicable Pakistani healthcare and data protection requirements, ISO/IEC 27001 and ISO 27799, and GDPR where patient data from those regions is handled.",
  },
  {
    title: "Multi-Vendor Infrastructure",
    text: "Cisco, HPE, Dell, Huawei and H3C platforms, selected to fit each clinical workload.",
  },
  {
    title: "Support That Responds",
    text: "A 24/7 operations team and experienced engineers, who own the outcome.",
  },
];

const faq: [string, string][] = [
  [
    "What does a healthcare IT service provider do?",
    "Comtech Associates secures patient data, keeps hospital and clinic systems available, and handles day to day IT support, so clinical and administrative teams can focus on patients.",
  ],
  [
    "How do you protect patient records from a data breach?",
    "Layered controls: firewalls and segmentation, endpoint and email protection, access control, and 24/7 monitoring, backed by regular security assessments.",
  ],
  // [
  //   "Which healthcare data protection standards does Comtech Associates support?",
  //   "Comtech Associates designs environments to support the standards a facility answers to: applicable Pakistani healthcare and data protection requirements, ISO/IEC 27001 and ISO 27799 for health information security, and HIPAA or GDPR where patient data from the United States or the European Union is handled. Compliance rests with your organization, and we design your environment to support it.",
  // ],
  [
    "Can you run a healthcare data center or host our systems?",
    "Comtech Associates designs, migrates, and supports data center infrastructure, on premises or hybrid. It is an integrator and does not operate colocation facilities.",
  ],
  [
    "Do you support multi-site hospital groups?",
    "Yes. Multi-site healthcare groups receive consistent security and support across every location.",
  ],
  [
    "Which vendors do you work with?",
    "Cisco, HPE, Dell Technologies, Huawei, H3C, Fortinet and others, selected to match the workload.",
  ],
];

const related = [
  {
    title: "Cybersecurity",
    text: "Managed security, SOC monitoring and compliance-aligned protection.",
    href: "/services/cyber-security",
  },
  {
    title: "Data Center & Cloud Solutions",
    text: "Design, migration and disaster recovery for critical clinical systems.",
    href: "/services/data-center",
  },
  {
    title: "IT & Managed Services",
    text: "Helpdesk, desktop support and asset lifecycle for busy facilities.",
    href: "/services/managed-it-services",
  },
];

const frameBg =
  "linear-gradient(180deg, transparent 8.06%, rgba(var(--p-deep-rgb), 0.42) 43.03%, #040404 80.62%)";
const bandB =
  "linear-gradient(179.11deg, rgba(4, 4, 4, 0) 10.61%, rgba(var(--p-deep-rgb), 0.36) 53.31%, rgba(4, 4, 4, 0) 99.23%)";
const H2 = "text-[46px] font-medium leading-[54px] tracking-tighter";

export default function Healthcare() {
  return (
    <main>
      <PageGlows variant="inner" />
      <Hero
        logos={false}
        eyebrow="HEALTHCARE"
        title={
          <>
            Healthcare IT That Protects Patient Data{" "}
            <br />
            and Keeps Clinical Systems Online
          </>
        }
        text="Comtech Associates delivers healthcare IT solutions and services for hospitals, clinics and diagnostic centres: cybersecurity, resilient infrastructure and managed IT support, built around clinical uptime and the privacy of patient data."
        primary="Request a Healthcare IT Consultation"
        // secondary="Explore our Services"
      />
      <Stats items={stats} interactive />

      <div
        className="relative isolate mx-auto mt-16 w-[94%] max-w-[1764px] rounded-[40px] pb-16"
        style={{ background: frameBg }}
      >
        <section className="wrap sec">
          <SecHead
            eyebrow="TWO COMMITMENTS"
            title="Two commitments every healthcare system has to keep"
            sub="Patients trust you with their records, and clinicians trust the systems to be there."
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
                  <ul className="mt-[21px] list-disc pl-5 text-[18px] leading-[31px] text-white">
                    {service.bullets.map((bullet, index) => (
                      <li key={index}>{bullet}</li>
                    ))}
                  </ul>
                )}  
              </GlowCard>
            ))}
          </div>
        </section>

        <section className="wrap sec mt-16!">
          <SecHead
          eyebrow="CAPABILITY"
            title="Enterprise Infrastructure Capability"
            sub="Healthcare shares its hardest requirements with other regulated sectors: continuity, privacy and no tolerance for surprises. Comtech Associates applies the same enterprise infrastructure disciplines to healthcare environments."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:gap-[28px]">
            {experience.map((item) => (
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
          <SecHead title="How We Protect Care Continuity" />
          <HowWeWork steps={steps} />
        </section>

        <section className="wrap sec mt-16!">
          <SecHead
            eyebrow="WHY COMTECH ASSOCIATES"
            title="Why Healthcare Teams Choose Comtech Associates"
            sub="Clinical teams should never have to think about IT. We make sure they don't."
          />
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
                <h2 className={H2}>
                  Healthcare IT, Straight Answers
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
        title="Ready to Protect Patient Data and Clinical Uptime?"
        text="Tell us which clinical systems cannot go down, and we will show where patient records are exposed and how to keep care running."
        label="Request a Healthcare IT Consultation"
      />
    </main>
  );
}
