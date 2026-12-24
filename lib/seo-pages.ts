import { servicePages } from "@/components/ServiceDetail";
import { industryPages } from "@/components/IndustryDetail";
import { getPartnerPage, getPartnerSlugs } from "@/lib/partnerPages";

export type SeoPage = {
  path: string;
  label: string;
  title: string;
  description: string;
  routePath?: string;
  aliases?: string[];
};

const staticPages: SeoPage[] = [
  {
    path: "/",
    label: "Home",
    title: "Enterprise IT Solutions Partner | Comtech Associates",
    description:
      "Comtech Associates delivers enterprise networking, cybersecurity, data center and managed IT solutions through leading technology partnerships.",
  },
  {
    path: "/about-us",
    label: "About Us",
    title: "About Comtech Associates | IT Solutions in Pakistan",
    description:
      "Comtech Associates: 10+ years and 1000+ projects delivering enterprise networking, cybersecurity, data center and managed IT through leading partners.",
  },
  {
    path: "/blog",
    label: "Blog",
    title: "IT & Cybersecurity Blog | Comtech Associates",
    description:
      "Practical IT, networking and cybersecurity insight for Pakistani organizations, from the team at Comtech Associates.",
  },
  {
    path: "/contact-us",
    label: "Contact Us",
    title: "Contact Comtech Associates | IT Solutions",
    description:
      "Contact Comtech Associates to talk to our solutions team about networking, cybersecurity, data center and managed IT.",
  },
  {
    path: "/events",
    label: "Events",
    title: "Events & Highlights | Comtech Associates",
    description:
      "Event highlights from Comtech Associates: ITCN Asia, Cisco Partner Summit and partner events with leading technology providers.",
    aliases: ["/event"],
  },
  {
    path: "/events/cisco-partner-summit-2026",
    label: "Events › Cisco Partner Summit 2026",
    title: "Cisco Partner Summit 2026 Highlights | Comtech Associates",
    description:
      "Highlights from Cisco Partner Summit 2026 in Vancouver, where Comtech Associates CEO Farooq Zaheer joined Cisco’s global partner community.",
    aliases: ["/event/cisco-partner-summit-2026"],
  },
  {
    path: "/events/cisco-partner-summit-2026-canada",
    label: "Events › Meet Our CEO at Cisco Partner Summit 2026",
    title: "Comtech CEO at Cisco Partner Summit 2026 | Vancouver",
    description:
      "Farooq Zaheer, CEO of Comtech Associates, at Cisco Partner Summit 2026 in Vancouver, 26 to 28 October. Schedule, conversation topics and interview booking.",
    aliases: ["/event/cisco-partner-summit-2026-canada"],
  },
  {
    path: "/events/gitex-global-2026",
    label: "Events › GITEX Global 2026",
    title: "Comtech Associates Attended GITEX Global 2026 | Dubai",
    description:
      "Comtech Associates attended GITEX Global 2026 in Dubai, 8 to 11 December. CEO Muhammad Farooq Zaheer met customers and partners.",
    aliases: ["/event/gitex-global-2026"],
  },
  {
    path: "/events/itcn-asia-2026",
    label: "Events › ITCN Asia 2026",
    title: "ITCN Asia 2026 Highlights | Comtech Associates",
    description:
      "Highlights from Comtech Associates at the 28th ITCN Asia, Expo Centre Karachi, 22 to 24 September 2026, as Silver Sponsor with Cisco.",
    aliases: ["/event/itcn-asia-2026"],
  },
  {
    path: "/events/itcn-asia-2026-lahore",
    label: "Events › 27th ITCN Asia 2026 Lahore",
    title: "27th ITCN Asia 2026 Lahore - Comtech Associates",
    description:
      "Comtech Associates exhibited with Cisco as a Bronze Partner at the 27th ITCN Asia 2026, Expo Centre Lahore, 17 to 19 January 2026.",
    aliases: ["/event/itcn-asia-2026-lahore"],
  },
  {
    path: "/events/7th-annual-general-meeting-2025",
    label: "Events › 7th Annual General Meeting 2025",
    title: "7th Annual General Meeting 2025 - Comtech Associates",
    description:
      "Comtech Associates held its 7th Annual General Meeting on 13 December 2025 at Avari Tower, Karachi: one team, one vision, many achievements.",
    aliases: ["/event/7th-annual-general-meeting-2025"],
  },
  {
    path: "/events/cisco-ingram-micro-partner-awards-2026",
    label: "Events › Cisco and Ingram Micro Partner Awards 2026",
    title: "Cisco and Ingram Micro Partner Awards 2026 - Comtech Associates",
    description:
      "Comtech Associates won five Cisco awards at the Ingram Micro Gulf and Cisco Awards Night 2026 in Karachi.",
    aliases: ["/event/cisco-ingram-micro-partner-awards-2026"],
  },
  {
    path: "/events/bankers-premier-league-2026",
    label: "Events › Bankers Premier League Grand Finale 2026",
    title: "Bankers Premier League Grand Finale 2026 - Comtech Associates",
    description:
      "Comtech Associates hosted the Bankers Premier League Grand Finale and Closing Ceremony at NBP Sports Complex, Karachi, on 21 November 2026.",
    aliases: ["/event/bankers-premier-league-2026"],
  },
  {
    path: "/events/cisco-connect-2025-dubai",
    label: "Events › Cisco Connect 2025 Dubai",
    title: "Cisco Connect 2025 Dubai - Comtech Associates",
    description:
      "Comtech Associates leadership attended Cisco Connect 2025 at Jumeirah Beach Hotel, Dubai, exploring AI, networking and innovation with Cisco.",
    aliases: ["/event/cisco-connect-2025-dubai"],
  },
  {
    path: "/case-study",
    label: "Case Studies",
    title: "Enterprise IT Case Studies | Comtech Associates",
    description:
      "See how Comtech Associates delivers enterprise networking, SD-WAN and data center projects for banks and large organizations.",
  },
  {
    path: "/case-study/samba-bank",
    label: "Case Studies › Samba Bank SD-WAN",
    title: "Samba Bank Pan-Pakistan SD-WAN Case Study | Comtech Associates",
    description:
      "Comtech Associates connected Samba Bank’s ATMs across Pakistan on a centrally managed SD-WAN.",
  },
  {
    path: "/case-study/mari-petroleum",
    label: "Case Studies › Mari Petroleum Industrial Network",
    title: "Mari Petroleum Industrial Network Case Study | Comtech Associates",
    description:
      "Comtech Associates upgraded Mari Petroleum’s industrial network switches for SCADA and telemetry and handed over with zero packet loss.",
  },
  {
    path: "/case-study/ghulam-ishaq-khan-institute",
    label: "Case Studies › GIK Institute FortiGate",
    title: "GIK Institute FortiGate and SD-WAN Case Study | Comtech Associates",
    description:
      "Comtech Associates deployed a FortiGate 601F with dual-ISP SD-WAN to secure the Ghulam Ishaq Khan Institute campus network.",
  },
  {
    path: "/case-study/karwan-e-hayat",
    label: "Case Studies › Karwan-e-Hayat Network",
    title: "Karwan-e-Hayat Network, Wi-Fi and Surveillance Case Study | Comtech Associates",
    description:
      "Comtech Associates designed and deployed a secure, scalable network for Karwan-e-Hayat, with resilient switching, secure Wi-Fi and video surveillance.",
  },
  {
    path: "/case-study/nts",
    label: "Case Studies › NTS Fortinet Secure Access",
    title: "NTS Fortinet Switching and Wi-Fi Case Study | Comtech Associates",
    description:
      "Comtech Associates extended NTS’s FortiGate into a unified Fortinet network with centrally managed switching, Wi-Fi and voice.",
  },
  {
    path: "/industries",
    label: "Industries",
    title: "Industries We Serve in Pakistan | Comtech Associates",
    description:
      "Comtech Associates delivers enterprise IT for banking, healthcare, government, education, telecom and large enterprises.",
  },
  {
    path: "/industries/banking-and-finance",
    label: "Industries › Banking And Finance",
    title: "IT Services for Banks in Pakistan | Comtech Associates",
    description:
      "IT services for banks from Comtech Associates: managed IT, cybersecurity, data center and branch networking built for uptime and compliance.",
  },
  {
    path: "/industries/education",
    label: "Industries › Education",
    title: "IT Services for Education in Pakistan | Comtech Associates",
    description:
      "Comtech Associates delivers IT services for education: campus Wi-Fi, cybersecurity and managed IT support for schools, colleges and universities.",
  },
  {
    path: "/industries/enterprise",
    label: "Industries › Enterprise",
    title: "Enterprise IT Services in Pakistan | Comtech Associates",
    description:
      "Comtech Associates provides enterprise IT services: networking, cybersecurity, data center and managed IT support for large, multi-site organizations.",
  },
  {
    path: "/industries/government-public-sector",
    label: "Industries › Government",
    title: "IT Services for Government in Pakistan | Comtech Associates",
    description:
      "Comtech Associates provides IT services for government agencies and public entities: infrastructure, security and managed IT built for accountability at scale.",
  },
  {
    path: "/industries/healthcare",
    label: "Industries › Healthcare",
    title: "Healthcare IT Services in Pakistan | Comtech Associates",
    description:
      "Healthcare IT services from Comtech Associates: cybersecurity, hospital IT infrastructure, data center and managed IT for patient data and clinical uptime.",
  },
  {
    path: "/industries/telecommunication",
    label: "Industries › Telecommunications",
    title: "Telecom IT Services in Pakistan | Comtech Associates",
    description:
      "Telecom infrastructure services and IT solutions from Comtech Associates: access, transport, routing and data center for operators and ISPs.",
  },
  {
    path: "/leadership",
    label: "Leadership",
    title: "Leadership | Comtech Associates",
    description: "Meet the leadership team behind Comtech Associates, an enterprise networking, cybersecurity and IT infrastructure partner.",
  },
  {
    path: "/services/unified-communications",
    label: "Services › Unified Communications",
    title: "Unified Communications in Pakistan | Comtech Associates",
    description:
      "IP telephony, video conferencing and collaboration solutions from Comtech Associates, built on Cisco, Avaya, Poly and Grandstream.",
  },
  {
    path: "/awards",
    label: "Awards",
    title: "Awards and Recognition | Comtech Associates",
    description:
      "Comtech Associates has received recognition from Cisco and Fortinet since 2024, including One Cisco Partner of the Year at Cisco Partner Summit 2026.",
  },
  {
    path: "/careers",
    label: "Careers",
    title: "Careers | Comtech Associates",
    description:
      "Build your future with Comtech Associates. Explore open roles in enterprise networking, cybersecurity and IT infrastructure.",
  },
  {
    path: "/partners",
    label: "Partners",
    title: "Technology Partners in Pakistan | Comtech Associates",
    description:
      "Comtech Associates works with 15+ leading technology partners across networking, cybersecurity, data center and communications.",
  },
  {
    path: "/partners/avaya",
    label: "Partners › Avaya",
    title: "Avaya Partner in Pakistan | Comtech Associates",
    description:
      "Avaya IP telephony, unified communications and contact center solutions in Pakistan from Comtech Associates, an authorized Avaya partner.",
  },
  {
    path: "/partners/broadcom",
    label: "Partners › Broadcom",
    title: "Broadcom Partner in Pakistan | Comtech Associates",
    description:
      "VMware Cloud Foundation, vSphere, vSAN and NSX in Pakistan, deployed by Comtech Associates, an authorized Broadcom partner.",
  },
  {
    path: "/partners/cisco",
    label: "Partners › Cisco",
    title: "Cisco Partner in Pakistan | Comtech Associates",
    description:
      "Comtech Associates is a Cisco partner in Pakistan in four categories: networking, security, services, and cloud and AI infrastructure.",
  },
  {
    path: "/partners/dell",
    label: "Partners › Dell",
    title: "Dell Technologies Authorized Tier Partner in Pakistan | Comtech Associates",
    description:
      "Dell servers, storage, PowerProtect backup and business PCs in Pakistan, supplied and supported by Comtech Associates, an authorized Dell partner.",
  },
  {
    path: "/partners/d-link",
    label: "Partners › Dlink",
    title: "D-Link Partner in Pakistan | Comtech Associates",
    description:
      "Genuine D-Link switches, access points, IP cameras and NAS in Pakistan, with design and after-sales support from Comtech Associates.",
    aliases: ["/partners/dlink"],
  },
  {
    path: "/partners/fortinet",
    label: "Partners › Fortinet",
    title: "Fortinet Partner in Pakistan | Comtech Associates",
    description:
      "Comtech Associates is a Fortinet Advanced Partner (Integrator) in Pakistan, with SD-WAN, OT and SASE specializations and 5 Fortinet Certified Engineers.",
  },
  {
    path: "/partners/grandstream",
    label: "Partners › Grandstream",
    title: "Grandstream Partner in Pakistan | Comtech Associates",
    description:
      "Grandstream Wi-Fi 6 access points, switches, routers and UC in Pakistan, deployed by Comtech Associates, an authorized Grandstream partner.",
  },
  {
    path: "/partners/h3c",
    label: "Partners › H3c",
    title: "H3C Partner in Pakistan | Comtech Associates",
    description:
      "H3C switches, routers, wireless, UniServer servers, storage and security in Pakistan, supplied and supported by Comtech Associates, an authorized partner.",
  },
  {
    path: "/partners/hpe",
    label: "Partners › Hpe",
    title: "HPE Business Partner in three areas in Pakistan | Comtech Associates",
    description:
      "HPE ProLiant servers, Alletra storage, Aruba networking and GreenLake in Pakistan, supplied and supported by Comtech Associates, an authorized partner.",
  },
  {
    path: "/partners/huawei",
    label: "Partners › Huawei",
    title: "Huawei Enterprise Business Partner in Pakistan",
    description:
      "Huawei Wi-Fi 6, data center, security and GPON solutions in Pakistan, deployed and supported by Comtech Associates, an authorized Huawei partner.",
  },
  {
    path: "/partners/kaspersky",
    label: "Partners › Kaspersky",
    title: "Kaspersky Partner | Comtech Associates",
    description:
      "Kaspersky endpoint, EDR, mail, cloud and industrial security in Pakistan, deployed and managed by Comtech Associates, an authorized partner.",
  },
  {
    path: "/partners/hp-poly",
    label: "Partners › HP Poly",
    title:
      "Polycom (HP Poly) Partner in Pakistan | Comtech Associates",
    description:
      "Polycom (HP Poly) headsets, video conferencing and conference phones in Pakistan, installed and supported by Comtech Associates.",
    aliases: ["/partners/polycom"],
  },
  {
    path: "/partners/sangfor",
    label: "Partners › Sangfor",
    title: "Sangfor Partner in Pakistan | Comtech Associates",
    description:
      "Sangfor NGAF, endpoint, HCI and cloud platforms in Pakistan, delivered by Comtech Associates, an authorized Sangfor partner.",
  },
  {
    path: "/partners/tp-link",
    label: "Partners › Tp Link",
    title: "TP-Link Partner in Pakistan | Comtech Associates",
    description:
      "Omada, Deco and JetStream networking in Pakistan, with Wi-Fi audits and installation from Comtech Associates, an authorized TP-Link partner.",
  },
  {
    path: "/partners/ubiquiti",
    label: "Partners › Ubiquiti",
    title: "Ubiquiti Partner in Pakistan | Comtech Associates",
    description:
      "UniFi, EdgeMAX and airMAX wireless networks in Pakistan, designed and installed by Comtech Associates, an authorized Ubiquiti partner.",
  },
  {
    path: "/privacy-policy",
    label: "Privacy Policy",
    title: "Privacy Policy | Comtech Associates",
    description:
      "How Comtech Associates collects, uses and protects your information when you use comtech.net.pk, and how to reach us about your data.",
  },
  {
    path: "/services",
    label: "Services",
    title: "Enterprise IT Services in Pakistan | Comtech Associates",
    description:
      "Networking, cybersecurity, data center and managed IT solutions from Comtech Associates, an enterprise IT solutions partner.",
  },
  {
    path: "/services/networking-it-infrastructure",
    aliases: [
      "/services/network-support",
      "/services/network-it-infrastructure",
    ],
    label: "Services › Network & IT Infrastructure",
    title: "Network & IT Infrastructure in Pakistan | Comtech Associates",
    description:
      "Enterprise switching, routing, wireless, SD-WAN and structured cabling, designed, deployed and managed by Comtech Associates on Cisco, Huawei and H3C.",
  },
  {
    path: "/services/cyber-security",
    label: "Services › Cybersecurity",
    title: "Cybersecurity Services in Pakistan | Comtech Associates",
    description:
      "Managed cybersecurity from Comtech Associates: next-generation firewalls, endpoint protection, email security, threat detection and 24/7 security operations.",
  },
  {
    path: "/services/data-center",
    aliases: ["/services/data-center-cloud"],
    label: "Services › Data Center & Cloud Solutions",
    title: "Data Center & Cloud Solutions in Pakistan | Comtech Associates",
    description:
      "Data center design, migration, hyper-converged infrastructure and disaster recovery from Comtech Associates, on Cisco, HPE, Dell, Huawei, H3C and VMware.",
  },
  {
    path: "/services/managed-it-services",
    aliases: ["/services/it-managed-services"],
    label: "Services › IT & Managed Services",
    title: "IT & Managed Services in Pakistan | Comtech Associates",
    description:
      "IT staff augmentation, asset lifecycle management, desktop support, licensing, warranty and after-sales support from Comtech Associates.",
  },
  {
    path: "/services/licensing-support-turnkey",
    label: "Services › Licensing, Support & Turnkey Deployment",
    title: "IT Licensing, Support & Turnkey Deployment | Comtech Associates",
    description:
      "Enterprise IT licensing, warranty, technical support and turnkey deployment from Comtech Associates, from procurement to ongoing support.",
  },
  {
    path: "/terms-and-conditions",
    label: "Terms And Conditions",
    title: "Terms and Conditions | Comtech Associates",
    description:
      "The terms for using comtech.net.pk, the website of Comtech Associates, including content use, links, liability and how to contact us.",
  },
];

