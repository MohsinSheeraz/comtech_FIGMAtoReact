import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata } from "@/lib/page-seo";
import { Btn } from "@/components/Button";
import { CtaPanel } from "@/components/CtaPanel";
import { CaseStudyCard, type Project } from "@/components/CaseStudyCard";
import { Hero } from "@/components/Hero";
import { PageGlows } from "@/components/Glow";
import { SecHead } from "@/components/SecHead";
import { Stats } from "@/components/Stats";
import { GlowCard, Underline } from "@/components/PartnersUI";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/case-study", {
    alternates: { canonical: "https://comtech.net.pk/case-study" },
  });
}

const frameBg =
  "linear-gradient(180deg, transparent 8.06%, rgba(69, 22, 187, 0.42) 43.03%, #040404 80.62%)";

const projects: Project[] = [
  {
    slug: "bankislami",
    logo: "/images/bankIslamiLogo.png",
    tags: ["BANKING", "CISCO ACI", "DISASTER RECOVERY"],
    client: "BankIslami Pakistan Limited",
    title: "A Disaster Recovery Network Proven in a Live Drill",
    summary:
      "A disaster recovery site is only worth what it delivers on the day it is needed. Comtech Associates rebuilt the network behind BankIslami’s DR site on Cisco ACI, then proved it in a drill.",
  },
  {
    slug: "samba-bank",
    logo: "/images/sambabankLogo.png",
    tags: ["BANKING", "SD-WAN", "NATIONWIDE CONNECTIVITY"],
    client: "Samba Bank",
    title: "One Network for ATMs Across the Country",
    summary:
      "ATMs at petrol pumps across Pakistan have to behave like a single network. Comtech Associates connected them on a Pan-Pakistan SD-WAN built for reliability and central control.",
  },
  {
    slug: "karwan-e-hayat",
    logo: "/images/karwanehayatLogo.png",
    tags: ["NETWORK INFRASTRUCTURE", "AFTER-SALES SUPPORT"],
    client: "Karwan-e-Hayat",
    title: "From an Empty Facility to a Working Network",
    summary:
      "Comtech Associates took Karwan-e-Hayat from a bare facility to a complete, working network, and stayed on as its support partner.",
  },
];

type MoreProject = { tag: string; client: string; logo: string; text: string };

