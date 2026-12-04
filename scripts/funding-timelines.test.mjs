import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  aboutWeekSpan,
  aboutWeeks,
  FUNDING_FILE_COUNT,
  FUNDING_HARRIS,
  FUNDING_STATES,
  FUNDING_STATE_MINIMUM,
  halfWeeks,
} from "../src/config/fundingTimelines.ts";

assert.equal(halfWeeks(57.5), 8);
assert.equal(aboutWeeks(57.5), "about 8 weeks");
assert.equal(aboutWeekSpan(78.25, 154.75), "about 11 to 22 weeks");
assert.equal(aboutWeeks(103), "about 14.5 weeks");
assert.equal(aboutWeekSpan(50.75, 92.5), "about 7.5 to 13 weeks");
assert.equal(aboutWeeks(46), "about 6.5 weeks");
assert.equal(aboutWeekSpan(41, 54), "about 6 to 7.5 weeks");
assert.equal(aboutWeeks(10), "about 1.5 weeks");
assert.equal(aboutWeeks(36), "about 5 weeks");
assert.equal(aboutWeeks(7), "about 1 week");

assert.equal(FUNDING_STATES.length, 14);
assert.equal(FUNDING_HARRIS.n, 12);
assert.equal(FUNDING_HARRIS.rangeLowDays, 31);
assert.equal(FUNDING_HARRIS.rangeHighDays, 94);

let previous = 0;
for (const state of FUNDING_STATES) {
  assert.ok(state.medianDays > previous, `${state.code} is out of median order`);
  assert.ok(state.n >= FUNDING_STATE_MINIMUM, `${state.code} has fewer than ${FUNDING_STATE_MINIMUM} files`);
  previous = state.medianDays;
}

const shown = FUNDING_STATES.reduce((sum, state) => sum + state.n, 0);
assert.ok(shown < FUNDING_FILE_COUNT);

for (const file of ["src/config/fundingTimelines.ts", "src/components/FundingTimelinesPage.tsx"]) {
  const text = readFileSync(file, "utf8");
  assert.equal(text.includes("601"), false, `${file} mentions 601`);
  assert.equal(text.includes("705"), false, `${file} mentions 705`);
}

console.log("funding timeline checks passed");
