"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { splitLocale, type Locale } from "@/i18n/config";

/** Root <html> element with the language of the current page. */
export function HtmlRoot({ className, children }: { className: string; children: ReactNode }) {
  return <html lang={splitLocale(usePathname()).locale} data-scroll-behavior="smooth" className={className}>{children}</html>;
}

/** Shows the part written in the language of the current page. */
export function LocaleSwitch(parts: Record<Locale, ReactNode>) {
  return parts[splitLocale(usePathname()).locale];
}
