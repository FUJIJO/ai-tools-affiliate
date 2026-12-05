import { AUTHOR_PROFILE } from "../data/author";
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

export function getAuthor(_entry?: Article): string {
  return AUTHOR_PROFILE.name;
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

/** Frontmatter `updated` (YYYY-MM-DD), if the article has one. */
export function getUpdatedIso(entry: Article): string | undefined {
  const u = entry.data.updated as Date | undefined;
  if (!u || Number.isNaN(u.getTime())) return undefined;
  return u.toISOString().slice(0, 10);
}

/** Date used for dateModified: `updated` if present, else the publish date. */
export function getModifiedIso(entry: Article): string | undefined {
  return getUpdatedIso(entry) ?? getDateIso(entry);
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

function getTags(entry: Article): string[] {
  return Array.isArray(entry.data.tags) ? entry.data.tags : [];
}

function getKeyword(entry: Article): string {
  const value = (entry.data as { keyword?: unknown }).keyword;
  return typeof value === "string" ? value.trim() : "";
}

/** Same tags/keyword first, then other articles by date. Excludes the current article. */
export function relatedArticles(current: Article, all: Article[], limit = 4): Article[] {
  const currentSlug = getSlug(current);
  const others = all.filter((entry) => getSlug(entry) !== currentSlug);
  const tags = new Set(getTags(current).map((tag) => tag.toLowerCase()));
  const keyword = getKeyword(current).toLowerCase();

  const score = (entry: Article): number => {
    let n = 0;
    for (const tag of getTags(entry)) {
      if (tags.has(tag.toLowerCase())) n += 2;
    }
    const otherKeyword = getKeyword(entry).toLowerCase();
    if (keyword && otherKeyword && otherKeyword === keyword) n += 2;
    return n;
  };

  const ranked = [...others].sort((a, b) => {
    const diff = score(b) - score(a);
    if (diff !== 0) return diff;
    return (getDate(b)?.getTime() ?? 0) - (getDate(a)?.getTime() ?? 0);
  });
  return ranked.slice(0, limit);
}

/** Newest articles, excluding the current one. */
export function latestArticles(current: Article, all: Article[], limit = 4): Article[] {
  const currentSlug = getSlug(current);
  return all.filter((entry) => getSlug(entry) !== currentSlug).slice(0, limit);
}

