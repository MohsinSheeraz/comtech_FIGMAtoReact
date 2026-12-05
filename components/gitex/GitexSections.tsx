import Image from "next/image";
import { FaLinkedinIn } from "react-icons/fa";
import { FiArrowUpRight, FiCheckCircle, FiChevronDown } from "react-icons/fi";
import {
  gitexAbout as about,
  gitexAwards as awards,
  gitexBooking as booking,
  gitexCompany as company,
  gitexExpect as expect,
  gitexHero as hero,
  gitexLeaders as leaders,
  gitexPartnerLogos,
  gitexValue as value,
} from "@/lib/gitexData";
import { GitexBookingForm } from "./GitexBookingForm";
import { GitexSteps } from "./GitexSteps";

function Pill({ children, variant = "", className = "" }: { children: React.ReactNode; variant?: string; className?: string }) {
  return <span className={`gx-pill ${variant} ${className}`}>{children}</span>;
}

function BookButton({ className = "" }: { className?: string }) {
  return (
    <a href="#book" className={`gx-btn gx-btn--grad ${className}`}>
      Book a Meeting
      <FiArrowUpRight aria-hidden="true" size={18} />
    </a>
  );
}

/* ---------------------------------- hero --------------------------------- */
export function GitexHero() {
  return (
    <section id="top" className="relative isolate overflow-hidden min-h-[760px] md:min-h-[860px]">
      <Image
        src="/images/gitex/hero-dubai-skyline.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-[50%_80%] md:object-[50%_100%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-[90px] bg-[linear-gradient(180deg,transparent,#080f28)]"
      />
      <div className="gx-wrap flex flex-col items-center pt-[140px] text-center md:pt-[171px]">
        <p className="gx-pill h-auto min-h-[41px] flex-wrap gap-y-1 rounded-[20px] px-[18px] py-[8px] text-[11px] tracking-[0.06em] sm:rounded-full sm:px-[30px] sm:py-0 sm:text-[14px]">
          {hero.pill.map((t, i) => (
            <span key={t} className="flex items-center">
              {i > 0 && <span aria-hidden="true" className="mx-[8px] opacity-80 sm:mx-[10px]">|</span>}
              {t}
            </span>
          ))}
        </p>
        <h1 className="gx-display mt-[9px] text-[38px] font-extrabold leading-[48px] tracking-[-0.015em] sm:text-[52px] sm:leading-[62px] lg:text-[64px] lg:leading-[74px]">
          {hero.titleTop}
          <br />
          <span className="text-[#d9d9d9]">{hero.titleAt}</span>{" "}
          <span className="gx-title-grad">{hero.titleGradient}</span>
        </h1>
        <p className="mt-[30px] max-w-[980px] text-[15px] leading-[26px] sm:text-[16px]">
          {hero.text[0]} <br className="hidden lg:block" />
          {hero.text[1]}
        </p>
        <div className="mt-[31px] flex flex-wrap justify-center gap-[12px]">
          <BookButton className="w-[226px]" />
          <a href="#about" className="gx-btn gx-btn--ghost w-[222px]">
            About the Event
            <FiChevronDown aria-hidden="true" size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ about the event ---------------------------- */
export function GitexAbout() {
  return (
    <section id="about" className="pt-[60px] md:pt-[80px]">
      <div className="gx-wrap">
        <div className="grid gap-10 lg:grid-cols-[455px_700px] lg:justify-between">
          <div>
            <Pill>{about.eyebrow}</Pill>
            <h2 className="gx-h2 mt-[10px]">
              {about.title[0]}
              <br />
              {about.title[1]}
            </h2>
            <p className="mt-[24px] text-[16px] leading-[27px] text-white/90">{about.text}</p>
          </div>
          <ul className="flex flex-col gap-[20px] lg:pt-[27px]">
            {about.facts.map((f) => (
              <li
                key={f.label}
                className="flex flex-col gap-1 rounded-[10px] bg-[linear-gradient(90deg,#4d82f8_0%,#6b5cf0_30%,#c540a2_62%,#ff5a1a_85%,#ff660d_100%)] px-[24px] py-[16px] sm:min-h-[66px] sm:flex-row sm:items-center sm:gap-[24px] sm:py-0 lg:px-[22px]"
              >
                <span className="gx-display whitespace-nowrap text-[18px] font-bold">{f.label}</span>
                <span className="text-[15px] font-medium tracking-[-0.01em] sm:text-[16px] lg:whitespace-nowrap">{f.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mt-[48px] h-[240px] overflow-hidden rounded-[30px] sm:h-[407px] lg:mt-[67px]">
          <Image
            src={about.image}
            alt={about.imageAlt}
            fill
            sizes="(max-width: 1280px) 100vw, 1240px"
            className="object-cover object-[50%_42%]"
          />
        </div>
      </div>
    </section>
  );
}

/* --------------------------- about comtech + stats ------------------------- */
function LogoRow({ reverse = false }: { reverse?: boolean }) {
  const logos = reverse ? [...gitexPartnerLogos].reverse() : gitexPartnerLogos;
  return (
    <div className={`gx-marquee ${reverse ? "gx-marquee--reverse" : ""}`}>
      <div className="gx-marquee-track">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center gap-[80px] pr-[80px]">
            {logos.map((l) => (
              <li key={l.alt} className="flex h-[30px] items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={l.src} alt={copy === 0 ? l.alt : ""} className="gx-logo" loading="lazy" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function GitexCompany() {
  return (
    <section className="pt-[120px] md:pt-[160px]">
      <div className="gx-wrap text-center">
        <Pill>{company.eyebrow}</Pill>
        <h2 className="gx-h2 mt-[10px]">
          {company.title[0]} <br className="hidden md:block" />
          {company.title[1]}
        </h2>
        <p className="mx-auto mt-[30px] max-w-[960px] text-[16px] leading-[27px] text-white/90">{company.text}</p>

        <ul className="mt-[60px] grid grid-cols-2 gap-y-10 md:grid-cols-4">
          {company.stats.map((s) => (
            <li key={s.label} className="gx-stat relative">
              <span
                className={`gx-display block text-[42px] font-extrabold leading-[50px] md:text-[50px] ${s.tone === "blue" ? "text-[#164dff]" : "text-[#ff4d0d]"}`}
              >
                {s.value}
              </span>
              <span className="mt-[16px] block text-[16px] font-medium">{s.label}</span>
            </li>
          ))}
        </ul>

        <p className="mt-[100px] text-[17px] font-medium leading-[26px] tracking-[-0.02em] md:text-[18px]">
          {company.approach} <span className="text-[#ff4d0d]">{company.approachAccent}</span>
        </p>
      </div>

      <div className="mt-[72px] flex flex-col gap-[60px]">
        <LogoRow />
        <LogoRow reverse />
      </div>
    </section>
  );
}

/* --------------------------- the executive meeting ------------------------- */
export function GitexExpect() {
  return (
    <section id="why-meet-us" className="pb-[77px] pt-[120px] md:pt-[176px]">
      <div className="gx-wrap grid gap-14 lg:grid-cols-[500px_minmax(0,560px)] lg:justify-between">
        <div className="lg:pt-[30px]">
          <Pill>{expect.eyebrow}</Pill>
          <h2 className="gx-h2 mt-[10px]">
            {expect.title[0]} <br className="hidden sm:block" />
            {expect.title[1]} <br className="hidden sm:block" />
            {expect.title[2]}
          </h2>
          <p className="mt-[30px] max-w-[420px] text-[16px] leading-[27px]">{expect.text}</p>
        </div>
        <GitexSteps />
      </div>
    </section>
  );
}

/* --------------------------- value of the meeting -------------------------- */
function LaptopCodeIcon() {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="3.5" width="16" height="12" rx="1.6" />
      <path d="M2.5 15.5h19l-1.2 3.2a1.5 1.5 0 0 1-1.4 1H5.1a1.5 1.5 0 0 1-1.4-1z" />
      <path d="M10 18h4" />
      <path d="m10 7.5-2 2 2 2M14 7.5l2 2-2 2" />
    </svg>
  );
}

export function GitexValue() {
  return (
    <section className="relative isolate overflow-hidden bg-white pb-[96px] pt-[80px] text-[#080f28]">
      <Image src="/images/gitex/value-bg.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover" />
      <div className="gx-wrap text-center">
        <Pill variant="gx-pill--dark" className="text-white">
          {value.eyebrow}
        </Pill>
        <h2 className="gx-h2 mt-[10px]">{value.title}</h2>
        <ul className="mx-auto mt-[47px] grid max-w-[1266px] gap-[22px] text-left sm:grid-cols-2 lg:-mx-[13px] lg:max-w-none lg:grid-cols-4">
          {value.cards.map((c, i) => (
            <li key={i} className="gx-card flex min-h-[227px] flex-col px-[16px] pb-[22px] pt-[24px]">
              <span className="grid size-[63px] place-items-center rounded-[14px] bg-[#1c4bb6] text-white shadow-[0_10px_18px_-8px_rgba(28,75,182,0.55)]">
                <LaptopCodeIcon />
              </span>
              <h3 className="mt-auto pt-[36px] text-[20px] font-medium leading-[30px] tracking-[-0.01em]">{c.title}</h3>
              <p className="mt-[8px] text-[16px] leading-[21px] tracking-[-0.025em] text-[#6b6b6b]">{c.text}</p>
            </li>
          ))}
        </ul>
        <BookButton className="mt-[39px] w-[226px]" />
      </div>
    </section>
  );
}

/* ---------------------- awards + leadership (one backdrop) ----------------- */
export function GitexAwardsAndLeaders() {
  return (
    <div className="relative isolate overflow-hidden bg-white">
      <div aria-hidden="true" className="absolute inset-x-0 -top-[14%] bottom-[200px] -z-10 md:-top-[619px] md:bottom-[259px]">
        <Image src="/images/gitex/awards-gradient.jpg" alt="" fill sizes="100vw" className="object-cover object-bottom" />
      </div>
      <GitexAwards />
      <GitexLeaders />
    </div>
  );
}

function GitexAwards() {
  return (
    <section id="awards" className="pt-[100px]">
      <div className="gx-wrap text-center">
        <Pill variant="gx-pill--glass">{awards.eyebrow}</Pill>
        <h2 className="gx-h2 mt-[10px]">{awards.title}</h2>
        <p className="mx-auto mt-[22px] max-w-[880px] text-[17px] leading-[27px] md:text-[18px]">{awards.text}</p>
      </div>

      <div className="mx-auto max-w-[1132px] px-5">
        {/* featured award */}
        <div className="relative mt-[100px] overflow-visible rounded-[30px] border border-white/60 bg-white/[0.06] backdrop-blur-[2px] md:mt-[64px] md:min-h-[250px]">
          <Image
            src="/images/gitex/award-card.png"
            alt=""
            fill
            sizes="1092px"
            className="-z-[1] rounded-[30px] object-fill opacity-80"
          />
          <div className="relative px-[24px] pb-[30px] pt-[200px] text-left md:py-[29px] md:pl-[55px] md:pr-[340px]">
            <p className="gx-display text-[22px] font-extrabold">{awards.featured.year}</p>
            <h3 className="gx-display mt-[2px] text-[28px] font-extrabold leading-[36px] md:text-[38px] md:leading-[46px]">
              {awards.featured.title[0]}
              <br />
              {awards.featured.title[1]}
            </h3>
            <p className="mt-[16px] text-[18px] leading-[26px] md:text-[19px]">
              {awards.featured.place[0]}
              <br />
              {awards.featured.place[1]}
            </p>
          </div>
          <Image
            src="/images/gitex/cisco-trophy.png"
            alt="Cisco Partner of the Year trophy"
            width={275}
            height={358}
            className="pointer-events-none absolute left-1/2 top-[-70px] w-[190px] -translate-x-1/2 drop-shadow-[0_20px_40px_rgba(30,10,80,0.5)] md:left-auto md:right-[78px] md:top-[-52px] md:w-[267px] md:translate-x-0"
          />
        </div>

        {/* award lists */}
        <div className="mt-[62px] grid gap-12 text-left md:grid-cols-[minmax(0,626px)_minmax(0,1fr)] md:gap-0">
          {awards.lists.map((list, i) => (
            <div key={list.title} className={i === 1 ? "relative md:pl-[77px]" : "md:pr-[24px]"}>
              {i === 1 && (
                <span aria-hidden="true" className="absolute left-0 top-0 hidden h-[272px] w-px bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.35),rgba(255,255,255,0.05))] md:block" />
              )}
              <h3 className="text-[18px] font-semibold leading-[28px] tracking-[-0.035em] md:text-[20px]">{list.title}</h3>
              <ul className="mt-[18px] flex flex-col gap-[17px]">
                {list.items.map((item) => (
                  <li key={item} className="flex items-start gap-[16px] text-[17px] leading-[24px] md:text-[18px]">
                    <FiCheckCircle aria-hidden="true" className="mt-[1px] flex-none" size={24} strokeWidth={1.5} />
                    <span className="max-w-[300px] md:max-w-none">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* sponsor ribbon */}
        <p className="gx-display relative mt-[60px] flex min-h-[67px] flex-wrap items-center justify-center gap-x-[12px] gap-y-1 overflow-hidden rounded-full border border-white/70 px-6 py-3 text-center text-[16px] font-bold tracking-[0.03em] md:text-[20px]">
          <Image src="/images/gitex/sponsor-ribbon.png" alt="" fill sizes="1090px" className="-z-[1] object-fill" />
          <span>{awards.ribbon[0]}</span>
          <span aria-hidden="true" className="hidden text-[14px] md:inline">|</span>
          <span>{awards.ribbon[1]}</span>
        </p>
      </div>
    </section>
  );
}

function GitexLeaders() {
  return (
    <section id="leadership" className="pb-[120px] pt-[140px]">
      <div className="gx-wrap text-center">
        <Pill variant="gx-pill--warm">{leaders.eyebrow}</Pill>
        <h2 className="gx-h2 mt-[10px]">{leaders.title}</h2>
        <p className="mt-[18px] text-[15px] font-semibold md:text-[16px]">{leaders.text}</p>
      </div>
      <ul className="mx-auto mt-[44px] grid max-w-[1278px] gap-12 px-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[60px]">
        {leaders.people.map((p) => (
          <li key={p.name} className="mx-auto w-full max-w-[378px]">
            <div className="relative aspect-[370/502] overflow-hidden rounded-[10px] bg-white">
              <Image
                src={p.image}
                alt={`${p.name.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())}, ${p.role}`}
                width={760}
                height={800}
                sizes="(max-width: 640px) 100vw, 480px"
                className="absolute h-auto max-w-none"
                style={{ ...p.photo, maxWidth: "none" }}
              />
              <div className="absolute inset-x-0 bottom-0 h-[52%] bg-[linear-gradient(180deg,rgba(8,15,40,0)_0%,rgba(8,15,40,0.55)_25%,#080f28_48%)]" />
              <div className="absolute inset-x-0 bottom-0 px-[32px] pb-[33px]">
                <p className="text-[17px] font-bold uppercase text-[#f2f532]">{p.name}</p>
                <p className="mt-[6px] text-[16px] font-medium text-white">{p.role}</p>
              </div>
            </div>
            <p className="mt-[29px] text-[16px] leading-[23px] tracking-[0.01em] text-[#7a7f8a]">{p.bio}</p>
            <a
              href={`https://www.${p.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-[14px] inline-flex items-center gap-[12px] text-[14px] text-[#333] transition-colors hover:text-[#0a66c2]"
            >
              <span className="grid size-[32px] place-items-center rounded-full bg-[#0a66c2] text-white">
                <FaLinkedinIn aria-hidden="true" size={16} />
              </span>
              {p.linkedin}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* --------------------------------- booking -------------------------------- */
export function GitexBooking() {
  const aside = (
    <div className="pt-[32px]">
      <h3 className="gx-display text-[24px] font-extrabold leading-[32px]">Meeting Details</h3>
      <div className="mt-[14px] flex flex-col gap-[10px] text-[15px] leading-[23px] md:text-[16px]">
        <p className="max-w-[380px]">A one-to-one discussion with Muhammad Farooq Zaheer, CEO of Comtech Associates.</p>
        <p>Add your priorities when booking so that we can prepare.</p>
        <p>A calendar invitation and confirmation email follow, with the meeting location.</p>
      </div>
      <div className="my-[25px] h-px bg-white/25" />
      <h3 className="gx-display text-[24px] font-extrabold leading-[32px]">Other Ways to Reach Us</h3>
      <div className="mt-[14px] flex flex-col gap-[8px] text-[15px] leading-[23px] md:text-[16px]">
        <p>
          Email:{" "}
          <a href={`mailto:${booking.email}`} className="hover:underline">
            {booking.email}
          </a>
        </p>
        <p>
          Phone:{" "}
          <a href={`tel:${booking.phone.replace(/\s/g, "")}`} className="hover:underline">
            {booking.phone}
          </a>
        </p>
        <p>We respond within one working day.</p>
      </div>
    </div>
  );

  return (
    <section id="book" className="pb-[96px] pt-[80px]">
      <div className="gx-wrap">
        <Pill>{booking.eyebrow}</Pill>
        <h2 className="gx-h2 mt-[10px]">{booking.title}</h2>
        <p className="mt-[18px] text-[15px] font-semibold md:text-[16px]">{booking.text}</p>
        <GitexBookingForm aside={aside} />
      </div>
    </section>
  );
}
