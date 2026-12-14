import type { Metadata } from "next";
import Image from "next/image";
import "@/components/ceo-summit/ceo-summit.css";
import { pageMetadata } from "@/lib/page-seo";
import { EventBookingForm } from "@/components/EventBookingForm";
import { CeoSummitFooter } from "@/components/ceo-summit/CeoSummitFooter";
import { CeoSummitHeader } from "@/components/ceo-summit/CeoSummitHeader";
import { CeoSummitSchedule } from "@/components/ceo-summit/CeoSummitSchedule";
import {
  ceoSummitAbout as about,
  ceoSummitAwards as awards,
  ceoSummitBooking as booking,
  ceoSummitCompany as company,
  ceoSummitCta as cta,
  ceoSummitHero as hero,
  ceoSummitImpact as impact,
  ceoSummitLeader as leader,
  ceoSummitSchedule as schedule,
  ceoSummitTopics as topics,
} from "@/lib/ceoSummitData";

/* "Comtech Associates CEO Farooq Zaheer at Cisco Partner Summit 2026" landing page.
   Built from the client's Figma export; it has its own header/footer (see ceo-summit.css).
   Copy lives in lib/ceoSummitData.ts. */

const PATH = "/events/cisco-partner-summit-2026-canada";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(PATH, {
    alternates: { canonical: `https://comtech.net.pk${PATH}` },
  });
}

