"""Builds public/next-market-ladder-model.xlsx with live formulas (same logic as public/model.js).
Run with a Python that has openpyxl: python analysis/build_workbook.py
"""
import json, pathlib
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.workbook.defined_name import DefinedName
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = pathlib.Path(__file__).resolve().parent.parent
data = json.loads((ROOT / "public/markets.json").read_text())
ms = data["markets"]
n = len(ms)
first, last = 2, 1 + n
bold = Font(bold=True)
inp = PatternFill("solid", fgColor="FFF4C7")

wb = Workbook()
ab = wb.active
ab.title = "About"
for i, line in enumerate([
    "Next market ladder: which market should a pan-European investment custodian localise next?",
    "Independent work by Julius Petersen from public sources, as of 28 Nov 2026. Not affiliated with Upvest. Not tax advice.",
    "Value of localising a market = savings pool x Upvest-powered offers live x tax-alien pain x (1 + rival boost).",
    "Change the yellow cells on the Settings sheet; the Model sheet recalculates. Yellow cells on Inputs can be replaced with internal numbers.",
    "Pain is my judgement from the tax rules (1 low, 3 high). Offers live counts clients, not users. Sources: research/sources.md in the repository.",
], start=1):
    ab.cell(i, 1, line)
ab.column_dimensions["A"].width = 120

st = wb.create_sheet("Settings")
st.append(["Setting", "Choice", "Options"])
settings = [
    ("Pool", "deposits", "deposits,financial,adults"),
    ("Reach", "confirmed", "confirmed,with_revolut"),
    ("Pain", "linear", "linear,steep,floor"),
    ("Rivals", "ignore", "ignore,boost"),
]
for i, (name, default, options) in enumerate(settings, start=2):
    st.cell(i, 1, name)
    c = st.cell(i, 2, default)
    c.fill = inp
    st.cell(i, 3, options)
    dv = DataValidation(type="list", formula1=f'"{options}"', allow_blank=False)
    st.add_data_validation(dv)
    dv.add(c)
    wb.defined_names[name] = DefinedName(name, attr_text=f"Settings!$B${i}")
st.append([])
st.append(["Pain mapping", "linear", "steep", "floor"])
st.append([1, 0, 0, 0.1])
st.append([2, 0.5, "=1/3", 0.5])
st.append([3, 1, 1, 1])
st.append(["Rival boost per rival (max 2 rivals)", 0.25])
wb.defined_names["RivalBoost"] = DefinedName("RivalBoost", attr_text="Settings!$B$11")
for col, w in zip("ABC", (34, 14, 30)):
    st.column_dimensions[col].width = w

ws = wb.create_sheet("Inputs")
hdr = ["ISO", "Market", "Wave", "Deposits €bn", "Shares + funds €bn", "Residents 15+ m", "Offers live",
       "Pain (1-3)", "Rivals tax-simple", "Build items", "Offers (names)", "Pain reason"]
ws.append(hdr)
for m in ms:
    ws.append([m["iso"], m["name"], m["wave"], m["deposits_bn"], m["invested_bn"], m["adults15_m"], m["clients_live"],
               m["burden"], m["rivals_tax_simple"], m["build_items"], ", ".join(m["clients"]), m["burden_reason"]])
for r in range(first, last + 1):
    for c in range(4, 11):
        ws.cell(r, c).fill = inp
for col, w in zip("ABCDEFGHIJKL", (6, 14, 11, 13, 17, 15, 11, 10, 15, 11, 40, 80)):
    ws.column_dimensions[col].width = w

md = wb.create_sheet("Model")
md.append(["ISO", "Market", "Wave", "Pool", "Reach", "Pain", "Urgency", "Value", "Index (top = 100)", "Rank", "Value per build item"])
R = lambda col: f"Inputs!${col}${first}:${col}${last}"
for i in range(first, last + 1):
    md.append([
        f"=Inputs!A{i}", f"=Inputs!B{i}", f"=Inputs!C{i}",
        f'=IF(Pool="deposits",Inputs!D{i},IF(Pool="financial",Inputs!D{i}+Inputs!E{i},Inputs!F{i}))',
        f'=Inputs!G{i}+IF(Reach="with_revolut",1,0)',
        f'=INDEX(Settings!$B$8:$D$10,MATCH(Inputs!H{i},Settings!$A$8:$A$10,0),MATCH(Pain,Settings!$B$7:$D$7,0))',
        f'=1+IF(Rivals="boost",RivalBoost*MIN(Inputs!I{i},2),0)',
        f"=D{i}*E{i}*F{i}*G{i}",
        f"=IF(MAX($H${first}:$H${last})>0,100*H{i}/MAX($H${first}:$H${last}),0)",
        f"=RANK(H{i},$H${first}:$H${last},0)",
        f"=IF(Inputs!J{i}>0,H{i}/Inputs!J{i},0)",
    ])
for r in range(first, last + 1):
    for c in (4, 6, 7, 8, 9, 11):
        md.cell(r, c).number_format = "0.00"
for col, w in zip("ABCDEFGHIJK", (6, 14, 11, 10, 8, 8, 9, 12, 16, 7, 18)):
    md.column_dimensions[col].width = w
for sh in (st, ws, md):
    for c in sh[1]:
        c.font = bold
        c.alignment = Alignment(wrap_text=True, vertical="top")
    sh.freeze_panes = "A2"
out = ROOT / "public/next-market-ladder-model.xlsx"
wb.save(out)
print("wrote", out)
