import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import {
  PartnerDetail,
  type PartnerDetailData,
} from "@/components/PartnerDetail";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/partners/d-link", {
    alternates: { canonical: "https://comtech.net.pk/partners/d-link" },
  });
}

const data: PartnerDetailData = {
  hero: {
    title: (
      <>
        Networks That Stay Up,{" "}
        <br />
        From Switch to Camera.
      </>
    ),
    text: (
      <>
        Switches, access points, cameras and storage, supplied genuine and supported properly. Comtech Associates, an Authorized D-Link Partner, serves organizations across Pakistan.
      </>
    ),
    cta: "Request a D-Link Network Assessment",
  },
  intro: {
    title: <>Reliable, innovative and built around your success.</>,
    paragraphs: [
      "With more than a decade of experience in IT supply and integration, Comtech Associates works with D-Link to deliver networking you can rely on. Every D-Link product we deliver is genuine, performance tested and backed by the manufacturer’s warranty.",
      "Our certified professionals work with D-Link’s regional support teams on consultation, network design, deployment and maintenance.",
    ],
    tagline: "Secure office networks. Campus Wi-Fi. Smart surveillance.",
  },
  audience: {
    title: "Hospitals, campuses, ministries and plants.",
    sub: "Four sectors that rely on a stable network.",
    items: [
      {
        title: "Education",
        text: "Campus Wi-Fi and wired networks for students and staff.",
      },
      {
        title: "Healthcare",
        text: "Dependable connectivity and surveillance for hospitals and clinics.",
      },
      {
        title: "Government",
        text: "Secure office networking and monitoring for public bodies.",
      },
      {
        title: "Manufacturing and enterprise",
        text: "Stable networks and cameras for plants, offices and warehouses.",
      },
    ],
  },
  layers: {
    title: "Six products that cover a network end to end.",
    sub: "Core, edge, camera and cabling.",
    items: [
      {
        title: "Switches",
        text: "Managed, unmanaged and PoE-enabled models for offices, campuses and sites.",
      },
      {
        title: "Routers and Access Points",
        text: "Enterprise-grade devices for indoor and outdoor Wi-Fi.",
      },
      {
        title: "CCTV and IP Cameras",
        text: "Monitoring with motion detection, remote access and round-the-clock protection.",
      },
      {
        title: "Network Storage",
        text: "NAS options for storing and protecting business data.",
      },
      {
        title: "Network Accessories",
        text: "Patch panels, media converters and the parts that keep a network tidy.",
      },
      {
        title: "Structured Cabling",
        text: "The cabling foundation that every reliable network sits on.",
      },
    ],
  },
  why: {
    title: "Genuine kit, certified people, and help on both sides of the sale.",
    items: [
      {
        title: "Genuine and warrantied",
        text: "Every product is genuine, performance tested and backed by manufacturer warranty.",
      },
      {
        title: "Certified technical experts",
        text: "Consultation, setup and support from people who know the range.",
      },
      {
        title: "Help before and after",
        text: "Pre-sales planning and post-sales assistance, in one relationship.",
      },
      {
        title: "Quick to reach you",
        text: "A supply network built for rapid availability across Pakistan.",
      },
    ],
  },
  beforeFaq: [
    {
      title: "Karwan-e-Hayat: a hospital network built on D-Link.",
      centered: true,
      items: [
        {
          title: "Case file",
          text: "Comtech Associates built the network infrastructure for Karwan-e-Hayat using D-Link hardware.",
          cta: {
            label: "View Case Study",
            href: "/case-study/karwan-e-hayat",
          },
        },
      ],
    },
  ],
  status: {
    title: "What you can rely on.",
    sub: "Three assurances behind every order.",
    stats: [
      { big: "Authorized", small: "D-Link partner" },
      { big: "100%", small: "genuine, performance-tested products" },
      {
        big: "4",
        small: "D-Link product lines we deliver",
      },
    ],
  },
  faq: {
    title: "Buying D-Link? Read this first.",
    items: [
      ["How do we know the products are genuine?", "Comtech Associates states that every D-Link product it delivers is genuine, performance tested and backed by manufacturer warranties."],
      ["What can D-Link do beyond switches?", "Routers and access points for indoor and outdoor Wi-Fi, CCTV and IP cameras, NAS storage, and network accessories."],
      ["Can you handle the cabling too?", "Yes. Structured cabling is part of what Comtech Associates delivers alongside D-Link equipment."],
      ["Who plans the network?", "Comtech Associates’ certified professionals handle consultation, network design, deployment and maintenance, working with D-Link’s regional support teams."],
    ],
  },
  cta: {
    title: "Upgrade the network you depend on.",
    text: "Tell us what you run today and we’ll show you what a D-Link design could do for it.",
    label: "Request a D-Link Network Assessment",
  },
};

export default function Dlink() {
  return <PartnerDetail d={data} />;
}
