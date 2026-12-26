import { LocalBanner, LocalFounders, LocalIntro } from "@/components/localized";
import { Partners } from "@/components/partners";
import { Label, TextLink } from "@/components/shared";
import { localPath } from "@/i18n/config";
import { pageMetadata } from "@/lib/seo";
import { pageLocale, type LocaleParams } from "../locale";

export async function generateMetadata({ params }: LocaleParams) {
  const { locale, site: { aboutPage, home } } = await pageLocale(params);
  return pageMetadata({ title: aboutPage.title, description: aboutPage.description, path: localPath(locale, "/about"), image: home.hero });
}

export default async function LocalAbout({ params }: LocaleParams) {
  const { locale, site: { aboutPage: page, common } } = await pageLocale(params);
  return (
    <>
      <LocalIntro locale={locale} items={[{ path: "/about", label: common.about }]} label={page.label} title={page.heading} text={page.introduction} />
      <LocalFounders locale={locale} full />
      <section className="section-pad"><div className="container intro-grid">
        <div><Label>{page.how.label}</Label></div>
        <div className="prose-block"><h2>{page.how.heading}</h2>
          {page.how.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <TextLink href={localPath(locale, "/services")}>{common.allServices}</TextLink></div>
      </div></section>
      <Partners locale={locale} />
      <LocalBanner locale={locale} />
    </>
  );
}
