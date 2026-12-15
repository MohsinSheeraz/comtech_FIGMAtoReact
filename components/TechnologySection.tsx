import { TechLines } from "./TechLines";
import { DeferredGlobe } from "@/components/three/DeferredGlobe";
import { TechnologyCarousel } from "./TechnologyCarousel";

type Item = { t: string; s: string };

// order matches the client design: top to bottom
const left: Item[] = [
  { t: "Networking", s: "Campus & Branch Networks" },
  { t: "Computing / Data Center", s: "UCS, Intersight & Hybrid Cloud." },
  { t: "Cybersecurity", s: "Firewalls, Zero Trust & Endpoint Security." },
  { t: "Collaboration", s: "Webex, Conferencing & Contact Center." },
];
const right: Item[] = [
  { t: "Cisco IP Telephony", s: "VoIP & IP Phones." },
  { t: "Professional Services", s: "Consulting, Support & Implementation." },
  { t: "Cisco Meraki", s: "Cloud Networking & Security." },
  { t: "Cisco Wireless", s: "Access Points & Centralized Management" },
];

// Desktop sizes are in cqw so they match the line coordinates in TechLines.tsx:
// card 25cqw x 6.9cqw, gap 5cqw, inset 3.6cqw from each edge.
// the middle two cards bow outward (2.1cqw) to follow the ( ) lines in TechLines
const shiftL = ["", "min-[1101px]:-translate-x-[2.1cqw]", "min-[1101px]:-translate-x-[2.1cqw]", ""];
const shiftR = ["", "min-[1101px]:translate-x-[2.1cqw]", "min-[1101px]:translate-x-[2.1cqw]", ""];

function TechCard({ t, s, className = "" }: Item & { className?: string }) {
  return (
    <div
      className={`gborder-new flex w-full flex-col items-center justify-center rounded-xl bg-[#0a0a0c] px-4 py-4 text-center min-[1101px]:h-[6.9cqw] min-[1101px]:w-[25cqw] min-[1101px]:rounded-[0.95cqw] min-[1101px]:px-[1cqw] min-[1101px]:py-0 ${className}`}
    >
      <h3 className="text-[18px] font-medium leading-tight tracking-normal text-white min-[1101px]:whitespace-nowrap min-[1101px]:text-[1.6cqw]">
        {t}
      </h3>
      <p className="mt-1 text-[13px] leading-snug tracking-normal text-white/80 min-[1101px]:mt-[0.3cqw] min-[1101px]:text-[1.05cqw]">
        {s}
      </p>
    </div>
  );
}

export function TechnologySection() {
  return (
    <section className="wrap sec relative z-auto! py-20 min-[1101px]:py-10">
      <div className="relative z-20 mx-auto max-w-[760px] text-center">
        <h2 className="text-[32px] font-medium leading-[40px] tracking-tight text-white min-[1101px]:text-[42px] min-[1101px]:leading-[52px]">
          End-to-End Cisco Technology Solutions
        </h2>
        <p className="mx-auto mt-5 max-w-[680px] text-[15px] leading-[25px] tracking-normal text-white/85 min-[1101px]:text-[16px] min-[1101px]:leading-[26px]">
          From networking and cybersecurity to collaboration, cloud, data
          center, and managed services, we deliver integrated Cisco solutions
          that help organizations build secure, connected, and future-ready IT
          environments.
        </p>
      </div>

      {/* stage = 1262 x 570 in TechLines; every size inside scales from it */}
      <div className="@container relative mx-auto mt-10 w-full max-w-[1300px] min-[1101px]:mt-4 min-[1101px]:aspect-[1062/480]">
        {/* sphere */}
        <div className="pointer-events-none absolute inset-0 hidden min-[1101px]:inset-auto min-[1101px]:left-[50%] min-[1101px]:top-0 min-[1101px]:block min-[1101px]:h-full min-[1101px]:w-[81%] min-[1101px]:-translate-x-1/2">
          <DeferredGlobe
            // fallbackSrc="/images/sphere-rotation-poster.webp"
            animatedSrc="/images/sphere-rotation-lite.webp"
            animateWhen="visible"
            className="absolute inset-0 h-full w-full mix-blend-screen select-none opacity-50 [mask-image:linear-gradient(to_right,transparent_0,#000_12%,#000_88%,transparent_100%),linear-gradient(to_bottom,transparent_0,#000_7%,#000_93%,transparent_100%)] min-[1101px]:opacity-100"
            sizes="(max-width: 1300px) 100vw, 1100px"
          />
        </div>

        <TechLines />

        {/* mobile / tablet: swipe row */}
        <div className="relative z-10 min-[1101px]:hidden">
          <TechnologyCarousel slideCount={left.length + right.length}>
            {[...left, ...right].map((card, index) => (
              <div
                key={card.t}
                data-tech-slide
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${left.length + right.length}`}
                className="h-[120px] w-[calc(100vw-4rem)] max-w-[460px] shrink-0 snap-center"
              >
                <TechCard {...card} className="h-full" />
              </div>
            ))}
          </TechnologyCarousel>
        </div>

        {/* desktop: two stacks of 4, vertically centred, inset 3.8cqw */}
        <div className="relative z-10 hidden min-[1101px]:contents">
          <div className="absolute left-[3.6cqw] top-1/2 flex -translate-y-1/2 flex-col gap-[5cqw]">
            {left.map((c, i) => (
              <TechCard key={c.t} {...c} className={shiftL[i]} />
            ))}
          </div>
          <div className="absolute right-[3.6cqw] top-1/2 flex -translate-y-1/2 flex-col gap-[5cqw]">
            {right.map((c, i) => (
              <TechCard key={c.t} {...c} className={shiftR[i]} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}