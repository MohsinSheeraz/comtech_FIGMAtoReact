"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  FiCheckCircle,
  FiCloud,
  FiDownload,
  FiExternalLink,
  FiGlobe,
  FiShield,
  FiX,
} from "react-icons/fi";
import { TiCogOutline } from "react-icons/ti";
import type { IconType } from "react-icons";
import { BORDER_GRADIENT } from "@/components/PartnersUI";

export type CredentialItem = {
  id: string;
  title: string;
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
  registered: CredentialItem & { badge: string };
  categoriesLabel: string;
  categories: CredentialItem[];
  competenciesLabel: string;
  competencies: CredentialItem[];
  hint: string;
  locatorLabel: string;
  locatorHref: string;
};

const ICONS: Record<NonNullable<CredentialItem["icon"]>, IconType> = {
  network: FiGlobe,
  security: FiShield,
  services: TiCogOutline,
  cloud: FiCloud,
};

function CredentialCard({
  item,
  active,
  onOpen,
}: {
  item: CredentialItem;
  active: boolean;
  onOpen: (item: CredentialItem, trigger: HTMLElement) => void;
}) {
  const Icon = item.icon ? ICONS[item.icon] : null;
  return (
    <button
      type="button"
      onClick={(e) => onOpen(item, e.currentTarget)}
      aria-haspopup="dialog"
      aria-label={`View certificate: ${item.title}`}
      className={`cisco-credential-badge block h-full w-full cursor-pointer rounded-[24px] p-px text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9747FF] ${active ? "is-active" : ""}`}
      style={{ background: BORDER_GRADIENT }}
    >
      <div
        className="flex h-full min-h-[150px] flex-col rounded-[23px] px-6 py-6"
        style={{
          background: "linear-gradient(180deg,#100725 0%,#0D0A15 100%)",
        }}
      >
        {Icon && <Icon aria-hidden size={30} className="text-[#7aa7ff]" />}
        <h3
          className={`text-[22px] font-medium leading-[28px] tracking-tighter text-white ${Icon ? "mt-5" : ""}`}
        >
          {item.title}
        </h3>
        <p className="mt-1 text-[16px] leading-6 text-white/65">{item.meta}</p>
        <span className="mt-auto pt-4 text-[16px] text-[#7aa7ff]">
          View certificate
        </span>
      </div>
    </button>
  );
}

function CertificateViewer({
  item,
  onClose,
}: {
  item: CredentialItem;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
      );
      if (!focusables?.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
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
  }, [onClose]);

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
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-[13px] uppercase tracking-[0.14em] text-white/50">
              Cisco Partner certificate
            </p>
            <h3 className="mt-1 text-[22px] font-medium leading-[28px] tracking-tighter text-white sm:text-[26px]">
              {item.certTitle}
            </h3>
            <p className="mt-1 text-[15px] text-white/60">
              Valid until {item.validUntil}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close certificate"
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-white/15 text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9747FF]"
          >
            <FiX size={20} aria-hidden />
          </button>
        </div>

        <div className="overflow-hidden rounded-[18px] bg-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.image}
            alt={`${item.certTitle} certificate awarded to Comtech Associates, valid until ${item.validUntil}`}
            className="block h-auto w-full"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <a
            href="https://www.cisco.com/go/partnerlocator"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[15px] text-[#7aa7ff] hover:underline"
          >
            <FiExternalLink aria-hidden size={16} />
            Verify on Cisco Partner Locator
          </a>
          <a
            href={item.pdf}
            download
            className="inline-flex items-center gap-2 rounded-[10px] border border-white/15 px-4 py-2 text-[15px] text-white transition hover:border-[#7950e2]"
          >
            <FiDownload aria-hidden size={16} />
            Download PDF
          </a>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export function CiscoCredentials({ data }: { data: CredentialsData }) {
  const [open, setOpen] = useState<CredentialItem | null>(null);
  const trigger = useRef<HTMLElement | null>(null);

  const openItem = (item: CredentialItem, el: HTMLElement) => {
    trigger.current = el;
    setOpen(item);
  };

  const close = useCallback(() => {
    setOpen(null);
    trigger.current?.focus();
  }, []);

  const { registered } = data;

  return (
    <>
      <div className="mx-auto w-full max-w-[1320px] rounded-[32px] border border-[#212121] bg-[#080808] p-5 sm:p-8 lg:p-10">
        <div className="text-center">
          <p className="text-[14px] uppercase tracking-[0.16em] text-white/55">
            {data.eyebrow}
          </p>
          <h2 className="mt-3 text-[30px] font-medium leading-[38px] tracking-tighter text-white md:text-[40px] md:leading-[48px]">
            {data.title}
          </h2>
          <button
            type="button"
            onClick={(e) => openItem(registered, e.currentTarget)}
            aria-haspopup="dialog"
            className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-5 py-2 text-[15px] text-emerald-300 transition hover:bg-emerald-500/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300 sm:text-[17px]"
          >
            <FiCheckCircle aria-hidden size={18} />
            {registered.badge}
          </button>
        </div>

        <p className="mt-10 text-[17px] text-white/60">
          {data.categoriesLabel}
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {data.categories.map((c, i) => (
            <CredentialCard
              key={c.id}
              item={c}
              active={i === 0}
              onOpen={openItem}
            />
          ))}
        </div>

        <p className="mt-10 text-[17px] text-white/60">
          {data.competenciesLabel}
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {data.competencies.map((c) => (
            <CredentialCard
              key={c.id}
              item={c}
              active={false}
              onOpen={openItem}
            />
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="text-[16px] text-white/60">{data.hint}</p>
          <a
            href={data.locatorHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[16px] text-[#7aa7ff] hover:underline"
          >
            <FiExternalLink aria-hidden size={16} />
            {data.locatorLabel}
          </a>
        </div>
      </div>

      {open && <CertificateViewer item={open} onClose={close} />}
    </>
  );
}
