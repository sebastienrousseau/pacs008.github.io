/**
 * Give every page the front matter the theme layouts read.
 *
 * The layouts in _layouts/ are the Settlement theme from ssg-themes.github.io,
 * kept byte-identical to it, so they carry no brand string: the site name,
 * logo, links, menus, footer and labels all come from front matter. This
 * writes them into the build copy of the content (docs_build/, which
 * config.toml names as content_dir) from data/site-chrome.json, and leaves
 * docs/ untouched.
 *
 * Per page it also sets `language` from the page's own `lang` (the theme's
 * <html lang> and JSON-LD inLanguage) and `lang_code` for the language menu.
 * A key the page already declares is never overwritten, so a page can
 * override any chrome value, including `page_scripts`.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const CHROME = JSON.parse(
  fs.readFileSync(new URL("../data/site-chrome.json", import.meta.url), "utf8")
);

/** Front matter block at the very start of a file: `---\n...\n---\n`. */
const FRONT = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/;

/** A YAML double-quoted scalar. JSON string syntax is valid YAML. */
function scalar(value) {
  return JSON.stringify(String(value));
}

/** True when the front matter already declares `key` at the top level. */
function declares(front, key) {
  return new RegExp(`^${key}\\s*:`, "m").test(front);
}

/** The page's `lang` value, unquoted, or "" when it has none. */
function langOf(front) {
  const m = front.match(/^lang:\s*["']?([^"'\r\n]+?)["']?\s*$/m);
  return m ? m[1].trim() : "";
}

/** Every theme field for a page with this front matter. */
export function chromeFields(front) {
  const lang = langOf(front) || "en-GB";
  const fields = {
    language: lang,
    lang_code: lang.split("-")[0].toUpperCase(),
  };
  for (const [key, value] of Object.entries(CHROME)) {
    if (!key.startsWith("_")) fields[key] = value;
  }
  return fields;
}

/** The file with every missing theme field appended to its front matter. */
export function patchContent(content) {
  const m = content.match(FRONT);
  if (!m) return content;
  const front = m[1];
  const additions = Object.entries(chromeFields(front))
    .filter(([key]) => !declares(front, key))
    .map(([key, value]) => `${key}: ${scalar(value)}`);
  if (additions.length === 0) return content;
  return `---\n${front}\n${additions.join("\n")}\n---\n${content.slice(m[0].length)}`;
}

function processDir(dir) {
  let count = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      count += processDir(fullPath);
    } else if (entry.name.endsWith(".md")) {
      const raw = fs.readFileSync(fullPath, "utf8");
      const patched = patchContent(raw);
      if (patched !== raw) {
        fs.writeFileSync(fullPath, patched, "utf8");
        count += 1;
      }
    }
  }
  return count;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const target = process.argv[2] || "docs_build";
  const count = processDir(path.resolve(target));
  console.log(`Theme front matter written to ${count} pages in ${target}.`);
}
