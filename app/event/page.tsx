import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import Image from "next/image";
import { Btn } from "@/components/Button";
import { CtaPanel } from "@/components/CtaPanel";
import { PageGlows } from "@/components/Glow";
import { Hero } from "@/components/Hero";
import { events, eventsHero } from "@/lib/eventData";

export const dynamic = "force-dynamic";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/events", {
    alternates: { canonical: "https://comtech.net.pk/events/" },
  });
}

type EventItem = (typeof events)[number];

const frameBg =
  "linear-gradient(180deg, transparent 8.06%, rgba(69, 22, 187, 0.42) 43.03%, #040404 80.62%)";

function EventCards({
  items,
  past,
}: {
  items: EventItem[];
  past: boolean;
}) {
  return (
    <div className="grid grid-cols-1 gap-x-[33px] gap-y-14 min-[700px]:grid-cols-2">
      {items.map((event) => (
        <article
          key={event.slug}
          className="group flex flex-col rounded-[30px] border border-gray-700 p-6 transition-transform duration-300 ease-out hover:-translate-y-1"
        >
          <div className="gborder-new relative block overflow-hidden rounded-[30px] bg-black/40">
            <Image
              src={event.image}
              alt={event.imageAlt}
              width={597}
              height={346}
              className="h-auto w-full"
            />
          </div>
          <p className="mt-8 text-[14px] leading-[20px] tracking-normal">
            {event.date} · {event.location}
          </p>
          <h3 className="mt-4 text-[26px] font-medium leading-[34px] tracking-tighter">
            {event.title}
          </h3>
          <p className="mt-4 line-clamp-3 text-[18px]! leading-[31px]! tracking-tighter!">
            {event.excerpt}
          </p>
          <div className="mt-8">
            <Btn v="o" href={`/events/${event.slug}`}>
              {past ? "Read recap" : "Event details"}
            </Btn>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function Events() {
  const today = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Karachi",
  }).format(new Date());
  const upcomingEvents = events
    .filter((event) => event.endDate >= today)
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
  const pastEvents = events
    .filter((event) => event.endDate < today)
    .sort((a, b) => b.startDate.localeCompare(a.startDate));

  return (
    <main>
      <PageGlows variant="inner" />
      <Hero
        logos={false}
        title={eventsHero.title}
        text={eventsHero.text}
        primary="Talk to an IT Consultant"
        secondary="Explore our Services"
      />

      <div
        className="relative isolate mx-auto mt-16 w-[94%] max-w-[1764px] rounded-[40px] pb-10"
        style={{ background: frameBg }}
      >
        <section className="wrap sec">
          <section aria-labelledby="upcoming-events-heading">
            <h2
              id="upcoming-events-heading"
              className="mb-10 text-[34px] font-medium leading-[42px] tracking-tighter"
            >
              Upcoming Events
            </h2>
            {upcomingEvents.length ? (
              <EventCards items={upcomingEvents} past={false} />
            ) : (
              <p className="text-[18px] leading-[31px] tracking-tighter text-white/75">
                No upcoming events have been announced yet. Check back for
                updates.
              </p>
            )}
          </section>

          <section
            aria-labelledby="past-events-heading"
            className="mt-20"
          >
            <h2
              id="past-events-heading"
              className="mb-10 text-[34px] font-medium leading-[42px] tracking-tighter"
            >
              Past Events
            </h2>
            <EventCards items={pastEvents} past />
          </section>
        </section>
      </div>

      <CtaPanel
        title="Ready to Solve Your IT Challenge?"
        text="Whether it’s one service or all four, a conversation with Comtech’s team is the place to start. Tell us what you’re dealing with, a security gap, an unreliable network, a data center migration, or a staffing shortfall, and we’ll walk you through how Comtech would approach it, with no obligation to move forward. Most conversations start with a short assessment of your current environment before anything gets proposed."
        label="Request an IT Assessment"
      />
    </main>
  );
}
