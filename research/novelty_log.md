# Novelty log: localisation ladder for a pan-European investment custodian
As of 28 Nov 2026

## The idea in one sentence
A transparent market model for Upvest's Strategy team that scores European markets on the money waiting to be invested, how many Upvest clients already serve residents there, how much it hurts those residents that Upvest treats them as "tax aliens", how far competitors are already tax-simple, and what Upvest would have to build locally; it is checked against the wave Upvest has already chosen (Spain, Austria, Italy, Switzerland) and then says which markets should come next and how to track them in the OKRs.

## Framings used
1. User pain: "foreign broker self-declare tax", "N26 Aktien KESt nicht abgeführt"
2. Builder: "broker tax localisation", "local tax reporting per country"
3. Company term: "local functionality", "tax-aliens", "localised investment products"
4. Category: "market entry scorecard", "market prioritisation fintech"
5. Implementation: "withholding agent", "tax representative", "regime amministrato"
6. Adjacent discipline: tax consultancies' withholding tax studies, data vendors (SIX tax data)
7. German: "Markteintritt Europa Neobroker Priorisierung", "steuereinfach"
8. Competitors: Alpaca Europe, lemon.markets, DriveWealth, Bitpanda Technology Solutions

## Queries (track, query, date 28 Nov 2026)
| # | Track | Query | Result |
|---|---|---|---|
| 1 | Company | upvest.co/europe, docs.upvest.co tax guides, release notes | Upvest lists ES, AT, IT, CH as next; tax automatic only for DE; FR (PEA, IFU) and UK done |
| 2 | Company | Upvest Spain Austria Italy Switzerland local tax functionality 2026 | Only the Upvest page; no dates or detail |
| 3 | Company | Martin Kassing interview 2026 next markets localisation | Podcasts, no market list |
| 4 | Company | Upvest blog (Finary 12 Nov, Deutsche AM 18 Nov 2026) | France "key market"; pensions in other markets later |
| 5 | Competitors | investment API Europe competitors lemon.markets Alpaca Bitpanda tax | Alpaca passported to 29 EEA countries; no market localisation analysis |
| 6 | Products | European neobroker market expansion prioritisation scorecard tax localisation | News on TR, Scalable, XTB, Webull rollouts; no scorecard |
| 7 | Products | Markteintritt Europa Neobroker Länder Priorisierung steuerliche Lokalisierung | News only; one note that tax stays a hurdle outside DE and AT |
| 8 | Writing | comparison by country broker withholds capital gains tax foreign broker self declaration | Consumer guides; KPMG and Deloitte country notes; Belgium 10% CGT withheld by Belgian intermediaries from June 2026 |
| 9 | Writing | tax-simple broker countries Trade Republic Scalable Italy Spain Austria Belgium | Scalable tax report NL, AT, ES, IT, FR; Scalable KESt AT from Oct 2026; TR AT since Apr 2025; TR Belgium offer Sept 2026 |
| 10 | Writing | Belgium 10% capital gains tax 2026 withheld by intermediary foreign broker | Withholding by Belgian intermediaries since 1 Jun 2026, opt-out possible; circular 2026/C/94 |
| 11 | Writing | embedded investing infrastructure Europe which markets next localisation report 2026 | Generic infrastructure reports, a paid embedded-finance report (2025) |
| 12 | Products | site:producthunt.com / news.ycombinator.com broker tax reporting europe | Single-country tax filing tools for investors (PIT Inwestora, PrompTax, Bulgarian tool) |
| 13 | Communities | reddit N26 bunq Revolut stocks no tax report self declare | Help pages and forum posts: users must self-declare; complaints about Revolut tax reports |
| 14 | Code | GitHub: "broker tax localisation europe" | 0 repos |
| 15 | Code | GitHub: "market prioritization fintech europe" | 0 repos |
| 16 | Code | GitHub: "withholding tax by country europe broker" | 0 repos |
| 17 | Code | GitHub: "european market entry scoring model fintech" | 0 repos |
| 18 | Code | GitHub: "market entry scorecard" | 4 generic student scorecards (FMCG India, staffing) |
| 19 | Code | GitHub: "capital gains tax europe countries", "kest austria broker", "steuereinfach broker", "neobroker europe" | 0, 0, 0, 1 (API profile of BUX) |
| 20 | Code / data | github european broker tax rules per country dataset | Financial Expert Class "EU ETF Taxes by Country 2026" CSV (CC BY 4.0, 14 countries, consumer view) |

## Close matches and class
| Match | What it is | Class |
|---|---|---|
| Upvest's own Europe page | States the next wave, no reasoning or scoring | Company context (the model tests it) |
| Financial Expert Class, EU ETF Taxes by Country 2026 | Consumer table of ETF tax rules per country | Component (can cross-check tax rules) |
| KPMG Withholding Tax Study, Tax Foundation CGT rates | Rates per country | Component |
| SIX Domestic Tax Data | Paid tax data feed for custodians | Enabler (what Upvest might buy), not an analysis |
| Generic market-entry scorecards on GitHub | Weighted scorecards for other industries | False friend |
| broker-test.at, Test Aankoop articles | Consumer news on which broker is tax-simple | Component (evidence for competitor pressure) |
| Neobroker expansion news (TR, Scalable, XTB, Webull) | Rollout announcements | Adjacent |

## Result
No identical product or direct predecessor found in 20 queries across the company, competitor, product, community, writing and code tracks as of 28 Nov 2026. Closest: consumer per-country tax tables such as Financial Expert Class (component, because they tell an investor what to file, not what a custodian must build or where it pays off). Differentiator: the unit of analysis is Upvest's own gap (the "tax-alien" status in its docs) across the markets where its clients are already live, the model is checked against the wave Upvest has already chosen, and the result is robust to the weights rather than resting on one weighting.
