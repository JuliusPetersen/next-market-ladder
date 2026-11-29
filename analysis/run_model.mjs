// Prints the default ranking and the scenario robustness used in the memo.
import fs from "node:fs";
import { rank, robustness, scenarios } from "../public/model.js";
const { markets } = JSON.parse(fs.readFileSync(new URL("../public/markets.json", import.meta.url)));
const pct = (o) => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${(v * 100).toFixed(0)}%`).join(", ");
console.log("Default ranking (all markets not yet localised):");
for (const r of rank(markets)) console.log(r.rank, r.iso, r.wave, r.index.toFixed(0), "items", r.build_items, "value/item", r.per_item.toFixed(0));
console.log(`\nShare of ${scenarios().length} scenarios in top 4 (all):`, pct(robustness(markets, 4)));
const cand = markets.filter((m) => m.wave === "candidate");
console.log("Share in top 1 (candidates only):", pct(robustness(cand, 1)));
console.log("Share in top 2 (candidates only):", pct(robustness(cand, 2)));
let worst = 0; for (const s of scenarios()) { const r = rank(markets, s).find((x) => x.iso === "BE").rank; worst = Math.max(worst, r); }
console.log("Belgium worst rank across scenarios (all):", worst);
