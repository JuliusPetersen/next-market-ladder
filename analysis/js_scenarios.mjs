// Writes the JS model's value for every market in every scenario, for the workbook check.
import fs from "node:fs";
import { value, scenarios } from "../public/model.js";
const { markets } = JSON.parse(fs.readFileSync(new URL("../public/markets.json", import.meta.url)));
const out = scenarios().map((s) => ({ s, v: Object.fromEntries(markets.map((m) => [m.iso, value(m, s)])) }));
process.stdout.write(JSON.stringify(out));
