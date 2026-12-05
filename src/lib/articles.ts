import { getCollection, type CollectionEntry } from "astro:content";

export type Lang = "ja" | "en";
export type Article = CollectionEntry<"articles">;

type ParsedId = {
  date?: string;
  slugFromFile: string;
  lang: Lang;
};

export function parseArticleId(id: string): ParsedId {
  const base = (id.replace(/\\/g, "/").split("/").pop() ?? id).replace(
    /\.(md|mdx)$/i,
    "",
  );
  const named = base.match(/^(\d{4}-\d{2}-\d{2})_(.+?)_(ja|en)$/);
  if (named) {
    return { date: named[1], slugFromFile: named[2], lang: named[3] as Lang };
  }
  const langMatch = base.match(/_(ja|en)$/);
  return {
    slugFromFile: base.replace(/_(ja|en)$/, ""),
    lang: (langMatch?.[1] as Lang | undefined) ?? "ja",
  };
}

/** Prefer the source filename so language/date survive when `id` equals frontmatter slug. */
export function sourceName(entry: Article): string {
  return entry.filePath || entry.id;
}

export function getLang(entry: Article): Lang {
  return entry.data.lang ?? parseArticleId(sourceName(entry)).lang;
}

export function getSlug(entry: Article): string {
  return entry.data.slug ?? parseArticleId(sourceName(entry)).slugFromFile;
}

export function getTitle(entry: Article): string {
  return (
    entry.data.seo_title ||
    entry.data.title ||
    entry.data.slug ||
    parseArticleId(sourceName(entry)).slugFromFile
  );
}

export function getDescription(entry: Article): string {
  return entry.data.meta_description || entry.data.description || "";
}

export function getAuthor(entry: Article): string {
  return entry.data.author || "たける";
}

export function getDate(entry: Article): Date | undefined {
  const fromFrontmatter = entry.data.date ?? entry.data.pubDate;
  if (fromFrontmatter) return new Date(fromFrontmatter);
  const fromFile = parseArticleId(sourceName(entry)).date;
  if (fromFile) return new Date(`${fromFile}T00:00:00`);
  return undefined;
}

export function getDateIso(entry: Article): string | undefined {
  const fromFile = parseArticleId(sourceName(entry)).date;
  if (fromFile) return fromFile;
  const date = getDate(entry);
  if (!date || Number.isNaN(date.getTime())) return undefined;
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function formatDate(date: Date | undefined, _lang: Lang = "ja"): string {
  if (!date || Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export function articlePath(entry: Article): string {
  return `/ja/articles/${getSlug(entry)}/`;
}

export function homePath(_lang: Lang = "ja"): string {
  return "/";
}

export async function getArticlesByLang(lang: Lang = "ja"): Promise<Article[]> {
  const all = await getCollection("articles");
  return all
    .filter((entry) => getLang(entry) === lang)
    .sort((a, b) => {
      const da = getDate(a)?.getTime() ?? 0;
      const db = getDate(b)?.getTime() ?? 0;
      return db - da;
    });
}
