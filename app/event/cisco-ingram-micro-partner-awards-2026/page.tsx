import type { Metadata } from "next";
import { EventRecap } from "@/components/EventRecap";
import { ciscoIngram } from "@/lib/ciscoIngramAwardsData";
import { pageMetadata } from "@/lib/page-seo";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/events/cisco-ingram-micro-partner-awards-2026", {
    alternates: { canonical: "https://comtech.net.pk/events/cisco-ingram-micro-partner-awards-2026" },
  });
}

export default function Page() {
  return <EventRecap d={ciscoIngram} />;
}
