"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { ceoSummitNav } from "@/lib/ceoSummitData";

export function CeoSummitLockup({ className = "" }: { className?: string }) {
  return (
    <span className={`flex shrink-0 items-center gap-4 ${className}`}>
      <Image
        src="/images/Comtech_Logo.png"
        alt="Comtech Associates"
        width={160}
        height={56}
        priority
        className="h-[40px] w-auto sm:h-[46px]"
      />
      <span aria-hidden="true" className="h-[48px] w-px shrink-0 bg-[#00b9f5]" />
      <span className="flex flex-col items-center gap-1">
        <Image
          src="/images/CiscoTransparentBG.png"
          alt="Cisco"
          width={160}
          height={90}
          priority
          className="h-[34px] w-auto brightness-0 invert"
        />
        <span className="text-[10px] leading-none text-white/85">Premier Partner</span>
      </span>
    </span>
  );
}

export function CeoSummitHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`cps-header fixed inset-x-0 top-0 z-50 ${scrolled || open ? "is-scrolled py-3" : "py-6"}`}
    >
      <div className="cps-wrap flex items-center justify-between gap-6">
        <Link href="#top" aria-label="Comtech Associates, back to top" className="shrink-0">
          <CeoSummitLockup />
        </Link>

        <nav aria-label="Summit page" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[15px] font-medium">
            {ceoSummitNav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="cps-nav-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="#book" className="cps-btn cps-btn--ghost hidden lg:inline-flex">
          Book a Meeting
        </a>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-full border border-white/40 lg:hidden"
          aria-expanded={open}
          aria-controls="cps-mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {open && (
        <nav id="cps-mobile-nav" aria-label="Summit page" className="cps-wrap pb-6 pt-4 lg:hidden">
          <ul className="flex flex-col gap-1 text-[18px] font-medium">
            {ceoSummitNav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="block border-b border-white/10 py-3"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#book" className="cps-btn mt-5 w-full" onClick={() => setOpen(false)}>
            Book a Meeting
          </a>
        </nav>
      )}
    </header>
  );
}
