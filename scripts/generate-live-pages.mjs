/**
 * Write the workbench page for English and every locale.
 *
 * The workbench is the site's main call to action and was English-only, so a
 * reader who followed "Voir en direct" from a French page landed in English.
 *
 * The page's substance is data/workbench.html, written unchanged as the body
 * of each page under the theme's "app" layout, with the workbench scripts named
 * in `page_scripts`. Its prose is translated after the build by
 * scripts/translate-live.mjs (every data-i18n element), because ssg has no
 * per-locale template.
 *
 * The short security note (lw_sec_*) is no longer written: the workbench layout
 * never rendered a Markdown body, so the page keeps exactly the content it
 * shipped.
 *
 * /try/ used to exist alongside /live/ with byte-identical content and a
 * canonical pointing at itself: duplicate content splitting its own signals.
 * 785 pages linked /live/ and only the workbench's own navigation linked /try/,
 * so /live/ won and /try/ keeps a redirect stub.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { join } from "path";
import { slugFor, pathFor } from "./route-slugs.mjs";

const COPY = JSON.parse(readFileSync(join(process.cwd(), "data", "live-copy.json"), "utf8"));

const LOCALES = [
  "ar", "bn", "cs", "de", "es", "fr", "ha", "he", "hi", "id", "it", "ja",
  "ko", "nl", "pl", "pt", "ro", "ru", "sv", "th", "tl", "tr", "uk", "vi",
  "yo", "zh", "zh-tw",
];

const LOCALE_LANG = {
  en: "en-GB",
  ar: "ar-SA", bn: "bn-BD", cs: "cs-CZ", de: "de-DE", es: "es-ES",
  fr: "fr-FR", ha: "ha-NG", he: "he-IL", hi: "hi-IN", id: "id-ID",
  it: "it-IT", ja: "ja-JP", ko: "ko-KR", nl: "nl-NL", pl: "pl-PL",
  pt: "pt-BR", ro: "ro-RO", ru: "ru-RU", sv: "sv-SE", th: "th-TH",
  tl: "tl-PH", tr: "tr-TR", uk: "uk-UA", vi: "vi-VN", yo: "yo-NG",
  zh: "zh-CN", "zh-tw": "zh-TW",
};

/** Per-key English fallback, so a gap shows English rather than nothing. */
function copyFor(locale) {
  return { ...COPY.en, ...(COPY[locale] || {}) };
}

/**
 * The workbench body: one Markdown HTML block. Blank lines are removed, since
 * a blank line would end the block and hand the rest to the Markdown parser.
 * The file holds no HTML comments: one would ship on every workbench page, so
 * notes about it belong here and the build stops on a comment rather than
 * trying to strip it.
 */
const WORKBENCH_SOURCE = readFileSync(join(process.cwd(), "data", "workbench.html"), "utf8");
if (WORKBENCH_SOURCE.includes("<!--")) {
  console.error("generate-live-pages: data/workbench.html must not contain an HTML comment");
  process.exit(1);
}
const WORKBENCH = WORKBENCH_SOURCE
  .split("\n")
  .filter((line) => line.trim() !== "")
  .join("\n");

/** The workbench's own scripts, after the theme's. */
const SCRIPTS = [
  '<script src="/js/pacs008-tools.js"></script>',
  '<script type="module" src="/js/try-page.js"></script>',
  '<script src="/js/address-readiness.js"></script>',
  '<script src="/js/xml-ingest.js"></script>',
  '<script src="/js/xsd-client.js"></script>',
].join("");

/** YAML double-quoted scalar. */
function q(s) {
  return JSON.stringify(String(s));
}

let written = 0;
for (const locale of ["en", ...LOCALES]) {
  const c = copyFor(locale);
  const slug = slugFor(locale, "live");
  const dir =
    locale === "en"
      ? join(process.cwd(), "docs", slug)
      : join(process.cwd(), "docs", locale, slug);

  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(
    join(dir, "index.md"),
    `---
title: ${q(c.lw_page_title)}
description: ${q(c.lw_page_desc)}
lang: ${LOCALE_LANG[locale]}
layout: app
date: "2026-07-29"
name: pacs008
short_name: pacs008
start_url: /
display: standalone
background_color: "#ffffff"
theme_color: "#084a53"
lastUpdated: true
image: https://cloudcdn.pro/pacs008/v1/icons/512x512.webp
canonical: ${q(pathFor(locale, "live"))}
page_scripts: ${q(SCRIPTS)}
---

${WORKBENCH}
`
  );
  written += 1;
}

console.log(`Workbench pages generated: ${written} (English + ${LOCALES.length} locales).`);
