import { ArticleGrid } from "@/components/article-card";
import { JsonLd, PageIntro, ProposalBanner } from "@/components/shared";
import { articles } from "@/data/articles";
import { company } from "@/data/company";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "სტატიები: ელექტრომობილის დამტენები, გაყვანილობა და სარეზერვო კვება",
  description: "პრაქტიკული რჩევები VoltNet-ის ელექტრიკოსებისგან: ელექტრომობილის დამტენის მონტაჟი და ფასი, ახალი ბინის ელექტროგაყვანილობა, გენერატორი, UPS და ინვერტორი.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <PageIntro items={[{ href: "/blog", label: "სტატიები" }]} label="სტატიები"
        title="რჩევები და პასუხები ელექტრიკოსებისგან"
        description="ვპასუხობთ კითხვებს, რომლებსაც ყველაზე ხშირად გვისვამენ: რა ღირს ელექტრომობილის დამტენის დაყენება, როგორ დავგეგმოთ ახალი ბინის გაყვანილობა და რა სარეზერვო კვება ავირჩიოთ." />
      <section className="section-pad listing-section" aria-labelledby="articles-title">
        <div className="container"><h2 id="articles-title" className="sr-only">სტატიების ჩამონათვალი</h2><ArticleGrid entries={articles} /></div>
      </section>
      <ProposalBanner />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Blog", name: `${company.name} სტატიები`, url: absoluteUrl("/blog"), inLanguage: "ka",
        blogPost: articles.map((article) => ({ "@type": "BlogPosting", headline: article.title, url: absoluteUrl(`/blog/${article.slug}`), datePublished: article.datePublished })),
      }} />
    </>
  );
}
