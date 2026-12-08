import Link from "next/link";
import { Btn } from "@/components/Button";
import { CtaPanel } from "@/components/CtaPanel";
import { Hero } from "@/components/Hero";
import { HowWeWork } from "@/components/HowWeWork";
import { PageGlows } from "@/components/Glow";
import { PinnedFaq } from "@/components/PinnedFaq";
import { SecHead } from "@/components/SecHead";
import { Stats } from "@/components/Stats";
import { NumberedCards } from "@/components/NumberedCards";
import { CardText, GlowCard } from "@/components/PartnersUI";

type ServicePageData = {
  slug: string;
  title: string;
  description: string;
  keyword: string;
  heroEyebrow?: string;
  heroTitle: string;
  heroText: string;
  ctaLabel: string;
  stats: [string, string][];
  capabilities: [string, string, string[]?][];
  capabilityList?: string[];
  steps: [string, string, string][];
  reasons: { title: string; text: string }[];
  faq: [string, string][];
  ctaTitle: string;
  ctaText: string;
  capabilitiesTitle?: string;
  capabilitiesIntro?: string;
  overviewTitle?: string;
  overviewIntro?: string;
  overviewCards?: {
    title: string;
    text: string;
    points?: string[];
  }[];
  stepsTitle?: string;
  reasonsTitle?: string;
  faqTitle?: string;
  midCtaLabel?: string;
  finalCtaLabel?: string;
  contentSections?: {
    title: string;
    paragraphs: string[];
    fullWidth?: boolean;
  }[];
  partnerSection?: { title: string; paragraphs: string[] };
  partnerCards?: {
    title: string;
    text: string;
    href: string;
  }[];
  industries?: string[];
  relatedServices?: {
    title: string;
    text: string;
    href: string;
    linkLabel: string;
  }[];
};

