import Image from "next/image";
import Link from "next/link";
import { Btn } from "@/components/Button";
import { Hero } from "@/components/Hero";
import type { HeroSlide } from "@/components/HeroCarousel";
import { PageGlows } from "@/components/Glow";
import { SecHead } from "@/components/SecHead";
import { Stats } from "@/components/Stats";
import { CtaPanel } from "@/components/CtaPanel";
import { ServiceCard, StatementCard } from "@/components/ServiceCard";
import { ResourcesCard } from "@/components/ResourcesCard";
import { services } from "@/lib/services";
// import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { PartnerSlider } from "@/components/PartnerSlider";
import { TechnologySection } from "@/components/TechnologySection";
import { PinnedStory } from "@/components/Pinnedstory";
import { Reveal } from "@/components/Reveal";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import { DEFAULT_OG_IMAGE_URL } from "@/lib/og-image";
import {
  FaCloud,
  FaCogs,
  FaKey,
  FaNetworkWired,
  FaShieldAlt,
} from "react-icons/fa";
import type { IconType } from "react-icons";
import { CeoQuote } from "@/components/CeoQuote";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/", {
    alternates: {
      canonical: "https://comtech.net.pk/",
    },
    openGraph: {
      type: "website",
      url: "https://comtech.net.pk/",
      images: [
        {
          url: DEFAULT_OG_IMAGE_URL,
          width: 1200,
          height: 630,
          alt: "Comtech Associates IT solutions across Pakistan",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      images: [DEFAULT_OG_IMAGE_URL],
    },
  });
}

const why: [string, string][] = [
  [
    "One Point of Accountability",
    "Networking, security, data center and support are coordinated by one team, so there is a single owner for the outcome.",
  ],
  [
    "Multi-Vendor Expertise",
    "We design across the platforms our partners provide and choose the right fit for each requirement.",
  ],
  [
    "Designed for Regulated Environments",
    "Our practices support compliance requirements in banking, healthcare, telecom and government.",
  ],
  [
    "Support After Go-Live",
    "Maintenance, licensing, warranty and technical support continue after deployment.",
  ],
  [
    "Security Operations Support",
    "Round-the-clock monitoring and response for organizations that need coverage beyond business hours.",
  ],
  [
    "Proven Delivery",
    "More than 1,000 projects delivered across banking, telecom, healthcare, government and enterprise.",
  ],
  // [
  //   "Certified Where It Counts",
  //   "Cisco, Fortinet, Huawei, Dell, HPE, and Kaspersky, among others, have confirmed technology partnerships.",
  // ],
];

const fullIndustries: [string, string, string][] = [
  [
    "Banking & Financial Services",
    "Mission-critical infrastructure, secure branch connectivity and disaster recovery.",
    "/industries/banking-and-finance",
  ],
  [
    "Telecommunications",
    "Carrier-grade networking and infrastructure support.",
    "/industries/telecom",
  ],
  [
    "Healthcare",
    "Always-on systems that protect patient data and support clinical operations.",
    "/industries/healthcare",
  ],
  [
    "Government & Public Sector",
    "Secure, standards-aligned infrastructure for public services.",
    "/industries/government-public-sector",
  ],
  [
    "Education",
    "Campus-wide connectivity, secure access and managed IT.",
    "/industries/education",
  ],
  [
    "Enterprise",
    "Multi-site infrastructure and lifecycle support for large organizations.",
    "/industries/enterprise",
  ],
];

