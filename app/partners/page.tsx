import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import Image from "next/image";
import { Hero } from "@/components/Hero";
import { PageGlows } from "@/components/Glow";
import { CtaPanel } from "@/components/CtaPanel";
import { PartnersTabs } from "@/components/Partnerstab";
import { NumberedCards } from "@/components/NumberedCards";
import { SecHead } from "@/components/SecHead";
import {
  Container,
  SectionHeading,
  SectionIntro,
  Underline,
  BORDER_GRADIENT,
} from "@/components/PartnersUI";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/partners", {
    alternates: { canonical: "https://comtech.net.pk/partners" },
  });
}

const whychoose = [
  {
    title: "Multi-Vendor Design",
    text: "We recommend the platform that fits the requirement, not the one on top of a price list.",
  },
  {
    title: "One Accountable Team",
    text: "Design, procurement, deployment and support from a single partner.",
  },
  {
    title: "Experienced Technical Professionals",
    text: "Backed by experienced technical professionals, implementation expertise and ongoing customer support.",
  },
  {
    title: "Support After Go-Live",
    text: "Maintenance, licensing and warranty support continue after deployment.",
  },
];


const why = {
  heading: "Why Our Technology Partnerships Matter",
  text: "Our valuable partnerships give our engineers access to vendor technical resources, product roadmaps and escalation support. That means solutions designed on current platforms, with an experienced team behind them during and after deployment. Every recommendation is guided by your business needs, backed by technical expertise, and focused on delivering long-term value rather than short-term wins.",
  alt: "Business professionals shaking hands in front of a global network overlay",
};

const intro = {
  a: "As a certified Cisco partner, Comtech Associates designs, deploys, and monitors the network infrastructure banks, hospitals, and manufacturers depend on, 24/7.",
  b: "We serve enterprises in four major cities, backed by certified engineers, not a reseller who ships hardware and disappears.",
};

const cta = {
  title: "Ready to Solve Your IT Challenge?",
  text: "Whether it’s one service or all five, a conversation with Comtech Associates’ team is the place to start. Tell us what you’re dealing with, a security gap, an unreliable network, a data center migration, a staffing shortfall, or a communications upgrade, and we’ll walk you through how Comtech Associates would approach it, with no obligation to move forward. Most conversations start with a short assessment of your current environment before anything gets proposed.",
  label: "Request an IT Assessment",
};


const status = {
  title: "Partner Highlights",
  sub: "",
  stats: [
    { big: "15", small: "technology partners" },
    { big: "4", small: "Cisco partner categories" },
    { big: "10+", small: "years in operation" },
  ],
};



export default function Partners() {
  return (
    <main>
      <PageGlows variant="inner" />
      <Hero
      eyebrow="Technology Partners"
        logos={false}
        title={
          <>
           Meet Our Technology Partners
          </>
        }
        text={
          <>
            Comtech Associates has been operating alongside 15 leading global technology providers, with
            <br />
            one team designing, deploying and supporting the combined solution.
          </>
        }
        primary="Talk to Our Solutions Team"
        // secondary="Explore our Services"
      />

      <div className="relative isolate">
        <div
          aria-hidden
          className="rounded-[48px] pointer-events-none absolute inset-x-0 inset-y-0 -z-10 lg:inset-x-[5%]"
          style={{
            background:
              " linear-gradient(180deg, transparent 8.06%, rgba(69, 22, 187, 0.42) 43.03%, #040404 80.62%)",
          }}
        />

        <section className="pb-10 pt-16 lg:pb-0 lg:pt-[240px]">
          <div className="wrap flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <div className="lg:w-[700px]">
              <h2 className="text-[34px] font-normal leading-[1.15] tracking-tighter text-white lg:text-[48px] lg:leading-[56px]">
                {why.heading}
              </h2>
              <Underline className="mt-6 h-1! w-[86px]! lg:mt-[30px]" />
              <p className="mt-8 text-[18px] leading-[30px] tracking-tighter text-white lg:mt-[34px] lg:text-[24px] lg:leading-[38px]">
                {why.text}
              </p>
            </div>

            <div className="w-full rounded-[40px] border border-[#262626] bg-[#080808] p-5 lg:h-[393px] lg:w-[640px] lg:shrink-0">
              <Image
                src="/images/PartnerMainFirstImage.webp"
                alt={why.alt}
                width={600}
                height={346}
                className="block h-full w-full rounded-[28px] border border-white/30 object-cover"
              />
            </div>
          </div>
        </section>

        <section className="pb-12 pt-[80px] lg:pb-[76px] lg:pt-[150px]">
          <div className="wrap">
            <SectionHeading>
              Here’s all the partners of Comtech Associates
            </SectionHeading>
            <SectionIntro intro={intro} className="mt-4 lg:mt-[29px]" />
            <PartnersTabs />
          </div>
        </section>
         <section className="wrap sec">
          <SecHead
            title="Why Choose Comtech Associates"
            sub="One accountable team for the full technology lifecycle."
          />
          <NumberedCards items={whychoose} />
        </section>
         <section className="pb-10 pt-16 lg:pb-0 lg:pt-[130px]">
                  <Container className="">
                    <SectionHeading>{status.title}</SectionHeading>
                    {status.sub && (
                      <SectionIntro intro={status.sub} className="mt-4 lg:mt-[20px]" />
                    )}
                    <div className="mt-10 rounded-[32px] border border-[#212121] bg-[#080808] p-[10px] lg:mt-[48px]">
                      <div className="grid gap-[10px] md:grid-cols-3 p-4">
                        {status.stats.map((s) => (
                          <div
                            key={s.big + s.small}
                            className="rounded-[24px] p-px h-40 mx-2"
                            style={{ background: BORDER_GRADIENT }}
                          >
                            <div
                              className="flex h-full min-h-[130px] flex-col items-center justify-center rounded-[23px] px-6 py-6 text-center"
                              style={{
                                background:
                                  "linear-gradient(180deg,#0a0a0a 0%,#050505 100%)",
                              }}
                            >
                              <p className="text-[28px] font-normal leading-[36px] text-white lg:text-[32px]">
                                {s.big}
                              </p>
                              <p className="mt-1 text-[16px] leading-[24px] text-white lg:text-[18px]">
                                {s.small}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Container>
                </section>
      </div>

      <CtaPanel title={cta.title} text={cta.text} label={cta.label} />
    </main>
  );
}
