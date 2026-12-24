import type { ForeignLocale } from "@/i18n/config";

interface NavigationItem {
  href: string;
  label: string;
}

export const navigation: NavigationItem[] = [
  { href: "/services", label: "მომსახურება" },
  { href: "/shop", label: "მაღაზია" },
  { href: "/projects", label: "პროექტები" },
  { href: "/blog", label: "სტატიები" },
  { href: "/about", label: "ჩვენ შესახებ" },
  { href: "/vacancies", label: "ვაკანსიები" },
  { href: "/contact", label: "კონტაქტი" },
];

/** Pages that exist in English and Russian, with their Georgian paths. */
export const foreignNavigation: Record<ForeignLocale, NavigationItem[]> = {
  en: [
    { href: "/services", label: "Services" },
    { href: "/projects", label: "Projects" },
    { href: "/about", label: "About us" },
    { href: "/contact", label: "Contact" },
  ],
  ru: [
    { href: "/services", label: "Услуги" },
    { href: "/projects", label: "Проекты" },
    { href: "/about", label: "О нас" },
    { href: "/contact", label: "Контакты" },
  ],
};
