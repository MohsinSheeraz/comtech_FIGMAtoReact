import type { Project } from "@/components/CaseStudyCard";

/**
 * Case study data + filter options. Edit here.
 * Every project needs a `sector` and at least one `capability` from the lists below
 * (the page filters use exactly these lists, so add a new option here first).
 */
export const sectors = [
  "Banking & Finance",
  "Telecommunications",
  "Healthcare",
  "Government & Public Sector",
  "Education",
  "Energy",
  "Enterprise",
] as const;

export const capabilities = [
  "Networking",
  "Wi-Fi & Wireless",
  "Cybersecurity",
  "Data Center & Servers",
  "Managed Support & Licensing",
  "Surveillance",
  "Hardware Supply",
] as const;

export type Sector = (typeof sectors)[number];
export type Capability = (typeof capabilities)[number];
type Filterable = { sector: Sector; capabilities: Capability[] };

export type FilterableProject = Project & Filterable;
export type MoreProject = {
  tag: string;
  client: string;
  /** optional: without one the badge shows the client's initials */
  logo?: string;
  text: string;
} & Filterable;

/*
 * Featured cards, in the order of the revised case-study copy.
 * Archived (kept out on purpose; bring back only when asked): BankIslami (/case-study/bankislami),
 * Karakoram Bank (KCBL), Iqra University and Indus Hospital (now in "More Client Projects").
 */
export const featuredProjects: FilterableProject[] = [
  {
    slug: "samba-bank",
    logo: "/images/sambabankLogo.png",
    tags: ["BANKING", "SD-WAN", "NATIONWIDE CONNECTIVITY"],
    client: "Samba Bank",
    sector: "Banking & Finance",
    capabilities: ["Networking"],
    title: "One Network for ATMs Across the Country",
    summary:
      "ATMs at petrol pumps across Pakistan have to behave like a single network. Comtech Associates connected them on a Pan-Pakistan SD-WAN built for reliability and central control.",
  },
  {
    slug: "mari-petroleum",
    logo: "/images/clients/mari-petroleum-logo.webp",
    tags: ["ENERGY", "INDUSTRIAL NETWORKING", "SCADA AND TELEMETRY"],
    client: "Mari Petroleum Company Limited",
    sector: "Energy",
    capabilities: ["Networking"],
    title: "Industrial Network Resilience for Critical Operations",
    summary:
      "Telemetry networks cannot afford instability. Comtech Associates upgraded Mari Petroleum’s industrial network switches and handed the network over with zero packet loss.",
  },
  {
    slug: "ghulam-ishaq-khan-institute",
    logo: "/images/clients/ghulam-ishaq-khan-university.webp",
    tags: ["EDUCATION", "FORTINET FIREWALL", "DUAL-ISP SD-WAN"],
    client: "Ghulam Ishaq Khan Institute",
    sector: "Education",
    capabilities: ["Cybersecurity", "Networking"],
    title: "A Secure Gateway for a Leading Engineering Campus",
    summary:
      "A campus runs on its internet connection. Comtech Associates deployed a FortiGate 601F at the Ghulam Ishaq Khan Institute, securing the network and keeping dual-ISP connectivity resilient.",
  },
  {
    slug: "karwan-e-hayat",
    logo: "/images/karwanehayatLogo.png",
    tags: ["HEALTHCARE", "NETWORK, WIRELESS AND SURVEILLANCE"],
    client: "Karwan-e-Hayat Psychiatric Care and Rehabilitation Center",
    sector: "Healthcare",
    capabilities: ["Networking", "Wi-Fi & Wireless", "Surveillance"],
    title: "A Secure, Scalable Network for a Care Facility",
    summary:
      "Comtech Associates designed and deployed a new network for Karwan-e-Hayat, with resilient switching, secure Wi-Fi and integrated video surveillance.",
  },
  {
    slug: "nts",
    logo: "/images/clients/nts-pakistan.webp",
    tags: ["ENTERPRISE", "FORTINET SECURE ACCESS", "SWITCHING AND WI-FI"],
    client: "NTS",
    sector: "Enterprise",
    capabilities: ["Networking", "Wi-Fi & Wireless", "Cybersecurity"],
    title: "One Fortinet Environment, Extended Across Every Floor",
    summary:
      "Comtech Associates extended NTS’s FortiGate into a unified Fortinet network, adding centrally managed switching, Wi-Fi and a migrated IP phone system across a multi-floor building.",
  },
];

