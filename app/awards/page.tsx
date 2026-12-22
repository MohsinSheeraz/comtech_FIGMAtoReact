import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata } from "@/lib/page-seo";
import { Btn } from "@/components/Button";
import { CtaPanel } from "@/components/CtaPanel";
import { Hero } from "@/components/Hero";
import { PageGlows } from "@/components/Glow";
import { SecHead } from "@/components/SecHead";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/awards", {
    alternates: { canonical: "https://comtech.net.pk/awards" },
  });
}

const IMG = "/images/awards";

const ingram = [
  { name: "Cisco Beyond the Blueprint Award", img: "beyond-the-blueprint" },
  { name: "Cisco Cloud & AI Partner of the Year", img: "cloud-ai-partner" },
  { name: "Cisco Public Sector Partner of the Year", img: "public-sector-partner" },
  { name: "Cisco Deal Award: Safe City (Cloud & AI)", img: "deal-award-safe-city" },
  { name: "Cisco SMB & Mid-Market Partner of the Year", img: "smb-mid-market-partner" },
];

const earlier = [
  {
    year: "2025",
    items: [
      { name: "Cisco SMB Partner Award", by: "Cisco" },
      { name: "Cisco Individual Excellence Award", by: "Cisco" },
      { name: "Fortinet Select Champions Award", by: "Fortinet" },
    ],
  },
  {
    year: "2024",
    items: [{ name: "Cisco SMB Emerging Partner of the Year", by: "Cisco" }],
  },
];

const Cup = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    className="shrink-0"
  >
    <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3" />
  </svg>
);

