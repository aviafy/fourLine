// Language settings shared by server and browser code. Keep page texts out of this file.
export const locales = ["ka", "en", "ru"] as const;
export type Locale = (typeof locales)[number];
/** Languages other than Georgian, which stays at the root URLs. */
export type ForeignLocale = Exclude<Locale, "ka">;
export const foreignLocales: ForeignLocale[] = ["en", "ru"];

/** Address of a Georgian path in another language: ("ru", "/about") gives "/ru/about". */
export function localPath(locale: Locale, path: string) {
  return locale === "ka" ? path : `/${locale}${path === "/" ? "" : path}`;
}

/** Splits "/ru/about" into its language and the matching Georgian path. */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  const locale = foreignLocales.find((code) => pathname === `/${code}` || pathname.startsWith(`/${code}/`));
  return locale ? { locale, path: pathname.slice(locale.length + 1) || "/" } : { locale: "ka", path: pathname };
}

/** Header, skip link and contact bar. */
export const ui: Record<Locale, {
  code: string; name: string; tagline: string; home: string; skip: string; menu: string; openMenu: string; closeMenu: string; languages: string;
  contactUs: string; quickContact: string; call: string; greeting: string;
}> = {
  ka: {
    code: "ქარ", name: "ქართული", tagline: "ელექტროობა და სუსტი დენები", home: "მთავარი", skip: "ძირითად შინაარსზე გადასვლა",
    menu: "მთავარი მენიუ", openMenu: "მენიუს გახსნა", closeMenu: "მენიუს დახურვა", languages: "ენის არჩევა",
    contactUs: "დაგვიკავშირდით", quickContact: "სწრაფი კავშირი", call: "დარეკვა", greeting: "გამარჯობა! VoltNet-ის საიტიდან გწერთ.",
  },
  en: {
    code: "EN", name: "English", tagline: "Electrical and low-voltage systems", home: "home", skip: "Skip to main content",
    menu: "Main menu", openMenu: "Open menu", closeMenu: "Close menu", languages: "Choose language",
    contactUs: "Contact us", quickContact: "Quick contact", call: "Call", greeting: "Hello! I am writing from the VoltNet website.",
  },
  ru: {
    code: "RU", name: "Русский", tagline: "Электрика и слаботочные системы", home: "главная", skip: "Перейти к содержанию",
    menu: "Главное меню", openMenu: "Открыть меню", closeMenu: "Закрыть меню", languages: "Выбор языка",
    contactUs: "Связаться", quickContact: "Быстрая связь", call: "Позвонить", greeting: "Здравствуйте! Пишу с сайта VoltNet.",
  },
};
