"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BORDER_GRADIENT, Underline } from "@/components/PartnersUI";
import { partnerTabs, type Partner } from "@/lib/partner-catalog";

function PartnerCard({ p }: { p: Partner }) {
  return (
    <Link
      href={`/partners/${p.slug}`}
      aria-label={`Explore ${p.name} solutions`}
      className="block h-full cursor-pointer rounded-[32px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9747FF]"
    >
      <article className="h-full rounded-[32px] border border-[#212121] bg-[#080808] p-[10px]">
        <div
          className="h-full rounded-[24px] p-px"
          style={{ background: BORDER_GRADIENT }}
        >
          <div
            className="relative flex h-full flex-col rounded-[23px] px-[28px] pb-[32px] pt-[84px] lg:px-[32px]"
            style={{
              background: "linear-gradient(180deg,#100725 0%,#0D0A15 100%)",
            }}
          >

            <span className="absolute left-[23px] top-0 flex h-[78px] w-[150px] -translate-y-1/2 items-center justify-center rounded-2xl border border-[#e5e7eb] bg-[#f7f7f5] px-4 py-3">
              {p.cardLogo ?? p.logo ? (
                <Image
                  src={(p.cardLogo ?? p.logo)!}
                  alt={`${p.name} logo`}
                  width={140}
                  height={56}
                  className={`max-h-full object-contain ${p.logoSize === "wide" ? "max-w-[128px]" : "max-w-[82px]"} ${p.slug === "ubiquiti" ? "scale-125" : ""}`}
                />
              ) : p.logoText ? (
                <span className="text-center text-[14px] font-semibold leading-tight text-[#111]">
                  {p.logoText}
                </span>
              ) : (
                <span
                  aria-hidden
                  className="text-[20px] font-semibold text-white"
                >
                  {p.name.slice(0, 1)}
                </span>
              )}
            </span>

            <h3 className="text-[26px] font-normal leading-[31px] text-white">
              {p.name}
            </h3>
            <Underline className="mt-[20px]" />
            <p className="mt-[21px] flex-1 text-[18px] leading-[31px] text-white">
              {p.text}
            </p>
          </div>
        </div>
      </article>
    </Link>
  );
}

export function PartnersTabs() {
  const [active, setActive] = useState(partnerTabs[0].id);
  const current = partnerTabs.find((t) => t.id === active) ?? partnerTabs[0];

  return (
    <div>
      {/* tab row sits on a hairline, like the Figma */}
      <div className="mt-10 border-b border-white/25 pb-4 lg:mt-[54px] lg:pb-0">
        <div
          role="tablist"
          aria-label="Partner categories"
          className="flex flex-wrap justify-center gap-3"
        >
          {partnerTabs.map((t) => {
            const on = t.id === active;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`tab-${t.id}`}
                aria-selected={on}
                aria-controls={`panel-${t.id}`}
                onClick={() => setActive(t.id)}
                className={`h-[46px] cursor-pointer rounded-[8px] md:rounded-b-none! border md:border-b-0 border-white/25  px-5 text-[16px] tracking-tight transition-colors ${
                  on
                    ? "border-[#9747FF] bg-[#9747FF] text-white"
                    : "border-[#5b43b8]/60 bg-black/30 text-white hover:border-[#9747FF]"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* every panel is in the HTML; only the active one is shown */}
      {partnerTabs.map((t) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`panel-${t.id}`}
          aria-labelledby={`tab-${t.id}`}
          hidden={t.id !== current.id}
          className={`mt-[70px] gap-x-[33px] gap-y-[64px] md:grid-cols-2 lg:mt-[114px] lg:grid-cols-3 ${
            t.id === current.id ? "grid" : "hidden"
          }`}
        >
          {t.partners.length ? (
            t.partners.map((p) => <PartnerCard key={p.slug} p={p} />)
          ) : (
            <p className="col-span-full text-center text-[18px] text-white/60">
              Partners for this category will be added soon.
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
