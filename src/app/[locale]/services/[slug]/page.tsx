import Image from "next/image";
import { notFound } from "next/navigation";
import { LocalBanner, LocalIntro, LocalProjectCard } from "@/components/localized";
import { RichText, plainText } from "@/components/rich-text";
import { ServiceList } from "@/components/service-list";
import { JsonLd, Label, TextLink } from "@/components/shared";
import { addressSchema, company, serviceAreaSchema, siteUrl } from "@/data/company";
import { services } from "@/data/services";
import { localPriceTable, localProjects, localServices, translationsUpdated } from "@/i18n";
import { localPath } from "@/i18n/config";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import styles from "../../../services/[slug]/service.module.css";
import { pageLocale } from "../../locale";

interface Props { params: Promise<{ locale: string; slug: string }> }

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

async function pageData(params: Props["params"]) {
  const { locale, site } = await pageLocale(params);
  const { slug } = await params;
  const entries = localServices(locale);
  const service = entries.find((entry) => entry.slug === slug);
  if (!service) notFound();
  return { locale, site, service, others: entries.filter((entry) => entry.slug !== slug).slice(0, 3) };
}

export async function generateMetadata({ params }: Props) {
  const { locale, service } = await pageData(params);
  return pageMetadata({ title: service.title, description: service.description, path: localPath(locale, `/services/${service.slug}`), image: service.image });
}

export default async function LocalServicePage({ params }: Props) {
  const { locale, site: { common, updated }, service, others } = await pageData(params);
  const path = `/services/${service.slug}`;
  const contact = localPath(locale, "/contact");
  const priceTable = localPriceTable(locale, service.slug);
  const related = localProjects(locale).filter((project) => project.services.includes(service.slug)).slice(0, 2);
  return (
    <>
      <LocalIntro locale={locale} items={[{ path: "/services", label: common.services }, { path, label: service.shortTitle }]}
        label={common.services} title={service.title} text={service.introduction} image={service.image} />
      <section className="section-pad"><div className="container detail-grid">
        <div><Label>{common.work}</Label><h2>{common.scope}</h2>
          <ul className="scope-list">{service.scope.map((item) => <li key={item}>{item}</li>)}</ul></div>
        <aside className="detail-aside">
          {service.aside && <><h3>{service.aside.title}</h3><p>{service.aside.text}</p></>}
          <TextLink href={contact}>{common.priceLink}</TextLink>
        </aside>
      </div></section>
      <section className={`section-pad ${styles.longform}`}><div className="container detail-grid">
        <div className="min-w-0">
          {priceTable && <div className={styles.block}>
            <h2>{priceTable.heading}</h2>
            <div className={styles.tableWrap}><table className={styles.priceTable}>
              <thead><tr>{priceTable.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
              <tbody>{priceTable.rows.map(({ label, values }) => <tr key={label}><th scope="row">{label}</th>{values.map((value, index) => <td key={index}>{value}</td>)}</tr>)}</tbody>
            </table></div>
            <p>{priceTable.note}</p>
          </div>}
          {service.sections.map(({ heading, paragraphs }) => (
            <div key={heading} className={styles.block}><h2>{heading}</h2>{paragraphs.map((paragraph) => <p key={paragraph}><RichText text={paragraph} locale={locale} /></p>)}</div>
          ))}
          {service.photos && <div className={styles.block}>
            <h2>{service.work?.heading ?? common.ourWork}</h2>
            {service.work && <p><RichText text={service.work.text} locale={locale} /></p>}
            <div className={styles.workPhotos}>{service.photos.map(({ src, alt, caption }) => (
              <figure key={src} className={styles.workPhoto}>
                <Image src={src} alt={alt} width={960} height={1280} sizes="(max-width: 820px) 90vw, 330px" />
                <figcaption>{caption}</figcaption>
              </figure>
            ))}</div>
          </div>}
          <p className={styles.updated}>{updated}: <time dateTime={translationsUpdated}>{new Date(translationsUpdated).toLocaleDateString(locale === "en" ? "en-GB" : "ru-RU", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })}</time></p>
        </div>
        <aside className="detail-aside"><h3>{common.audience}</h3><ul className="scope-list">{service.audience.map((item) => <li key={item}>{item}</li>)}</ul></aside>
      </div></section>
      <section className={`section-pad ${styles.faq}`} aria-labelledby="service-faq-title"><div className="container">
        <Label>{common.faqLabel}</Label><h2 id="service-faq-title">{common.faq}</h2>
        <div className={styles.faqList}>{service.faq.map(({ question, answer }) => (
          <details key={question}><summary>{question}</summary><p><RichText text={answer} locale={locale} /></p></details>
        ))}</div>
      </div></section>
      {related.length > 0 && <section className="section-pad project-related"><div className="container">
        <div className="section-head"><h2>{common.relatedProjects}</h2></div>
        <div className="project-grid">{related.map((project) => <LocalProjectCard key={project.slug} locale={locale} project={project} />)}</div>
      </div></section>}
      <section className="section-pad sibling-services"><div className="container">
        <div className="section-head"><h2>{common.otherServices}</h2><TextLink href={localPath(locale, "/services")}>{common.allServices}</TextLink></div>
        <ServiceList entries={others} locale={locale} />
      </div></section>
      <LocalBanner locale={locale} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Service", name: service.title, description: service.description,
        url: absoluteUrl(localPath(locale, path)), serviceType: service.shortTitle,
        provider: { "@type": "Electrician", "@id": `${siteUrl.href}#business`, name: company.name, url: siteUrl.href, address: addressSchema },
        areaServed: serviceAreaSchema,
        ...(priceTable && { offers: { "@type": "AggregateOffer", priceCurrency: "GEL", lowPrice: priceTable.lowPrice } }),
      }} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "FAQPage", inLanguage: locale,
        mainEntity: service.faq.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: plainText(answer) } })),
      }} />
    </>
  );
}
