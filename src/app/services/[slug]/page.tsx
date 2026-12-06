import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectCard } from "@/components/projects";
import { ServiceList } from "@/components/service-list";
import { JsonLd, Label, PageIntro, ProposalBanner, TextLink } from "@/components/shared";
import { company, siteUrl } from "@/data/company";
import { publishedProjects } from "@/data/projects";
import { serviceBySlug, services } from "@/data/services";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import styles from "./service.module.css";

interface Props { params: Promise<{ slug: string }> }

const electricalInstallation = {
  slug: "electrical-installation",
  title: "ელექტრომონტაჟი თბილისში",
  description: "ელექტრომონტაჟი თბილისში საცხოვრებელი და კომერციული შენობებისთვის. ვაწყობთ საკაბელო ტრასებს, ძალოვან და განათების ქსელებსა და დამიწების სისტემებს.",
  introduction: "თბილისში დეველოპერებისა და გენერალური კონტრაქტორებისთვის ვასრულებთ საცხოვრებელი და კომერციული შენობების ელექტრომონტაჟს. ვმუშაობთ შეთანხმებული პროექტის მიხედვით.",
  coordination: "მონტაჟის ეტაპებს მშენებლობის გრაფიკს ვარგებთ და სხვა სამონტაჟო გუნდებთან ვათანხმებთ. სამუშაოების დაწყებამდე ვთანხმდებით, მასალებს დამკვეთი მოგვაწვდის თუ მათ მოწოდებას VoltNet უზრუნველყოფს.",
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
  return pageMetadata({
    title: electrical?.title ?? service.title,
    description: electrical?.description ?? service.summary,
    path: `/services/${slug}`,
    image: service.image,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = serviceBySlug.get(slug);
  if (!service) notFound();
  const electrical = slug === electricalInstallation.slug ? electricalInstallation : undefined;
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
  const others = services.filter((entry) => entry.slug !== slug).slice(0, 3);
  return (
    <>
      <PageIntro items={[{ href: "/services", label: "მომსახურება" }, { href, label: service.shortTitle }]}
        label="მომსახურება" title={electrical?.title ?? service.title} description={electrical?.introduction ?? service.introduction}
        image={service.image} visual={projectPhoto} />
      <section className="section-pad">
        <div className="container detail-grid">
          <div><Label>სამონტაჟო სამუშაოები</Label><h2>სამუშაოს მოცულობა</h2>
            <ul className="scope-list">{service.scope.map((item) => <li key={item}>{item}</li>)}</ul></div>
          <aside className="detail-aside"><h3>{electrical ? "გრაფიკი და მასალები" : `რატომ ${company.name}`}</h3>
            <p>{electrical?.coordination ?? "სამუშაოების მოცულობას და მასალების მოწოდების ფორმას წინასწარ ვათანხმებთ. მონტაჟის ეტაპები მშენებლობის გრაფიკსა და სხვა სამონტაჟო გუნდების სამუშაოებს ერგება."}</p>
            <TextLink href="/about#founders">დამფუძნებლების გამოცდილება</TextLink>
          </aside>
        </div>
      </section>
      {related.length > 0 && <section className="section-pad project-related"><div className="container">
        <div className="section-head"><h2>დაკავშირებული პროექტები</h2></div>
        <div className="project-grid">{related.map((project) => <ProjectCard project={project} key={project.slug} />)}</div>
      </div></section>}
      <section className="section-pad sibling-services">
        <div className="container">
          <div className="section-head"><h2>სხვა მომსახურებები</h2><TextLink href="/services">ყველა მომსახურება</TextLink></div>
          <ServiceList entries={others} />
        </div>
      </section>
      <ProposalBanner />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Service", name: service.title, description: service.summary,
        url: absoluteUrl(href), provider: { "@type": "Organization", name: company.name, url: siteUrl.href },
        areaServed: { "@type": "Country", name: "Georgia" },
      }} />
    </>
  );
}
