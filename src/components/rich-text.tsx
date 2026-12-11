import Link from "next/link";
import type { ReactNode } from "react";

const linkPattern = /\[([^\]]+)\]\(([^)\s]+)\)/g;

// Renders plain text with [label](/path) links.
export function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(linkPattern)) {
    const [whole, label, href] = match;
    const index = match.index ?? 0;
    if (index > last) parts.push(text.slice(last, index));
    parts.push(href.startsWith("/")
      ? <Link key={index} href={href}>{label}</Link>
      : <a key={index} href={href} rel="noopener">{label}</a>);
    last = index + whole.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

export function plainText(text: string) {
  return text.replace(linkPattern, "$1");
}
