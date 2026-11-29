# Upvest client presence by country (as of 28 Nov 2026)

Research date 28 Nov 2026. Sources are Upvest's own blog and success stories plus the clients' own help, legal and product pages. Where a client page did not name Upvest or did not list countries, the row is marked likely or not verified. Machine-readable version in `data/client_presence.csv`.

How to read `upvest_confirmed` in the CSV

- yes: a primary source ties Upvest to that product, and the client's own page lists the country (or the Upvest release names the country and the product is live).
- likely: Upvest powers the product somewhere, but for this country either the client page does not name Upvest, the client uses several custodians, or the country list comes only from the client's general availability page.
- no: not a live Upvest-powered retail offer today (another provider, or announced but not launched).

## 1. Client list (Upvest blog and success stories, 2022 to Nov 2026)

Operating model is only given where the source states it. TOL = take our licence (Upvest provides the securities licences). BYOL = bring your own licence.

| Client | What Upvest powers | Model stated | Upvest source and date |
|---|---|---|---|
| Ginmon | ETF trend portfolios; later broker in the bunq setup | not stated | upvest.co/blog/ginmon-trend-investments, 19 Sep 2022 |
| Vivid | EU ETFs and stocks, fractions (Invest 2.0) | Vivid has its own AFM licence; release says "leveraging both licence sets" | upvest.co/blog/vivid, 28 Feb 2023 |
| Revolut (EEA) | ETFs, EU stocks, fractions, later Robo-Advisor | BYOL Omnibus ("Revolut will operate in Upvest's Bring-Your-Own-Licence (BYOL) Omnibus setup") | upvest.co/blog/enabling-revoluts-29-million-end-users-to-trade-etfs-and-european-stocks, 10 May 2023; success story |
| Revolut (UK) | live "earlier in 2025", product not described | not stated | upvest.co/blog/webull-uk-partners-with-upvest, 11 Jun 2025 |
| Shares | EU stocks and ETFs, fractions | release says Upvest holds "all BaFin licences for securities brokerage and custody"; Shares now has its own ACPR licence for order transmission | upvest.co/blog/upvest-shares-partnership, 6 Jun 2023 |
| Plum (EU) | EUR ETFs and stocks, fractions, in its EU markets | not stated | upvest.co/blog/upvest-to-support-plums-investment-product-expansion-across-europe, 6 Sep 2023 |
| Plum (UK) | funds, then stocks and ETFs; migration of UK funds business | not stated | upvest.co/blog/plum-selects-upvest-as-its-investment-infrastructure-provider, 26 Aug 2026 |
| Raisin Bank | brokerage, settlement, custody for Raisin ETF Robo / digital wealth management; AVD from 2027 | Raisin Bank uses its own bank licence ("different licence and functional models") | upvest.co/blog/the-perfect-match-raisin-bank-..., 6 Oct 2023; raisin-launches-altersvorsorgedepot-with-upvest, 24 Nov 2026 |
| N26 | stocks and ETFs, fractions, savings plans, PEA in France | TOL ("Upvest will provide licences for securities, brokerage, and custody") | upvest.co/blog/n26-to-offer-stocks-and-etfs-investments-via-upvests-investment-api, 29 Nov 2023; success story |
| bunq (with Ginmon) | fractional stocks and ETFs; Upvest is "principal broker and custodian" | Ginmon provides the licences as broker; Upvest custodian | upvest.co/blog/bunq-ginmon-and-upvest-join-forces..., 24 Sep 2024 |
| Mintos | ETF portfolios migrated to Upvest | not stated (Mintos is a MiFID firm) | upvest.co/blog/mintos-partners-with-upvest, 24 Oct 2024 |
| Webull UK | UK stocks and ETFs, fractions | not stated | upvest.co/blog/webull-uk-partners-with-upvest, 11 Jun 2025 |
| Xaver | custody and brokerage behind Xaver's pension and investment platform (B2B2C) | not stated | upvest.co/blog/xaver-upvest-partnership, 2 Jul 2025 |
| Openbank (Santander) | fractional stocks and ETFs for German users, migration completed | not stated | upvest.co/blog/openbank-partners-with-upvest, 20 Aug 2025 |
| DKB | new securities platform; new accounts on Upvest "from the end of 2026", existing accounts in 2027 | not stated | upvest.co/blog/dkb-partners-with-upvest..., 9 Sep 2025; enabling-dkb-2030, 2 Mar 2026 |
| Webull EU | EU stocks and ETFs, fractions, starting in NL | not stated (Webull EU has AFM licence) | upvest.co/blog/webull-eu-partners-with-upvest, 22 Sep 2025 |
| VisualVest (Union Investment) | SelectETF self-directed ETF trading | Upvest is the contracting custodian (Upvest Kundenvereinbarung, VisualVest as Anlagevermittler) | upvest.co/blog/visualvest-enters-direct-etf-trading..., 1 Oct 2025 |
| Salt Bank | securities trading (stocks, ETFs) | Salt is the bank; Upvest is "Brokerul Executant" and custodian for foreign markets | upvest.co/blog/salt-bank-launches-investment-offering-with-upvest, 14 Oct 2025 |
| IG Europe | stock and ETF compte-titres in France | not stated | upvest.co/blog/ig-partners-with-upvest, 18 Nov 2025 |
| Zopa | investments in GIA and ISA (Invesco funds first) | not stated | upvest.co/blog/zopa-bank-partners-with-upvest, 20 Nov 2025 |
| LIQID | ELTIF (NXT) from Dec 2025; wealth management portfolios (over EUR 3bn) migrated | not stated | upvest.co/blog/liqid-enters-partnership..., 1 Dec 2025; liqid-migrates-wealth-management-to-upvest, 10 Nov 2026 |
| SumUp | money market funds for merchants, Germany first | not stated | upvest.co/blog/sumup-partners-with-upvest, 24 Mar 2026 |
| CMC Markets | stocks, ETFs, funds in GBP/EUR/USD, Germany first | not stated | upvest.co/blog/cmc-markets-partners-with-upvest, 14 Apr 2026 |
| growney | full infrastructure; new users "soon", migration in coming months | not stated | upvest.co/blog/upvest-powers-growneys-next-gen-investing-platform, 29 Apr 2026 |
| Qonto | money market fund for German GmbH/UG | Concedus is the licensed investment firm, Upvest custodian | upvest.co/blog/qonto-partners-with-upvest, 8 Jun 2026 |
| Satispay | fractional stocks and ETFs in Italy and Luxembourg | not stated | upvest.co/blog/satispay-partners-with-upvest, 7 Jul 2026 |
| Flinket | unit-linked ETF insurance (myETF with MGC Mutua), Spain | not stated | upvest.co/blog/flinket-partners-with-upvest, 13 Aug 2026 |
| Quirin Privatbank / quirion | AVD from early 2027, then migration of investment business | not stated | upvest.co/blog/quirin-privatbank-and-quirion-migrate-to-upvest, 15 Oct 2026 |
| Finanzguru | AVD from 1 Jan 2027 | not stated | upvest.co/blog/upvest-and-franklin-templeton-power-finanzgurus-new-altersvorsorgedepot, 29 Oct 2026 |
| Finary | upcoming stock and ETF offer, France | not stated | upvest.co/blog/finary-partners-with-upvest, 12 Nov 2026 |
| Deutsche Asset Management with investify TECH | AVD solutions from early 2027 | not stated | upvest.co/blog/deutsche-asset-management-and-upvest-partner, 19 Nov 2026 |

