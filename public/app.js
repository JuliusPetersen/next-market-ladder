import { OPTIONS, DEFAULTS, rank, robustness } from "./model.js";

const rowsEl = document.getElementById("rows");
const form = document.getElementById("controls");
const robustEl = document.getElementById("robust");
const tip = document.getElementById("tip");
let markets = [];
let opts = { ...DEFAULTS };

const fmt = (n, d = 0) => n.toLocaleString("en-GB", { maximumFractionDigits: d, minimumFractionDigits: d });

function buildControls() {
  for (const [key, group] of Object.entries(OPTIONS)) {
    const fs = document.createElement("fieldset");
    const lg = document.createElement("legend");
    lg.textContent = group.label;
    fs.append(lg);
    const seg = document.createElement("div");
    seg.className = "seg";
    for (const [id, choice] of Object.entries(group.choices)) {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = key;
      input.value = id;
      input.checked = DEFAULTS[key] === id;
      input.addEventListener("change", () => { opts[key] = id; render(); });
      const span = document.createElement("span");
      span.textContent = choice.label;
      label.append(input, span);
      seg.append(label);
    }
    fs.append(seg);
    form.append(fs);
  }
}

function tipText(m) {
  const b = m.build;
  const items = [
    b.gains_withholding && "gains withholding",
    b.dividend_withholding && "dividend withholding",
    b.annual_tax_statement && "yearly tax statement",
    b.local_branch_or_representative && "local branch or representative",
    b.special_regime && (m.special_note || "special regime"),
  ].filter(Boolean);
  return `<strong>${m.name}</strong><br>Deposits €${fmt(m.deposits_bn)}bn, shares and funds €${fmt(m.invested_bn)}bn<br>` +
    `Offers live: ${m.clients.length ? m.clients.join(", ") : "none confirmed"}<br>` +
    `Pain ${m.burden}: ${m.burden_reason}<br>Rivals tax-simple: ${m.rivals}<br>Build: ${items.join(", ")}`;
}

function render() {
  const ranked = rank(markets, opts);
  const byIso = Object.fromEntries(markets.map((m) => [m.iso, m]));
  rowsEl.replaceChildren(...ranked.map((r) => {
    const m = byIso[r.iso];
    const tr = document.createElement("tr");
    tr.tabIndex = 0;
    tr.dataset.iso = r.iso;
    if (r.iso === "BE") tr.className = "hl";
    const wave = r.wave === "wave1";
    tr.innerHTML = `<td class="num">${r.rank}</td>` +
      `<td>${r.name}${wave ? ' <span class="tag">in wave</span>' : ""}</td>` +
      `<td class="bar"><div class="track" role="img" aria-label="${fmt(r.index)} of 100">` +
      `<div class="fill${wave ? " wave" : ""}" style="width:${Math.max(r.index, 0.5)}%"></div></div></td>` +
      `<td class="num">${m.clients_live + (opts.reach === "with_revolut" ? 1 : 0)}</td>` +
      `<td class="num">${m.burden}</td><td class="num hide-sm">${m.build_items}</td>`;
    const show = (x, y) => { tip.innerHTML = tipText(m); tip.hidden = false; place(x, y); };
    tr.addEventListener("mousemove", (e) => show(e.clientX, e.clientY));
    tr.addEventListener("mouseleave", () => { tip.hidden = true; });
    tr.addEventListener("focus", () => { const b = tr.getBoundingClientRect(); show(b.left + 20, b.bottom); });
    tr.addEventListener("blur", () => { tip.hidden = true; });
    return tr;
  }));
  const idx = (iso) => ranked.find((r) => r.iso === iso);
  const be = idx("BE");
  const at = idx("AT");
  robustEl.textContent = `With these settings Belgium is #${be.rank} with ${fmt(be.index)} of 100 and Austria #${at.rank} with ${fmt(at.index)}. ` +
    `Across all 36 scenarios Belgium is in the top four in ${share(robustness(markets, 4).BE)}, ` +
    `and first among the markets outside the wave in ${fmt(robustness(markets.filter((x) => x.wave === "candidate"), 1).BE * 100)}%.`;
}

const share = (s) => (s === 1 ? "all of them" : `${fmt(s * 100)}% of them`);

function place(x, y) {
  const w = tip.offsetWidth;
  const h = tip.offsetHeight;
  tip.style.left = `${Math.min(x + 14, window.innerWidth - w - 8)}px`;
  tip.style.top = `${y + h + 20 > window.innerHeight ? y - h - 12 : y + 14}px`;
}

buildControls();
fetch("markets.json")
  .then((r) => { if (!r.ok) throw new Error(`markets.json: HTTP ${r.status}`); return r.json(); })
  .then((d) => { markets = d.markets; render(); })
  .catch((e) => { robustEl.textContent = `The data did not load (${e.message}). Reload the page; the numbers are also in the Excel model.`; });
