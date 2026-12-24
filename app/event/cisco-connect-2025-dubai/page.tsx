import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import "@/components/itcn/itcn.css";
import { ItcnFooter } from "@/components/itcn/ItcnFooter";
import { ItcnHeader } from "@/components/itcn/ItcnHeader";
import { ItcnHero } from "@/components/itcn/ItcnHero";
import { ItcnSocialPosts } from "@/components/itcn/ItcnSocialPosts";
import { ciscoConnect } from "@/lib/ciscoConnectData";
import { pageMetadata } from "@/lib/page-seo";

const d = ciscoConnect as Required<typeof ciscoConnect>;

const inter = Inter({ subsets: ["latin"], display: "swap" });

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/events/cisco-connect-2025-dubai", {
    alternates: { canonical: "https://comtech.net.pk/events/cisco-connect-2025-dubai" },
  });
}

const nav = [
  { label: "The Event", href: "#the-event" },
  { label: "What We Took Part In", href: "#took-part" },
  { label: "Photos", href: "#photos" },
  { label: "Leadership", href: "#leadership" },
  { label: "Solutions", href: "#solutions" },
  { label: "Posts", href: "#posts" },
];

const initials = (n: string) =>
  n.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("");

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
        <article key={p.name} className="itx-card w-full p-6 text-center sm:w-[calc(50%-10px)] lg:w-[calc(25%-15px)]">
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

const Cards = ({ items }: { items: string[] }) => (
  <ul className="mx-auto grid max-w-[980px] gap-4">
    {items.map((t) => (
      <li key={t} className="itx-card px-6 py-5 text-[16px] leading-7 text-white/90 sm:px-8">
        {t}
      </li>
    ))}
  </ul>
);

export default function CiscoConnectDubai() {
  const themes = d.happened.items.filter((i) => i.lead);
  return (
    <div className={`itx ${inter.className}`}>
      <ItcnHeader nav={nav} button={{ label: d.hero.button, href: "#solutions" }} />
      <ItcnHero
        eyebrow={d.hero.eyebrow}
        title={d.hero.title}
        text={d.hero.text}
        button={{ label: d.hero.button, href: "#solutions" }}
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
                src="/images/cisco-connect/p1.webp"
                alt="Comtech Associates leadership at Cisco Connect 2025 in Dubai"
                width={1800}
                height={1290}
                priority
                className="h-auto w-full rounded-[14px]"
              />
            </div>
          </div>
        </Sec>

        <Sec id="took-part">
          <Head
            label="Why We Attended"
            title={d.happened.title}
            sub="Comtech Associates attended to strengthen its relationship with Cisco, explore emerging technology innovations, learn about future-ready networking and AI, and connect with Cisco leadership and industry professionals."
          />
          <p className="mx-auto -mt-3 mb-8 max-w-[760px] text-center text-[16px] leading-7 text-white/85">
            {d.happened.items[0].text}
          </p>
          <div className="grid gap-5 md:grid-cols-3">
            {themes.map((i) => (
              <article key={i.lead} className="itx-card p-7">
                <h3 className="text-[20px] font-semibold leading-7 text-[#02c8ff]">{i.lead}</h3>
                <p className="mt-3 text-[16px] leading-7 text-white/90">
                  {i.text.charAt(0).toUpperCase() + i.text.slice(1)}
                </p>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-[760px] text-center text-[16px] leading-7 text-white/85">
            {d.happened.items[d.happened.items.length - 1].text}
          </p>
        </Sec>

        <Sec id="details">
          <Head label={d.details.label} title={d.details.title} />
          <dl className="itx-card mx-auto max-w-[980px] divide-y divide-white/10 px-6 py-2 sm:px-10">
            {d.details.rows.map(([k, v]) => (
              <div key={k} className="grid gap-1 py-4 sm:grid-cols-[200px_1fr] sm:gap-6">
                <dt className="text-[13px] font-semibold uppercase tracking-wide text-[#02c8ff]">{k}</dt>
                <dd className="text-[16px] leading-7 text-white/90">{v}</dd>
              </div>
            ))}
          </dl>
        </Sec>

        <Sec id="photos">
          <Head label="Photos" title="From Cisco Connect 2025" />
          <div className="mx-auto grid max-w-[1100px] gap-6 md:grid-cols-2">
            {[
              { src: "/images/cisco-connect/p1.webp", cap: "Comtech Associates leadership with a Cisco representative." },
              {
                src: "/images/cisco-connect/p2.webp",
                cap: "Comtech Associates leadership alongside Ahsan Akhtar Khan, Partner Account Manager at Cisco Pakistan.",
              },
            ].map((p) => (
              <figure key={p.src} className="itx-card overflow-hidden p-3">
                <Image src={p.src} alt={p.cap} width={1800} height={1290} className="h-auto w-full rounded-[14px]" />
                <figcaption className="px-2 pb-2 pt-4 text-[15px] leading-6 text-white/80">{p.cap}</figcaption>
              </figure>
            ))}
          </div>
        </Sec>

        <Sec id="leadership">
          <Head label={d.team.label} title={d.team.title} />
          <People people={d.team.people} />
          <div className="mt-14">
            <Head label={d.guests.label} title={d.guests.title} sub="Ahsan Akhtar Khan, Partner Account Manager, joined the Comtech Associates leadership at the event." />
            <People people={d.guests.people} />
          </div>
        </Sec>

        <Sec id="why">
          <div className="itx-card mx-auto max-w-[820px] px-6 py-9 text-center sm:px-10">
            <p className="itx-pill">{d.why.label}</p>
            <h2 className="text-[28px] font-semibold leading-9 text-[#02c8ff]">{d.why.title}</h2>
            <p className="mt-3 text-[16px] leading-7 text-white/90">{d.why.text}</p>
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
          <ItcnSocialPosts
            groups={d.social.groups}
            thumbDir="/images/cisco-connect"
            thumbNames={["p1.webp", "p2.webp"]}
            heading="Cisco Connect 2025 Dubai"
          />
        </Sec>

        <section className="mx-auto max-w-[900px] px-5 pb-16 pt-8 lg:pt-10 text-center">
          <h2 className="itx-h2">{d.cta.title}</h2>
          <p className="mx-auto mt-4 max-w-[680px] text-[16px] leading-7 text-white/90">{d.cta.text}</p>
          <Link href={d.cta.href} className="itx-btn itx-btn-solid mt-7">
            {d.cta.label}
          </Link>
        </section>
      </main>

      <ItcnFooter banner={false} />
    </div>
  );
}
