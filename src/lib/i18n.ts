import type { Lang } from "./articles";

export const SITE_NAME = {
  ja: "AIツール活用ラボ",
} as const;

export const SITE_NAME_FULL = "AIツール活用ラボ";
export const SITE_AUTHOR = "たける";
export const SITE_PUBLISHER = "AIツール活用ラボ";

export const COPY = {
  ja: {
    tagline: "副業や日常に役立つAIツールを、わかりやすく比較します。",
    latest: "最新の記事",
    empty: "まだ記事がありません。",
    readMore: "記事を読む",
    back: "記事一覧へ戻る",
    pr: "PR",
    prNote: "この記事にはアフィリエイト広告（PR）が含まれます。",
    footerDisclosure: "当サイトはアフィリエイト広告（PR）を利用しています。",
    langLabel: "日本語",
    home: "ホーム",
  },
} as const;

export function t(_lang: Lang = "ja") {
  return COPY.ja;
}
