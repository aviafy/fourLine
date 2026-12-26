"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import { MobileMenu, type MenuService } from "./mobile-menu";
import { foreignNavigation, navigation } from "@/data/navigation";
import { localPath, locales, splitLocale, ui, type Locale } from "@/i18n/config";

interface BrandProps {
  name: string;
  logoPath: string;
}

export function Brand({ name, logoPath, locale = "ka" }: BrandProps & { locale?: Locale }) {
  return (
    <Link className="brand" href={localPath(locale, "/")} aria-label={`${name} — ${ui[locale].tagline}, ${ui[locale].home}`}>
      <Image src={logoPath} alt="" width={600} height={94} unoptimized />
      <span className="brand-tagline">{ui[locale].tagline}</span>
    </Link>
  );
}

/** Links to the same page in each language, or to that language's home page when the page is Georgian only. */
function LanguageSwitch({ pathname, translatedPaths }: { pathname: string; translatedPaths: string[] }) {
  const { locale, path } = splitLocale(pathname);
  const target = translatedPaths.includes(path) ? path : "/";
  return (
    <nav className="language-switch" aria-label={ui[locale].languages}>
      {locales.map((code) => code === locale
        ? <span key={code} aria-current="true">{ui[code].code}</span>
        : <Link key={code} href={localPath(code, target)} lang={code} hrefLang={code} title={ui[code].name} aria-label={`${ui[code].code} — ${ui[code].name}`}>{ui[code].code}</Link>)}
    </nav>
  );
}

export function SiteHeader({ name, logoPath, phone, translatedPaths, services }: BrandProps & {
  services: MenuService[];
  phone?: { label: string; number: string };
  translatedPaths: string[];
}) {
  const pathname = usePathname();
  const { locale } = splitLocale(pathname);
  const text = ui[locale];
  const items = locale === "ka" ? navigation : foreignNavigation[locale].map(({ href, label }) => ({ href: localPath(locale, href), label }));
  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Brand name={name} logoPath={logoPath} locale={locale} />
        <nav id="main-navigation" className="main-nav" aria-label={text.menu}>
          {items.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}
              className={pathname.startsWith(href) ? "active" : ""}>{label}</Link>
          ))}
        </nav>
        <div className="nav-actions">
          {phone && <a className="nav-phone" href={`tel:${phone.number}`}><Phone size={16} aria-hidden />{phone.label}</a>}
          <LanguageSwitch pathname={pathname} translatedPaths={translatedPaths} />
          <Link className="button button-glass nav-cta" href={localPath(locale, "/contact#proposal")}>
            {text.contactUs}<ArrowUpRight size={16} aria-hidden />
          </Link>
        </div>
        <MobileMenu key={pathname} pathname={pathname} phone={phone} services={services}>
          <Brand name={name} logoPath={logoPath} locale={locale} />
          <LanguageSwitch pathname={pathname} translatedPaths={translatedPaths} />
        </MobileMenu>
      </div>
    </header>
  );
}
