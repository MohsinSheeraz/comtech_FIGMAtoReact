"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { useState } from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FiArchive, FiCalendar, FiClock } from "react-icons/fi";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { events } from "@/lib/eventData";

type EventItem = (typeof events)[number];
type EventTab = "past" | "upcoming";

const frameBg =
  "linear-gradient(180deg, transparent 8.06%, rgba(69, 22, 187, 0.32) 43.03%, #040404 80.62%)";

const earlierEvents = [
  {
    title: "ITCN Asia 2025",
    location: "Karachi",
    description: "Comtech Associates exhibited alongside Cisco.",
  },
  {
    title: "Cisco Connect 2025",
    location: "Dubai",
    description: "Comtech Associates joined Cisco’s regional partner event.",
  },
  {
    title: "Cisco Reseller Event 2025",
    location: "Pakistan",
    description: "A partner event hosted by Comtech Associates.",
  },
  {
    title: "ITCN Asia",
    location: "Lahore",
    description: "Comtech Associates attended with Cisco.",
  },
];

const eventBenefits = [
  {
    title: "Live solution demonstrations",
    description:
      "Networking, security and data center solutions shown running.",
  },
  {
    title: "Direct access to experts",
    description:
      "Sales and engineering specialists available in person.",
  },
  {
    title: "Vendor conversations",
    description: "Meetings alongside our technology partners.",
  },
  {
    title: "A clear next step",
    description: "A defined starting point for your environment.",
  },
];

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/comtechassociates/",
    Icon: FaLinkedinIn,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/comtech_associate",
    Icon: FaInstagram,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/Comtech.Associates",
    Icon: FaFacebookF,
  },
];

function EventCard({
  event,
  upcoming,
}: {
  event: EventItem;
  upcoming: boolean;
}) {
  const pageHref = "pageHref" in event ? event.pageHref : undefined;
  const content = (
    <>
      <div className="overflow-hidden rounded-[22px] bg-black/50">
        <Image
          src={event.image}
          alt={event.imageAlt}
          width={597}
          height={346}
          loading={upcoming ? "eager" : "lazy"}
          unoptimized={upcoming}
          className="aspect-[597/346] h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>
      <div className="px-2 pb-2 pt-6">
        <p className="text-[14px] leading-5 text-white/65">
          {event.date} <span className="px-1 text-[#a88aff]">·</span>{" "}
          {event.location}
        </p>
        <h3 className="mt-3 text-[24px] font-medium leading-[32px] tracking-tight text-white">
          {event.title}
        </h3>
        <p className="mt-3 text-[16px] leading-7 text-white/70">
          {event.excerpt}
        </p>
      </div>
    </>
  );

  const cardClass =
    "group block h-full rounded-[30px] border border-white/10 bg-black/35 p-3 transition duration-300 hover:-translate-y-1 hover:border-[#8b5cf6]/60 hover:bg-black/55";

  return upcoming && !pageHref ? (
    <article className={cardClass}>{content}</article>
  ) : (
    <Link
      href={pageHref ?? `/events/${event.slug}`}
      aria-label={
        upcoming
          ? `View the ${event.title} event page`
          : `Read the ${event.title} event recap`
      }
      className={cardClass}
    >
      <article>{content}</article>
    </Link>
  );
}

function EmptyEventsState({
  icon,
  title,
  description,
  action,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="rounded-[28px] border border-white/10 bg-[linear-gradient(135deg,rgba(30,18,57,0.72),rgba(8,8,12,0.92))] px-6 py-12 text-center shadow-[0_20px_60px_rgba(0,0,0,0.2)] sm:px-10">
      <span className="mx-auto grid size-14 place-items-center rounded-full border border-[#8b5cf6]/35 bg-[#8b5cf6]/10 text-[#c2a8ff] shadow-[0_0_32px_rgba(139,92,246,0.16)]">
        {icon}
      </span>
      <h3 className="mt-5 text-[24px] font-medium tracking-tight">{title}</h3>
      <p className="mx-auto mt-3 max-w-[560px] text-[16px] leading-7 text-white/65">
        {description}
      </p>
      {action}
    </div>
  );
}