export default function CeoAtCiscoPartnerSummit() {
  return (
    <div className="cps" id="top">
      <CeoSummitHeader />
      <main>
        {/* Hero */}
        <section className="relative flex min-h-[760px] items-center bg-[#06142b]">
          <div className="cps-wrap flex flex-col items-center pb-24 pt-40 text-center">
            <span className="rounded-full bg-[#00b9f5] px-8 py-[10px] text-[15px] font-semibold uppercase tracking-tight text-[#04101c]">
              {hero.pill}
            </span>
            <h1 className="mt-6 max-w-[1000px] text-[40px] font-semibold leading-[1.12] tracking-tight sm:text-[56px]">
              {hero.titleTop}
              <br />
              CEO Farooq Zaheer at Cisco Partner
              <br />
              <span className="text-[#00b9f5]">Summit 2026</span>
            </h1>
            <p className="mt-7 max-w-[820px] text-[18px] font-semibold leading-[28px]">{hero.lead}</p>
            {hero.text.map((t) => (
              <p key={t} className="mt-4 max-w-[720px] text-[15px] leading-[25px] text-white/85">
                {t}
              </p>
            ))}
            <a href="#book" className="cps-btn mt-9">
              Book a Meeting
            </a>
          </div>
          <div
            aria-hidden
            className="absolute inset-x-[10%] bottom-0 h-px bg-gradient-to-r from-transparent via-[#00b9f5]/50 to-transparent"
          />
        </section>

        {/* About the event */}
        <section id="about" className="cps-wrap cps-sec">
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <span className="cps-eyebrow">{about.eyebrow}</span>
              <h2 className="cps-h2 mt-4">
                {about.title.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>
            </div>
            <p className="cps-lead pt-2 text-[17px] lg:pt-9">{about.text}</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {about.facts.map((f) => (
              <div key={f.date} className="cps-card flex flex-col justify-center p-8">
                <b className="text-[26px] font-semibold leading-[34px] tracking-tight">{f.date}</b>
                <p className="mt-3 text-[16px] leading-[26px] text-white/75">{f.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-col justify-between gap-2 text-[15px] text-white/70 sm:flex-row">
            <span>{about.venue}</span>
            <span>{about.dates}</span>
          </div>
        </section>

        {/* Leadership */}
        <section id="leadership" className="cps-wrap cps-sec">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
            <div className="relative aspect-[699/659] w-full overflow-hidden rounded-[20px] border border-[#00b9f5]/35 shadow-[0_0_28px_rgba(0,185,245,0.15)] bg-[#07172f]">
              <Image
                src={leader.image}
                alt={leader.name}
                fill
                sizes="(max-width: 1024px) 94vw, 45vw"
                className="object-cover object-top"
              />
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#06142b]/90 to-transparent"
              />
              <div className="absolute bottom-6 left-6">
                <p className="text-[22px] font-semibold leading-tight">{leader.name}</p>
                <p className="mt-1 text-[15px] text-[#00b9f5]">{leader.role}</p>
              </div>
            </div>
            <div>
              <span className="cps-eyebrow">{leader.eyebrow}</span>
              <h2 className="cps-h2 mt-4 max-w-[560px]">{leader.title}</h2>
              <p className="cps-lead mt-7">{leader.text}</p>
            </div>
          </div>
        </section>

        {/* Schedule */}
        <section id="schedule" className="cps-wrap cps-sec">
          <div className="mx-auto mb-10 max-w-[760px] text-center">
            <span className="cps-eyebrow">{schedule.eyebrow}</span>
            <h2 className="cps-h2 mt-4">{schedule.title}</h2>
            <p className="cps-lead mt-4">{schedule.sub}</p>
          </div>
          <CeoSummitSchedule />
        </section>

        {/* Conversations */}
        <section id="conversations" className="cps-wrap cps-sec">
          <div className="mx-auto mb-12 max-w-[820px] text-center">
            <span className="cps-eyebrow">{topics.eyebrow}</span>
            <h2 className="cps-h2 mt-4">{topics.title}</h2>
            <p className="cps-lead mt-4">{topics.sub}</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {topics.items.map((t, i) => (
              <article key={t.title} className="cps-card p-7">
                <span className="text-[13px] font-medium tracking-[0.14em] text-[#00b9f5]">
                  0{i + 1}
                </span>
                <h3 className="mt-4 text-[20px] font-semibold leading-[28px]">{t.title}</h3>
                <p className="mt-3 text-[15px] leading-[25px] text-white/70">{t.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Company */}
        <section id="company" className="cps-wrap cps-sec">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <span className="cps-eyebrow">{company.eyebrow}</span>
              <h2 className="cps-h2 mt-4">{company.title}</h2>
              <p className="cps-lead mt-7">{company.text}</p>
            </div>
            <div className="cps-card p-6">
              <Image
                src={company.image}
                alt="Comtech Associates and Cisco partner logos"
                width={204}
                height={71}
                className="mx-auto h-auto w-full max-w-[360px] rounded-[16px]"
              />
              <p className="mt-4 text-center text-[15px] text-white/70">{company.imageCaption}</p>
            </div>
          </div>

          <h3 className="mt-16 text-center text-[28px] font-semibold tracking-tight">{company.deliversTitle}</h3>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {company.delivers.map((c) => (
              <span key={c} className="cps-chip">
                {c}
              </span>
            ))}
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {company.cards.map((c) => (
              <article key={c.title} className="cps-card p-8">
                <h3 className="text-[22px] font-semibold">{c.title}</h3>
                <p className="mt-3 text-[16px] leading-[27px] text-white/75">{c.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <a href="#book" className="cps-btn">
              Book an Interview
            </a>
          </div>
        </section>

        {/* Impact */}
        <section id="impact" className="cps-wrap cps-sec">
          <div className="mx-auto max-w-[900px] text-center">
            <span className="cps-eyebrow">{impact.eyebrow}</span>
            <h2 className="cps-h2 mt-4">{impact.title}</h2>
            <p className="cps-lead mt-6">{impact.text}</p>
          </div>
        </section>

        {/* Awards */}
        <section id="awards" className="cps-wrap cps-sec">
          <div className="mx-auto mb-10 max-w-[760px] text-center">
            <span className="cps-eyebrow">{awards.eyebrow}</span>
            <h2 className="cps-h2 mt-4">{awards.title}</h2>
          </div>
          <div className="mx-auto grid max-w-[1000px] gap-5 sm:grid-cols-2">
            {awards.items.map((a, i) => (
              <div
                key={a.title}
                className={`cps-card flex items-center justify-between gap-6 p-6 ${
                  i === 0 ? "sm:col-span-2" : ""
                }`}
              >
                <p className="text-[19px] font-medium leading-[27px]">{a.title}</p>
                <b className="text-[20px] font-semibold text-[#00b9f5]">{a.year}</b>
              </div>
            ))}
          </div>
        </section>

        {/* Booking */}
        <section id="book" className="cps-wrap cps-sec">
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div>
              <span className="cps-eyebrow">{booking.eyebrow}</span>
              <h2 className="cps-h2 mt-4">
                {booking.title.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </h2>
              <p className="cps-lead mt-6">{booking.text}</p>
              <div className="mt-8 space-y-2 text-[15px] text-white/75">
                <p className="font-medium text-white">{booking.dates}</p>
                <p>{booking.venue}</p>
              </div>
            </div>
            <EventBookingForm />
          </div>
        </section>

        {/* CTA band */}
        <section className="cps-wrap cps-sec">
          <div className="cps-card px-6 py-16 text-center sm:px-12">
            <span className="cps-eyebrow">{cta.eyebrow}</span>
            <h2 className="cps-h2 mt-4">{cta.title}</h2>
            <p className="cps-lead mt-4">{cta.text}</p>
            <a href="#book" className="cps-btn mt-8">
              {cta.label}
            </a>
          </div>
        </section>

        <div className="h-20" />
      </main>
      <CeoSummitFooter />
    </div>
  );
}
