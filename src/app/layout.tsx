import type { Metadata } from "next";
import localFont from "next/font/local";
import { allowIndexing, businessSchema, company, siteUrl } from "@/data/company";
import { services } from "@/data/services";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { HtmlRoot, LocaleSwitch } from "@/components/locale";
import { dictionary, translatedPaths } from "@/i18n";
import { ui } from "@/i18n/config";
import { JsonLd } from "@/components/shared";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import { DefaultContactBar } from "@/components/contact-bar";
import { ContactTracking } from "@/components/contact-tracking";
import "./globals.css";

const georgian = localFont({
  src: "../../node_modules/@fontsource-variable/noto-sans-georgian/files/noto-sans-georgian-georgian-wght-normal.woff2",
  variable: "--font-georgian",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: false,
});

const latin = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  variable: "--font-latin",
  weight: "200 800",
  display: "swap",
  adjustFontFallback: false,
});

// Downloaded only on pages that contain Russian text, thanks to the unicode range.
const cyrillic = localFont({
  src: "../../node_modules/@fontsource-variable/manrope/files/manrope-cyrillic-wght-normal.woff2",
  variable: "--font-cyrillic",
  weight: "200 800",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116" }],
});

// GA4 runs on production only. The env var can override the default measurement ID.
const gaId = allowIndexing ? process.env.NEXT_PUBLIC_GA_ID?.trim() || "G-1KQJP7QVTN" : undefined;

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: company.name, template: `%s | ${company.name}` },
  description: company.description,
};

// Only pass the short labels to the client, keeping full service descriptions on the server.
const menuServices = services.map(({ slug, shortTitle }) => ({
  slug,
  titles: {
    ka: shortTitle,
    en: dictionary("en").services[slug].shortTitle,
    ru: dictionary("ru").services[slug].shortTitle,
  },
}));

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <HtmlRoot className={`${latin.variable} ${cyrillic.variable} ${georgian.variable}`}>
      <body id="top">
        <a className="skip-link" href="#main"><LocaleSwitch ka={ui.ka.skip} en={ui.en.skip} ru={ui.ru.skip} /></a>
        <SiteHeader name={company.name} logoPath={company.logoPath} phone={company.phones[0]} translatedPaths={translatedPaths} services={menuServices} />
        <main id="main">{children}</main>
        <LocaleSwitch ka={<SiteFooter locale="ka" />} en={<SiteFooter locale="en" />} ru={<SiteFooter locale="ru" />} />
        <DefaultContactBar number={company.phones[0]?.number} />
        <Analytics />
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`} strategy="afterInteractive" />
            <Script id="ga-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config",${JSON.stringify(gaId)});`}
            </Script>
            <ContactTracking />
          </>
        )}
        <JsonLd data={{
          "@context": "https://schema.org",
          ...businessSchema,
          description: company.description,
          knowsAbout: services.map(({ title }) => title),
          hasOfferCatalog: {
            "@type": "OfferCatalog", name: "მომსახურება",
            itemListElement: services.map(({ slug, title }) => ({
              "@type": "Offer", itemOffered: { "@type": "Service", name: title, url: new URL(`/services/${slug}`, siteUrl).href },
            })),
          },
        }} />
      </body>
    </HtmlRoot>
  );
}
