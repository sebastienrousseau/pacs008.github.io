/**
 * The fixes scripts/post-build.mjs makes to the built tree, asserted on the
 * tree itself rather than on the script's log line.
 */
import { describe, it, expect } from "vitest";
import { readFileSync, existsSync } from "fs";
import { resolve } from "path";
import { DIST } from "./helpers";

describe("Post-build: hosting files", () => {
  // Workers static assets serve the root 404.html for an unmatched path; a
  // /404/ page would be a 200 that search engines report as a soft 404.
  it("publishes the 404 page as the root 404.html, noindex", () => {
    const html = readFileSync(resolve(DIST, "404.html"), "utf-8");
    expect(html).toContain('<meta name="robots" content="noindex, follow">');
    expect(existsSync(resolve(DIST, "404"))).toBe(false);
  });

  it("keeps root-only files at the root", () => {
    expect(existsSync(resolve(DIST, "about", "sitemap.xml"))).toBe(false);
    expect(existsSync(resolve(DIST, "about", "robots.txt"))).toBe(false);
    expect(existsSync(resolve(DIST, "sitemap.xml"))).toBe(true);
    expect(existsSync(resolve(DIST, "CNAME"))).toBe(false);
  });

  // RFC 9116: the well-known path, with the same content at the root that the
  // Trust Centre links to.
  it("publishes a complete security.txt at both paths", () => {
    const root = readFileSync(resolve(DIST, "security.txt"), "utf-8");
    const known = readFileSync(resolve(DIST, ".well-known", "security.txt"), "utf-8");
    expect(known).toBe(root);
    for (const field of ["Contact", "Expires", "Preferred-Languages", "Canonical", "Policy"]) {
      expect(root, `security.txt lacks ${field}`).toMatch(new RegExp(`^${field}: \\S`, "m"));
    }
    const expires = Date.parse(/^Expires: (.+)$/m.exec(root)![1]);
    expect(expires).toBeGreaterThan(Date.now());
    expect(expires - Date.now()).toBeLessThan(366 * 24 * 3600 * 1000);
  });
});

describe("Post-build: ssg audit offsets", () => {
  // ssg audit slices JSON-LD out of a lowercased copy of the page, and U+0130
  // grows by a byte when lowercased; outside script and style it is written as
  // a character reference so the slice lands on the block.
  it("writes U+0130 as &#304; outside script and style on Turkish pages", () => {
    const html = readFileSync(resolve(DIST, "tr", "iletisim", "index.html"), "utf-8");
    const doc = new DOMParser().parseFromString(html, "text/html");
    const rawText = [...doc.querySelectorAll("script, style")]
      .map((el) => el.textContent ?? "")
      .join("");
    const count = (s: string) => s.split("İ").length - 1;
    // Every literal U+0130 left in the file is inside script or style.
    expect(count(html)).toBe(count(rawText));
    expect(html).toContain("&#304;");
    expect(doc.body.textContent).toContain("İ");
  });
});
