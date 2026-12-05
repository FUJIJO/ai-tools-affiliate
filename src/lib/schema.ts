import { AUTHOR_PROFILE, authorSameAs } from "../data/author";
import type { Article } from "./articles";
import { articlePath, getDateIso, getDescription, getModifiedIso, getSlug, getTitle } from "./articles";
import { COPY } from "./i18n";
import { DEFAULT_OG_PATH, LOGO_PATH, SITE_NAME_FULL, SITE_URL, ogPathFor } from "./site-config";

const abs = (p: string) => new URL(p, SITE_URL).href;
const ABOUT_URL = abs("/about/");

export type FaqItem = { question: string; answer: string };

/** Plain text from a Markdown fragment (for FAQPage answers). */
export function mdToText(md: string): string {
  return md
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/(\*\*|__|\*|`)/g, "")
    .replace(/^\s{0,3}>\s?/gm, "")
    .replace(/^\s*[-*+]\s+/gm, "")
    .replace(/^\s*\d+[.)]\s+/gm, "")
    .replace(/^\s*[-=]{3,}\s*$/gm, "")
    .replace(/\|/g, " ")
    .replace(/[ \t]+/g, " ")
    .replace(/\s*\n\s*/g, "\n")
    .trim();
}

const FAQ_H2 = /^##\s+.*(よくある質問|FAQ|Q&A|Q＆A)/i;

/** Parse the FAQ H2's H3 questions and their answers. Returns [] when none are found. */
export function extractFaq(body: string | undefined): FaqItem[] {
  if (!body) return [];
  const lines = body.replace(/\r\n/g, "\n").split("\n");
  const items: FaqItem[] = [];
  let inFaq = false;
  let inFence = false;
  let q: string | null = null;
  let buf: string[] = [];
  const flush = () => {
    if (q) {
      const answer = mdToText(buf.join("\n").trim().replace(/^A\s*[.．:：]\s*/i, "")).replace(/\n+/g, " ").trim();
      if (answer) items.push({ question: q, answer });
    }
    q = null;
    buf = [];
  };
  for (const line of lines) {
    if (/^\s*```/.test(line)) inFence = !inFence;
    if (!inFence && /^##\s/.test(line)) {
      flush();
      inFaq = FAQ_H2.test(line);
      continue;
    }
    if (!inFaq) continue;
    // Question line: an H3, or a bold-only line such as **Q. ...?**
    const h3 = !inFence && (line.match(/^###\s+(.+?)\s*$/) ?? line.match(/^\*\*(Q\s*\d*\s*[.．:：)）].+?)\*\*\s*$/));
    if (h3) {
      flush();
      q = mdToText(h3[1]).replace(/^Q\s*\d*\s*[.．:：)）]\s*/i, "").trim();
      continue;
    }
    if (q) buf.push(line);
  }
  flush();
  return items;
}

export function faqJsonLd(items: FaqItem[]) {
  if (items.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.question,
      acceptedAnswer: { "@type": "Answer", text: i.answer },
    })),
  };
}

export function personJsonLd() {
  return {
    "@type": "Person",
    name: AUTHOR_PROFILE.name,
    url: ABOUT_URL,
    sameAs: authorSameAs(),
  };
}

export function organizationJsonLd() {
  return {
    "@type": "Organization",
    name: SITE_NAME_FULL,
    url: SITE_URL + "/",
    logo: { "@type": "ImageObject", url: abs(LOGO_PATH), width: 512, height: 512 },
    sameAs: authorSameAs(),
  };
}

export function articleJsonLd(entry: Article) {
  const url = abs(articlePath(entry));
  const title = getTitle(entry);
  return [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: title,
      description: getDescription(entry),
      inLanguage: "ja",
      datePublished: getDateIso(entry),
      dateModified: getModifiedIso(entry),
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      url,
      image: [abs(ogPathFor(getSlug(entry)))],
      author: personJsonLd(),
      publisher: organizationJsonLd(),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: SITE_URL + "/" },
        { "@type": "ListItem", position: 2, name: title, item: url },
      ],
    },
    faqJsonLd(extractFaq(entry.body)),
  ].filter(Boolean) as Record<string, unknown>[];
}

export function websiteJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_NAME_FULL,
      url: SITE_URL + "/",
      inLanguage: "ja",
      description: COPY.ja.tagline,
      publisher: { "@type": "Organization", name: SITE_NAME_FULL, url: SITE_URL + "/" },
    },
    { "@context": "https://schema.org", ...organizationJsonLd() },
  ];
}

export function aboutJsonLd() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: "運営者情報・編集方針",
      url: ABOUT_URL,
      inLanguage: "ja",
      mainEntity: { ...personJsonLd(), "@id": ABOUT_URL + "#author" },
    },
    { "@context": "https://schema.org", ...organizationJsonLd() },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: SITE_URL + "/" },
        { "@type": "ListItem", position: 2, name: "運営者情報・編集方針", item: ABOUT_URL },
      ],
    },
  ];
}

export { DEFAULT_OG_PATH };