export function EventsHub({ today }: { today: string }) {
  const activeEvent = events
    .filter((event) => event.startDate <= today && event.endDate >= today)
    .sort((a, b) => a.startDate.localeCompare(b.startDate))[0];
  const recentPastEvent = events
    .filter((event) => event.endDate < today)
    .sort((a, b) => b.endDate.localeCompare(a.endDate))[0];
  const featuredEvent = activeEvent ?? recentPastEvent;
  const pastEvents = events
    .filter((event) => event.endDate < today)
    .sort((a, b) => b.startDate.localeCompare(a.startDate));
  const upcomingEvents = events
    .filter((event) => event.startDate > today)
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
  const [activeTab, setActiveTab] = useState<EventTab>("past");
  const activeEvents = activeTab === "past" ? pastEvents : upcomingEvents;
  const featuredIsActive =
    featuredEvent !== undefined &&
    featuredEvent.startDate <= today &&
    featuredEvent.endDate >= today;

  return (
    <>
      <section id="featured-events" className="wrap sec scroll-mt-24">
        <SectionEyebrow>FEATURED HIGHLIGHT</SectionEyebrow>
        <h2 className="mt-4 text-[36px] font-medium leading-tight tracking-tight sm:text-[44px]">
          {featuredEvent
            ? `Featured Highlight: ${featuredEvent.title}`
            : "Featured Event"}
        </h2>

        {featuredEvent ? (
          <Link
            href={
              "pageHref" in featuredEvent && featuredEvent.pageHref
                ? featuredEvent.pageHref
                : `/events/${featuredEvent.slug}`
            }
            aria-label={`${featuredIsActive ? "Explore" : "Read highlights from"} ${featuredEvent.title}`}
            className="group mt-8 grid overflow-hidden rounded-[32px] border border-white/10 bg-[#08080c]/90 shadow-[0_24px_80px_rgba(0,0,0,0.3)] transition hover:border-[#8b5cf6]/60 lg:grid-cols-[1.05fr_0.95fr]"
          >
            <div className="relative min-h-[260px] overflow-hidden bg-black sm:min-h-[360px]">
              <Image
                src={featuredEvent.image}
                alt={featuredEvent.imageAlt}
                fill
                sizes="(max-width: 1024px) 94vw, 55vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              {featuredIsActive && (
                <span className="absolute bottom-5 left-5 rounded-full border border-white/20 bg-black/45 px-4 py-2 text-[13px] font-medium tracking-wide text-white backdrop-blur">
                  HAPPENING NOW
                </span>
              )}
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
              <p className="text-[14px] leading-6 text-[#c2a8ff]">
                {featuredEvent.date} <span className="px-1">·</span>{" "}
                {featuredEvent.location}
              </p>
              <h3 className="mt-4 text-[30px] font-medium leading-tight tracking-tight sm:text-[38px]">
                {featuredEvent.title}
              </h3>
              <p className="mt-5 text-[16px] leading-7 text-white/70 sm:text-[17px]">
                {featuredEvent.excerpt}
              </p>
              <span className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-[#7435df] px-5 py-3 text-[15px] font-medium text-white transition group-hover:bg-[#8b5cf6]">
                {"pageHref" in featuredEvent
                  ? "Explore Event Details"
                  : "Read Event Highlights"}{" "}
                <span aria-hidden="true">→</span>
              </span>
            </div>
          </Link>
        ) : (
          <div className="mt-8">
            <EmptyEventsState
              icon={<FiCalendar aria-hidden="true" size={24} />}
              title="No featured event right now"
              description="We’ll feature an event while it’s happening or highlight our latest event here."
            />
          </div>
        )}
      </section>

      <div
        className="relative isolate mx-auto mt-20 w-[94%] max-w-[1764px] overflow-hidden rounded-[40px] border border-white/10 pb-10 sm:pb-16 max-sm:mt-8 max-sm:mb-16 max-sm:pb-8"
        style={{ background: frameBg }}
      >
        <section
          id="event-tabs"
          aria-labelledby="events-heading"
          className="wrap sec scroll-mt-24"
        >
          <SectionEyebrow>EVENT ARCHIVE</SectionEyebrow>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="events-heading"
                className="text-[34px] font-medium leading-tight tracking-tight sm:text-[42px]"
              >
                Past &amp; Upcoming Events
              </h2>
              <p className="mt-3 max-w-[640px] text-[16px] leading-7 text-white/65">
                Explore the events we have attended and find out what is coming
                up next.
              </p>
            </div>
            <span className="text-[13px] tracking-[0.16em] text-white/45">
              COMTECH ASSOCIATES EVENT HUB
            </span>
          </div>

          <div className="mt-9 border-b border-white/15">
            <div
              role="tablist"
              aria-label="Past and upcoming events"
              className="flex flex-wrap gap-3"
            >
              {(
                [
                  {
                    id: "past",
                    label: "Past Events",
                    count: pastEvents.length,
                  },
                  {
                    id: "upcoming",
                    label: "Upcoming Events",
                    count: upcomingEvents.length,
                  },
                ] as const
              ).map((tab) => {
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    id={`events-tab-${tab.id}`}
                    role="tab"
                    aria-selected={selected}
                    aria-controls="events-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveTab(tab.id)}
                    className={`group relative inline-flex min-h-[52px] cursor-pointer items-center gap-3 px-4 text-[16px] font-medium transition-colors sm:px-6 ${
                      selected
                        ? "text-white"
                        : "text-white/55 hover:text-white/90"
                    }`}
                  >
                    {tab.label}
                    <span
                      className={`rounded-full px-2 py-0.5 text-[12px] ${
                        selected
                          ? "bg-[#8b5cf6]/20 text-[#c8b2ff]"
                          : "bg-white/5 text-white/55"
                      }`}
                    >
                      {String(tab.count).padStart(2, "0")}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-[-1px] h-[2px] rounded-full transition-opacity ${
                        selected
                          ? "bg-gradient-to-r from-[#5e24d6] via-[#bb8aff] to-[#5e24d6] opacity-100"
                          : "opacity-0"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id="events-panel"
            role="tabpanel"
            aria-labelledby={`events-tab-${activeTab}`}
            tabIndex={0}
            className="mt-9 outline-none"
          >
            {activeEvents.length ? (
              <div className="grid grid-cols-1 gap-6 min-[700px]:grid-cols-2">
                {activeEvents.map((event) => (
                  <EventCard
                    key={event.slug}
                    event={event}
                    upcoming={activeTab === "upcoming"}
                  />
                ))}
              </div>
            ) : (
              <EmptyEventsState
                icon={
                  activeTab === "upcoming" ? (
                    <FiClock aria-hidden="true" size={24} />
                  ) : (
                    <FiArchive aria-hidden="true" size={24} />
                  )
                }
                title={
                  activeTab === "upcoming"
                    ? "No upcoming events announced"
                    : "No past event recaps to show yet"
                }
                description={
                  activeTab === "upcoming"
                    ? "We’ll share new event details here as soon as they’re confirmed. Follow us to stay in the loop."
                    : "Event recaps will appear here after we’ve taken part in our next event."
                }
                action={
                  activeTab === "upcoming" ? (
                    <a
                      href="https://www.linkedin.com/company/comtechassociates/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-[14px] font-medium text-white transition hover:border-[#8b5cf6]/70 hover:bg-white/5"
                    >
                      <FaLinkedinIn aria-hidden="true" />
                      Follow Comtech Associates on LinkedIn for event announcements
                    </a>
                  ) : undefined
                }
              />
            )}
          </div>
        </section>

        <section
          id="earlier-events"
          aria-labelledby="earlier-events-heading"
          className="wrap mt-20! max-sm:mt-8! scroll-mt-28"
        >
          <SectionEyebrow>EARLIER EVENTS</SectionEyebrow>
          <h2
            id="earlier-events-heading"
            className="mt-4 text-[30px] font-medium tracking-tight sm:text-[36px]"
          >
            Earlier Events
          </h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {earlierEvents.map((event) => (
              <article
                key={event.title}
                className="rounded-[24px] border border-white/10 bg-black/30 p-6 transition hover:border-white/20"
              >
                <p className="text-[13px] font-medium tracking-wide text-[#bba3ff]">
                  {event.location}
                </p>
                <h3 className="mt-3 text-[20px] font-medium tracking-tight">
                  {event.title}
                </h3>
                <p className="mt-2 text-[15px] leading-6 text-white/65">
                  {event.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="event-value-heading" className="wrap mt-40! max-sm:mt-16!">
          <SectionEyebrow>WHAT WE BRING</SectionEyebrow>
          <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h2
              id="event-value-heading"
              className="text-[30px] font-medium tracking-tight sm:text-[36px]"
            >
              What our events deliver
            </h2>
            <p className="max-w-[550px] text-[15px] leading-6 text-white/60 md:text-right">
              Events are working conversations with our engineers and vendor
              teams.
            </p>
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {eventBenefits.map((benefit, index) => (
              <article
                key={benefit.title}
                className="rounded-[24px] border border-white/10 bg-gradient-to-b from-white/[0.045] to-transparent p-6"
              >
                <span className="text-[13px] font-medium tracking-[0.14em] text-[#bba3ff]">
                  0{index + 1}
                </span>
                <h3 className="mt-5 text-[18px] font-medium leading-6">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-[14px] leading-6 text-white/60">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="stay-connected-heading"
          className="wrap mt-40! max-sm:mt-16! max-sm:mb-0! grid gap-8 rounded-[30px] border border-white/10 bg-black/35 p-6! sm:p-9 lg:grid-cols-[1fr_auto] lg:items-center"
        >
          <div>
            <SectionEyebrow>STAY CONNECTED</SectionEyebrow>
            <h2
              id="stay-connected-heading"
              className="mt-4 text-[28px] font-medium tracking-tight sm:text-[34px]"
            >
              Stay Connected
            </h2>
            <p className="mt-3 max-w-[680px] text-[16px] leading-7 text-white/65">
              {upcomingEvents.length
                ? "See the upcoming events above and follow us for announcements and updates."
                : "No upcoming events are announced at this time. We share new events here and on LinkedIn."}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow Comtech Associates on ${label}`}
                className="grid size-12 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition hover:border-[#8b5cf6]/70 hover:bg-[#8b5cf6]/15 hover:text-white"
              >
                <Icon aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
