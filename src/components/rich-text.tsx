import Link from "next/link";
import type { ReactNode } from "react";
import { localPath, type Locale } from "@/i18n/config";

const linkPattern = /\[([^\]]+)\]\(([^)\s]+)\)/g;

// Renders plain text with [label](/path) links. Site paths are written in their Georgian form.
export function RichText({ text, locale = "ka" }: { text: string; locale?: Locale }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(linkPattern)) {
    const [whole, label, href] = match;
    const index = match.index ?? 0;
    if (index > last) parts.push(text.slice(last, index));
    parts.push(href.startsWith("/")
      ? <Link key={index} href={localPath(locale, href)}>{label}</Link>
      : <a key={index} href={href} rel="noopener">{label}</a>);
    last = index + whole.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

export function plainText(text: string) {
  return text.replace(linkPattern, "$1");
}
