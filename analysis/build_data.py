"""Builds public/markets.json from the research tables.
Inputs: data/eurostat_household_assets.csv (Eurostat API, see research/sources.md S17),
data/client_presence.csv (S25) and data/markets_input.csv (tax judgement per market, from S26).
Run: python3 analysis/build_data.py
"""
import csv, collections, json, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
eu = {r["geo"]: r for r in csv.DictReader(open(ROOT / "data/eurostat_household_assets.csv"))}

# Confirmed Upvest-powered offers per country. Revolut is left out because its EEA offer is
# likely live everywhere and would add the same to every market (the page can add it back).
clients = collections.defaultdict(set)
for r in csv.DictReader(open(ROOT / "data/client_presence.csv")):
    if r["upvest_confirmed"] == "yes" and not r["client"].startswith("Revolut"):
        clients[r["country_iso2"]].add(r["client"].split(" (")[0])

markets = []
for r in csv.DictReader(open(ROOT / "data/markets_input.csv")):
    e = eu["EL" if r["iso"] == "GR" else r["iso"]]  # Eurostat uses EL for Greece
    build = {
        "gains_withholding": int(r["g_gains_withholding"]),
        "dividend_withholding": int(r["d_dividend_withholding"]),
        "annual_tax_statement": 1,
        "local_branch_or_representative": int(r["l_local_presence"]),
        "special_regime": int(r["x_special_regime"]),
    }
    markets.append({
        "iso": r["iso"], "name": r["name"], "wave": r["wave"],
        "deposits_bn": round(float(e["F2"]) / 1000, 1),
        "invested_bn": round((float(e["F511"] or 0) + float(e["F52"] or 0)) / 1000, 1),
        "adults15_m": round(float(e["pop15"]) / 1e6, 2),
        "clients_live": len(clients[r["iso"]]), "clients": sorted(clients[r["iso"]]),
        "burden": int(r["burden"]), "burden_reason": r["burden_reason"],
        "rivals_tax_simple": int(r["rivals_tax_simple"]), "rivals": r["rivals_list"],
        "build": build, "build_items": sum(build.values()), "special_note": r["special_note"],
    })

out = {
    "as_of": "2026-11-28",
    "note": "Revolut uses Upvest under its own licence (BYOL omnibus) and is likely live in every market here; it is left out of clients_live and added back by the with_revolut setting.",
    "markets": markets,
}
(ROOT / "public/markets.json").write_text(json.dumps(out, indent=1, ensure_ascii=False) + "\n")
print(f"wrote {len(markets)} markets")
