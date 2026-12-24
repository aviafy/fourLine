import type { Metadata } from "next";
import { allowIndexing, company, siteUrl } from "@/data/company";
import { translatedPaths } from "@/i18n";
import { localPath, locales, splitLocale } from "@/i18n/config";
import { imagery, type ImageAsset } from "@/data/images";

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).href;
}

const openGraphLocales = { ka: "ka_GE", en: "en_US", ru: "ru_RU" };

/** hreflang links between the language versions of a page; undefined when it exists in Georgian only. */
function languageAlternates(path: string) {
  if (!translatedPaths.includes(path)) return undefined;
  return { ...Object.fromEntries(locales.map((code) => [code, absoluteUrl(localPath(code, path))])), "x-default": absoluteUrl(path) };
}

export function pageMetadata({
  title,
  description,
  path,
  image = imagery.hero,
  indexable = true,
}: { title: string; description: string; path: string; image?: ImageAsset; indexable?: boolean }): Metadata {
  const { locale, path: georgianPath } = splitLocale(path);
  const isHome = georgianPath === "/";
  const url = absoluteUrl(path);
  const images = [{ url: absoluteUrl(image.src), alt: image.alt }];
  const socialTitle = isHome ? title : `${title} | ${company.name}`;
  return {
    title: isHome ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages: languageAlternates(georgianPath) },
    robots: { index: allowIndexing && indexable, follow: true },
    openGraph: {
      type: "website",
      locale: openGraphLocales[locale],
      siteName: company.name,
      title: socialTitle,
      description,
      url,
      images,
    },
    twitter: { card: "summary_large_image", title: socialTitle, description, images },
  };
}
