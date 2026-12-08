/**
 * scripts/generate-live-pages.mjs writes data/workbench.html, unchanged, as
 * the body of every workbench page. An HTML comment in it would ship on all
 * 28 pages, so the generator refuses one instead of trying to strip it.
 */
import { describe, expect, it } from "vitest";
import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const ROOT = resolve(__dirname, "..");
const GENERATOR = join(ROOT, "scripts", "generate-live-pages.mjs");

/** Run the generator in a scratch directory holding the given workbench. */
function generate(workbench: string) {
  const dir = mkdtempSync(join(tmpdir(), "live-pages-"));
  try {
    mkdirSync(join(dir, "data"));
    copyFileSync(join(ROOT, "data", "live-copy.json"), join(dir, "data", "live-copy.json"));
    writeFileSync(join(dir, "data", "workbench.html"), workbench);
    const run = spawnSync(process.execPath, [GENERATOR], { cwd: dir, encoding: "utf8" });
    return { status: run.status, stderr: run.stderr, wrote: existsSync(join(dir, "docs")) };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

describe("generate-live-pages", () => {
  it("writes the pages from a workbench without comments", () => {
    const run = generate('<div class="wrap">\n\n<p>Workbench</p>\n</div>\n');
    expect(run.status).toBe(0);
    expect(run.wrote).toBe(true);
  });

  it("fails on an HTML comment in the workbench", () => {
    const run = generate("<!-- note -->\n<div>Workbench</div>\n");
    expect(run.status).not.toBe(0);
    expect(run.stderr).toContain("data/workbench.html");
    expect(run.wrote).toBe(false);
  });
});
