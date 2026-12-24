import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import "@/components/itcn/itcn.css";
import { ItcnFooter } from "@/components/itcn/ItcnFooter";
import { ItcnHeader } from "@/components/itcn/ItcnHeader";
import { ItcnVideos } from "@/components/itcn/ItcnVideos";
import { ItcnGallery } from "@/components/itcn/ItcnGallery";
import { ItcnSocialPosts } from "@/components/itcn/ItcnSocialPosts";
import { ItcnHero } from "@/components/itcn/ItcnHero";
import { itcnLahore as d } from "@/lib/itcnLahoreData";
import { lahoreGallery } from "@/lib/itcnLahoreGallery";
import { pageMetadata } from "@/lib/page-seo";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/events/itcn-asia-2026-lahore", {
    alternates: { canonical: "https://comtech.net.pk/events/itcn-asia-2026-lahore" },
  });
}

const nav = [
  { label: "The Event", href: "#the-event" },
  { label: "Showcase", href: "#showcase" },
  { label: "Results", href: "#results" },
  { label: "Gallery", href: "#gallery" },
  { label: "Videos", href: "#videos" },
  { label: "Leadership", href: "#leadership" },
  { label: "Posts", href: "#posts" },
];

const initials = (n: string) =>
  n
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

type Person = { name: string; role: string; image?: string };

const Sec = ({ id, children }: { id: string; children: React.ReactNode }) => (
  <section id={id} className="mx-auto max-w-[1200px] scroll-mt-4 px-5 py-8 lg:py-16">
    {children}
  </section>
);

const Head = ({ label, title, sub }: { label: string; title: string; sub?: string }) => (
  <div className="mb-8 text-center">
    <p className="itx-pill">{label}</p>
    <h2 className="itx-h2">{title}</h2>
    {sub && <p className="mx-auto mt-4 max-w-[760px] text-[16px] leading-7 text-white/85">{sub}</p>}
  </div>
);

function People({ people }: { people: Person[] }) {
  return (
    <div className="flex flex-wrap justify-center gap-5">
      {people.map((p) => (
        <article
          key={p.name}
          className="itx-card w-full p-6 text-center sm:w-[calc(50%-10px)] lg:w-[calc(25%-15px)]"
        >
          <div className="relative aspect-square w-full overflow-hidden rounded-[12px] bg-gradient-to-b from-[#16304f] to-[#0b1727]">
            {p.image ? (
              <Image src={p.image} alt={p.name} fill sizes="260px" className="object-cover object-top" />
            ) : (
              <span aria-hidden className="absolute inset-0 grid place-items-center text-[56px] font-medium text-white/25">
                {initials(p.name)}
              </span>
            )}
          </div>
          <h3 className="mt-5 text-[18px] font-semibold leading-6">{p.name}</h3>
          <p className="mt-2 text-[13px] uppercase leading-5 text-[#02c8ff]">{p.role}</p>
        </article>
      ))}
    </div>
  );
}

