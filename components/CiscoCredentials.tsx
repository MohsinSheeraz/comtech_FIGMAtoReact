"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  FiArrowRight,
  FiCheckCircle,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiDownload,
  FiExternalLink,
  FiFileText,
  FiX,
} from "react-icons/fi";

export type CredentialItem = {
  id: string;
  title: string;
  label?: string; // text on the selector button (defaults to certTitle / title)
  desc?: string; // paragraph shown in the detail panel
  meta: string; // e.g. "Valid to Jul 2027"
  certTitle: string; // title shown in the viewer
  validUntil: string; // full date shown in the viewer
  image: string; // PNG shown in the viewer
  pdf: string; // PDF offered for download
  icon?: "network" | "security" | "services" | "cloud";
};

export type CredentialsData = {
  eyebrow: string;
  title: string;
  sub?: string;
  registered: CredentialItem & { badge?: string };
  categoriesLabel: string;
  categories: CredentialItem[];
  competenciesLabel: string;
  competencies: CredentialItem[];
  hint: string;
  locatorLabel: string;
  locatorHref: string;
};

const GRADIENT_LINE = "linear-gradient(180deg,#9a6bff 0%,var(--p-700) 55%,#3b82f6 100%)";

function CiscoMark() {
  return (
    <div className="flex flex-col items-center text-white" aria-label="Cisco Partner">
      <svg width="150" height="52" viewBox="0 0 150 52" fill="currentColor" aria-hidden>
        {[8, 26, 44, 62, 80, 98, 116, 134].map((x, i) => {
          const h = [16, 28, 40, 52, 52, 40, 28, 16][i];
          return <rect key={x} x={x} y={52 - h} width="8" height={h} rx="4" />;
        })}
      </svg>
      <span className="mt-2 text-[44px] font-bold leading-none tracking-[0.12em]">CISCO</span>
      <span className="mt-2 text-[36px] font-bold leading-none tracking-wide">PARTNER</span>
    </div>
  );
}

