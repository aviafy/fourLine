import { HomeServices } from "@/components/home-services";
import { LocalBanner, LocalFounders, LocalProjectCard } from "@/components/localized";
import { Partners } from "@/components/partners";
import { HomeHero } from "@/components/home-hero";
import { JsonLd, Label, Photo, TextLink } from "@/components/shared";
import { company } from "@/data/company";
import { localProjects } from "@/i18n";
import { localPath } from "@/i18n/config";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { pageLocale, type LocaleParams } from "./locale";

export async function generateMetadata({ params }: LocaleParams) {
  const { locale, site: { home } } = await pageLocale(params);
  return pageMetadata({ title: home.title, description: home.description, path: localPath(locale, "/"), image: home.hero });
}

export default async function LocalHome({ params }: LocaleParams) {
  const { locale, site } = await pageLocale(params);
  const { home, common } = site;
  const projects = localProjects(locale).filter(({ featured }) => featured).slice(0, 3);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: company.name, url: absoluteUrl(localPath(locale, "/")), inLanguage: locale }} />
      <HomeHero locale={locale} headline={home.headline} lead={home.lead} />
      <HomeServices locale={locale} label={common.services} />

      <section className="intro section-pad"><div className="container intro-grid">
        <div><Label>{common.about}</Label></div>
        <div><h2>{home.intro.heading}</h2><p>{home.intro.text}</p><TextLink href={localPath(locale, "/about")}>{home.intro.link}</TextLink></div>
      </div></section>
      <section className="section-pad selected-projects"><div className="container">
        <div className="section-head">
          <div><Label>{home.portfolio.label}</Label><h2>{home.portfolio.heading}</h2></div>
          <TextLink href={localPath(locale, "/projects")}>{common.viewPortfolio}</TextLink>
        </div>
        <div className="project-grid">{projects.map((project) => <LocalProjectCard key={project.slug} locale={locale} project={project} />)}</div>
      </div></section>
      <LocalFounders locale={locale} />
      <section className="section-pad why-section"><div className="container why-grid">
        <Photo image={home.why.image} sizes="(max-width: 800px) 94vw, (max-width: 1340px) 44vw, 600px" />
        <div><Label>{home.why.label}</Label><h2>{home.why.heading}</h2>
          <dl className="reason-list">{home.why.reasons.map(({ title, text }) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl></div>
      </div></section>
      <section className="section-pad process-section"><div className="container">
        <div className="section-head"><div><Label>{home.process.label}</Label><h2>{home.process.heading}</h2></div></div>
        <ol className="process-grid">{home.process.steps.map(({ title, text }, index) => <li key={title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </div></section>
      <Partners locale={locale} />
      <LocalBanner locale={locale} />
    </>
  );
}
