import type { ServiceSection } from "@/data/service-content";
import type { Locale } from "@/i18n/config";
import { RichText } from "./rich-text";
import styles from "./text-sections.module.css";

/** Plain headed text blocks for listing pages. */
export function TextSections({ sections, locale }: { sections: ServiceSection[]; locale?: Locale }) {
  return (
    <section className="section-pad">
      <div className={`container ${styles.sections}`}>
        {sections.map(({ heading, paragraphs }) => (
          <div key={heading}>
            <h2>{heading}</h2>
            {paragraphs.map((paragraph) => <p key={paragraph}><RichText text={paragraph} locale={locale} /></p>)}
          </div>
        ))}
      </div>
    </section>
  );
}
