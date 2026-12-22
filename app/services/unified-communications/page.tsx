import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/page-seo";
import { Btn } from "@/components/Button";
import { CtaPanel } from "@/components/CtaPanel";
import { Glow, PageGlows } from "@/components/Glow";
import { Hero } from "@/components/Hero";
import { HowWeWork } from "@/components/HowWeWork";
import { SecHead } from "@/components/SecHead";
import { PinnedFaq } from "@/components/PinnedFaq";
import { Stats } from "@/components/Stats";
import { CardText, GlowCard } from "@/components/PartnersUI";
import {
  ucApproach,
  ucCta,
  ucDeliver,
  ucFaq,
  ucHero,
  ucPath,
  ucPlatforms,
  ucRelated,
  ucStats,
  ucWhy,
} from "@/lib/unifiedCommunicationsData";

// Meta title/description: edit in lib/seo-pages.ts. Page copy: lib/unifiedCommunicationsData.ts.
export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(ucPath);
}

const bandA =
  "linear-gradient(180deg, #040404 8.06%, rgba(var(--p-deep-rgb), 0.42) 43.03%, #040404 80.62%);";
const bandB =
  "linear-gradient(179.11deg, rgba(4, 4, 4, 0) 10.61%, rgba(var(--p-deep-rgb), 0.36) 53.31%, rgba(4, 4, 4, 0) 99.23%);";

const H2 = "text-[46px] font-medium leading-[54px] tracking-tighter";

export default function UnifiedCommunications() {
  return (
    <main>
      <PageGlows variant="inner" />
      <Hero
        className="p-40! mt-14!"
        eyebrow={ucHero.eyebrow}
        title={ucHero.title}
        text={ucHero.text}
        primary={ucHero.primary}
        primaryHref={ucHero.primaryHref}
      />

      <Stats className="mt-8" items={ucStats} interactive />

      <section className="sec relative">
        <div className="wrap">
          <SecHead
            eyebrow={ucDeliver.eyebrow}
            title={ucDeliver.title}
            sub={ucDeliver.sub}
          />
        </div>
        <div className="wrap grid gap-6 md:grid-cols-2 min-[1101px]:grid-cols-3">
          {ucDeliver.items.map(([title, text]) => (
            <GlowCard key={title} className="h-full">
              <CardText title={title} text={text} />
            </GlowCard>
          ))}
        </div>
      </section>

      <section className="wrap sec">
        <SecHead eyebrow={ucPlatforms.eyebrow} title={ucPlatforms.title} />
        <div className="grid gap-6 md:grid-cols-2">
          {ucPlatforms.items.map(([name, text, href]) => (
            <Link key={name} href={href} className="block h-full">
              <GlowCard className="h-full">
                <CardText title={name} text={text} />
              </GlowCard>
            </Link>
          ))}
        </div>
      </section>

      <div
        className="relative isolate mx-auto w-[94%] max-w-[1764px] rounded-[40px] pb-24"
        style={{ background: bandA }}
      >
        <section className="wrap sec mt-16">
          <SecHead eyebrow={ucApproach.eyebrow} title={ucApproach.title} />
          <HowWeWork steps={ucApproach.steps} compact />
        </section>
      </div>

      <div className="relative overflow-x-clip">
        <Glow
          className="top-[18%] -left-[260px] size-[760px]"
          color="rgba(30,64,255,.45)"
        />
        <Glow
          className="bottom-[2%] -right-[260px] size-[700px]"
          color="rgba(30,64,255,.4)"
        />
        <section className="wrap sec mt-24!">
          <SecHead eyebrow={ucWhy.eyebrow} title={ucWhy.title} />
          <div className="grid gap-6 md:grid-cols-2">
            {ucWhy.items.map(([title, text]) => (
              <GlowCard key={title} className="h-full">
                <CardText title={title} text={text} />
              </GlowCard>
            ))}
          </div>
        </section>
      </div>

      <div
        className="relative isolate mx-auto mt-16 w-[94%] max-w-[1764px] rounded-[40px] py-10"
        style={{ background: bandB }}
      >
        <section className="wrap sec">
          <PinnedFaq
            items={ucFaq.items}
            head={
              <>
                <h2 className={H2}>{ucFaq.title}</h2>
                <p className="mt-5">
                  Have questions? Our FAQ section has you covered with quick
                  answers to the most common inquiries.
                </p>
              </>
            }
          />
        </section>
      </div>

      <section className="wrap sec mt-16">
        <SecHead eyebrow={ucRelated.eyebrow} title={ucRelated.title} />
        <div className="grid gap-6 md:grid-cols-3">
          {ucRelated.items.map(([title, text, label, href]) => (
            <GlowCard key={title} className="flex h-full flex-col">
              <CardText title={title} text={text} />
              <div className="pt-8">
                <Btn href={href}>{label}</Btn>
              </div>
            </GlowCard>
          ))}
        </div>
      </section>

      <CtaPanel title={ucCta.title} text={ucCta.text} label={ucCta.label} />
    </main>
  );
}
