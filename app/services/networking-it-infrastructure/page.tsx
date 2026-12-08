import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import Image from "next/image";
import { Btn } from "@/components/Button";
import { CtaPanel } from "@/components/CtaPanel";
// import { Faq } from "@/components/Faq";
import { Glow, PageGlows } from "@/components/Glow";
import { Hero } from "@/components/Hero";
import { HowWeWork } from "@/components/HowWeWork";
import { SecHead } from "@/components/SecHead";
import { PinnedFaq } from "@/components/PinnedFaq";
import { Stats } from "@/components/Stats";
import { CardText, GlowCard } from "@/components/PartnersUI";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/services/networking-it-infrastructure", {
    alternates: {
      canonical: "https://comtech.net.pk/services/networking-it-infrastructure",
    },
    keywords:
      "",
  });
}

const capabilities = [
  [
    "Enterprise Switching, Routing & Wireless",
    "LAN and WAN design, including VLAN configuration.",
  ],
  [
    "SD-WAN",
    "Centrally managed, secure connectivity between offices and branches.",
  ],
  [
    "Structured Cabling",
    "Cabling for new offices, data centers and campus expansions.",
  ],
  [
    "Network Monitoring & Management",
    "Monitoring that catches degradation before it becomes an outage.",
  ],
  [
    "IP Telephony, Video & Surveillance",
    "IP telephony and video conferencing integration, plus IP surveillance and CCTV networking.",
  ],
  [
    "Industrial Networking",
    "Connectivity and accessories for environments that require them.",
  ],
];

const steps: [string, string, string][] = [
  [
    "01",
    "Assess",
    "A site survey and current-state audit.",
  ],
  [
    "02",
    "Design",
    "Architecture sized to your traffic, sites and growth plan.",
  ],
  [
    "03",
    "Deploy",
    "Installation sequenced to minimize planned downtime.",
  ],
  [
    "04",
    "Manage",
    "Monitoring, support and capacity planning.",
  ],
];

const trust = [
  [
    "Cisco Partner Across Four Categories",
    "Networking, Security, Services, and Cloud and AI Infrastructure.",
  ],
  [
    "Multi-Vendor Expertise",
    "Cisco, Huawei, HPE Aruba, H3C, Ubiquiti, TP-Link and D-Link, chosen to fit the environment.",
  ],
  [
    "Security Built In",
    "Compliance and segmentation planned from day one.",
  ],
  [
    "Support After Go-Live",
    "Deployment, maintenance, licensing, warranty and technical support.",
  ],
];

const faq: [string, string][] = [
  [
    "What causes network downtime, and how do you prevent it?",
    "Common causes include hardware failure, configuration issues and capacity limits. Resilient design, monitoring and planned maintenance help reduce the risk and impact of outages.",
  ],
  [
    "Can you work with our existing network equipment?",
    "Yes. We assess existing equipment and can integrate supported platforms into the proposed design where they remain fit for purpose.",
  ],
  [
    "What is SD-WAN, and when is it useful?",
    "SD-WAN centrally manages connectivity between offices and branches. It can be useful for multi-site organizations that need consistent connectivity and centralized oversight.",
  ],
  [
    "How much does structured cabling cost?",
    "Cost depends on site size, cable specifications and existing infrastructure. We scope requirements after reviewing the site and project needs.",
  ],
  [
    "Can you integrate IP telephony and video conferencing?",
    "Yes. IP telephony and video conferencing can be integrated with the network design, including the connectivity and traffic requirements of the environment.",
  ],
];

const more = [
  [
    "Cybersecurity",
    "Security services to complement network design, access controls and segmentation.",
    "Explore Cybersecurity",
    "/services/cyber-security",
  ],
  [
    "Data Center & Cloud Solutions",
    "Data center, storage and cloud infrastructure connected to your enterprise network.",
    "Explore Data Center & Cloud Solutions",
    "/services/data-center",
  ],
  [
    "Managed IT Services",
    "Ongoing IT support and services to help keep your wider environment running.",
    "Explore Managed IT Services",
    "/services/managed-it-services",
  ],
];