const baseServicePages: ServicePageData[] = [
  {
    slug: "cyber-security",
    title: "Managed Cyber Security Services in Pakistan",
    description:
      "Managed cybersecurity in Pakistan: 24/7 monitoring, VAPT, firewalls and incident response that protect your network, data and reputation.",
    keyword: "managed cybersecurity",
    heroTitle: "Enterprise Cybersecurity, Managed Around the Clock",
    heroText:
      "Comtech Associates delivers managed cybersecurity for banks, telecom operators, healthcare providers and enterprises: protection, monitoring and response from a dedicated security operations team.",
    ctaLabel: "Talk to Our Security Team",
    stats: [
      ["24/7", "Security Operations Support"],
      ["10+", "Years In Operation"],
      ["1000+", "Projects Delivered"],
      // ["4 Cities", "Nationwide"],
    ],
    capabilitiesTitle: "Full-Spectrum Protection, Built Around Your Business",
    capabilitiesIntro:
      "Managed security is the foundation: a security operations capability watching your environment around the clock, so incidents are caught before they spread.",
    overviewTitle: "What Managed Cybersecurity Covers",
    overviewIntro:
      "Practical managed cybersecurity for organizations that need their technology to support day-to-day operations and long-term growth.",
    overviewCards: [
      {
        title: "Endpoint Security",
        text: "Lock down every laptop, server, and mobile device, so one compromised endpoint never becomes a company-wide breach.",
      },
      {
        title: "Cloud Security",
        text: "Continuous configuration checks across AWS, Azure, and GCP catch misconfigurations before they become open doors.",
      },
      {
        title: "VAPT",
        text: "Our cybersecurity assessment services are scoped to your actual environment and aligned to ISO 27001, PCI DSS, and HIPAA standards.",
      },
      {
        title: "Incident Response & Digital Forensics",
        text: "Containment, root-cause investigation, and forensic evidence handling support regulatory or legal follow-up.",
      },
      {
        title: "Identity & Access Management",
        text: "Single sign-on and multi-factor authentication ensure only the right people access your systems.",
      },
      {
        title: "Threat Intelligence",
        text: "Track what is targeting your industry so defenses evolve ahead of attackers.",
      },
      {
        title: "Compliance & Governance",
        text: "Cybersecurity advisory and consulting aligned to ISO 27001, PCI DSS, HIPAA, GDPR, PECA 2024/25, and the SBP Cybersecurity Framework.",
      },
    ],
    stepsTitle: "How We Get You Secure",
    reasonsTitle: "Why Enterprises Trust Comtech With Their Security",
    faqTitle: "Straight Answers",
    capabilities: [],
    capabilityList: [
      "Next-generation firewalls and network security",
      "Endpoint protection, antivirus and EDR",
      "Email security and web filtering",
      "Threat detection, monitoring and threat intelligence",
      "Cloud security posture management across AWS, Azure and GCP",
      "Vulnerability assessment and penetration testing (VAPT)",
      "Incident response and digital forensics",
      "Identity and access management: single sign-on and multi-factor authentication",
      "Compliance and governance advisory",
    ],
    contentSections: [
      {
        title: "Compliance Without the Headache",
        paragraphs: [
          "We build security programs around the frameworks regulated organizations report against, including the SBP Cybersecurity Framework, PCI DSS, HIPAA and PECA, with ISO 27001 alignment where relevant.",
        ],
      },
      {
        title: "Enterprise-Grade Technology",
        paragraphs: [
          "Our security practice runs on platforms from Fortinet, Cisco, Kaspersky and Sangfor, chosen to fit each environment.",
        ],
      },
    ],
    steps: [
      [
        "01",
        "Assess",
        "A baseline audit of your security posture and compliance gaps.",
      ],
      [
        "02",
        "Design",
        "Security architecture mapped to your sector’s requirements.",
      ],
      [
        "03",
        "Deploy",
        "Implementation across network, endpoint, identity and cloud layers.",
      ],
      [
        "04",
        "Manage",
        "Ongoing monitoring, testing cadence and incident readiness.",
      ],
    ],
    reasons: [
      {
        title: "Multi-Vendor Security Expertise",
        text: "Fortinet, Cisco, Kaspersky and Sangfor platforms under one accountable team.",
      },
      {
        title: "24/7 Security Operations",
        text: "Round-the-clock monitoring and response.",
      },
      {
        title: "Compliance Built for Your Sector",
        text: "Programs built around the frameworks your regulators enforce.",
      },
      {
        title: "Whole-Environment View",
        text: "Experience across networking, data center and security together.",
      },
    ],
    faq: [
      [
        "Why can't my internal IT team just handle security?",
        "They can, alongside everything else on their plate. A dedicated security team whose only job is watching the environment catches what a part-time one misses.",
      ],
      [
        "What does a cybersecurity services company do day to day?",
        "Runs continuous monitoring, tests systems for weaknesses, responds quickly when something happens and keeps your protection current.",
      ],
      [
        "What does a penetration test cost?",
        "It depends on scope and environment size. VAPT engagements are scoped individually after an assessment call.",
      ],
      [
        "Do I actually need ISO 27001 certification?",
        "ISO 27001 certification is not a universal legal requirement. Requirements vary by sector and jurisdiction, and enterprise clients or regulators may still expect it, particularly in banking and healthcare.",
      ],
      [
        "Can you support organizations in several locations?",
        "Yes. Comtech Associates supports multi-site organizations with consistent security and monitoring.",
      ],
    ],
    relatedServices: [
      {
        title: "Network & IT Infrastructure",
        text: "The architecture your security controls are built on.",
        href: "/services/networking-it-infrastructure",
        linkLabel: "Explore Network & IT Infrastructure",
      },
      {
        title: "Data Center & Cloud Solutions",
        text: "Infrastructure security for the systems your data lives on.",
        href: "/services/data-center",
        linkLabel: "Explore Data Center & Cloud Solutions",
      },
      {
        title: "IT & Managed Services",
        text: "Endpoint and identity security across managed devices.",
        href: "/services/managed-it-services",
        linkLabel: "Explore IT & Managed Services",
      },
    ],
    finalCtaLabel: "Review My Security Posture",
    ctaTitle: "Let's Find Your Security Gaps Before Someone Else Does",
    ctaText:
      "Share your environment and compliance obligations, and our security team will review your posture and show where the gaps are.",
  },
  {
    slug: "data-center",
    title: "Data Center & Cloud Solutions in Pakistan | Comtech",
    description:
      "Data center design, migration, hyper-converged infrastructure and disaster recovery from Comtech Associates, on Cisco, HPE, Dell, Huawei, H3C and VMware.",
    keyword: "data center and cloud solutions",
    heroTitle: "Data Center Infrastructure Built for Resilience",
    heroText:
      "Comtech Associates designs, migrates and manages data center infrastructure end to end: servers and storage, hyper-converged infrastructure, backup and disaster recovery, and hybrid cloud connectivity.",
    ctaLabel: "Plan Your Data Center Project",
    overviewTitle: "What Data Center & Cloud Solutions Cover",
    overviewIntro:
      "Practical data center and cloud solutions for organizations that need their technology to support day-to-day operations and long-term growth.",
    overviewCards: [
      {
        title: "Design & Architecture",
        text: "Infrastructure planning aligned to Tier II to IV standards, sized for today's load and growth without costly redesign.",
      },
      {
        title: "Migration Services",
        text: "Structured migration from legacy infrastructure to new facilities or hybrid cloud, including Azure data center migration support.",
      },
      {
        title: "Disaster Recovery",
        text: "Recovery architecture and failover planning keep an outage from becoming a business-continuity crisis.",
      },
      {
        title: "Hybrid & Multi-Cloud Connectivity",
        text: "Connect on-premises infrastructure to AWS, Azure, and GCP, including Kubernetes environments.",
      },
      {
        title: "24/7 Network Operations Center",
        text: "Continuous monitoring of data center health, capacity, and performance.",
      },
      {
        title: "Physical Security & Power Management",
        text: "Biometric access, intrusion detection, and power management protect the physical layer.",
      },
    ],
    stats: [
      ["Tier II-IV", "Aligned Design"],
      ["24/7", "NOC Monitoring"],
      ["1000+", "Projects Delivered"],
    ],
    capabilitiesTitle:
      "Data Center Infrastructure Built for Uptime, Not Just Storage",
    capabilitiesIntro:
      "Whether you are standing up a new facility or moving to the cloud, every decision is made around staying online.",
    capabilities: [],
    capabilityList: [
      "Design and architecture aligned to Tier II to IV standards",
      "Servers and storage from Dell, HPE, Cisco, Huawei and H3C",
      "Hyper-converged infrastructure (HCI) for consolidated, scalable deployments",
      "Backup and disaster recovery with failover planning",
      "Migration services, including Azure data center migration",
      "Hybrid and multi-cloud connectivity across AWS, Azure and GCP",
      "VMware and Hyper-V virtualization, including VMware Cloud Foundation",
      "24/7 network operations center (NOC) monitoring",
      "UPS and power management, biometric access control and intrusion detection",
    ],
    contentSections: [
      {
        title: "Migrations Fail on Management, Not Technology",
        paragraphs: [
          "Data center projects can run into trouble when nobody owns the timeline or the cutover window is not agreed. Every engagement has a dedicated project manager.",
        ],
        fullWidth: true,
      },
      {
        title: "Multi-Vendor by Design",
        paragraphs: [
          "Our data center practice runs on Cisco, HPE, Dell, Huawei, H3C and Broadcom / VMware infrastructure. That range lets us match the platform to the workload.",
        ],
      },
      {
        title: "Infrastructure That Passes the Audit",
        paragraphs: [
          "Design and operations align to Tier II to IV standards, and to sector rules such as the SBP Cybersecurity Framework where clients operate under them.",
        ],
      },
    ],
    stepsTitle: "How We Get You Migrated",
    steps: [
      [
        "01",
        "Assess",
        "Infrastructure audit and capacity and compliance review.",
      ],
      [
        "02",
        "Design",
        "Architecture aligned to Tier II to IV and your growth plan.",
      ],
      [
        "03",
        "Migrate",
        "Structured migration within an agreed downtime window.",
      ],
      [
        "04",
        "Manage",
        "24/7 NOC monitoring and capacity planning.",
      ],
    ],
    reasonsTitle: "Why Enterprises Trust Comtech With Their Data Center",
    reasons: [
      {
        title: "Design Built for Your Tier",
        text: "Tier II to IV aligned design and migration experience.",
      },
      {
        title: "Always-On Monitoring",
        text: "24/7 NOC operations.",
      },
      {
        title: "Multi-Cloud, Not Locked In",
        text: "Hybrid and multi-cloud connectivity across AWS, Azure and GCP.",
      },
      {
        title: "Cutover Planned to Minimize Risk",
        text: "Migration planning built around downtime at the cutover point.",
      },
    ],
    faqTitle: "Straight Answers",
    faq: [
      [
        "What is a data center?",
        "The servers, storage, networking and power systems that house the systems a business depends on, whether a server room or a dedicated facility.",
      ],
      [
        "Does Comtech operate its own data center facility?",
        "No. Comtech Associates designs, builds, migrates and manages data center infrastructure in your facility or in a hosted or cloud environment. It is an integrator, not a colocation provider.",
      ],
      [
        "What is the difference between data center migration and cloud migration?",
        "Data center migration moves infrastructure or workloads between facilities. Cloud migration moves them into a hosted cloud environment.",
      ],
      [
        "What Tier level does my business need?",
        "It depends on uptime and risk. Tier II suits most standard enterprise needs; Tier III to IV suit businesses where downtime has severe financial or regulatory cost.",
      ],
      [
        "Do I need disaster recovery if I use cloud infrastructure?",
        "Yes. Cloud hosting reduces some risks but does not remove the need for a recovery plan specific to your workloads.",
      ],
    ],
    relatedServices: [
      {
        title: "Network & IT Infrastructure",
        text: "Data center networking and campus connectivity.",
        href: "/services/networking-it-infrastructure",
        linkLabel: "Explore Network & IT Infrastructure",
      },
      {
        title: "Cybersecurity",
        text: "Protection for the systems your data lives on.",
        href: "/services/cyber-security",
        linkLabel: "Explore Cybersecurity",
      },
      {
        title: "IT & Managed Services",
        text: "Licensing, warranty and lifecycle support.",
        href: "/services/managed-it-services",
        linkLabel: "Explore IT & Managed Services",
      },
    ],
    finalCtaLabel: "Discuss a Migration",
    ctaTitle: "Planning a Data Center Build or Migration?",
    ctaText:
      "Tell us about your workloads and downtime window, and we will plan the migration before you commit to a timeline.",
  },
  {
    slug: "managed-it-services",
    title: "IT & Managed Services in Pakistan | Comtech Associates",
    description:
      "IT staff augmentation, asset lifecycle management, desktop support, licensing, warranty and after-sales support from Comtech Associates.",
    keyword: "IT & managed services",
    heroTitle: "One Team for Every IT Operations Need",
    heroText:
      "Comtech Associates delivers managed IT, staff augmentation, asset lifecycle management, desktop support, and deployment, maintenance, licensing and warranty support as one accountable practice.",
    ctaLabel: "Request an IT Operations Consultation",
    stats: [
      ["10+", "Years In Operation"],
      ["1000+", "Projects Delivered"],
      ["15", "Technology Partners"],
    ],
    overviewTitle: "IT Services & Managed IT Solutions",
    overviewCards: [
      {
        title: "Scale Your Team Without a Six-Month Hiring Process",
        text: "Staff augmentation is one part of how we support your IT operations. When you need people rather than a project handed off, Comtech Associates places experienced engineers on your team.",
        points: [
          "Cisco, cloud, DevOps and cybersecurity engineers",
          "On-site, remote or blended placements",
        ],
      },
      {
        title: "Hardware That Does Not Quietly Drain Your Budget",
        text: "Our IT asset management practice covers the full lifecycle, from procurement and deployment tracking to secure disposition.",
        points: [
          "Procurement, licensing and warranty tracking",
          "Deployment tracking and inventory",
          "Secure end-of-life disposition",
        ],
      },
      {
        title: "Desktops That Just Work",
        text: "End-user device support that keeps staff productive without every issue waiting in a slow ticket queue.",
        points: [
          "Day-to-day troubleshooting for end-user devices",
          "Fast ticket resolution",
          "Patching and monitoring",
        ],
      },
      {
        title: "Support After Go-Live",
        text: "Deployment is half the job. We treat after-sales support as the reason clients stay with us for years.",
        points: [
          "Deployment and maintenance across multiple sites",
          "Extended warranty coverage and technical support",
          "Ongoing system optimization",
        ],
      },
    ],
    stepsTitle: "How We Get You Supported",
    reasonsTitle:
      "Why Businesses Trust Comtech Associates With Their IT Operations",
    faqTitle: "Straight Answers",
    capabilities: [],
    contentSections: [
      {
        title: "Backed by Real Vendor Relationships",
        paragraphs: [
          "Our IT services practice works with Dell, HPE and D-Link for hardware, alongside an engineering bench across Cisco, AWS and Azure.",
        ],
        fullWidth: true,
      },
    ],
    steps: [
      [
        "01",
        "Assess",
        "A review of IT operations, staffing and asset inventory.",
      ],
      [
        "02",
        "Design",
        "A resourcing or asset-management plan matched to your gaps.",
      ],
      [
        "03",
        "Deploy",
        "Placement or rollout coordinated to avoid disruption.",
      ],
      [
        "04",
        "Manage",
        "Ongoing support, maintenance and lifecycle tracking.",
      ],
    ],
    reasons: [
      {
        title: "One Accountable Partner",
        text: "Staffing, hardware and support from one team.",
      },
      {
        title: "Experienced Engineers",
        text: "Engineers across Cisco, AWS, Azure and DevOps disciplines, sourced and vetted by Comtech.",
      },
      {
        title: "Asset Lifecycle Experience",
        text: "Ten years of hardware lifecycle experience.",
      },
      {
        title: "Single Point of Accountability",
        text: "Nothing falls into the gap between vendors.",
      },
    ],
    faq: [
      [
        "What is the difference between IT staff augmentation and outsourcing?",
        "Staff augmentation places Comtech engineers on your team under your direction. Outsourcing hands over an entire function for Comtech Associates to run. We offer both.",
      ],
      [
        "Do you offer remote developers, or only on-site staff?",
        "Both, or a blend, depending on the role.",
      ],
      [
        "How does asset lifecycle management reduce costs?",
        "By tracking hardware from procurement to disposal, you avoid over-purchasing, spot underused assets and dispose of equipment securely.",
      ],
      [
        "What is included in after-sales support?",
        "Maintenance, extended warranty coverage beyond standard vendor terms and ongoing system optimization.",
      ],
    ],
    finalCtaLabel: "Scope My IT Support",
    ctaTitle: "Need Experienced IT Staff or Asset Management Support?",
    ctaText:
      "Whether you need one engineer or a full operations handover, tell us what to cover and we will scope the support model.",
    relatedServices: [
      {
        title: "Cybersecurity",
        text: "Endpoint and identity security across the staff and assets we manage.",
        href: "/services/cyber-security",
        linkLabel: "Explore Cybersecurity",
      },
      {
        title: "Network & IT Infrastructure",
        text: "The network supporting distributed teams and devices.",
        href: "/services/networking-it-infrastructure",
        linkLabel: "Explore Network & IT Infrastructure",
      },
      {
        title: "Data Center & Cloud Solutions",
        text: "Infrastructure for the systems we support.",
        href: "/services/data-center",
        linkLabel: "Explore Data Center & Cloud Solutions",
      },
    ],
  },
  {
    slug: "unified-communications",
    title: "Unified Communications in Pakistan | Comtech Associates",
    description:
      "IP telephony, video conferencing and collaboration solutions from Comtech Associates, built on Cisco, Avaya, Poly and Grandstream.",
    keyword: "unified communications",
    heroEyebrow: "Unified Communications & Collaboration",
    heroTitle: "Enterprise Communications That Work as One",
    heroText:
      "Comtech Associates designs, deploys and supports IP telephony, video conferencing and collaboration platforms from Cisco, Avaya, Poly and Grandstream, integrated with your network and security.",
    ctaLabel: "Talk to Our Communications Team",
    stats: [
      ["4", "Communications Platforms"],
      ["10+", "Years In Operation"],
      ["1000+", "Projects Delivered"],
    ],
    overviewTitle: "Communications Built on Your Network",
    overviewIntro:
      "Voice, video and collaboration depend on a network designed for them. We plan both together.",
    overviewCards: [
      {
        title: "IP Telephony",
        text: "Enterprise IP telephony and PBX systems for single offices through multi-branch contact centers, on Avaya, Cisco and Grandstream platforms.",
      },
      {
        title: "Video Conferencing",
        text: "Meeting-room video systems, headsets and collaboration devices from Poly and Cisco for reliable meetings across sites.",
      },
      {
        title: "Unified Communications",
        text: "Voice, messaging, meetings and presence brought together on one platform for hybrid teams.",
      },
      {
        title: "Contact Center",
        text: "Contact center solutions for organizations with high call volumes and strict uptime needs.",
      },
      {
        title: "Network and Security Integration",
        text: "QoS, wireless and segmentation designed so calls and meetings stay clear and secure.",
      },
      {
        title: "Licensing, Support and Warranty",
        text: "Licensing, deployment, maintenance, warranty and technical support for the platforms we deploy.",
      },
    ],
    capabilities: [],
    partnerCards: [
      {
        title: "Cisco",
        text: "Collaboration solutions within the Cisco portfolio.",
        href: "/partners/cisco",
      },
      {
        title: "Avaya",
        text: "Enterprise IP telephony, unified communications and contact center solutions.",
        href: "/partners/avaya",
      },
      {
        title: "Poly",
        text: "Enterprise headsets, video conferencing and collaboration devices.",
        href: "/partners/hp-poly",
      },
      {
        title: "Grandstream",
        text: "IP PBX, VoIP telephony, networking, wireless and unified communications.",
        href: "/partners/grandstream",
      },
    ],
    stepsTitle: "How We Deliver Communications",
    reasonsTitle: "Why Organizations Choose Comtech",
    faqTitle: "Straight Answers",
    steps: [
      ["01", "Assess", "Call volumes, sites, devices and network readiness."],
      ["02", "Design", "Platform and network design matched to your teams."],
      [
        "03",
        "Deploy",
        "Installation and migration sequenced around live operations.",
      ],
      [
        "04",
        "Support",
        "Maintenance, licensing, warranty and technical support.",
      ],
    ],
    reasons: [
      {
        title: "One Accountable Team",
        text: "Network, security and communications from a single partner.",
      },
      {
        title: "Multi-Vendor Design",
        text: "We recommend the platform that fits, not the one on top of a price list.",
      },
      {
        title: "Experienced Technical Professionals",
        text: "Implementation expertise and ongoing customer support.",
      },
      {
        title: "Support After Go-Live",
        text: "Maintenance and warranty continue after deployment.",
      },
    ],
    faq: [
      [
        "Can you integrate telephony with our existing network?",
        "Yes. We assess your network first so voice and video quality are protected.",
      ],
      [
        "Do you support contact centers?",
        "Yes. We design telephony infrastructure for the call volume and uptime that contact centers need.",
      ],
      [
        "Which vendors do you work with?",
        "Cisco, Avaya, Poly and Grandstream, among our technology partners.",
      ],
      [
        "Do you support what we already run?",
        "Yes. We assess existing platforms before proposing any change.",
      ],
    ],
    relatedServices: [
      {
        title: "Network & IT Infrastructure",
        text: "The network layer that carries voice and video.",
        href: "/services/networking-it-infrastructure",
        linkLabel: "Explore Network & IT Infrastructure",
      },
      {
        title: "Cybersecurity",
        text: "Secure access and protection for communications platforms.",
        href: "/services/cyber-security",
        linkLabel: "Explore Cybersecurity",
      },
      {
        title: "IT & Managed Services",
        text: "Licensing, support and lifecycle management.",
        href: "/services/managed-it-services",
        linkLabel: "Explore IT & Managed Services",
      },
    ],
    finalCtaLabel: "Plan My Communications Upgrade",
    ctaTitle: "Plan Communications That Work as One",
    ctaText:
      "Tell us how your teams call, meet and collaborate today, and we will recommend the platform and support model that fit.",
  },
];