export default function ItcnAsiaLahore() {
  return (
    <div className={`itx ${inter.className}`}>
      <ItcnHeader nav={nav} button={{ label: d.hero.button, href: "#gallery" }} />
      <ItcnHero
        eyebrow={d.hero.eyebrow}
        title={d.hero.title}
        text={d.hero.text}
        button={{ label: d.hero.button, href: "#gallery" }}
      />

      <main>
        <Sec id="the-event">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <p className="itx-pill">{d.event.label}</p>
              <h2 className="itx-h2">{d.event.title}</h2>
              <div className="mt-5 space-y-4">
                {d.event.paragraphs.map((t) => (
                  <p key={t} className="text-[16px] leading-7 text-white/90">
                    {t}
                  </p>
                ))}
              </div>
            </div>
            <div className="itx-card overflow-hidden p-3">
              <Image
                src="/images/ITCNLahore2026_TitleImage.webp"
                alt="27th ITCN Asia 2026 Lahore, Hall 01, Expo Centre Lahore, 17 to 19 January 2026"
                width={1024}
                height={910}
                priority
                className="h-auto w-full rounded-[14px]"
              />
            </div>
          </div>
        </Sec>

        <Sec id="showcase">
          <Head label={d.showcase.label} title={d.showcase.title} sub={d.showcase.text} />
          <ul className="flex flex-wrap justify-center gap-5">
            {d.showcase.items.map((item) => (
              <li
                key={item}
                className="itx-card flex min-h-[84px] w-full items-center justify-center px-6 py-5 text-center text-[16px] font-medium sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]"
              >
                {item}
              </li>
            ))}
          </ul>
        </Sec>

        <Sec id="details">
          <Head label={d.details.label} title={d.details.title} />
          <dl className="itx-card mx-auto max-w-[980px] divide-y divide-[#02c8ff]/15 px-6 py-2 sm:px-10">
            {d.details.rows.map(([k, v]) => (
              <div key={k} className="grid gap-1 py-4 sm:grid-cols-[200px_1fr] sm:gap-6">
                <dt className="text-[13px] font-semibold uppercase tracking-wide text-[#02c8ff]">{k}</dt>
                <dd className="text-[16px] leading-7 text-white">{v}</dd>
              </div>
            ))}
          </dl>
        </Sec>

        <Sec id="results">
          <Head label={d.results.label} title={d.results.title} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {d.results.items.map((r) => (
              <article key={r.label} className="itx-card flex flex-col items-center justify-start px-5 py-7 text-center">
                <p className="text-[48px] font-semibold leading-none text-[#02c8ff]">{r.value}</p>
                <p className="mt-4 text-[15px] leading-6 text-white/90">{r.label}</p>
              </article>
            ))}
          </div>
          <p className="mt-5 text-center text-[13px] italic text-white/60">{d.results.note}</p>
        </Sec>

        <Sec id="highlights">
          <Head label={d.highlights.label} title={d.highlights.title} />
          <ul className="mx-auto grid max-w-[980px] gap-4">
            {d.highlights.items.map((t) => (
              <li key={t} className="itx-card px-6 py-4 text-[16px] leading-7 text-white/90 sm:px-8">
                {t}
              </li>
            ))}
          </ul>
        </Sec>

        <Sec id="gallery">
          <Head label={d.gallery.label} title={d.gallery.title} sub={d.gallery.sub} />
          <ItcnGallery items={lahoreGallery} alt="27th ITCN Asia 2026 Lahore, Comtech Associates booth" />
        </Sec>

        <Sec id="videos">
          <Head label="Watch" title="Event Videos" sub="Highlights and recaps from the show floor." />
          <ItcnVideos
            videos={[
              { src: "/videos/itcn-lahore/highlights.mp4", poster: "/videos/itcn-lahore/highlights.webp", title: "ITCN Asia 2026 Highlights", meta: "Event highlights · 1:18" },
              { src: "/videos/itcn-lahore/two-day-recap.mp4", poster: "/videos/itcn-lahore/two-day-recap.webp", title: "2 Day Recap", meta: "Day 1 and Day 2 · 0:25" },
              { src: "/videos/itcn-lahore/shoutout.mp4", poster: "/videos/itcn-lahore/shoutout.webp", title: "Comtech Associates Shoutout", meta: "Team shoutout · 0:45" },
            ]}
          />
        </Sec>

        <Sec id="leadership">
          <Head label={d.comtechTeam.label} title={d.comtechTeam.title} />
          <People people={d.comtechTeam.people} />
          <div className="mt-14">
            <Head label={d.ciscoTeam.label} title={d.ciscoTeam.title} />
            <People people={d.ciscoTeam.people} />
          </div>
        </Sec>

        <Sec id="recognition">
          <div className="itx-card mx-auto max-w-[760px] px-6 py-9 text-center sm:px-10">
            <p className="itx-pill">{d.recognition.label}</p>
            <h2 className="text-[28px] font-semibold leading-9 text-[#02c8ff]">{d.recognition.title}</h2>
            <p className="mt-3 text-[16px] leading-7 text-white/90">{d.recognition.text}</p>
          </div>
        </Sec>

        <Sec id="solutions">
          <Head label={d.related.label} title={d.related.title} />
          <div className="mx-auto flex max-w-[980px] flex-wrap justify-center gap-3">
            {d.related.items.map((s) => (
              <Link key={s.title} href={s.href} className="itx-btn">
                {s.title}
              </Link>
            ))}
          </div>
        </Sec>

        <Sec id="posts">
          <Head label={d.social.label} title={d.social.title} />
          <ItcnSocialPosts groups={d.social.groups} />
        </Sec>

        <section className="mx-auto max-w-[900px] px-5 pb-16 pt-8 lg:pt-10 text-center">
          <h2 className="itx-h2">{d.cta.title}</h2>
          <p className="mx-auto mt-4 max-w-[680px] text-[16px] leading-7 text-white/90">{d.cta.text}</p>
          <Link href="/contact-us" className="itx-btn itx-btn-solid mt-7">
            {d.cta.label}
          </Link>
        </section>
      </main>

      <ItcnFooter banner={false} />
    </div>
  );
}