/* "More Client Projects", grouped by sector as in the revised copy */
export const moreProjects: MoreProject[] = [
  {
    tag: "BUSINESS CRITICAL SERVICES",
    client: "JS Bank",
    sector: "Banking & Finance",
    capabilities: ["Managed Support & Licensing"],
    logo: "/images/clients/js-bank.webp",
    text: "Cisco Business Critical Services, with expert advisory to optimize, secure and transform its IT infrastructure.",
  },
  {
    tag: "FIREWALL & CCTV SURVEILLANCE",
    client: "Pak Qatar Takaful",
    sector: "Banking & Finance",
    capabilities: ["Cybersecurity", "Surveillance"],
    logo: "/images/clients/pak-qatar.webp",
    text: "Firewall connectivity and infrastructure enhancement, with a Pan-Pakistan CCTV project across multiple locations.",
  },
  {
    tag: "LAPTOP SUPPLY",
    client: "Punjab Life Insurance",
    sector: "Banking & Finance",
    capabilities: ["Hardware Supply"],
    logo: "/images/clients/punjab-life-insurance.webp",
    text: "268 laptops delivered for its workforce.",
  },
  {
    tag: "WI-FI INFRASTRUCTURE",
    client: "Punjab Resource Improvement and Digital Effectiveness (PRIDE) program",
    sector: "Government & Public Sector",
    capabilities: ["Wi-Fi & Wireless"],
    logo: "/images/clients/punjab-pride.webp",
    text: "Wi-Fi infrastructure for reliable wireless access across the organization.",
  },
  {
    tag: "CISCO ISE SUPPORT",
    client: "Jazz",
    sector: "Telecommunications",
    capabilities: ["Cybersecurity", "Managed Support & Licensing"],
    logo: "/images/clients/jazz.webp",
    text: "Cisco ISE renewal and contract support, keeping network security and identity services continuously available.",
  },
  {
    tag: "SMARTNET & SCA SUPPORT",
    client: "Iqra University",
    sector: "Education",
    capabilities: ["Managed Support & Licensing"],
    logo: "/images/clients/iqra-university.webp",
    text: "SmartNet and SCA support for its network and security infrastructure.",
  },
  {
    tag: "SMARTNET & SCA SUPPORT",
    client: "Indus Hospital",
    sector: "Healthcare",
    capabilities: ["Managed Support & Licensing"],
    logo: "/images/clients/indus-hospital.webp",
    text: "SmartNet and SCA support for its critical network and security infrastructure.",
  },
  {
    tag: "NETWORK & SECURITY",
    client: "International Steels Limited",
    sector: "Enterprise",
    capabilities: ["Networking", "Cybersecurity"],
    logo: "/images/clients/international-steels.webp",
    text: "Network infrastructure and security enhancement.",
  },
  {
    tag: "NETWORK & WIRELESS",
    client: "Soorty Enterprises",
    sector: "Enterprise",
    capabilities: ["Networking", "Wi-Fi & Wireless"],
    logo: "/images/clients/soorty-enterprises.webp",
    text: "Network and wireless enhancement.",
  },
  {
    tag: "WIRELESS & NETWORK",
    client: "Utopia Industries",
    sector: "Enterprise",
    capabilities: ["Wi-Fi & Wireless", "Networking"],
    logo: "/images/clients/utopia-industries.webp",
    text: "Wireless and network enhancement.",
  },
  {
    tag: "FORTIGATE MIGRATION & SD-WAN",
    client: "Brookes Pharma",
    sector: "Enterprise",
    capabilities: ["Cybersecurity", "Networking"],
    logo: "/images/clients/brookes-pharma.webp",
    text: "FortiGate 200E to 121G migration with three-ISP SD-WAN, security profiles and remote-access VPN, completed in a single site visit.",
  },
  {
    tag: "FIREWALL & WI-FI",
    client: "Decagon Technologies",
    sector: "Enterprise",
    capabilities: ["Cybersecurity", "Networking", "Wi-Fi & Wireless"],
    text: "Fortinet firewall, multi-ISP routing and heat-map-based Wi-Fi for a multi-floor office.",
  },
  {
    tag: "SERVER & NETWORK",
    client: "IDP",
    sector: "Enterprise",
    capabilities: ["Data Center & Servers", "Networking"],
    logo: "/images/clients/idp.webp",
    text: "Server infrastructure and network enhancement.",
  },
  {
    tag: "MERAKI WI-FI",
    client: "British Council",
    sector: "Enterprise",
    capabilities: ["Wi-Fi & Wireless"],
    logo: "/images/clients/british-council.webp",
    text: "Meraki Wi-Fi infrastructure.",
  },
  {
    tag: "MERAKI WI-FI",
    client: "Komatsu Pakistan Soft",
    sector: "Enterprise",
    capabilities: ["Wi-Fi & Wireless"],
    logo: "/images/clients/komatsu-pakistan-soft.webp",
    text: "Meraki Wi-Fi infrastructure.",
  },
];