const getBaseServicePage = (slug: string): ServicePageData => {
  const service = baseServicePages.find((item) => item.slug === slug);
  if (!service) {
    throw new Error(`Missing source content for service page "${slug}".`);
  }
  return service;
};

const cyberSecurityPage = getBaseServicePage("cyber-security");
const dataCenterPage = getBaseServicePage("data-center");
const managedItPage = getBaseServicePage("managed-it-services");
const unifiedCommunicationsPage = getBaseServicePage("unified-communications");

export const servicePages: ServicePageData[] = [
  cyberSecurityPage,
  dataCenterPage,
  managedItPage,
  unifiedCommunicationsPage,
];

export function ServiceDetail({ service }: { service: ServicePageData }) {
  return (
    <main>
      <PageGlows variant="inner" />
      <Hero
        logos={false}
        className="p-40! mt-14! max-w-4xl!"
        pill={service.heroEyebrow}
        title={service.heroTitle}
        text={service.heroText}
        primary={service.ctaLabel}
        // secondary="Explore our Services"
      />
      {service.stats.length > 0 && <Stats items={service.stats} interactive />}

      <div
        className="relative isolate mx-auto mt-16 w-[94%] max-w-[1764px] rounded-[40px] pb-16"
        style={{
          background:
            "linear-gradient(180deg, transparent 8.06%, rgba(69, 22, 187, 0.42) 43.03%, #040404 80.62%)",
        }}
      >
        {service.overviewCards && (
          <section className="wrap sec">
            <SecHead
              title={service.overviewTitle ?? "What This Service Covers"}
              sub={service.overviewIntro}
            />
            <div className="grid gap-5 md:grid-cols-2">
              {service.overviewCards.map((card) => (
                <GlowCard key={card.title} className="h-full">
                  <CardText title={card.title} text={card.text} />
                  {card.points && (
                    <ul className="mt-5 list-disc space-y-2 pl-5 text-[16px] leading-[26px] text-white marker:text-[#9b6bff]">
                      {card.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                </GlowCard>
              ))}
            </div>
          </section>
        )}

        {(service.capabilityList || service.capabilities.length > 0) && (
          <section className="wrap sec">
          <SecHead
            title={
              service.capabilitiesTitle ?? `What ${service.keyword} Covers`
            }
            sub={
              service.capabilitiesIntro ??
              ``
            }
          />
          {service.capabilityList ? (
            <ul className="grid gap-4 sm:grid-cols-2">
              {service.capabilityList.map((item, index) => (
                <li
                  key={item}
                  className={`group flex min-h-[88px] items-center gap-4 rounded-[22px] border border-[#33234d] bg-gradient-to-br from-[#130923] via-[#0d0a15] to-[#09080d] px-5 py-5 text-[17px] leading-7 text-white transition-colors hover:border-[#7950e2] sm:px-6 ${index === 0 ? "is-active" : ""}`}
                >
                  <span
                    aria-hidden="true"
                    className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#6739DD]/20 text-[16px] font-semibold text-[#bd9cff]"
                  >
                    <svg
                      viewBox="0 0 16 16"
                      className="size-4"
                      fill="none"
                    >
                      <path
                        d="m3.5 8.25 3 3 6-6.5"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.8"
                      />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 min-[1101px]:grid-cols-4 min-[1101px]:gap-[2.4%]">
              {service.capabilities.map(([title, text, included], index) => (
                <article
                  key={title}
                  className="card pad-outer bg-[#080808]! p-4!"
                >
                  <div
                    className={`card svc svc-dark gborder-new service-offer-card h-full p-4! sm:p-8! ${index === 0 ? "is-active" : ""}`}
                  >
                    <h3 className="h3 h3-lg text-[26px]! leading-[38px]! tracking-tighter!">
                      {title}
                    </h3>
                    <span className="bar mt-2! mb-2!" />
                    <p className="text-[18px]! leading-[31px]! font-normal! tracking-tighter!">
                      {text}
                    </p>
                    {included && (
                      <>
                        <h4 className="mt-4 text-[16px] font-semibold">
                          What's included
                        </h4>
                        <ul className="mt-2 list-disc space-y-2 pl-5 text-[16px] leading-[25px] font-normal tracking-tighter">
                          {included.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
          </section>
        )}

        {service.contentSections && (
          <section className="wrap sec">
            <div className="grid gap-6 md:grid-cols-2">
              {service.contentSections.map((content) => (
                <GlowCard
                  key={content.title}
                  className={`h-full ${content.fullWidth ? "md:col-span-2" : ""}`}
                >
                  <h3 className="text-[26px] font-normal leading-[31px] text-white">
                    {content.title}
                  </h3>
                  <span className="bar mt-[20px]!" />
                  {content.paragraphs.map((paragraph) => (
                    <p
                      className="mt-[21px] text-[18px] leading-[31px] text-white"
                      key={paragraph}
                    >
                      {paragraph}
                    </p>
                  ))}
                </GlowCard>
              ))}
            </div>
          </section>
        )}

        {service.partnerCards && (
          <section className="wrap sec">
            <SecHead title="Our Communications Partners" />
            <div className="grid gap-5 md:grid-cols-2 min-[1101px]:grid-cols-4">
              {service.partnerCards.map((partner) => (
                <GlowCard key={partner.title} className="h-full">
                  <CardText title={partner.title} text={partner.text} />
                  <Link
                    href={partner.href}
                    className="mt-7 inline-flex min-h-11 items-center rounded-[10px] border border-[#7950e2]/70 px-5 text-[16px] text-[#c7adff] transition-colors hover:bg-[#6739DD]/15 hover:text-white"
                  >
                    Explore {partner.title}
                  </Link>
                </GlowCard>
              ))}
            </div>
          </section>
        )}

        <section className="wrap sec">
          <SecHead
            title={service.stepsTitle ?? `How We Deliver ${service.keyword}`}
          />
          <HowWeWork steps={service.steps} />
        </section>

        <section className="wrap sec">
          <SecHead
            title={
              service.reasonsTitle ??
              `Why Organizations Choose Comtech Associates for ${service.keyword}`
            }
          />
          <NumberedCards items={service.reasons} interactive />
        </section>
      </div>

      {service.midCtaLabel && (
        <div className="wrap sec flex justify-center">
          <Btn href="/contact-us">{service.midCtaLabel}</Btn>
        </div>
      )}

      {service.partnerSection && (
        <section className="wrap sec">
          <SecHead title={service.partnerSection.title} />
          {service.partnerSection.paragraphs.map((paragraph) => (
            <p className="lead" key={paragraph}>
              {paragraph}
            </p>
          ))}
        </section>
      )}

      {service.industries && (
        <section className="wrap sec">
          <SecHead title="Built for Businesses That Can't Afford IT to Be an Afterthought" />
          <p className="lead">
            We support organizations that need IT operations to run reliably in
            the background, without leadership having to think about it every
            week.
          </p>
          <div className="chips">
            {service.industries.map((industry) => (
              <div className="chip gborder-new" key={industry}>
                {industry}
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="wrap">
        <PinnedFaq
          className="mt-16!"
          items={service.faq}
          head={
            <>
              <h2 className="h2">
                {service.faqTitle ?? (
                  <>
                    Frequently
                    <br />
                    Asked Questions
                  </>
                )}
              </h2>
              <p className="mt-5">
                Straight answers about {service.keyword} and how Comtech
                Associates can help.
              </p>
              <Btn href="/contact-us">Talk to an IT Consultant</Btn>
            </>
          }
        />
      </section>

      {service.relatedServices && (
        <section className="wrap sec">
          <SecHead title="You Might Also Need…" />
          <div className="grid gap-6 md:grid-cols-3 lg:gap-x-[46px] lg:gap-y-[48px]">
            {service.relatedServices.map((related) => (
              <GlowCard key={related.title} className="h-full">
                <CardText title={related.title} text={related.text} />
                <Link
                  href={related.href}
                  className="mt-7 inline-flex min-h-11 items-center rounded-[10px] border border-[#7950e2]/70 px-5 text-[16px] text-[#c7adff] transition-colors hover:bg-[#6739DD]/15 hover:text-white"
                >
                  {related.linkLabel}
                </Link>
              </GlowCard>
            ))}
          </div>
        </section>
      )}

      <CtaPanel
        title={service.ctaTitle}
        text={service.ctaText}
        label={service.finalCtaLabel ?? service.ctaLabel}
      />
    </main>
  );
}