const ourClients: [string, string, string, string, string][] = [
  // [
  //   "BankIslami Pakistan Limited",
  //   "Cisco ACI Fabric for the Disaster Recovery Network",
  //   "Comtech Associates deployed and operationalized a Cisco ACI fabric for the bank’s disaster recovery network, migrating Layer 2 and Layer 3 connectivity for the DR site’s servers, chassis and service devices. A full DR drill run on Cisco ACI confirmed the new infrastructure was ready.",
  //   "/case-study/bankislami",
  //   "/images/bankIslamiLogo.png",
  // ],
  [
    "Samba Bank",
    "Pan-Pakistan SD-WAN for a Distributed ATM Network",
    "Comtech Associates delivered an SD-WAN connecting Samba Bank’s ATMs at Aramco petrol pumps across the country. The bank manages a geographically distributed ATM estate with consistent connectivity, stronger performance and centralized control.",
    "/case-study/samba-bank",
    "/images/sambabankLogo.png",
  ],
  [
    "Karwan-e-Hayat",
    "A Complete Network, Built From the Ground Up",
    "Comtech Associates built the full network infrastructure for Karwan-e-Hayat, taking a bare facility to a working, supported network, and continues to provide after-sales support.",
    "/case-study/karwan-e-hayat",
    "/images/karwanehayatLogo.png",
  ],
  // [
  //   "More Client Success Stories",
  //   "Explore Our Wider Client Portfolio",
  //   "From campus Wi-Fi and firewall security to Cisco services and managed support, see how Comtech Associates supports organizations across sectors.",
  //   "Explore All Case Studies",
  // ],
];

const driveImages = [
  {
    src: "/images/whatDriveus1.png",
    alt: "Colleagues collaborating around a laptop",
  },
  {
    src: "/images/whatDriveus2.png",
    alt: "Colleagues discussing a project around a laptop",
  },
  {
    src: "/images/whatDriveus3.png",
    alt: "A team reviewing charts and business reports",
  },
  {
    src: "/images/whatDriveus4.png",
    alt: "Colleagues planning together at a table",
  },
  {
    src: "/images/whatDriveus5.png",
    alt: "A digital security lock protecting network equipment",
  },
  {
    src: "/images/whatDriveus6.png",
    alt: "Colleagues working together at a computer",
  },
];

const serviceIcons: Record<string, IconType> = {
  "/services/networking-it-infrastructure": FaNetworkWired,
  "/services/cyber-security": FaShieldAlt,
  "/services/data-center": FaCloud,
  "/services/managed-it-services": FaCogs,
  "/services/licensing-support-turnkey": FaKey,
};

const homeServiceCopy: Record<string, { summary: string; p: string }> = {
  "/services/networking-it-infrastructure": {
    summary: "Enterprise switching, routing, wireless and SD-WAN.",
    p: "Enterprise switching, routing, wireless and SD-WAN, planned, deployed and supported on Cisco, Huawei, HPE Aruba, H3C and other leading platforms.",
  },
  "/services/cyber-security": {
    summary: "Firewalls, endpoint protection and 24x7 threat monitoring.",
    p: "Next-generation firewalls, endpoint protection, email security, web filtering and threat detection, with 24x7 monitoring from our security operations team.",
  },
  "/services/data-center": {
    summary: "Servers, storage, backup and hybrid cloud solutions.",
    p: "Servers and storage, hyper-converged infrastructure, backup and disaster recovery, and hybrid cloud, with power and cooling planned alongside.",
  },
  "/services/managed-it-services": {
    summary: "Managed IT, staffing, lifecycle and support services.",
    p: "Managed IT, staff augmentation, asset lifecycle management, desktop support, and deployment, maintenance, licensing and warranty support.",
  },
  "/services/licensing-support-turnkey": {
    summary: "Licensing, warranty and turnkey deployment.",
    p: "Enterprise licensing, warranty and technical support, and turnkey deployments that work from day one and stay supported.",
  },
};

const homeServices = services.map((service) => ({
  ...service,
  ...(homeServiceCopy[service.href] ?? {}),
}));

// Home hero. Edit the slides here. The main CTA (below, in <Hero>) is the same on every slide.
// title: "\n" = line break, {curly braces} = purple highlight.
const homeHeroSlides: HeroSlide[] = [
  {
    title: "Networking, Cybersecurity,\n{Cloud AI & Data Centers}",
    text: "Comtech Associates brings together leading technology partnerships, technical expertise and comprehensive IT capabilities to deliver integrated solutions for organizations worldwide. From consulting and procurement to implementation, integration and ongoing support, we help enterprises build secure, reliable and future-ready IT environments through one trusted partner.",
    secondary: "Meet Our Technology Partners",
    secondaryHref: "/partners",
  },
  {
    title: "Four Cisco Partner Categories.\n{One Trusted Team.}",
    text: "Comtech Associates is a Cisco partner across Networking, Security, Services, and Cloud and AI Infrastructure, with competencies including Extended Detection and Response. One team to design, deploy and support your Cisco environment.",
    secondary: "Explore Cisco Solutions",
    secondaryHref: "/partners/cisco",
  },
  {
    title: "ITCN Asia 2026\n{Highlights}",
    text: "Comtech Associates took part in the 28th ITCN Asia as Silver Sponsor with Cisco, presenting networking, cybersecurity and data center solutions at Expo Centre Karachi, 22 to 24 September 2026.",
    secondary: "View Event Highlights",
    secondaryHref: "/events",
  },
];

