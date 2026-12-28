"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowUpRight, BookOpenText, BriefcaseBusiness, Building2, ChevronDown, ChevronRight,
  FolderOpen, Headset, LayoutGrid, Menu, Phone, PhoneIncoming, ShoppingBag, X,
} from "lucide-react";
import { foreignNavigation, navigation } from "@/data/navigation";
import { localPath, splitLocale, ui, type Locale } from "@/i18n/config";
import styles from "./mobile-menu.module.css";

export interface MenuService {
  slug: string;
  titles: Record<Locale, string>;
}

const icons: Record<string, typeof Menu> = {
  "/shop": ShoppingBag, "/projects": FolderOpen, "/blog": BookOpenText,
  "/about": Building2, "/vacancies": BriefcaseBusiness, "/contact": Headset,
};

const groups = [
  {
    label: { ka: "ელექტროობა", en: "Electrical", ru: "Электрика" },
    slugs: ["electrician-call-out", "electrical-installation", "apartment-wiring", "distribution-panels"],
  },
  {
    label: { ka: "ქსელები და უსაფრთხოება", en: "Networks and security", ru: "Сети и безопасность" },
    slugs: ["network-infrastructure", "low-voltage", "intercom-installation", "cctv-installation", "fire-safety"],
  },
  {
    label: { ka: "ენერგია და ინფრასტრუქტურა", en: "Power and infrastructure", ru: "Энергия и инфраструктура" },
    slugs: ["ev-charger-installation", "solar-panels", "generator-installation", "backup-power", "complete-building-systems"],
  },
];
const labels = {
  ka: { all: "ყველა მომსახურება", callback: "უკუზარი" },
  en: { all: "All services", callback: "Call me back" },
  ru: { all: "Все услуги", callback: "Перезвоните" },
};

export function MobileMenu({ pathname, phone, services, children }: {
  pathname: string; phone?: { number: string; label: string }; services: MenuService[]; children: ReactNode;
}) {
  const { locale, path } = splitLocale(pathname);
  const items = locale === "ka" ? navigation : foreignNavigation[locale];
  const text = ui[locale];
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const inServices = path === "/services" || path.startsWith("/services/");

  useEffect(() => {
    if (!open) return;
    const panel = dialog.current!;
    const wide = window.matchMedia("(min-width: 961px)");
    const closeOnDesktop = () => { if (wide.matches) panel.close(); };
    panel.showModal();
    closeButton.current?.focus({ preventScroll: true });
    wide.addEventListener("change", closeOnDesktop);
    return () => wide.removeEventListener("change", closeOnDesktop);
  }, [open]);

  return (
    <>
      <button type="button" className="menu-toggle" aria-label={text.openMenu} aria-haspopup="dialog"
        aria-controls="mobile-menu" aria-expanded={open} onClick={() => setOpen(true)}>
        <Menu size={23} aria-hidden />
      </button>
      <dialog id="mobile-menu" ref={dialog} aria-label={text.menu} className={styles.drawer}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget || (event.target instanceof Element && event.target.closest("a"))) {
            dialog.current?.close();
          }
        }}>
        {open && (
          <div className={styles.inner}>
            <div className={styles.head}>
              {children}
              <button type="button" aria-label={text.closeMenu} ref={closeButton} onClick={() => dialog.current?.close()}>
                <X size={23} aria-hidden />
              </button>
            </div>
            <nav className={styles.links} aria-label={text.menu}>
              <details className={styles.services}>
                <summary className={inServices ? styles.active : undefined}>
                  <LayoutGrid aria-hidden />{items.find(({ href }) => href === "/services")?.label}
                  <ChevronDown aria-hidden />
                </summary>
                <div className={styles.submenu}>
                  <Link href={localPath(locale, "/services")} aria-current={path === "/services" ? "page" : undefined}>
                    {labels[locale].all}<ArrowUpRight size={17} aria-hidden />
                  </Link>
                  {groups.map(({ label, slugs }) => (
                    <div key={label.en}>
                      <p>{label[locale]}</p>
                      {slugs.map((slug) => {
                        const service = services.find((item) => item.slug === slug);
                        const href = `/services/${slug}`;
                        return service && <Link key={slug} href={localPath(locale, href)}
                          aria-current={path === href ? "page" : undefined}>{service.titles[locale]}<ChevronRight size={16} aria-hidden /></Link>;
                      })}
                    </div>
                  ))}
                </div>
              </details>
              {items.filter(({ href }) => href !== "/services").map(({ href, label }) => {
                const Icon = icons[href];
                return (
                  <Link key={href} href={localPath(locale, href)} aria-current={path === href ? "page" : undefined}
                    className={path === href || path.startsWith(href + "/") ? styles.active : undefined}>
                    <Icon aria-hidden />{label}<ChevronRight aria-hidden />
                  </Link>
                );
              })}
            </nav>
            <div className={styles.actions}>
              {phone && <a className="button button-accent" href={`tel:${phone.number}`}><Phone size={16} aria-hidden />{phone.label}</a>}
              <Link className="button button-glass" href={localPath(locale, "/contact#callback")}>
                <PhoneIncoming size={16} aria-hidden />{labels[locale].callback}
              </Link>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
