/**
 * Fixes the generator does not make, applied to public/ after every build.
 *
 * Runs from build.sh once ssg, the redirect and sitemap generators and the
 * static copy are done, and before the checks. Idempotent: a second run
 * leaves the tree unchanged.
 *
 *   nested copies   ssg writes sitemap.xml, rss.xml, news-sitemap.xml,
 *                   robots.txt and manifest.json into every page directory.
 *                   Pages link only the root copies, so the others go, with
 *                   the CNAME file only GitHub Pages read and ssg's build
 *                   caches (.meta, .ssg-cache, .ssg-plugin-cache.json).
 *   404             published as the root 404.html, which Workers static
 *                   assets serve for any unmatched path, marked noindex; the
 *                   /404/ directory goes so it is not a soft 200 page. It is
 *                   served at whatever path was missed, so it names no
 *                   canonical URL, and its English menu entry leads home.
 *   security.txt    RFC 9116 asks for /.well-known/security.txt; the root
 *                   copy from static/ is mirrored there.
 *   U+0130          ssg audit locates JSON-LD by byte offsets in a lowercased
 *                   copy of the page, and "İ" grows by a byte when
 *                   lowercased, so every one before the block shifts the
 *                   slice and the valid JSON-LD on Turkish pages is reported
 *                   unparseable. Outside script and style the character is
 *                   written as &#304;, which a browser renders identically.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "fs";
import { join } from "path";

const publicDir = join(process.cwd(), "public");
const NESTED_COPIES = ["sitemap.xml", "rss.xml", "news-sitemap.xml", "robots.txt", "manifest.json"];
const ROBOTS_META = /<meta name="?robots"? content="[^"]*">/g;
const NOINDEX = '<meta name="robots" content="noindex, follow">';
const RAW_TEXT = /(<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>)/i;

/** Every index.html below dir, as absolute paths. */
function pages(dir) {
  const found = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) found.push(...pages(full));
    else if (entry.name.endsWith(".html")) found.push(full);
  }
  return found;
}

/** Remove the per-page copies of root-only files; returns how many went. */
function dropNestedCopies(htmlFiles) {
  let removed = 0;
  for (const file of htmlFiles) {
    const dir = join(file, "..");
    if (dir === publicDir || !file.endsWith("index.html")) continue;
    for (const name of NESTED_COPIES) {
      const copy = join(dir, name);
      if (existsSync(copy)) {
        rmSync(copy);
        removed += 1;
      }
    }
  }
  for (const name of ["CNAME", ".meta", ".ssg-cache", ".ssg-plugin-cache.json"]) {
    rmSync(join(publicDir, name), { recursive: true, force: true });
  }
  rmSync(join(publicDir, "news-sitemap.xml"), { force: true });
  return removed;
}

/** Publish the 404 page as the root 404.html, noindex, and drop /404/. */
function publishNotFound() {
  const source = join(publicDir, "404", "index.html");
  const target = join(publicDir, "404.html");
  if (existsSync(source)) {
    writeFileSync(target, readFileSync(source, "utf8"));
    rmSync(join(publicDir, "404"), { recursive: true, force: true });
  }
  if (!existsSync(target)) throw new Error("post-build: no 404 page was built");
  const html = readFileSync(target, "utf8");
  const robots = html.match(ROBOTS_META) ?? [];
  if (robots.length !== 1) {
    throw new Error(`post-build: expected one robots meta in 404.html, found ${robots.length}`);
  }
  const fixed = html
    .replace(ROBOTS_META, NOINDEX)
    .replace(/<link rel="?canonical"? href="?[^"> ]*"?>/g, "")
    // It is served at whatever path was missed, so it has no URL of its own.
    .replace(/<meta property="?og:url"? content="?[^"> ]*"?\s*\/?>/g, "")
    .replaceAll('href="/404/"', 'href="/"');
  writeFileSync(target, fixed);
}

/** Mirror the root security.txt at /.well-known/security.txt. */
function publishSecurityTxt() {
  const root = join(publicDir, "security.txt");
  const text = existsSync(root) ? readFileSync(root, "utf8") : "";
  if (!/^Contact: /m.test(text) || !/^Expires: /m.test(text)) {
    throw new Error("post-build: security.txt is missing Contact or Expires");
  }
  mkdirSync(join(publicDir, ".well-known"), { recursive: true });
  writeFileSync(join(publicDir, ".well-known", "security.txt"), text);
}

/** Write U+0130 as a character reference outside script and style. */
function encodeDottedCapitalI(htmlFiles) {
  let changed = 0;
  for (const file of htmlFiles) {
    const html = readFileSync(file, "utf8");
    if (!html.includes("İ")) continue;
    const parts = html.split(RAW_TEXT);
    const out = parts
      .map((part, i) => (i % 2 === 1 ? part : part.replaceAll("İ", "&#304;")))
      .join("");
    if (out !== html) {
      writeFileSync(file, out);
      changed += 1;
    }
  }
  return changed;
}

const removed = dropNestedCopies(pages(publicDir));
publishNotFound();
publishSecurityTxt();
const encoded = encodeDottedCapitalI(pages(publicDir));
console.log(
  `Post-build: removed ${removed} nested copies, published 404.html (noindex) ` +
    `and /.well-known/security.txt, encoded U+0130 in ${encoded} page(s).`
);
