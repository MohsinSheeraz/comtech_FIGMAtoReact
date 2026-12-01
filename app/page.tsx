import Link from "next/link";
import { Hero } from "@/components/Hero";
import { PageGlows } from "@/components/Glow";
import { Stats } from "@/components/Stats";
import { CtaPanel } from "@/components/CtaPanel";
import { services } from "@/lib/services";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { PartnerSlider } from "@/components/PartnerSlider";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/", {
    alternates: {
      canonical: "https://comtech.net.pk/",
    },
    openGraph: {
      type: "website",
      url: "https://comtech.net.pk/",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "Comtech Associates IT solutions across Pakistan",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      images: ["/opengraph-image"],
    },
  });
}

const reasons = [
  {
    title: "One accountable infrastructure partner",
    text: "Networking, security, infrastructure, and software work together under one team.",
  },
  {
    title: "Support beyond deployment",
    text: "After-sales support, extended warranty programs, and managed services keep Comtech involved after go-live.",
  },
  {
    title: "Certified technology expertise",
    text: "Comtech works with Cisco, Fortinet, Huawei, Dell, HPE, Kaspersky, and other technology partners.",
  },
  {
    title: "Experience across Pakistan",
    text: "Over a decade of enterprise IT work across Karachi, Islamabad, Lahore, and Quetta.",
  },
];

const industries = [
  { title: "Banking & Financial Services", slug: "banking" },
  { title: "Telecommunications", slug: "telecom" },
  { title: "Healthcare", slug: "healthcare" },
  { title: "Government & Public Sector", slug: "government" },
  { title: "Enterprise", slug: "enterprise" },
];

export default function Home() {
  return (
    <main>
      <PageGlows />
      <Hero
        pill="15 Technology Partners"
        small="Pakistan's Trusted IT Solutions Provider for"
        title={
          <>
            Networking, Cybersecurity, AI
            <br />
            &amp; Data Centers
          </>
        }
        text=""
        primary="Connect with Us"
        secondary="Explore our Services"
        globe
        logos={false}
      />

      <section className="wrap mt-8!">
        <h2 className="h2-lead mb-5 text-center text-[34px] font-medium leading-[42px] tracking-tighter sm:text-[46px] sm:leading-[54px]">
          A Decade of Building Pakistan&apos;s Digital Backbone
        </h2>
        <Stats />
      </section>

      <section className="wrap sec">
        <div className="mx-auto max-w-[1050px]">
          <div className="mb-6 text-center">
            <h2 className="text-[30px] font-medium leading-[38px] tracking-tighter sm:text-[40px] sm:leading-[48px]">
              IT that works as one system
            </h2>
            <p className="mx-auto mt-3 max-w-[720px] text-[16px] leading-[26px] tracking-tight text-white/75 sm:text-[18px] sm:leading-[29px]">
              Comtech designs, secures, and supports the infrastructure
              Pakistan&apos;s organisations depend on. Explore a service for
              the details.
            </p>
          </div>
          <nav
            aria-label="Comtech services"
            className="divide-y divide-white/10 border-y border-white/10"
          >
            {services.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="group flex min-h-16 items-center justify-between gap-4 py-4 text-[18px] font-medium leading-6 tracking-tight transition-colors hover:text-[#b79cff] sm:text-[20px]"
              >
                <span>{service.t}</span>
                <span
                  aria-hidden="true"
                  className="text-[22px] text-[#b79cff] transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="wrap sec">
        <div className="mx-auto grid max-w-[1050px] gap-12 min-[900px]:grid-cols-2 min-[900px]:gap-16">
          <div>
            <h2 className="text-[30px] font-medium leading-[38px] tracking-tighter sm:text-[40px] sm:leading-[48px]">
              Why organisations choose Comtech
            </h2>
            <div className="mt-5 divide-y divide-white/10 border-y border-white/10">
              {reasons.map((reason) => (
                <details key={reason.title} className="group py-4">
                  <summary className="cursor-pointer list-none pr-6 text-[18px] font-medium leading-7 tracking-tight marker:hidden [&::-webkit-details-marker]:hidden">
                    <span className="mr-3 text-[#b79cff]" aria-hidden="true">
                      +
                    </span>
                    {reason.title}
                  </summary>
                  <p className="mt-3 pl-7 text-[16px] leading-[26px] tracking-tight text-white/75">
                    {reason.text}
                  </p>
                </details>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-[30px] font-medium leading-[38px] tracking-tighter sm:text-[40px] sm:leading-[48px]">
              Industries we support
            </h2>
            <div className="mt-5 divide-y divide-white/10 border-y border-white/10">
              {industries.map((industry) => (
                <details key={industry.slug} className="group py-4">
                  <summary className="cursor-pointer list-none pr-6 text-[18px] font-medium leading-7 tracking-tight marker:hidden [&::-webkit-details-marker]:hidden">
                    <span className="mr-3 text-[#b79cff]" aria-hidden="true">
                      +
                    </span>
                    {industry.title}
                  </summary>
                  <p className="mt-3 pl-7 text-[16px] leading-[26px] tracking-tight text-white/75">
                    Explore Comtech&apos;s IT services and infrastructure
                    experience for {industry.title.toLowerCase()}.
                  </p>
                  <Link
                    href={`/industries/${industry.slug}`}
                    className="mt-3 ml-7 inline-block text-[15px] font-medium text-[#b79cff] underline underline-offset-4 hover:text-white"
                  >
                    Explore {industry.title}
                  </Link>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="partners" className="panel pan-b-new">
        <div className="wrap">
          <h2 className="h2 text-center">
            Backed by the Brands the World Trusts
          </h2>
        </div>
        <PartnerSlider />
        <div className="wrap">
          <TestimonialCarousel />
        </div>
      </section>

      <CtaPanel
        title="Ready to Strengthen Your IT Infrastructure?"
        text="Talk with Comtech about networking, cybersecurity, or infrastructure support for your organisation."
        label="Get in Touch"
      />
    </main>
  );
}
