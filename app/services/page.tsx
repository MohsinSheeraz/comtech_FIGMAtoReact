import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/page-seo";

import Image from "next/image";
import { Btn } from "@/components/Button";
import { ResourcesCard } from "@/components/ResourcesCard";
import { CtaPanel } from "@/components/CtaPanel";
import { Hero } from "@/components/Hero";
import { PageGlows } from "@/components/Glow";
import { SecHead } from "@/components/SecHead";
import { HowWeWork } from "@/components/HowWeWork";
import { PinnedFaq } from "@/components/PinnedFaq";
import ComtechRightChoice_SectionImage from "@/public/images/Comtech_RightChoiceIMG.webp";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { GlowCard } from "@/components/PartnersUI";
// import { DeferredGlobe } from "@/components/three/DeferredGlobe";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/services", {
    alternates: { canonical: "https://comtech.net.pk/services" },
  });
}

// Software Development is discontinued for this client; keep it out of all public pages and navigation.
const off = [
  [
    "Network & IT Infrastructure",
    "Enterprise switching, routing, wireless, SD-WAN and structured cabling, designed, deployed and monitored on Cisco, Huawei, HPE Aruba, H3C and other leading platforms.",
    "Explore Network & IT Infrastructure",
    "/services/networking-it-infrastructure",
  ],
  [
    "Cybersecurity",
    "Next-generation firewalls, endpoint protection and antivirus, email security, web filtering and threat detection, with managed security, VAPT, incident response and identity and access management.",
    "Explore Cybersecurity",
    "/services/cyber-security",
  ],
  [
    "Data Center & Cloud Solutions",
    "Servers and storage, hyper-converged infrastructure, backup and disaster recovery, UPS and power management, and hybrid and multi-cloud connectivity, built on Cisco, HPE, Dell and Huawei platforms.",
    "Explore Data Center & Cloud",
    "/services/data-center",
  ],
  [
    "IT & Managed Services",
    "Managed IT, staff augmentation, asset lifecycle management, desktop support, and deployment, maintenance, licensing, warranty and technical support.",
    "Explore IT & Managed Services",
    "/services/managed-it-services",
  ],
  [
    "Licensing, Support & Turnkey Deployment",
    "Enterprise licensing, warranty and technical support, with turnkey deployments delivered under one owner, so your technology works from day one and stays supported.",
    "Explore Licensing & Turnkey Deployment",
    "/services/licensing-support-turnkey",
  ],
];

const steps: [string, string, string][] = [
  ["01", "Discover & Assess", "A baseline review of your network, security, infrastructure and IT operations."],
  ["02", "Consult & Design", "Architecture mapped to your requirements and your sector’s regulatory obligations."],
  ["03", "Deploy & Integrate", "Implementation and integration sequenced to minimize disruption to live operations."],
  ["04", "Validate & Handover", "Acceptance testing, documentation and formal handover."],
  ["05", "Manage & Optimize", "Ongoing monitoring, support, lifecycle management and optimization."],
];

const checks = [
  [
    "One Accountable Partner",
    "Networking, security, data center and managed IT under one team.",
  ],
  [
    "Multi-Vendor Expertise",
    "Cisco, Fortinet, Huawei, HPE, Dell and more, chosen to fit each requirement.",
  ],
  [
    "Experienced Technical Professionals",
    "Implementation expertise and ongoing customer support from engineers who work across our partner platforms.",
  ],
  [
    "Proven Delivery",
    "10+ years in operation and 1000+ projects delivered across banking, telecom, healthcare, government and enterprise.",
  ],
];

const faq = [
  [
    "What services does Comtech Associates offer?",
    "Networking and IT infrastructure, cybersecurity, data center and cloud, IT and managed services, and unified communications. Each has its own page.",
  ],
  [
    "Do you work with mid-size organizations, or only large enterprises?",
    "Engagements are scoped to what an organization needs, from a single placement to a full infrastructure build-out.",
  ],
  [
    "Do you serve clients outside Karachi?",
    "Yes. Comtech Associates supports organizations across Pakistan and beyond through its partner network and remote support.",
  ],
  [
    "How do I get started?",
    "Talk to our solutions team. Most engagements begin with a review of your current environment before anything is proposed.",
  ],
];

const industries = [
  { title: "Banking & Finance", slug: "banking-and-finance" },
  { title: "Healthcare", slug: "healthcare" },
  { title: "Government & Public Sector", slug: "government-public-sector" },
  { title: "Telecom", slug: "telecommunication" },
  { title: "Education", slug: "education" },
  { title: "Enterprise", slug: "enterprise" },
];

