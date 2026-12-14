"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { gitexNav } from "@/lib/gitexData";

export function GitexLockup({ className = "" }: { className?: string }) {
  return (
    <span className={`flex shrink-0 items-center gap-[14px] sm:gap-[22px] ${className}`}>
      <Image
        src="/images/gitex/comtech-logo.png"
        alt="Comtech Associates"
        width={128}
        height={128}
        priority
        style={{ maxWidth: "none" }}
        className="size-[48px] shrink-0 sm:size-[56px] lg:size-[71px]"
      />
      <span
        aria-hidden="true"
        className="h-[41px] w-px shrink-0 bg-[linear-gradient(180deg,#3b5bff,#ff4d1a)]"
      />
      <Image
        src="/images/gitex/gitex-logo.png"
        alt="GITEX Global, 8 to 11 December 2026, Dubai Exhibition Centre, Expo City Dubai"
        width={600}
        height={120}
        priority
        style={{ maxWidth: "none" }}
        className="h-auto w-[150px] shrink-0 sm:w-[180px] lg:w-[231px]"
      />
    </span>
  );
}

export function GitexHeader() {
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
      className={`gx-header fixed inset-x-0 top-0 z-50 ${scrolled || open ? "is-scrolled py-3" : "py-[31px]"}`}
    >
      <div className="gx-wrap flex items-center justify-between gap-6">
        <Link href="#top" className="shrink-0" aria-label="Comtech Associates at GITEX Global 2026, back to top">
          <GitexLockup />
        </Link>

        <nav aria-label="GITEX page" className="hidden lg:block">
          <ul className="gx-display flex items-center gap-[21px] text-[16px] font-medium">
            {gitexNav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="gx-nav-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href="/contact-us"
          className="hidden h-[47px] items-center rounded-full border-[1.5px] border-white px-[23px] text-[16px] font-medium transition-colors hover:bg-white hover:text-[#080f28]! focus-visible:bg-white focus-visible:text-[#080f28]! lg:inline-flex"
        >
          Contact Us
        </a>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-full border border-white/40 lg:hidden"
          aria-expanded={open}
          aria-controls="gx-mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {open && (
        <nav id="gx-mobile-nav" aria-label="GITEX page" className="gx-wrap pb-6 pt-4 lg:hidden">
          <ul className="gx-display flex flex-col gap-1 text-[18px] font-medium">
            {gitexNav.map((item) => (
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
          <a href="/contact-us" className="gx-btn gx-btn--grad mt-5 w-full" onClick={() => setOpen(false)}>
            Contact Us
          </a>
        </nav>
      )}
    </header>
  );
}
