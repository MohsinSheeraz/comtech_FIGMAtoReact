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
  logo: string;
  text: string;
} & Filterable;

export const featuredProjects: FilterableProject[] = [
  {
    slug: "bankislami",
    logo: "/images/bankIslamiLogo.png",
    tags: ["BANKING", "CISCO ACI", "DISASTER RECOVERY"],
    client: "BankIslami Pakistan Limited",
    sector: "Banking & Finance",
    capabilities: ["Data Center & Servers", "Networking"],
    title: "A Disaster Recovery Network Proven in a Live Drill",
    summary:
      "A disaster recovery site is only worth what it delivers on the day it is needed. Comtech Associates rebuilt the network behind BankIslami’s DR site on Cisco ACI, then proved it in a drill.",
  },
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
    slug: "karwan-e-hayat",
    logo: "/images/karwanehayatLogo.png",
    tags: ["NETWORK INFRASTRUCTURE", "AFTER-SALES SUPPORT"],
    client: "Karwan-e-Hayat",
    sector: "Healthcare",
    capabilities: ["Networking", "Managed Support & Licensing"],
    title: "From an Empty Facility to a Working Network",
    summary:
      "Comtech Associates took Karwan-e-Hayat from a bare facility to a complete, working network, and stayed on as its support partner.",
  },
];