const frameBg =
  "linear-gradient(180deg, transparent 0%, #08071a 18%, #160a49 34%, #230f72 50%, #190b52 68%, #08061a 86%, #050508 100%)";

export default function Services() {
  return (
    <main>
      <PageGlows variant="inner" />
      <Hero
        className="p-40! mt-14!"
        eyebrow="Enterprise IT Services"
        title="Your Go-To Enterprise IT Solutions Partner"
        text="Comtech Associates brings together leading technology partnerships, technical expertise and comprehensive IT capabilities to deliver integrated solutions for organizations worldwide, from consulting and procurement to implementation, integration and ongoing support."
        primary="See How We Work"
        primaryHref="#how-we-work"
        secondary="Browse Industries"
        secondaryHref="/industries"
      />

      <div className="relative overflow-x-clip">
        {/* Gradient frame: About + What We Have to Offer + How We Work */}
        <div
          className="relative isolate mx-auto mt-5 max-sm:-mt-1 w-[94%] max-w-[1764px] rounded-[40px]"
          style={{ background: frameBg }}
        >
          {/* blue glows: left-middle + bottom-right, as in Figma */}
          <div
            aria-hidden
            className="pointer-events-none absolute -left-[200px] -bottom-[30%] -z-10 size-[620px] rounded-full blur-[90px] max-[1100px]:hidden"
            style={{
              background:
                "radial-gradient(circle, rgba(30,64,255,0.5) 0%, transparent 70%)",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-[210px] -right-[160px] -z-10 size-[520px] rounded-full blur-[90px] max-[1100px]:hidden"
            style={{
              background:
                "radial-gradient(circle, rgba(43,85,214,0.6) 0%, transparent 70%)",
            }}
          />

          <section className="wrap sec about-who">
            <div>
              <SectionEyebrow className="mb-4">WHAT WE PROVIDE</SectionEyebrow>
              <h2 className="h2 text-[46px] leading-[54px] tracking-tighter">
                What services does <br /> Comtech Associates provide?
              </h2>
              <span className="bar mt-8!" />
              <p className="lead text-[24px] leading-[38px] tracking-tighter">
                Comtech Associates is an enterprise IT solutions company. Our capabilities in networking, cybersecurity, data center and cloud, IT and managed services are planned together, so a networking decision accounts for the security layer and a data center migration accounts for the compliance requirements of your sector. Because one team owns the design, deployment and support, you deal with a single accountable partner rather than a chain of separate vendors.
              </p>
            </div>
            <img
              src="/images/globe-spin.webp"
              alt=""
              width={636}
              height={619}
              loading="lazy"
              decoding="async"
              style={{ height: "auto" }}
            />
          </section>

          <section className="wrap sec">
            <div>
              <SecHead
                eyebrow="OUR SERVICES"
                title="Five capabilities, one accountable partner"
                sub="Each service has a dedicated page with the full breakdown of sub-services, process and technical detail."
              />
              <div className="g2">
                {off.map(([t, p, b, href], index) => (
                  <div
                    className="card pad-outer bg-[#080808]! flex h-full"
                    key={t}
                  >
                    <div
                      className={`card svc svc-dark gborder-new service-offer-card flex h-full w-full flex-col ${index === 0 ? "is-active" : ""}`}
                    >
                      <h3 className="h3 h3-lg text-[26px]! leading-[36px]! tracking-tighter!">
                        {t}
                      </h3>

                      <p className="mt-4! mb-6! text-[18px]! leading-[29px]! font-normal! tracking-tighter!">
                        {p}
                      </p>

                      <div className="mt-auto">
                        <Btn
                          href={href}
                          className="max-w-full !h-auto min-h-[46px] !whitespace-normal py-2 text-center leading-5"
                        >
                          {b}
                        </Btn>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="card pad-outer bg-[#080808]! flex h-full">
                  <ResourcesCard className="h-full" />
                </div>
              </div>
              <section className="wrap mt-50! mb-20!">
                <div className="mx-auto w-full max-w-7xl rounded-[28px] gborder-new bg-gradient-to-br from-[#5724d8]/15 via-[#110e17] to-[#09080d] p-7 text-left shadow-[0_24px_80px_rgba(87,36,216,0.12)] sm:p-10 flex flex-col items-center text-center!">
                  <h2 className="text-[36px] font-medium leading-[1.08] tracking-[-.045em] text-white sm:text-[48px] sm:leading-[1.08]">
                    Unified Communications &amp; Collaboration
                  </h2>
                  <p className="mt-5 max-w-[650px] text-[16px] leading-[28px] text-white/70 sm:text-[18px] sm:leading-[30px]">
                    IP telephony, video conferencing and collaboration platforms from Cisco, Avaya, Poly and Grandstream, integrated with your network and security. Licensing, support and turnkey deployment are included.
                  </p>
                  <div className="mt-8">
                    <Btn v="p" href="/services/unified-communications">
                      Explore Unified Communications
                    </Btn>
                  </div>
                </div>
              </section>

              <span id="how-we-work" className="block scroll-mt-28" />
              <SecHead
                className="mt-40"
                eyebrow="HOW WE WORK"
                title="One method, whatever the scope"
                sub="Every engagement follows the same five stages."
              />
              <HowWeWork steps={steps} />
            </div>
          </section>
        </div>

        <section className="wrap sec two mb-0! flex items-stretch">
          <div className="flex flex-col">
            <SectionEyebrow className="mb-4">
              TECHNOLOGY PARTNERS
            </SectionEyebrow>
            <h2 className="h2 text-[46px]! leading-[55px]! tracking-tighter!">
              Built on enterprise-grade technology
            </h2>
            <p className="text-[18px]! leading-[31px]! font-normal! tracking-tighter!">
              Comtech Associates works with 15+ leading technology partners, including Cisco, Fortinet, Huawei, HPE, H3C, Dell Technologies, Broadcom / VMware, Kaspersky, Sangfor, Avaya, Poly, Grandstream, D-Link, TP-Link and Ubiquiti. Each service page lists the platforms it is built on.
            </p>
            <div className="mt-auto">
              <Btn href="/partners">View Partner Solutions</Btn>
            </div>
          </div>

          <i />

          <div className="flex flex-col ml-10">
            <SectionEyebrow className="mb-4">COMPLIANCE</SectionEyebrow>
            <h2 className="h2 text-[46px]! leading-[55px]! tracking-tighter! ">
              Designed for regulated environments
            </h2>
            <p className="text-[18px]! leading-[31px]! font-normal! tracking-tighter!">
              Our delivery practices are built around the frameworks regulated organizations report against, including the SBP Cybersecurity Framework and PECA for Pakistani institutions, with international standards applied where relevant.
            </p>
            <div className="mt-auto">
              <Btn href="/contact-us">Connect With Us</Btn>
            </div>
          </div>
        </section>
      </div>

      <section className="wrap sec">
        <SecHead eyebrow="INDUSTRIES" title="Industries we serve" />
        <div className="chips">
          {industries.map((industry) => (
            <Link
              className="chip gborder-new cursor-pointer transition-colors hover:border-[#7950e2]/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              href={`/industries/${industry.slug}`}
              key={industry.slug}
            >
              {industry.title}
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap sec max-w-[1764px]! p-5 sm:p-20! testing">
        <div className="why">
          <div>
            <SectionEyebrow className="mb-4">WHY COMTECH ASSOCIATES</SectionEyebrow>
            <h2 className="h2">Why enterprises choose Comtech Associates</h2>
            <div className="check">
              {checks.map(([title, text]) => (
                <p key={title}>
                  <span>
                    <strong>{title}:</strong> {text}
                  </span>
                </p>
              ))}
            </div>
            <Btn href="/contact-us">Connect With Us</Btn>
          </div>
          <div className="card stick aspect-[16/10] overflow-hidden">
            <Image
              src="/images/homeWhyBusinessChooseComtechImage.png"
              alt="Business professionals connected through a global network"
              width={652}
              height={641}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        </div>

        <PinnedFaq
          className="mt-40! mb-0!"
          items={faq as [string, string][]}
          head={
            <>
              <SectionEyebrow className="mb-4">FAQ</SectionEyebrow>
              <h2 className="h2">Frequently asked questions</h2>
              <p style={{ margin: "20px 0 30px" }}>
                Have questions? Our FAQ section has you covered with quick
                answers to the most common inquiries.
              </p>
              <Btn href="/contact-us">Connect With Us</Btn>
            </>
          }
        />
      </section>

      <CtaPanel
        title="Map Your IT Roadmap With One Accountable Partner"
        text="Tell us what you need to run, and our team will outline the design, platforms and support model that fit, from network to security to day-to-day operations."
        label="Plan My IT Roadmap"
      />
    </main>
  );
}
