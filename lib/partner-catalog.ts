export type Partner = {
  slug: string;
  name: string;
  logo?: string;
  cardLogo?: string;
  logoText?: string;
  logoSize?: "standard" | "wide";
  buttonText?: string;
  text: string;
};

export type PartnerTab = {
  id: string;
  label: string;
  partners: Partner[];
};

export const partnerTabs: PartnerTab[] = [
  {
    id: "networking",
    label: "01 Networking & Infrastructure",
    partners: [
      {
        slug: "cisco",
        name: "Cisco",
        logo: "/images/CiscoPartnerOriginalLogo_Light.png",
        cardLogo: "/images/CiscoPartnerOriginalLogo_Dark.png",
        text: "Cisco Partner. Enterprise networking, switching, routing and wireless.",
        buttonText: "Explore Cisco Networking Solutions",
      },
      {
        slug: "huawei",
        name: "Huawei",
        logo: "/images/partner-logos/huawei-official.png",
        text: "Authorized Partner. Enterprise networking, switching, routing, wireless and data center infrastructure.",
        buttonText: "Explore Huawei Solutions",
      },
      {
        slug: "hpe",
        name: "HPE Aruba Networking",
        logo: "/images/partner-logos/hpe-wordmark.svg",
        text: "Authorized Partner. Campus and branch wireless and switching, managed through Aruba Central.",
        buttonText: "Explore HPE Aruba Solutions",
      },
      {
        slug: "h3c",
        name: "H3C",
        logo: "/images/partner-logos/h3c-official.png",
        text: "Authorized Partner. Enterprise switching, routing, wireless, data center and network security.",
        buttonText: "Explore H3C Solutions",
      },
      {
        slug: "d-link",
        name: "D-Link",
        logo: "/images/partner-logos/dlink-official.svg",
        logoSize: "wide",
        text: "Authorized Partner. Business networking, switching, wireless connectivity and surveillance.",
        buttonText: "Explore D-Link Solutions",
      },
      {
        slug: "ubiquiti",
        name: "Ubiquiti",
        logo: "/images/Ubiquiti_Logo_Horizontal.png",
        cardLogo: "/images/Ubiquiti_Logo_Horizontal.png",
        logoSize: "wide",
        text: "Authorized Partner. UniFi networking, wireless access points, switching, gateways and network management.",
        buttonText: "Explore Ubiquiti Solutions",
      },
      {
        slug: "tp-link",
        name: "TP-Link",
        logo: "/images/TPLINK_Logo_Large.webp",
        text: "Authorized Partner. Business networking with Omada SDN, wireless access points, switches and routers.",
        buttonText: "Explore TP-Link Solutions",
      },
    ],
  },
  {
    id: "security",
    label: "02 Cybersecurity",
    partners: [
      {
        slug: "fortinet",
        name: "Fortinet",
        logo: "/images/partner-logos/fortinet-marquee.png",
        cardLogo: "/images/partner-logos/fortinet-card.png",
        logoSize: "wide",
        text: "Fortinet Advanced Partner. Next-generation firewalls, network security, SD-WAN, SASE and secure access.",
        buttonText: "Explore Fortinet Solutions",
      },
      {
        slug: "cisco",
        name: "Cisco",
        logo: "/images/CiscoPartnerOriginalLogo_Light.png",
        cardLogo: "/images/CiscoPartnerOriginalLogo_Dark.png",
        text: "Cisco Partner. Network and endpoint security as part of the Cisco Security portfolio.",
        buttonText: "Explore Cisco Security Solutions",
      },
      {
        slug: "kaspersky",
        name: "Kaspersky",
        logo: "/images/partner-logos/kaspersky.svg",
        logoSize: "wide",
        text: "Authorized Partner. Endpoint security, EDR, threat detection and industrial cybersecurity.",
        buttonText: "Explore Kaspersky Solutions",
      },
      {
        slug: "sangfor",
        name: "Sangfor",
        logo: "/images/partner-logos/sangfor-transparent.png",
        text: "Authorized Partner. Network security, next-generation firewalls, endpoint security, HCI and virtualization.",
        buttonText: "Explore Sangfor Solutions",
      },
    ],
  },
  {
    id: "servers",
    label: "03 Servers, Storage & Data Centre",
    partners: [
      {
        slug: "dell",
        name: "Dell",
        logo: "/images/partner-logos/dell.svg",
        text: "Authorized Partner. PowerEdge servers, enterprise storage, data protection and IT infrastructure.",
        buttonText: "Explore Dell Solutions",
      },
      {
        slug: "hpe",
        name: "HPE",
        logo: "/images/partner-logos/hpe-wordmark.svg",
        text: "Authorized Partner. ProLiant servers, Alletra storage and GreenLake hybrid cloud infrastructure.",
        buttonText: "Explore HPE Solutions",
      },
      {
        slug: "cisco",
        name: "Cisco",
        logo: "/images/CiscoPartnerOriginalLogo_Light.png",
        cardLogo: "/images/CiscoPartnerOriginalLogo_Dark.png",
        text: "Cisco Partner. Data center networking and compute for enterprise environments.",
        buttonText: "Explore Cisco Data Centre Solutions",
      },
      {
        slug: "h3c",
        name: "H3C",
        logo: "/images/partner-logos/h3c-official.png",
        text: "Authorized Partner. Data center switching and infrastructure.",
        buttonText: "Explore H3C Solutions",
      },
      {
        slug: "broadcom",
        name: "Broadcom / VMware",
        logo: "/images/broadcom-red-logo.png",
        text: "Authorized Partner. VMware Cloud Foundation, virtualization and private cloud infrastructure.",
        buttonText: "Explore Broadcom Solutions",
      },
    ],
  },
  {
    id: "communications",
    label: "04 Communications & Collaboration",
    partners: [
      {
        slug: "cisco",
        name: "Cisco",
        logo: "/images/CiscoPartnerOriginalLogo_Light.png",
        cardLogo: "/images/CiscoPartnerOriginalLogo_Dark.png",
        text: "Cisco Partner. Enterprise collaboration and unified communications.",
        buttonText: "Explore Cisco Collaboration Solutions",
      },
      {
        slug: "avaya",
        name: "Avaya",
        logo: "/images/partner-logos/avaya-official.svg",
        text: "Authorized Partner. Enterprise IP telephony, unified communications and contact center solutions.",
        buttonText: "Explore Avaya Solutions",
      },
      {
        slug: "hp-poly",
        name: "Poly",
        logo: "/images/PolycomLogoTransparent.png",
        text: "Authorized Partner. Enterprise headsets, video conferencing and collaboration devices.",
        buttonText: "Explore Poly Solutions",
      },
      {
        slug: "grandstream",
        name: "Grandstream",
        logo: "/images/partner-logos/grandstream-official.png",
        logoSize: "wide",
        text: "Authorized Partner. IP PBX, VoIP telephony, networking, wireless and unified communications.",
        buttonText: "Explore Grandstream Solutions",
      },
    ],
  },
];

const partnerSequence = [
  "cisco",
  "fortinet",
  "huawei",
  "dell",
  "kaspersky",
  "avaya",
  "broadcom",
  "grandstream",
  "h3c",
  "hpe",
  "hp-poly",
  "d-link",
  "sangfor",
  "tp-link",
  "ubiquiti",
];

const allPartners = partnerTabs.flatMap(({ partners }) => partners);
export const orderedPartners: Partner[] = partnerSequence.flatMap((slug) => {
  const p = allPartners.find((x) => x.slug === slug);
  return p ? [p] : [];
});

export const partnerLogos = orderedPartners.map(({ slug, name }) => ({
  slug,
  name,
  src:
    slug === "ubiquiti"
      ? "/images/Ubiquiti_Logo_Horizontal.png"
      : `/images/partner-strip/${slug}.png?v=7`,
}));
