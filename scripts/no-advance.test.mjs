import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { NO_ADVANCE_STATES, noAdvanceState } from "../src/config/catalog.ts";

assert.deepEqual([...NO_ADVANCE_STATES], ["MD", "MN"]);
assert.equal(noAdvanceState("MD"), true);
assert.equal(noAdvanceState("MN"), true);
assert.equal(noAdvanceState("OH"), false);
assert.equal(noAdvanceState(""), false);

const guidance = readFileSync("src/lib/guidance.ts", "utf8");
assert.match(guidance, /noAdvanceState\(profile\.state\)/);
assert.match(guidance, /No advances allowed/);
assert.match(guidance, /CBC cannot advance customers in/);

const dialog = readFileSync("src/components/AdvanceDoc.tsx", "utf8");
assert.match(dialog, /No advances allowed for Maryland or Minnesota customers\./);
assert.match(dialog, /noAdvanceState\(clientState\)/);

const board = readFileSync("src/components/BoardPage.tsx", "utf8");
assert.match(board, /clientState=\{client\.state\}/);

console.log("no-advance checks passed");
