import { test } from "node:test";
import assert from "node:assert/strict";
import { check, checkClause, demoReport, chartSvg, reportText, DISCLAIMER } from "../src/core.ts";

test("dense legalese scores higher than plain clause", () => {
  const r = demoReport();
  assert.equal(r.clauses.length, 3);
  assert.ok(r.clauses[0].density > r.clauses[1].density);
  assert.ok(r.clauses[2].density > r.clauses[1].density);
  assert.equal(r.clauses[1].level, "plain");
  assert.ok(r.densest_index === 1 || r.densest_index === 3);
});

test("jargon glossary is trilingual", () => {
  const c = checkClause("The party shall hereby indemnify the other.", 1);
  assert.ok(c.jargon.length >= 3);
  for (const j of c.jargon) for (const l of ["en", "pt", "es"]) assert.ok(j.plain[l]);
  for (const l of ["en", "pt", "es"]) assert.ok(c.hints[l].length);
});

test("text input splits paragraphs; empty input rejected", () => {
  const r = check({ text: "Short clause.\n\nAnother short one." });
  assert.equal(r.clauses.length, 2);
  assert.throws(() => check({}), /clauses/);
});

test("disclaimer and chart", () => {
  assert.match(DISCLAIMER, /does not replace a lawyer/);
  assert.match(reportText(demoReport(), "pt"), /densidade/);
  assert.match(chartSvg(), /clause density/);
  assert.equal(chartSvg(), chartSvg());
});
