export type Partner = {
  slug: string;
  name: string;
  logo?: string;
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
        logo: "/images/CiscoTransparentBG.png",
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
        text: "UniFi networking, wireless access points, switching, gateways and network management.",
        buttonText: "Explore Ubiquiti Solutions",
      },
      {
        slug: "d-link",
        name: "D-Link",
        logo: "/images/partner-logos/dlink-official.svg",
        logoSize: "wide",
        text: "Business networking, switching, wireless connectivity and surveillance.",
        buttonText: "Explore D-Link Solutions",
      },
      {
        slug: "tp-link",
        name: "TP-Link",
        logo: "/images/partner-logos/tp-link-official.svg",
        text: "Business networking with Omada SDN, wireless access points, switches and routers.",
        buttonText: "Explore TP-Link Solutions",
      },
      {
        slug: "h3c",
        name: "H3C",
        logo: "/images/partner-logos/h3c-official.png",
        text: "Enterprise switching, routing, wireless, data center and network security.",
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
        logo: "/images/fortinetLogo.png",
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
        name: "HPE",
        logo: "/images/partner-logos/hpe.svg",
        text: "Authorized Partner. ProLiant servers, Alletra storage and GreenLake hybrid cloud infrastructure.",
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
    id: "comms",
    label: "Unified Communications & Collaboration Partners",
    partners: [
      {
        slug: "avaya",
        name: "Avaya",
        logo: "/images/partner-logos/avaya-official.svg",
        logoSize: "wide",
        text: "Authorized Partner. Enterprise IP telephony, unified communications and contact center solutions.",
        buttonText: "Explore Avaya Solutions",
      },
      {
        slug: "hp-poly",
        name: "HP Poly",
        logoText: "HP Poly (formerly Polycom)",
        logoSize: "wide",
        text: "Authorized Partner. Enterprise headsets, video conferencing and collaboration devices.",
        buttonText: "Explore HP Poly Solutions",
      },
      {
        slug: "grandstream",
        name: "Grandstream",
        logo: "/images/GrandstreamColorTransparent.png",
        logoSize: "wide",
        text: "Authorized Partner. IP PBX, VoIP telephony, networking, wireless and unified communications.",
        buttonText: "Explore Grandstream Solutions",
      },
    ],
  },
];

export const partnerLogos = partnerTabs.flatMap(({ partners }) =>
  partners.flatMap(({ name, logo }) => (logo ? [{ name, src: logo }] : [])),
);
