"use client";

import { useEffect } from "react";

declare global {
  interface Window { gtag?: (...args: unknown[]) => void }
}

export function trackEvent(name: string, params: Record<string, string> = {}) {
  window.gtag?.("event", name, { page_path: window.location.pathname, ...params });
}

function contactMethod(href: string) {
  if (href.startsWith("tel:")) return "phone_click";
  if (href.startsWith("viber:")) return "viber_click";
  if (href.startsWith("https://wa.me/")) return "whatsapp_click";
  if (href.startsWith("mailto:")) return "email_click";
  return null;
}

/** Sends a Google Analytics event for every call, WhatsApp, Viber and e-mail link click. */
export function ContactTracking() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      const name = contactMethod(href);
      if (name) trackEvent(name, { link_url: href });
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