const moreProjects: MoreProject[] = [
  {
    tag: "FIREWALL & NETWORK INFRASTRUCTURE",
    client: "NTS Pakistan",
    logo: "/images/clients/nts-pakistan.webp",
    text: "Comtech Associates successfully delivered firewall security and network infrastructure solutions for NTS Pakistan, strengthening its network security, reliability, and overall infrastructure performance.",
  },
  {
    tag: "WI-FI INFRASTRUCTURE",
    client: "Punjab Development (PRIDE)",
    logo: "/images/clients/punjab-pride.webp",
    text: "Comtech Associates successfully delivered the Wi-Fi infrastructure project for Punjab Resource Improvement and Digital Effectiveness (PRIDE) program, providing reliable and efficient wireless connectivity to support seamless network access across the organization.",
  },
  {
    tag: "FIREWALL & CCTV SURVEILLANCE",
    client: "Pak Qatar",
    logo: "/images/clients/pak-qatar.webp",
    text: "Comtech Associates successfully delivered firewall connectivity and infrastructure enhancement solutions for Pak Qatar Takaful Limited, along with a Pan-Pakistan CCTV project to strengthen security and surveillance across multiple locations.",
  },
  {
    tag: "SMARTNET & SCA SUPPORT",
    client: "Iqra University",
    logo: "/images/clients/iqra-university.webp",
    text: "Comtech Associates successfully provided SmartNet and SCA support for Iqra University, supporting its network and security infrastructure with reliable technical assistance and ongoing expertise.",
  },
  {
    tag: "CISCO ISE SUPPORT",
    client: "Jazz",
    logo: "/images/clients/jazz.webp",
    text: "Comtech Associates successfully supported Cisco ISE renewal and contract requirements for Jazz, ensuring continued access to critical network security and identity services with reliable technical and contractual support.",
  },
  {
    tag: "NETWORK & SECURITY",
    client: "International Steels Limited",
    logo: "/images/clients/international-steels.webp",
    text: "Comtech Associates successfully delivered a network infrastructure and security enhancement project for International Steels Limited, strengthening network performance, security and overall infrastructure reliability to support seamless business operations.",
  },
  {
    tag: "BUSINESS CRITICAL SERVICES",
    client: "JS Bank",
    logo: "/images/clients/js-bank.webp",
    text: "Comtech Associates delivered Business Critical Services (BCS) for JS Bank, providing expert support and advisory services to optimize, secure, and transform its IT infrastructure through proactive guidance, analytics, and automation.",
  },
  {
    tag: "NETWORK & WIRELESS",
    client: "Soorty Enterprises",
    logo: "/images/clients/soorty-enterprises.webp",
    text: "Comtech Associates successfully delivered a network and wireless enhancement project for Soorty Enterprises, improving connectivity, network performance, and overall infrastructure reliability to support seamless operations.",
  },
  {
    tag: "LAPTOP SUPPLY",
    client: "Punjab Life Insurance",
    logo: "/images/clients/punjab-life-insurance.webp",
    text: "Comtech Associates successfully delivered 268 laptops for Punjab Life Insurance, supporting the organization’s technology requirements with reliable computing solutions for its workforce.",
  },
  {
    tag: "WIRELESS & NETWORK",
    client: "Utopia Industries",
    logo: "/images/clients/utopia-industries.webp",
    text: "Comtech Associates successfully delivered a wireless and network enhancement project for Utopia Industries, improving connectivity, network performance, and overall infrastructure reliability to support seamless business operations.",
  },
  {
    tag: "SERVER & NETWORK",
    client: "IDP",
    logo: "/images/clients/idp.webp",
    text: "Comtech Associates successfully delivered the server infrastructure and network enhancement project for IDP, strengthening its IT environment with improved infrastructure, connectivity and overall network performance.",
  },
  {
    tag: "SMARTNET & SCA SUPPORT",
    client: "Indus Hospital",
    logo: "/images/clients/indus-hospital.webp",
    text: "Comtech Associates successfully provided SmartNet and SCA support for Indus Hospital, ensuring reliable technical assistance for its critical network and security infrastructure.",
  },
  {
    tag: "MERAKI WI-FI",
    client: "British Council",
    logo: "/images/clients/british-council.webp",
    text: "Comtech Associates successfully delivered the Meraki Wi-Fi infrastructure project for British Council, enhancing wireless connectivity, network performance and reliability across its facilities.",
  },
  {
    tag: "MERAKI WI-FI",
    client: "Komatsu Pakistan Soft (Pvt.) Ltd.",
    logo: "/images/clients/komatsu-pakistan-soft.webp",
    text: "Comtech Associates completed the Meraki Wi-Fi infrastructure deployment for Komatsu Pakistan Soft (Pvt.) Ltd., establishing a robust wireless environment designed for smooth connectivity, better network efficiency, and dependable day-to-day operations.",
  },
  {
    tag: "FORTINET FIREWALL",
    client: "Ghulam Ishaq Khan University",
    logo: "/images/clients/ghulam-ishaq-khan-university.webp",
    text: "Comtech Associates successfully delivered the Fortinet firewall infrastructure and communication project for Ghulam Ishaq Khan Institute (GIK), strengthening network security while enabling reliable and efficient communication across the institute’s IT environment.",
  },
  {
    tag: "WI-FI & SECURITY",
    client: "Brookes Pharma",
    logo: "/images/clients/brookes-pharma.webp",
    text: "Comtech Associates successfully delivered a Wi-Fi and security enhancement project for Brookes Pharma, strengthening wireless connectivity, network security and overall infrastructure performance.",
  },
];

// const testimonials = [
//   {
//     quote:
//       "Working with the team was a great experience. Their networking solutions improved our connectivity, strengthened our infrastructure, and helped us achieve a more reliable and secure network environment.",
//     name: "John Kendy",
//     role: "IT Infrastructure Manager, Tech Core Solutions",
//   },
//   {
//     quote:
//       "Working with the team was a great experience. Their networking solutions improved our connectivity, strengthened our infrastructure, and helped us achieve a more reliable and secure network environment.",
//     name: "John Kendy",
//     role: "IT Infrastructure Manager, Tech Core Solutions",
//   },
// ];

/* ---------- pieces ---------- */

