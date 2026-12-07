import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import { Btn } from "@/components/Button";
import { CtaPanel } from "@/components/CtaPanel";
import { Hero } from "@/components/Hero";
import { HowWeWork } from "@/components/HowWeWork";
import { PageGlows } from "@/components/Glow";
import { PinnedFaq } from "@/components/PinnedFaq";
import { GlowCard, Underline } from "@/components/PartnersUI";
import { SecHead } from "@/components/SecHead";
import { Stats } from "@/components/Stats";
import { NumberedCards } from "@/components/NumberedCards";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/industries/education", {
    alternates: { canonical: "https://comtech.net.pk/industries/education" },
  });
}

const stats: [string, string][] = [
  ["5,000+", "Students and faculty on one Comtech-built campus network"],
  ["Wi-Fi 6", "Campus coverage"],
  ["1000+", "Projects delivered"],
];

const running: [React.ReactNode, string][] = [
  [
    <>
      Wi-Fi That Reaches <br /> Every Block, Hostel, and Lab
    </>,
    "Coverage is the first thing students notice and the last thing they forgive. Comtech Associates designs campus networks by density, not just floor area, so a full lecture hall gets the same connection as an empty corridor.",
  ],
  [
    <>
      Cybersecurity for an <br /> Open Campus
    </>,
    "Campuses are open by design, with thousands of personal devices on the same network. Cybersecurity solutions for education protect student records, research, and administration without locking the network down. That’s the real challenge behind higher education cybersecurity, and cyber security issues in higher education rarely look like a corporate office’s.",
  ],
  [
    <>
      Cybersecurity for an <br /> Open Campus
    </>,
    "Campuses are open by design, with thousands of personal devices on the same network. Cybersecurity solutions for education protect student records, research, and administration without locking the network down. That’s the real challenge behind higher education cybersecurity, and cyber security issues in higher education rarely look like a corporate office’s.",
  ],
];

const related = [
  

  {
    title: "Cybersecurity",
    text: "Protection for student records, research and administration.",
    href: "/services/cyber-security",
  },
  {
    title: "IT &amp; Managed Services",
    text: "Desktop support, asset lifecycle and staff augmentation.",
    href: "/services/it-managed-services",
  },
];

const campusServices = [
  {
    eyebrow: "CONNECTIVITY",
    title: "Wi-Fi That Reaches Every Block, Hostel and Lab",
    text: "Comtech Associates designs campus networks by density, not just floor area, so a full lecture hall receives the same connection as an empty corridor.",
    bullets: [
      "Wi-Fi 6 access points and enterprise switching",
      "Coverage and capacity planning before installation",
      "Centralized management across the whole campus",
    ],
  },
  {
    eyebrow: "SECURITY",
    title: "Cybersecurity for an Open Campus",
    text: "Campuses are open by design, with thousands of personal devices on one network. Our cybersecurity solutions for education protect student records, research and administration using next-generation firewalls, endpoint protection and email security.",
    bullets: [
      "Network segmentation between students, staff and administration",
      "Firewalls, endpoint protection and email filtering",
      "24/7 security monitoring",
    ],
  },
  {
    eyebrow: "MANAGED IT",
    title: "Outsourced IT for Colleges and Schools",
    text: "Education managed IT takes the daily load off lean IT teams: outsourced IT services for colleges, and IT support for staff and students.",
    bullets: [
      "Helpdesk and on-site desktop support for labs and offices",
      "Asset lifecycle management for lab and administration devices",
      "IT staff augmentation to cover gaps or peak periods",
    ],
  },
  {
    eyebrow: "CAMPUS",
    title: "Proven on a Real Campus",
    text: "Comtech Associates deployed Huawei S-Series switching and AirEngine Wi-Fi 6 access points across a major university campus, delivering secure connectivity to more than 5,000 students and faculty.",
  },
];