Not an Upvest client: Smartbroker+. Its 2026 customer documents say it works "ausschließlich" with Baader Bank as custodian (content-hub.smartbrokerplus.de, Kundendokumente 2026_07).

Upvest's licence model page (upvest.co/blog/upvests-operating-models-an-easy-solution-for-every-case, 17 Aug 2023) names three models: Take our licence Single Accounts, Bring your own licence Single Accounts, and Bring your own licence Omnibus.

## 2. Per-client country lists (live retail offers)

### N26
Source: support.n26.com/en-eu/app-and-features/savings-and-invest/how-stocks-and-etfs-work-at-n26 (accessed 28 Nov 2026, page undated).
- Upvest: "Where available, Stocks and ETFs is powered by Upvest Securities GmbH".
- Countries: "Stocks, ETFs and ETCs are currently available* for eligible customers in Germany, Austria, France, Spain, Belgium, Denmark, Estonia, Finland, Greece, Ireland, Latvia, Lithuania, Norway, Poland, Portugal, Slovakia, Slovenia and the Netherlands." The asterisk says not all services may be available in every country. Italy is a support region but is not on the list.
- PEA in France: Upvest success story "How N26 launched stocks and ETFs with Upvest in record time".
- Tax: Germany "we'll automatically withhold and transfer this tax percentage to the authorities". Austria "there's no withholding or deduction of tax at the source from N26 or Upvest", and "tax certificates are currently not issued for Stocks and ETFs under Austrian Terms & Conditions". France: customer must file and report the Upvest account abroad. Other markets: "we don't withhold or deduct taxes for customers in these countries".

