import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Article } from "@/data/articles";
import styles from "@/app/blog/blog.module.css";

export function formatDate(date: string) {
  const months = ["იანვარი", "თებერვალი", "მარტი", "აპრილი", "მაისი", "ივნისი", "ივლისი", "აგვისტო", "სექტემბერი", "ოქტომბერი", "ნოემბერი", "დეკემბერი"];
  const [year, month, day] = date.split("-").map(Number);
  return `${day} ${months[month - 1]}, ${year}`;
}

export function ArticleCard({ article, heading = "h2" }: { article: Article; heading?: "h2" | "h3" }) {
  const Heading = heading;
  return (
    <Link href={`/blog/${article.slug}`} className={styles.card}>
      <span className={styles.meta}>{formatDate(article.datePublished)} · {article.readingMinutes} წთ კითხვა</span>
      <Heading>{article.title}</Heading>
      <p>{article.description}</p>
      <span className={styles.more}>წაიკითხეთ<ArrowUpRight size={16} aria-hidden /></span>
    </Link>
  );
}

export function ArticleGrid({ entries, heading }: { entries: Article[]; heading?: "h2" | "h3" }) {
  return <ul className={styles.grid}>{entries.map((article) => <li key={article.slug}><ArticleCard article={article} heading={heading} /></li>)}</ul>;
}
