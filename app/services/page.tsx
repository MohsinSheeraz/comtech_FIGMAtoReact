import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";

import Image from "next/image";
import { Btn } from "@/components/Button";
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
    "Cybersecurity",
    "Next-generation firewalls, endpoint protection, email security, threat detection, managed security, VAPT, incident response and identity and access management.",
    "Explore Cybersecurity Services",
    "/services/cyber-security",
  ],
  [
    "Network & IT Infrastructure",
    "Enterprise switching, routing, wireless, SD-WAN and structured cabling, designed, deployed and monitored on Cisco, Huawei, HPE Aruba, H3C and other leading platforms.",
    "Explore Network & IT Infrastructure",
    "/services/networking-it-infrastructure",
  ],
  [
    "Data Center & Cloud Solutions",
    "Servers and storage, hyper-converged infrastructure, backup and disaster recovery, power management, and hybrid and multi-cloud connectivity across leading platforms.",
    "Explore Data Center & Cloud Solutions",
    "/services/data-center",
  ],
  [
    "IT & Managed Services",
    "Managed IT, staff augmentation, asset lifecycle management, desktop support, deployment, maintenance, licensing, warranty and technical support.",
    "Explore IT & Managed Services",
    "/services/managed-it-services",
  ],
];

const steps: [string, string, string][] = [
  [
    "01",
    "Assess",
    "A baseline audit of your current environment, whether that's security posture, network health, infrastructure, or IT operations.",
  ],
  [
    "02",
    "Design",
    "An architecture or plan mapped to your actual requirements and your sector's regulatory obligations, not a generic template.",
  ],
  [
    "03",
    "Deploy",
    "Implementation sequenced to minimize disruption to operations already in progress.",
  ],
  [
    "04",
    "Manage",
    "Ongoing monitoring, support, and optimization once the initial engagement is complete.",
  ],
];

const checks = [
  [
    "One Accountable Partner",
    "Networking, security, data center, managed IT and communications under one team.",
  ],
  [
    "Multi-Vendor Expertise",
    "Cisco, Fortinet, Huawei, HPE, Dell and other platforms selected to fit each requirement.",
  ],
  [
    "Experienced Technical Professionals",
    "Implementation expertise and ongoing support from engineers who work across our partner platforms.",
  ],
  [
    "Proven Delivery",
    "More than 10 years in operation and 1000+ projects across banking, telecom, healthcare, government and enterprise.",
  ],
];

const faq = [
  [
    "What services does Comtech Associates offer?",
    "Networking and IT infrastructure, cybersecurity, data center and cloud, IT and managed services, and unified communications. Each has a dedicated page with more detail.",
  ],
  [
    "Does Comtech Associates work with small and mid-size businesses, or only large enterprises?",
    "Yes. Engagements range from a single office LAN to a multi-city enterprise backbone, and most conversations start with a short assessment of your current environment to size the right solution.",
  ],
  [
    "Does Comtech Associates serve clients outside Karachi?",
    "Yes. Comtech Associates supports organizations across Pakistan and beyond through its partner network and remote support.",
  ],
  [
    "How do I get started with Comtech Associates?",
    "Start with a conversation. Tell us what you're dealing with and we'll walk you through how Comtech Associates would approach it, with no obligation to move forward. Most conversations begin with a short assessment of your current environment.",
  ],
];

