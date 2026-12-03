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
// import { DeferredGlobe } from "@/components/three/DeferredGlobe";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/services", {
    alternates: { canonical: "https://comtech.net.pk/services" },
  });
}

const off = [
  [
    "Cybersecurity",
    "24/7 SOC monitoring, penetration testing, and compliance-aligned security for banks, telecoms, and enterprises across Pakistan. Covers managed security, VAPT, incident response, identity and access management, cloud security posture management, and compliance with frameworks like ISO 27001, PCI DSS, and the SBP Cybersecurity Framework.",
    "Explore Cybersecurity Services",
    "/services/cyber-security",
  ],
  [
    "Network & IT Infrastructure",
    "Network design, deployment, and 24/7 monitoring for banks, hospitals, and enterprises that cannot afford downtime. Covers LAN/WAN architecture, SD-WAN, structured cabling, wireless networking, and network monitoring, delivered by a Cisco Premier Partner with certified engineers on staff.",
    "Explore Network & IT Infrastructure",
    "/services/network-support",
  ],
  [
    "Data Center & Cloud Solutions",
    "End-to-end data center architecture, migration, and hybrid cloud connectivity, built on Cisco and HPE infrastructure. Covers Tier II to IV aligned design, disaster recovery, 24/7 NOC operations, and multi-cloud connectivity across AWS, Azure, and GCP.",
    "Explore Data Center & Cloud Solutions",
    "/services/data-center",
  ],
  [
    "IT & Managed Services",
    "IT staff augmentation, custom software development, asset lifecycle management, and after-sales support, delivered as one accountable partner instead of three separate vendors. Certified engineers across Cisco, AWS, Azure, and DevOps disciplines support your team directly.",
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
  "One accountable partner across Cybersecurity, Network & IT Infrastructure, Data Center & Cloud Solutions, IT & Managed Services, and Software Development, instead of separate vendors who don't talk to each other.",
  "A Cisco Premier Partner with certified engineers across Fortinet, Kaspersky, AWS, Azure, and DevOps disciplines, not a generalist reseller.",
  "Physical presence in four Pakistani cities, so deployment and support don't depend on a single remote team.",
  "Ten years and 1000+ delivered projects, with a track record spanning every service Comtech Associates offers, not just one.",
];

const faq = [
  [
    "What services does Comtech Associates offer?",
    "Five connected practices: Cybersecurity, Network & IT Infrastructure, Data Center & Cloud Solutions, IT & Managed Services, and Software Development. Each has its own dedicated page with full detail.",
  ],
  [
    "Does Comtech Associates work with small and mid-size businesses, or only large enterprises?",
    "Yes. Engagements range from a single office LAN to a multi-city enterprise backbone, and most conversations start with a short assessment of your current environment to size the right solution.",
  ],
  [
    "Does Comtech Associates serve clients outside Karachi?",
    "Yes. Comtech Associates has offices in Karachi, Islamabad, Lahore, and Quetta, so deployment and support don't depend on a single remote team.",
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
        title="Your Go To Enterprise IT Solutions"
        text="Comtech Associates delivers five connected IT practices, Cybersecurity, Network & IT Infrastructure, Data Center & Cloud Solutions, IT & Managed Services, and Software Development, as one accountable partner across Karachi, Islamabad, Lahore, and Quetta."
        primary="Talk to an IT Consultant"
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
              <h2 className="h2 text-[46px] leading-[54px] tracking-tighter">
                What Services Does <br /> Comtech Associates Provide?
              </h2>
              <span className="bar mt-8!" />
              <p className="lead text-[24px] leading-[38px] tracking-tighter">
                Comtech Associates is an enterprise IT solutions company built
                around five practices that work together rather than in
                isolation: Cybersecurity, Network &amp; IT Infrastructure, Data
                Center &amp; Cloud Solutions, IT &amp; Managed Services, and
                Software Development. Most
                businesses end up coordinating separate vendors for each of
                these. Comtech Associates delivers all five as one accountable team, so a
                networking decision accounts for the security layer, and a data
                center migration accounts for the compliance requirements your
                sector already carries.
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
                title="What We Have to Offer"
                sub="Each service below has its own dedicated page with the full breakdown of sub-services, process, and technical detail. This is the short version."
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
                      <h3 className="h3 h3-lg text-[26px]! leading-[75px]! tracking-tighter!">
                        {t}
                      </h3>

                      <p className="-mt-4! mb-3! text-[18px]! leading-[31px]! font-normal! tracking-tighter!">
                        {p}
                      </p>

                      <div className="mt-auto">
                        <Btn href={href}>{b}</Btn>
                      </div>
                    </div>
                  </div>
                ))}
                <div
                  className="card pad-outer bg-black/40!"
                  style={{ gridColumn: "1 / -1" }}
                >
                  <div className="card svc svc-dark gborder-new bg-[#0f0826]!">
                    <h3 className="h3 h3-lg">Software Development</h3>
                    <p>
                      Custom enterprise application development, legacy system
                      modernization, API integrations, and internal tools, built
                      and supported by the same team that manages your
                      infrastructure, not a vendor who disappears after launch.
                    </p>
                    <div>
                      <Btn href="/services/custom-software-development">
                        Explore Software Development
                      </Btn>
                    </div>
                  </div>
                </div>
              </div>

              <SecHead
                className="mt-40"
                title="How We Work"
                sub="Every engagement, regardless of which service or combination of services is involved, follows the same four-stage process."
              />
              <HowWeWork steps={steps} />
            </div>
          </section>
        </div>

        <section className="wrap sec two flex items-stretch">
          <div className="flex flex-col">
            <h2 className="h2 text-[46px]! leading-[55px]! tracking-tighter!">
              Built on Enterprise Grade Technology
            </h2>
            <p className="text-[18px]! leading-[31px]! font-normal! tracking-tighter!">
              Comtech Associates&apos; practice runs on 15 confirmed technology
              partnerships, including Cisco, where Comtech Associates holds Premier Partner
              status, alongside Fortinet, Kaspersky, Sangfor, Ubiquiti, TP-Link,
              D-Link, HPE, H3C, Broadcom, and Dell. Which partners apply depends
              on the service, each pillar page lists the specific subset
              it&apos;s built on.
            </p>
            <div className="mt-auto">
              <Btn href="/partners">See All Technology Partnerships</Btn>
            </div>
          </div>

          <i />

          <div className="flex flex-col ml-10">
            <h2 className="h2 text-[46px]! leading-[55px]! tracking-tighter! ">
              Compliance You Can <br /> Count On
            </h2>
            <p className="text-[18px]! leading-[31px]! font-normal! tracking-tighter!">
              Comtech Associates&apos; services are built around the compliance frameworks
              Pakistani enterprises are actually held to, not a generic
              international checklist: ISO 27001, PCI DSS, HIPAA, and GDPR where
              relevant, plus Pakistan-specific requirements including the SBP
              Cybersecurity Framework and PECA 2024/25. Data center work aligns
              to Tier II to IV standards.
            </p>
            <div className="mt-auto">
              <Btn href="/contact-us">Connect With Us</Btn>
            </div>
          </div>
        </section>
      </div>

      <section className="wrap sec">
        <SecHead
          title={
            <>
              Here Are Some Notable Industries
              <br />
              That We Work With
            </>
          }
        />
        <div className="chips">
          {industries.map((c) => (
            <div className="chip gborder-new" key={c}>
              {c}
            </div>
          ))}
        </div>
      </section>

      <section className="wrap sec max-w-[1764px]! p-5 sm:p-20! mt-20! testing">
        <div className="why">
          <div>
            <h2 className="h2">Here’s Why Comtech Associates Is The Right Choice</h2>
            <div className="check">
              {checks.map((c) => (
                <p key={c}>{c}</p>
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
              <h2 className="h2">
                Frequently
                <br />
                Asked Questions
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
        title="Ready to Solve Your IT Challenge?"
        text="Whether it's one service or all five, a conversation with Comtech Associates' team is the place to start. Tell us what you're dealing with, a security gap, an unreliable network, a data center migration, or a staffing shortfall, and we'll walk you through how Comtech Associates would approach it, with no obligation to move forward. Most conversations start with a short assessment of your current environment before anything gets proposed."
        label="Request an IT Assessment"
      />
    </main>
  );
}
