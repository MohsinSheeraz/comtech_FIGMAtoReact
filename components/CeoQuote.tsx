import Image from "next/image";
import { FaLinkedinIn } from "react-icons/fa";
import { Btn } from "@/components/Button";
import { QuoteSlides } from "@/components/QuoteSlides";
import CEOBG from "@/public/images/ceobg.png";

const LEAD_QUOTE =
  "\u201CWe didn\u2019t start big; we started with belief. Every connection we built, every solution we delivered, came from the idea that technology should empower people.\u201D";

// CEO message from the About Us brief, shown one part at a time.
const CEO_MESSAGE = [
  { text: LEAD_QUOTE, lead: true },
  {
    text: "\u201CComtech Associates was founded on a simple conviction: organizations should not have to choose between capable technology and dependable service. Too often, a business invests in the right platforms and is left to integrate, secure and support them alone. We set out to be the partner that remains accountable for the whole outcome.\u201D",
  },
  {
    text: "\u201CThat conviction defines how we work. We listen before recommending, understand before proposing and solve before selling. Every engagement begins with our client\u2019s operations, risks and objectives, never with a product list.\u201D",
  },
  {
    text: "\u201CEnterprise technology problems rarely sit inside a single product. A bank\u2019s disaster recovery, a hospital\u2019s network availability and a telecom operator\u2019s branch connectivity each depend on networking, security, data center and support working as one. For that reason we bring leading technology partners together under one accountable team, and take every project through discovery, design, deployment, validation and ongoing management.\u201D",
  },
  {
    text: "\u201COur long-term goal is to be the technology partner that organizations rely on for years, not projects: supporting their digital transformation and sustainable growth through lasting relationships. Technical depth, accountability, integrity and respect for our clients\u2019 trust guide every decision we make.\u201D",
  },
  {
    text: "\u201CI remain closely involved with our customers and engineering teams, because leadership at Comtech Associates means being present where the work happens. To every organization that has trusted us, and to those considering us, my commitment is the same: we will earn your confidence through the quality of what we deliver.\u201D",
  },
];

export const CeoQuote = ({
  title,
  showLeadershipLink = false,
  wide = false,
  slides = false,
}: {
  title: string;
  showLeadershipLink?: boolean;
  wide?: boolean;
  /** rotate through the full CEO message instead of showing only the lead quote */
  slides?: boolean;
}) => (
  <section className="relative p-5">
    {/* purple glow: centered on the section's top-left corner, spills up behind the previous section */}
    <div
      aria-hidden
      className="pointer-events-none absolute"
      style={{
        top: -450,
        left: -450,
        width: 900,
        height: 900,
        background:
          "radial-gradient(circle at center, rgba(87,36,216,.6) 0%, rgba(87,36,216,.28) 38%, transparent 70%)",
      }}
    />

    <div
      className={`relative mx-auto flex flex-col items-center gap-10 py-16 max-md:py-3 ${
        wide
          ? "max-w-[1200px] min-[1200px]:min-h-[625px] min-[1200px]:flex-row min-[1200px]:items-center min-[1200px]:justify-center min-[1200px]:py-0"
          : "max-w-[1400px] md:min-h-[625px] md:flex-row md:items-center md:justify-between md:py-0 md:pl-[150px] md:pr-[127px]"
      }`}
    >
      {/* LEFT: text column */}
      <div
        className={`${wide ? `w-full ${slides ? "max-w-[660px]" : "max-w-[500px]"}` : ""} ${
          // slides change height, so pin the column to the top: the heading never moves
          slides ? "min-[1200px]:self-start min-[1200px]:pt-[64px]" : ""
        }`}
      >
        <h2 className="max-w-[500px] text-[32px] font-medium leading-[40px] tracking-tight text-white md:text-[46px] md:leading-[54px]">
          {title}
        </h2>

        {slides ? (
          <div className="mt-5">
            <QuoteSlides slides={CEO_MESSAGE} />
          </div>
        ) : (
          <q className="mt-5 block text-[24px] italic leading-[31px] tracking-tighter text-white [quotes:none] md:text-[36px] md:leading-[39px]">
            {LEAD_QUOTE}
          </q>
        )}

        <span className="my-10 block h-[3px] w-[54px] rounded-full bg-[#5b2fd8]" />

        <div className="text-[18px] text-white">Muhammad Farooq Zaheer</div>
        <div className="mt-1 text-[15px] text-white/40">
          CEO, Comtech Associates
        </div>
        <a
          href="https://www.linkedin.com/in/farooqzaheer/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Connect with Muhammad Farooq Zaheer on LinkedIn"
          className="group mt-5 inline-flex w-fit items-center gap-3 rounded-full border border-[#0A66C2]/45 bg-[#0A66C2]/10 p-1.5 pr-4 text-white shadow-[0_0_28px_rgba(10,102,194,0.12)] transition hover:border-[#0A66C2] hover:bg-[#0A66C2]/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A66C2]"
        >
          <span className="grid size-9 place-items-center rounded-full bg-[#0A66C2] text-white transition group-hover:bg-[#0A66C2]">
            <FaLinkedinIn size={17} aria-hidden="true" />
          </span>
          <span className="text-[14px] font-medium">Connect on LinkedIn</span>
          <svg
            aria-hidden="true"
            className="ml-1 size-4 text-[#70b7f3] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            viewBox="0 0 16 16"
            fill="none"
          >
            <path
              d="M4 12 12 4M5 4h7v7"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
        {showLeadershipLink && (
          <div className="mt-4">
            <Btn href="/leadership" v="p">
              Meet Our Leadership
            </Btn>
          </div>
        )}
      </div>

      {/* RIGHT: quote mark sits behind the photo, offset up-left like in Figma */}
      <div
        className={`relative h-[500px] max-lg:h-[407px] max-w-full shrink-0 ${
          wide ? (slides ? "w-[500px]" : "w-[620px]") : "w-[500px]"
        }`}
      >
        <Image
          src={CEOBG}
          alt=""
          width={240}
          className="absolute left-[10px] top-0 z-0 h-auto w-[240px]"
        />

        <Image
          src="/images/Ceo_Section_Image.webp"
          alt="Portrait of Muhammad Farooq Zaheer, CEO of Comtech Associates"
          width={620}
          height={778}
          className="hidden! lg:block! absolute left-[90px] top-[18px] z-10 h-auto w-auto [mask-image:linear-gradient(to_bottom,#000_70%,transparent)]"
        />

        {/* ForMobile */}
        <Image
          src="/images/Ceo_Section_Image.webp"
          alt="Portrait of Muhammad Farooq Zaheer, CEO of Comtech Associates"
          width={420}
          height={578}
          className="block! lg:hidden! absolute left-[90px] top-[18px] z-10 h-auto w-auto [mask-image:linear-gradient(to_bottom,#000_70%,transparent)]"
        />
      </div>
    </div>
  </section>
);
