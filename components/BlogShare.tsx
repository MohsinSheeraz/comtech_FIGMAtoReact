"use client";

import { useState } from "react";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaRegCopy,
  FaWhatsapp,
  FaXTwitter,
} from "react-icons/fa6";

const actionClass =
  "grid size-9 shrink-0 place-items-center rounded-full text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export function BlogShare({ url, title }: { url: string; title: string }) {
  const [copyStatus, setCopyStatus] = useState("");
  const encodedUrl = encodeURIComponent(url);
  const actions = [
    {
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      Icon: FaFacebookF,
    },
    {
      label: "X",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodedUrl}`,
      Icon: FaXTwitter,
    },
    {
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      Icon: FaLinkedinIn,
    },
    {
      label: "WhatsApp",
      href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
      Icon: FaWhatsapp,
    },
  ];

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopyStatus("Link copied.");
    } catch {
      setCopyStatus("Could not copy the link. Please copy it from the address bar.");
    }
  };

  return (
    <div>
      <div className="flex flex-col items-start gap-3 px-1 sm:flex-row sm:items-center sm:justify-between">
        <span className="whitespace-nowrap text-[15px] tracking-normal">Share this article</span>
        <div className="flex shrink-0 gap-2">
          {actions.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Share on ${label}`}
              title={`Share on ${label}`}
              className={actionClass}
            >
              <Icon size={20} aria-hidden="true" />
            </a>
          ))}
          <button
            type="button"
            onClick={copyLink}
            aria-label="Copy article link"
            title="Copy article link"
            className={actionClass}
          >
            <FaRegCopy size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
      {copyStatus && (
        <p role="status" className="mt-2 px-1 text-[13px] text-white/70">
          {copyStatus}
        </p>
      )}
    </div>
  );
}
