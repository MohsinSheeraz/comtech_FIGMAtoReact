import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import {
  PartnerDetail,
  type PartnerDetailData,
} from "@/components/PartnerDetail";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/partners/tp-link", {
    alternates: { canonical: "https://comtech.net.pk/partners/tp-link" },
  });
}

const data: PartnerDetailData = {
  hero: {
    title: (
      <>
        Connectivity You Can Count On,{" "}
        <br />
        Nationwide.
      </>
    ),
    text: "Whether it is a mesh system at home or a controller-managed network across a campus, Comtech Associates, an Authorized TP-Link Partner, will plan it, install it and keep it running.",
    cta: "Request a Wi-Fi Network Audit ",
  },
  intro: {
    title: "An Authorized Partner with the engineering to design, deploy and support.",
    paragraphs: [
      "Seamless connectivity is now essential for businesses, institutions, service providers and homes. As an Authorized TP-Link Partner, Comtech Associates promotes and supports TP-Link products across Pakistan.",
      "We cover the whole journey: consultation, installation and ongoing support, delivered by certified engineers.",
    ],
    tagline: "A strategic technology partner, not only a seller of boxes.",
  },
  audience: {
    title: "One brand, four very different customers.",
    sub: "What TP-Link looks like in each setting.",
    items: [
      { title: "Businesses", text: "Managed Wi-Fi and switching for offices and branches." },
      { title: "Institutions", text: "Reliable coverage across classrooms, clinics and campuses." },
      { title: "Service providers", text: "Outdoor and CPE devices for last-mile and remote links." },
      { title: "Homes", text: "Mesh Wi-Fi and smart devices for everyday connectivity." },
    ],
  },
  layers: {
    title: "From a mesh node at home to a CPE on a remote tower.",
    sub: "Six families that scale with you.",
    items: [
      { title: "Routers and Mesh Wi-Fi", text: "Archer routers and Deco mesh systems for homes, offices and small sites." },
      { title: "Controllers and Access Points", text: "Omada cloud-managed access points and controllers for growing networks." },
      { title: "Switches", text: "JetStream and Omada switches for wired access and aggregation." },
      { title: "Outdoor and CPE", text: "Outdoor and CPE devices for ISPs and remote sites." },
      { title: "Smart Home and IoT", text: "Tapo and Kasa devices for connected homes and spaces." },
      { title: "Adapters and Extenders", text: "Network adapters and range extenders that fill the coverage gaps." },
    ],
  },
  why: {
    title: "A strategic technology partner for design, deployment and support.",
    items: [
      { title: "Authorized by TP-Link", text: "Permission to promote and support TP-Link products in Pakistan." },
      { title: "Start to finish", text: "Consultation, installation and ongoing support under one roof." },
      { title: "Engineers who know the range", text: "Experienced engineers backing every recommendation." },
      { title: "Everywhere you operate", text: "Coverage that extends across Pakistan." },
    ],
  },
  status: {
    title: "Authorized, broad and nationwide.",
    sub: "Where the partnership stands.",
    stats: [
      { big: "Authorized", small: "TP-Link Partner" },
      { big: "6", small: "TP-Link product families we deliver" },
      {
        big: "Nationwide",
        small: "coverage across Pakistan",
      },
    ],
  },
  faq: {
    title: "Wi-Fi questions we hear most.",
    items: [
      ["What happens in a Wi-Fi network audit?", "We review your coverage and performance, then recommend what to change."],
      ["What is the difference between Deco and Omada?", "Deco is TP-Link’s mesh Wi-Fi series. Omada is its cloud-managed range of controllers and access points for larger networks."],
      ["Can you cover remote or outdoor sites?", "Yes. TP-Link’s outdoor and CPE devices are built for ISPs and remote sites."],
      ["Can smart devices be part of the plan?", "Yes. Tapo and Kasa smart home and IoT devices can sit alongside the network."],
    ],
  },
  cta: {
    title: "Start with a Wi-Fi audit.",
    text: "Talk to our TP-Link experts and find out where your network is losing speed.",
    label: "Request a Wi-Fi Network Audit",
  },
};

export default function TPLink() {
  return <PartnerDetail d={data} />;
}
