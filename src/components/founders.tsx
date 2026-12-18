import { UserRound } from "lucide-react";
import { founders } from "@/data/founders";
import { publishedProjects } from "@/data/projects";
import { Label, Photo, TextLink } from "./shared";

// Only founders with an approved name are shown; empty placeholders stay in data until filled.
const visibleFounders = founders.filter((founder) => founder.name);

export function Founders({ full = false }: { full?: boolean }) {
  if (visibleFounders.length === 0) return null;
  const gridClass = ["founders-grid", full && "founders-grid-full", visibleFounders.length === 1 && "founders-grid-single"].filter(Boolean).join(" ");
  return (
    <section className="founders-section section-pad" id="founders">
      <div className="container">
        <div className="section-head founders-head">
          <div><Label>დამფუძნებლები</Label><h2>გამოცდილება, რომელიც<br className="desktop-break" /> დგას VoltNet-ის უკან</h2></div>
          <p>VoltNet ახლად დაფუძნებული კომპანიაა. მის საფუძველს დამფუძნებლების მრავალწლიანი პრაქტიკული გამოცდილება ქმნის.</p>
        </div>
        <div className={gridClass}>
          {visibleFounders.map((founder) => {
            const related = publishedProjects.filter((project) => founder.selectedProjects.includes(project.slug));
            const fullBiography = full ? founder.fullBiography : [];
            return (
              <article key={founder.id} className="founder-card">
                {founder.portrait ? <Photo image={founder.portrait} sizes="(max-width: 700px) 94vw, 42vw" /> : (
                  <div className="portrait-placeholder">
                    <UserRound size={82} strokeWidth={0.7} aria-hidden />
                    <span>პორტრეტი დაემატება</span>
                  </div>
                )}
                <div className="founder-details">
                  <p className="founder-role">{founder.position}{!founder.name && founder.yearsOfExperience !== undefined && ` · ≈ ${founder.yearsOfExperience} წელი`}</p>
                  <h3>{founder.name}</h3>
                  {fullBiography.length > 0
                    ? fullBiography.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
                    : <p>{founder.shortBiography ?? "სახელი, პროფესიული ბიოგრაფია და სპეციალიზაცია დაემატება."}</p>}
                  {full && founder.approach && <p>{founder.approach}</p>}
                  {full && founder.specializations.length > 0 && <ul className="scope-list">{founder.specializations.map((item) => <li key={item}>{item}</li>)}</ul>}
                  {related.length > 0 && <ul className="founder-links">{related.map((project) => (
                    <li key={project.slug}><TextLink href={`/projects/${project.slug}`}>{project.name}</TextLink></li>
                  ))}</ul>}
                </div>
              </article>
            );
          })}
        </div>
        {!full && <div className="founders-more"><TextLink href="/about#founders">დამფუძნებლების შესახებ</TextLink></div>}
      </div>
    </section>
  );
}
