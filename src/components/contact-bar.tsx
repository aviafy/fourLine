"use client";

import { usePathname } from "next/navigation";
import { MessageCircle, Phone } from "lucide-react";
import { whatsappUrl } from "@/data/company";
import { splitLocale, ui, type Locale } from "@/i18n/config";

/** Pages with their own selection render the bar next to the state that drives it. */
export function DefaultContactBar({ number }: { number?: string }) {
  const { locale, path } = splitLocale(usePathname());
  if (path === "/shop" || path === "/contact" || path.startsWith("/services/")) return null;
  const message = path === "/vacancies" ? "გამარჯობა! მაინტერესებს VoltNet-ის ვაკანსიები." : undefined;
  return <ContactBar locale={locale} number={number} message={message} />;
}

export function ContactBar({ locale, number, message, label }: {
  locale: Locale; number?: string; message?: string; label?: string;
}) {
  if (!number) return null;
  return (
    <nav className={label ? "contact-bar contact-bar-labeled" : "contact-bar"} aria-label={ui[locale].quickContact}>
      <a className="contact-bar-call" href={`tel:${number}`}><Phone size={18} aria-hidden />{ui[locale].call}</a>
      <a className="contact-bar-whatsapp" href={whatsappUrl(number, message ?? ui[locale].greeting)} target="_blank" rel="noopener">
        <MessageCircle size={18} aria-hidden />{label ?? "WhatsApp"}
      </a>
    </nav>
  );
}