const steps: [string, string, string][] = [
  [
    "01",
    "We Survey",
    "A walk-through of buildings, hostels, and labs to map where people actually connect.",
  ],
  [
    "02",
    "We Plan",
    "Coverage and capacity designed around your headcount and your budget.",
  ],
  [
    "03",
    "We Install",
    "Scheduled around timetables and breaks, so teaching isn’t interrupted.",
  ],
  [
    "04",
    "We Support",
    "Ongoing monitoring and help when something goes down on a Monday morning.",
  ],
];

const why = [
  {
    title: "Proven at Campus Scale",
    text: "A live deployment serving 5,000+ students, not a small-office pilot.",
  },
  {
    title: "Built for Lean IT Teams",
    text: "Managed support that works alongside the staff you already have.",
  },
  {
    title: "One Partner for Network and Security",
    text: "Wi-Fi, switching, and cybersecurity from one team, so nothing falls between vendors.",
  },
  {
    title: "Nearby in Four Cities",
    text: "Karachi, Islamabad, Lahore, and Quetta, so support arrives in person.",
  },
];

const faq: [string, string][] = [
  [
    "Can Comtech Associates run our IT as an outsourced service?",
    "Yes. Managed IT, helpdesk and on-site desktop support for institutions that want outsourced IT instead of a large in-house team.",
  ],
  [
    "Can one Wi-Fi network handle thousands of students?",
    "It can when it is designed for density. Comtech’s Huawei deployment served more than 5,000 students and faculty across a university campus.",
  ],
  [
    "Do you work with schools as well as universities?",
    "Yes. Schools receive simple, reliable networks and support. Colleges and universities receive campus-scale Wi-Fi, security and managed IT.",
  ],
  [
    "How do you secure a network that students bring their own devices to?",
    "By separating student, staff and administration traffic, protecting endpoints and email, and monitoring continuously.",
  ],
];

const frameBg =
  "linear-gradient(180deg, transparent 8.06%, rgba(69, 22, 187, 0.42) 43.03%, #040404 80.62%)";

const bandB =
  "linear-gradient(179.11deg, rgba(4, 4, 4, 0) 10.61%, rgba(69, 22, 187, 0.36) 53.31%, rgba(4, 4, 4, 0) 99.23%)";

const H2 = "text-[46px] font-medium leading-[54px] tracking-tighter";

