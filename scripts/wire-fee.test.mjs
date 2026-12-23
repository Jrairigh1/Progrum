import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { WIRE_FEE } from "../src/config/catalog.ts";

assert.equal(WIRE_FEE, 12);

const advance = readFileSync("src/lib/advanceDoc.ts", "utf8");
assert.match(advance, /input\.wire \? WIRE_FEE/);
assert.match(advance, /feeAmount: formatPlainAmount\(fee\)/);

const dialog = readFileSync("src/components/AdvanceDoc.tsx", "utf8");
assert.match(dialog, /formatPlainAmount\(WIRE_FEE\)/);
assert.match(dialog, /readOnly=\{wire\}/);
assert.equal(dialog.includes("Type the wire fee"), false);

console.log("wire fee checks passed");