export default function Awards() {
  return (
    <main>
      <PageGlows variant="inner" />
      <Hero
        pill="Comtech Associates"
        logos={false}
        title={<>Awards and Recognition</>}
        text="Comtech Associates has received recognition from Cisco and Fortinet since 2024, including five Cisco awards in 2026, as well as One Cisco Partner of the Year at Cisco Partner Summit 2026 in Vancouver."
        primary="Connect with Us"
        // secondary="Explore our Services"
      />

      {/* Vancouver */}
      <section
        id="vancouver"
        className="relative mt-16 py-16 lg:py-24"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(var(--p-deep-rgb), 0.42) 40%, rgba(var(--p-deep-rgb), 0.3) 70%, #040404 100%)",
        }}
      >
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div>
            <span className="inline-block rounded-full bg-gradient-to-r from-[var(--p-650)] to-[#5b21d6] px-5 py-2 text-[14px] font-semibold uppercase tracking-wide text-white">
              Cisco Partner Summit 2026
            </span>
            <h2 className="mt-5 text-[40px] font-medium leading-[1.1] tracking-[-0.05em] text-white lg:text-[64px]">
              One Cisco Partner of the Year, Cisco Partner Summit 2026
            </h2>
            <p className="mt-5 max-w-[34em] text-[18px] leading-[30px] text-[#e6e1f2]">
              At Cisco Partner Summit 2026, Comtech Associates was recognized as One Cisco
              Partner of the Year for its innovation, leadership, and best practices as a
              Cisco partner. Cisco presented the award at the EMEA MEA-TRC Theatre Awards in
              Vancouver, where CEO Muhammad Farooq Zaheer represented Comtech Associates.
            </p>
            <div className="mt-8 flex flex-wrap items-stretch gap-4">
              <Btn href="https://www.usatoday.com/press-release/story/60920/comtech-associates-named-one-cisco-partner-of-the-year/">
                Read the Press Release on USA Today
              </Btn>
              <Btn v="o" href="#ingram">
                See Our 2026 Awards
              </Btn>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[30px] border border-white/25 bg-[linear-gradient(120deg,rgba(14,7,32,.78),rgba(40,16,90,.72)_60%,rgba(105,60,230,.45)_140%)] p-7 backdrop-blur-md lg:p-10">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-[20%] -top-[60%] aspect-square w-[70%] bg-[radial-gradient(circle,rgba(122,82,240,.35),transparent_65%)]"
            />
            <div className="relative text-[18px] font-bold text-[#c4adff]">2026</div>
            <h3 className="relative mt-1.5 text-[28px] font-medium leading-[1.12] tracking-[-0.045em] text-white lg:text-[40px]">
              One Cisco Partner of the Year (MEA-TRC Theatre)
            </h3>
            <p className="relative mb-6 mt-3 text-[16px] leading-[26px] text-[#e9e4f5]">
              Cisco Partner Summit 2026 · Vancouver Convention Centre, Canada · October 26 to 28
            </p>
            <div className="relative border-t border-white/25 pt-5">
              <Image
                src={`${IMG}/cisco-ps26-award-winner.png`}
                alt="Cisco Partner Summit Award Winner, #CiscoPS26"
                width={801}
                height={315}
                className="block h-auto w-full max-w-[380px]"
              />
            </div>
            <blockquote className="relative mt-5 rounded-2xl bg-black/30 px-[18px] py-4 text-[16px] leading-[1.55] text-white">
              “This recognition belongs to our engineers and to the customers who trust us with
              their networks and security.”
              <small className="mt-1.5 block text-[14px] text-white/60">
                Muhammad Farooq Zaheer, CEO, Comtech Associates
              </small>
            </blockquote>
          </div>
        </div>

        <div className="wrap mt-40! lg:mt-14">
          <h3 className="text-center text-[24px] font-medium tracking-[-0.04em] text-white lg:text-[28px]">
            From the Award in Vancouver
          </h3>
          <figure className="mx-auto mt-5 max-w-[980px] overflow-hidden rounded-[24px] border border-white/20 bg-[#0b0816]">
            <Image
              src={`${IMG}/vancouver-award-ceremony-1.webp`}
              alt="The Comtech Associates team holding the One Cisco Partner of the Year award with Cisco leaders at the METAC Partner Summit Award Ceremony 2026"
              width={1600}
              height={1066}
              sizes="(min-width: 1024px) 980px, 100vw"
              className="block h-auto w-full"
            />
            <figcaption className="px-4 py-3 text-[15px] text-[#e6e1f2]">
              Comtech Associates receives One Cisco Partner of the Year at the METAC Partner
              Summit Award Ceremony 2026
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Ingram Micro Gulf x Cisco */}
      <section id="ingram" className="wrap sec scroll-mt-28">
        <SecHead
          eyebrow="2026 · Pakistan"
          title={<>Five Awards at the Ingram Micro Gulf x Cisco Awards Night</>}
          sub="Separate from the Vancouver award, Comtech Associates received five Cisco awards at the Ingram Micro Gulf x Cisco Awards Night in Pakistan."
        />
        <div className="mt-10 grid grid-cols-2 gap-[18px] lg:grid-cols-5">
          {ingram.map((a) => (
            <figure key={a.name} className="group m-0 flex flex-col items-center gap-3.5 text-center">
              <div className="relative grid h-[260px] w-full place-items-end justify-center overflow-hidden rounded-[26px] border border-white/15 bg-[radial-gradient(60%_35%_at_50%_92%,rgba(255,190,110,.3),transparent_70%),radial-gradient(80%_70%_at_50%_100%,rgba(85,34,214,.4),transparent_75%),linear-gradient(#0c0818,#060508)] pb-5">
                <div
                  aria-hidden
                  className="pointer-events-none absolute left-1/2 top-[-30%] h-[90%] w-[70%] -translate-x-1/2 bg-gradient-to-b from-[rgba(255,230,190,.16)] to-transparent opacity-0 transition-opacity duration-500 [clip-path:polygon(42%_0,58%_0,100%_100%,0_100%)] group-hover:opacity-100"
                />
                <Image
                  src={`${IMG}/${a.img}.webp`}
                  alt={`${a.name} trophy presented to Comtech Associates`}
                  width={350}
                  height={400}
                  className="relative h-auto max-h-[220px] w-auto max-w-[92%] object-contain drop-shadow-[0_18px_22px_rgba(0,0,0,.65)] transition-transform duration-500 group-hover:-translate-y-2"
                />
              </div>
              <h3 className="text-[18px] font-medium leading-[1.3] tracking-[-0.03em] text-white">
                {a.name}
              </h3>
              <small className="text-[14px] text-white/60">Cisco · 2026</small>
            </figure>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 rounded-[22px] border border-white/15 bg-white/[0.03] px-6 py-5">
          <div className="flex flex-1 basis-[520px] items-center gap-[18px]">
            <Image
              src={`${IMG}/farooq-zaheer-ceo.webp`}
              alt="Muhammad Farooq Zaheer, CEO, Comtech Associates"
              width={60}
              height={60}
              className="size-[60px] shrink-0 rounded-full border-2 border-[#b79cff]/55 bg-gradient-to-b from-[var(--p-500)] to-[#2a0f7a] object-cover object-[50%_20%] shadow-[0_0_22px_rgba(var(--p-500-rgb),.45)]"
            />
            <div>
              <p className="text-2xl leading-[1.5] text-white">
                “These five awards reflect the dedication and expertise of our entire team. We
                are grateful to Cisco for a partnership that keeps growing.”
              </p>
              <span className="mt-1.5 block text-xl text-white/70">
                <b className="font-medium text-white">Muhammad Farooq Zaheer</b> · CEO, Comtech Associates
              </span>
            </div>
          </div>
          <a
            href="https://www.techjuice.pk/five-awards-one-milestone-comtech-associates-honored-at-the-ingram-micro-gulf-x-cisco-awards-night-in-pakistan/"
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap font-medium text-[#c4adff] hover:underline"
          >
            Read the announcement on TechJuice →
          </a>
        </div>
      </section>

      {/* 2025 and 2024 */}
      <section className="wrap sec pt-0">
        <SecHead eyebrow="2025 and 2024" title={<>Recognition from Cisco and Fortinet</>} />
        <div className="mx-auto mt-9 grid max-w-[1100px] gap-5 md:grid-cols-[1.5fr_1fr]">
          {earlier.map((g) => (
            <div
              key={g.year}
              className="rounded-[30px] border border-white/15 bg-[linear-gradient(135deg,#120a26,#0a0812)] p-6 lg:p-9"
            >
              <div className="mb-[18px] text-[40px] font-medium leading-none tracking-[-0.05em] text-[#c4adff] lg:text-[56px]">
                {g.year}
              </div>
              <ul className="grid gap-3">
                {g.items.map((i) => (
                  <li
                    key={i.name}
                    className="grid grid-cols-[44px_minmax(0,1fr)] items-center gap-3.5 rounded-[18px] border border-white/10 bg-white/[0.04] p-3.5"
                  >
                    <i className="grid size-11 place-items-center rounded-[14px] bg-gradient-to-br from-[var(--p-650)] to-[#5b21d6] text-white">
                      <Cup />
                    </i>
                    <div>
                      <b className="block text-[18px] font-medium leading-[1.3] tracking-[-0.03em] text-white">
                        {i.name}
                      </b>
                      <span className="text-[14px] text-white/60">{i.by}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <CtaPanel
        title="Let’s Build the Right Technology Solution"
        text="Talk to the team behind these awards about cybersecurity, networking, AI data center and managed IT for your organization."
        label="Request a Consultation"
      />
    </main>
  );
}
