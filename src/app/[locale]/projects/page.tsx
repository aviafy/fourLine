import { LocalBanner, LocalIntro, LocalProjectCard } from "@/components/localized";
import { TextSections } from "@/components/text-sections";
import { localProjects } from "@/i18n";
import { localPath } from "@/i18n/config";
import { pageMetadata } from "@/lib/seo";
import { pageLocale, type LocaleParams } from "../locale";

export async function generateMetadata({ params }: LocaleParams) {
  const { locale, site: { projectsPage, home } } = await pageLocale(params);
  return pageMetadata({ title: projectsPage.title, description: projectsPage.description, path: localPath(locale, "/projects"), image: home.hero });
}

export default async function LocalProjects({ params }: LocaleParams) {
  const { locale, site: { projectsPage: page, common } } = await pageLocale(params);
  const projects = localProjects(locale);
  const groups = [
    { origin: "founders", label: common.founderProjects, text: common.founderProjectsText },
    { origin: "voltnet", label: common.companyProjects, text: common.companyProjectsText },
  ].map((group) => ({ ...group, entries: projects.filter(({ origin }) => origin === group.origin) })).filter(({ entries }) => entries.length);
  return (
    <>
      <LocalIntro locale={locale} items={[{ path: "/projects", label: common.projects }]} label={page.label} title={page.heading} text={page.introduction} />
      <section className="section-pad listing-section" aria-label={page.label}><div className="container">
        {groups.map(({ origin, label, text, entries }) => (
          <section className="project-group" key={origin} aria-labelledby={`portfolio-${origin}`}>
            <div className="section-head"><div><h2 id={`portfolio-${origin}`}>{label}</h2><p>{text}</p></div></div>
            <div className="project-grid">{entries.map((project) => <LocalProjectCard key={project.slug} locale={locale} project={project} />)}</div>
          </section>
        ))}
      </div></section>
      <TextSections sections={page.sections} locale={locale} />
      <LocalBanner locale={locale} />
    </>
  );
}
