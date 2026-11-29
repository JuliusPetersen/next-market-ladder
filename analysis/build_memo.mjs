// Builds docs/memo.html (one page, printed to PDF) from the same model and data as the page.
import fs from "node:fs";
import { rank, robustness } from "../public/model.js";
const { markets } = JSON.parse(fs.readFileSync(new URL("../public/markets.json", import.meta.url)));
const rows = rank(markets).slice(0, 8).map((r) => {
  const m = markets.find((x) => x.iso === r.iso);
  return `<tr${r.iso === "BE" ? ' class="hl"' : ""}><td>${r.rank}</td><td>${r.name}${r.wave === "wave1" ? " (in wave)" : ""}</td><td class="n">${Math.round(r.index)}</td><td class="n">${m.clients_live}</td><td class="n">${m.burden}</td><td class="n">${m.build_items}</td></tr>`;
}).join("");
const cand = markets.filter((m) => m.wave === "candidate");
const beFirst = Math.round(robustness(cand, 1).BE * 100);
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Next market ladder, memo</title>
<style>
@page { size: A4; margin: 15mm 16mm; }
body { font: 9.6pt/1.42 Helvetica, Arial, sans-serif; color: #15202e; font-variant-ligatures: none; }
h1 { font-size: 15pt; margin: 0 0 6px; } h2 { font-size: 10.5pt; margin: 11px 0 3px; }
p, li { margin: 0 0 5px; } ul { margin: 0; padding-left: 14px; }
.meta { color: #4a5563; font-size: 8.6pt; margin-bottom: 8px; }
table { border-collapse: collapse; width: 100%; font-size: 8.8pt; margin: 4px 0; }
td, th { border-bottom: 1px solid #dde1e4; padding: 2px 5px; text-align: left; } th { color: #4a5563; font-weight: normal; }
.n { text-align: right; } tr.hl td { background: #fff4c7; }
.foot { color: #4a5563; font-size: 8pt; margin-top: 8px; }
</style></head><body>
<div class="meta">Independent memo by Julius Petersen (MSc, Nova SBE) for the Strategy Intern application, 28 Nov 2026. Public sources only, not affiliated with Upvest, not tax advice. Interactive version and Excel model: next-market-ladder.bot-pulse.workers.dev</div>
<h1>Belgium should join the current localisation wave</h1>
<p>Upvest withholds tax automatically only for German residents and treats everyone else as a tax alien. Its Europe page names Spain, Austria, Italy and Switzerland as the next markets for local functionality. I asked which market is missing from that wave or should follow it.</p>
<h2>Answer</h2>
<p>Belgium. Upvest powers three offers there on its own rails (N26, bunq, Shares), and Revolut uses Upvest under its own licence. None withholds Belgian tax on dividends or gains. Since 1 June 2026 intermediaries established in Belgium withhold the new 10% capital gains tax, and since 15 September 2026 Trade Republic handles the Belgian investment taxes through a Belgian branch. After Belgium I would do Portugal, then Poland once PLN is supported.</p>
<h2>Model</h2>
<p>Value of localising = household deposits (Eurostat 2025) × Upvest-powered offers live (client help pages) × tax-alien pain (1 to 3, from the tax rules). My first version, a weighted score, failed a back-test by ranking Spain seventh. The rebuilt model has no weights to fit and on the default setting puts Italy, Spain and Austria, Upvest's EU wave, in the top four; Austria drops out when the pool is counted in residents. A check against one known choice, not proof. Belgium is in the top four in all 36 scenarios I tested (other savings pools, Revolut counted, other pain scales, rivals counted), ahead of Austria in all of them and first outside the wave in ${beFirst}%.</p>
<table><thead><tr><th>#</th><th>Market</th><th class="n">Value, top = 100</th><th class="n">Offers live*</th><th class="n">Pain</th><th class="n">Build items</th></tr></thead><tbody>${rows}</tbody></table>
<p style="font-size:8.2pt;color:#4a5563">*Confirmed offers on Upvest's own rails. Revolut, live in most of these markets, uses Upvest under its own licence and is a scenario. Build effort sits next to the value, not inside it, because Upvest picked markets with some of the hardest local rules.</p>
<h2>What Belgium needs</h2>
<ul>
<li>Step one, no branch: the stock exchange tax per trade (0.12%, 0.35% or 1.32%) through a Belgian liable representative, as DEGIRO does, plus a yearly Belgian tax statement.</li>
<li>Step two, Belgian establishment: 10% capital gains withholding with opt-out per account and the BELCOTAX 281.08 report, 30% withholding on dividends and interest, Reynders tax. Either Upvest's own establishment or, for bring-your-own-licence clients, the client's Belgian branch as withholding agent, with Upvest calculating.</li>
</ul>
<h2>How to track it</h2>
<ul>
<li>Share of funded accounts in markets with local tax handling; tax-alien accounts in Belgium, Austria, Italy and Spain; clients live with local tax per market; days from a tax change to Upvest support (Belgium: since 1 June 2026).</li>
</ul>
<h2>Limits</h2>
<p>Offers live counts clients, not users; Upvest's funded accounts per country would replace it. Pain is my judgement. Austria is the smallest of the wave on value but has three tax-simple rivals already. Switzerland and Upvest's bank pipeline are outside what public data shows. Not yet checked with Upvest, its clients or a Belgian tax adviser.</p>
<div class="foot">Sources: upvest.co/europe and Wayback copy 10 Jul 2026; docs.upvest.co user tax onboarding; N26, bunq, Plum, Shares help pages; Eurostat nasa_10_f_bs; Deloitte on circular 2026/C/94; Test Aankoop on Trade Republic Belgium; full list and code: github.com/JuliusPetersen/next-market-ladder</div>
</body></html>`;
fs.writeFileSync(new URL("../docs/memo.html", import.meta.url), html);
console.log("wrote docs/memo.html");
