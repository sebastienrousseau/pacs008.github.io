/**
 * Redirects for every URL a slug change moved.
 *
 * Workers static assets read public/_redirects, so the host answers each moved
 * URL with a real 301 before any file is looked up. That list is written here,
 * with the old path in its three forms (/x, /x/ and /x/index.html), so a
 * moved page is one permanent hop from wherever a link points.
 *
 * The stubs below stay as the fallback for any host that ignores _redirects,
 * and because the build's checks and tests use them to know where a moved
 * URL goes.
 *
 * The site published /fr/2026-readiness/ and its 260 siblings from March 2026
 * until the localised slugs landed. Those URLs are in search indexes, in the
 * previously published sitemap, and in whatever anyone bookmarked. GitHub
 * Pages serves static files and cannot issue a 301, so the only way an old URL
 * keeps working is a file at the old path that sends the reader on.
 *
 * Each stub carries two signals, because they do different jobs:
 *
 *   meta refresh       an instant refresh, which Google treats as a permanent
 *                      redirect, and which moves a reader without JavaScript
 *   rel=canonical      names the same target, so the two signals agree
 *
 * It is a complete page for ssg audit: a CSP that allows nothing (a stub
 * loads nothing and runs no script, so the old location.replace is gone),
 * a description and an h1 inside main.
 *
 * There is deliberately no robots noindex. With it, Search Console filed every
 * stub under "Excluded by noindex" and treated it as a dead page rather than a
 * move, so nothing the old URL had earned passed to the new one. Without it a
 * stub is reported as "Page with redirect", which is what it is.
 *
 * A visible link is included too: a refresh that silently fails leaves the
 * reader on a blank page with no way forward, which is worse than the 404 this
 * exists to prevent.
 */
import { mkdirSync, writeFileSync, readFileSync, existsSync } from "fs";
import { join, resolve } from "path";
import {
  movedPaths,
  ENGLISH_ONLY_ROUTES,
  RETIRED_ROUTES,
  isRedirectStub,
} from "./route-slugs.mjs";

const publicDir = resolve("public");
const SITE_ORIGIN = "https://pacs008.com";

/** Locales the site generates, matching scripts/generate-locales.mjs. */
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

function stub(lang, to) {
  const target = `${SITE_ORIGIN}${to}`;
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; base-uri 'none'; form-action 'none'">
<title>Moved</title>
<meta name="description" content="This page has moved to ${target}.">
<link rel="canonical" href="${target}">
<meta http-equiv="refresh" content="0; url=${to}">
</head>
<body>
<main>
<h1>Page moved</h1>
<p>This page has moved to <a href="${to}">${target}</a>.</p>
</main>
</body>
</html>
`;
}

/** _redirects lines sending every form of `from` to `to` with a 301. */
function redirectLines(from, to) {
  return [from.replace(/\/$/, ""), from, `${from}index.html`].map((path) => `${path} ${to} 301`);
}

if (!existsSync(publicDir)) {
  throw new Error("public/ does not exist — run the site build first");
}

// English-only routes get a locale stub too: the workbench is the site's main
// call to action, and a reader who reaches for /fr/live/ — or is sent the link
// by a colleague — got a 404. Sending them to the English page is what the
// navigation already does.
const moved = [
  ...movedPaths(LOCALES),
  ...LOCALES.flatMap((locale) =>
    ENGLISH_ONLY_ROUTES.map((route) => ({
      locale,
      route,
      from: `/${locale}/${route}/`,
      to: `/${route}/`,
    }))
  ),
  // Retired English routes. /try/ was a byte-identical duplicate of /live/;
  // it was published and indexed, so it keeps resolving.
  ...Object.entries(RETIRED_ROUTES).map(([route, to]) => ({
    locale: "en",
    route,
    from: `/${route}/`,
    to,
  })),
];

let written = 0;
const redirects = [];
const clobbered = [];

for (const { locale, from, to } of moved) {
  const dir = join(publicDir, ...from.split("/").filter(Boolean));
  const file = join(dir, "index.html");

  // A stub must never land on top of a real page. That would happen if a
  // locale translated route A to the English name of route B, and it would
  // replace B's content with a redirect — the exact failure the registry's
  // collision check exists to prevent, asserted again here against the built
  // tree in case a page arrives from somewhere other than the registry.
  //
  // An existing *stub* is fine to overwrite. Distinguishing the two keeps this
  // script idempotent: builds remove public/ first (D-004), but running it
  // twice by hand should not report every stub it wrote last time as a page it
  // is about to destroy.
  if (existsSync(file)) {
    if (!isRedirectStub(readFileSync(file, "utf8"))) {
      clobbered.push(from);
      continue;
    }
  }

  mkdirSync(dir, { recursive: true });
  writeFileSync(file, stub(LOCALE_LANG[locale], to));
  redirects.push(...redirectLines(from, to));
  written += 1;
}

if (clobbered.length > 0) {
  throw new Error(
    `redirect stubs would overwrite real pages:\n  - ${clobbered.join("\n  - ")}`
  );
}

// Assets the site no longer ships, requested by browsers at fixed root paths:
// the images live on cloudcdn.pro.
redirects.push("/favicon.ico https://cloudcdn.pro/pacs008/v1/favicon.ico 301");
writeFileSync(join(publicDir, "_redirects"), `${redirects.join("\n")}\n`);

const retired = movedPaths(LOCALES).length;
console.log(
  `Redirect stubs written: ${written} ` +
    `(${retired} retired URLs, ${written - retired} locale paths for English-only routes).`
);
