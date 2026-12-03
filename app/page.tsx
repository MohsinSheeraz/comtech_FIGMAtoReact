import Image from "next/image";
import Link from "next/link";
import { Btn } from "@/components/Button";
import { Hero } from "@/components/Hero";
import { PageGlows } from "@/components/Glow";
import { SecHead } from "@/components/SecHead";
import { Stats } from "@/components/Stats";
import { CtaPanel } from "@/components/CtaPanel";
import { CeoQuote } from "@/components/CeoQuote";
import { ServiceCard, StatementCard } from "@/components/ServiceCard";
import { services } from "@/lib/services";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { PartnerSlider } from "@/components/PartnerSlider";
import { TechnologySection } from "@/components/TechnologySection";
import { PinnedStory } from "@/components/Pinnedstory";
import { Reveal } from "@/components/Reveal";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import {
  FaCloud,
  FaCogs,
  FaCode,
  FaNetworkWired,
  FaShieldAlt,
} from "react-icons/fa";
import type { IconType } from "react-icons";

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
    text: "After-sales support, extended warranty programs, and managed services keep Comtech Associates involved after go-live.",
  },
  {
    title: "Certified technology expertise",
    text: "Comtech Associates works with Cisco, Fortinet, Huawei, Dell, HPE, Kaspersky, and other technology partners.",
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

const why: [string, string][] = [
  [
    "One Partner, Not Five Vendors",
    "Networking, security, infrastructure, and software work together under one accountable team, not across vendors who point fingers when something breaks.",
  ],
  [
    "Compliance-Aligned by Design",
    "Our security and infrastructure practices align with ISO 27001, PCI DSS, HIPAA, and GDPR standards, built for regulated industries like banking and healthcare.",
  ],
  [
    "We Stay After Go-Live",
    "Deployment is the beginning, not the finish line. Our after-sales support, extended warranty programs, and managed services keep us involved after launch.",
  ],
  [
    "Built for Pakistan's Business Reality",
    "Over a decade of experience with enterprise IT across Karachi, Islamabad, Lahore, and Quetta.",
  ],
  [
    "A 24/7 Security Operations Center",
    "Round-the-clock monitoring and threat response, so security doesn't clock out when your office does.",
  ],
  [
    "A Decade of Proof 1000+",
    "Projects delivered across banking, telecom, healthcare, government, and industry for clients who can't afford infrastructure failure.",
  ],
  [
    "Certified Where It Counts",
    "Cisco, Fortinet, Huawei, Dell, HPE, and Kaspersky, among others, have confirmed technology partnerships.",
  ],
];

const fullIndustries: [string, string][] = [
  [
    "Banking & Financial Services",
    "Network, security, and infrastructure services built for institutions where uptime and compliance aren't optional.",
  ],
  [
    "Telecommunications",
    "Carrier-grade networking and infrastructure support for operators who can't afford a dropped connection.",
  ],
  [
    "Healthcare",
    "Compliant, always-on systems that protect patient data and keep critical care operations running without interruption.",
  ],
  [
    "Government & Public Sector",
    "Secure, standards-aligned infrastructure built for the scale and accountability public sector operations demand.",
  ],
  [
    "Education",
    "Reliable, campus-wide connectivity and IT support that keeps classrooms, labs, and administration running smoothly.",
  ],
  [
    "Retail & E-commerce",
    "Connected, secure infrastructure across multiple locations, so operations stay consistent.",
  ],
];

const driveImages = [
  {
    src: "/images/whatDriveus1.webp",
    alt: "Colleagues collaborating around a laptop",
  },
  {
    src: "/images/whatDriveus2.webp",
    alt: "Colleagues discussing a project around a laptop",
  },
  {
    src: "/images/whatDriveus3.webp",
    alt: "A team reviewing charts and business reports",
  },
  {
    src: "/images/whatDriveus4.webp",
    alt: "Colleagues planning together at a table",
  },
  {
    src: "/images/whatDriveus5.webp",
    alt: "A digital security lock protecting network equipment",
  },
  {
    src: "/images/whatDriveus6.webp",
    alt: "Colleagues working together at a computer",
  },
];

const serviceIcons: Record<string, IconType> = {
  "/services/network-support": FaNetworkWired,
  "/services/cyber-security": FaShieldAlt,
  "/services/data-center": FaCloud,
  "/services/custom-software-development": FaCode,
  "/services/managed-it-services": FaCogs,
};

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
      />

      <section className="wrap mt-8!">
        <h2 className="h2-lead mb-5 text-center text-[34px] font-medium leading-[42px] tracking-tighter sm:text-[46px] sm:leading-[54px]">
          A Decade of Building Pakistan&apos;s Digital Backbone
        </h2>
        <Stats />
      </section>

      <section className="wrap sec hidden md:block">
        <div className="split">
          <div className="card big">
            <h2 className="h2 tracking-tighter!">
              We’re Not Just an IT Vendor
            </h2>
            <h2 className="h2 -mt-2 gt tracking-tighter!">
              We’re Your Infrastructure Partner
            </h2>
            <span className="bar" />
            <p className="text-[18px]! leading-[31px]! tracking-tighter!">
              Every business today runs on its network, the invisible layer of
              switches, servers, firewalls, and connections that decide whether
              your operations move at the speed of your ambition or grind to a
              halt at the worst possible moment. Comtech Associates has spent
              over a decade building that layer for some of Pakistan&apos;s most
              demanding organizations. We are a full-spectrum IT solutions
              company specializing in enterprise networking, system
              integration, managed cybersecurity, IT infrastructure, and
              custom software development, engineered as one connected
              ecosystem built around how your business operates.
            </p>
            <div className="row" style={{ marginTop: 30 }}>
              <Btn href="/contact-us">Connect with Us</Btn>
              <Btn v="o" href="/services">
                Explore our Services
              </Btn>
            </div>
          </div>
          <div className="side">
            <div className="purple flex items-center justify-center p-10! text-3xl! md:px-13! md:py-16! md:text-auto!">
              IT infrastructure isn&apos;t five separate problems; it&apos;s one
              system.
            </div>
            <Image
              src="/images/Hand_shake_two.webp"
              alt="Two business professionals shaking hands in front of network screens"
              width={490}
              height={323}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        </div>
      </section>

      <section className="wrap sec md:hidden">
        <div className="mx-auto max-w-[1050px]">
          <div className="mb-6 text-center">
            <h2 className="text-[30px] font-medium leading-[38px] tracking-tighter sm:text-[40px] sm:leading-[48px]">
              What We Do
            </h2>
            <p className="mx-auto mt-3 max-w-[720px] text-[16px] leading-[26px] tracking-tight text-white/75 sm:text-[18px] sm:leading-[29px]">
              Five connected services to keep your organization running.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {services.map((service, index) => {
              const Icon = serviceIcons[service.href];
              return (
                <article
                  key={service.href}
                  className={`card gborder-new bg-transparent! p-4! ${
                    index === services.length - 1 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#7950e2]/15 text-[#b79cff]">
                      <Icon aria-hidden="true" size={20} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[16px] font-semibold leading-5 tracking-tight">
                        {service.t}
                      </h3>
                      <p className="mt-1 line-clamp-1 text-[14px] leading-5 text-white/70">
                        {service.summary}
                      </p>
                      <Link
                        href={service.href}
                        aria-label={`Explore ${service.t} services`}
                        className="mt-2 inline-flex items-center gap-1 text-[14px] font-medium text-[#b79cff] transition-colors hover:text-white"
                      >
                        Explore service
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="panel pan-a mb-40! hidden md:block">
        <div className="wrap">
          <SecHead
            title="What We Do"
            sub="We work across five connected disciplines because modern IT infrastructure isn't separate problems, it's one system."
            cta
          />
          <div className="g3">
            {services.map((service) => (
              <ServiceCard
                className="gborder-new bg-transparent!"
                key={service.t}
                {...service}
              />
            ))}
            <StatementCard />
          </div>
          <SecHead
            className="mt-16 min-[1101px]:mt-40"
            title="What Drives Us"
            sub="The purpose behind every network we build, every system we secure, and every partnership we keep."
            cta
          />
          <div className="mx-auto mb-10 flex w-full max-w-[1230px] items-center overflow-visible min-[1101px]:mb-20">
            {driveImages.map(({ src, alt }, index) => (
              <div
                key={src}
                className={`w-[20.83%] shrink-0 transition-transform duration-300 ease-out hover:-translate-y-3 ${index ? "-ml-[5%]" : ""} ${index === 0 || index === 5 ? "translate-y-6" : index === 1 || index === 4 ? "translate-y-2" : ""}`}
              >
                <Image
                  className="h-auto w-full"
                  src={src}
                  alt={alt}
                  width={276}
                  height={276}
                />
              </div>
            ))}
          </div>
          <div className="mv mb-10">
            <div>
              <h2>Mission</h2>
              <p className="mt-10">
                We deliver reliable networking, security, and IT solutions by
                integrating technical expertise, innovation, and exceptional
                service to build lasting partnerships and enable sustainable
                business growth.
              </p>
            </div>
            <i className="gborder-new w-[0.5px]" />
            <div className="min-[1101px]:pl-10">
              <h2>Vision</h2>
              <p className="mt-10">
                To be a trusted leader in network and IT solutions, enabling
                digital transformation through innovative, secure, and scalable
                technologies that empower business growth and long-term
                success.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="hidden md:block">
        <TechnologySection />
      </div>

      <div className="hidden md:block">
        <PinnedStory
          glow={
            <div
              aria-hidden
              className="pointer-events-none absolute -right-[25%] top-0 -z-10 h-[1100px] w-[1100px] rounded-full blur-[110px] max-[1100px]:hidden"
              style={{
                background:
                  "radial-gradient(circle at center, rgba(40,80,255,0.7) 0%, rgba(40,80,255,0.4) 30%, rgba(40,80,255,0.12) 55%, transparent 75%)",
              }}
            />
          }
          head={
            <>
              <Reveal
                as="h2"
                className="h2 text-[46px]! leading-[54px]! tracking-tighter!"
              >
                Why Businesses Choose Comtech Associates as Their Enterprise IT Solutions
                Provider
              </Reveal>
              <Btn v="p" href="/contact-us">
                Get in touch
              </Btn>
            </>
          }
          cards={why.map(([title, text], index) => (
            <div className="card" key={title}>
              <div className={`in gborder-new ${index === 0 ? "gborder-new" : ""}`}>
                <h3 className="h3 text-[26px] leading-[75px] tracking-tighter">
                  {title}
                </h3>
                <p className="text-[18px] leading-[31px] tracking-tighter">
                  {text}
                </p>
                <Btn href="/contact-us">Connect with Us</Btn>
              </div>
            </div>
          ))}
          media={
            <Reveal as="div" className="card why-media" delay={0.15}>
              <Image
                src="/images/Section_Business_Enterprise.webp"
                alt="Business professionals meeting beneath a connected globe graphic"
                width={652}
                height={641}
              />
            </Reveal>
          }
        />
      </div>

      <section className="wrap sec mt-40 hidden md:block">
        <SecHead
          className="cta-spaced"
          title={
            <>
              Trusted Across Pakistan&apos;s Most Regulated &amp;
              <br />
              Demanding Sectors
            </>
          }
          cta
        />
        <div className="card ind">
          <div className="g3">
            {fullIndustries.map(([title, text], index) => (
              <div
                className={`gborder-new card ${index === 0 ? "f" : ""}`}
                key={title}
              >
                <h3 className="h3">{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="hidden md:block">
        <CeoQuote title="A Message from Our CEO" />
      </div>

      <section className="wrap sec md:hidden">
        <div className="mx-auto grid max-w-[1050px] gap-12 min-[900px]:grid-cols-2 min-[900px]:gap-16">
          <div>
            <h2 className="text-[30px] font-medium leading-[38px] tracking-tighter sm:text-[40px] sm:leading-[48px]">
              Why organisations choose Comtech Associates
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
                    Explore Comtech Associates&apos; IT services and infrastructure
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
        text="Talk with Comtech Associates about networking, cybersecurity, or infrastructure support for your organisation."
        label="Get in Touch"
      />
    </main>
  );
}
