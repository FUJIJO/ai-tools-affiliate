import type { APIRoute } from "astro";
import { renderArticleOg } from "../../lib/og";
import { getArticlesByLang, getSlug, getTitle } from "../../lib/articles";

export async function getStaticPaths() {
  const articles = await getArticlesByLang("ja");
  return articles.map((entry) => ({
    params: { slug: getSlug(entry) },
    props: { title: getTitle(entry) },
  }));
}

export const GET: APIRoute = async ({ props }) =>
  new Response(await renderArticleOg(props.title as string), { headers: { "Content-Type": "image/png" } });
