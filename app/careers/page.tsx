import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/page-seo";
import { CtaPanel } from "@/components/CtaPanel";
import { ResumeRequestButton } from "@/components/ResumeRequestModal";
import { Hero } from "@/components/Hero";
import { PageGlows } from "@/components/Glow";
import { SecHead } from "@/components/SecHead";
import { GlowCard, Underline } from "@/components/PartnersUI";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/careers", {
    alternates: { canonical: "https://comtech.net.pk/careers" },
  });
}

const perks = [
  {
    title: "Career Growth",
    text: "We believe in continuous learning and professional development. Grow your skills, explore new opportunities, and take your career to the next level.",
  },
  {
    title: "Health & Wellbeing",
    text: "Your wellbeing matters. We encourage a healthy work-life balance and create a supportive environment where everyone can thrive.",
  },
  {
    title: "Flexible Environment",
    text: "Work in a collaborative and flexible environment where creativity is encouraged, ideas are valued, and great work gets recognized.",
  },
];

const openings = Array.from({ length: 9 }, () => ({
  title: "Frontend Developer",
  department: "Development",
  location: "Remote / On-site",
  employment: "Full-time",
}));
const showOpenings = false;

const Icon = ({ d }: { d: string }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#c4adff"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    className="shrink-0"
  >
    <path d={d} />
  </svg>
);

const Meta = ({ icon, label, value }: { icon: string; label: string; value: string }) => (
  <li className="flex items-center gap-3 text-[18px] leading-[31px] text-white">
    <Icon d={icon} />
    <span>
      {label}: {value}
    </span>
  </li>
);

export default function Careers() {
  return (
    <main>
      <PageGlows variant="inner" />

      <Hero
        logos={false}
        title={
          <>
            Build Your Future
            <br />
            With Us
          </>
        }
        text="Join a team of passionate thinkers, creative minds, and talented professionals. We're always looking for people who love challenges, embrace innovation, and want to make a meaningful impact."
        primary="See Job Openings"
        primaryHref="#openings"
        // secondary="Explore our Services"
        // secondaryHref="/services"
      />

      <section className="wrap sec">
        <SecHead
          title="Why Work With Us?"
          sub="Join a team of passionate thinkers, creative minds, and talented professionals. We're always looking for people who love challenges, embrace innovation, and want to make a meaningful impact."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {perks.map((p) => (
            <GlowCard key={p.title} className="h-full">
              <h3 className="text-[26px] font-medium leading-[34px] tracking-tighter text-white">
                {p.title}
              </h3>
              <Underline className="mt-5" />
              <p className="mt-5 text-[18px] leading-[31px] text-white">{p.text}</p>
            </GlowCard>
          ))}
        </div>
      </section>

      <section id="openings" className="wrap sec scroll-mt-28">
        <SecHead
          title="Current Openings"
          sub="Explore opportunities to join the Comtech Associates team."
        />
        {showOpenings ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {openings.map((o, i) => (
              <GlowCard key={i} className="h-full">
                <h3 className="text-[26px] font-medium leading-[34px] tracking-tighter text-white lg:text-[32px] lg:leading-[40px]">
                  {o.title}
                </h3>
                <ul className="mt-5 space-y-1">
                  <Meta
                    icon="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6"
                    label="Department"
                    value={o.department}
                  />
                  <Meta
                    icon="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"
                    label="Location"
                    value={o.location}
                  />
                  <Meta
                    icon="M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"
                    label="Employment"
                    value={o.employment}
                  />
                </ul>
                <Link href="/contact-us" className="btn p mt-7 w-fit">
                  Apply Now
                </Link>
              </GlowCard>
            ))}
          </div>
        ) : (
          <GlowCard className="mx-auto max-w-3xl text-center">
            <h3 className="text-2xl font-medium leading-tight tracking-tight text-white sm:text-3xl">
              No Open Positions at This Time
            </h3>
            <Underline className="mx-auto mt-5" />
            <p className="mt-5 text-lg leading-8 text-white/75">
              We appreciate your interest in joining Comtech Associates. There
              are no current vacancies, but please check back for future
              opportunities.
            </p>
          </GlowCard>
        )}
      </section>

      <CtaPanel
        title="Don't See Your Role?"
        text="We're always interested in connecting with talented people. Send us your portfolio or CV, and let's explore how we can work together."
        label="Send Your Resume"
        action={<ResumeRequestButton>Send Your Resume</ResumeRequestButton>}
      />
    </main>
  );
}
