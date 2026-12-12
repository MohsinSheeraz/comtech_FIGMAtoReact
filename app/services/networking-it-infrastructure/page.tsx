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
    keywords: "",
  });
}

const capabilities = [
  "Enterprise switching, routing and wireless, including LAN and WAN design and VLAN configuration",
  "SD-WAN for centrally managed, secure connectivity between offices and branches",
  "Structured cabling for new offices, data centers and campus expansions",
  "Network monitoring and management that catches degradation before it becomes an outage",
  "Network security, including segmentation and network access control (NAC)",
  "Acceptance testing, as-built documentation and customer handover on every project",
  "IP telephony and video conferencing integration, and IP surveillance and CCTV networking",
  "Industrial networking and connectivity accessories, where the environment requires it",
];

const steps: [string, string, string][] = [
  [
    "01",
    "Discover & Assess",
    "A site survey, current-state review and traffic assessment.",
  ],
  [
    "02",
    "Consult & Design",
    "Architecture sized to your traffic, sites, uptime targets and growth plan.",
  ],
  [
    "03",
    "Deploy & Integrate",
    "Installation and migration sequenced to minimize planned downtime.",
  ],
  [
    "04",
    "Validate & Handover",
    "Acceptance testing, as-built documentation and knowledge transfer to your team.",
  ],
  [
    "05",
    "Manage & Optimize",
    "Monitoring, support and capacity planning after go-live.",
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
  ["Security Built In", "Compliance and segmentation planned from day one."],
  [
    "Support After Go-Live",
    "Deployment, maintenance, licensing, warranty and technical support.",
  ],
];

const faq: [string, string][] = [
  [
    "What causes network downtime, and how do you prevent it?",
    "Most enterprise downtime traces back to hardware failure, misconfiguration or capacity limits. Prevention comes down to redundant design, proactive monitoring and planned capacity.",
  ],
  [
    "What is SD-WAN, and do I need it?",
    "SD-WAN centrally manages and secures connections between locations. It is worth considering once you have more than a couple of branch sites.",
  ],
  [
    "Do you support hardware we already have in place?",
    "Yes. Comtech Associates integrates with and supports existing networking hardware alongside our partner platforms.",
  ],
  [
    "How much does structured cabling cost?",
    "It depends on building size, cable category and existing infrastructure. We scope it after a site survey.",
  ],
  [
    "Do you provide VoIP setup for call centers and BPOs?",
    "Yes. VoIP infrastructure designed for contact center call volume and uptime.",
  ],
];

const more = [
  [
    "Cybersecurity",
    "Security controls built on top of the network architecture.",
    "Explore Cybersecurity",
    "/services/cyber-security",
  ],
  [
    "Data Center & Cloud Solutions",
    "Servers, storage and connectivity for the systems your data lives on.",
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
            Enterprise Networks
            <br />
            Designed for Uptime
          </>
        }
        text={
          <>
            Comtech Associates designs, deploys and manages enterprise network
            infrastructure for banks, hospitals, telecom operators and large
            organizations, built on Cisco, Huawei, HPE Aruba, H3C and other
            leading platforms.
          </>
        }
        primary="Talk to Our Network Team"
        secondary="Explore Cybersecurity"
        secondaryHref="/services/cyber-security"
      />

      <Stats
        className="mt-8"
        items={[
          ["10+ Years", "Network Experience"],
          ["1000+", "Projects Delivered"],
          ["24/7", "Monitoring"],
        ]}
        interactive
      />

      <section className="sec relative">
        <div className="wrap">
          <SecHead
            title={
              <>
                Everything Your Network Needs, <br /> End to End
              </>
            }
            sub="We build and manage the network as one connected system, so nothing is left as someone else’s problem."
          />
        </div>
        <div className="wrap grid gap-6 md:grid-cols-2 min-[1101px]:grid-cols-4">
          {capabilities.map((text) => (
            <GlowCard key={text} className="h-full">
              <p className="text-[18px] leading-[31px] text-white">{text}</p>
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
              One Team, Every
              <br />
              System Working
              <br />
              Together
            </h2>
            <div>
              <p className={P}>
                The hardest part of enterprise IT is getting every system to
                work as one. Our system integration practice connects
                networking, security and infrastructure into a single
                environment.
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
            title="Security Built Into the Network"
            image="/images/Privacy_Protection.webp"
            imageAlt="A digital shield protecting a lock on a connected network"
          >
            <p>
              Segmentation and access controls are designed into the network
              from the start, to support the compliance requirements your sector
              carries.
            </p>
          </Feature>

          <Feature
            title="Built for Environments Where Downtime Is Not an Option"
            flip
            image="/images/networkingservicepageSection2.png"
            imageAlt="Two professionals reviewing a tablet outside an office building"
          >
            <p>
              Hospital networks where a dropped connection can delay patient
              care, campus networks that keep every classroom and lab connected,
              and contact center and BPO networks with VoIP.
            </p>
          </Feature>

          <Feature
            title="Results You Can Verify"
            image="/images/networkingservicepageSection3.png"
            imageAlt="An hourglass beside a laptop during a work discussion"
          >
            <p>
              Comtech Associates deployed Fortinet Secure SD-WAN for Karakoram
              Bank (KCBL), linking branch locations over encrypted, centrally
              managed connections. A complete network infrastructure was also
              built from a bare facility for Karwan-e-Hayat.
            </p>
            <div className="mt-6">
              <Btn href="/contact-us">Get in Touch Today</Btn>
            </div>
          </Feature>
        </section>

        <section className="wrap sec mt-40!">
          <h2 className={`${H2} mx-auto max-w-[760px] text-center`}>
            Why Enterprises Trust Comtech Associates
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
        title="Let’s Build a Network That Performs"
        text="Whether you are outgrowing your current network or building a new office, our network team will design it around your traffic, sites and growth."
        label="Design My Network"
      />
    </main>
  );
}
