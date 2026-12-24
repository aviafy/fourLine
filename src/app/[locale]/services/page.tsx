import { LocalBanner, LocalIntro } from "@/components/localized";
import { ServiceList } from "@/components/service-list";
import { TextSections } from "@/components/text-sections";
import { localServices } from "@/i18n";
import { localPath } from "@/i18n/config";
import { pageMetadata } from "@/lib/seo";
import { pageLocale, type LocaleParams } from "../locale";

export async function generateMetadata({ params }: LocaleParams) {
  const { locale, site: { servicesPage, home } } = await pageLocale(params);
  return pageMetadata({ title: servicesPage.title, description: servicesPage.description, path: localPath(locale, "/services"), image: home.hero });
}

export default async function LocalServices({ params }: LocaleParams) {
  const { locale, site: { servicesPage: page, common } } = await pageLocale(params);
  return (
    <>
      <LocalIntro locale={locale} items={[{ path: "/services", label: common.services }]} label={page.label} title={page.heading} text={page.introduction} />
      <section className="section-pad listing-section" aria-labelledby="services-list-title">
        <div className="container"><h2 id="services-list-title" className="sr-only">{common.allServices}</h2><ServiceList entries={localServices(locale)} locale={locale} /></div>
      </section>
      <TextSections sections={page.sections} locale={locale} />
      <LocalBanner locale={locale} />
    </>
  );
}
