import Link from "next/link";
import { ArrowUpRight, EvCharger, MessageCircle, Phone, Plug } from "lucide-react";
import { Founders } from "@/components/founders";
import { Partners } from "@/components/partners";
import { ProjectCard } from "@/components/projects";
import { ServiceList } from "@/components/service-list";
import { ContactButton, JsonLd, Label, Photo, ProposalBanner, TextLink } from "@/components/shared";
import { company, siteUrl, whatsappUrl } from "@/data/company";
import { imagery } from "@/data/images";
import { processSteps } from "@/data/process";
import { isPublishedProject, projects, publishedProjects } from "@/data/projects";
import { networkCablingTitle, serviceBySlug } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

const headlineStart = "ელექტროობა და";
const headlineEnd = "სუსტი დენები";

const homeServices = [
  ["electrical-installation", "ელექტროგაყვანილობა და ელექტრომონტაჟი"],
  ["fire-safety", "სახანძრო სიგნალიზაციის სისტემები"],
  ["network-infrastructure", networkCablingTitle],
  ["cctv-installation", "ვიდეომეთვალყურეობისა და უსაფრთხოების სისტემები"],
].flatMap(([slug, shortTitle]) => {
  const service = serviceBySlug.get(slug);
  return service ? [{ ...service, shortTitle }] : [];
});

export const metadata = pageMetadata({
  title: `ელექტრო და სუსტი დენების სისტემების მონტაჟი | ${company.name}`,
  description: "თბილისში სამშენებლო და სარეაბილიტაციო პროექტებისთვის ვასრულებთ ელექტრომონტაჟს, ქსელების კაბელირებას, სახანძრო სიგნალიზაციისა და ვიდეომეთვალყურეობის სისტემების მონტაჟს.",
  path: "/",
});

export default function Home() {
  const featured = publishedProjects.filter((project) => project.featured);
  const shown = (featured.length ? featured : publishedProjects.length ? publishedProjects : projects).slice(0, 3);
  const hasProjects = shown.some(isPublishedProject);

  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: company.name,
        url: siteUrl.href,
        inLanguage: "ka",
      }} />
      <section className="hero">
        <Photo image={imagery.hero} className="hero-photo" sizes="100vw" preload />
        <div className="container hero-content">
          <span className="hero-tagline" lang="en">ELECTRICAL &amp; LOW VOLTAGE SYSTEMS</span>
          <h1>{headlineStart} <span>{headlineEnd}</span></h1>
          <p>სისტემების მონტაჟი სამშენებლო და სარეაბილიტაციო პროექტებისთვის</p>
          <div className="hero-actions">
            {company.phones[0] ? (
              <>
                <a className="button button-accent" href={`tel:${company.phones[0].number}`}><Phone size={17} aria-hidden />{company.phones[0].label}</a>
                <a className="button button-glass" href={whatsappUrl(company.phones[0].number, "გამარჯობა! VoltNet-ის საიტიდან გწერთ.")} target="_blank" rel="noopener">
                  <MessageCircle size={17} aria-hidden />WhatsApp
                </a>
              </>
            ) : <ContactButton />}
          </div>
        </div>
      </section>

      <section className="services-home" aria-label="მომსახურება">
        <div className="container">
          <ServiceList entries={homeServices} compact />
        </div>
      </section>

      <section className="ev-band call-out-band" aria-labelledby="call-out-band-title">
        <div className="container ev-band-inner">
          <span className="ev-band-icon"><Plug size={30} strokeWidth={1.6} aria-hidden /></span>
          <div><h2 id="call-out-band-title">ელექტრიკი გამოძახებით თბილისში</h2><p>როზეტი, ავტომატი, ჭაღის დაკიდება, დენის გათიშვა. 100 ₾-დან, ყოველდღე 9:00–24:00.</p></div>
          <Link className="button" href="/services/electrician-call-out">ელექტრიკის გამოძახება <ArrowUpRight size={17} aria-hidden /></Link>
        </div>
      </section>
      <section className="ev-band" aria-labelledby="ev-band-title">
        <div className="container ev-band-inner">
          <span className="ev-band-icon"><EvCharger size={30} strokeWidth={1.6} aria-hidden /></span>
          <div>
            <h2 id="ev-band-title">ელექტრომობილის დამტენის მონტაჟი</h2>
            <p>სახლში, კორპუსის პარკინგსა და ბიზნესში. ყველა ბრენდი, Type 2 და GB/T. მონტაჟი 250 ₾-დან.</p>
          </div>
          <Link className="button" href="/services/ev-charger-installation">დეტალურად <ArrowUpRight size={17} aria-hidden /></Link>
        </div>
      </section>

      <section className="intro section-pad" id="intro">
        <div className="container intro-grid">
          <div><Label>ჩვენ შესახებ</Label></div>
          <div>
            <h2>ელექტროსისტემები<br className="desktop-break" /> თანამედროვე შენობებისთვის</h2>
            <p>ვმუშაობთ დეველოპერებთან და გენერალურ კონტრაქტორებთან თბილისში. მსხვილ პროექტებს საქართველოს მასშტაბით ვიღებთ.</p>
            <TextLink href="/about">გაიცანით {company.name}</TextLink>
          </div>
        </div>
      </section>

      <section className="section-pad selected-projects">
        <div className="container">
          <div className="section-head">
            <div><Label>პორტფოლიო</Label><h2>{hasProjects ? "შერჩეული პროექტები" : "პროექტები და გამოცდილება"}</h2></div>
            <TextLink href="/projects">პორტფოლიოს ნახვა</TextLink>
          </div>
          <div className="project-grid">{shown.map((project) => <ProjectCard project={project} key={project.slug} />)}</div>
        </div>
      </section>

      <Founders />

      <section className="section-pad why-section">
        <div className="container why-grid">
          <Photo image={imagery.conduit} sizes="(max-width: 800px) 94vw, (max-width: 1340px) 44vw, 600px" />
          <div>
            <Label>თანამშრომლობა</Label>
            <h2>რატომ {company.name}</h2>
            <dl className="reason-list">
              <div><dt>ერთი სამონტაჟო პაკეტი</dt><dd>ელექტრო და სუსტი დენების სამუშაოებს საერთო გრაფიკით ვგეგმავთ.</dd></div>
              <div><dt>მასალების მოწოდების არჩევანი</dt><dd>შეგვიძლია ვიმუშაოთ თქვენი მასალებით ან მოწოდება ჩვენ ავიღოთ.</dd></div>
              <div><dt>ობიექტის მასშტაბზე მორგებული გუნდი</dt><dd>სამუშაო ძალას ეტაპებისა და პროექტის საჭიროებების მიხედვით ვზრდით.</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section-pad process-section">
        <div className="container">
          <div className="section-head"><div><Label>სამუშაო პროცესი</Label><h2>პირველი განხილვიდან ჩაბარებამდე</h2></div></div>
          <ol className="process-grid">
            {processSteps.map((step, index) => <li key={step.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{step.title}</h3><p>{step.description}</p></li>)}
          </ol>
        </div>
      </section>

      <Photo image={imagery.facade} className="photo-strip" sizes="100vw" />
      <Partners />
      <ProposalBanner />
    </>
  );
}
