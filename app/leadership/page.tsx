import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import Image from "next/image";
import { CtaPanel } from "@/components/CtaPanel";
import { PageGlows } from "@/components/Glow";
import { Hero } from "@/components/Hero";
import { FaLinkedinIn } from "react-icons/fa";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/leadership", {
    alternates: { canonical: "https://comtech.net.pk/leadership" },
  });
}

const frameBg =
  "linear-gradient(180deg, transparent 8.06%, rgba(69, 22, 187, 0.42) 43.03%, #040404 80.62%)";

type Person = {
  name: string;
  role: string;
  bio: string;
  linkedin?: string;
  img: string;
  w: number;
  h: number;
  text: string;
  pic: string;
};

// rows are 12px high on desktop: [row-start, row-span] per card, copied from the Figma stagger
const people: Person[] = [
  {
    name: "Muhammad Farooq Zaheer",
    role: "CEO, Comtech Associates",
    bio: "Leads Comtech Associates’ strategic direction and overall business operations. Represents Comtech Associates at major vendor and industry events, including Cisco Partner Summit 2026, and has overseen milestone deployments including the BankIslami Cisco ACI rollout and disaster recovery network migration.",
    linkedin: "https://www.linkedin.com/in/farooqzaheer/",
    img: "/images/Muhammad_Farooq_Zaheer.webp",
    w: 699,
    h: 659,
    text: "min-[1101px]:col-start-1 min-[1101px]:row-start-1 min-[1101px]:row-span-[45]",
    pic: "min-[1101px]:col-start-2 min-[1101px]:row-start-1 min-[1101px]:row-span-[55]",
  },
  {
    name: "Rehan Shaikh",
    role: "Director Sales, Pakistan & UAE",
    bio: "Drives sales growth, business development and customer relationships across Pakistan and the UAE. Represents Comtech Associates at major industry events, including ITCN Asia, and leads the sales relationships behind engagements such as the Karakoram Bank SD-WAN deployment.",
    linkedin: "https://www.linkedin.com/in/rehanshaikh02/",
    img: "/images/Rehan_Shaikh.webp",
    w: 1024,
    h: 1536,
    text: "min-[1101px]:col-start-2 min-[1101px]:row-start-[59] min-[1101px]:row-span-[43]",
    pic: "min-[1101px]:col-start-1 min-[1101px]:row-start-[49] min-[1101px]:row-span-[62]",
  },
  {
    name: "Abdul Rehman Zaheer",
    role: "Director",
    bio: "Supports strategic business operations and organizational growth at Comtech Associates, working alongside the leadership team to align day-to-day execution with the company's long-term direction.",
    img: "/images/Abdul_Rehman_Zaheer.webp",
    w: 699,
    h: 687,
    text: "min-[1101px]:col-start-1 min-[1101px]:row-start-[114] min-[1101px]:row-span-[48]",
    pic: "min-[1101px]:col-start-2 min-[1101px]:row-start-[105] min-[1101px]:row-span-[57]",
  },
];

// DOM order interleaves text + photo per person (right order for mobile); desktop placement comes from the classes above.
const cards = people.flatMap((p, i) => {
  const photoFirst = i === 1;
  const text = { kind: "text" as const, p, cls: p.text };
  const pic = { kind: "pic" as const, p, cls: p.pic };
  return photoFirst ? [pic, text] : [text, pic];
});

export default function Leadership() {
  return (
    <main>
      <PageGlows variant="inner" />
      <Hero
        className="p-40! mt-14!"
        title={
          <>
            Leadership at Comtech Associates
          </>
        }
        text="Meet the team leading our mission to deliver secure, reliable and future-ready technology solutions for organizations worldwide."
        primary="Request an IT Assessment"
        secondary=""
      />

      <div
        className="relative isolate mx-auto mt-10 w-[94%] max-w-[1764px] rounded-[40px] py-10"
        style={{ background: frameBg }}
      >
        <section className="wrap">
          <div className="grid gap-6 min-[1101px]:grid-cols-2 min-[1101px]:gap-x-[28px] min-[1101px]:gap-y-0 min-[1101px]:[grid-template-rows:repeat(161,12px)]">
            {cards.map(({ kind, p, cls }) =>
              kind === "text" ? (
                <div
                  key={`${p.name}-t`}
                  className={`flex flex-col justify-center rounded-[40px]  bg-gradient-to-r from-[#07050f] to-transparent px-8 py-10 min-[1101px]:px-16 min-[1101px]:py-10 ${cls}`}
                >
                  <h2 className="text-[34px] font-medium leading-[44px] tracking-tighter min-[1101px]:text-[46px] min-[1101px]:leading-[54px]">
                    {p.name}
                  </h2>
                  <p className="mt-3 text-[20px] leading-[30px] tracking-tighter text-white/40 min-[1101px]:text-[24px]">
                    {p.role}
                  </p>
                  <span className="bar mt-8!" />
                  <p className="max-w-[560px] text-[18px] leading-[31px] tracking-tighter">
                    {p.bio}
                  </p>
                </div>
              ) : (
                <div
                  key={`${p.name}-i`}
                  className={`relative min-h-[420px] overflow-hidden rounded-[40px] ${cls}`}
                >
                  <Image
                    src={p.img}
                    alt={`${p.name}, ${p.role}`}
                    width={p.w}
                    height={p.h}
                    sizes="(min-width: 1101px) 700px, 100vw"
                    className="absolute inset-x-0 bottom-0 mx-auto h-[92%] w-auto max-w-full object-contain object-bottom"
                  />
                  {p.linkedin && (
                    <a
                      href={p.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${p.name} on LinkedIn`}
                      className="group absolute left-4 top-[22%] z-10 flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a88aff] sm:left-6"
                    >
                      <span className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/85 px-4 py-3 text-[15px] font-medium text-white transition-colors group-hover:bg-[#0a66c2]">
                        <FaLinkedinIn size={18} aria-hidden="true" />
                        LinkedIn
                      </span>
                      {/* single connector line from the label towards the person */}
                      <span aria-hidden className="h-px w-[14vw] max-w-[150px] bg-white/60" />
                      <span aria-hidden className="size-[6px] rounded-full bg-white/80" />
                    </a>
                  )}
                </div>
              ),
            )}
          </div>
        </section>
      </div>

      <CtaPanel
        title="Work With the Team Behind Comtech Associates"
        text="Talk to our leadership team about your networking, security and infrastructure priorities. We will listen first and recommend only what fits."
        label="Work With Our Team"
      />
    </main>
  );
}
