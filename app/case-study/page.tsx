import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import { Btn } from "@/components/Button";
import { CtaPanel } from "@/components/CtaPanel";
import { Hero } from "@/components/Hero";
import { PageGlows } from "@/components/Glow";
import { SecHead } from "@/components/SecHead";
import { Stats } from "@/components/Stats";
import { GlowCard, Underline } from "@/components/PartnersUI";
import { Tag } from "@/components/CaseStudyDetail";
import Link from "next/link";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/case-study", {
    alternates: { canonical: "https://comtech.net.pk/case-study" },
  });
}

const SHOW_PLACEHOLDERS = false;

const frameBg =
  "linear-gradient(180deg, transparent 8.06%, rgba(69, 22, 187, 0.42) 43.03%, #040404 80.62%)";

const bandB =
  "linear-gradient(179.11deg, rgba(4, 4, 4, 0) 10.61%, rgba(69, 22, 187, 0.36) 53.31%, rgba(4, 4, 4, 0) 99.23%)";


const CaseStudyCard = ({
  slug,
  tags,
  client,
  title,
  summary,
}: {
  slug: string;
  tags: string[];
  client: string;
  title: string;
  summary: string;
}) => (
  <Link
    href={`/case-study/${slug}`}
    aria-label={`Read the case study: ${client}`}
    className="group block"
  >
    <GlowCard className="h-full transition duration-300 group-hover:-translate-y-1">
      <div className="flex flex-wrap gap-2">
        {tags.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>
      <p className="mt-7 text-[16px] tracking-wide text-[#c4adff]">{client}</p>
      <h3 className="mt-2 text-[30px] font-normal leading-[38px] tracking-tighter text-white lg:text-[36px] lg:leading-[44px]">
        {title}
      </h3>
      <Underline className="mt-5" />
      <p className="mt-5 max-w-[860px] text-[18px] leading-[31px] text-white">
        {summary}
      </p>
      <span className="btn o mt-7 w-fit">Read the Case Study →</span>
    </GlowCard>
  </Link>
);

/* ---------- page ---------- */

export default function CaseStudies() {
  return (
    <main>
      <PageGlows variant="inner" />

      <Hero
        logos={false}
        eyebrow="Case Studies"
        title="Enterprise Infrastructure, Delivered and Proven"
        text="Comtech Associates designs, deploys and supports the network, security and data center infrastructure that banks and large organizations depend on. These projects show how we work: understand the requirement, design the right architecture, and prove that it performs."
        primary="Explore Our Projects"
        primaryHref="#featured-projects"
      />

      <Stats
        interactive
        items={[
          ["1000+", "Projects Delivered"],
          ["15", "Technology Partners"],
          ["6", "Sectors Served"],
        ]}
      />

      {/* gradient frame: featured case studies */}
      <div
        className="relative isolate mx-auto mt-16 w-[94%] max-w-[1764px] rounded-[40px] pb-16"
        style={{ background: frameBg }}
      >
        <section id="featured-projects" className="wrap sec scroll-mt-28">
          <SecHead
            eyebrow="FEATURED CASE STUDIES"
            title="Featured Projects"
            sub="Each card opens to the full case study. Select a card to read the requirement, what we delivered and the outcome."
          />

         <div className="grid grid-cols-2 gap-8 [&>:last-child:nth-child(odd)]:col-span-2 [&>:last-child:nth-child(odd)]:mx-auto [&>:last-child:nth-child(odd)]:w-[calc(50%-1rem)]">
  <CaseStudyCard
    slug="bankislami"
    tags={["BANKING", "CISCO ACI", "DISASTER RECOVERY"]}
    client="BankIslami Pakistan Limited"
    title="A Disaster Recovery Network Proven in a Live Drill"
    summary="A disaster recovery site is only worth what it delivers on the day it is needed. Comtech Associates rebuilt the network behind BankIslami’s DR site on Cisco ACI, then proved it in a drill."
  />
  <CaseStudyCard
    slug="samba-bank"
    tags={["BANKING", "SD-WAN", "NATIONWIDE CONNECTIVITY"]}
    client="Samba Bank"
    title="One Network for ATMs Across the Country"
    summary="ATMs at petrol pumps across Pakistan have to behave like a single network. Comtech Associates connected them on a Pan-Pakistan SD-WAN built for reliability and central control."
  />
  <CaseStudyCard
    slug="karwan-e-hayat"
    tags={["NETWORK INFRASTRUCTURE", "AFTER-SALES SUPPORT"]}
    client="Karwan-e-Hayat"
    title="From an Empty Facility to a Working Network"
    summary="Comtech Associates took Karwan-e-Hayat from a bare facility to a complete, working network, and stayed on as its support partner."
  />
</div>
        </section>
      </div>

      {SHOW_PLACEHOLDERS && (
        <>
          {/* More client projects (strips) */}
          <section className="wrap sec mt-16!">
            <SecHead
              eyebrow="MORE PROJECTS"
              title="More Client Projects"
              sub="A selection of further deployments across sectors. Each strip links to its own case study once approved."
            />
            <div className="flex flex-col gap-4">
              {[
                "BANKING & FINANCIAL SERVICES",
                "EDUCATION",
                "HEALTHCARE",
                "ENTERPRISE & INDUSTRY",
              ].map((sector) => (
                <article
                  key={sector}
                  className="group grid items-center gap-4 rounded-[26px] border border-white/10 bg-[#0b0a0f]/85 p-6 transition duration-300 hover:border-[#7950e2]/60 md:grid-cols-[220px_1fr_auto] md:gap-8 sm:p-8"
                >
                  <Tag>{sector}</Tag>
                  <div>
                    <h3 className="text-[22px] font-medium leading-[30px] text-white">
                      [Client name]
                      <span className="block text-[18px] font-normal text-white/80">
                        [Project title]
                      </span>
                    </h3>
                    <p className="mt-2 text-[16px] leading-[27px] text-white/70">
                      [One line on what was delivered and why it mattered.]
                    </p>
                  </div>
                  <Btn v="o" href="#">
                    Read More
                  </Btn>
                </article>
              ))}
            </div>
          </section>

          {/* Featured project banner */}
          <section className="wrap sec mt-16!">
            <div className="card gborder-new px-6 py-12 text-center sm:px-12 sm:py-16">
              <SecHead
                eyebrow="FEATURED PROJECT"
                title="[Headline result or project name]"
                sub="[Two lines: the client’s challenge and the outcome. Use a project photograph or an approved client logo.]"
              />
              <Btn href="#">View Project</Btn>
            </div>
          </section>

          {/* Client voice */}
          <section className="wrap sec mt-16!">
            <div
              className="mx-auto max-w-[1000px] rounded-[40px] px-6 py-12 text-center sm:px-12"
              style={{ background: bandB }}
            >
              <p className="text-[26px] font-light leading-[38px] tracking-tighter text-white sm:text-[32px] sm:leading-[46px]">
                “[Client quote, approved in writing.]”
              </p>
              <p className="mt-6 text-[16px] text-[#c4adff]">
                [Name, title, organization]
              </p>
            </div>
          </section>
        </>
      )}

      <CtaPanel
        title="Planning a Similar Project?"
        text="Tell us about your requirements. Our team will outline the architecture, platforms and delivery approach that fit your environment."
        label="Discuss a Similar Project"
      />
    </main>
  );
}