### Revolut (EEA, Revolut Securities Europe UAB)
Sources: Revolut Order Handling and Best Execution Policy, revolut.com/en-FI/legal/RSEUAB-order-handling-and-best-execution-policy (accessed via cache 12 Nov 2026); RSE UAB T&Cs for EE (from 19 Oct 2026), DE (from 10 Nov 2026), ES (from 10 Nov 2026).
- Upvest: "In respect of shares listed in the European Economic Area, ETFs, including ETFs executed as part of Robo-Advisor services, ETNs and ETCs we utilise the broker Upvest Securities GmbH". US stocks are not routed to Upvest per this policy.
- Countries: Revolut says services are offered "across the EEA" (Revolut news, 23 Oct 2023). I did not find a Revolut page that lists the countries. Marked yes for AT, BE, DE, EE, ES, FI, LT, where I saw a Revolut RSE UAB trading page for that country. All other EEA states are likely.
- Tax: RSE UAB T&Cs: "You are solely responsible for payment of all taxes due". FTT is withheld. Revolut help (AT, EE, FI) says it is the customer's responsibility to declare and pay. Germany: no KESt withheld (third-party guide germantaxtracker.de, 29 Apr 2026, consistent with the T&Cs).
- Revolut UK: Upvest says it went live with Revolut (UK) earlier in 2025. Not checked on a Revolut page, so likely.

### bunq
Sources: help.bunq.com/articles/who-can-use-bunq-stocks (published 23 Nov 2026); bunq.com/personal/features/stocks (21 Nov 2026).
- Upvest: "Investment services are provided through Ginmon. Securities are held in a separate securities account managed by Upvest Securities".
- Countries: "You live in Austria, Belgium, France, Germany, Ireland, Italy, Luxembourg, the Netherlands, Portugal, Slovakia, or Spain" (11 countries). Ginmon also restricts nationalities.
- Tax: "bunq doesn't automatically declare or file your taxes". A tax statement is provided (NL portfolio value doc, DE detailed tax report, others transaction history). FTT on French, Italian and Spanish stocks is deducted.

### Plum (EU, Plum Money CY Ltd)
Sources: help.withplum.com/en/articles/9324553-etfs-availability (20 Nov 2025); help.withplum.com "What are the ETFs?" (20 Nov 2025); EU 2026 Costs and Charges PDF.
- Upvest: "Our ETF services are provided through Upvest"; costs PDF: "We execute your orders via our execution venue, Upvest Securities GmbH".
- Countries (ETFs): Ireland, France, Spain, Portugal, Italy, Netherlands, Greece, Cyprus. "The ETFs are not available in Belgium."
- Not Upvest: US stocks are with Alpaca Securities LLC (Plum EU terms).
- Tax: "Plum does not handle tax reporting or payments on your behalf" (stocks tax page, 30 Oct 2025; the ETF tax page was not checked).

### Shares
Sources: support.shares.io/en/articles/583-account-type-provided-by-shares (9 Sep 2026); .../564-countries-currently-supported (7 Aug 2026).
- Upvest: "Upvest Securities GmbH (for trading EU stocks, ETFs and cryptocurrencies)". US stocks via Alpaca.
- Countries with EU and US stocks and ETFs: France, Poland, Belgium, Portugal, Germany, Italy, Luxembourg, Netherlands. Crypto-only countries (LT, IE, DK, LV, SE, SI) are not counted.
- Tax: T&Cs say the client is "solely responsible for determining the tax impact"; French FTT deducted. A PEA (ETFs only) exists in France since Dec 2024; whether it runs on Upvest is not verified.

### Vivid (Vivid Money B.V.)
Sources: support.vivid.money article "How are my investments ... protected" (24 Aug 2026); "Where is Vivid available?" (28 Nov 2025); "Do I need to pay taxes for my Invest Pocket?" (18 Jun 2025).
- Upvest: holdings are "held in the name of Vivid Money B.V. for you at Interactive Brokers (Ireland) Limited, Upvest Securities GmbH and/or Lemon Markets GmbH". So Upvest is one of three custodians, hence likely.
- Countries (account opening): Austria, Cyprus, France, Germany, Italy, Luxembourg, the Netherlands, Portugal, Spain or Switzerland. Invest Pocket country list not found.
- Tax: "Currently, Vivid Money B.V. doesn't withhold taxes on your earnings from trading via the Invest Pocket."

