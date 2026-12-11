import { partnerTabs } from "@/lib/partner-catalog";

export const COMTECH_LOGO =
  "/images/Comtech_Logo_Design/Png/Comtech_Logo_Design-05.webp";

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
  hpe: {
    name: "HPE",
    src: "/images/partner-logos/hpe-wordmark.svg",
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
