# Research brief: Upvest, Strategy Intern (Berlin)
As of 28 Nov 2026. Sources with dates in `sources.md` (S-numbers).

## What decides this application
- **Form (Ashby, read via API):** name, email, CV (required); LinkedIn, phone, additional files, salary expectation (EUR yearly gross), earliest start date (all optional). No cover letter field, no link field, no questions. [S1]
- **Knock-outs from the posting:** 1 to 2 prior internships in dynamic environments (consulting, fintech, scale-up); based in Berlin; minimum 4 months. No grade filter, no language requirement stated (posting in English). [S2]
- **So the project reaches the reader through:** the CV project line (first project, with link), a one-page memo PDF in "Additional files", and the earliest start date field. The 1KOMMA5° reference (EN translation) also goes into Additional files.
- **What the role does:** works with the Head of Strategy (Tine von Villiez) and the CEO (Martin Kassing). Prepares all-hands, offsites, board meetings; supports market expansion and new products "from research and analysis to preparing recommendations"; helps run company OKRs linked to business KPIs; AI champion. [S2]
- **The 3 or 4 skills that matter:** business acumen (how a B2B infrastructure business makes money), breaking complex problems into measurable outcomes, clear materials for senior people, AI-native working. Evidence beats claims.

## What the company says it is optimising for (their words)
- "Building on Germany, the UK, and France, we are now extending local functionality to Spain, Austria, Italy, and Switzerland, with further markets to follow." Same sentence already on the page in July 2026 (Wayback). [S3, S4]
- Local functionality on that page means: local assets, FTT and stamp duty, international withholding tax, "local tax handling (including tax certificates and administration)", pensions and tax wrappers. [S3]
- The Strategy team posted an Expansion Lead (17 Nov 2026) and an Expansion Strategy Lead (26 Nov 2026), both to "evaluate and prioritise new markets ... grounded in market sizing, competitive dynamics and regulatory feasibility", and to own expansion KPIs/OKRs for the board. [S5]
- March 2026 round (USD 125M incl. debt, about €105M to €108M reported): money for the largest European markets, localised pension and tax-wrapper products (SIPP, Altersvorsorgedepot), AI-supported investment engines. 100M+ orders in 2025, 30+ institutions. [S6, S7]
- Finary press release (12 Nov 2026): France "a key market in our European expansion", framed as an "investing gap": high savings, little invested in listed shares. [S8]
- Deutsche Asset Management partnership (18 Nov 2026): Altersvorsorgedepot from early 2027, "retirement provision in other European markets" later. [S9]

## How the product works today in this area
- Tax: automatic withholding only for German tax residents. "Currently, users with non-German tax residence are considered tax-aliens by Upvest. No automatic tax deduction is supported for these users." [S10]
- France: PEA Classique and the yearly IFU tax statement (release 1.86.0). UK: ISA, SIPP, consolidated tax certificate. [S11, S12]
- Operating models: Take our licence (Upvest handles taxes, reporting, corporate actions) or Bring your own licence (client's licence; Upvest supplies functionality). [S13]
- Reach: N26 setup live in 18+ European markets; bunq stocks for its European users; Revolut EEA ETFs; Raisin; DKB; IG Europe. [S14]

## Where users struggle (evidence)
- N26 Austria: no KESt is withheld by N26 or Upvest; customers declare it themselves. [S15] (Austrian residents with a broker that does not withhold face self-declaration; detail in `tax_regimes.md`.)
- bunq stocks FAQ tells investors to meet their own country's filing deadlines and lists local transaction taxes. [S16]
- More per country in `tax_regimes.md` and `client_presence.md` (research in progress).

## What already exists
- Upvest itself has picked ES, AT, IT, CH as the next localisation wave. A project that answers "which market next" with those four would repeat a decision already made. The open question is the order inside that wave and what comes after it ("further markets to follow").
- Public material compares brokers for consumers per country (for example lists of tax-simple brokers in Austria). No public B2B view found yet that scores markets by what a pan-European custodian must build locally. See `novelty_log.md`.

## Concepts considered
| # | Concept | Pain with evidence | Relevance | Core skill of role | Real data | Doable | Fits Julius |
|---|---|---|---|---|---|---|---|
| 1 | Localisation ladder: score EEA markets on prize, reach through live clients, and what must be built locally (tax, reports, wrappers); test it against Upvest's own wave (ES, AT, IT, CH); recommend wave 2; expansion KPIs for the OKR process | strong (tax-alien status in docs, N26 AT) | direct (two expansion roles open now) | market prioritisation, board material, OKRs | Eurostat, tax laws, client help pages | yes | yes (strategy, 1KOMMA5° CEO Office, IS degree) |
| 2 | Tax-alien cost calculator for N26 Austria users | strong | already in Upvest's wave | product, not strategy | yes | yes | medium. Dropped: Upvest is already building Austria |
| 3 | EU Savings and Investment Account readiness tracker | medium | medium | policy | yes | yes | Dropped: too close to the Trade Republic project (wrapper-fit) |
| 4 | Bank pipeline map: banks per country without own investing offer | medium | high | sales strategy | weak (no clean data) | hard | medium |
| 5 | KPI tree for Upvest from public numbers | weak | medium | OKRs | thin | yes | Dropped: framework theatre |

Chosen: concept 1. Concept 4 survives as a possible extension.

## Public data available
- Eurostat nasa_10_f_bs (household financial balance sheets, 2025): deposits F2, listed shares F511, fund shares F52; demo_pjanbroad (population 2025). Saved in `data/eurostat_household_assets.csv`. [S17]
- Tax authority pages per country (in `tax_regimes.md`).
- Client help pages per country (in `client_presence.md`).

## Open questions I could not answer
- Upvest's internal end-user count per country, revenue per user, cost to build one tax localisation. The model uses labelled assumptions for these and lets the reader change them.
- How far the ES, AT, IT, CH localisation has progressed.
