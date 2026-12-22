import Image from "next/image";
import { FaLinkedinIn } from "react-icons/fa";
import { Btn } from "@/components/Button";
import CEOBG from "@/public/images/ceobg.png";

export const CeoQuote = ({
  title,
  showLeadershipLink = false,
  wide = false,
}: {
  title: string;
  showLeadershipLink?: boolean;
  wide?: boolean;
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
          "radial-gradient(circle at center, rgba(var(--p-700-rgb),.6) 0%, rgba(var(--p-700-rgb),.28) 38%, transparent 70%)",
      }}
    />

    <div
      className={`relative mx-auto flex flex-col items-center gap-10 py-16 ${
        wide
          ? "max-w-[1200px] min-[1200px]:min-h-[625px] min-[1200px]:flex-row min-[1200px]:items-center min-[1200px]:justify-center min-[1200px]:py-0"
          : "max-w-[1400px] md:min-h-[625px] md:flex-row md:items-center md:justify-between md:py-0 md:pl-[150px] md:pr-[127px]"
      }`}
    >
      {/* LEFT: text column */}
      <div className={wide ? "w-full max-w-[500px]" : ""}>
        <h2 className="text-[32px] font-medium leading-[40px] tracking-tight text-white md:text-[46px] md:leading-[54px]">
          {title}
        </h2>

        <q className="mt-5 block text-[24px] italic leading-[31px] tracking-tighter text-white [quotes:none] md:text-[36px] md:leading-[39px]">
          &quot;We didn&apos;t start big; we started with belief. Every
          connection we built, every solution we delivered, came from the idea
          that technology should empower people.&quot;
        </q>

        <span className="my-10 block h-[3px] w-[54px] rounded-full bg-[var(--p-650b)]" />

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
        className={`relative h-[500px] max-w-full shrink-0 ${
          wide ? "w-[620px]" : "w-[500px]"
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
