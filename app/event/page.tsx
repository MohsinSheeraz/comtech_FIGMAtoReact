import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import { CtaPanel } from "@/components/CtaPanel";
import { EventsHub } from "@/components/EventsHub";
import { PageGlows } from "@/components/Glow";
import { Hero } from "@/components/Hero";

export const dynamic = "force-dynamic";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/events", {
    alternates: { canonical: "https://comtech.net.pk/events" },
  });
}

export default function Events() {
  const today = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Karachi",
  }).format(new Date());

  return (
    <main>
      <PageGlows variant="inner" />
      <Hero
        logos={false}
        // eyebrow="EVENTS & HIGHLIGHTS"
        title="Event Highlights"
        text="Comtech Associates takes part in leading technology conferences, vendor summits and partner events, bringing enterprise infrastructure conversations to the people who run it."
        primary="View Event Highlights"
        primaryHref="#featured-events"
      />

      <EventsHub today={today} />

      <CtaPanel
        title="Let’s Talk Before the Next Event"
        text="Stay in touch with our solutions team about your infrastructure priorities between events."
        label="Stay in Touch with Our Team"
      />
    </main>
  );
}
