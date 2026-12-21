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


export function partnerFromPath(path: string): LockupPartner {
  const slug = path.split("/")[2] ?? "";
  return (
    LOCKUP_PARTNERS[slug] ?? { name: slug.replace(/-/g, " ").toUpperCase() }
  );
}