function Selector({
  item,
  active,
  onSelect,
}: {
  item: CredentialItem;
  active: boolean;
  onSelect: (id: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item.id)}
      aria-expanded={active}
      aria-controls="cred-panel"
      className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-[14px] border px-4 py-3.5 text-left text-[17px] leading-[24px] transition-colors duration-200 ${
        active
          ? "border-[var(--p-500)]/70 bg-[var(--p-500)]/20 text-[#c4adff]"
          : "border-white/10 bg-white/[0.05] text-white hover:border-[var(--p-500)]/50 hover:bg-white/[0.09]"
      }`}
    >
      <span>{item.label ?? item.certTitle}</span>
      {active ? (
        <FiChevronDown aria-hidden size={20} className="shrink-0" />
      ) : (
        <FiChevronRight aria-hidden size={20} className="shrink-0 text-white/60" />
      )}
    </button>
  );
}

function CertificateViewer({
  items,
  start,
  onClose,
}: {
  items: CredentialItem[];
  start: number;
  onClose: () => void;
}) {
  const [i, setI] = useState(start);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const item = items[i];
  const multi = items.length > 1;
  const go = useCallback(
    (d: number) => setI((n) => (n + d + items.length) % items.length),
    [items.length],
  );

  useEffect(() => {
    closeRef.current?.focus();
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (multi && e.key === "ArrowLeft") return go(-1);
      if (multi && e.key === "ArrowRight") return go(1);
      if (e.key !== "Tab") return;
      const f = dialogRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (!f?.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      html.style.overflow = prevOverflow;
    };
  }, [onClose, go, multi]);

  const arrow =
    "absolute top-1/2 z-10 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/20 bg-[#0d0a15]/90 text-white shadow-lg transition hover:bg-[var(--p-700)]";

  return createPortal(
    <div
      data-lenis-prevent
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm sm:p-8"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={item.certTitle}
        className="relative w-full max-w-[980px] rounded-[28px] border border-white/10 bg-[#0d0a15] p-4 shadow-[0_30px_100px_rgba(0,0,0,.7)] sm:p-6"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close certificate"
          className="absolute right-4 top-4 z-10 grid size-10 cursor-pointer place-items-center rounded-full border border-white/20 bg-[#0d0a15]/90 text-white transition hover:bg-white/10"
        >
          <FiX size={20} aria-hidden />
        </button>

        <div className="relative">
          {multi && (
            <>
              <button type="button" aria-label="Previous certificate" onClick={() => go(-1)} className={`${arrow} -left-2 sm:-left-5`}>
                <FiChevronLeft size={22} aria-hidden />
              </button>
              <button type="button" aria-label="Next certificate" onClick={() => go(1)} className={`${arrow} -right-2 sm:-right-5`}>
                <FiChevronRight size={22} aria-hidden />
              </button>
            </>
          )}
          <div className="overflow-hidden rounded-[18px] bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.image}
              alt={`${item.certTitle} certificate awarded to Comtech Associates, valid until ${item.validUntil}`}
              className="block h-auto w-full"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-full bg-[#2a2150] px-4 py-1.5 text-[14px] font-medium text-white">
            {multi ? `${i + 1} / ${items.length} ` : ""}
            {item.certTitle}
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://www.cisco.com/go/partnerlocator"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[15px] text-[#c4adff] hover:underline"
            >
              <FiExternalLink aria-hidden size={16} />
              Verify on Cisco Partner Locator
            </a>
            <a
              href={item.pdf}
              download
              className="inline-flex items-center gap-2 rounded-[10px] border border-white/15 px-4 py-2 text-[15px] text-white transition hover:border-[var(--p-500)]"
            >
              <FiDownload aria-hidden size={16} />
              Download PDF
            </a>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export function CiscoCredentials({ data }: { data: CredentialsData }) {
  const all = [...data.categories, ...data.competencies];
  const [activeId, setActiveId] = useState<string | null>(null);
  const [viewer, setViewer] = useState<{ items: CredentialItem[]; start: number } | null>(null);
  const trigger = useRef<HTMLElement | null>(null);

  const active = all.find((c) => c.id === activeId) ?? null;
  const toggle = (id: string) => setActiveId((cur) => (cur === id ? null : id));

  const openViewer = (items: CredentialItem[], start: number, el: HTMLElement) => {
    trigger.current = el;
    setViewer({ items, start });
  };
  const close = useCallback(() => {
    setViewer(null);
    trigger.current?.focus();
  }, []);

  const { registered } = data;

  return (
    <>
      <div className="mx-auto w-full max-w-[1320px] text-center">
        <p className="text-[14px] uppercase tracking-[0.16em] text-white/55">{data.eyebrow}</p>
        <h2 className="mt-3 text-[30px] font-medium leading-[38px] tracking-tighter text-white md:text-[46px] md:leading-[54px]">
          {data.title}
        </h2>
        {data.sub && <p className="mt-3 text-[18px] leading-[30px] text-white/65">{data.sub}</p>}
        {registered.badge && (
          <button
            type="button"
            onClick={(e) => openViewer([registered], 0, e.currentTarget)}
            aria-haspopup="dialog"
            className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-5 py-2 text-[15px] text-emerald-300 transition hover:bg-emerald-500/20"
          >
            <FiCheckCircle aria-hidden size={18} />
            {registered.badge}
          </button>
        )}
      </div>

      <div className="mx-auto mt-10 w-full max-w-[1280px] rounded-[32px] border border-[#212121] bg-[linear-gradient(135deg,#17102e_0%,#0b0a12_55%,#080808_100%)] p-6 shadow-[0_30px_80px_rgba(0,0,0,.45)] sm:p-9 lg:p-12">
        <div className="grid items-center gap-8 lg:grid-cols-[auto_auto_1fr_auto_1fr] lg:gap-10">
          <div className="flex justify-center lg:px-6">
            {/* <CiscoMark /> */}
             <img
              src="/images/CiscoPartnerOriginalLogo_Light.png"
              alt="Cisco Partner Logo"
              className="block h-auto w-[150px] lg:w-[200px]"
            />
          </div>
          <i aria-hidden className="hidden h-full min-h-[220px] w-[3px] rounded-full lg:block" style={{ background: GRADIENT_LINE }} />
          <div>
            <h3 className="mb-3 text-[14px] font-bold uppercase tracking-[0.14em] text-white">
              {data.categoriesLabel}:
            </h3>
            <div className="grid gap-2.5">
              {data.categories.map((c) => (
                <Selector key={c.id} item={c} active={c.id === activeId} onSelect={toggle} />
              ))}
            </div>
          </div>
          <i aria-hidden className="hidden h-full min-h-[220px] w-[3px] rounded-full lg:block" style={{ background: GRADIENT_LINE }} />
          <div className="lg:self-start">
            <h3 className="mb-3 text-[14px] font-bold uppercase tracking-[0.14em] text-white">
              {data.competenciesLabel}:
            </h3>
            <div className="grid gap-2.5">
              {data.competencies.map((c) => (
                <Selector key={c.id} item={c} active={c.id === activeId} onSelect={toggle} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-4 w-full max-w-[1280px]">
        {!active && (
          <p className="flex items-center justify-center gap-2.5 text-[16px] text-white/60">
            <span aria-hidden className="size-2.5 rounded-full bg-[#7a52f0] shadow-[0_0_0_5px_rgba(122,82,240,.25)]" />
            {data.hint}
          </p>
        )}
        <div id="cred-panel" aria-live="polite">
          {active && (
            <div
              key={active.id}
              className="grid items-center gap-8 rounded-[28px] border border-white/10 bg-[linear-gradient(135deg,#120a26,#0a0812)] p-6 [animation:credIn_.45s_ease_both] sm:p-9 lg:grid-cols-[1fr_auto]"
            >
              <div>
                <h3 className="flex items-center gap-3 text-[26px] font-medium leading-[32px] tracking-tighter text-white">
                  <span aria-hidden className="size-3 rounded-full bg-[#7a52f0] shadow-[0_0_0_5px_rgba(122,82,240,.25)]" />
                  {active.label ?? active.certTitle}
                </h3>
                {active.desc && (
                  <p className="mt-4 max-w-[640px] text-[18px] leading-[31px] text-white/85">{active.desc}</p>
                )}
                <p className="mt-2 text-[15px] text-white/55">{active.meta}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/contact-us" className="btn p inline-flex items-center gap-2">
                    Contact our team <FiArrowRight aria-hidden />
                  </Link>
                  <button type="button" onClick={() => setActiveId(null)} className="btn o inline-flex cursor-pointer items-center gap-2">
                    <FiX aria-hidden /> Close
                  </button>
                </div>
              </div>
              <div className="flex flex-col items-center gap-3">
                <button
                  type="button"
                  aria-haspopup="dialog"
                  aria-label={`View certificate: ${active.certTitle}`}
                  onClick={(e) => openViewer(all, all.indexOf(active), e.currentTarget)}
                  className="block w-[260px] max-w-full rotate-[1deg] cursor-pointer overflow-hidden rounded-[14px] bg-white shadow-[0_18px_40px_rgba(0,0,0,.55)] transition-transform duration-300 hover:rotate-0 hover:scale-[1.03]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={active.image} alt={`${active.certTitle} certificate`} className="block h-auto w-full" loading="lazy" />
                </button>
                <button
                  type="button"
                  onClick={(e) => openViewer(all, all.indexOf(active), e.currentTarget)}
                  className="inline-flex cursor-pointer items-center gap-2 text-[17px] font-medium text-white hover:text-[#c4adff]"
                >
                  <FiFileText aria-hidden /> View certificate <FiArrowRight aria-hidden />
                </button>
              </div>
            </div>
          )}
        </div>
        <div className="mt-5 text-center">
          <a
            href={data.locatorHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[16px] text-[#c4adff] hover:underline"
          >
            <FiExternalLink aria-hidden size={16} />
            {data.locatorLabel}
          </a>
        </div>
      </div>

      {viewer && <CertificateViewer items={viewer.items} start={viewer.start} onClose={close} />}
    </>
  );
}