const bandA =
  "linear-gradient(180deg, #040404 8.06%, rgba(69, 22, 187, 0.42) 43.03%, #040404 80.62%);";

const bandB =
  // "linear-gradient(180deg, #040404 0%, rgba(69, 22, 187, 0.4) 50%, #040404 100%)";
  "linear-gradient(179.11deg, rgba(4, 4, 4, 0) 10.61%, rgba(69, 22, 187, 0.36) 53.31%, rgba(4, 4, 4, 0) 99.23%);";

const H2 = "text-[46px] font-medium leading-[54px] tracking-tighter";
const P = "text-[18px] leading-[31px] tracking-tighter";

function Feature({
  title,
  flip,
  children,
  image,
  imageAlt,
}: {
  title: string;
  flip?: boolean;
  children: React.ReactNode;
  image: string;
  imageAlt: string;
}) {
  return (
    <div className="grid items-center gap-10 min-[1101px]:grid-cols-2 min-[1101px]:gap-24">
      <div className={flip ? "min-[1101px]:order-2" : ""}>
        <h2 className={`${H2} max-w-[560px]`}>{title}</h2>
        <div className={`mt-8 flex flex-col gap-1 ${P}`}>{children}</div>
      </div>
      <div
        className={`card rounded-[35px]! p-[18px]! ${flip ? "min-[1101px]:order-1" : ""}`}
      >
        <Image
          src={image}
          alt={imageAlt}
          width={597}
          height={346}
          className="h-auto w-full rounded-[28px]"
        />
      </div>
    </div>
  );
}