### Raisin
Sources: raisin.com/de-de/steuern (updated 6 Mar 2026); Raisin AGB March 2026 and Version 20 (Oct 2026); Raisin Bank press release 6 Oct 2023.
- Upvest: Raisin Bank works with Upvest as infrastructure provider for Raisin Invest / digital wealth management.
- Countries: AGB March 2026: the ETF Robo, Private Equity, ETF Rürup and Digitale Vermögensverwaltung products are "aktuell nur auf der Internetplattform raisin.com/de-de" available. So Germany only. Austria is no.
- Tax: above the Freistellungsauftrag "erfolgt ein Steuerabzug direkt über die Raisin Bank".
- AVD on Upvest from 1 Jan 2027 (not live yet).

### Openbank
Sources: upvest.co/blog/openbank-partners-with-upvest (20 Aug 2025); openbank.de Wertpapierdepot page.
- Countries: Germany ("fractional stocks and ETFs for German end users", migration "successfully completed"). Openbank's German depot page does not name Upvest. Spain, NL and PT are not stated as Upvest-powered.
- Tax: n-tv broker guide (25 Jun 2025) says Openbank withholds automatically for German clients. Not verified on an Openbank page.

### Satispay
Sources: satispay.com/en-it/privati/investimenti/stocks-etfs; Satispay newsroom 7 Jul 2026 and 12 Nov 2026; Satispay Investment T&Cs v2.1 (9 Nov 2026, IT and LU versions).
- Upvest: assets sit in an account "opened through the Satispay app (via our partner Upvest)"; fractions can be sold "only to our partner Upvest".
- Countries: Italy live since 7 Jul 2026. Luxembourg named in the Upvest release and there is a LU version of the T&Cs, but I did not see a LU product page, so likely.
- Tax (Italy): "you are responsible for declaring your income and paying taxes ... Only the Financial Transaction Tax (FTT) is applied at source" (regime dichiarativo). T&Cs add that Upvest as German firm collects German tax only where German law requires it.

### Salt Bank (Romania)
Sources: Salt Bank MiFID II information document (applies from 4 Sep 2026); salt.bank/investitii.
- Upvest: for foreign markets, instruments are held in custody by "Brokerul Executant Upvest Securities GmbH".
- Country: Romania.
- Tax: for resident individuals "impozitul datorat se retine la sursa de catre Intermediar" (withheld at source). Press (Oct 2025) says the same.

### IG Europe (France)
Source: ig.com/fr/investir (accessed 28 Nov 2026).
- Upvest: "Les produits comptes-titres sont proposés en coopération avec Upvest GmbH."
- Country: France. Upvest release says France is "the first step in a broader European rollout". No other country verified. The page excludes residents of the US and Belgium.
- Tax: IG's comparison table ticks "IFU fourni"; the ETF page says gains fall under the flat tax. Withholding at source not stated. A third-party guide (rotek.fr, Apr 2026) says the opposite on IFU, so treat as not fully verified.

### Webull EU and Webull UK
Sources: webull.eu/help/faq/1087 (accessed 28 Nov 2026); Upvest releases 22 Sep 2025 and 11 Jun 2025.
- Countries (Webull EU): "Webull is currently available in the Netherlands, Germany, Spain and Italy." Portugal "will follow soon". Upvest says EU stocks and ETFs started in NL and roll out to more markets. NL yes; DE, ES, IT likely. Webull's own pages do not name Upvest.
- Webull UK: GB likely (Upvest release only).
- Tax: not verified.

### Mintos
Sources: Upvest release 24 Oct 2024; help.mintos.com tax guides (25 Jun 2025, 3 Feb 2026); "Who can register and invest?".
- Upvest migrated Mintos's ETF offer. Mintos public ETF pages do not name the custodian (also noted by euinvestinghub.com, Nov 2026). Likely.
- Countries: EU/EEA and Swiss residents; no separate ETF country list. Recorded as one row "EEA" and not counted in the pivot.
- Tax: withholding "Not applied to ... ETFs"; investors declare gross income.

### German-only offers
- VisualVest SelectETF (DE): Upvest is the custodian in the Upvest Kundenvereinbarung (Dec 2025) with VisualVest as Anlagevermittler. Live for new and existing users since 1 Oct 2025. Tax likely withheld (Upvest Germany page lists "Automated calculation and withholding of German capital gains tax"), not stated on the SelectETF page.
- LIQID (DE): ELTIF NXT since Dec 2025, wealth management portfolios migrated (Upvest, 10 Nov 2026). Tax not verified.
- Qonto (DE, business only): "Upvest: Provides technology and custody services"; GmbH and UG registered in Germany only (Qonto help, 30 Oct 2026). Upvest issues the Steuerbescheinigung.
- SumUp (DE, merchants): live in Germany since March 2026 per Upvest release; Upvest handles "tax processing". Not checked on a SumUp page.
- DKB (DE): likely. Upvest and DKB say new accounts run on Upvest from end of 2026. One third-party source (depotkonto.de, 9 Nov 2026) says new customers already use the new platform.
- growney (DE): likely, migration announced Apr 2026.
- Ginmon direct customers (DE): likely. Upvest powered Ginmon trend portfolios from 2022 and the founder said in Jan 2026 the securities setup was rebuilt "zusammen mit der lizenzierten Depotstelle Upvest". Older third-party pages still cite DAB as Depotbank.

