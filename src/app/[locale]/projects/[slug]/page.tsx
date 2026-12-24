import Link from "next/link";
import { notFound } from "next/navigation";
import { LocalBanner, LocalIntro, LocalProjectCard } from "@/components/localized";
import { Photo, TextLink } from "@/components/shared";
import { publishedProjects } from "@/data/projects";
import { localProjects, localServices } from "@/i18n";
import { localPath } from "@/i18n/config";
import { pageMetadata } from "@/lib/seo";
import { pageLocale } from "../../locale";

interface Props { params: Promise<{ locale: string; slug: string }> }

export function generateStaticParams() {
  return publishedProjects.map(({ slug }) => ({ slug }));
}

async function pageData(params: Props["params"]) {
  const { locale, site } = await pageLocale(params);
  const { slug } = await params;
  const projects = localProjects(locale);
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();
  const related = projects.filter((entry) => entry.slug !== slug && entry.services.some((service) => project.services.includes(service))).slice(0, 2);
  return { locale, common: site.common, project, related };
}

export async function generateMetadata({ params }: Props) {
  const { locale, project } = await pageData(params);
  return pageMetadata({ title: project.name, description: project.overview, path: localPath(locale, `/projects/${project.slug}`), image: project.cover });
}

export default async function LocalProjectPage({ params }: Props) {
  const { locale, common, project, related } = await pageData(params);
  const founders = project.origin === "founders";
  const services = localServices(locale).filter(({ slug }) => project.services.includes(slug));
  return (
    <>
      <LocalIntro locale={locale} items={[{ path: "/projects", label: common.projects }, { path: `/projects/${project.slug}`, label: project.name }]}
        label={founders ? common.founderProjects : common.companyProjects} title={project.name} text={founders ? common.founderProjectsText : common.companyProjectsText} />
      <Photo image={project.cover} className="project-cover" sizes="100vw" preload />
      <section className="section-pad"><div className="container detail-grid">
        <div className="prose-block">
          <h2>{common.overview}</h2><p>{project.overview}</p>
          <h3>{common.scope}</h3><ul className="scope-list">{project.scope.map((item) => <li key={item}>{item}</li>)}</ul>
          <h3>{common.systems}</h3><ul className="scope-list">{project.systems.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        <aside className="detail-aside">
          <dl><dt>{common.location}</dt><dd>{project.location}</dd>{project.buildingType && <><dt>{common.buildingType}</dt><dd>{project.buildingType}</dd></>}</dl>
          <ul>{services.map(({ slug, shortTitle }) => <li key={slug}><TextLink href={localPath(locale, `/services/${slug}`)}>{shortTitle}</TextLink></li>)}</ul>
        </aside>
      </div></section>
      <section className="container project-gallery" aria-labelledby="gallery-title">
        <div className="section-head"><h2 id="gallery-title">{common.gallery}</h2></div>
        <ul className="project-grid">{project.gallery.map((image) => (
          <li key={image.src}><Link href={image.src} aria-label={`${image.alt} (${common.fullSize})`}><Photo image={image} sizes="(max-width: 700px) 94vw, 43vw" /></Link></li>
        ))}</ul>
      </section>
      {related.length > 0 && <section className="section-pad project-related"><div className="container">
        <div className="section-head"><h2>{common.relatedProjects}</h2></div>
        <div className="project-grid">{related.map((entry) => <LocalProjectCard key={entry.slug} locale={locale} project={entry} />)}</div>
      </div></section>}
      <LocalBanner locale={locale} />
    </>
  );
}
