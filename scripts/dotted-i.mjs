/**
 * Write U+0130 (İ) as the character reference &#304; outside script and style.
 *
 * ssg audit locates JSON-LD by byte offsets in a lowercased copy of the page,
 * and "İ" grows by a byte when lowercased, so every one before the block
 * shifts the slice and valid JSON-LD on Turkish pages is reported unparseable.
 * A browser renders &#304; identically in text and attribute values, but not
 * inside script or style, where character references are not decoded.
 *
 * Where a script or style element ends is left to an HTML parser (happy-dom,
 * the test environment's DOM), not to a pattern: the end tag may be spelled
 * `</script >`, `</STYLE\n>` and so on. The page is parsed before and after,
 * and the function throws unless both parse to the same document.
 */
import { Window } from "happy-dom";

const DOTTED_I = "İ";
const ENCODED = "&#304;";

/** Parse a page; return its serialised DOM and its script and style texts. */
function parse(window, html) {
  const doc = new window.DOMParser().parseFromString(html, "text/html");
  const rawTexts = [...doc.querySelectorAll("script, style")].map((el) => el.textContent);
  return { dom: doc.documentElement.outerHTML, rawTexts };
}

/** Encode U+0130 in html, keeping the given raw texts, in document order. */
function encodeAround(html, rawTexts) {
  let out = "";
  let cursor = 0;
  for (const text of rawTexts.filter((t) => t.includes(DOTTED_I))) {
    const at = html.indexOf(text, cursor);
    if (at < 0) throw new Error("post-build: script or style text not found in the page");
    out += html.slice(cursor, at).replaceAll(DOTTED_I, ENCODED) + text;
    cursor = at + text.length;
  }
  return out + html.slice(cursor).replaceAll(DOTTED_I, ENCODED);
}

/** The page with U+0130 written as &#304; outside script and style. */
export function encodeDottedCapitalI(html) {
  if (!html.includes(DOTTED_I)) return html;
  const window = new Window();
  try {
    const before = parse(window, html);
    const out = encodeAround(html, before.rawTexts);
    if (parse(window, out).dom !== before.dom) {
      throw new Error("post-build: encoding U+0130 changed how the page parses");
    }
    return out;
  } finally {
    window.close();
  }
}
