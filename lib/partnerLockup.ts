import { partnerTabs } from "@/lib/partner-catalog";

export const COMTECH_LOGO =
  "/images/comtech-logo.png";

export type LockupPartner = { name: string; src?: string; logoText?: string };

const catalogLockups: Record<string, LockupPartner> = {};
for (const { partners } of partnerTabs) {
  for (const { slug, name, logo, logoText } of partners) {
    catalogLockups[slug] = { name, src: logo, logoText };
  }
}

export const LOCKUP_PARTNERS: Record<string, LockupPartner> = {
  ...catalogLockups,
  fortinet: {
    name: "Fortinet",
    src: "/images/fortinetLogo.png",
  },
  ubiquiti: {
    name: "Ubiquiti",
    src: "/images/Ubiquiti_Logo_Horizontal.png",
  },
  hpe: {
    name: "HPE",
    src: "/images/partner-logos/hpe-wordmark.svg",
  },
  avaya: {
    name: "Avaya",
    src: "/images/partner-logos/avaya-official.svg",
  },
  "hp-poly": {
    name: "HP Poly",
    src: "/images/PolycomLogoTransparent.png",
  },
  dlink: catalogLockups["d-link"],
  broadcom: {
    name: "Broadcom",
    src: "/images/partner-logos/broadcom-official.png",
  },
  grandstream: {
    name: "Grandstream",
    src: "/images/partner-logos/grandstream-official.png",
  },
};


/* Original, full-colour brand logos for the partner hero card. They sit on a white plate, so
   each brand shows in its official colours (no white/mono versions here). */
export const OFFICIAL_LOGOS: Record<string, string> = {
  cisco: "/images/CiscoPartnerOriginalLogo_Light.png", // official Cisco Partner badge on its own white square (CiscoPartnerLogo_OnDark.png = white-text version, kept for dark spots)
  huawei: "/images/partner-logos/huawei-official.png",
  hpe: "/images/partner-logos/hpe-wordmark.svg",
  h3c: "/images/partner-logos/h3c-official.png",
  "d-link": "/images/partner-logos/dlink-official.svg",
  ubiquiti: "/images/Ubiquiti_Logo_Horizontal.png",
  "tp-link": "/images/partner-logos/tp-link-official.svg",
  fortinet: "/images/partner-logos/fortinet-card.png",
  kaspersky: "/images/partner-logos/kaspersky.svg",
  sangfor: "/images/partner-logos/sangfor-transparent.png",
  dell: "/images/partner-logos/dell.svg",
  broadcom: "/images/partner-logos/broadcom-official.png",
  avaya: "/images/partner-logos/avaya-official.svg",
  "hp-poly": "/images/PolycomLogoTransparent.png",
  grandstream: "/images/partner-logos/grandstream-official.png",
};

export function partnerFromPath(path: string): LockupPartner {
  const slug = path.split("/")[2] ?? "";
  const base = LOCKUP_PARTNERS[slug] ?? { name: slug.replace(/-/g, " ").toUpperCase() };
  return OFFICIAL_LOGOS[slug] ? { ...base, src: OFFICIAL_LOGOS[slug] } : base;
}
