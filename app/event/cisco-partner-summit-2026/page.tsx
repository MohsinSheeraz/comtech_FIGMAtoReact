import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import "@/components/itcn/itcn.css";
import { ItcnFooter } from "@/components/itcn/ItcnFooter";
import { ItcnHeader } from "@/components/itcn/ItcnHeader";
import { ItcnHero } from "@/components/itcn/ItcnHero";
import { pageMetadata } from "@/lib/page-seo";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/events/cisco-partner-summit-2026", {
    alternates: { canonical: "https://comtech.net.pk/events/cisco-partner-summit-2026" },
  });
}

// Copy: "Cisco Partner Summit 2026 Recap Copy (Revision 3)". The doc's internal "confirm" notes are intentionally not shown.
const d = {
  hero: {
    eyebrow: "Event Highlights | Vancouver | 26 to 28 October 2026",
    title: "Comtech Associates at Cisco Partner Summit 2026",
    text: "Farooq Zaheer, CEO of Comtech Associates, joined Cisco’s global partner community in Vancouver for three days of strategy, product direction and partner conversations.",
    button: "View Summit Highlights",
  },
  summit: {
    label: "The Summit",
    title: "Where Cisco’s Partners Meet",
    text: "Cisco Partner Summit is an invitation-only gathering of Cisco’s global partner community. The 2026 agenda centered on go-to-market priorities, partner profitability, the Cisco 360 Partner Program, and the One Cisco platform in the AI era.",
    text2: "Comtech Associates attended as a Cisco partner across Networking, Security, Services, and Cloud and AI Infrastructure.",
  },
  days: {
    label: "Farooq’s Summit",
    title: "Summit Highlights, Day by Day",
    sub: "Sessions on Farooq Zaheer’s agenda, in Vancouver time.",
    items: [
      { day: "Day 1", date: "26 October", text: "Leadership Intelligence Circle. Evening dinner with Cisco’s Gulf and Levant partner community." },
      { day: "Day 2", date: "27 October", text: "Sessions on security and network modernization, Cisco Cloud Control, the Innovation Exchange and Cisco 360. METAC Partner Summit Award Ceremony in the evening." },
      { day: "Day 3", date: "28 October", text: "Partner growth with Splunk, Solutions Showcase and Cisco Store tours, the Partner Exchange, Women In Channels, and the EMEA Celebration." },
    ],
  },
  takeaways: {
    label: "Takeaways",
    title: "What Comtech Associates Brought to the Conversation",
    items: [
      { title: "Securing regulated industries", text: "Pakistan’s banks and regulated sectors are preparing for new cybersecurity expectations, including the State Bank’s Cyber Shield strategy." },
      { title: "Enterprise data centers", text: "Experience delivering Cisco ACI data center and disaster recovery projects for a leading financial institution." },
      { title: "Pakistan in a global ecosystem", text: "What a Pakistani integrator brings to Cisco’s worldwide partner community." },
    ],
  },
  about: {
    label: "About",
    title: "About Comtech Associates",
    text: "Comtech Associates is an enterprise IT solutions partner delivering networking, cybersecurity, data center and cloud, managed IT and software solutions through leading technology partnerships.",
    button: "Talk to Us About Cisco",
  },
};

const nav = [
  { label: "The Summit", href: "#the-summit" },
  { label: "Day by Day", href: "#summit-highlights" },
  { label: "Takeaways", href: "#takeaways" },
  { label: "About", href: "#about" },
];

const Sec = ({ id, children }: { id: string; children: React.ReactNode }) => (
  <section id={id} className="mx-auto max-w-[1200px] scroll-mt-4 px-5 py-14 lg:py-16">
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

export default function CiscoPartnerSummit() {
  return (
    <div className={`itx ${inter.className}`}>
      <ItcnHeader nav={nav} button={{ label: d.hero.button, href: "#summit-highlights" }} />
      <ItcnHero
        eyebrow={d.hero.eyebrow}
        title={d.hero.title}
        text={d.hero.text}
        button={{ label: d.hero.button, href: "#summit-highlights" }}
      />

      <main>
        <Sec id="the-summit">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <p className="itx-pill">{d.summit.label}</p>
              <h2 className="itx-h2">{d.summit.title}</h2>
              <div className="mt-5 space-y-4">
                <p className="text-[16px] leading-7 text-white/90">{d.summit.text}</p>
                <p className="text-[16px] leading-7 text-white/90">{d.summit.text2}</p>
              </div>
            </div>
            <div className="itx-card overflow-hidden p-3">
              <Image
                src="/images/CiscoPartnerSummit2026_TitleImage.webp"
                alt="Vancouver Convention Centre, venue for Cisco Partner Summit 2026"
                width={750}
                height={750}
                priority
                className="h-auto w-full rounded-[14px]"
              />
            </div>
          </div>
        </Sec>

        <Sec id="summit-highlights">
          <Head label={d.days.label} title={d.days.title} sub={d.days.sub} />
          <div className="grid gap-5 md:grid-cols-3">
            {d.days.items.map((i) => (
              <article key={i.day} className="itx-card p-7">
                <p className="text-[28px] font-semibold leading-8 text-[#02c8ff]">{i.day}</p>
                <p className="mt-1 text-[13px] uppercase tracking-wide text-white/60">{i.date}</p>
                <p className="mt-4 text-[16px] leading-7 text-white/90">{i.text}</p>
              </article>
            ))}
          </div>
        </Sec>

        <Sec id="takeaways">
          <Head label={d.takeaways.label} title={d.takeaways.title} />
          <div className="grid gap-5 md:grid-cols-3">
            {d.takeaways.items.map((i) => (
              <article key={i.title} className="itx-card p-7">
                <h3 className="text-[20px] font-semibold leading-7 text-[#02c8ff]">{i.title}</h3>
                <p className="mt-3 text-[16px] leading-7 text-white/90">{i.text}</p>
              </article>
            ))}
          </div>
        </Sec>

        <Sec id="about">
          <div className="itx-card mx-auto max-w-[820px] px-6 py-10 text-center sm:px-10">
            <p className="itx-pill">{d.about.label}</p>
            <h2 className="itx-h2">{d.about.title}</h2>
            <p className="mt-4 text-[16px] leading-7 text-white/90">{d.about.text}</p>
            <Link href="/contact-us" className="itx-btn itx-btn-solid mt-7">
              {d.about.button}
            </Link>
          </div>
        </Sec>
      </main>

      <ItcnFooter
        bannerSrc="/images/event-footer-banner.webp"
        bannerText={{
          eyebrow: "Vancouver · October 2026",
          title: "Meet Comtech’s CEO in Vancouver",
          text: "Twenty-six to twenty-eight October. One conversation could be all it takes.",
          button: { label: "Book an Interview", href: "/contact-us" },
        }}
      />
    </div>
  );
}
