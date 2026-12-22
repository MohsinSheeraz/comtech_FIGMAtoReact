import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import {
  PartnerDetail,
  type PartnerDetailData,
} from "@/components/PartnerDetail";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/partners/fortinet", {
    alternates: { canonical: "https://comtech.net.pk/partners/fortinet" },
  });
}

const data: PartnerDetailData = {
  hero: {
    title: <>
          Your Network Is Only as Secure as Its Weakest Connection.
          </>,
    text: (
      <>
        Comtech Associates is a Fortinet Advanced Partner in Pakistan, deploying
        FortiGate firewalls, Secure SD-WAN and managed network security built to
        close the gaps attackers actually look for.
        <br />
        Advanced level of engagement. Integrator business model. SD-WAN,
        Operational Technology and SASE specializations. 5 Fortinet Certified
        Engineers.
      </>
    ),
    cta: "Request a Fortinet Security Assessment",
  },
  intro: {
    title: "Where Most Networks Actually Get Breached",
    paragraphs: [],
    tagline: "",
  },
  audience: {
    title: "How Fortinet + Comtech Associates Closes the Gap",
    items: [],
  },
  comparisonTable: {
    subtitle: "Not from a lack of hardware. From gaps between it.",
    leftHeader: "The Common Gap",
    rightHeader: "How Fortinet + Comtech Associates Closes It",
    rows: [
      [
        "Branch offices connecting over unsecured or unreliable links",
        "Fortinet Secure SD-WAN, encrypted and centrally managed across every site",
      ],
      [
        "A perimeter firewall that only inspects traffic at the edge",
        "FortiGate NGFW, with deep packet inspection built into the network itself",
      ],
      [
        "Endpoints that go unmonitored the moment they leave the office",
        "FortiClient endpoint protection, extending coverage to every device, on or off the network",
      ],
      [
        "Email as the single most common way attackers get in",
        "FortiMail, filtering phishing and malware before it reaches an inbox",
      ],
      [
        "Risky websites and threats that go unnoticed",
        "Web filtering and threat detection across the Fortinet Security Fabric",
      ],
    ],
  },
  layers: {
    title: (
      <>
        One Security Fabric, <br />
        Every Layer Covered
      </>
    ),
    sub: "This is what Comtech Associates actually deploys, layer by layer.",
    items: [
      {
        title: "Network Edge",
        text: "FortiGate next-gen firewalls, inspecting traffic at every entry point",
      },
      {
        title: "Wide Area Network",
        text: "FortiGate Secure SD-WAN, replacing costly, unreliable branch links",
      },
      {
        title: "Wireless & Switching",
        text: "FortiAP and FortiSwitch, managed under the same security policy",
      },
      {
        title: "Endpoint",
        text: "FortiClient, protecting laptops and devices wherever they connect",
      },
      {
        title: "Email & Web",
        text: "FortiMail and web filtering, stopping phishing, malware and risky sites",
      },
      {
        title: "Visibility & Control",
        text: "FortiAnalyzer and FortiManager, one console for the whole fabric",
      },
    ],
  },
  credentials: {
    eyebrow: "Authorization",
    placement: "beforeFaq",
    title: "Authorized Fortinet Partner",
    text: "Fortinet confirmed Comtech Associates as an authorized FortiPartner in its Certificate of Authorized Reseller, issued on 8 March 2026: Advanced level of engagement, Integrator business model, with SD-WAN, Operational Technology and SASE specializations.",
    stats: [
      { big: "Advanced", small: "Engagement level" },
      { big: "Integrator", small: "Business model" },
      { big: "5", small: "Certified engineers" },
    ],
    badge: {
      src: "/documents/Fortinet-Authorized-Reseller-Certificate-preview.png",
      alt: "Fortinet Certificate of Authorized Reseller for Comtech Associates",
    },
    seal: {
      logo: "/images/partner-logos/fortinet-card.png",
      logoAlt: "Fortinet",
      program: "FortiPartner Program",
      status: "Authorized Reseller",
      pill: "Certificate dated 8 March 2026",
    },
    letter: {
      href: "/documents/Fortinet-Authorized-Reseller-Certificate.PDF",
      viewLabel: "View Authorization Certificate",
      downloadLabel: "Download PDF",
    },
    specializations: [
      { big: "SD-WAN", small: "Specialization" },
      { big: "Operational Technology", small: "Specialization" },
      { big: "SASE", small: "Specialization" },
    ],
  },
  why: {
    title: "Why Enterprises Choose Comtech Associates for Fortinet",
    items: [
      {
        title: "Security-First, Not Bolted On",
        text: "Fortinet is deployed as the network's security layer from day one, not added after the fact.",
      },
      {
        title: "One Dashboard, Every Site",
        text: "FortiManager gives a single view across every branch, firewall and access point Comtech Associates deploys.",
      },
      {
        title: "Proven in Regulated Banking",
        text: "Live in production for a regulated financial institution, not a lab environment or a demo.",
      },
      {
        title: "Advanced Partner, Certified Engineers",
        text: "An authorized Fortinet Advanced Partner (Integrator), with 5 Fortinet Certified Engineers on deployments.",
      },
    ],
  },
  beforeFaq: [
    {
      title: "Beyond the Firewall: Security Services Around Fortinet",
      sub: "Hardware is the start. These named services keep it effective.",
      items: [
        { title: "Security Assessments", text: "A review of your network, policies and exposure, so Fortinet is configured for the risks you actually have." },
        { title: "Vulnerability Assessment & Penetration Testing", text: "Testing your network and applications for weaknesses before an attacker does." },
        { title: "Incident Response", text: "Support when something goes wrong: contain, investigate and recover." },
        { title: "Managed SOC & 24/7 Monitoring", text: "Continuous monitoring of your environment, with alerts acted on rather than ignored." },
      ],
    },
    {
      title: "Deployed on a Live Multi-Branch Banking Network",
      centered: true,
      items: [
        {
          title: "Karakoram Bank (KCBL): Fortinet Secure SD-WAN",
          text: "Comtech Associates deployed Fortinet Secure SD-WAN for Karakoram Bank (KCBL), connecting branch locations over encrypted, centrally managed links in place of legacy connections.",
          cta: {
            label: "Explore All Case Studies",
            href: "/case-study",
          },
        },
      ],
    },
  ],
  status: {
    title: "Fortinet Credentials",
    sub: "Advanced Partner status, proven specialization and a certified engineering bench.",
    stats: [
      { big: "Advanced", small: "Level of Engagement" },
      { big: "Integrator", small: "Business Model" },
      { big: "5", small: "Fortinet Certified Engineers" },
      { big: "SD-WAN", small: "Specialization" },
      { big: "Operational Technology", small: "Specialization" },
      { big: "SASE", small: "Specialization" },
    ],
  },
  hideStatus: true,
  faq: {
    title: (
      <>
        Fortinet Deployments, <br />
        Straight Answers
      </>
    ),
    items: [
      [
        "What's the difference between Fortinet Secure SD-WAN and a traditional network setup?",
        "Secure SD-WAN combines networking and security into one managed layer, routing branch traffic over encrypted links with built-in threat inspection, instead of relying on separate routers and a perimeter firewall.",
      ],
      [
        "Is Fortinet only for large enterprises, or does it work for smaller networks too?",
        "Fortinet's product line scales from single-site firewalls to multi-branch SD-WAN deployments. Comtech Associates sizes the deployment to the network, not the other way around.",
      ],
      [
        "Does Comtech Associates monitor Fortinet deployments after installation?",
        "Yes. Comtech Associates offers managed SOC and 24/7 monitoring, plus ongoing support, for Fortinet environments, not just initial setup.",
      ],
      [
        "Can Fortinet work with the network equipment we already have?",
        "Yes. Fortinet firewalls and SD-WAN commonly run alongside hardware from other vendors. Comtech Associates designs the integration so security policy stays consistent across the environment.",
      ],
      [
        "Does Comtech Associates test our security, or only install equipment?",
        "Both. Comtech Associates delivers security assessments and vulnerability assessment and penetration testing, so you can see where your network is exposed before deciding what to deploy.",
      ],
    ],
  },
  cta: {
    title: "Ready to Close the Gaps in Your Network?",
    text: "Whether it's replacing branch routers with Secure SD-WAN or putting a real firewall at the edge, Comtech Associates' Fortinet Advanced Partner team can scope it.",
    label: "Request a Fortinet Security Assessment",
  },
};

export default function Fortinet() {
  return <PartnerDetail d={data} />;
}
