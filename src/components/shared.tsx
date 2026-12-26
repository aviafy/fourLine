import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import type { ImageAsset } from "@/data/images";
import { absoluteUrl } from "@/lib/seo";

export function Label({ children }: { children: ReactNode }) {
  return <span className="section-label"><span aria-hidden="true" />{children}</span>;
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link className="text-link" href={href}>{children}<ArrowUpRight size={17} aria-hidden /></Link>;
}

export function ContactButton() {
  return <Link className="button button-accent" href="/contact#proposal">დაგვიკავშირდით<ArrowUpRight size={18} aria-hidden /></Link>;
}

export function Photo({ image, className = "", sizes, preload = false }: { image: ImageAsset; className?: string; sizes: string; preload?: boolean }) {
  return (
    <figure className={`photo ${className}`}>
      <Image src={image.src} alt={image.alt} fill sizes={sizes} preload={preload} style={image.position ? { objectPosition: image.position } : undefined} />
      {(image.illustrative || image.caption) && <figcaption>{image.illustrative ? "საილუსტრაციო ვიზუალი" : image.caption}</figcaption>}
    </figure>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

interface Crumb { label: string; href: string }

export function Breadcrumbs({ items, home = { label: "მთავარი", href: "/" }, label = "გვერდის მდებარეობა" }: { items: Crumb[]; home?: Crumb; label?: string }) {
  const crumbs = [home, ...items];
  return (
    <>
      <nav className="breadcrumbs" aria-label={label}>
        <ol>{crumbs.map(({ href, label }, index) => (
          <li key={href}>
            {index > 0 && <ChevronRight size={12} aria-hidden />}
            {index === crumbs.length - 1 ? <span aria-current="page">{label}</span> : <Link href={href}>{label}</Link>}
          </li>
        ))}</ol>
      </nav>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        itemListElement: crumbs.map(({ href, label }, index) => ({ "@type": "ListItem", position: index + 1, name: label, item: absoluteUrl(href) })),
      }} />
    </>
  );
}

export function PageIntro({ items, home, breadcrumbLabel, label, title, description, image, visual }: {
  home?: Crumb; breadcrumbLabel?: string;
  items: Crumb[]; label: string; title: string; description: ReactNode; image?: ImageAsset; visual?: ReactNode;
}) {
  return (
    <section className={`page-intro ${image || visual ? "has-photo" : ""}`}>
      <div className="container">
        <Breadcrumbs items={items} home={home} label={breadcrumbLabel} />
        <div className="page-intro-grid">
          <div className={title.split(/\s+/).some((word) => word.length > 17) ? "has-long-word" : undefined}>
            {!items.some((item) => item.label === label) && <Label>{label}</Label>}
            <h1>{title}</h1>
            {typeof description === "string" ? <p>{description}</p> : description}
          </div>
          {visual ?? (image && <Photo image={image} sizes="(max-width: 800px) 94vw, (max-width: 1340px) 43vw, 560px" preload />)}
        </div>
      </div>
    </section>
  );
}

export function ProposalBanner() {
  return (
    <section className="proposal-banner">
      <div className="container proposal-inner">
        <div><Label>დაგეგმეთ ჩვენთან ერთად</Label><h2>ვისაუბროთ თქვენს პროექტზე</h2>
          <p>გაგვიზიარეთ ობიექტის ტიპი, სამუშაოების მოცულობა და სავარაუდო ვადები.</p></div>
        <ContactButton />
      </div>
    </section>
  );
}
