import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { Breadcrumbs, Label, Photo, TextLink } from "@/components/shared";
import { company } from "@/data/company";
import { imagery } from "@/data/images";
import { vacancies, vacancyCandidates, vacancyOffer, vacancyPage, vacancyWork } from "@/data/vacancies";
import { pageMetadata } from "@/lib/seo";
import styles from "./vacancies.module.css";

export const metadata = pageMetadata({
  title: vacancyPage.seoTitle,
  description: vacancyPage.seoDescription,
  path: vacancyPage.path,
  image: imagery.vacancies,
});

function PointList({ items }: { items: string[] }) {
  return <ul className="scope-list">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

export default function VacanciesPage() {
  return (
    <>
      <section className={`page-intro ${styles.hero}`}>
        <Photo image={imagery.vacancies} className={styles.heroPhoto} sizes="(max-width: 1000px) 100vw, 75vw" preload />
        <div className="container">
          <Breadcrumbs items={[{ href: vacancyPage.path, label: vacancyPage.label }]} />
          <div className={styles.heroText}>
            <Label>{vacancyPage.label}</Label>
            <h1>{vacancyPage.title}</h1>
            <p>{vacancyPage.introduction}</p>
          </div>
        </div>
      </section>
      <section className="section-pad listing-section" aria-labelledby="positions-title">
        <div className="container">
          <div className="section-head">
            <div><Label>პოზიციები</Label><h2 id="positions-title">ღია პოზიციები</h2></div>
            <TextLink href="#apply">განაცხადის შევსება</TextLink>
          </div>
          <p className={styles.lead}>ახალი პროექტებისთვის გუნდს ვზრდით და ვეძებთ:</p>
          <ul className={styles.positions}>
            {vacancies.map(({ title, points }) => <li key={title}><h3>{title}</h3><PointList items={points} /></li>)}
          </ul>
          <div className={styles.details}>
            <div><h3>ვის ვეძებთ</h3><PointList items={vacancyCandidates} /></div>
            <div><h3>რას გთავაზობთ</h3><PointList items={vacancyOffer} /></div>
            <div><h3>რას ვაკეთებთ</h3><PointList items={vacancyWork} /></div>
          </div>
        </div>
      </section>
      <section className={`section-pad ${styles.apply}`} id="apply" aria-labelledby="apply-title">
        <div className="container contact-layout">
          <div className="contact-form-block">
            <Label>განაცხადი</Label><h2 id="apply-title">შეავსე მოკლე ფორმა</h2>
            <p>სავალდებულოა მხოლოდ სახელი და ტელეფონი. ფორმა ახალ ფანჯარაში გაიხსნება.</p>
            <a className="button button-accent" href={vacancyPage.formUrl} target="_blank" rel="noopener">
              განაცხადის შევსება <ArrowUpRight size={17} aria-hidden />
            </a>
          </div>
          <div className="contact-details">
            <Label>{company.name}</Label><h2>ან მოგვწერე</h2>
            <p className={styles.note}>წერილში მიუთითე სახელი, ტელეფონი, რომელი პოზიცია გაინტერესებს და სად სწავლობ ან სწავლობდი.</p>
            <address>
              <a href={`mailto:${company.email}`}><Mail size={19} aria-hidden /><span>{company.email}</span></a>
              {company.phones.map(({ label, number }) => <a key={number} href={`tel:${number}`}><Phone size={19} aria-hidden /><span>{label}</span></a>)}
            </address>
          </div>
        </div>
      </section>
    </>
  );
}
