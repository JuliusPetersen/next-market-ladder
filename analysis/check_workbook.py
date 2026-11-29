"""Recalculates the workbook for all 36 scenarios and compares it with the JS model.
Needs formulas and openpyxl. Run: python analysis/check_workbook.py
"""
import json, pathlib, subprocess, sys
import formulas

ROOT = pathlib.Path(__file__).resolve().parent.parent
node = pathlib.Path.home() / ".local/node/bin/node"
js = json.loads(subprocess.run([str(node), str(ROOT / "analysis/js_scenarios.mjs")], capture_output=True, check=True, text=True).stdout)
xl = formulas.ExcelModel().loads(str(ROOT / "public/next-market-ladder-model.xlsx")).finish()
book = "next-market-ladder-model.xlsx"
cells = {"pool": "B2", "reach": "B3", "pain": "B4", "rivals": "B5"}
markets = json.loads((ROOT / "public/markets.json").read_text())["markets"]
worst = 0.0
for case in js:
    inputs = {f"'[{book}]SETTINGS'!{cells[k]}": v for k, v in case["s"].items()}
    sol = xl.calculate(inputs=inputs)
    for i, m in enumerate(markets, start=2):
        got = sol[f"'[{book}]MODEL'!H{i}"].value[0, 0]
        want = case["v"][m["iso"]]
        worst = max(worst, abs(float(got) - want))
print(f"{len(js)} scenarios x {len(markets)} markets, largest difference {worst:.2e}")
sys.exit(0 if worst < 1e-9 else 1)
