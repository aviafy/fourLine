import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ApartmentCalculator } from "@/components/apartment-calculator";
import calculatorStyles from "@/components/apartment-calculator.module.css";
import { ArticleGrid } from "@/components/article-card";
import { ProjectCard } from "@/components/projects";
import { RichText, plainText } from "@/components/rich-text";
import { PriceTable, ProjectPhoto, ServiceContactBar, ServiceOffer } from "@/components/service-offer";
import { ServiceList } from "@/components/service-list";
import { JsonLd, Label, PageIntro, ProposalBanner, TextLink } from "@/components/shared";
import { apartmentPriceBand, startingPrice } from "@/data/apartment-prices";
import { articlesForService } from "@/data/articles";
import { businessSchema, company, primaryPhone, serviceAreaSchema } from "@/data/company";
import { imagery } from "@/data/images";
import { publishedProjects } from "@/data/projects";
import { networkCablingTitle, serviceBySlug, services } from "@/data/services";
import { serviceContent } from "@/data/service-content";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { proposalDeliveryReady } from "@/lib/proposal-delivery";
import styles from "./service.module.css";

interface Props { params: Promise<{ slug: string }> }

const electricalInstallation = {
  slug: "electrical-installation",
  title: "ელექტრო სამონტაჟო სამუშაოები თბილისში",
  description: "ელექტრომონტაჟი თბილისში საცხოვრებელი და კომერციული შენობებისთვის. ვაწყობთ საკაბელო ტრასებს, ძალოვან და განათების ქსელებსა და დამიწების სისტემებს.",
  introduction: "თბილისში დეველოპერებისა და გენერალური კონტრაქტორებისთვის ვასრულებთ საცხოვრებელი და კომერციული შენობების ელექტრომონტაჟს. ვმუშაობთ შეთანხმებული პროექტის მიხედვით.",
  coordination: "მონტაჟის ეტაპებს მშენებლობის გრაფიკს ვარგებთ და სხვა სამონტაჟო გუნდებთან ვათანხმებთ. სამუშაოების დაწყებამდე ვთანხმდებით, მასალებს დამკვეთი მოგვაწვდის თუ მათ მოწოდებას VoltNet უზრუნველყოფს.",
};

const networkCabling = {
  slug: "network-infrastructure",
  title: networkCablingTitle,
  description: "თბილისში ოფისებსა და კომერციულ ობიექტებზე ვაწყობთ ინტერნეტისა და კომპიუტერულ ქსელებს: ვატარებთ კაბელებს, ვამონტაჟებთ ქსელურ როზეტებს და ვამოწმებთ ხაზებს.",
  introduction: "თბილისში ოფისებისა და კომერციული ობიექტებისთვის ვაწყობთ კომპიუტერული ქსელის ფიზიკურ ინფრასტრუქტურას. კაბელებს ვატარებთ სამუშაო წერტილებიდან საკომუნიკაციო კარადამდე და ხაზებს შეთანხმებული სპეციფიკაციით ვამოწმებთ.",
  quote: "ფასის დასათვლელად მოგვაწოდეთ ობიექტის მდებარეობა, ნახაზი ან ქსელის წერტილების რაოდენობა და სასურველი ვადა. თუ მასალები უკვე გაქვთ, ესეც მიუთითეთ.",
};