export const moreProjects: MoreProject[] = [
  {
    tag: "FIREWALL & NETWORK INFRASTRUCTURE",
    client: "NTS Pakistan",
    sector: "Enterprise",
    capabilities: ["Cybersecurity", "Networking"],
    logo: "/images/clients/nts-pakistan.webp",
    text: "Comtech Associates successfully delivered firewall security and network infrastructure solutions for NTS Pakistan, strengthening its network security, reliability, and overall infrastructure performance.",
  },
  {
    tag: "WI-FI INFRASTRUCTURE",
    client: "Punjab Development (PRIDE)",
    sector: "Government & Public Sector",
    capabilities: ["Wi-Fi & Wireless"],
    logo: "/images/clients/punjab-pride.webp",
    text: "Comtech Associates successfully delivered the Wi-Fi infrastructure project for Punjab Resource Improvement and Digital Effectiveness (PRIDE) program, providing reliable and efficient wireless connectivity to support seamless network access across the organization.",
  },
  {
    tag: "FIREWALL & CCTV SURVEILLANCE",
    client: "Pak Qatar",
    sector: "Banking & Finance",
    capabilities: ["Cybersecurity", "Surveillance"],
    logo: "/images/clients/pak-qatar.webp",
    text: "Comtech Associates successfully delivered firewall connectivity and infrastructure enhancement solutions for Pak Qatar Takaful Limited, along with a Pan-Pakistan CCTV project to strengthen security and surveillance across multiple locations.",
  },
  {
    tag: "SMARTNET & SCA SUPPORT",
    client: "Iqra University",
    sector: "Education",
    capabilities: ["Managed Support & Licensing"],
    logo: "/images/clients/iqra-university.webp",
    text: "Comtech Associates successfully provided SmartNet and SCA support for Iqra University, supporting its network and security infrastructure with reliable technical assistance and ongoing expertise.",
  },
  {
    tag: "CISCO ISE SUPPORT",
    client: "Jazz",
    sector: "Telecommunications",
    capabilities: ["Cybersecurity", "Managed Support & Licensing"],
    logo: "/images/clients/jazz.webp",
    text: "Comtech Associates successfully supported Cisco ISE renewal and contract requirements for Jazz, ensuring continued access to critical network security and identity services with reliable technical and contractual support.",
  },
  {
    tag: "NETWORK & SECURITY",
    client: "International Steels Limited",
    sector: "Enterprise",
    capabilities: ["Networking", "Cybersecurity"],
    logo: "/images/clients/international-steels.webp",
    text: "Comtech Associates successfully delivered a network infrastructure and security enhancement project for International Steels Limited, strengthening network performance, security and overall infrastructure reliability to support seamless business operations.",
  },
  {
    tag: "BUSINESS CRITICAL SERVICES",
    client: "JS Bank",
    sector: "Banking & Finance",
    capabilities: ["Managed Support & Licensing"],
    logo: "/images/clients/js-bank.webp",
    text: "Comtech Associates delivered Business Critical Services (BCS) for JS Bank, providing expert support and advisory services to optimize, secure, and transform its IT infrastructure through proactive guidance, analytics, and automation.",
  },
  {
    tag: "NETWORK & WIRELESS",
    client: "Soorty Enterprises",
    sector: "Enterprise",
    capabilities: ["Networking", "Wi-Fi & Wireless"],
    logo: "/images/clients/soorty-enterprises.webp",
    text: "Comtech Associates successfully delivered a network and wireless enhancement project for Soorty Enterprises, improving connectivity, network performance, and overall infrastructure reliability to support seamless operations.",
  },
  {
    tag: "LAPTOP SUPPLY",
    client: "Punjab Life Insurance",
    sector: "Banking & Finance",
    capabilities: ["Hardware Supply"],
    logo: "/images/clients/punjab-life-insurance.webp",
    text: "Comtech Associates successfully delivered 268 laptops for Punjab Life Insurance, supporting the organization’s technology requirements with reliable computing solutions for its workforce.",
  },
  {
    tag: "WIRELESS & NETWORK",
    client: "Utopia Industries",
    sector: "Enterprise",
    capabilities: ["Wi-Fi & Wireless", "Networking"],
    logo: "/images/clients/utopia-industries.webp",
    text: "Comtech Associates successfully delivered a wireless and network enhancement project for Utopia Industries, improving connectivity, network performance, and overall infrastructure reliability to support seamless business operations.",
  },
  {
    tag: "SERVER & NETWORK",
    client: "IDP",
    sector: "Education",
    capabilities: ["Data Center & Servers", "Networking"],
    logo: "/images/clients/idp.webp",
    text: "Comtech Associates successfully delivered the server infrastructure and network enhancement project for IDP, strengthening its IT environment with improved infrastructure, connectivity and overall network performance.",
  },
  {
    tag: "SMARTNET & SCA SUPPORT",
    client: "Indus Hospital",
    sector: "Healthcare",
    capabilities: ["Managed Support & Licensing"],
    logo: "/images/clients/indus-hospital.webp",
    text: "Comtech Associates successfully provided SmartNet and SCA support for Indus Hospital, ensuring reliable technical assistance for its critical network and security infrastructure.",
  },
  {
    tag: "MERAKI WI-FI",
    client: "British Council",
    sector: "Education",
    capabilities: ["Wi-Fi & Wireless"],
    logo: "/images/clients/british-council.webp",
    text: "Comtech Associates successfully delivered the Meraki Wi-Fi infrastructure project for British Council, enhancing wireless connectivity, network performance and reliability across its facilities.",
  },
  {
    tag: "MERAKI WI-FI",
    client: "Komatsu Pakistan Soft (Pvt.) Ltd.",
    sector: "Enterprise",
    capabilities: ["Wi-Fi & Wireless"],
    logo: "/images/clients/komatsu-pakistan-soft.webp",
    text: "Comtech Associates completed the Meraki Wi-Fi infrastructure deployment for Komatsu Pakistan Soft (Pvt.) Ltd., establishing a robust wireless environment designed for smooth connectivity, better network efficiency, and dependable day-to-day operations.",
  },
  {
    tag: "FORTINET FIREWALL",
    client: "Ghulam Ishaq Khan University",
    sector: "Education",
    capabilities: ["Cybersecurity"],
    logo: "/images/clients/ghulam-ishaq-khan-university.webp",
    text: "Comtech Associates successfully delivered the Fortinet firewall infrastructure and communication project for Ghulam Ishaq Khan Institute (GIK), strengthening network security while enabling reliable and efficient communication across the institute’s IT environment.",
  },
  {
    tag: "WI-FI & SECURITY",
    client: "Brookes Pharma",
    sector: "Enterprise",
    capabilities: ["Wi-Fi & Wireless", "Cybersecurity"],
    logo: "/images/clients/brookes-pharma.webp",
    text: "Comtech Associates successfully delivered a Wi-Fi and security enhancement project for Brookes Pharma, strengthening wireless connectivity, network security and overall infrastructure performance.",
  },
];
