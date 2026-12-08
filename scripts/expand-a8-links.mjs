#!/usr/bin/env node
/**
 * Replace [A8_LINK:Tool Name] placeholders with links.
 * Partnered A8 programs become sponsored affiliate links (with a 1x1 pixel when provided).
 * Official-only catalog entries become plain links, without sponsored or affiliate labels.
 * Safe to run repeatedly. Used by scripts/sync-articles.sh.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { rewriteInternalLinksInDir } from "./rewrite-internal-links.mjs";

const XSERVER_HREF = "https://px.a8.net/svt/ejp?a8mat=4B880V+9SGMWI+CO4+609HU";
const XSERVER_PIXEL = "https://www14.a8.net/0.gif?a8mat=4B880V+9SGMWI+CO4+609HU";

const CATALOG = {
  "value ai writer": {
    href: "https://www.value-domain.com/value-aiwriter/",
    official: true,
  },
  catchy: {
    href: "https://lp.ai-copywriter.jp/",
    official: true,
  },
  "エックスサーバー": { href: XSERVER_HREF, pixel: XSERVER_PIXEL },
  xserver: { href: XSERVER_HREF, pixel: XSERVER_PIXEL },
  "ココナラ": {
    href: "https://px.a8.net/svt/ejp?a8mat=4BILSW+3L731U+2PEO+NTJWY",
    pixel: "https://www15.a8.net/0.gif?a8mat=4BILSW+3L731U+2PEO+NTJWY",
  },
  coconala: {
    href: "https://px.a8.net/svt/ejp?a8mat=4BILSW+3L731U+2PEO+NTJWY",
    pixel: "https://www15.a8.net/0.gif?a8mat=4BILSW+3L731U+2PEO+NTJWY",
  },
};

const PATTERN = /\[A8_LINK:([^\]]+)\]/g;

function escapeHtml(name) {
  return name
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export function expandA8Links(markdown) {
  return markdown.replace(PATTERN, (_, rawName) => {
    const name = String(rawName).trim();
    const entry = CATALOG[name.toLowerCase()] ?? "https://www.a8.net/";
    const href = typeof entry === "string" ? entry : entry.href;
    const official = typeof entry === "object" && entry.official === true;
    const pixel = typeof entry === "object" && entry.pixel ? entry.pixel : null;
    const escaped = escapeHtml(name);
    if (official) {
      return `<a href="${href}" rel="noopener" target="_blank">${escaped}</a>`;
    }
    const anchor = `<a href="${href}" data-affiliate="true" rel="nofollow sponsored noopener" target="_blank">${escaped}</a>`;
    if (!pixel) return anchor;
    return `${anchor}<img border="0" width="1" height="1" src="${pixel}" alt="">`;
  });
}

async function main() {
  const targetDir =
    process.argv[2] ??
    path.resolve(path.dirname(new URL(import.meta.url).pathname), "../src/content/articles");
  const entries = await fs.readdir(targetDir).catch(() => []);
  let changed = 0;
  for (const file of entries) {
    if (!/\.(md|mdx)$/i.test(file)) continue;
    const full = path.join(targetDir, file);
    const original = await fs.readFile(full, "utf8");
    const next = expandA8Links(original);
    if (next !== original) {
      await fs.writeFile(full, next);
      changed += 1;
      console.log(`expanded A8 placeholders in ${file}`);
    }
  }
  console.log(`A8 link expansion complete (${changed} file(s) updated)`);
  await rewriteInternalLinksInDir(targetDir);
}

const isDirect = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);
if (isDirect) {
  await main();
}