const titleCase = (s: string) =>
  s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

// pages built from data arrays; a static folder with the same URL takes precedence in routing
const dynamicPages: SeoPage[] = [
  ...servicePages.map((s) => ({
    path: `/services/${s.slug}`,
    label: `Services › ${titleCase(s.slug)}`,
    title: s.title,
    description: s.description,
  })),
  ...industryPages.map((i) => ({
    path: `/industries/${i.slug}`,
    label: `Industries › ${titleCase(i.slug)}`,
    title: i.title,
    description: i.description,
  })),
  ...getPartnerSlugs().map((slug) => {
    const p = getPartnerPage(slug)!;
    return {
      path: `/partners/${slug}`,
      label: `Partners › ${p.name}`,
      title: `${p.name} ${p.category} in Pakistan | Comtech Associates`,
      description: p.description,
    };
  }),
];

const taken = new Set(staticPages.map((p) => p.path));

export const seoPages: SeoPage[] = [
  ...staticPages,
  ...dynamicPages.filter((p) => !taken.has(p.path)),
].sort((a, b) =>
  a.path === "/" ? -1 : b.path === "/" ? 1 : a.path.localeCompare(b.path),
);

export const reservedSeoPaths = [
  "/admin",
  "/api",
  "/_next",
  "/event",
  "/industries/telecomunication",
  "/industries/telecom",
  "/unified-communications",
  "/resources/unified-communications",
  "/services/cybersecurity",
  "/services/custom-software",
  "/services/custom-software-development",
  "/services/resourcing",
  "/services/managed-it",
  "/services/it-services",
  "/services/it-resourcing",
  "/services/it-asset-lifecycle",
  "/services/desktop-support",
  "/index",
];

const byPath = new Map(seoPages.map((p) => [p.path, p]));
const byAlias = new Map(
  seoPages.flatMap((p) =>
    (p.aliases ?? []).map((alias) => [alias, p] as const),
  ),
);

export const getSeoPage = (path: string) =>
  byPath.get(path) ?? byAlias.get(path);

export function getSeoSlugPath(path: string, slug: string): string {
  const parent = path.slice(0, path.lastIndexOf("/"));
  return slug ? `${parent}/${slug}` : parent || "/";
}
