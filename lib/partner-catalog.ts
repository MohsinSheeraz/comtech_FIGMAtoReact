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
        text: "Whether you're searching for a Cisco Gold Partner in Pakistan or need a certified Cisco Systems Integrator, Comtech Associates designs and deploys Cisco networking, security, and wireless infrastructure across the country.",
        buttonText: "Explore Cisco Solutions",
      },
      {
        slug: "huawei",
        name: "Huawei",
        logo: "/images/partner-logos/huawei-official.png",
        text: "As a Huawei Enterprise Partner and authorized reseller in Pakistan, Comtech deploys Huawei network switches and Huawei router and firewall infrastructure for businesses that need enterprise performance without single-vendor lock-in.",
        buttonText: "Explore Huawei Solutions",
      },
      {
        slug: "ubiquiti",
        name: "Ubiquiti",
        logo: "/images/uniquitiLogo.png",
        text: "Looking for a UniFi distributor in Pakistan? Comtech deploys and supports UniFi Enterprise networks, Ubiquiti airMAX and airFiber wireless links, and UISP managed deployments for businesses that need reliable coverage.",
        buttonText: "Explore Ubiquiti Solutions",
      },
      {
        slug: "d-link",
        name: "D-Link",
        logo: "/images/partner-logos/dlink-official.svg",
        logoSize: "wide",
        text: "As a D-Link distributor partner in Pakistan, Comtech deploys D-Link switches, the D-Link Eagle Pro AI Wi-Fi range, and D-Link surveillance solutions for businesses that need dependable networking hardware without an enterprise price tag.",
        buttonText: "Explore D-Link Solutions",
      },
      {
        slug: "tp-link",
        name: "TP-Link",
        logo: "/images/partner-logos/tp-link-official.svg",
        text: "Comtech works as a TP-Link distributor partner and networking solutions provider in Pakistan, deploying cost-conscious hardware for businesses that need reliable connectivity without compromising on support.",
        buttonText: "Explore TP-Link Solutions",
      },
      {
        slug: "h3c",
        name: "H3C",
        logo: "/images/partner-logos/h3c-official.png",
        text: "As an H3C authorized partner in Pakistan, spanning reseller and distributor-level supply, Comtech deploys H3C network switches and infrastructure for enterprises that need performance and vendor flexibility in the same deployment.",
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
        text: "Comtech is a Fortinet Authorized Partner in Pakistan, delivering FortiGate Firewall deployment, Fortinet SD-WAN, and Fortinet SASE/ZTNA architecture for enterprises that need security built in, not bolted on. Need to buy Fortinet in Pakistan or manage an existing FortiGate license? Our team handles procurement, deployment, and ongoing support.",
        buttonText: "Explore Fortinet Solutions",
      },
      {
        slug: "kaspersky",
        name: "Kaspersky",
        logo: "/images/partner-logos/kaspersky.svg",
        logoSize: "wide",
        text: "Comtech is a Kaspersky Authorized Partner and enterprise reseller in Pakistan, deploying Kaspersky Endpoint Security to close one of the most common entry points attackers use to get into a network.",
        buttonText: "Explore Kaspersky Solutions",
      },
      {
        slug: "sangfor",
        name: "Sangfor",
        logo: "/images/partner-logos/sangfor-transparent.png",
        text: "As a Sangfor partner in Pakistan, Comtech delivers integrated cyber security services built on Sangfor's security and networking platform, for businesses that want protection and infrastructure from a single vendor relationship.",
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
        text: "Our HPE practice covers HPE ProLiant servers, HPE Aruba Networking, HPE Alletra storage, and HPE GreenLake hybrid cloud, giving Pakistani enterprises enterprise-grade infrastructure options without being locked into one platform.",
        buttonText: "Explore HPE Solutions",
      },
      {
        slug: "dell",
        name: "Dell",
        logo: "/images/partner-logos/dell.svg",
        text: "Comtech is a Dell Technologies partner and authorized partner in Pakistan, deploying Dell PowerEdge servers across rack, tower, and blade configurations for businesses building or refreshing their server infrastructure.",
        buttonText: "Explore Dell Solutions",
      },
      {
        slug: "broadcom",
        name: "Broadcom",
        logo: "/images/broadcom-red-logo.png",
        text: "Broadcom's infrastructure and virtualization technology, including VMware, underpins the hybrid and multi-cloud environments Comtech builds for clients running mixed on-premises and cloud workloads. It's a foundational layer of our data center practice, supporting the platforms our other partnerships run on.",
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
        text: "Comtech deploys Avaya IP Office and Avaya PBX systems for Pakistani businesses that depend on reliable telephone exchange infrastructure, from a single office to a multi-branch call center.",
        buttonText: "Explore Avaya Solutions",
      },
      {
        slug: "hp-poly",
        name: "HP Poly",
        logoText: "HP Poly (formerly Polycom)",
        logoSize: "wide",
        text: "Whether you're comparing HP Poly video conferencing systems or looking for an HP Poly partner in Pakistan, Comtech deploys Poly video conferencing and broader unified communications solutions for businesses that need reliable meetings across multiple sites.",
        buttonText: "Explore HP Poly Solutions",
      },
      {
        slug: "grandstream",
        name: "Grandstream",
        logo: "/images/GrandstreamColorTransparent.png",
        logoSize: "wide",
        text: "As a Grandstream distributor partner in Pakistan, Comtech deploys Grandstream IP PBX systems and Grandstream VoIP phones for businesses that need cost-effective, reliable telephony.",
        buttonText: "Explore Grandstream Solutions",
      },
    ],
  },
];

export const partnerLogos = partnerTabs.flatMap(({ partners }) =>
  partners.flatMap(({ name, logo }) => (logo ? [{ name, src: logo }] : [])),
);
