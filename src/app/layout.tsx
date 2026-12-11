import type { Metadata } from "next";
import localFont from "next/font/local";
import { allowIndexing, company, siteUrl } from "@/data/company";
import { services } from "@/data/services";
import { SiteHeader } from "@/components/site-header";
import { JsonLd, SiteFooter } from "@/components/shared";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import { ContactBar } from "@/components/contact-bar";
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

// GA4 runs on production only. The env var can override the default measurement ID.
const gaId = allowIndexing ? process.env.NEXT_PUBLIC_GA_ID?.trim() || "G-1KQJP7QVTN" : undefined;

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: company.name, template: `%s | ${company.name}` },
  description: company.description,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ka" data-scroll-behavior="smooth" className={`${latin.variable} ${georgian.variable}`}>
      <body>
        <a className="skip-link" href="#main">ძირითად შინაარსზე გადასვლა</a>
        <SiteHeader name={company.name} logoPath={company.logoPath} phone={company.phones[0]} />
        <main id="main">{children}</main>
        <SiteFooter />
        <ContactBar />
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
          "@type": "Electrician",
          "@id": `${siteUrl.href}#business`,
          name: company.name,
          description: company.description,
          ...(company.legalName && { legalName: company.legalName }),
          url: siteUrl.href,
          logo: new URL("/images/voltnet-icon-512.png", siteUrl).href,
          image: new URL("/images/engineering-hero.webp", siteUrl).href,
          ...(company.phones.length && { telephone: company.phones[0].number }),
          ...(company.email && { email: company.email }),
          sameAs: [company.facebook],
          address: { "@type": "PostalAddress", addressLocality: "Tbilisi", addressCountry: "GE" },
          areaServed: [{ "@type": "City", name: "Tbilisi" }, { "@type": "Country", name: "Georgia" }],
          knowsAbout: services.map(({ title }) => title),
          hasOfferCatalog: {
            "@type": "OfferCatalog", name: "მომსახურება",
            itemListElement: services.map(({ slug, title }) => ({
              "@type": "Offer", itemOffered: { "@type": "Service", name: title, url: new URL(`/services/${slug}`, siteUrl).href },
            })),
          },
          contactPoint: company.phones.map(({ number }) => ({ "@type": "ContactPoint", telephone: number, contactType: "customer service", areaServed: "GE" })),
        }} />
      </body>
    </html>
  );
}
