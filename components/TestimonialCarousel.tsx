"use client";
import { useState } from "react";
import { Btn } from "./Button";

const items = [
  {
    type: "Customer testimonial",
    quote:
      "“Comtech Associates delivered a Cisco ACI data center deployment with a disaster recovery network migration for BankIslami.”",
    name: "Bank Islami",
    title: "Unleashing the Power of Cisco ACI",
  },
  {
    type: "Customer testimonial",
    quote:
      "“Comtech Associates deployed Fortinet Secure SD-WAN for Karakoram Bank (KCBL), linking branch locations over encrypted connections.”",
    name: "Karakoram Bank",
    title: "Fortinet Secure SD-WAN Deployment",
  },
  {
    type: "Customer testimonial",
    quote:
      "“Customer challenge: data center infrastructure required modernization and improved operational visibility.”",
    name: "Karwan-e-Hayat",
    title: "Complete Network Infrastructure Deployment",
  },
  {
    type: "Customer testimonial",
    quote:
      "“Technology solution: Cisco Application Centric Infrastructure (ACI) deployment with a disaster recovery network migration.”",
    name: "Karwan-e-Hayat",
    title: "Complete Network Infrastructure Deployment",
  },
];

const Arrow = ({ dir }: { dir: "l" | "r" }) => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    className={dir === "l" ? "rotate-180" : ""}
  >
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);

export function TestimonialCarousel() {
  const [i, setI] = useState(0);
  const [show, setShow] = useState(true);
  const go = (d: number) => {
    setShow(false);
    setTimeout(() => {
      setI((v) => (v + d + items.length) % items.length);
      setShow(true);
    }, 220);
  };
  const t = items[i];
  return (
    <div className="mt-8 grid gap-8 sm:mt-12 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-stretch md:gap-10 min-[1101px]:mt-20 min-[1101px]:gap-16">
      <div className="flex flex-col justify-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[.2em] text-[#b79cff]">
          Customer stories
        </p>
        <h2 className="h2 max-w-[520px]">
          We Provide Real Results, Real Partnerships
        </h2>
        <span className="bar mt-8! mb-0!" />
        <p className="mt-6 max-w-[420px] text-[16px] leading-7 text-white/60 sm:text-[18px] sm:leading-8">
          The strongest partnerships are built on results and support that last.
        </p>
        <p className="mt-8 text-sm font-medium tracking-wide text-white/45">
          {String(i + 1).padStart(2, "0")}
          <span className="mx-2 text-white/20">/</span>
          {String(items.length).padStart(2, "0")}
          <span className="ml-3 text-white/35">Customer testimonials</span>
        </p>

        <Btn className="mt-5 w-auto lg:w-1/3 text-center" href="/case-study">View Case Study </Btn>
      </div>

      <div className="relative flex min-h-[390px] flex-col justify-between overflow-hidden rounded-[30px] border border-white/10 bg-[linear-gradient(145deg,rgba(54,24,108,0.48),rgba(12,10,19,0.94)_55%)] p-6 shadow-[0_24px_80px_rgba(27,10,62,0.22)] sm:min-h-[420px] sm:rounded-[36px] sm:p-10 lg:p-12">
        <div
          aria-live="polite"
          aria-atomic="true"
          className={`relative flex flex-1 flex-col justify-center transition-opacity duration-200 ${show ? "opacity-100" : "opacity-0"}`}
        >
          {/* <p className="mb-3 text-xs font-semibold uppercase tracking-[.16em] text-white/55">
            {t.type}
          </p> */}
          <p className="max-w-[760px] text-[20px] leading-[1.65] tracking-[-.04em] sm:text-[24px] sm:leading-[1.6]">
            {t.quote}
          </p>
        </div>
        <div className="relative mt-8 flex flex-wrap items-end justify-between gap-5 border-t border-white/10 pt-6 sm:mt-10 sm:pt-7">
          <div className="min-w-0">
            <p className="text-[19px] font-medium leading-7 tracking-tight text-white sm:text-[22px]">
              {t.name}
            </p>
            <p className="mt-1 text-[14px] leading-6 text-white/55 sm:text-[16px]">
              {t.title}
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition hover:border-white/30 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7950e2]"
            >
              <Arrow dir="l" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="grid size-11 cursor-pointer place-items-center rounded-full bg-gradient-to-b from-[#5724d8] to-[#7950e2] text-white shadow-[0_6px_24px_rgba(87,36,216,0.35)] transition hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Arrow dir="r" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