const industries = [
  "Banking & Finance",
  "Healthcare",
  "Public Sector & Government",
  "Telecom",
  "Education",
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
        text="Comtech Associates brings together technology partnerships, technical expertise and comprehensive IT capabilities to deliver integrated solutions, from consulting and procurement to implementation, integration and ongoing support."
        primary="Talk to Our Solutions Team"
        secondary="Browse Industries"
        secondaryHref="/industries"
      />

      <div className="relative overflow-x-clip">
        {/* Gradient frame: About + What We Have to Offer + How We Work */}
        <div
          className="relative isolate mx-auto mt-16 w-[94%] max-w-[1764px] rounded-[40px]"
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
              <SectionEyebrow className="mb-5">WHAT WE PROVIDE</SectionEyebrow>
              <h2 className="h2 text-[46px] leading-[54px] tracking-tighter">
                What services does <br /> Comtech Associates offer?
              </h2>
              <span className="bar mt-8!" />
              <p className="lead text-[24px] leading-[38px] tracking-tighter">
                Comtech Associates is an enterprise IT solutions company built
                around five practices that work together rather than in
                isolation: Network &amp; IT Infrastructure, Cybersecurity, Data
                Center &amp; Cloud Solutions, IT &amp; Managed Services, and
                Unified Communications. Each solution accounts for your
                industry&apos;s security and compliance requirements. With one
                team handling design, deployment and support, you have a single
                accountable partner instead of multiple, unrelated vendors.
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
                title="Five capabilities. One accountable partner."
                sub="Explore our service pages for sub-services, delivery approach and technical details, or visit the Resource Hub for case studies and updates."
              />
              <div className="g2">
                {off.map(([t, p, b, href], index) => (
                  <div
                    className="card pad-outer bg-[#080808]! flex h-full p-4!"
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
              </div>

              <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2">
                <GlowCard className="h-full">
                  <div className="flex h-full flex-col">
                    <SectionEyebrow className="mb-4">RESOURCES</SectionEyebrow>
                    <h3 className="text-[26px] font-medium leading-[34px] tracking-tight text-white sm:text-[30px]">
                      Insights from the Comtech team
                    </h3>
                    <p className="mt-3 text-[17px] leading-[28px] text-white/85">
                      Case studies, technical insights, industry updates and
                      event highlights.
                    </p>
                    <div className="mt-auto pt-6">
                      <Btn href="/blog">Visit the Resource Hub</Btn>
                    </div>
                  </div>
                </GlowCard>

                <GlowCard className="h-full">
                  <div className="flex h-full flex-col">
                    <SectionEyebrow className="mb-5">
                      UNIFIED COMMUNICATIONS &amp; COLLABORATION
                    </SectionEyebrow>
                    <h3 className="text-[26px] font-medium leading-[34px] tracking-tight text-white sm:text-[30px] sm:leading-[38px]">
                      Communications that work with your network
                    </h3>
                    <p className="mt-4 max-w-[900px] text-[18px] leading-[30px] text-white/85">
                      IP telephony, video conferencing and collaboration
                      platforms from Cisco, Avaya, Poly and Grandstream,
                      integrated with your network and security. Includes
                      licensing, support and turnkey deployment.
                    </p>
                    <div className="mt-auto pt-6">
                      <Btn
                        href="/services/unified-communications"
                        className="max-w-full !h-auto min-h-[46px] !whitespace-normal py-2 text-center leading-5"
                      >
                        Explore Unified Communications
                      </Btn>
                    </div>
                  </div>
                </GlowCard>
              </div>

              <SecHead
                className="mt-40"
                eyebrow="HOW WE WORK"
                title="One method, whatever the scope."
                sub="Every engagement follows the same four stages: assess, design, deploy and manage."
              />
              <HowWeWork steps={steps} />
            </div>
          </section>
        </div>

        <section className="wrap sec two flex items-stretch">
          <div className="flex flex-col">
            <SectionEyebrow className="mb-5">TECHNOLOGY PARTNERS</SectionEyebrow>
            <h2 className="h2 text-[46px]! leading-[55px]! tracking-tighter!">
              Built on enterprise-grade technology
            </h2>
            <p className="text-[18px]! leading-[31px]! font-normal! tracking-tighter!">
              Comtech Associates works alongside 15 leading technology
              partners: Cisco, Fortinet, Huawei, HPE, H3C, Dell Technologies,
              Broadcom, Kaspersky, Sangfor, Avaya, Poly, Grandstream, D-Link,
              TP-Link and Ubiquiti. Each service page identifies the platforms
              relevant to that solution.
            </p>
            <div className="mt-auto">
              <Btn href="/partners">Meet Our Technology Partners</Btn>
            </div>
          </div>

          <i />

          <div className="flex flex-col ml-10">
            <SectionEyebrow className="mb-5">COMPLIANCE</SectionEyebrow>
            <h2 className="h2 text-[46px]! leading-[55px]! tracking-tighter! ">
              Designed for regulated environments
            </h2>
            <p className="text-[18px]! leading-[31px]! font-normal! tracking-tighter!">
              Our delivery practices account for the frameworks regulated
              organizations report against, including the SBP Cybersecurity
              Framework and PECA for Pakistani institutions. International
              standards are applied where relevant.
            </p>
            <div className="mt-auto">
              <Btn href="/contact-us">Connect With Us</Btn>
            </div>
          </div>
        </section>
      </div>

      <section className="wrap sec">
        <SecHead
          eyebrow="INDUSTRIES"
          title="Industries we serve"
        />
        <div className="chips">
          {industries.map((industry) => (
            <div className="chip gborder-new" key={industry}>
              {industry}
            </div>
          ))}
        </div>
      </section>

      <section className="wrap sec max-w-[1764px]! p-5 sm:p-20! mt-20! testing">
        <div className="why">
          <div>
            <SectionEyebrow className="mb-5">WHY COMTECH</SectionEyebrow>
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
              src={ComtechRightChoice_SectionImage}
              alt="Business professionals connected through a global network"
              width={652}
              height={641}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        </div>

        <PinnedFaq
          className="mt-60! mb-40!"
          items={faq as [string, string][]}
          head={
            <>
              <SectionEyebrow className="mb-5">FAQ</SectionEyebrow>
              <h2 className="h2">
                Frequently asked questions
              </h2>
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