### UK
- Zopa (GB): yes. Zopa's own blog names Upvest. Invesco funds in GIA and ISA; public launch planned early 2026. ISA is tax-free by law; GIA handling not verified.
- Webull UK, Revolut UK, Plum UK: likely (Upvest sources only; Plum UK launch status not verified).

### Announced but not live as of 28 Nov 2026 (upvest_confirmed = no)
CMC Markets DE (Börsen-Zeitung, 24 Sep 2026: app launch in January), Finary FR (offer "upcoming"), Raisin AVD, Finanzguru AVD, Quirin/quirion AVD, Deutsche AM AVD (all from Jan 2027), Flinket ES (launch status not verified).

## 3. Pivot: country to number of Upvest-powered client offers

Counts distinct clients. Confirmed = yes. Likely = extra clients marked likely only. DE confirmed includes two business-only offers (Qonto, SumUp); retail-only DE confirmed is 8.

| Country | Confirmed | Likely (extra) | Confirmed clients | Likely clients |
|---|---|---|---|---|
| DE | 10 | 5 | LIQID, N26, Openbank, Qonto*, Raisin, Revolut, Shares, SumUp*, VisualVest, bunq | DKB, Ginmon, Vivid, Webull EU, growney |
| FR | 5 | 2 | IG Europe, N26, Plum, Shares, bunq | Revolut, Vivid |
| NL | 5 | 2 | N26, Plum, Shares, Webull EU, bunq | Revolut, Vivid |
| IT | 4 | 3 | Plum, Satispay, Shares, bunq | Revolut, Vivid, Webull EU |
| ES | 4 | 2 | N26, Plum, Revolut, bunq | Vivid, Webull EU |
| PT | 4 | 2 | N26, Plum, Shares, bunq | Revolut, Vivid |
| BE | 4 | 0 | N26, Revolut, Shares, bunq | |
| AT | 3 | 1 | N26, Revolut, bunq | Vivid |
| IE | 3 | 1 | N26, Plum, bunq | Revolut |
| LU | 2 | 3 | Shares, bunq | Revolut, Satispay, Vivid |
| GR | 2 | 1 | N26, Plum | Revolut |
| PL | 2 | 1 | N26, Shares | Revolut |
| SK | 2 | 1 | N26, bunq | Revolut |
| EE | 2 | 0 | N26, Revolut | |
| FI | 2 | 0 | N26, Revolut | |
| LT | 2 | 0 | N26, Revolut | |
| GB | 1 | 3 | Zopa | Plum, Revolut, Webull UK |
| CY | 1 | 2 | Plum | Revolut, Vivid |
| DK | 1 | 1 | N26 | Revolut |
| LV | 1 | 1 | N26 | Revolut |
| NO | 1 | 1 | N26 | Revolut |
| RO | 1 | 1 | Salt Bank | Revolut |
| SI | 1 | 1 | N26 | Revolut |
| BG, CZ, HR, HU, IS, LI, MT, SE | 0 | 1 | | Revolut |
| CH | 0 | 1 | | Vivid |

\* business accounts only.

## 4. Caveats

1. Revolut is the biggest gap. Its own execution policy names Upvest for EEA-listed shares and ETFs for all RSE UAB clients, but Revolut's help centre blocked automated access, so I could not quote a country list. Seven countries are yes, the other 23 EEA states are likely.
2. Upvest is not the only rail for several clients. Vivid uses IBKR, Upvest and Lemon Markets. Plum and Shares use Alpaca for US stocks. Revolut routes US stocks elsewhere. The count is "an Upvest-powered offer exists", not "all of the client's investing runs on Upvest".
3. Tax handling outside Germany is mostly self-declared. Withholding confirmed: N26 DE, Raisin DE, Salt RO. Explicitly not withheld: N26 AT and others, Revolut, bunq, Vivid, Plum, Satispay IT, Shares, Mintos. Openbank DE withholding rests on a third-party source.
4. Several pages are undated (N26, IG FR, Webull FAQ). For those, as_of is the access date.
5. Germany's count will jump in Jan 2027 with 20+ AVD go-lives (Upvest, 24 Nov 2026) and CMC, DKB migration and quirion. France gains Finary later.
