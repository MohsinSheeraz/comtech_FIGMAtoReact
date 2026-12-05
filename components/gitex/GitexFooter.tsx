import Link from "next/link";
import { gitexFooter as f } from "@/lib/gitexData";
import { GitexLockup } from "./GitexHeader";

export function GitexFooter() {
  return (
    <footer className="pb-[24px]">
      <div className="gx-line" />
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 pb-[56px] pt-[64px] sm:grid-cols-3 lg:grid-cols-[423px_293px_254px_1fr] lg:gap-0">
        <div className="max-w-[360px] sm:col-span-3 lg:col-span-1">
          <Link href="#top" aria-label="Back to top">
            <GitexLockup />
          </Link>
          <p className="mt-[30px] text-[16px] leading-[25px] text-[#a3a8b8]">{f.text}</p>
        </div>
        {f.columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="text-[16px] font-semibold text-[#19b5f5]">{col.title}</h2>
            <ul className="mt-[14px] flex flex-col gap-[15px] text-[16px]">
              {col.links.map((l) => (
                <li key={l.label}>
                  {l.href.startsWith("#") ? (
                    <a href={l.href} className="transition-colors hover:text-[#19b5f5]">
                      {l.label}
                    </a>
                  ) : (
                    <Link href={l.href} className="transition-colors hover:text-[#19b5f5]">
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="gx-line mx-auto max-w-[1200px]" />
      <p className="mt-[48px] text-center text-[16px] text-[#a3a8b8]">{f.copyright}</p>
    </footer>
  );
}