export default function Networking() {
  return (
    <main>
      <PageGlows variant="inner" />
      <Hero
        className="p-40! mt-14!"
        title={
          <>
            Network &amp; IT Infrastructure
            <br />
            Built for Business Continuity
          </>
        }
        text={
          <>
            Comtech Associates designs, deploys and supports enterprise
            networking and IT infrastructure, from switching and wireless to
            SD-WAN, cabling, monitoring and integrated communications.
          </>
        }
        primary="Discuss Your Network Requirements"
        secondary="Explore Cybersecurity"
        secondaryHref="/services/cyber-security"
      />

      <Stats
        className="mt-8"
        items={[
          ["10+ Years", "Network Experience"],
          ["1000+", "Projects Delivered"],
          ["15", "Technology Partners"],
        ]}
        interactive
      />

      <section className="sec relative">
        <div className="wrap">
          <SecHead
            title={
              <>
                Network Capabilities, <br /> End to End
              </>
            }
            sub="From core infrastructure to the services that run on it, each component is planned to work as part of a connected network."
          />
        </div>
        <div className="wrap grid gap-6 md:grid-cols-2 min-[1101px]:grid-cols-3">
          {capabilities.map(([title, text]) => (
            <GlowCard key={title} className="h-full">
              <CardText title={title} text={text} />
            </GlowCard>
          ))}
        </div>
      </section>

      {/* purple band: One Vendor + How We Get You Connected */}
      <div
        className="relative isolate mx-auto w-[94%] max-w-[1764px] rounded-[40px] pb-24"
        style={{ background: bandA }}
      >
        <section className="wrap sec">
          <div className="grid items-start gap-8 min-[1101px]:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] min-[1101px]:gap-16">
            <h2 className={H2}>
              One Vendor,
              <br />
              Every System
              <br />
              Working Together
            </h2>
            <div>
              <p className={P}>
                Our system integration practice connects networking, security
                and infrastructure into a coordinated environment. We work
                across Cisco, Huawei, HPE Aruba, H3C, Ubiquiti, TP-Link and
                D-Link platforms, selecting and integrating solutions around
                the requirements of each deployment.
              </p>
              <div className="mt-8">
                <Btn href="/contact-us">Connect With Us</Btn>
              </div>
            </div>
          </div>
        </section>

        <section className="wrap sec">
          <SecHead
            title="How We Get You Connected"
            sub="Every network project, whether it's a single-office LAN or a multi-city SD-WAN rollout, follows the same disciplined process."
          />
          <HowWeWork steps={steps} compact />
        </section>
      </div>

      {/* hardware + feature rows, with the blue glows from Figma */}
      <div className="relative overflow-x-clip">
        <Glow
          className="top-[18%] -left-[260px] size-[760px]"
          color="rgba(30,64,255,.45)"
        />
        <Glow
          className="bottom-[2%] -right-[260px] size-[700px]"
          color="rgba(30,64,255,.4)"
        />

        <section className="wrap sec mt-16">
          <div className="mx-auto max-w-[900px] text-center">
            <h2 className={H2}>
              Certified Engineers,
              <br />
              Not Just Certified Boxes
            </h2>
            <p className={`${P} mt-5`}>
              Our engineers work with Cisco, Huawei, HPE Aruba, H3C, Ubiquiti,
              TP-Link and D-Link solutions. Platform selection is based on
              technical requirements and the existing environment.
            </p>
          </div>
        </section>

        <section className="wrap flex flex-col gap-24 pb-10 pt-10 min-[1101px]:gap-32 text-center md:text-left">
          <Feature
            title="Security Built Into the Network, Not Bolted On"
            image="/images/Privacy_Protection.webp"
            imageAlt="A digital shield protecting a lock on a connected network"
          >
            <p>
              Network segmentation and access controls are designed to support
              applicable security and compliance requirements, rather than
              being treated as a separate concern from the network itself.
              Requirements differ by sector and organization; our
              Cybersecurity practice can help address the broader security
              picture.
            </p>
          </Feature>

          <Feature
            title="Built for the Environments Where Downtime Isn't an Option"
            flip
            image="/images/BuiltForEnvironment.webp"
            imageAlt="Two professionals reviewing a tablet outside an office building"
          >
            <p>
              Network environments have different availability, coverage and
              device-density requirements. We plan infrastructure for
              organizations across healthcare, education, retail, banking,
              telecommunications and the public sector.
            </p>
            <p>
              The design can also account for BPO and contact-center
              requirements, including IP telephony, video conferencing and
              networked surveillance.
            </p>
          </Feature>

          <Feature
            title="Results You Can Verify"
            image="/images/VerifyResults.webp"
            imageAlt="An hourglass beside a laptop during a work discussion"
          >
            <p>
              Comtech Associates implemented a Fortinet Secure SD-WAN solution
              for Karakoram Bank (KCBL), supporting connectivity, reliability
              and security across its branches as part of the bank&apos;s
              digital transformation.
            </p>
            <div className="mt-6">
              <Btn href="/contact-us">Get in Touch Today</Btn>
            </div>
          </Feature>
        </section>

        <section className="wrap sec mt-40!">
          <h2 className={`${H2} mx-auto max-w-[760px] text-center`}>
            Why Businesses Trust Comtech Associates
            <br />
            With Their Network
          </h2>
          <div className="mt-14 grid gap-6 md:grid-cols-2 min-[1101px]:grid-cols-4">
            {trust.map(([title, text]) => (
              <GlowCard key={title} className="h-full">
                <CardText title={title} text={text} />
              </GlowCard>
            ))}
          </div>
        </section>
      </div>

      {/* FAQ band */}
      <div
        className="relative isolate mx-auto mt-16 w-[94%] max-w-[1764px] rounded-[40px] py-10"
        style={{ background: bandB }}
      >
        <section className="wrap sec">
          <PinnedFaq
            items={faq}
            head={
              <>
                <h2 className={H2}>
                  Frequently
                  <br />
                  Asked Questions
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

      <section className="wrap sec mt-16">
        <SecHead
          title="You Might Also Need"
          sub="Explore related services that support a connected, secure and well-managed IT environment."
        />
        <div className="grid gap-6 md:grid-cols-3 min-[1101px]:grid-cols-3">
          {more.map(([title, text, label, href]) => (
            <GlowCard key={title} className="flex h-full flex-col">
              <CardText title={title} text={text} />
              <div className="pt-8">
                <Btn href={href}>{label}</Btn>
              </div>
            </GlowCard>
          ))}
        </div>
      </section>

      <CtaPanel
        title="Plan Your Network and IT Infrastructure"
        text="Tell us about your sites, existing systems and infrastructure goals. Our team can help you identify the right next steps."
        label="Discuss Your Requirements"
      />
    </main>
  );
}
