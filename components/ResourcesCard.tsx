import { Btn } from "@/components/Button";

/* "Resources" card: 6th tile of the services grids on Home and /services. */
export function ResourcesCard({ className = "" }: { className?: string }) {
  return (
    <article
      className={`card gborder-new group relative flex w-full flex-col items-start p-5! sm:p-6! ${className}`}
    >
      <span className="absolute right-5 top-5 grid size-20 place-items-center rounded-3xl border border-white/10 bg-white/[0.04] text-[#b79cff]/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md transition-colors duration-300 group-hover:border-white/20 group-hover:bg-linear-[180deg,#4800ff,#7950e2_111%] group-hover:text-white! sm:right-6 sm:top-6 sm:size-24">
        <svg
          viewBox="0 0 24 24"
          className="size-11 opacity-60 transition-opacity group-hover:opacity-100 sm:size-14"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.6"
          aria-hidden="true"
        >
          <path d="M5 5.5h8a4 4 0 0 1 4 4v9H9a4 4 0 0 0-4-4z" />
          <path d="M17 18.5h2v-9a4 4 0 0 0-4-4h-2M8 9h5M8 12h5" />
        </svg>
      </span>
      <p className="text-[13px] font-semibold uppercase tracking-[.16em] text-[#b79cff] sm:text-[14px]">
        Resource Hub
      </p>
      <h3 className="mt-2 text-[28px] font-medium leading-tight tracking-tight text-white sm:text-[32px]">
        Resources
      </h3>
      <p className="mt-5 max-w-[800px] text-[17px] leading-[28px] text-white/75 sm:text-[18px] sm:leading-[30px]">
        Case studies, technical insights, industry updates and event highlights.
      </p>
      <div className="mt-auto pt-6">
        <Btn href="/case-study">Explore All Case Studies</Btn>
      </div>
    </article>
  );
}
