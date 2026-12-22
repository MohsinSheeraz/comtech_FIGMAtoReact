import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import {
  PartnerDetail,
  type PartnerDetailData,
} from "@/components/PartnerDetail";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/partners/hpe", {
    alternates: { canonical: "https://comtech.net.pk/partners/hpe" },
  });
}

const data: PartnerDetailData = {
  hero: {
    title: (
      <>
        Infrastructure From the Data Center{" "}
        <br />
        to the Wireless Edge.
      </>
    ),
    text: (
      <>
       Hewlett Packard Enterprise technology, planned and supported by Comtech Associates, an <b className="font-bold">Authorized HPE Business Partner in three areas</b> in Pakistan.
      </>
        
    ),
    cta: "Request an HPE Infrastructure Assessment",
  },
  intro: {
    title: <>One vendor, edge to cloud.</>,
    paragraphs: [
      "HPE’s portfolio spans compute, storage, networking, private cloud, AI, software and services. The hard part is choosing the pieces that suit your organization and making them work together.",
      "Comtech Associates helps with exactly that. As an authorized partner and system integrator, we start from what you need to run, not from a price list.",
    ],
    tagline: "Choose what you need. We’ll make it work together.",
  },
  audience: {
    title: "Four situations where HPE earns its place.",
    sub: "Written for the questions customers bring us.",
    items: [
      { title: "Replacing aging servers", text: "A planned move to current ProLiant compute." },
      { title: "Taming storage growth", text: "Storage sized for the data you have and the data coming." },
      { title: "Upgrading Wi-Fi", text: "Access points and cloud management for campuses and branches." },
      { title: "Building toward hybrid cloud", text: "A path from today’s data center to a GreenLake-style model." },
    ],
  },
  layers: {
    title: (
      <>
        Six areas we can scope with you.
      </>
    ),
    sub: "HPE’s public portfolio, matched to the way Pakistani organizations buy.",
    items: [
      {
        title: "Compute",
        text: "HPE ProLiant servers for core business workloads.",
      },
      {
        title: "Storage",
        text: "HPE Alletra Storage MP for data that keeps growing.",
      },
      {
        title: "Campus and Branch Networking",
        text: "HPE Aruba Networking access points with Wi-Fi 7, managed through Aruba Central.",
      },
      {
        title: "Data Center Networking",
        text: "Apstra Data Center Director for fabric management and automation.",
      },
      {
        title: "Private Cloud and GreenLake",
        text: "The HPE GreenLake platform for a unified cloud experience across IT.",
      },
      {
        title: "Services",
        text: "Advisory and professional, managed and education services from HPE.",
      },
    ],
  },
  credentials: {
    eyebrow: "Authorization",
    placement: "beforeFaq",
    title: "Recognized by HPE Across Three Business Areas",
    text: "HPE recognized Comtech Associates for fiscal year 2026 as a Compute Business Partner, a Hybrid Cloud Business Partner and a Networking Business Partner.",
    stats: [
      { big: "Compute", small: "Membership" },
      { big: "Hybrid Cloud", small: "Membership" },
      { big: "Networking", small: "Membership" },
    ],
    badge: {
      src: "/documents/HPE-PARTNER-CERTIFICATE-COMTECH.jpeg",
      alt: "HPE fiscal year 2026 partner credentials certificate for Comtech Associates",
    },
    seal: {
      logo: "/images/partner-logos/hpe-wordmark.svg",
      logoAlt: "Hewlett Packard Enterprise",
      program: "Hewlett Packard Enterprise",
      status: "Recognized Business Partner",
      pill: "HPE fiscal year 2026",
    },
    letter: {
      href: "/documents/HPE-PARTNER-CERTIFICATE-COMTECH.jpeg",
      viewLabel: "View Authorization Certificate",
      downloadLabel: "Download Certificate",
    },
    specializations: [
      // { big: "SD-WAN", small: "Specialization" },
      // { big: "Operational Technology", small: "Specialization" },
      // { big: "SASE", small: "Specialization" },
    ],
  },
  why: {
    title: (
      <>
        A partner that designs{" "}
        <br />
        before it quotes.
      </>
    ),
    items: [
      {
        title: "Authorized partner",
        text: "Genuine HPE products through an authorized channel.",
      },
      {
        title: "Designed, not just supplied",
        text: "We map servers, storage and networking to your workloads first.",
      },
      {
        title: "Experienced team",
        text: "Implementation expertise and ongoing technical support.",
      },
      {
        title: "Support after go-live",
        text: "Help continues once the equipment is racked and running.",
      },
    ],
  },
  status: {
    title: "Authorized, broad and local.",
    sub: "Three facts at a glance.",
    stats: [
      { big: "Authorized", small: "HPE Business Partner in three areas" },
      { big: "6", small: "HPE areas we can scope with you" },
      { big: "1000+", small: "projects delivered" },
    ],
  },
  faq: {
    title: (
      <>
        HPE,{" "}

        <br />
        in plain terms.
      </>
    ),
    items: [
      [
        "What is HPE GreenLake?",
        "HPE describes GreenLake as a cloud that delivers a unified platform experience, to simplify IT, reduce costs and speed up change.",
      ],
      [
        "Does HPE cover networking as well as servers?",
        "Yes. HPE Aruba Networking covers access points and cloud-native management, and HPE also offers data center networking.",
      ],
      [
        "Does HPE offer security products?",
        "HPE’s portfolio includes Aruba Networking Unified SASE and Juniper SRX Series firewalls. Comtech Associates scopes which pieces suit your environment.",
      ],
      [
        "Where do we start?",
        "With an assessment. We review what you run today and recommend what to replace, add or leave alone.",
      ],
    ],
  },
  cta: {
    title: "Plan your HPE environment.",
    text: "Request an assessment and we’ll match HPE’s portfolio to your servers, storage and network.",
    label: "Request an HPE Infrastructure Assessment",
  },
};

export default function HPE() {
  return <PartnerDetail d={data} />;
}
