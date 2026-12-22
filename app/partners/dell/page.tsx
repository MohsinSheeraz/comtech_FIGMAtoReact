import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import {
  PartnerDetail,
  type PartnerDetailData,
} from "@/components/PartnerDetail";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/partners/dell", {
    alternates: { canonical: "https://comtech.net.pk/partners/dell" },
  });
}

const data: PartnerDetailData = {
  hero: {
    title: (
      <>
        Dependable Dell Technology,{" "}
        <br />
        From Data Center to Desktop.
      </>
    ),
    text: (
      <>
        Servers, storage, backup and business PCs from one trusted source. Comtech Associates is an <b className="font-bold">Authorized Dell Technologies Authorized Tier Partner,</b>, supplying and supporting Dell technology across Pakistan.
      </>
    ),
    cta: "Request a Dell Infrastructure Assessment",
  },
  intro: {
    title: <>A strategic partner for design, deployment and support.</>,
    paragraphs: [
      "Innovation drives sustainable business success, and Comtech Associates helps organizations use Dell technology for efficiency, security and scalability, from the data center to the workstation.",
      "We are authorized to sell Dell products with manufacturer-backed support and authenticity assurance. Our certified professionals handle consultation, solution design and post-deployment technical support for small and mid-sized enterprises and large corporations alike.",
    ],
    tagline: "Every product is genuine, performance tested and covered by Dell’s official warranty.",
  },
  audience: {
    title: "Four jobs Dell helps you finish.",
    sub: "The goals customers bring us most often.",
    items: [
      {
        title: "Modernize IT",
        text: "Servers and cloud-ready systems that replace aging hardware.",
      },
      {
        title: "Streamline operations",
        text: "Energy-efficient computing that lowers running costs.",
      },
      {
        title: "Enhance collaboration",
        text: "Secure, performance-driven devices for every team member.",
      },
      {
        title: "Gain digital agility",
        text: "Scalable, integrated infrastructure that grows with you.",
      },
    ],
  },
  layers: {
    title: (
      <>
        Everything from the desktop{" "}
        <br />
        to the data center.
      </>
    ),
    sub: "Six product groups, each with Dell’s warranty behind it.",
    items: [
      {
        title: "Business Laptops and Desktops",
        text: "Latitude, OptiPlex and Precision series for everyday and professional work.",
      },
      {
        title: "Servers",
        text: "PowerEdge servers for modern, cloud-ready IT environments.",
      },
      {
        title: "Storage",
        text: "PowerVault storage for growing data.",
      },
      {
        title: "Data Protection and Backup",
        text: "PowerProtect solutions for backup and disaster recovery.",
      },
      {
        title: "Monitors and Peripherals",
        text: "Dell monitors and accessories for professional settings.",
      },
      {
        title: "Networking and Infrastructure",
        text: "Switches, routers and converged infrastructure.",
      },
    ],
  },
  why: {
    title: (
      <>
        An IT partner from procurement through support.
      </>
    ),
    items: [
      {
        title: "Authentic, with access",
        text: "Authorized partner status, with authenticity assured and direct access to Dell resources.",
      },
      {
        title: "Certified people",
        text: "Design, setup and support from certified technical experts.",
      },
      {
        title: "Assessment to maintenance",
        text: "One partner from the first consultation through deployment and upkeep.",
      },
      {
        title: "Delivered nationwide",
        text: "A fast distribution network, and an approach focused on long-term value.",
      },
    ],
  },
  status: {
    title: "Authorized, six categories, delivered nationwide.",
    sub: "What the partnership covers.",
    stats: [
      { big: "Authorized", small: "Dell Technologies Authorized Tier Partner" },
      { big: "6", small: "Dell product categories we deliver" },
      { big: "Nationwide", small: "delivery across Pakistan" },
    ],
  },
  credentials: {
    eyebrow: "Authorization",
    placement: "beforeFaq",
    title: "Authorized by Dell Technologies",
    text: "Comtech Associates is an Authorized Tier Partner in the Dell Technologies Partner Program, recognized for the 2026 program year.",
    stats: [
      { big: "Comtech Associates", small: "Issued to" },
      { big: "2026", small: "Program year" },
      { big: "1 Feb 2026 to 30 Jan 2027", small: "Recognition period" },
    ],
    badge: {
      src: "/documents/DELL-AUTHORIZED-PARTNER-2027.jpeg",
      alt: "Dell Technologies Authorized Partner certificate for Comtech Associates",
    },
    seal: {
      logo: "/images/partner-logos/dell.svg",
      logoAlt: "Dell Technologies",
      program: "Dell Technologies Partner Program",
      status: "Authorized Tier Partner",
      pill: "Valid until 30 January 2027",
    },
    letter: {
      href: "/documents/DELL-AUTHORIZED-PARTNER-2027.jpeg",
      viewLabel: "View Authorization Certificate",
      downloadLabel: "Download Certificate",
    },
    specializations: [],
  },
  faq: {
    title: (
      <>
        Dell,{" "}
        <br />
        answered.
      </>
    ),
    items: [
      [
        "Can you supply laptops and servers in one order?",
        "Yes. Comtech Associates supplies business laptops and desktops, servers, storage, monitors and networking from Dell.",
      ],
      [
        "What does Dell offer for backup?",
        "PowerProtect solutions for backup and disaster recovery.",
      ],
      [
        "Whose warranty covers the hardware?",
        "Dell’s official warranty covers every product, with Comtech Associates’ after-sales service on top.",
      ],
      [
        "Do you help work out what to buy?",
        "Yes. Certified professionals provide consultation and solution design before anything is ordered.",
      ],
    ],
  },
  cta: {
    title: "Modernize on your terms.",
    text: "Request an assessment and we’ll map your servers, storage and devices to what Dell can do for you.",
    label: "Request a Dell Infrastructure Assessment",
  },
};

export default function Dell() {
  return <PartnerDetail d={data} />;
}
