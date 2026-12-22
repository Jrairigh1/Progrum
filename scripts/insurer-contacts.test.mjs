import assert from "node:assert/strict";
import { INSURERS, insurerOptions } from "../src/config/catalog.ts";

const kept = ["AZ", "AL", "AF", "AG", "AM", "AU", "AX", "AT", "BK", "BH", "CL", "CG", "CN", "FM", "FG", "FA", "GW", "HT", "IL", "IN", "JH", "LB", "LN", "MM", "ML", "NY", "PL", "PR", "SN", "SF", "SY", "USNY", "TA", "UO", "US"];
for (const key of kept) assert.ok(INSURERS[key], `missing existing key ${key}`);

assert.equal(Object.keys(INSURERS).length, 48);
assert.equal(INSURERS.AZ.name, "Allianz");
assert.equal(INSURERS.SF.name, "State Farm");
assert.equal(INSURERS.AL.notes, "Standard processing.");
assert.equal(INSURERS.AL.creditRating, "A");
assert.equal(INSURERS.AL.adminFee, "$1,000.00");
assert.equal(INSURERS.AL.contact, "IBHopkinson@cozen.com");
assert.equal(INSURERS.AL.requestProcedure, "Notarized");
assert.equal(INSURERS.FG.conferenceCalls, "Yes, but not reliable");
assert.equal(INSURERS.BH.name, "Brighthouse");
assert.equal(INSURERS.BH.contact, "BHFRequests@brighthousefinancial.com");
assert.equal(INSURERS.HT.name, "Hartford/Talcott");
assert.equal(INSURERS.HT.contact, "SSCompliance@cognisurance.com");
assert.equal(INSURERS.VY.contact, "linda.codrington@voya.com; ruth.robin@voya.com");
assert.equal(INSURERS.NW.name, "Nationwide");
assert.equal(INSURERS.SF.contact, "");

const names = insurerOptions().map((option) => option.name);
assert.deepEqual(names, [...names].sort((a, b) => a.localeCompare(b)));
for (const name of ["Nationwide", "Erie", "Protective Life Insurance Company", "Monarch Life Insurance Company (In Liquidation)", "ING/VOYA"]) {
  assert.ok(names.includes(name), name);
}

console.log("insurer contact checks passed");
