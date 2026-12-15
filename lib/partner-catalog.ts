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
    label: "Networking & Infrastructure",
    partners: [
      {
        slug: "cisco",
        name: "Cisco",
        logo: "/images/CiscoPartnerOriginalLogo_Light.png",
                cardLogo: "/images/CiscoPartnerOriginalLogo_Dark.png",
        text: "Cisco Partner: Networking, Security, Services, Cloud and AI Infrastructure. Enterprise networking, switching, routing and wireless, aligned with Cisco 360 terminology.",
        buttonText: "Explore Cisco Solutions",
      },
      {
        slug: "huawei",
        name: "Huawei",
        logo: "/images/partner-logos/huawei-official.png",
        text: "Authorized Partner. Enterprise networking, switching, routing, wireless and data center infrastructure.",
        buttonText: "Explore Huawei Solutions",
      },
      {
        slug: "ubiquiti",
        name: "Ubiquiti",
        logo: "/images/uniquitiLogo.png",
        cardLogo: "/images/ubiquiti_highquality.png",
        logoSize: "wide",
        text: "Authorized Partner. UniFi networking, wireless access points, switching, gateways and network management.",
        buttonText: "Explore Ubiquiti Solutions",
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
        slug: "tp-link",
        name: "TP-Link",
        logo: "/images/TPLINK_Logo_Large.webp",
        text: "Authorized Partner. Business networking with Omada SDN, wireless access points, switches and routers.",
        buttonText: "Explore TP-Link Solutions",
      },
      {
        slug: "h3c",
        name: "H3C",
        logo: "/images/partner-logos/h3c-official.png",
        text: "Authorized Partner. Enterprise switching, routing, wireless, data center and network security.",
        buttonText: "Explore H3C Solutions",
      },
    ],
  },
  {
    id: "security",
    label: "Cybersecurity",
    partners: [
      {
        slug: "fortinet",
        name: "Fortinet",
        logo: "/images/partner-logos/fortinet-marquee.png",
        cardLogo: "/images/fortinetLogo.png",
        logoSize: "wide",
        text: "Fortinet Advanced Partner. Next-generation firewalls, network security, SD-WAN, SASE and secure access.",
        buttonText: "Explore Fortinet Solutions",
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
    label: "Servers, Storage & Data Center",
    partners: [
      {
        slug: "hpe",
        name: "HPE Aruba Networking",
        logo: "/images/partner-logos/hpe-wordmark.svg",
        text: "Authorized Partner. Campus and branch wireless and switching, managed through Aruba Central.",
        buttonText: "Explore HPE Solutions",
      },
      {
        slug: "dell",
        name: "Dell",
        logo: "/images/partner-logos/dell.svg",
        text: "Authorized Partner. PowerEdge servers, enterprise storage, data protection and IT infrastructure.",
        buttonText: "Explore Dell Solutions",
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
    label: "Communications & Collaboration",
    partners: [
      {
        slug: "avaya",
        name: "Avaya",
        logo: "/images/partner-logos/avaya-official.svg",
        text: "Authorized Partner. IP telephony, unified communications and contact center solutions.",
        buttonText: "Explore Avaya Solutions",
      },
      {
        slug: "hp-poly",
        name: "HP Poly",
        logo: "/images/PolycomLogoTransparent.png",
        text: "Authorized Partner. HP Poly headsets, video conferencing and collaboration endpoints.",
        buttonText: "Explore HP Poly Solutions",
      },
      {
        slug: "grandstream",
        name: "Grandstream",
        logo: "/images/partner-logos/grandstream-official.png",
        logoSize: "wide",
        text: "Authorized Partner. Wi-Fi 6 access points, switching, routing and voice solutions.",
        buttonText: "Explore Grandstream Solutions",
      },
    ],
  },
];

/* One display order for the hero logo strip and the home "Meet our partners" slider.
   It follows the Partners mega menu in components/Header.tsx. */
const partnerSequence = [
  "cisco",
  "kaspersky",
  "avaya",
  "huawei",
  "broadcom",
  "dell",
  "grandstream",
  "h3c",
  "hpe",
  "hp-poly",
  "d-link",
  "sangfor",
  "tp-link",
  "ubiquiti",
  "fortinet",
];

const allPartners = partnerTabs.flatMap(({ partners }) => partners);
export const orderedPartners: Partner[] = partnerSequence.flatMap((slug) => {
  const p = allPartners.find((x) => x.slug === slug);
  return p ? [p] : [];
});

/* Hero strip: official colours, normalised files in public/images/partner-strip (sizes in lib/partner-strip.ts). */
export const partnerLogos = orderedPartners.map(({ slug, name }) => ({
  slug,
  name,
  src: `/images/partner-strip/${slug}.png?v=7`, // bump ?v when the files are regenerated (images are cached for a week)
}));
