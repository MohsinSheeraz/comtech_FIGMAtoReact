import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import { Btn } from "@/components/Button";
import { CtaPanel } from "@/components/CtaPanel";
import { CaseStudyRow, type Project } from "@/components/CaseStudyRow";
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
    challenge:
      "A bank’s disaster recovery site is judged on one question: will it work when it is needed? For BankIslami, the answer depended on the network beneath it. The DR environment ran on established Cisco Nexus 5000 series switching, and the bank wanted a modern, streamlined foundation that its team could operate with confidence and test without risk.",
    approach:
      "Comtech Associates deployed and operationalized a Cisco Application Centric Infrastructure (ACI) fabric as the new backbone of the DR network. We then moved the site onto it. Layer 2 connectivity for every DR server, chassis and service device was migrated to the fabric, and Layer 3 routing was moved from the legacy switches to Fabric Gateway Switches integrated with ACI.",
    outcome:
      "The real test was a DR drill, run on the new Cisco ACI platform. It succeeded, confirming that the infrastructure was ready and reliable. BankIslami now runs its disaster recovery network on a modern, scalable, enterprise-grade platform that its team can trust.",
    cta: "Plan a Similar DR Network",
    focus: ["Cisco ACI","Data Center Networking","Disaster Recovery","Banking & Financial Services"],
  },
  {
    slug: "samba-bank",
    logo: "/images/sambabankLogo.png",
    tags: ["BANKING", "SD-WAN", "NATIONWIDE CONNECTIVITY"],
    client: "Samba Bank",
    title: "One Network for ATMs Across the Country",
    summary:
      "ATMs at petrol pumps across Pakistan have to behave like a single network. Comtech Associates connected them on a Pan-Pakistan SD-WAN built for reliability and central control.",
    challenge:
      "Samba Bank’s ATMs sit where customers need them: at Aramco petrol pumps across Pakistan. That convenience brings a networking challenge. Every machine is in a different place, and every one is expected to stay available. The bank needed consistent connectivity at all of them, managed as one estate rather than as hundreds of separate links.",
    approach:
      "Comtech Associates designed and implemented a Pan-Pakistan SD-WAN that treats the whole ATM estate as one network. Connectivity is secure and consistent at every location, and the network is monitored and managed centrally. The design was built for performance and reliability today, with the scalability to grow as the estate does.",
    outcome:
      "Samba Bank can now manage its distributed ATM infrastructure efficiently from a single point, with the performance, reliability and scalability that uninterrupted banking operations depend on.",
    cta: "Plan My Distributed Network",
    focus: ["SD-WAN","Network Infrastructure","Banking & Financial Services"],
  },
  {
    slug: "karwan-e-hayat",
    logo: "/images/karwanehayatLogo.png",
    tags: ["NETWORK INFRASTRUCTURE", "AFTER-SALES SUPPORT"],
    client: "Karwan-e-Hayat",
    title: "From an Empty Facility to a Working Network",
    summary:
      "Comtech Associates took Karwan-e-Hayat from a bare facility to a complete, working network, and stayed on as its support partner.",
    challenge:
      "Some networks are upgrades. This one began with nothing: a bare facility with no infrastructure at all. Karwan-e-Hayat needed a complete network, designed and installed as one system, so that the facility could operate with connectivity it could rely on.",
    approach:
      "Comtech Associates built the full network infrastructure from the ground up, using D-Link hardware, with a single team responsible for the build.",
    outcome:
      "The relationship did not end at handover. Comtech Associates continues to provide after-sales support, so the people who built the network are the people who look after it.",
    cta: "Plan My Facility Network",
    focus: ["Network Infrastructure","After-Sales Support"],
    outcomeHeading: "Beyond Go-Live",
  },
];

const moreProjects = [
  "ABC Client - Networking Title",
  "ABC Client - Networking Title",
  "ABC Client - Networking Title",
  "ABC Client - Networking Title",
];

const testimonials = [
  {
    quote:
      "Working with the team was a great experience. Their networking solutions improved our connectivity, strengthened our infrastructure, and helped us achieve a more reliable and secure network environment.",
    name: "John Kendy",
    role: "IT Infrastructure Manager, Tech Core Solutions",
  },
  {
    quote:
      "Working with the team was a great experience. Their networking solutions improved our connectivity, strengthened our infrastructure, and helped us achieve a more reliable and secure network environment.",
    name: "John Kendy",
    role: "IT Infrastructure Manager, Tech Core Solutions",
  },
];

/* ---------- pieces ---------- */

const MoreProjectCard = ({ title }: { title: string }) => (
  <div className="w-[320px] shrink-0 sm:w-[380px]">
    <GlowCard className="h-full">
      <p className="text-[12px] font-medium tracking-[0.12em] text-white/75">
        BANKING &amp; FINANCIAL SERVICES
      </p>
      <h3 className="mt-5 text-[20px] font-medium leading-[28px] tracking-tight text-white">
        {title}
      </h3>
      <p className="mt-3 text-[18px] leading-[25px] text-white/90">
        Networking is the foundation of modern communication, connecting
        computers, servers, and devices to share information efficiently.
      </p>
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
        secondary="Explore our Services"
        secondaryHref="/services"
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
        <section
          id="featured-projects"
          className="wrap flex scroll-mt-28 flex-col gap-10 pt-12 lg:gap-14 lg:pt-16"
        >
          {projects.map((p, i) => (
            <CaseStudyRow
              key={p.slug}
              p={p}
              flip={i % 2 === 1}
              defaultOpen={i === 0}
            />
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
        <div className="cs-marquee mt-10 overflow-hidden">
          <div className="cs-marquee-track flex w-max gap-6 pr-6">
            {[...moreProjects, ...moreProjects, ...moreProjects, ...moreProjects].map(
              (t, i) => (
                <div key={i} aria-hidden={i >= moreProjects.length || undefined}>
                  <MoreProjectCard title={t} />
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* client voice */}
      <section className="wrap sec mt-16!">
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
      </section>
      <CtaPanel
        title="Next-Generation Network Infrastructure"
        text="Networking is the foundation of modern communication, connecting computers, servers, and devices to share information efficiently. From small office networks to large enterprise infrastructures, reliable networking ensures seamless connectivity, enhanced security, and better performance."
        label="Request a Campus IT Assessment"
      />
    </main>
  );
}