const MoreProjectCard = ({ tag, client, logo, text }: MoreProject) => (
  <div className="w-[320px] shrink-0 sm:w-[380px]">
    <GlowCard className="relative h-full">
      {/* circular client logo, same placement as the featured cards above */}
      <span className="absolute -top-9 right-8 z-10 block size-[88px] overflow-hidden rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.45)] sm:size-[96px]">
        <Image
          src={logo}
          alt={`${client} logo`}
          width={96}
          height={96}
          className="size-full object-cover"
        />
      </span>
      <p className="text-[12px] font-medium tracking-[0.12em] text-white/75">
        {tag}
      </p>
      <h3 className="mt-5 text-[20px] font-medium leading-[28px] tracking-tight text-white">
        {client}
      </h3>
      <p className="mt-3 text-[18px] leading-[25px] text-white/90">{text}</p>
    </GlowCard>
  </div>
);

/* ---------- page ---------- */

export default function CaseStudies() {
  return (
    <main>
      <PageGlows variant="inner" />

      <Hero
        logos={false}
        eyebrow="Case Studies"
        title={
          <>
            Enterprise Infrastructure,
            <br />
            Delivered and Proven
          </>
        }
        text="Comtech Associates designs, deploys and supports the network, security and data center infrastructure that banks and large organizations depend on. These projects show how we work: understand the requirement, design the right architecture, and prove that it performs."
        primary="Explore Our Projects"
        primaryHref="#featured-projects"
        secondary="Let's Connect"
        secondaryHref="/contact-us"
      />

      <Stats
        interactive
        items={[
          ["1000+", "Projects Delivered"],
          ["15", "Technology Partners"],
          ["6", "Sectors Served"],
        ]}
      />

      {/* gradient frame: the three featured projects */}
      <div
        className="relative isolate mx-auto mt-16 w-[94%] max-w-[1764px] rounded-[40px] pb-16"
        style={{ background: frameBg }}
      >
        {/* 2 cards per row; a lone last card is centered. gap-y > 36px so the logo badges clear the row above */}
        <section
          id="featured-projects"
          className="wrap flex scroll-mt-28 flex-wrap justify-center gap-x-10 gap-y-16 pt-16 lg:pt-20"
        >
          {projects.map((p) => (
            <div key={p.slug} className="w-full lg:w-[calc(50%-1.25rem)]">
              <CaseStudyCard p={p} />
            </div>
          ))}
        </section>
      </div>

      {/* more client projects: auto-scrolling strip */}
      <section className="sec mt-16!" aria-labelledby="more-projects">
        <div className="wrap">
          <SecHead
            title={<span id="more-projects">More Client Projects</span>}
            sub="A selection of further deployments across sectors. Each strip links to its own case study once approved."
          />
        </div>
        {/* pt-12 leaves room for the logo badges that overlap each card's top edge */}
        <div className="cs-marquee mt-4 overflow-hidden pt-12">
          <div className="cs-marquee-track flex w-max gap-6 pr-6">
            {/* two copies: the keyframe moves the track by exactly one copy (-50%) */}
            {[...moreProjects, ...moreProjects].map((p, i) => (
              <div
                key={i}
                className="flex"
                aria-hidden={i >= moreProjects.length || undefined}
              >
                <MoreProjectCard {...p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* client voice */}
      {/* <section className="wrap sec mt-16!">
        <SecHead
          title="Our Satisfied Clients"
          sub="A selection of further deployments across sectors. Each strip links to its own case study once approved."
        />
        <div className="grid gap-8 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <GlowCard key={i} className="h-full">
              <p className="text-[20px] leading-[32px] tracking-tight text-white lg:text-[24px] lg:leading-[38px]">
                “{t.quote}”
              </p>
              <Underline className="mt-8" />
              <p className="mt-6 text-[20px] font-medium text-white lg:text-[24px]">
                {t.name}
              </p>
              <p className="mt-1 text-[18px] text-[#c4adff] lg:text-[20px]">
                {t.role}
              </p>
            </GlowCard>
          ))}
        </div>
      </section> */}
      <CtaPanel
        title="Next-Generation Network Infrastructure"
        text="Networking is the foundation of modern communication, connecting computers, servers, and devices to share information efficiently. From small office networks to large enterprise infrastructures, reliable networking ensures seamless connectivity, enhanced security, and better performance."
        label="Request a Campus IT Assessment"
      />
    </main>
  );
}
