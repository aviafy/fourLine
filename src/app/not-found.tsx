import { LocaleSwitch } from "@/components/locale";
import { Label, TextLink } from "@/components/shared";
import { localPath, type Locale } from "@/i18n/config";

const text: Record<Locale, { heading: string; hint: string; home: string; services: string }> = {
  ka: { heading: "გვერდი ვერ მოიძებნა", hint: "გადადით მთავარ გვერდზე ან იხილეთ მომსახურებების ჩამონათვალი.", home: "მთავარი გვერდი", services: "მომსახურება" },
  en: { heading: "Page not found", hint: "Go to the home page or see the list of services.", home: "Home page", services: "Services" },
  ru: { heading: "Страница не найдена", hint: "Перейдите на главную или посмотрите список услуг.", home: "Главная", services: "Услуги" },
};

function Message({ locale }: { locale: Locale }) {
  const { heading, hint, home, services } = text[locale];
  return <>
    <h1>{heading}</h1><p>{hint}</p>
    <div className="flex flex-wrap gap-6"><TextLink href={localPath(locale, "/")}>{home}</TextLink><TextLink href={localPath(locale, "/services")}>{services}</TextLink></div>
  </>;
}

export default function NotFound() {
  return <section className="container section-pad prose-block">
    <Label>404</Label><LocaleSwitch ka={<Message locale="ka" />} en={<Message locale="en" />} ru={<Message locale="ru" />} />
  </section>;
}
