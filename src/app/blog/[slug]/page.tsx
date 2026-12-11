import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleGrid, formatDate } from "@/components/article-card";
import { RichText, plainText } from "@/components/rich-text";
import { JsonLd, Label, PageIntro, ProposalBanner, TextLink } from "@/components/shared";
import { articleBySlug, articles } from "@/data/articles";
import { company, siteUrl } from "@/data/company";
import { serviceContent } from "@/data/service-content";
import { serviceBySlug } from "@/data/services";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import styles from "../blog.module.css";

interface Props { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const article = articleBySlug.get(slug);
  if (!article) notFound();
  return pageMetadata({ title: article.seoTitle, description: article.description, path: `/blog/${slug}`, image: article.image });
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articleBySlug.get(slug);
  if (!article) notFound();
  const href = `/blog/${slug}`;
  const linkedServices = article.services.map((entry) => serviceBySlug.get(entry)).filter((entry) => entry !== undefined);
  const others = articles.filter((entry) => entry.slug !== slug)
    .sort((a, b) => Number(b.services.some((s) => article.services.includes(s))) - Number(a.services.some((s) => article.services.includes(s))))
    .slice(0, 3);
  return (
    <>
      <PageIntro items={[{ href: "/blog", label: "სტატიები" }, { href, label: article.title }]}
        label={`${formatDate(article.datePublished)} · ${article.readingMinutes} წთ კითხვა`} title={article.title} description={article.lead} image={article.image} />
      <section className="section-pad">
        <div className={`container ${styles.article}`}>
          <article className={styles.body}>
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}><RichText text={paragraph} /></p>)}
                {section.list && <ul>{section.list.map((item) => <li key={item}><RichText text={item} /></li>)}</ul>}
              </section>
            ))}
          </article>
          <aside className={`detail-aside ${styles.aside}`}>
            <h3>დაგჭირდათ ელექტრიკოსი?</h3>
            <p>{company.name} ამ სამუშაოს თბილისში ასრულებს. გამოგვიგზავნეთ ობიექტის ფოტოები და გეტყვით სავარაუდო ფასს.</p>
            <ul>{linkedServices.map((service) => (
              <li key={service.slug}><Link href={`/services/${service.slug}`}>{serviceContent[service.slug]?.seoTitle ?? service.title}</Link></li>
            ))}</ul>
            <p>{company.phones.map(({ label, number }) => <a key={number} href={`tel:${number}`} style={{ display: "block" }}>{label}</a>)}</p>
            <TextLink href="/contact#proposal">დაგვიკავშირდით</TextLink>
          </aside>
        </div>
      </section>
      {article.faq.length > 0 && <section className={`section-pad ${styles.faq}`} aria-labelledby="article-faq-title">
        <div className="container">
          <Label>კითხვები</Label><h2 id="article-faq-title">ხშირად დასმული კითხვები</h2>
          <div className={styles.faqList}>{article.faq.map(({ question, answer }) => (
            <details key={question}><summary>{question}</summary><p>{answer}</p></details>
          ))}</div>
        </div>
      </section>}
      <section className="section-pad sibling-services">
        <div className="container">
          <div className="section-head"><h2>სხვა სტატიები</h2><TextLink href="/blog">ყველა სტატია</TextLink></div>
          <ArticleGrid entries={others} heading="h3" />
        </div>
      </section>
      <ProposalBanner />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "BlogPosting", headline: article.title, description: article.description,
        url: absoluteUrl(href), mainEntityOfPage: absoluteUrl(href), inLanguage: "ka",
        datePublished: article.datePublished, dateModified: article.dateModified ?? article.datePublished,
        image: absoluteUrl(article.image.src),
        author: { "@type": "Organization", "@id": `${siteUrl.href}#business`, name: company.name, url: siteUrl.href },
        publisher: { "@type": "Organization", name: company.name, url: siteUrl.href, logo: { "@type": "ImageObject", url: absoluteUrl(company.logoPath) } },
        about: linkedServices.map((service) => ({ "@type": "Service", name: service.title, url: absoluteUrl(`/services/${service.slug}`) })),
        articleBody: article.sections.map((section) => [section.heading, ...section.paragraphs, ...(section.list ?? [])].map(plainText).join("\n")).join("\n\n"),
      }} />
      {article.faq.length > 0 && <JsonLd data={{
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: article.faq.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
      }} />}
    </>
  );
}
