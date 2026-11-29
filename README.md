# Next market ladder

Which European market should a pan-European investment custodian give local tax handling next, after the wave it has already announced?

Live page: https://next-market-ladder.bot-pulse.workers.dev (interactive ladder, one-page memo, Excel model)

## The question

Upvest withholds tax automatically only for German residents. Its docs call everyone else a tax alien. Its Europe page says local functionality is now being extended to Spain, Austria, Italy and Switzerland, "with further markets to follow". I wanted to know which market should come next and why, using only public data.

## Answer

Belgium. Upvest powers three offers there on its own rails (N26, bunq, Shares), and Revolut uses Upvest under its own licence. None withholds Belgian tax on dividends or gains. Since 1 June 2026 intermediaries established in Belgium withhold the new 10% capital gains tax, and since 15 September 2026 Trade Republic handles the Belgian investment taxes through a Belgian branch. After Belgium: Portugal, then Poland once PLN is supported. The Netherlands is large but needs little tax build.

## The model

Value of localising a market = savings pool × Upvest-powered offers live × tax-alien pain.

- Savings pool: household deposits from Eurostat's financial balance sheets (`nasa_10_f_bs`, 2025).
- Offers live: confirmed Upvest-powered investing offers for residents, from the help pages and press releases of the clients on Upvest's public client list.
- Tax-alien pain, 1 to 3: how much more a resident must file at a broker that does nothing locally than at a local one. My judgement from the tax rules in `research/tax_regimes.md`.

It is a product on purpose. A market with no offers live or no pain gets nothing from localisation, however large it is.

### How the idea changed

My first version was a weighted score of six factors that subtracted build effort. With equal weights it ranked Spain seventh and Poland third, so it did not reproduce the choice Upvest had already made. Upvest picked markets with some of the hardest local rules, likely because that is where clients can't compete without localisation. So build effort now sits next to the value as a cost, not inside it. The new model has no weights to fit and on the default setting puts Italy, Spain and Austria in the top four. Austria drops out in the 12 scenarios that count the pool in residents. That is a check against one known choice, not proof.

### Robustness

36 scenarios: three savings pools (deposits, deposits plus listed shares and funds, residents aged 15+), two client counts (with and without Revolut), three ways to turn pain into a number, rivals counted or not. Belgium is in the top four in all 36, ahead of Austria in all 36, and first among the markets outside the wave in 78%.

## What is not validated yet

- Offers live counts clients, not users. Upvest's own funded accounts per country would replace it, and the order could change.
- Pain scores are my reading of the tax rules. Several tax facts come from adviser notes or consumer sites and are marked as secondary in the research notes.
- I have not checked any of this with Upvest, its clients or a Belgian tax adviser.
- Upvest's wave likely also follows its bank and broker pipeline, which public data cannot show.
- Switzerland is outside what public data shows: no live offer found and private gains are tax-free.

## What exists already

Upvest's page names the wave without reasoning. Consumer sites compare tax rules per country, and data vendors sell tax feeds to custodians. In 20 searches across Upvest's docs, competitors, product sites, communities and GitHub I found no analysis that scores markets by what a custodian must build locally where its clients are already live. See `research/novelty_log.md`.

## Files

- `public/` the page (`index.html`, `app.js`), the model (`model.js`), the data (`markets.json`) and the Excel model with live formulas
- `docs/` the one-page memo (HTML and PDF)
- `research/` brief, sources, tax rules per market, client presence per market, novelty log
- `data/` Eurostat extract, client presence table, tax judgement per market
- `analysis/` scripts that build the data, workbook and memo and check the workbook against the JS model
- `test/` model tests, including checks that the page's claims match the data

## Run it

```bash
python3 analysis/build_data.py                 # rebuild public/markets.json
node analysis/run_model.mjs                    # ranking and robustness in the terminal
npm test                                       # model and page-claim tests
python analysis/build_workbook.py              # needs openpyxl
python analysis/check_workbook.py              # recalculates all 36 scenarios in the workbook and compares with JS (needs formulas)
node analysis/build_memo.mjs                   # rebuild docs/memo.html
python3 -m http.server 8829 --directory public # view the page
```

## Author

Julius Petersen, MSc student at Nova SBE, Lisbon. Independent work for an application to Upvest's Strategy Intern role. Not affiliated with or endorsed by Upvest or any company named. Not tax advice. Built with Claude Code. Corrections are welcome on [LinkedIn](https://www.linkedin.com/in/julius-petersen-is).
