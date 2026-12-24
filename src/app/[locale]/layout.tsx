import type { ReactNode } from "react";
import { foreignLocales } from "@/i18n/config";

// Georgian lives at the root URLs, so only /en and /ru are served here.
export const dynamicParams = false;

export function generateStaticParams() {
  return foreignLocales.map((locale) => ({ locale }));
}

export default function LocaleLayout({ children }: { children: ReactNode }) {
  return children;
}
