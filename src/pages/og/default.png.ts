import type { APIRoute } from "astro";
import { renderDefaultOg } from "../../lib/og";
import { t } from "../../lib/i18n";

export const GET: APIRoute = async () =>
  new Response(await renderDefaultOg(t("ja").tagline), { headers: { "Content-Type": "image/png" } });
