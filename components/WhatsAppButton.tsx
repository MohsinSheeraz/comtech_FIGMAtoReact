"use client";

import { FaWhatsapp } from "react-icons/fa";

const WHATSAPP_NUMBER = "922134404440";
const PREFILLED_MESSAGE =
  "Hello, I’d like to learn more about Comtech Associates’ services.";
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(PREFILLED_MESSAGE)}`;

declare global {
  interface Window {
    gtag?: (
      command: "event",
      eventName: string,
      parameters: Record<string, string>,
    ) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

export function WhatsAppButton() {
  const trackClick = () => {
    const parameters = { link_url: whatsappUrl, link_text: "WhatsApp" };
    if (typeof window.gtag === "function") {
      window.gtag("event", "whatsapp_click", parameters);
    } else {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "whatsapp_click", ...parameters });
    }
  };

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Comtech Associates on WhatsApp"
      onClick={trackClick}
      className="fixed bottom-24 right-4 z-[60] grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_6px_20px_rgba(0,0,0,.35)] transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] sm:bottom-6 sm:right-6"
    >
      <FaWhatsapp size={30} aria-hidden="true" />
    </a>
  );
}
