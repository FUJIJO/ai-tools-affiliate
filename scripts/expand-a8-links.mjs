#!/usr/bin/env node
/**
 * Replace [A8_LINK:Tool Name] placeholders with official sponsored links.
 * Safe to run repeatedly. Used by scripts/sync-articles.sh.
 */
import fs from "node:fs/promises";
import path from "node:path";

const XSERVER_HREF = "https://px.a8.net/svt/ejp?a8mat=4B880V+9SGMWI+CO4+609HU";
const XSERVER_PIXEL = "https://www14.a8.net/0.gif?a8mat=4B880V+9SGMWI+CO4+609HU";

const CATALOG = {
  "value ai writer": "https://www.value-domain.com/value-aiwriter/",
  catchy: "https://lp.ai-copywriter.jp/",
  "エックスサーバー": { href: XSERVER_HREF, pixel: XSERVER_PIXEL },
  xserver: { href: XSERVER_HREF, pixel: XSERVER_PIXEL },
};

const PATTERN = /\[A8_LINK:([^\]]+)\]/g;

export function expandA8Links(markdown) {
  return markdown.replace(PATTERN, (_, rawName) => {
    const name = String(rawName).trim();
    const entry = CATALOG[name.toLowerCase()] ?? "https://www.a8.net/";
    const href = typeof entry === "string" ? entry : entry.href;
    const pixel = typeof entry === "object" && entry.pixel ? entry.pixel : null;
    const escaped = name
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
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
}

const isDirect = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);
if (isDirect) {
  await main();
}
