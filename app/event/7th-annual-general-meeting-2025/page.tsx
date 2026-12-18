import type { Metadata } from "next";
import { EventRecap } from "@/components/EventRecap";
import { agm } from "@/lib/agmData";
import { pageMetadata } from "@/lib/page-seo";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/events/7th-annual-general-meeting-2025", {
    alternates: { canonical: "https://comtech.net.pk/events/7th-annual-general-meeting-2025" },
  });
}

export default function Page() {
  return <EventRecap d={agm} />;
}
