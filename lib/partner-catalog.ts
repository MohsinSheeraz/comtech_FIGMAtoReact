export type Partner = {
  slug: string;
  name: string;
  logo: string;
  logoSize?: "standard" | "wide";
  logoBackground?: "light";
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
        logo: "/images/ciscoLogo.png",
        text: "Enterprise networking, security, collaboration, and data center technology for connected organizations.",
      },
      {
        slug: "huawei",
        name: "Huawei",
        logo: "/images/huaweiLogo.png",
        text: "Networking and connectivity technology for business infrastructure and multi-site environments.",
      },
      {
        slug: "ubiquiti",
        name: "Ubiquiti",
        logo: "/images/uniquitiLogo.png",
        text: "Wireless networking and connectivity options for offices, campuses, and distributed sites.",
      },
      {
        slug: "d-link",
        name: "D-Link",
        logo: "/images/dlinkLogoxbig.png",
        logoSize: "wide",
        logoBackground: "light",
        text: "Network connectivity products for business environments, from access to site-wide infrastructure.",
      },
      {
        slug: "tp-link",
        name: "TP-Link",
        logo: "/images/tplinkLogo.png",
        text: "Business networking and wireless connectivity for offices and growing organizations.",
      },
      {
        slug: "h3c",
        name: "H3C",
        logo: "/images/hecLogo.png",
        text: "Enterprise networking technology for organizations building connected infrastructure.",
      },
    ],
  },
  {
    id: "security",
    label: "Cyber Security",
    partners: [
      {
        slug: "fortinet",
        name: "Fortinet",
        logo: "/images/fortinetLogo.png",
        logoSize: "wide",
        logoBackground: "light",
        text: "Comtech is a Fortinet Authorized Partner in Pakistan, delivering FortiGate firewall deployment, Fortinet SD-WAN, and Fortinet SASE/ZTNA architecture for enterprises that need security built in.",
      },
      {
        slug: "kaspersky",
        name: "Kaspersky",
        logo: "/images/partner-logos/kaspersky.svg",
        logoSize: "wide",
        text: "Endpoint and threat protection for business environments, from user devices to operational sites.",
      },
      {
        slug: "sangfor",
        name: "Sangfor",
        logo: "/images/partner-logos/sangfor-transparent.png",
        logoBackground: "light",
        text: "Cybersecurity and infrastructure technology for organizations reviewing their security architecture.",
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
        text: "Server and data center infrastructure for enterprise workloads, capacity, and operational requirements.",
      },
      {
        slug: "dell",
        name: "Dell",
        logo: "/images/partner-logos/dell.svg",
        text: "Server and infrastructure technology to support business workloads and data center environments.",
      },
    ],
  },
  {
    id: "comms",
    label: "Communications & Collaboration",
    partners: [
      {
        slug: "avaya",
        name: "Avaya",
        logo: "/images/partner-logos/avaya.svg",
        logoSize: "wide",
        text: "Business communications, unified communications, and contact center technology for connected teams.",
      },
    ],
  },
];

export const partnerLogos = partnerTabs.flatMap(({ partners }) =>
  partners.map(({ name, logo }) => ({ name, src: logo })),
);
