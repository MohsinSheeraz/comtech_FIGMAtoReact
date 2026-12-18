import type { Metadata } from "next";
import { EventRecap } from "@/components/EventRecap";
import { ciscoConnect } from "@/lib/ciscoConnectData";
import { pageMetadata } from "@/lib/page-seo";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/events/cisco-connect-2025-dubai", {
    alternates: { canonical: "https://comtech.net.pk/events/cisco-connect-2025-dubai" },
  });
}

export default function Page() {
  return <EventRecap d={ciscoConnect} />;
}