export default function Home() {
  return (
    <main>
      <PageGlows />
      <Hero
        eyebrow="ENTERPRISE IT SOLUTIONS"
        title={homeHeroSlides[0].title.replace(/[{}]/g, "").replace("\n", " ")}
        primary="Talk to Our Solutions Team"
        primaryHref="/contact-us"
        primaryModal
        slides={homeHeroSlides}
        globe
      />

      <section className="wrap mt-8!">
        <p className="mb-3 text-center text-[12px] font-semibold uppercase tracking-[.16em] text-[#b79cff]">
          At a Glance
        </p>
        <h2 className="h2-lead mb-5 text-center text-[34px] font-medium leading-[42px] tracking-tighter sm:text-[46px] sm:leading-[54px]">
          A Decade of Building Pakistan&apos;s Digital Backbone
        </h2>
        <Stats />
      </section>

      <section className="wrap sec">
        <div className="split">
          <div className="card big">
            <p className="mb-5 text-[12px] font-semibold uppercase tracking-[.16em] text-[#b79cff]">
              Who We Are
            </p>
            <h2 className="h2 tracking-tighter! leading-[1.2]! min-[1101px]:leading-13!">
              An enterprise infrastructure partner,
              <br />
              <span className="-mt-2 gt tracking-tighter! ">
                accountable from design to support.
              </span>
            </h2>
            <span className="bar mt-2!" />
            <p className="text-xl! leading-[31px]! tracking-tighter!">
              Every enterprise runs on its infrastructure: the switches,
              servers, firewalls and connections that decide whether operations
              keep pace or stall. Comtech Associates has spent more than a
              decade designing, deploying and supporting that infrastructure for
              banks, telecom operators, healthcare providers, government bodies
              and large enterprises. Our scope covers enterprise networking,
              cybersecurity, data center and cloud, and IT and managed services,
              delivered as one coordinated capability rather than isolated
              projects.
            </p>

            {/* <div className="row" style={{ marginTop: 30 }}>
              <Btn href="/contact-us">Connect with Us</Btn>
              <Btn v="o" href="/services">
                Explore our Services
              </Btn> 
            </div> */}
          </div>
          <div className="side">
            <div className="purple flex items-center justify-center p-10! text-3xl! md:px-13! md:py-16! md:text-auto!">
              Listen before recommending. Understand before proposing. Solve
              before selling.
            </div>
            {/* The photo fills its own wrapper (fill = absolutely positioned). It used to be
                a grid item with height:100%, which iOS Safari resolved against the whole
                .side grid (~2.3x too tall), so it spilled over the next section's heading. */}
            <div className="relative w-full max-[1100px]:aspect-[490/323]">
              <Image
                src="/images/home1stImage.png"
                alt="Two business professionals shaking hands in front of network screens"
                fill
                sizes="(min-width: 1101px) 33vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="wrap sec md:hidden">
        <div className="mx-auto max-w-[1050px]">
          <div className="mb-6 text-center">
            <p className="mb-3 text-[12px] font-semibold uppercase tracking-[.16em] text-[#b79cff]">
              What We Do
            </p>
            <h2 className="text-[30px] font-medium leading-[38px] tracking-tighter sm:text-[40px] sm:leading-[48px]">
              Five capabilities. One accountable partner.
            </h2>
            <p className="mx-auto mt-3 max-w-[720px] text-[16px] leading-[26px] tracking-tight text-white/75 sm:text-[18px] sm:leading-[29px]">
              Each capability is designed to work with the others, so your
              network, security, data center and operations stay aligned.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {homeServices.map((service) => {
              const Icon = serviceIcons[service.href];
              return (
                <article
                  key={service.href}
                  className="card gborder-new bg-transparent! p-4!"
                >
                  <div className="flex items-start gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#7950e2]/15 text-[#b79cff]">
                      <Icon aria-hidden="true" size={20} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[16px] font-semibold leading-5 tracking-tight">
                        {service.t}
                      </h3>
                      <p className="mt-1 line-clamp-1 text-[14px] leading-5 text-white/70">
                        {service.summary}
                      </p>
                      <Link
                        href={service.href}
                        aria-label={`Explore ${service.t} services`}
                        className="mt-2 inline-flex items-center gap-1 text-[14px] font-medium text-[#b79cff] transition-colors hover:text-white"
                      >
                        Explore service
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="mt-4">
            <StatementCard />
          </div>
          <div className="mt-6 flex justify-center">
            <ResourcesCard />
          </div>
        </div>
      </section>

      <section className="wrap sec md:hidden">
        <SecHead
          title="What Drives Us"
          sub="The purpose behind every network we build, every system we secure, and every partnership we keep."
          cta
        />
        <div className="grid grid-cols-2 gap-3">
          {driveImages.map(({ src, alt }) => (
            <Image
              key={src}
              className="h-auto w-full rounded-[20px]"
              src={src}
              alt={alt}
              width={276}
              height={276}
            />
          ))}
        </div>
        <div className="mt-8 grid gap-4">
          <article className="card gborder-new p-6">
            <h2 className="h3">Mission</h2>
            <p className="mt-3 text-[16px] leading-[27px] tracking-tight">
              We deliver reliable networking, security, and IT solutions by
              integrating technical expertise, innovation, and exceptional
              service to build lasting partnerships and enable sustainable
              business growth.
            </p>
          </article>
          <article className="card gborder-new p-6">
            <h2 className="h3">Vision</h2>
            <p className="mt-3 text-[16px] leading-[27px] tracking-tight">
              To be a trusted leader in network and IT solutions, enabling
              digital transformation through innovative, secure, and scalable
              technologies that empower business growth and long-term success.
            </p>
          </article>
        </div>
      </section>

      <section className="panel pan-a mb-40! hidden md:block">
        <div className="wrap">
          <SecHead
            eyebrow="WHAT WE DO"
            title="Five capabilities. One accountable partner."
            sub="Each capability is designed to work with the others, so your network, security, data center and operations stay aligned."
          />
          <div className="g3">
            {homeServices.map((service) => (
              <ServiceCard
                className="gborder-new bg-transparent!"
                key={service.t}
                {...service}
              />
            ))}
            <div className="flex h-full flex-col gap-6 ">
              <StatementCard className="h-auto! flex-1 justify-center" />
              <ResourcesCard />
            </div>
          </div>
          {/* <SecHead
            className="mt-16 min-[1101px]:mt-40"
            title="What Drives Us"
            sub="The purpose behind every network we build, every system we secure, and every partnership we keep."
            cta
          />
          <div className="mx-auto mb-10 flex w-full max-w-[1230px] items-center overflow-visible min-[1101px]:mb-20">
            {driveImages.map(({ src, alt }, index) => (
              <div
                key={src}
                className={`relative z-0 w-[20.83%] shrink-0 origin-center transition-transform duration-300 ease-out hover:z-30 hover:-translate-y-5 ${index ? "-ml-[5%]" : ""} ${index === 0 || index === 5 ? "translate-y-6" : index === 1 || index === 4 ? "translate-y-2" : ""}`}
              >
                <Image
                  className="h-auto w-full"
                  src={src}
                  alt={alt}
                  width={276}
                  height={276}
                />
              </div>
            ))}
          </div>
          <div className="mv mb-10">
            <div>
              <h2>Mission</h2>
              <p className="mt-10">
                We deliver reliable networking, security, and IT solutions by
                integrating technical expertise, innovation, and exceptional
                service to build lasting partnerships and enable sustainable
                business growth.
              </p>
            </div>
            <i className="gborder-new w-[0.5px]" />
            <div className="min-[1101px]:pl-10">
              <h2>Vision</h2>
              <p className="mt-10">
                To be a trusted leader in network and IT solutions, enabling
                digital transformation through innovative, secure, and scalable
                technologies that empower business growth and long-term success.
              </p>
            </div>
          </div> */}
        </div>
      </section>
      <section className="wrap mt-10! mb-20!">
        <div className="mx-auto w-full max-w-7xl rounded-[28px] gborder-new bg-gradient-to-br from-[#5724d8]/15 via-[#110e17] to-[#09080d] p-7 text-left shadow-[0_24px_80px_rgba(87,36,216,0.12)] sm:p-10 flex flex-col items-center text-center!">
          <p className="mb-4 text-[12px] font-semibold uppercase tracking-[.18em] text-[#c2a4ff]">
            Connected collaboration
          </p>
          <h2 className="text-[36px] font-medium leading-[1.08] tracking-[-.045em] text-white sm:text-[48px] sm:leading-[1.08]">
            Unified Communications &amp; Collaboration
          </h2>
          <p className="mt-5 max-w-[650px] text-[16px] leading-[28px] text-white/70 sm:text-[18px] sm:leading-[30px]">
            IP telephony, video conferencing and collaboration platforms from
            Cisco, Avaya, Poly and Grandstream, integrated with your network and
            security.
          </p>
          <div className="mt-8">
            <Btn href="/unified-communications">
              Explore Unified Communications
            </Btn>
          </div>
        </div>
      </section>

      <div>
        <PinnedStory
          glow={
            <div
              aria-hidden
              className="pointer-events-none absolute -right-[25%] top-0 -z-10 h-[1100px] w-[1100px] rounded-full blur-[110px] max-[1100px]:hidden"
              style={{
                background:
                  "radial-gradient(circle at center, rgba(40,80,255,0.7) 0%, rgba(40,80,255,0.4) 30%, rgba(40,80,255,0.12) 55%, transparent 75%)",
              }}
            />
          }
          head={
            <>
              <Reveal
                as="p"
                className="mb-5 text-[12px] font-semibold uppercase tracking-[.16em] text-[#b79cff]"
              >
                WHY COMTECH ASSOCIATES
              </Reveal>
              <Reveal
                as="h2"
                className="h2 text-[46px]! leading-[54px]! tracking-tighter!"
              >
                Why enterprises choose Comtech Associates.
              </Reveal>
              {/* <Btn v="p" href="/contact-us">
                Get in touch
              </Btn> */}
            </>
          }
          cards={why.map(([title, text], index) => (
            <div className="card" key={title}>
              <div
                className={`in gborder-new ${index === 0 ? "gborder-new" : ""}`}
              >
                <h3 className="h3 text-[26px] leading-[75px] tracking-tighter">
                  {title}
                </h3>
                <p className="text-[18px] leading-[31px] tracking-tighter">
                  {text}
                </p>
                {/* <Btn href="/contact-us">Connect with Us</Btn> */}
              </div>
            </div>
          ))}
          media={
            <Reveal as="div" className="card why-media" delay={0.15}>
              <Image
                src="/images/HomePageSlider_RightImage.png"
                alt="Business professionals meeting beneath a connected globe graphic"
                width={652}
                height={641}
              />
            </Reveal>
          }
        />
      </div>

      <section className="wrap sec mt-12!">
        <SecHead
          className="mb-4!"
          eyebrow="OUR CLIENTS"
          title={
            <>Infrastructure Delivered for Organizations That Depend on It</>
          }
          sub="Comtech Associates designs, deploys and supports the networks and data center infrastructure that banks and enterprises run on. These are three of the projects we are proud to have delivered."
        />
        <div className="mx-auto my-10">
          <div className="mx-auto grid grid-cols-1 gap-x-6 gap-y-12 px-5 pb-5 pt-14 md:grid-cols-2 xl:grid-cols-3">
            {ourClients.map(
              ([title, subtitle, text, href, logo], index) => (
                <Link
                  href={href}
                  className={`gborder-new card svc-hover relative flex h-full flex-col p-8 min-[1101px]:p-10 ${index === 0 ? "f" : ""}`}
                  key={title}
                >
                  <span className="svc-hover-bg" aria-hidden="true" />
                  <span className="absolute -top-9 right-8 z-10 grid size-[88px] place-items-center rounded-full bg-white shadow-[0_8px_24px_rgba(0,0,0,0.45)] sm:size-[96px]">
                    <Image
                      src={logo}
                      alt={`${title} logo`}
                      width={64}
                      height={64}
                      className="h-auto max-h-[60px] w-auto max-w-[60px] object-contain"
                    />
                  </span>
                  <h3 className="h3 pr-16 sm:pr-20">{title}</h3>
                  {subtitle && (
                    <p className="mt-2 text-[18px] leading-[28px] tracking-tighter text-white/90">
                      {subtitle}
                    </p>
                  )}
                  <p className="mt-4 text-[18px] leading-[27px] tracking-tighter text-white/75">
                    {text}
                  </p>
                </Link>
              ),
            )}
            {/* <StatementCard
              className="col-span-1 hidden"
              heading="More Client Success Stories"
              subheading="Explore Our Wider Client Portfolio"
              description="From campus Wi-Fi and firewall security to Cisco services and managed support, see how Comtech Associates supports organizations across sectors."
              ctaLabel="Explore All"
              ctaHref="/case-study"
            /> */}
          </div>
        </div>
      </section>

      <section id="partners" className="panel pan-b-new">
        <div className="wrap">
          <SecHead
            eyebrow="TECHNOLOGY PARTNERS"
            title="Meet Our Technology Partners"
            sub="Comtech Associates works with leading global technology providers across networking, security, data center and communications."
          />
        </div>
        <PartnerSlider />
        {/* <div className="wrap">
          <TestimonialCarousel />
        </div> */}
      </section>

      <section className="wrap sec mt-12!">
        <SecHead
          className="cta-spaced mb-8!"
          eyebrow="INDUSTRIES"
          title={<>Infrastructure for sectors where uptime matters.</>}
          // cta
        />
        <div className="card mt-0!">
          <div className="g3 p-5">
            {fullIndustries.map(([title, text, href], index) => (
              <Link
                href={href}
                className={`gborder-new card svc-hover p-12 ${index === 0 ? "f" : ""}`}
                key={title}
              >
                <span className="svc-hover-bg" aria-hidden="true" />
                <h3 className="h3">{title}</h3>
                <p>{text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <div className="mb-20 my-10">
        <CeoQuote title="A Message from Our CEO" />
      </div>
      <div>
        <TechnologySection />
      </div>

      <section className="wrap sec mt-16!">
        <SecHead
          className="mb-4!"
          eyebrow="CUSTOMER SUCCESS"
          title="Proven in Enterprise Banking"
          sub="Comtech Associates delivered a Cisco ACI data center deployment with a disaster recovery network migration for BankIslami."
        />
        <div className="card gborder-new mx-auto max-w-5xl rounded-[28px] bg-[#100a1b]/90 p-8 text-center sm:p-10 md:p-12">
          <p className="text-center font-medium text-white">
            Comtech Associates deployed Fortinet Secure SD-WAN for Karakoram
            Bank (KCBL), linking branch locations over encrypted connections.
          </p>
          <ul className="mt-5 list-none space-y-3 p-0 text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
            <li>
              <strong className="text-white">Customer challenge:</strong> data
              center infrastructure required modernization and improved
              operational visibility.
            </li>
            <li>
              <strong className="text-white">Technology solution:</strong>{" "}
              Cisco Application Centric Infrastructure (ACI) deployment with a
              disaster recovery network migration.
            </li>
            <li>
              <strong className="text-white">Business outcomes:</strong> [add
              approved implementation results and measurable benefits.]
            </li>
          </ul>
        </div>
      </section>

      <CtaPanel
        title="Let’s Build the Right Technology Solution"
        text="Tell us what you need to run, and our solutions team will recommend the right design, platforms and support model."
        label="Request a Consultation"
      />
    </main>
  );
}
