import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { value, rank, robustness, scenarios, DEFAULTS } from "../public/model.js";

const { markets } = JSON.parse(fs.readFileSync(new URL("../public/markets.json", import.meta.url)));
const html = fs.readFileSync(new URL("../public/index.html", import.meta.url), "utf8");
const get = (iso) => markets.find((m) => m.iso === iso);
const base = { iso: "XX", name: "X", wave: "candidate", deposits_bn: 100, invested_bn: 50, adults15_m: 5, clients_live: 2, burden: 3, rivals_tax_simple: 1, build_items: 3 };

test("value is pool x offers x pain x urgency", () => {
  assert.equal(value(base), 100 * 2 * 1 * 1);
  assert.equal(value(base, { pool: "financial", rivals: "boost" }), 150 * 2 * 1 * 1.25);
  assert.equal(value({ ...base, rivals_tax_simple: 5 }, { rivals: "boost" }), 100 * 2 * 1.5);
  assert.equal(value({ ...base, burden: 1 }), 0);
  assert.equal(value({ ...base, clients_live: 0 }), 0);
});

test("bad input is rejected with a clear message", () => {
  assert.throws(() => value({ ...base, burden: 4 }), /burden must be 1, 2 or 3/);
  assert.throws(() => value({ ...base, deposits_bn: -1 }), /deposits_bn/);
  assert.throws(() => value({ ...base, clients_live: "3" }), /clients_live/);
  assert.throws(() => value(base, { pool: "gdp" }), /unknown option/);
});

test("rank gives index 100 to the top and handles all-zero sets", () => {
  const r = rank(markets);
  assert.equal(r[0].index, 100);
  assert.deepEqual(r.map((x) => x.rank), r.map((_, i) => i + 1));
  const zero = rank([{ ...base, burden: 1 }, { ...base, iso: "YY", burden: 1 }]);
  assert.ok(zero.every((x) => x.index === 0));
});

test("36 scenarios", () => assert.equal(scenarios().length, 36));

test("data rows are complete and sane", () => {
  assert.equal(markets.length, 14);
  for (const m of markets) {
    assert.ok(m.deposits_bn > 0 && m.invested_bn >= 0 && m.adults15_m > 0, m.iso);
    assert.equal(m.clients_live, m.clients.length, m.iso);
    assert.equal(m.build_items, Object.values(m.build).reduce((a, b) => a + b, 0), m.iso);
  }
  assert.deepEqual(markets.filter((m) => m.wave === "wave1").map((m) => m.iso).sort(), ["AT", "ES", "IT"]);
});

// The page's claims, checked against the data so late copy edits can't drift.
test("page claims match the model", () => {
  const top4 = rank(markets, DEFAULTS).slice(0, 4).map((r) => r.iso);
  for (const iso of ["IT", "ES", "AT", "BE"]) assert.ok(top4.includes(iso), `${iso} in default top 4`);
  assert.match(html, /Italy, Spain and Austria land in the top four/);
  let atOut = 0;
  for (const s of scenarios()) if (rank(markets, s).findIndex((x) => x.iso === "AT") >= 4) { atOut++; assert.equal(s.pool, "adults"); }
  assert.equal(atOut, 12);
  assert.match(html, /Austria drops out in the 12 scenarios that measure the pool in residents/);

  let beAhead = 0;
  for (const s of scenarios()) {
    const r = rank(markets, s);
    if (r.findIndex((x) => x.iso === "BE") < r.findIndex((x) => x.iso === "AT")) beAhead++;
  }
  assert.equal(beAhead, 36);
  assert.match(html, /ahead of Austria in every one of 36 scenarios/);

  assert.equal(robustness(markets, 4).BE, 1);
  const cand = markets.filter((m) => m.wave === "candidate");
  assert.equal(rank(cand)[0].iso, "BE");
  assert.equal(rank(cand)[1].iso, "PT");
  assert.match(html, /After Belgium I would do Portugal/);

  assert.deepEqual(get("BE").clients, ["N26", "Shares", "bunq"]);
  assert.match(html, /Upvest powers three offers on its own rails \(N26, bunq, Shares\), and Revolut uses Upvest under its own licence/);
  assert.equal(get("PT").clients_live, 4);
  assert.match(html, /Four offers live \(N26, bunq, Plum, Shares\)/);
  assert.deepEqual(get("PT").clients, ["N26", "Plum", "Shares", "bunq"]);
  assert.equal(get("NL").clients_live, 5);
  assert.match(html, /Five offers live/);
  assert.equal(get("AT").rivals_tax_simple, 3);
  assert.match(html, /three rivals are already tax-simple there/);
});

test("Portugal is close to Belgium per build item", () => {
  const r = Object.fromEntries(rank(markets).map((x) => [x.iso, x]));
  assert.ok(r.PT.per_item / r.BE.per_item > 0.8, `PT/BE per item ${(r.PT.per_item / r.BE.per_item).toFixed(2)}`);
});
