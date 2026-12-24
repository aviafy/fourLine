import { notFound } from "next/navigation";
import { dictionary, isForeignLocale } from "@/i18n";

export interface LocaleParams { params: Promise<{ locale: string }> }

/** Language and site texts for the current /en or /ru page. */
export async function pageLocale(params: Promise<{ locale: string }>) {
  const { locale } = await params;
  if (!isForeignLocale(locale)) notFound();
  return { locale, site: dictionary(locale).site };
}