const schoolProject = publishedProjects.find(({ slug, origin }) => slug === "tbilisi-school-218" && origin === "founders");
const cableTrays = schoolProject?.gallery.find(({ src }) => src.endsWith("/metal-cable-trays.webp"));

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = serviceBySlug.get(slug);
  if (!service) notFound();
  const electrical = slug === electricalInstallation.slug ? electricalInstallation : undefined;
  const network = slug === networkCabling.slug ? networkCabling : undefined;
  const content = serviceContent[slug];
  return pageMetadata({
    title: content?.seoTitle ?? electrical?.title ?? network?.title ?? service.title,
    description: content?.seoDescription ?? electrical?.description ?? network?.description ?? service.summary,
    path: `/services/${slug}`,
    image: service.image ?? imagery.apartmentCeiling,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = serviceBySlug.get(slug);
  if (!service) notFound();
  const electrical = slug === electricalInstallation.slug ? electricalInstallation : undefined;
  const network = slug === networkCabling.slug ? networkCabling : undefined;
  const content = serviceContent[slug];
  const projectPhoto = electrical && schoolProject && cableTrays ? (
    <figure className={styles.projectPhoto}>
      <Image src={cableTrays.src} alt="ბეტონის ჭერზე დამაგრებული კაბელების შეკვრები და სამაგრები" width={720} height={1280}
        sizes="(max-width: 820px) 90vw, (max-width: 1440px) 44vw, 600px" preload />
      <figcaption>
        <strong>დამფუძნებლების გამოცდილება</strong>
        <span>საკაბელო სამუშაოები <Link href={`/projects/${schoolProject.slug}`}>თბილისის №218 საჯარო სკოლაში</Link>. შესრულებულია VoltNet-ის შექმნამდე.</span>
      </figcaption>
    </figure>
  ) : undefined;
  const href = `/services/${slug}`;
  const related = publishedProjects.filter((project) => project.services.includes(slug)).slice(0, 2);
  const guides = articlesForService(slug);
  const showCalculator = slug === "apartment-wiring" && Boolean(content?.priceTable);
  const example = showCalculator ? apartmentPriceBand(70) : undefined;
  const others = services.filter((entry) => entry.slug !== slug).slice(0, 3);
  const pictured = related.find(({ origin, cover }) => origin === "voltnet" && cover && cover.src === service.image?.src);
  return (
    <>
      <PageIntro items={[{ href: "/services", label: "მომსახურება" }, { href, label: network?.title ?? content?.breadcrumb ?? service.shortTitle }]}
        label="მომსახურება" title={electrical?.title ?? network?.title ?? content?.seoTitle ?? service.title}
        description={<ServiceOffer locale="ka" service={service} prices={content?.priceTable}
          introduction={electrical?.introduction ?? network?.introduction ?? service.introduction} />}
        image={service.image} visual={projectPhoto ?? (pictured && service.image && <ProjectPhoto locale="ka" image={service.image} project={pictured} />)} />
      <section className="section-pad">
        <div className="container detail-grid">
          <div><Label>სამონტაჟო სამუშაოები</Label><h2>სამუშაოს მოცულობა</h2>
            <ul className="scope-list">{service.scope.map((item) => <li key={item}>{item}</li>)}</ul></div>
          <aside className="detail-aside"><h3>{content?.aside?.title ?? (network ? "რა გვჭირდება ფასის დასათვლელად" : electrical ? "გრაფიკი და მასალები" : `რატომ ${company.name}`)}</h3>
            <p>{content?.aside?.text ?? network?.quote ?? electrical?.coordination ?? "სამუშაოების მოცულობას და მასალების მოწოდების ფორმას წინასწარ ვათანხმებთ. მონტაჟის ეტაპები მშენებლობის გრაფიკსა და სხვა სამონტაჟო გუნდების სამუშაოებს ერგება."}</p>
            {network || content?.aside
              ? <TextLink href="/contact#proposal">დაგვიკავშირდით ფასის შესათანხმებლად</TextLink>
              : <TextLink href="/about#founders">დამფუძნებლების გამოცდილება</TextLink>}
          </aside>
        </div>
      </section>
      {content && <section className={`section-pad ${styles.longform}`}>
        {showCalculator && content.priceTable && <div className="container">
          <PriceTable prices={content.priceTable} />
          <section id="calculator" aria-labelledby="calculator-title" className={calculatorStyles.section}>
            <h2 id="calculator-title">ბინის ელექტროგაყვანილობის ფასის კალკულატორი</h2>
            <p>მიუთითეთ ფართობი და ბინის მდგომარეობა. საწყისი ფასები ვრცელდება 40–120 მ² თეთრ კარკასზე თბილისსა და მცხეთაში.</p>
            <ApartmentCalculator deliveryReady={proposalDeliveryReady()} phone={primaryPhone?.number} />
            {example && <p className={calculatorStyles.example}>
              70 მ² თეთრ კარკასში ხელობა მინიმალური პაკეტით {startingPrice(example.basic)} იწყება,
              კომფორტული პაკეტით კი {startingPrice(example.comfort)}.
            </p>}
          </section>
        </div>}
        <div className="container detail-grid">
          <div>
            {!showCalculator && content.priceTable && <PriceTable prices={content.priceTable} />}
            {content.sections.map((section) => (
              <div id={section.id} key={section.heading} className={styles.block}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}><RichText text={paragraph} /></p>)}
              </div>
            ))}
            {content.photos && <div className={styles.block}>
              <h2>ჩვენი ნამუშევარი</h2>
              <div className={styles.workPhotos}>{content.photos.map((photo) => (
                <figure key={photo.src} className={styles.workPhoto}>
                  <Image src={photo.src} alt={photo.alt} width={960} height={1280} sizes="(max-width: 820px) 90vw, 330px" />
                  <figcaption>{photo.caption}</figcaption>
                </figure>
              ))}</div>
            </div>}
            {content.updated && <p className={styles.updated}>განახლებულია: <time dateTime={content.updated}>{new Date(content.updated).toLocaleDateString("ka-GE", { year: "numeric", month: "long", day: "numeric" })}</time></p>}
          </div>
          <aside className="detail-aside"><h3>ვისთვის არის</h3>
            <ul className="scope-list">{content.audience.map((item) => <li key={item}>{item}</li>)}</ul>
          </aside>
        </div>
      </section>}
      {content && content.faq.length > 0 && <section className={`section-pad ${styles.faq}`} aria-labelledby="service-faq-title">
        <div className="container">
          <Label>კითხვები</Label><h2 id="service-faq-title">ხშირად დასმული კითხვები</h2>
          <div className={styles.faqList}>{content.faq.map(({ question, answer }) => (
            <details key={question}><summary>{question}</summary><p><RichText text={answer} /></p></details>
          ))}</div>
        </div>
      </section>}
      {related.length > 0 && <section className="section-pad project-related"><div className="container">
        <div className="section-head"><h2>დაკავშირებული პროექტები</h2></div>
        <div className="project-grid">{related.map((project) => <ProjectCard project={project} key={project.slug} />)}</div>
      </div></section>}
      {guides.length > 0 && <section className="section-pad" aria-labelledby="service-articles-title"><div className="container">
        <div className="section-head"><h2 id="service-articles-title">სასარგებლო სტატიები</h2><TextLink href="/blog">ყველა სტატია</TextLink></div>
        <ArticleGrid entries={guides} heading="h3" />
      </div></section>}
      <section className="section-pad sibling-services">
        <div className="container">
          <div className="section-head"><h2>სხვა მომსახურებები</h2><TextLink href="/services">ყველა მომსახურება</TextLink></div>
          <ServiceList entries={others} />
        </div>
      </section>
      <ProposalBanner />
      <ServiceContactBar locale="ka" shortTitle={service.shortTitle} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Service", name: network?.title ?? service.title, description: network?.description ?? service.summary,
        url: absoluteUrl(href), serviceType: service.title,
        provider: businessSchema,
        areaServed: serviceAreaSchema,
        ...(content?.priceTable && { offers: { "@type": "AggregateOffer", priceCurrency: "GEL", lowPrice: content.priceTable.lowPrice } }),
      }} />
      {content && content.faq.length > 0 && <JsonLd data={{
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: content.faq.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: plainText(answer) } })),
      }} />}
    </>
  );
}
