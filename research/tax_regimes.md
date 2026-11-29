# Tax regimes for retail securities accounts, by market (as of 28 Nov 2026)

Scope: ordinary taxable securities account of a resident individual (no pension wrapper), listed shares and ETFs. Question behind it: what must a pan-European broker like Upvest build per country to be tax-simple, and how painful is it for a resident to hold the account at a foreign EU broker that does nothing locally.

How to read this file
- Every point has a source and the date of that source (page date, "last reviewed" date, or the date I accessed it, 28 Nov 2026, when the page shows none).
- Source type is marked. [official] = tax authority, government or law. [broker] = broker's own page or press release. [secondary] = adviser (PwC, KPMG, Deloitte), bank or consumer site. [forum/blog] = weak, used only as a lead.
- "Not verified" means I did not find a source in this session. Background knowledge that I could not confirm is labelled so and never used as fact.
- Several official sites blocked automated fetching (fin.belgium.be served a CAPTCHA; Trade Republic support pages redirect; Trade Republic press release PDFs had no extractable text). Where that happened I used the search-engine excerpt of the official page and say so.

---

## Austria

1. Capital gains. Taxed at the special rate of 27.5% on gains from shares and securitised derivatives. A domestic custodian or paying agent withholds KESt and remits it; the withholding settles the tax, so the investor does not put the income in the return (Endbesteuerung). Mandatory for domestic custodians. Source [official]: BMF, Besteuerung inländischer sowie im Inland bezogener Kapitalerträge, last updated 1 Jan 2026, https://www.bmf.gv.at/themen/steuern/sparen-veranlagen/besteuerung-kapitalertraege-inland.html
2. Dividends. 27.5% KESt withheld by the domestic paying agent, final. Same BMF page, 1 Jan 2026.
3. Foreign broker that does nothing. Income from a foreign depot is not subject to KESt and must be declared in the income tax return, taxed at 27.5% separately from other income; foreign withholding tax is credited under the treaty; costs are not deductible. Same BMF page, 1 Jan 2026. The form is Beilage E1kv (named in the USP page on Bescheinigung Kapitalerträge [official], accessed 28 Nov 2026, https://www.usp.gv.at/themen/steuern-finanzen/einkommensteuer-ueberblick/weitere-informationen-est/bescheinigung-kapitalertraege.html, via search excerpt). Punitive part: funds without an Austrian tax representative and without reported figures (Nichtmeldefonds) are taxed on a deemed amount of 90% of the price increase over the year, at least 10% of the year-end redemption price, under § 186 (2) Z 3 InvFG 2011. VwGH 16 Nov 2023, Ra 2021/15/0085 describes this lump-sum taxation as mandatory for foreign funds without a tax representative unless the investor proves the actual figures [secondary, Linde Verlag summary], https://linda.lindeverlag.at/Dokument/596080/ , accessed 28 Nov 2026. For the investor this means checking each ETF on the OeKB reporting-fund list and computing ausschüttungsgleiche Erträge by hand.
4. Can a foreign broker become tax-simple? Yes, in practice by opening an Austrian branch, which makes it a domestic custodian. Trade Republic did so on 24 Apr 2025 (press release with Austrian IBAN and automatic tax deduction, [broker] https://assets.traderepublic.com/assets/files/250424_TradeRepublic_PressRelease_BranchLaunchAustria_AT_EN_V4.pdf, title and search excerpt only, PDF text not extractable). Scalable Capital does it through its Vienna branch: "berechnet und behält Scalable Capital die anfallende Kapitalertragsteuer (KESt)" on gains and distributions, for new clients from account opening and for existing clients from the move to the Austrian branch ([broker] help page, accessed 28 Nov 2026, https://help.scalable.capital/de-AT/%C3%B6sterreichische-niederlassung-b3c72f00/steuern-d172b458/berechnet-und-beh%C3%A4lt-scalable-capital-meine-steuern-ein-ed1aa312). The BMF page also mentions a voluntary remittance of a KESt-equivalent by a paying agent, but only for non-securitised derivatives (1 Jan 2026). Whether a foreign broker without a branch can withhold KESt through a tax representative alone: not verified.
5. Transaction tax. None found in sources for listed shares (Austria abolished its stock exchange levy long ago, background knowledge, not verified this session).
6. Neobrokers with local tax handling. Trade Republic (since 24 Apr 2025, press release above). Scalable Capital (new clients since 8 Oct 2026, existing clients migrating from Nov 2026, help page above; date from [secondary] news.at and capitalo.at, https://www.news.at/wirtschaft/scalable-capital-steuereinfach-oesterreich-kest). flatex (Austrian branch flatex AT, KESt withheld, [secondary] capitalo.at June 2026, https://www.capitalo.at/anbieter/flatex). Bitpanda withholds KESt on crypto since 1 Jan 2024 [secondary]; for its stock and ETF products sources conflict, not verified (https://www.blockpit.io/de-at/steuer-guides/bitpanda-stocks-steuern). DEGIRO is not tax-simple in Austria [secondary] https://finanzinfo.at/broker/degiro/ .

## Italy

1. Capital gains. 26% substitute tax (12.5% for whitelisted government bonds). Under the regime del risparmio amministrato the Italian intermediary acts as withholding agent per transaction and the investor does not report the gain. Source [secondary] fiscomania.com, https://fiscomania.com/i-regimi-di-tassazione-delle-attivita-finanziarie , accessed 28 Nov 2026. The amministrato regime is opt-in for residents (opt-out for non-residents per an Agenzia delle Entrate document [official], https://www.agenziaentrate.gov.it/portale/documents/20143/5630784/Annunziata_RU.0242828.30-06-2023-I.pdf/79f299e0-1fb9-ff44-0904-5c330a0d7cf5). In practice Italian banks default to amministrato; legal default for residents: not verified.
2. Dividends. 26% withheld by the Italian intermediary as final tax. Same secondary source; Trade Republic and Scalable both describe withholding 26% on gains and dividends ([secondary] rankia.it, https://rankia.it/trade-republic-sostituto-dimposta/).
3. Foreign broker that does nothing. Gains go in quadro RT of Modello Redditi PF at 26%; foreign dividends in quadro RM at 26%; the foreign account must be reported in quadro RW (monitoraggio fiscale, code 20 for a foreign securities account) and IVAFE of 0.2% a year is due on its value. Sources [official] Agenzia Entrate RW instructions, https://telematici.agenziaentrate.gov.it/webuni/pdf/help/15/Quadro_RW.pdf ; [secondary] fiscomania IVAFE, https://fiscomania.com/ivafe-attivita-finanziarie-estere/ , accessed 28 Nov 2026. Practical burden: losses can only be offset against gains of the same type (redditi diversi), ETF gains are redditi di capitale, so ETF losses cannot offset ETF gains. This harmonised-ETF asymmetry is background knowledge, not verified this session. Also the 730 simplified return cannot be used for quadro RT/RW in some cases, not verified.
4. Can a foreign broker become tax-simple? Yes. A foreign bank that is a participant in the central securities depository system and appoints an Italian fiscal representative (art. 9 d.lgs. 239/1996) is treated like a resident bank for art. 6 d.lgs. 461/1997 (risparmio amministrato), even without a permanent establishment in Italy. Agenzia Entrate Risoluzione 5/E of 16 Jan 2019, citing Circolare 165/E 1998 ([secondary] summaries: https://www.studiocerbone.com/?p=417421 ; https://www.ipsoa.it/documents/quotidiano/2019/01/17/banca-estera-stabile-organizzazione-possibile-nomina-rappresentante-fiscale , accessed 28 Nov 2026). The representative must be an authorised intermediary resident or established in Italy. Agenzia Provvedimento 17 Apr 2025 n. 186368 sets domicile and guarantee requirements for fiscal representatives ([secondary] https://www.dirittobancario.it/wp-content/uploads/2025/04/Provvedimento-Agenzia-delle-Entrate-17-aprile-2025-n.-186368.pdf). Trade Republic and Scalable chose an Italian branch instead.
5. Transaction tax. Italian FTT (Tobin tax) on Italian shares exists; rate and collection by foreign brokers not verified this session.
6. Neobrokers. Trade Republic, sostituto d'imposta since 30 Jan 2025 via Italian branch, 26% on gains and dividends plus 0.2% stamp duty ([secondary] rankia.it, finanza.com, https://www.finanza.com/finanza-personale/investi-trade-republic-sostituto-imposta). Scalable Capital, Italian branch announced 1 Sep 2026, acts as sostituto d'imposta under regime amministrato, regime dichiarativo optional ([broker] https://it.scalable.capital/en/newsroom/italy-bank-branch ; help page https://help.scalable.capital/it/succursale-italiana-0e68dfd5/tasse-7d44a39c/qual-%C3%A8-la-differenza-tra-regime-amministrato-e-regime-di-5a3207c8). Revolut: secondary sources say withholding only for cash and savings with Italian IBAN, not for shares and ETFs (https://www.qualebroker.com/guide/scegliere/revolut-sostituto-d-imposta , accessed 28 Nov 2026); not verified on a Revolut page.

## Spain

1. Capital gains. Taxed in the base del ahorro (savings base) of IRPF. Rates 19% to 6,000 EUR, 21% to 50,000, 23% to 200,000, 27% to 300,000, then 28% or 30% above 300,000: sources conflict (Billeo blog says 28%, OCU Feb 2026 and Bankinter say 30%). Official AEAT scale for 2026 not fetched, so the top rate is not verified. Sources: AEAT manual IRPF 2025 [official] https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-ayuda-presentacion/irpf-2025/8-cumplimentacion-irpf/8_1-base-imponible-general-base-ahorro/8_1_3-base-imponible-ahorro.html ; OCU [secondary] https://www.ocu.org/inversiones/fiscalidad-y-derechos/impuestos/articulos/2026/02/peaje-fiscal-de-sus-inversiones-y-ahorros . No final withholding on share gains; it is settled in the annual return (Modelo 100). Withholding on fund redemptions: not verified.
2. Dividends. A Spanish depositary withholds 19% on account (creditable, not final), as described by users and Allinvestview for Trade Republic's Spanish branch ([forum/blog] https://www.allinvestview.com/es/impuestos-trade-republic-espana/). Primary source not fetched, so not verified from AEAT.
3. Foreign broker that does nothing. Declare everything in Modelo 100 (base del ahorro), claim foreign withholding as double-tax deduction. Modelo 720 (informative return on assets abroad) applies per category (accounts; securities; real estate) when the category exceeds 50,000 EUR; resubmission when value rises by more than 20,000 EUR; filing window 1 Jan to 31 Mar ([official] AEAT 720 FAQ and plazos, https://sede.agenciatributaria.gob.es/Sede/todas-gestiones/impuestos-tasas/declaraciones-informativas/modelo-720-decla_____sobre-bienes-derechos-extranjero_/preguntas-frecuentes.html , accessed 28 Nov 2026). The 720 still exists; what the CJEU struck down in 2022 was the penalty regime (background knowledge; one secondary source wrongly says the 720 was eliminated). Modelo 721 is the equivalent for crypto held abroad above 50,000 EUR ([official] AEAT 721 FAQ). Whether securities held by a foreign broker's Spanish branch fall outside the 720 is disputed in forums, not verified.
4. Can a foreign broker become tax-simple? Yes via a Spanish branch, which can act as retention agent. Trade Republic launched a Spanish branch in June 2025 with "automated tax withholding on capital gains and interest payments" (press release title and search excerpt, [broker] https://assets.traderepublic.com/assets/files/250605_TradeRepublic_PressRelease_SpainBranchLaunch_ES_EN.pdf , PDF text not extractable). Route without a branch (tax representative only): not verified.
5. Transaction tax. Impuesto sobre las Transacciones Financieras 0.2% on purchases of shares of Spanish companies with market cap above 1,000 million EUR (cap tested on 1 Dec of prior year), self-assessed on Modelo 604, taxable person is the financial intermediary. Sources [official] AEAT ITF page https://sede.agenciatributaria.gob.es/Sede/declaraciones-informativas-otros-impuestos-tasas/impuesto-sobre-transacciones-financieras.html and La Moncloa, accessed 28 Nov 2026. Treatment of non-resident intermediaries: not verified.
6. Neobrokers. Trade Republic (Spanish branch since June 2025, withholding per press release; interest withholding for ES confirmed by Trade Republic interest support page excerpt, https://support.traderepublic.com/en-de/1533-What-do-I-need-to-know-about-interest , page redirects, excerpt only). Scalable serves Spain but no Spanish tax handling found. XTB Spain: not verified.

## Switzerland

1. Capital gains. Private capital gains on movable assets are tax-free for individuals (unless classed as professional securities dealer). Widely known, but no ESTV page fetched in this session: not verified. No withholding.
2. Dividends. 35% Verrechnungssteuer on Swiss dividends is withheld by the paying company, not by the broker, and refunded to residents through the cantonal tax return (securities list), deadline 3 years after the year of maturity ([official] ESTV Verrechnungssteuer pages, https://www.estv.admin.ch/verrechnungssteuer , accessed 28 Nov 2026). So the broker's location does not change Swiss dividend withholding.
3. Foreign broker that does nothing. Resident lists all securities and income in the Wertschriftenverzeichnis of the cantonal return (wealth tax plus income tax on dividends). Foreign withholding relief (DA-1) and the name of the cantonal form: not verified. No punitive fund regime found.
4. Can a foreign broker become tax-simple? There is little to withhold. The useful local service is a cantonal-format tax statement (Steuerauszug). Whether a foreign broker can be anything more: not applicable / not verified. Note Switzerland is outside the EU passport; cross-border service rules are out of scope here.
5. Transaction tax. Umsatzabgabe (securities turnover tax) of 1.5 per mille on Swiss and 3.0 per mille on foreign securities. The liability lies with the domestic securities dealer; foreign banks and brokers as counterparties are exempt ([official] ESTV, Umsatzabgabe kurz erklärt, updated 27 Nov 2026, https://www.estv.admin.ch/de/umsatzabgabe-kurz-erklaert). So a Swiss resident at a foreign broker avoids this stamp duty.
6. Neobrokers. None found with Swiss tax statements among the listed brokers (not searched in depth).

## Belgium

1. Capital gains. New 10% tax on capital gains on financial assets from 1 Jan 2026, first 10,000 EUR a year exempt, law adopted 3 Apr 2026, published 21 Apr 2026 ([secondary] Deloitte 3 Apr 2026, https://www.deloitte.com/be/en/services/tax/blogs/capital-gains-tax-on-financial-assets-law-adopted.html ; KPMG https://kpmg.com/be/en/insights/my-tax-compass/corporate-tax-insights/belgian-capital-gains-tax-approved-by-parliament.html). Withholding by Belgian intermediaries applies from 1 Jun 2026; the investor chooses between withholding (opt-in) and declaring himself (opt-out); under opt-out the bank still reports the gains to the tax administration ([secondary] Deloitte; BNP Paribas Fortis, https://www.bnpparibasfortis.be/fr/public/article/taxe-plus-value). Sources disagree on which option is the default and on the carry-forward of the exemption. So: yes optional. Gains not withheld are reported for the first time in the return for assessment year 2027 (Deloitte).
2. Dividends. 30% withholding (précompte mobilier) by Belgian paying agent, final, with a small exemption reclaimable in the return. Not verified this session (no official page fetched).
3. Foreign broker that does nothing. (a) TOB: with a professional intermediary abroad the resident must in principle declare and pay the stock exchange tax himself; declaration online via MyMinfin since 14 Jul 2025, deadline end of the month after the trade per the official page; Test-Achats states end of the second month, conflict not resolved ([official] fin.belgium.be TOB page, via search excerpt because the page served a CAPTCHA, https://fin.belgium.be/fr/particuliers/international/revenus-comptes-etrangers/taxe-operations-bourse , accessed 28 Nov 2026). (b) New capital gains tax via the income tax return. (c) Dividends declared in the return. (d) Reporting the foreign account to the Central Point of Contact of the National Bank and ticking it in the return; and the annual securities account tax (0.15% above 1 million EUR) which the resident self-declares for foreign accounts: background knowledge, not verified this session.
4. Can a foreign broker become tax-simple? For TOB, a foreign intermediary can pay the TOB itself (official page says the intermediary, Belgian or foreign, pays by end of following month). Whether this needs a Belgian representative: not verified. For the new capital gains tax, whether foreign intermediaries can opt in to withhold: not verified (Deloitte says the circular letter was still pending).
5. Transaction tax. TOB 0.12% (bonds, distributing Belgian-registered funds etc., cap 1,300 EUR), 0.35% (shares, cap 1,600 EUR), 1.32% (accumulating funds and trackers registered in Belgium, cap 4,000 EUR). Rates from the official page excerpt; caps from KBC fee overview [secondary] https://securitiesservices.kbc.be/content/dam/securities-services/documentation/Overview%20Stock%20Market%20Fees_FR_vSept2024.pdf (Sept 2024).
6. Neobrokers. Test-Achats Dec 2022 discussed obligations for clients of Trade Republic, BUX, Mexem ([secondary] https://www.test-achats.be/invest/fiscalite-et-droits/taxation/news/2022/12/courtier-etranger-obligation-trade-republic-bux-mexem). Which neobrokers now collect TOB or the new capital gains tax for Belgians: not verified.

## Netherlands

1. Capital gains. Not taxed as such. Box 3 taxes a deemed return on net assets at 1 January. 2026: deemed return on other assets (shares, ETFs) 6% (final), tax rate 36%, tax-free allowance 59,357 EUR (118,714 for partners) ([secondary] SRA Jan 2026, https://www.sra.nl/nieuws/004501/2026/01/box-3-percentages-vrijstellingen-en-bedragen-2026 ; Rendement, https://www.rendement.nl/inkomen-uit-sparen-en-beleggen/nieuws/box-3-tarief-blijft-36-in-2026.html). So no withholding exists to replicate.
2. Dividends. Dutch dividend tax 15% is withheld by the paying company and is creditable in the return, as is foreign withholding up to treaty limits ([official] Belastingdienst, Te verrekenen belasting 2025 explanatory notes, https://www.belastingdienst.nl/wps/wcm/connect/fisin/fisin2025/te_verrekenen_belasting). Paying agent role: not applicable, withheld at company level.
3. Foreign broker that does nothing. Enter the 1 January value of the foreign account in box 3 and claim foreign withholding. Dutch banks pre-fill; a foreign account must be added manually. No punitive fund regime found. Low burden.
4. Can a foreign broker become tax-simple? Only by delivering data for the pre-filled return; whether foreign brokers can feed it: not verified.
5. Transaction tax. None found.
6. Neobrokers. None needed for withholding. Trade Republic says no interest withholding outside DE, AT, FR, ES, IT (support page excerpt above).

## Portugal

1. Capital gains. Positive annual balance taxed autonomously at 28%, or optional aggregation (englobamento) with progressive rates up to 48% ([official] Portal das Finanças PIV 13400, https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/informacoes_vinculativas/rendimento/cirs/Documents/PIV_13400.pdf ; [secondary] CGD and DECO, accessed 28 Nov 2026). No withholding on gains, even at Portuguese brokers; gains go in anexo G (domestic) or anexo J (foreign). Mandatory aggregation for securities held under 365 days by top-bracket earners (since 2023): not verified.
2. Dividends. Portuguese dividends: 28% liberatory withholding by the bank or broker that pays them, normally no need to declare ([secondary] CGD, https://www.cgd.pt/Site/Saldo-Positivo/leis-e-impostos/Pages/impostos-investimentos.aspx). Foreign dividends through a Portuguese broker are also subject to Portuguese retention, causing double withholding fixed in anexo J ([secondary] same).
3. Foreign broker that does nothing. Anexo J of Modelo 3: foreign share gains in quadro 9.2A, dividends in quadro 8, and every foreign deposit or securities account must be listed in quadro 11 with IBAN/BIC even if it produced no income ([official] Portal das Finanças FAQ 00653, https://info.portaldasfinancas.gov.pt/pt/apoio_contribuinte/questoes_frequentes/Pages/faqs-00653.aspx , accessed 28 Nov 2026). Conversion to EUR at the exchange rates of purchase and sale dates. Burden is moderate: one annex, but trade-by-trade lines.
4. Can a foreign broker become tax-simple? Not verified. Since gains are never withheld, the useful product is an anexo J/G-ready report.
5. Transaction tax. None found.
6. Neobrokers. None found with Portuguese withholding.

## Ireland

1. Capital gains on shares. CGT 33%, personal exemption 1,270 EUR; pay by 15 Dec for disposals in Jan to Nov, file by 31 Oct of the following year; no broker withholding mentioned ([official] Revenue, Selling or disposing of shares, published 24 Jul 2026, https://www.revenue.ie/en/gains-gifts-and-inheritance/transfering-an-asset/selling-or-disposing-of-shares.aspx). KPMG says Finance Bill 2026 reduces CGT from 33% to 31%, effective date not given ([secondary] https://kpmg.com/ie/en/insights/tax/finance-bill-2026/investment-funds-life-assurance.html , Oct 2026). Treat as not verified.
2. Dividends. Irish dividend withholding tax by the paying company: rate not verified this session.
3. Foreign broker that does nothing. ETFs and funds are the problem. EU/EEA and equivalent funds are taxed under the exit tax / offshore fund regime, not CGT: tax on gains and on income at 41% historically, 38% from 1 Jan 2026 (Finance Act 2025), 35% from 1 Jan 2027 (Finance Bill 2026, KPMG). Every 8 years of holding triggers a deemed disposal on unrealised gains. For exchange-traded ETFs the fund cannot deduct tax at source, the investor self-assesses on Form 11, EU ETFs in the Foreign Income section ([official] Revenue TDM Part 27-01A-03 ETFs, https://www.revenue.ie/en/tax-professionals/tdm/income-tax-capital-gains-tax-corporation-tax/part-27/27-01a-03.pdf ; Part 27-04-01 offshore funds says the onus is on the individual, https://www.revenue.ie/en/tax-professionals/tdm/income-tax-capital-gains-tax-corporation-tax/part-27/27-04-01.pdf). Losses on funds cannot offset share gains (background knowledge, not verified). Deemed disposal reform deferred again, to Budget 2028 or later ([secondary] Irish Times 6 Sep 2026, https://www.irishtimes.com/your-money/2026/09/06/irelands-etf-investors-face-another-wait-for-deemed-disposal-reform/). The government roadmap proposes a Savings and Investment Account outside deemed disposal ([official] gov.ie Roadmap for the Taxation of Retail Investment, https://assets.gov.ie/static/documents/a5d640c2/Roadmap_for_the_Taxation_of_Retail_Investment.pdf); start date and whether foreign providers can offer it: not verified.
4. Can a foreign broker become tax-simple? No withholding mechanism for brokers found. A broker can only provide a deemed-disposal calendar and Form 11 report.
5. Transaction tax. Irish stamp duty on Irish shares: rate and collection not verified this session.
6. Neobrokers. None found with Irish tax handling.

## Poland

1. Capital gains. 19% flat (podatek Belki). No withholding on gains; Polish brokers issue PIT-8C (information only) to the client and tax office by end of January, and the investor files PIT-38, which Twój e-PIT pre-fills from PIT-8C ([broker] XTB help page, updated 31 Mar 2026, https://www.xtb.com/pl/centrum-pomocy/rozliczenie-podatkowe-5/pit-8c-podstawowe-informacje).
2. Dividends. Polish brokers act as payer (płatnik) and withhold 19% on dividends, final: background knowledge, primary source not found, not verified. Foreign dividends at foreign brokers: the investor pays the 19% minus foreign withholding (e.g. 15% US + 4% PL) in PIT-38 ([secondary] freenance.io, https://freenance.io/podatki/belka-19-procent-od-dywidend-2026-jak-rozliczyc-pit-38-formularz-przyklad). Which PIT-38 section applies is inconsistent across guides.
3. Foreign broker that does nothing. No PIT-8C, so the investor computes gains in PLN himself (NBP rate of the business day before each transaction, background knowledge, not verified) and files PIT-38. Extra foreign-account reporting duty: not found.
4. Can a foreign broker become tax-simple? A foreign broker could issue PIT-8C only as a Polish payer (e.g. through a Polish branch): not verified.
5. Transaction tax. None found.
6. Neobrokers. XTB (Polish broker) issues PIT-8C including foreign-listed shares and ETFs; it is information only, not withholding (XTB page above). Others: none found.

## Finland

1. Capital gains. Capital income tax 30% up to 30,000 EUR and 34% above. No withholding by Finnish or foreign payers; the investor prepays or pays via the assessment ([official] Vero, Pay tax on investments, updated 12 Dec 2025, https://vero.fi/en/individuals/property/investments/pay-tax-on-investments/). Sales totalling 1,000 EUR or less a year are exempt ([official] Vero, Report the information on your investments, updated 1 Jan 2026, https://vero.fi/en/individuals/property/investments/report-the-information-on-your-investments/).
2. Dividends. Finnish listed company dividends: 25.5% withheld by the Finnish payer; foreign payer withholds only source-country tax (Vero, 12 Dec 2025). Whether 25.5% is final: not stated.
3. Foreign broker that does nothing. Report all sales on form 9A (or MyTax), other capital income from a foreign intermediary on form 16B; Vero receives information about securities trading abroad and asks taxpayers to check it (Vero, 1 Jan 2026). Moderate burden.
4. Can a foreign broker become tax-simple? Equity savings account (osakesäästötili) is a domestic wrapper where the bank withholds 30% on withdrawals (Vero, 12 Dec 2025). Whether a foreign provider can offer it: not verified.
5. Transaction tax. Finnish transfer tax on unlisted shares only; listed shares exempt: not verified this session.
6. Neobrokers. None found.

## Sweden

1. Capital gains in an ordinary depå. 30%, declared on K4 ([secondary] SEB guide, https://seb.se/privat/spara-och-investera/aktier-och-vardepapper/lar-dig-mer-om-aktier/skatt-pa-aktier-hur-du-deklarerar-dina-aktier). No final withholding; Swedish institutions send kontrolluppgifter (KU) so K4 is pre-filled.
2. Dividends. Swedish payer deducts preliminary tax 30% (creditable): background knowledge, not verified this session. Dividends reported gross, foreign withholding credited ([official] Skatteverket, Deklarera aktier och övriga värdepapper, https://skatteverket.se/privat/skatter/vardepapper/deklareraaktierochovrigavardepapper , accessed 28 Nov 2026).
3. Foreign broker that does nothing. Foreign financial firms providing cross-border services without a Swedish branch must have filed a commitment to supply kontrolluppgifter to Skatteverket (Skatteverket page above). Without KU, the investor fills K4 himself. But most Swedes use ISK, a flat-tax wrapper: 2026 schablonintäkt 3.55% of the capital base, taxed at 30%, first 300,000 SEK free ([official] Skatteverket, Skatt på investeringssparkonto, https://www.skatteverket.se/privat/skatter/vardepapper/investeringssparkontoisk). A foreign broker without ISK is at a big disadvantage, more commercial than tax pain.
4. Can a foreign broker become tax-simple? Yes in principle: file the KU commitment. Whether a foreign EEA institution can offer ISK cross-border: not verified.
5. Transaction tax. None found.
6. Neobrokers. Lightyear launched in Sweden in 2025 ([broker] blog, https://lightyear.com/en-eu/blog/closing-out-lightyears-2025), ISK offer not verified.

## Denmark

1. Capital gains. Share income (aktieindkomst) 27% up to 79,400 DKK (2026) and 42% above ([secondary] aktietip.dk and others, sources disagree on the 2026 threshold, so not verified against skat.dk). Danish custodians report to Skattestyrelsen; no final withholding.
2. Dividends. Danish dividend tax withheld by the paying company (rate not verified this session).
3. Foreign broker that does nothing. Skattestyrelsen does not receive information automatically on shares in a foreign depot and cannot compute gains; the investor computes them himself and enters them in the foreign income boxes (e.g. rubrik 454 for foreign shares); the market value of foreign holdings must be stated ([official] skat.dk Oplysningsskema for udenlandsk indkomst 04.012, Jan 2026, https://skat.dk/media/ojrmffd0/04012_januar2026-t.pdf , via search excerpt). Punitive part: most accumulating funds and ETFs are mark-to-market taxed every year (lagerbeskatning) on unrealised gains; ETFs on SKAT's list of share-based investment companies (positivliste) are taxed as share income, those not on the list as capital income ([secondary] Nordnet, Saxo, https://www.home.saxo/da-dk/learn/guides/financial-literacy/lagerbeskatning-vs-realisationsbeskatning). The investor must compute 1 Jan to 31 Dec value changes per fund himself. Highest burden in the list together with Ireland.
4. Can a foreign broker become tax-simple? Danish aktiesparekonto (17% flat, lagerbeskattet) is a domestic wrapper; whether foreign providers can offer it or report to Skattestyrelsen: not verified.
5. Transaction tax. None found.
6. Neobrokers. Lightyear launched in Denmark in 2025 (blog above); no Danish tax reporting found.

## Greece

1. Capital gains. Gains on listed shares exempt if the holding is below 0.5% of share capital; 15% if at least 0.5%; Greek and EU/EEA UCITS gains exempt ([secondary] PwC Greece, last reviewed 8 Sep 2026, https://taxsummaries.pwc.com/greece/individual/income-determination).
2. Dividends. 5% withholding tax, final for individuals (PwC, 8 Sep 2026). Whether a Greek paying agent withholds 5% on foreign dividends: not verified.
3. Foreign broker that does nothing. Self-declare on the E1 return; foreign dividends taxed at 5% with credit for foreign tax (rule not verified with AADE). Commercial guide says no Greek institution reports or withholds on foreign-broker gains ([blog] https://financialexpertclass.com/?p=4762). Since small-holding gains and UCITS gains are exempt, the burden is low.
4. Can a foreign broker become tax-simple? Not verified.
5. Transaction tax. Sales tax 1 per mille on shares listed on a Greek regulated market or MTF (Art. 50 Law 5073/2023), whether traded on or off venue (PwC, 8 Sep 2026). Another PwC page mentions 2 per mille; conflict not resolved, 1 per mille is the more recent text.
6. Neobrokers. None found.

## Czech Republic

1. Capital gains. Exempt if listed shares are held more than 3 years (time test) or if gross annual proceeds are under 100,000 CZK; from 1 Jan 2026 the 40 million CZK cap on the time-test exemption is abolished for securities. Otherwise taxed at progressive PIT rates in the general base ([secondary] PwC Czech Republic, last reviewed 27 Jul 2026, https://taxsummaries.pwc.com/czech-republic/individual/income-determination). No withholding on gains.
2. Dividends. Czech-source dividends: 15% withholding tax (PwC). Whether final for residents: not stated by PwC; background knowledge says yes, not verified. Foreign dividends can go in a separate tax base at 15% (PwC).
3. Foreign broker that does nothing. File the income tax return with foreign dividends and non-exempt gains; track lots per purchase date for the 3-year test. Extra foreign-account report: not found.
4. Can a foreign broker become tax-simple? Not much to withhold. Useful product is a time-test and 100k report. Not verified beyond that.
5. Transaction tax. None found.
6. Neobrokers. None found.

## Luxembourg

1. Capital gains. Non-substantial holdings (10% or less) sold after more than 6 months: not taxed. Sold within 6 months: taxed at progressive rates if total speculative gains exceed 500 EUR ([secondary] PwC Luxembourg, last reviewed 3 Aug 2026, https://taxsummaries.pwc.com/luxembourg/individual/income-determination). No withholding on gains.
2. Dividends. Taxed at progressive rates, 50% exempt if paid by a qualifying company, 1,500 EUR deduction (PwC). Luxembourg 15% dividend withholding by the company and its creditability: not verified this session.
3. Foreign broker that does nothing. Declare dividends in the return. For interest from an EU/EEA paying agent, the resident may opt for the 20% liberatory levy (RELIBI) by filing form 931 before a cut-off date, choice irrevocable for the year ([official] guichet.lu Declaring interest received, https://guichet.public.lu/en/citoyens/fiscalite/declaration-impot-decompte/capitaux-mobiliers/banque-dividende-interets/banque-luxembourgeoise.html ; ACD RELIBI page https://impotsdirects.public.lu/fr/az/f/fiscalite-epargne.html , accessed 28 Nov 2026). Low burden for buy-and-hold.
4. Can a foreign broker become tax-simple? RELIBI withholding at source applies to Luxembourg paying agents; whether a foreign agent can withhold for Luxembourg: not verified.
5. Transaction tax. None found.
6. Neobrokers. None found.

## Optional markets (lighter check)

### Slovenia
Gains on shares 25% (0 to 5 years), 20% (5 to 10), 15% (10 to 15), 0% after 15 years; dividends 25%; final tax ([secondary] PwC Slovenia, last reviewed 15 Jul 2026, https://taxsummaries.pwc.com/slovenia/individual/income-determination). Self-reporting forms for foreign brokers (Doh-KDVP for gains, Doh-Div for dividends) are background knowledge, not verified. Withholding by domestic agent on gains: not verified. Neobrokers: none found.

### Croatia
Gains on financial assets 12% if disposed within 2 years, exempt after; dividends 12%, the payer withholds unless income comes directly from abroad; the holder may delegate records and calculation to a company or the central depository, but not the payment ([secondary] PwC Croatia, last reviewed 27 Aug 2026, https://taxsummaries.pwc.com/croatia/individual/income-determination). Self-report form name: not verified. Neobrokers: none found.

### Estonia
Gains taxed as ordinary income (rate for 2026 residents not verified); residents can defer tax on gains and income via an investment account (investeerimiskonto); foreign dividends exempt if underlying profit was taxed or tax was withheld ([secondary] PwC Estonia, last reviewed 29 May 2026, https://taxsummaries.pwc.com/estonia/individual/income-determination). Lightyear launched investment accounts in Estonia in 2024 ([broker] https://lightyear.com/en-eu/blog/wrapping-up-lightyear-s-2024 ; https://lightyear.com/en-ee/blog/how-does-the-investment-account-work).

### Lithuania
From 1 Jan 2026 gains are taxed at progressive PIT rates of 20%, 25% or 32%; 15% for shares held over 5 years (conditions apply); 2,500 EUR general exemption for gains; dividends 15%; income via an investment account taxed at 15% ([secondary] PwC Lithuania, last reviewed 25 Nov 2026, https://taxsummaries.pwc.com/lithuania/individual/income-determination). Withholding by Lithuanian payer: not verified. Neobrokers: none found.

### Slovakia
Not verified (PwC page returned 404; no other source checked).

---

## Neobroker local tax handling, overview (item 6)

| Broker | Local tax handling found | Source and date |
|---|---|---|
| Trade Republic | AT (since 24 Apr 2025), IT (since 30 Jan 2025), ES (branch June 2025), FR (PFU), DE | AT/ES press releases 24 Apr 2025 and 5 Jun 2025 (titles only); interest support page excerpt; IT via rankia.it/finanza.com |
| Scalable Capital | AT (new clients since 8 Oct 2026), IT (branch announced 1 Sep 2026), DE | help.scalable.capital AT page, it.scalable.capital newsroom 1 Sep 2026 |
| flatex | AT via Vienna branch (flatex AT) | capitalo.at, June 2026 [secondary] |
| DEGIRO | Not tax-simple in AT | finanzinfo.at 2026 [secondary] |
| Bitpanda | AT KESt on crypto since 1 Jan 2024; stocks/ETFs unclear | blockpit.io [secondary] |
| Revolut | IT: only cash/savings with Italian IBAN per secondary sources, not shares | qualebroker.com, accessed 28 Nov 2026 |
| Trading 212 | "We do not deduct any capital gains tax on profits" | helpcentre.trading212.com, undated, accessed 28 Nov 2026 |
| Lightyear | EE investment account (2024); no tax statements, no treaty rates applied | lightyear.com blog and dividend-taxes help page |
| XTB | PL: PIT-8C information return, no withholding on gains | xtb.com help, updated 31 Mar 2026 |
| eToro | Nothing found | not verified |

---

## Summary table

| country | domestic final withholding on gains | dividend withholding by domestic agent | burden for tax alien (1 low to 3 high) | foreign broker can become tax-simple | neobrokers with local tax handling |
|---|---|---|---|---|---|
| Austria | yes mandatory (27.5% KESt) | yes (27.5%, final) | 3: E1kv self-assessment plus deemed income on non-reporting funds | yes, via Austrian branch (TR, Scalable, flatex did it) | Trade Republic, Scalable Capital, flatex; Bitpanda for crypto |
| Italy | yes optional (regime amministrato, 26%) | yes (26%, final) | 3: quadro RT/RM plus RW monitoring plus 0.2% IVAFE, loss-offset traps | yes, via Italian branch or Italian fiscal representative (Ris. 5/E 2019) | Trade Republic, Scalable Capital |
| Spain | no (gains settled in Modelo 100) | yes (19%, on account, not final; secondary source) | 2: Modelo 100 plus Modelo 720 above 50k per category | yes, via Spanish branch (TR); representative route not verified | Trade Republic |
| Switzerland | no (private gains tax-free, not verified) | no (35% VST withheld by issuer, not broker) | 1: list securities in cantonal return; foreign broker even saves stamp duty | not applicable; cantonal tax statement is the useful service | none found |
| Belgium | yes optional (10% CGT from 2026, withholding from 1 Jun 2026, opt-in/opt-out) | yes (30%, not verified) | 3: self-pay TOB per trade month, new CGT in return, account reporting (not verified) | partly: foreign intermediary may pay TOB; CGT opt-in for foreign intermediaries not verified | not verified |
| Netherlands | no (box 3 deemed return) | no (15% withheld by company, creditable) | 1: enter 1 Jan value in box 3 | not needed | not applicable |
| Portugal | no (28% autonomous rate in return) | yes (28% liberatory) | 2: anexo J line by line plus quadro 11 account listing | not verified | none found |
| Ireland | no | not verified | 3: Form 11 self-assessment, ETF exit tax 38% (35% from 2027), 8-year deemed disposal | no mechanism found | none found |
| Poland | no (PIT-8C information only) | yes (19%, not verified) | 2: PIT-38 self-computed in PLN without PIT-8C | not verified | XTB (PIT-8C only) |
| Finland | no | yes (25.5% on Finnish listed dividends) | 2: form 9A and 16B, prepayment | not verified (equity savings account is domestic) | none found |
| Sweden | no (KU pre-fill) | yes (preliminary 30%, not verified) | 2: K4 by hand unless broker files KU; no ISK | partly: file KU commitment; ISK by foreign firm not verified | none found |
| Denmark | no (custodian reporting) | no (company withholds, rate not verified) | 3: self-compute gains plus annual mark-to-market on funds, positive list | not verified | none found |
| Greece | no (small holdings exempt) | yes (5%, final) | 1: most gains exempt; declare dividends on E1 | not verified | none found |
| Czech Republic | no | yes (15% on Czech dividends) | 2: track 3-year time test and 100k CZK threshold, file return | not verified | none found |
| Luxembourg | no (gains after 6 months exempt) | not verified | 1: declare dividends; optional RELIBI form 931 for interest | not verified | none found |
| Slovenia | not verified | not verified | 2: holding-period rates; self-report forms not verified | not verified | none found |
| Croatia | not verified | yes (12%, payer withholds unless paid from abroad) | 1: gains after 2 years exempt | not verified | none found |
| Estonia | no | not verified | 1: investment account deferral available | not verified | Lightyear (investment account) |
| Lithuania | not verified | not verified | 2: new progressive rates from 2026 | not verified | none found |
| Slovakia | not verified | not verified | not verified | not verified | not verified |

Burden scores are my judgement from the facts above, not a source figure.

## Update 29 Nov 2026 (Belgium)
Newer sources settle the Belgian points marked "not verified" above: Belgian-established intermediaries withhold the 10% CGT since 1 Jun 2026 with opt-out per account (S21 to S23); foreign brokers collect TOB only through a Belgian liable representative (DEGIRO does) and cannot withhold dividend tax or CGT (S30, S31); Trade Republic Belgium withholds TOB, 30% roerende voorheffing, Reynders tax and CGT on opt-in (S18, S29). S-numbers refer to sources.md.
