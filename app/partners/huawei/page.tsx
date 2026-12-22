import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import {
  PartnerDetail,
  type PartnerDetailData,
} from "@/components/PartnerDetail";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/partners/huawei", {
    alternates: { canonical: "https://comtech.net.pk/partners/huawei" },
  });
}

const data: PartnerDetailData = {
  hero: {
    title: (
      <>
        Smarter Networks for Pakistan, <br />
        Built on Huawei.
      </>
    ),
    text: (
      <>
        From smart campus Wi-Fi to the telecom backbone, Comtech Associates
        designs and deploys Huawei technology as a Huawei Enterprise Business
        Partner and Authorized Reseller for campuses, enterprises, government
        and operators.
      </>
    ),
    cta: "Request a Huawei Solutions Assessment",
  },
  intro: {
    title: <>A partnership built to last.</>,
    paragraphs: [
      "Huawei, founded in 1987, operates in more than 170 countries across networking, cloud, AI and telecommunications. Comtech Associates brings that technology to Pakistan and fits it to local conditions: infrastructure limits, fast-growing demand and tight budgets.",
      "Regular technical training and post-deployment support keep every Huawei deployment running the way it was designed.",
    ],
    tagline:
      "Authorized by Huawei, and committed to consistent performance and long-term partnership.",
  },
  audience: {
    title: "Four ways Huawei powers a connected Pakistan.",
    sub: "From the campus Wi-Fi to the telecom backbone.",
    items: [
      {
        title: "Smart Networking",
        text: "AirEngine Wi-Fi 6 access points and S-Series switches, with access control and centralized management.",
      },
      {
        title: "Cloud and Data Centers",
        text: "FusionServer, OceanStor storage and FusionCompute for hybrid cloud, disaster recovery and remote operations.",
      },
      {
        title: "Security",
        text: "USG firewalls and threat protection across networks, endpoints and data centers.",
      },
      {
        title: "Enterprise and Telecom Connectivity",
        text: "GPON, optical transmission and enterprise routing for broadband and future 5G readiness.",
      },
    ],
  },
  layers: {
    title: "Four sectors, four very different networks.",
    sub: "Huawei fits each one differently.",
    items: [
      {
        title: "Education",
        text: "Smart campus networks with Wi-Fi for students and faculty.",
      },
      {
        title: "Corporate",
        text: "Hybrid cloud adoption for agility and business continuity.",
      },
      {
        title: "Government",
        text: "Secure communication, data management and governance systems.",
      },
      {
        title: "Telecom and ISPs",
        text: "Scalable backbone infrastructure that grows with demand.",
      },
    ],
  },
  credentials: {
    eyebrow: "Authorization",
    placement: "beforeFaq",
    title: "An Authorized Huawei Enterprise Reseller",
    text: "Huawei Technologies Pakistan recognizes Comtech Associates as a Huawei Enterprise Business Partner and Authorized Reseller for Pakistan.",
    stats: [
      { big: "Pakistan", small: "Territory" },
      { big: "CERT20260114001066", small: "Certificate no." },
      { big: "14 Jan 2026 to 13 Dec 2026", small: "Valid through" },
    ],
    badge: {
      src: "/documents/Huawei-Partner-Certificate-COMTECH-preview.png",
      alt: "Huawei Enterprise Business Partner, Authorized Reseller certificate for Comtech Associates",
    },
    seal: {
      logo: "/images/partner-logos/huawei-official.png",
      logoAlt: "Huawei",
      program: "Huawei Enterprise Business Partner",
      status: "Authorized Reseller",
      pill: "Valid until 13 December 2026",
    },
    letter: {
      href: "/documents/Huawei-Partner-Certificate-COMTECH.pdf",
      viewLabel: "View Authorization Certificate",
      downloadLabel: "Download PDF",
    },
    specializations: [
      // { big: "SD-WAN", small: "Specialization" },
      // { big: "Operational Technology", small: "Specialization" },
      // { big: "SASE", small: "Specialization" },
    ],
  },
  why: {
    title: "We make Huawei fit Pakistan, not the other way round.",
    items: [
      {
        title: "Fitted to local conditions",
        text: "Infrastructure limits, rising demand and tight budgets shape every design.",
      },
      {
        title: "Trained, then supported",
        text: "Regular technical training, followed by post-deployment support.",
      },
      {
        title: "One accountable team",
        text: "The people who advise you are the people who deploy.",
      },
      {
        title: "A live campus to point to",
        text: "S-Series switches and AirEngine access points serving 5,000+ students.",
      },
    ],
  },
  beforeFaq: [
    {
      title: "A campus that runs on Huawei.",
      centered: true,
      items: [
        {
          title: "On the ground",
          text: "Comtech Associates deployed Huawei S-Series switches and AirEngine access points at a major university campus, serving more than 5,000 students.",
        },
      ],
    },
  ],
  status: {
    title: "Status, scope and scale.",
    sub: "Three facts that frame the relationship.",
    stats: [
      { big: "Authorized", small: "Huawei Enterprise Business Partner" },
      { big: "4", small: "Huawei solution areas we deliver" },
      { big: "5,000+", small: "students on a Huawei campus network" },
    ],
  },
  faq: {
    title: "What people ask before choosing Huawei.",
    items: [
      [
        "Is Huawei Wi-Fi 6 right for a university?",
        "It has been deployed that way. Comtech Associates installed AirEngine access points and S-Series switches on a campus serving over 5,000 students.",
      ],
      [
        "What does Huawei offer beyond networking?",
        "FusionServer, OceanStor storage and FusionCompute for hybrid cloud and disaster recovery, plus USG firewalls for threat protection.",
      ],
      [
        "We are a telecom or ISP. Is there a fit?",
        "Yes. GPON, optical transmission and enterprise routing support broadband backbones and future 5G readiness.",
      ],
      [
        "How does Comtech Associates keep a Huawei network healthy?",
        "Through regular technical training and post-deployment support, so the design keeps performing after go-live.",
      ],
    ],
  },
  // TODO: the design says the project story is still pending from the client; swap in the real story when supplied
  cta: {
    title: "Let’s design your Huawei network.",
    text: "Tell us about your campus, enterprise or backbone, and we’ll sketch what a Huawei build could look like.",
    label: "Request a Huawei Solutions Assessment",
  },
};

export default function Huawei() {
  return <PartnerDetail d={data} />;
}
