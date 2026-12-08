import { describe, expect, it } from "vitest";
// @ts-expect-error plain ESM script module without type declarations
import { encodeDottedCapitalI } from "../scripts/dotted-i.mjs";

/** The text of every script and style element, as a browser parses them. */
function rawTexts(html: string): string[] {
  const doc = new DOMParser().parseFromString(html, "text/html");
  return [...doc.querySelectorAll("script, style")].map((el) => el.textContent ?? "");
}

const PAGE =
  "<!doctype html><html><head><title>İletişim</title>" +
  '<meta name="description" content="İstanbul">' +
  '<script type="application/ld+json">{"name":"İletişim"}</script >' +
  '<style>p::after{content:"İ"}</STYLE\n></head>' +
  "<body><p>İstanbul</p><script>var city = \"İzmir\";</script\t></body></html>";

/**
 * post-build.mjs writes U+0130 as &#304; so ssg audit's byte offsets line up.
 * Inside script and style a character reference is not decoded, so the
 * encoding must stop at the end tag a browser sees, whatever its spelling.
 */
describe("encodeDottedCapitalI", () => {
  it("leaves script and style text as a browser reads it", () => {
    expect(rawTexts(encodeDottedCapitalI(PAGE))).toEqual(rawTexts(PAGE));
  });

  it("encodes every U+0130 outside script and style", () => {
    const out = encodeDottedCapitalI(PAGE);
    const inRawText = rawTexts(out).join("").split("İ").length - 1;
    expect(out.split("İ").length - 1).toBe(inRawText);
    expect(out).toContain("<p>&#304;stanbul</p>");
    expect(out).toContain('content="&#304;stanbul"');
  });

  it("renders the same document", () => {
    const parse = (html: string) => new DOMParser().parseFromString(html, "text/html");
    expect(parse(encodeDottedCapitalI(PAGE)).documentElement.outerHTML).toBe(
      parse(PAGE).documentElement.outerHTML
    );
  });

  it("returns a page without U+0130 unchanged", () => {
    const page = "<p>Istanbul</p><script>var a = 1;</script >";
    expect(encodeDottedCapitalI(page)).toBe(page);
  });
});
