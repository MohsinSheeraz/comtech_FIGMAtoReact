import Link from "next/link";
import { ceoSummitFooter as f } from "@/lib/ceoSummitData";
import { CeoSummitLockup } from "./CeoSummitHeader";

export function CeoSummitFooter() {
  return (
    <footer className="pb-6">
      <div className="cps-line" />
      <div className="cps-wrap grid gap-10 pb-14 pt-16 sm:grid-cols-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-[360px] sm:col-span-3 lg:col-span-1">
          <Link href="#top" aria-label="Back to top">
            <CeoSummitLockup />
          </Link>
          <p className="mt-7 text-[16px] leading-[25px] text-[#a3a8b8]">{f.text}</p>
        </div>
        {f.columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="text-[16px] font-semibold text-[#00b9f5]">{col.title}</h2>
            <ul className="mt-4 flex flex-col gap-[15px] text-[16px]">
              {col.links.map((l) => (
                <li key={l.label}>
                  {l.href.startsWith("#") ? (
                    <a href={l.href} className="transition-colors hover:text-[#00b9f5]">
                      {l.label}
                    </a>
                  ) : (
                    <Link href={l.href} className="transition-colors hover:text-[#00b9f5]">
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="cps-line mx-auto max-w-[1200px]" />
      <p className="mt-10 text-center text-[16px] text-[#a3a8b8]">{f.copyright}</p>
    </footer>
  );
}
