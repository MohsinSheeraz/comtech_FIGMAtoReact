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
    eyebrow?: string;
    items?: string[];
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
    reasonsTitle: "Why Enterprises Trust Comtech Associates With Their Security",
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
        eyebrow: "Security lifecycle",
        title: "Protection Across the Full Security Lifecycle",
        paragraphs: [
          "Comtech Associates structures security work around five stages: identify, protect, detect, respond and recover.",
        ],
        items: [
          "Identify: security assessment, vulnerability assessment and penetration testing (VAPT), and remediation consulting",
          "Protect: next-generation firewalls, Zero Trust principles, secure access and identity and access management",
          "Detect: endpoint protection, EDR and XDR, SIEM and threat detection",
          "Respond: incident response planning and support",
          "Recover: backup, recovery and cyber resilience planning",
        ],
      },
      {
        eyebrow: "Delivery model",
        title: "What We Deliver Directly, and With Our Partners",
        paragraphs: [
          "Comtech Associates delivers security assessment, design, deployment and support directly.",
        ],
        items: [
          "Partner or OEM capabilities are identified in the proposal",
          "Delivery models and service boundaries are agreed before work begins",
        ],
      },
      {
        eyebrow: "Compliance frameworks",
        title: "Compliance Without the Headache",
        paragraphs: [
          "We build security programs around the frameworks regulated organizations report against.",
        ],
        items: [
          "SBP Cybersecurity Framework",
          "PCI DSS, HIPAA and PECA",
          "ISO 27001 alignment where relevant",
        ],
      },
      {
        eyebrow: "Technology partners",
        title: "Enterprise-Grade Technology",
        paragraphs: [
          "Our security practice uses platforms chosen to fit each environment.",
        ],
        items: [
          "Fortinet",
          "Cisco",
          "Kaspersky",
          "Sangfor",
        ],
      },
    ],
    steps: [
      ["01", "Discover & Assess", "A baseline review of security posture, assets and risk."],
      ["02", "Consult & Design", "Security architecture mapped to your sector’s requirements."],
      ["03", "Deploy & Integrate", "Controls implemented across network, endpoint, identity and cloud layers."],
      ["04", "Validate & Handover", "Configuration validation, test results and documentation handed to your team."],
      ["05", "Manage & Optimize", "Monitoring, threat detection, testing cadence and continuous improvement."],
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
        title: "Compliance for Your Sector",
        text: "Programs built around the frameworks your regulators enforce.",
      },
      {
        title: "Whole-Environment View",
        text: "Experience across networking, data center and security together.",
      },
    ],
    faq: [
      [
        "Why can’t my internal IT team just handle security?",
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
        "Do I need ISO 27001 certification?",
        "It is not legally required in most sectors, but it is increasingly expected by enterprise clients and regulators, especially in banking and healthcare.",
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
    title: "Data Center & Cloud Solutions in Pakistan | Comtech Associates",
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
          "Most data center projects go wrong because nobody owned the timeline or the cutover window was not agreed. Every engagement has a dedicated project manager.",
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
      ["01", "Discover & Assess", "Infrastructure audit, workload dependencies, capacity and recovery objectives."],
      ["02", "Consult & Design", "Architecture, sizing, platform selection and migration planning."],
      ["03", "Deploy & Integrate", "Installation, migration, configuration and integration within an agreed downtime window."],
      ["04", "Validate & Handover", "Acceptance and recovery testing, documentation and handover."],
      ["05", "Manage & Optimize", "Monitoring, support, capacity planning and lifecycle management."],
    ],
    reasonsTitle: "Why Enterprises Trust Comtech Associates With Their Data Center",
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
        "Does Comtech Associates operate its own data center facility?",
        "No. Comtech Associates designs, builds, migrates and manages data center infrastructure in your facility or in a hosted or cloud environment. It is an integrator, not a colocation provider.",
      ],
      [
        "What is the difference between data center migration and cloud migration?",
        "Data center migration moves infrastructure or workloads between facilities. Cloud migration moves them into a hosted cloud environment.",
      ],
      [
        "What Tier level does my business need?",
        "It depends on uptime and risk. Tier II suits most standard enterprise needs; Tier III to IV suit businesses where downtime has severe financial or regulatory cost. Tier references describe design alignment, not formal facility certification.",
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
      ["15+", "Technology Partners"],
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
        eyebrow: "Vendor ecosystem",
        title: "Backed by Real Vendor Relationships",
        paragraphs: [
          "Our IT services practice pairs trusted hardware vendors with experienced engineers across leading platforms.",
        ],
        items: [
          "Hardware relationships with Dell, HPE and D-Link",
          "Engineering capabilities across Cisco, AWS and Azure",
        ],
      },
      {
        eyebrow: "Flexible engagement",
        title: "Choose the Engagement Model That Fits Your Operation",
        paragraphs: [
          "Comtech Associates structures managed IT support around four engagement models.",
        ],
        items: [
          "Project-based support for specific implementations",
          "Annual maintenance contracts for ongoing technical maintenance",
          "Fully managed services for organizations outsourcing defined IT operations",
          "Dedicated technical resources for additional engineering capacity",
        ],
      },
      {
        eyebrow: "Service delivery",
        title: "Clear Coverage, Reporting and Escalation",
        paragraphs: [
          "Each managed service engagement defines coverage hours, response targets, reporting and escalation paths in the service agreement.",
        ],
        items: [
          "Service desk for incident and service request management",
          "Remote and onsite technical support",
          "Preventive maintenance and warranty services",
          "Reporting, SLA monitoring and escalation",
        ],
      },
    ],
    steps: [
      ["01", "Discover & Assess", "A review of IT operations, staffing, assets and support history."],
      ["02", "Consult & Design", "Service scope, coverage hours, response targets and reporting defined with you."],
      ["03", "Deploy & Integrate", "Onboarding, tooling, access and transition of day-to-day operations."],
      ["04", "Validate & Handover", "Service acceptance, baseline reports and named escalation contacts."],
      ["05", "Manage & Optimize", "Service delivery, reporting, SLA monitoring and continual improvement."],
    ],
    reasons: [
      {
        title: "One Accountable Partner",
        text: "Staffing, hardware and support from one team.",
      },
      {
        title: "Experienced Engineers",
        text: "Engineers across Cisco, AWS, Azure and DevOps disciplines, sourced and vetted by Comtech Associates.",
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
        "Staff augmentation places Comtech Associates engineers on your team under your direction. Outsourcing hands over an entire function for Comtech Associates to run. We offer both.",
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
    slug: "licensing-support-turnkey",
    title: "IT Licensing, Support & Turnkey Deployment | Comtech Associates",
    description:
      "Enterprise IT licensing, warranty, technical support and turnkey deployment from Comtech Associates, from procurement to ongoing support.",
    keyword: "IT licensing, support & turnkey deployment",
    heroEyebrow: "LICENSING, SUPPORT & TURNKEY DEPLOYMENT",
    heroTitle: "From Procurement to Ongoing Support, Under One Partner",
    heroText:
      "Comtech Associates manages enterprise licensing, warranty and technical support, and delivers turnkey deployments so your technology works from day one and stays supported.",
    ctaLabel: "Talk to a Licensing Specialist",
    stats: [],
    overviewTitle: "What Is Included",
    overviewCards: [
      {
        title: "Enterprise Licensing",
        text: "Software and subscription licensing from our technology partners, procured, tracked and renewed.",
      },
      {
        title: "Warranty and Extended Support",
        text: "Warranty coverage, extended warranty and vendor support management.",
      },
      {
        title: "Turnkey Deployment",
        text: "Design, installation, configuration and handover as a single project with one owner.",
      },
      {
        title: "Maintenance and Technical Support",
        text: "Ongoing maintenance, patching and technical support after go-live.",
      },
      {
        title: "IT Infrastructure Deployment",
        text: "Networking, security, servers and storage deployed and integrated across sites.",
      },
      {
        title: "Asset Lifecycle Management",
        text: "Tracking from procurement to secure end-of-life disposition.",
      },
    ],
    capabilities: [],
    stepsTitle: "How Turnkey Delivery Works",
    steps: [
      ["01", "Discover & Assess", "Requirements, licensing needs and site conditions."],
      ["02", "Consult & Design", "Product and licence selection through our authorized partners."],
      ["03", "Deploy & Integrate", "Installation and integration to the agreed plan."],
      ["04", "Validate & Handover", "Acceptance, documentation and handover with licence records."],
      ["05", "Manage & Optimize", "Renewals, warranty and technical support over time."],
    ],
    reasonsTitle: "Why Organizations Choose Comtech Associates",
    reasons: [
      {
        title: "Authorized Channels",
        text: "Products sourced through our technology partnerships, which include Cisco, Fortinet, HPE, Dell and Huawei.",
      },
      {
        title: "One Point of Accountability",
        text: "Procurement, deployment and support from one team.",
      },
      {
        title: "Lifecycle Visibility",
        text: "Licences, warranties and renewals tracked in one place.",
      },
      {
        title: "Support After Go-Live",
        text: "Maintenance and technical support continue after handover.",
      },
    ],
    faqTitle: "Straight Answers",
    faq: [
      [
        "What does turnkey deployment mean?",
        "One team designs, procures, installs, configures and hands over the solution, ready to use.",
      ],
      [
        "Can you manage licence renewals?",
        "Yes. We track licences and renewal dates so coverage does not lapse.",
      ],
      [
        "Do you offer extended warranty?",
        "Yes, where the vendor program allows it. Coverage depends on the product.",
      ],
      [
        "Can you support equipment we already own?",
        "We assess existing equipment first and advise on support options.",
      ],
    ],
    finalCtaLabel: "Scope My Deployment",
    ctaTitle: "Deploy It Once, Support It for Years",
    ctaText:
      "Tell us what needs to be deployed, licensed and supported, and we will scope it end to end.",
    relatedServices: [
      {
        title: "IT & Managed Services",
        text: "Staff augmentation, desktop support and asset lifecycle.",
        href: "/services/managed-it-services",
        linkLabel: "Explore IT & Managed Services",
      },
      {
        title: "Network & IT Infrastructure",
        text: "Enterprise networking deployment.",
        href: "/services/networking-it-infrastructure",
        linkLabel: "Explore Network & IT Infrastructure",
      },
      {
        title: "Data Center & Cloud Solutions",
        text: "Servers, storage and recovery.",
        href: "/services/data-center",
        linkLabel: "Explore Data Center & Cloud Solutions",
      },
    ],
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
const licensingPage = getBaseServicePage("licensing-support-turnkey");

export const servicePages: ServicePageData[] = [
  cyberSecurityPage,
  dataCenterPage,
  managedItPage,
  licensingPage,
];

export function ServiceDetail({ service }: { service: ServicePageData }) {
  const isManagedItService = service.slug === "managed-it-services";
  const usesStructuredContentCards =
    isManagedItService || service.slug === "cyber-security";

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
                  className="card pad-outer bg-[#080808]!"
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
          // this block carries 32px of inner padding of its own, so the section trims its outer padding to keep the 160px rhythm
          <section className="wrap sec py-16!">
            <div
              className={`grid gap-5 md:grid-cols-2 ${
                isManagedItService ? "lg:grid-cols-3" : ""
              }`}
            >
              {service.contentSections.map((content, index) =>
                usesStructuredContentCards ? (
                  <article
                    key={content.title}
                    className="group relative flex h-full flex-col overflow-hidden rounded-[26px] gborder-new bg-[linear-gradient(145deg,rgba(30,18,57,.8),rgba(8,8,12,.96))] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#8052df]/60 hover:shadow-[0_20px_60px_rgba(87,36,216,.18)] sm:p-8"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#8b5cf6]/80 to-transparent"
                    />
                    <div className="mb-6 flex items-center justify-between gap-4">
                      <p className="text-[12px] font-semibold uppercase leading-5 tracking-[0.16em] text-[#bd9cff]">
                        {content.eyebrow}
                      </p>
                      <span
                        aria-hidden="true"
                        className="grid size-9 shrink-0 place-items-center rounded-full border border-[#8b5cf6]/30 bg-[#8b5cf6]/10 text-[12px] font-semibold text-[#d3c0ff]"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="text-[22px] font-medium leading-[29px] text-white sm:text-[24px] sm:leading-[31px]">
                      {content.title}
                    </h3>
                    {content.paragraphs.map((paragraph) => (
                      <p
                        className="mt-4 text-[15px] leading-7 text-white/70"
                        key={paragraph}
                      >
                        {paragraph}
                      </p>
                    ))}
                    {content.items && (
                      <ul className="mt-auto space-y-3 pt-6">
                        {content.items.map((item) => (
                          <li
                            className="flex items-start gap-3 border-t border-white/10 pt-3 text-[15px] leading-6 text-white/90"
                            key={item}
                          >
                            <span
                              aria-hidden="true"
                              className="mt-[9px] size-1.5 shrink-0 rounded-full bg-[#a78bfa]"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                ) : (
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
                ),
              )}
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

      <section className="wrap mb-20!">
        <PinnedFaq
          className="mt-5!"
          items={service.faq}
          head={
            <>
              <h2 className="h2">
                {service.faqTitle ?? (
                  <>
                    Frequently{" "}
                    <br />
                    Asked Questions
                  </>
                )}
              </h2>
              <p className="mt-5">
                Straight answers about {service.keyword} and how Comtech
                Associates can help.
              </p>
              <Btn href="/contact-us">Talk to Our Solutions Team</Btn>
            </>
          }
        />
      </section>

      {service.relatedServices && (
        <section className="wrap sec">
          <SecHead title="You Might Also Need" />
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
