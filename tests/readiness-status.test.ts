import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { resolve } from "path";
import { DEADLINE, readinessStatus } from "../scripts/readiness-status.mjs";

/**
 * The status line at the top of /2026-readiness/ counts down to the deadline,
 * then reads "Live" from the deadline day onwards. A countdown left running
 * past the date printed "-22 days to 14 November 2026".
 */
const hubCopy = JSON.parse(
  readFileSync(resolve(__dirname, "../data/hub-copy.json"), "utf-8")
);
const locales = Object.keys(hubCopy).filter((k) => k !== "_comment");
const en = hubCopy.en;

describe("Readiness status line", () => {
  it("counts down before the deadline", () => {
    expect(readinessStatus(en, "2026-08-06")).toBe(
      "**100 days** to **14 November 2026**, as at 2026-08-06."
    );
    expect(readinessStatus(en, "2026-11-13")).toBe(
      "**1 days** to **14 November 2026**, as at 2026-11-13."
    );
  });

  it("reads Live on the deadline day", () => {
    expect(DEADLINE).toBe("2026-11-14");
    expect(readinessStatus(en, "2026-11-14")).toBe(en.live);
  });

  it("reads Live after the deadline, with no build date in it", () => {
    expect(readinessStatus(en, "2026-12-06")).toBe("**Live** since **14 November 2026**.");
    expect(readinessStatus(en, "2030-01-01")).toBe(readinessStatus(en, "2026-12-06"));
  });

  it("serves another deadline the same way", () => {
    const copy = { countdown: "{days} to go at {date}", live: "done" };
    expect(readinessStatus(copy, "2027-11-20", "2027-11-21")).toBe("1 to go at 2027-11-20");
    expect(readinessStatus(copy, "2027-11-21", "2027-11-21")).toBe("done");
  });

  it("has a translated Live string in every locale that has a countdown", () => {
    const missing = locales.filter((l) => hubCopy[l].countdown && !hubCopy[l].live);
    expect(missing).toEqual([]);
    const untranslated = locales.filter((l) => l !== "en" && hubCopy[l].live === en.live);
    expect(untranslated).toEqual([]);
  });

  it("never renders a negative or zero countdown in any locale", () => {
    for (const l of locales) {
      for (const date of ["2026-11-14", "2026-11-15", "2026-12-06"]) {
        const line = readinessStatus({ ...en, ...hubCopy[l] }, date);
        expect(line, `${l} ${date}`).toBe(hubCopy[l].live);
        expect(line).not.toMatch(/-\d|\{days\}|\{date\}/);
      }
    }
  });
});
