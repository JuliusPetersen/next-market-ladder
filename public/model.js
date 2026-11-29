// Localisation ladder: the model shared by the page, the workbook check and the tests.
// Inputs come from markets.json (built from data/ and research/ by analysis/build_data.py).
//
// Value of localising a market = savings pool x Upvest clients live there x tax-alien pain.
// A product, not a weighted sum: a market with no clients or no pain gets no value from
// localisation, however large it is. Build effort is reported next to the value, not inside it,
// because the markets with the hardest local rules are also the ones where localisation is needed.

export const OPTIONS = {
  pool: {
    label: "Savings pool",
    choices: {
      deposits: { label: "Household deposits", get: (m) => m.deposits_bn },
      financial: { label: "Deposits + listed shares + funds", get: (m) => m.deposits_bn + m.invested_bn },
      adults: { label: "Residents aged 15+", get: (m) => m.adults15_m },
    },
  },
  reach: {
    label: "Clients live",
    choices: {
      confirmed: { label: "Confirmed Upvest-powered offers", get: (m) => m.clients_live },
      with_revolut: { label: "Confirmed + Revolut EEA", get: (m) => m.clients_live + 1 },
    },
  },
  pain: {
    label: "Tax-alien pain",
    choices: {
      linear: { label: "1 = 0, 2 = 0.5, 3 = 1", map: { 1: 0, 2: 0.5, 3: 1 } },
      steep: { label: "1 = 0, 2 = 0.33, 3 = 1", map: { 1: 0, 2: 1 / 3, 3: 1 } },
      floor: { label: "1 = 0.1, 2 = 0.5, 3 = 1", map: { 1: 0.1, 2: 0.5, 3: 1 } },
    },
  },
  rivals: {
    label: "Rivals already tax-simple",
    choices: {
      ignore: { label: "Not counted", boost: 0 },
      boost: { label: "+25% per rival, up to 2", boost: 0.25 },
    },
  },
};

export const DEFAULTS = { pool: "deposits", reach: "confirmed", pain: "linear", rivals: "ignore" };

function check(m) {
  for (const k of ["deposits_bn", "invested_bn", "adults15_m", "clients_live", "burden", "rivals_tax_simple"]) {
    if (typeof m[k] !== "number" || !Number.isFinite(m[k]) || m[k] < 0) {
      throw new Error(`${m.iso ?? "market"}: ${k} must be a number of zero or more`);
    }
  }
  if (![1, 2, 3].includes(m.burden)) throw new Error(`${m.iso}: burden must be 1, 2 or 3`);
}

export function value(m, opts = DEFAULTS) {
  check(m);
  const o = { ...DEFAULTS, ...opts };
  const pool = OPTIONS.pool.choices[o.pool];
  const reach = OPTIONS.reach.choices[o.reach];
  const pain = OPTIONS.pain.choices[o.pain];
  const rivals = OPTIONS.rivals.choices[o.rivals];
  if (!pool || !reach || !pain || !rivals) throw new Error("unknown option");
  const urgency = 1 + rivals.boost * Math.min(m.rivals_tax_simple, 2);
  return pool.get(m) * reach.get(m) * pain.map[m.burden] * urgency;
}

// Ranks markets by value; index = value relative to the top market (top = 100).
export function rank(markets, opts = DEFAULTS) {
  const rows = markets.map((m) => ({ iso: m.iso, name: m.name, wave: m.wave, build_items: m.build_items, v: value(m, opts) }));
  const top = Math.max(...rows.map((r) => r.v));
  return rows
    .map((r) => ({ ...r, index: top > 0 ? (100 * r.v) / top : 0, per_item: r.build_items > 0 ? r.v / r.build_items : 0 }))
    .sort((a, b) => b.v - a.v || a.iso.localeCompare(b.iso))
    .map((r, i) => ({ ...r, rank: i + 1 }));
}

// Every combination of options: 3 pools x 2 reach x 3 pain maps x 2 rival settings = 36 scenarios.
export function scenarios() {
  const out = [];
  for (const pool of Object.keys(OPTIONS.pool.choices))
    for (const reach of Object.keys(OPTIONS.reach.choices))
      for (const pain of Object.keys(OPTIONS.pain.choices))
        for (const rivals of Object.keys(OPTIONS.rivals.choices)) out.push({ pool, reach, pain, rivals });
  return out;
}

// Share of scenarios in which each market ranks in the top k of the given set.
export function robustness(markets, topK) {
  const all = scenarios();
  const hits = Object.fromEntries(markets.map((m) => [m.iso, 0]));
  for (const s of all) for (const r of rank(markets, s).slice(0, topK)) hits[r.iso] += 1;
  return Object.fromEntries(Object.entries(hits).map(([k, v]) => [k, v / all.length]));
}