export default function Education() {
  return (
    <main>
      <PageGlows variant="inner" />
      <Hero
        logos={false}
        title={
          <>
            Campus IT That Performs When
            <br />
            Everyone Logs On at Once
          </>
        }
        text="Comtech Associates delivers IT services for the education sector: campus-wide connectivity, cybersecurity and managed IT support for schools, colleges and universities."
        primary="Request a Campus IT Assessment"
        secondary="Explore our Services"
      />

      <Stats items={stats} interactive />

      <section className="wrap sec mt-16">
        <SecHead
          eyebrow="SCHOOLS AND UNIVERSITIES"
          title="One Page, Two Kinds of Campus"
          sub="A school and a university don’t need the same IT. Comtech Associates builds for both."
        />
        <div className="two">
          <div className="flex flex-col">
            <h2 className="h2 text-[34px]! leading-[44px]! tracking-tighter!">
              Schools
            </h2>
            <p className="text-[18px]! leading-[31px]! font-normal! tracking-tighter!">
              IT solutions for schools that are simple to run and hard to break.
              Reliable classroom Wi-Fi, safe student networks, and IT services
              for schools that don’t need a full-time IT team on staff.
            </p>
            {/* <div className="mt-auto">
              <Btn v="o" href="/partners">
                See All Technology Partnerships
              </Btn>
            </div> */}
          </div>

          <i />

          <div className="flex flex-col min-[1101px]:ml-10">
            <h2 className="h2 text-[34px]! leading-[44px]! tracking-tighter!">
              Colleges and Universities
            </h2>
            <p className="text-[18px]! leading-[31px]! font-normal! tracking-tighter!">
              IT solutions for the education industry at campus scale: thousands
              of students, hostels, labs, and research networks, with
              cybersecurity for higher education built around an open,
              always-busy environment.
            </p>
            {/* <div className="mt-auto">
              <Btn v="o" href="/contact-us">
                Connect With Us
              </Btn>
            </div> */}
          </div>
        </div>
      </section>

      <div
        className="relative isolate mx-auto mt-16 w-[94%] max-w-[1764px] rounded-[40px] pb-16"
        style={{ background: frameBg }}
      >
        <section className="wrap sec">
          <div className="grid gap-6 md:grid-cols-2 lg:gap-[28px]">
            {campusServices.map(({ eyebrow, title, text, bullets }) => (
              <GlowCard key={eyebrow} className="h-full">
                <span className="text-[13px] font-medium uppercase tracking-[0.12em] text-white/55">
                  {eyebrow}
                </span>
                <h2 className="mt-2 text-[26px] font-normal leading-[31px] text-white">
                  {title}
                </h2>
                <Underline className="mt-[20px]" />
                <p className="mt-[21px] text-[18px] leading-[31px] text-white">
                  {text}
                </p>
                {bullets && (
                  <ul className="mt-5 space-y-2 text-[17px] leading-[28px] text-white/90">
                    {bullets.map((bullet) => (
                      <li key={bullet} className="relative pl-5">
                        <span className="absolute left-0 top-[10px] size-2 rounded-full bg-[#7C58E6]" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </GlowCard>
            ))}
          </div>
        </section>

        {/* <section className="wrap sec">
          <SecHead title="What Keeps a Campus Running" />
          <div className="grid gap-5 min-[1101px]:grid-cols-3 min-[1101px]:gap-[2.4%]">
            {running.map(([t, p], i) => (
              <div key={i} className="card pad-outer bg-[#080808]! p-4!">
                <div className="card svc svc-dark gborder-new h-full bg-[#0f0826]! p-4! sm:p-8!">
                  <h3 className="h3 h3-lg text-[26px]! leading-[38px]! tracking-tighter!">
                    {t}
                  </h3>
                  <span className="bar mt-2! mb-2!" />
                  <p className="text-[18px]! leading-[31px]! font-normal! tracking-tighter!">
                    {p}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section> */}

        <section className="wrap sec">
          <SecHead title="How We Get Your Campus Connected" />
          <HowWeWork steps={steps} />
        </section>

        <section className="wrap sec">
          <SecHead
            title="Why Education Teams Choose Comtech Associates"
            sub="Campus IT isn’t glamorous until it fails. Comtech Associates makes sure it doesn’t."
          />
          <NumberedCards items={why} />
        </section>
      </div>

      <div
        className="relative isolate mx-auto mt-16 w-[94%] max-w-[1764px] rounded-[40px]"
        style={{ background: bandB }}
      >
        <section className="wrap">
          <PinnedFaq
            items={faq}
            head={
              <>
                <h2 className={H2}>Straight Answers</h2>
                <p className="mt-5">
                  Have questions? Our FAQ section has you covered with quick
                  answers to the most common inquiries.
                </p>
              </>
            }
          />
        </section>
      </div>

      <section className="wrap sec">
        <SecHead title="You Might Also Need" />
        <div className="grid gap-6 md:grid-cols-3 lg:gap-[28px]">
          {related.map((item) => (
            <GlowCard key={item.title} className="h-full">
              <div className="flex h-full flex-col">
                <h3 className="text-[26px] font-normal leading-[31px] text-white">
                  {item.title}
                </h3>
                <Underline className="mt-[20px]" />
                <p className="mt-[21px] flex-1 text-[18px] leading-[31px] text-white">
                  {item.text}
                </p>
                <div className="mt-7">
                  <Btn v="o" href={item.href}>
                    Read More
                  </Btn>
                </div>
              </div>
            </GlowCard>
          ))}
        </div>
      </section>

      <CtaPanel
        title="Ready for a Campus That Just Works?"
        text="Tell us about your campus, headcount and budget, and we will plan coverage and capacity before anything is installed."
        label="Plan My Campus Network"
      />
    </main>
  );
}
