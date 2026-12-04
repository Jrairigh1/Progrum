/** Published funding timelines. Medians and the middle half only. */
export const FUNDING_TIMELINE_SOURCE =
  "Based on 448 CBC funded files, 2025-2026, all reps, from Salesforce.";

export const FUNDING_TIMELINE_MEASURED_FROM = "Day counts are measured from when the file is sent to the attorney.";

export const FUNDING_TIMELINE_TYPICAL =
  "Typical range is the middle half of files (25th–75th percentile).";

export const FUNDING_TIMELINE_CAVEAT = "These are estimates from past files; court schedules vary.";

export const FUNDING_FILE_COUNT = 448;

export const FUNDING_OVERALL = {
  n: FUNDING_FILE_COUNT,
  medianDays: 57.5,
  typicalLowDays: 45,
  typicalHighDays: 78,
  weeks: "about 6 to 11 weeks",
  medianWeeks: "about 8 weeks",
} as const;

export const FUNDING_STEPS = [
  {
    id: "court-date",
    label: "Sent to attorney to court date set",
    medianDays: 10,
    typicalLowDays: 6,
    typicalHighDays: 17,
    pace: "about 1 to 2.5 weeks",
  },
  {
    id: "hearing",
    label: "Court date set to hearing",
    medianDays: 36,
    typicalLowDays: 28,
    typicalHighDays: 47,
    pace: "about 4 to 7 weeks",
  },
  {
    id: "funding",
    label: "Hearing to funding",
    medianDays: 7,
    typicalLowDays: 3,
    typicalHighDays: 14,
    pace: "a few days to about 2 weeks",
  },
] as const;

export const FUNDING_CONTINUED = {
  count: 32,
  n: FUNDING_FILE_COUNT,
  summary: "About 7% of hearings get continued (32 of 448), usually adding about a week.",
} as const;

export const FUNDING_STATE_MINIMUM = 10;

export const FUNDING_STATES = [
  { code: "TX", name: "Texas", medianDays: 43, typicalLowDays: 36, typicalHighDays: 59, n: 67 },
  { code: "AZ", name: "Arizona", medianDays: 44, typicalLowDays: 35.5, typicalHighDays: 67, n: 15 },
  { code: "MI", name: "Michigan", medianDays: 47, typicalLowDays: 33.5, typicalHighDays: 64, n: 11 },
  { code: "WA", name: "Washington", medianDays: 49, typicalLowDays: 41, typicalHighDays: 56, n: 13 },
  { code: "MA", name: "Massachusetts", medianDays: 50.5, typicalLowDays: 31, typicalHighDays: 69, n: 10 },
  { code: "GA", name: "Georgia", medianDays: 51, typicalLowDays: 41, typicalHighDays: 60, n: 13 },
  { code: "IN", name: "Indiana", medianDays: 53, typicalLowDays: 41, typicalHighDays: 62.5, n: 11 },
  { code: "AL", name: "Alabama", medianDays: 55, typicalLowDays: 46.25, typicalHighDays: 72.5, n: 12 },
  { code: "FL", name: "Florida", medianDays: 55.5, typicalLowDays: 47.75, typicalHighDays: 66.25, n: 44 },
  { code: "IL", name: "Illinois", medianDays: 57, typicalLowDays: 50.5, typicalHighDays: 71.5, n: 11 },
  { code: "OH", name: "Ohio", medianDays: 62.5, typicalLowDays: 59.5, typicalHighDays: 69, n: 14 },
  { code: "PA", name: "Pennsylvania", medianDays: 63.5, typicalLowDays: 50.75, typicalHighDays: 92.5, n: 16 },
  { code: "NY", name: "New York", medianDays: 74, typicalLowDays: 53.5, typicalHighDays: 89, n: 23 },
  { code: "CA", name: "California", medianDays: 103, typicalLowDays: 78.25, typicalHighDays: 154.75, n: 30 },
] as const;

export const FUNDING_CALIFORNIA_NOTE =
  "California takes longer mainly waiting for the hearing (median 60 days from court date set to hearing). Typically about 11 to 22 weeks total.";

export const FUNDING_STATE_NOTE =
  "Only states with 10 or more funded files are shown. Other states have too few files to estimate.";

export const FUNDING_HARRIS = {
  name: "Harris County, Texas",
  medianDays: 46,
  typicalLowDays: 41,
  typicalHighDays: 54,
  rangeLowDays: 31,
  rangeHighDays: 94,
  n: 12,
} as const;

export const FUNDING_COUNTY_NOTE = "No other county has enough files for a county-level timeline yet.";

/** Days divided by 7, rounded to the nearest half week. */
export function halfWeeks(days: number): number {
  return Math.round((days / 7) * 2) / 2;
}

export function formatDays(days: number): string {
  return String(days);
}

function weekText(weeks: number): string {
  const text = Number.isInteger(weeks) ? String(weeks) : weeks.toFixed(1);
  return weeks === 1 ? "1 week" : `${text} weeks`;
}

export function aboutWeeks(days: number): string {
  return `about ${weekText(halfWeeks(days))}`;
}

export function aboutWeekSpan(lowDays: number, highDays: number): string {
  const start = halfWeeks(lowDays);
  const end = halfWeeks(highDays);
  if (start === end) return `about ${weekText(start)}`;
  const startText = Number.isInteger(start) ? String(start) : start.toFixed(1);
  return `about ${startText} to ${weekText(end)}`;
}
