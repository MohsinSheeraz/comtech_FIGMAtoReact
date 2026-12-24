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
    bio: "Leads Comtech Associates’ strategic direction and overall business operations. Represents Comtech Associates at major vendor and industry events, including Cisco Partner Summit 2026, and oversees enterprise technology deployments across the organization.",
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
        className="relative isolate mx-auto mt-10 mb-10 w-[94%] max-w-[1764px] rounded-[40px] pt-10 pb-[59px] max-sm:mt-0 max-sm:pt-7 max-sm:pb-0 max-sm:mb-16"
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
                      className="group absolute bottom-[14%] left-4 z-10 flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a88aff] sm:left-6"
                    >
                      <span className="flex items-center gap-3 rounded-full border border-white/15 bg-[#0b0618]/80 py-1.5 pl-1.5 pr-4 text-[15px] font-medium text-white shadow-[0_10px_28px_rgba(0,0,0,0.5)] backdrop-blur-md transition duration-300 group-hover:-translate-y-0.5 group-hover:border-[#0a66c2] group-hover:bg-[#0a66c2] group-hover:shadow-[0_12px_32px_rgba(10,102,194,0.45)]">
                        <span className="grid size-9 place-items-center rounded-full bg-[#0a66c2] transition-colors duration-300 group-hover:bg-white group-hover:text-[#0a66c2]">
                          <FaLinkedinIn size={16} aria-hidden="true" />
                        </span>
                        LinkedIn
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden
                          className="text-white/60 transition duration-300 group-hover:-translate-y-px group-hover:translate-x-px group-hover:text-white"
                        >
                          <path d="M3 11 11 3M5 3h6v6" />
                        </svg>
                      </span>
                      {/* connector: runs from the button to a point on the lower part of the person */}
                      <span
                        aria-hidden
                        className="h-px w-[12vw] max-w-[140px] bg-gradient-to-r from-white/15 to-white/80"
                      />
                      <span aria-hidden className="relative grid size-2 place-items-center">
                        <span className="absolute size-full rounded-full bg-white/70 motion-safe:animate-ping" />
                        <span className="relative size-[7px] rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.9)]" />
                      </span>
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
