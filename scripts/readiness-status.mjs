/**
 * Status line for the 2026 readiness hub.
 *
 * Before the deadline it counts down, dated at the build. From the deadline
 * day onwards it reads "Live": a countdown left running past the date printed
 * "-22 days to 14 November 2026". The Live string carries no build date, so a
 * rebuild after the deadline leaves the committed pages unchanged.
 */
export const DEADLINE = "2026-11-14";

/**
 * The status line for one locale on one build date.
 *
 * @param {{countdown: string, live: string}} copy Hub copy for one locale.
 * @param {string} buildDate ISO date (YYYY-MM-DD) the page is built on.
 * @param {string} [deadline] ISO date the change takes effect.
 * @returns {string} Markdown for the status line.
 */
export function readinessStatus(copy, buildDate, deadline = DEADLINE) {
  const days = Math.round(
    (Date.parse(deadline + "T00:00:00Z") - Date.parse(buildDate + "T00:00:00Z")) / 86400000
  );
  if (days <= 0) return copy.live;
  return copy.countdown.replace("{days}", days).replace("{date}", buildDate);
}
