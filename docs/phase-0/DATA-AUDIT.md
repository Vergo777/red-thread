# Pilot source audit

Inspected 1 January 2027. The pilot is viable using free, pinned sources. Phase 1 uses the verified test data below. The complete explorer depends on production adapters and independent ingest checks in Phase 2.

| Source | Snapshot and rights | Audited scope and fields |
|---|---|---|
| OpenFootball England | Commit `00cad7f57d557747f29980b0879f358a9386b89b`. CC0 1.0 Universal. [Pinned repository](https://github.com/openfootball/england/tree/00cad7f57d557747f29980b0879f358a9386b89b) · [Pinned licence](https://github.com/openfootball/england/blob/00cad7f57d557747f29980b0879f358a9386b89b/LICENSE.md) | Ten `1-premierleague.txt` files for 1998/99 through 2007/08, with 1998/99 and 1999/00 under `archive/1990s`. Parsed season, round, grouped weekday/month/day, teams, full-time score, optional half-time score and clock time. All 3,800 fixtures have a parsed date and full-time score. Each season has 20 clubs with 38 matches each, 38 rounds of ten and 380 unique ordered pairings. All weekday headers agree with assigned local dates. United appears 380 times. |
| F1DB | Release `v2026.23.0`, commit `a30abd8c89387ed544dcb7cd708b0ff3bd5c3005`. CC BY 4.0. Attribute F1DB by Marcel Overdijk and contributors, link the licence and describe filtering/normalization. [Pinned licence](https://github.com/f1db/f1db/blob/a30abd8c89387ed544dcb7cd708b0ff3bd5c3005/LICENSE) · [Release artifacts](https://github.com/f1db/f1db/releases/expanded_assets/v2026.23.0) · [Pinned field schemas](https://github.com/f1db/f1db/tree/a30abd8c89387ed544dcb7cd708b0ff3bd5c3005/src/schema/current/splitted) | Pinned YAML source files yielded 173 main races with unique dates and IDs and exactly one P1/P2 classification per race. Race fields include ID, date, round, GP and circuit IDs. Classifications carry driver, constructor, engine, position and points fields. Season constructor standings give constructor ID, rank, points and title flag in the export schema. |

For a Phase 2 download, the release manifest reports SHA-256 `4507ecb6ccdaba59a65432bcf2645bee9473a5d7ee04e70295c420a57a353780` for `f1db-csv.zip`. Locally verified raw-byte SHA-256 for the 1998/99 OpenFootball file is `05fe9061a69f9780aa677bd0b61f9b6c1550ca697a40ba62b3dec4ac69eab4cd`. Both worker and coordinator ran the checkout-based probe. The F1DB archive bytes remain unverified. Confirm digest, expected filenames/headers and values against the pinned YAML in Phase 2. File and field candidates include:

- `f1db-races.csv` with `id,year,round,date,time,grandPrixId,circuitId`.
- `f1db-races-race-results.csv` with `raceId,positionNumber,positionText,driverId,constructorId,engineManufacturerId,points,reasonRetired`.
- `f1db-seasons-constructor-standings.csv` with `year,positionNumber,constructorId,points,championshipWon`.

## Source-backed acceptance data

**Same-day fixture.** Football matchday 38 on 1999-05-16, Manchester United 2–1 Tottenham Hotspur, finished, Old Trafford, United clinched the Premier League. Monaco Grand Prix, round 4 on 1999-05-16, held, F1DB race ID 634, official F1 route ID 690, Schumacher P1 and Irvine P2, constructor `ferrari` in both rows. Expected one same-day pair, one joint-win pair and one Ferrari 1–2. Both dates are the published local dates. [OpenFootball match row](https://github.com/openfootball/england/blob/00cad7f57d557747f29980b0879f358a9386b89b/archive/1990s/1998-99/1-premierleague.txt#L633) · [League title review](https://www.premierleague.com/en/news/59010) · [F1DB source rows](https://github.com/f1db/f1db/tree/a30abd8c89387ed544dcb7cd708b0ff3bd5c3005/src/data/seasons/1999/races/04-monaco) · [Official F1 classification](https://www.formula1.com/en/results/1999/races/690/monaco/race-result)

**Title fixture.** Use 3 points per win, 1 per draw in each football season. The top two differ on points in all ten years. Rank by points, goal difference, then goals for for the audit. Use first place in the published constructor standings. Match football season end year with F1 calendar year. [Premier League champion history](https://www.premierleague.com/en/news/58905/premier-league-explained) · [Formula 1 Ferrari history](https://www.formula1.com/en/information/ferrari-year-by-year.61yfcjhl05vSlmNJB1SIJ0) · [Official F1 race archive](https://www.formula1.com/en/results/1999/races)

| Year | Football season | League winner (points) | Runner-up (points) | Constructors winner (points) | Main races | Shared |
|---|---|---|---|---|---:|---|
| 1999 | 1998/99 | United 79 | Arsenal 78 | Ferrari 128 | 16 | Yes |
| 2000 | 1999/00 | United 91 | Arsenal 73 | Ferrari 170 | 17 | Yes |
| 2001 | 2000/01 | United 80 | Arsenal 70 | Ferrari 179 | 17 | Yes |
| 2002 | 2001/02 | Arsenal 87 | Liverpool 80 | Ferrari 221 | 17 | — |
| 2003 | 2002/03 | United 83 | Arsenal 78 | Ferrari 158 | 16 | Yes |
| 2004 | 2003/04 | Arsenal 90 | Chelsea 79 | Ferrari 262 | 18 | — |
| 2005 | 2004/05 | Chelsea 95 | Arsenal 83 | Renault 191 | 19 | — |
| 2006 | 2005/06 | Chelsea 91 | United 83 | Renault 206 | 18 | — |
| 2007 | 2006/07 | United 89 | Chelsea 83 | Ferrari 204 | 17 | Yes |
| 2008 | 2007/08 | United 87 | Chelsea 85 | Ferrari 172 | 18 | Yes |

Expected intersection `[1999, 2000, 2001, 2003, 2007, 2008]`. The 2008 drivers’ title went to Lewis Hamilton, while his team finished second in the constructors’ standings. In a race-level negative control, the 2008 Italian GP winner drove for Toro Rosso with a Ferrari engine. Mapping by constructor yields zero Ferrari works wins at that event. [2008 drivers standings](https://www.formula1.com/en/results/2008/drivers) · [2008 teams standings](https://www.formula1.com/en/results/2008/team) · [Formula 1 on Vettel’s Monza win](https://www.formula1.com/en/information/drivers-hall-of-fame-sebastian-vettel.GBy6vPkxKOKUV89QOhZe5)

## Reproduce the audit

1. Select those two immutable commits, and iterate the ten football season files and the ten F1DB season directories.
2. For football, parse each round header and retain its date header for the following fixtures. Apply the season start year to August–December and end year to January–May for these ten input files. Check the supplied weekday, 380 unique ordered pairs and 38 matches per club. Normalize aliases within competition scope. Use the full-time score to compute winners and table points. The source uses variations such as Arsenal/Arsenal FC across seasons. United matches use the same `Manchester United` label in this sample.
3. For each F1 season, open `races/*/race.yml` and `race-results.yml` in the same directory. Count unique races and dates, select exactly one row each for positions 1 and 2 and read `constructorId`. Select rank 1 from `constructor-standings.yml`. Verify season race totals against the official Formula 1 race lists.
4. Compare title years and join finished United league matches to main race results on the date-only key. The exploratory full pilot join yielded 16 pairs, eight both-win pairs. Those eight dates were 1999-05-16, 2001-08-19, 2006-05-07, 2006-10-01, 2006-10-22, 2007-08-26, 2008-03-23 and 2008-05-11. Use the aggregate as an adapter regression check pending individual editorial review.

The coverage window is paired by football **season**, so it includes football matches beginning in August 1998 and ends with the 2007/08 league season. F1 coverage is calendar years 1999–2008. A future date explorer must expose those separate boundaries. The check covers English top-flight league matches only and F1 main race classifications. Keep cups, other leagues, sprint and qualifying data outside this scope. Supply venue and kickoff only when separately evidenced. Preserve official point deductions and rule changes in any extension that encounters them. Official pages provide claim references. They are outside the bulk data reuse plan.
