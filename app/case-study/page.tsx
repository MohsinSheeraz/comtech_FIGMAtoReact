import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import { Btn } from "@/components/Button";
import { CtaPanel } from "@/components/CtaPanel";
import { CaseStudyExplorer } from "@/components/CaseStudyExplorer";
import { Hero } from "@/components/Hero";
import { PageGlows } from "@/components/Glow";
import { Stats } from "@/components/Stats";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/case-study", {
    alternates: { canonical: "https://comtech.net.pk/case-study" },
  });
}

// const testimonials = [
//   {
//     quote:
//       "Working with the team was a great experience. Their networking solutions improved our connectivity, strengthened our infrastructure, and helped us achieve a more reliable and secure network environment.",
//     name: "John Kendy",
//     role: "IT Infrastructure Manager, Tech Core Solutions",
//   },
//   {
//     quote:
//       "Working with the team was a great experience. Their networking solutions improved our connectivity, strengthened our infrastructure, and helped us achieve a more reliable and secure network environment.",
//     name: "John Kendy",
//     role: "IT Infrastructure Manager, Tech Core Solutions",
//   },
// ];

/* ---------- page ---------- */

export default function CaseStudies() {
  return (
    <main>
      <PageGlows variant="inner" />

      <Hero
        logos={false}
        eyebrow="Case Studies"
        title={
          <>
            Enterprise Infrastructure,
            <br />
            Delivered and Proven
          </>
        }
        text="Comtech Associates designs, deploys and supports the network, security and data center infrastructure that banks and large organizations depend on. These projects show how we work: understand the requirement, design the right architecture, and prove that it performs."
        primary="Explore Our Projects"
        primaryHref="#featured-projects"
        secondary="Let's Connect"
        secondaryHref="/contact-us"
      />

      <Stats
        interactive
        items={[
          ["1000+", "Projects Delivered"],
          ["15", "Technology Partners"],
          ["6", "Sectors Served"],
        ]}
      />

      <CaseStudyExplorer />

      {/* client voice */}
      {/* <section className="wrap sec mt-16!">
        <SecHead
          title="Our Satisfied Clients"
          sub="A selection of further deployments across sectors. Each strip links to its own case study once approved."
        />
        <div className="grid gap-8 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <GlowCard key={i} className="h-full">
              <p className="text-[20px] leading-[32px] tracking-tight text-white lg:text-[24px] lg:leading-[38px]">
                “{t.quote}”
              </p>
              <Underline className="mt-8" />
              <p className="mt-6 text-[20px] font-medium text-white lg:text-[24px]">
                {t.name}
              </p>
              <p className="mt-1 text-[18px] text-[#c4adff] lg:text-[20px]">
                {t.role}
              </p>
            </GlowCard>
          ))}
        </div>
      </section> */}
      <CtaPanel
        title="Next-Generation Network Infrastructure"
        text="Networking is the foundation of modern communication, connecting computers, servers, and devices to share information efficiently. From small office networks to large enterprise infrastructures, reliable networking ensures seamless connectivity, enhanced security, and better performance."
        label="Request a Campus IT Assessment"
      />
    </main>
  );
}
