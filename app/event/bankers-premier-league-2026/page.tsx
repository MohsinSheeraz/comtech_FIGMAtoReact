import type { Metadata } from "next";
import { EventRecap } from "@/components/EventRecap";
import { bpl } from "@/lib/bplData";
import { pageMetadata } from "@/lib/page-seo";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/events/bankers-premier-league-2026", {
    alternates: { canonical: "https://comtech.net.pk/events/bankers-premier-league-2026" },
  });
}

export default function Page() {
  return <EventRecap d={bpl} />;
}
