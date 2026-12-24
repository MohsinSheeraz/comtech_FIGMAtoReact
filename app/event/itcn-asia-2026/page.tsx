import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import "@/components/itcn/itcn.css";
import { ItcnFooter } from "@/components/itcn/ItcnFooter";
import { ItcnHeader } from "@/components/itcn/ItcnHeader";
import { ItcnHero } from "@/components/itcn/ItcnHero";
import { itcn as d } from "@/lib/itcnData";
import { pageMetadata } from "@/lib/page-seo";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/events/itcn-asia-2026", {
    alternates: { canonical: "https://comtech.net.pk/events/itcn-asia-2026" },
  });
}

const Head = ({ label, title, sub, center = true }: { label: string; title: string; sub?: string; center?: boolean }) => (
  <div className={`mb-12 ${center ? "text-center" : ""}`}>
    <p className="itx-pill">{label}</p>
    <h2 className="itx-h2">{title}</h2>
    {sub && <p className="mt-4 text-[16px] leading-7 text-white/85">{sub}</p>}
  </div>
);

export default function ItcnAsia() {
  return (
    <div className={`itx ${inter.className}`}>
      <ItcnHeader />
      <ItcnHero
        eyebrow={d.hero.eyebrow}
        title={d.hero.title}
        text={d.hero.lead}
        button={{ label: d.hero.button, href: "#gallery" }}
      />

      <main>
        {/* The event */}
        <section id="the-event" className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 py-8 lg:py-20 md:grid-cols-2">
          <div>
            <p className="itx-pill">{d.showFloor.label}</p>
            <h2 className="itx-h2">{d.showFloor.title}</h2>
            <h3 className="mt-4 text-[22px] font-medium text-[#02c8ff]">{d.showFloor.sub}</h3>
            <p className="mt-5 text-[16px] leading-7 text-white">{d.showFloor.description}</p>
            <p className="mt-5 text-[16px] leading-7 text-white">{d.showFloor.partner}</p>
          </div>
          <div className="itx-card overflow-hidden p-3">
            <Image
              src="/images/ITCNBoothMap.webp"
              alt="ITCN Asia 2026 show floor, event photograph coming soon"
              width={1194}
              height={692}
              className="h-auto w-full rounded-[14px]"
            />
          </div>
        </section>

        {/* What we presented */}
        <section id="presented" className="mx-auto max-w-[1200px] px-5 py-8 lg:py-16">
          <Head label={d.why.label} title={d.why.title} center={false} />
          <div className="grid gap-6 md:grid-cols-2">
            {d.why.items.map((s) => (
              <article key={s.title} className="itx-card flex flex-col p-[30px]">
                <Image
                  src={s.img}
                  alt={s.title}
                  width={384}
                  height={208}
                  className="h-[208px] w-full rounded-[12px] object-cover"
                />
                <h3 className="mt-6 text-[26px] font-semibold leading-8">{s.title}</h3>
                <p className="mt-3 text-[16px] leading-7 text-white/85">{s.text}</p>
                <Link href={s.href} className="mt-5 text-[15px] font-medium text-[#02c8ff] hover:underline">
                  View More →
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* Team */}
        <section id="team" className="mx-auto max-w-[1200px] px-5 py-8 lg:py-16">
          <Head label={d.team.label} title={d.team.title} />
          <div className="flex flex-wrap justify-center gap-6">
            {d.team.people.map((p) => (
              <article key={p.name} className="itx-card w-full p-[30px] text-center sm:w-[calc(50%-12px)]">
                <Image
                  src={p.image}
                  alt={p.name}
                  width={600}
                  height={600}
                  className="aspect-square w-full rounded-[12px] object-cover object-top"
                />
                <h3 className="mt-6 text-[20px] font-semibold">{p.name}</h3>
                <p className="mt-2 text-[15px] uppercase text-[#02c8ff]">{p.role}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Recognition */}
        <section id="recognition" className="mx-auto max-w-[1200px] px-5 py-8 lg:py-16">
          <Head label={d.awards.label} title={d.awards.title} sub={d.awards.sub} />
          <div className="grid gap-6 sm:grid-cols-2">
            {d.awards.items.map((a) => (
              <article key={a.title} className="itx-card flex min-h-[170px] flex-col items-center justify-center p-[30px] text-center">
                <p className="text-[40px] font-semibold leading-none text-[#02c8ff]">{a.year}</p>
                <p className="mt-4 text-[16px] text-white">{a.title}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Gallery */}
        {/* <section id="gallery" className="mx-auto max-w-[1200px] px-5 py-8 lg:py-16">
          <Head label={d.gallery.label} title={d.gallery.title} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: d.gallery.placeholders }, (_, i) => (
              <div key={i} className="itx-card overflow-hidden p-3">
                <Image
                  src="/images/event-placeholder.svg"
                  alt="Event photograph coming soon"
                  width={1194}
                  height={692}
                  className="aspect-[4/3] w-full rounded-[14px] object-cover"
                />
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-[14px] text-white/60">Event photographs coming soon.</p>
        </section> */}

        {/* CTA */}
        <section className="mx-auto max-w-[900px] px-5 py-8 lg:py-16 text-center">
          <h2 className="itx-h2">{d.cta.title}</h2>
          <p className="mx-auto mt-4 max-w-[680px] text-[16px] leading-7 text-white/90">{d.cta.text}</p>
          <Link href="/contact-us" className="itx-btn itx-btn-solid mt-8">
            {d.cta.label}
          </Link>
        </section>
      </main>

      <ItcnFooter />
    </div>
  );
}
