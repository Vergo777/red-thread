import assert from "node:assert/strict";
import { test } from "node:test";
import {
  FERRARI,
  FORMULA_ONE,
  PREMIER_LEAGUE,
  UNITED,
} from "../../src/data/contract.ts";
import {
  deriveSharedDates,
  deriveTitleRows,
  resolveEntity,
} from "../../src/data/derive.ts";
import { fixture } from "../../src/data/fixture.ts";
import {
  connections,
  coverage,
  getCoverage,
  schemaVersion,
  sharedDate,
  sources,
  titleRows,
} from "../../src/data/index.ts";
import { validateFixture } from "../../src/data/validate.ts";

const [match] = fixture.matches;
const [race] = fixture.races;
assert.ok(match && race);

test("publishes exactly one local-date pair with the United score and Ferrari one-two", () => {
  assert.equal(schemaVersion, 1);
  assert.equal(deriveSharedDates(fixture).length, 1);
  assert.equal(sharedDate.dateLocal, "1999-05-16");
  assert.equal(sharedDate.precision, "day");
  assert.equal(sharedDate.ruleVersion, "same-day-v1");
  assert.equal(sharedDate.bothWon, true);
  assert.equal(sharedDate.ferrariOneTwo, true);
  assert.equal(sharedDate.match.venue, "Old Trafford");
  assert.equal(sharedDate.match.round, 38);
  assert.deepEqual(
    [sharedDate.match.home.label, sharedDate.match.away.label],
    ["Manchester United", "Tottenham Hotspur"],
  );
  assert.deepEqual(
    [sharedDate.match.homeGoals, sharedDate.match.awayGoals],
    [2, 1],
  );
  assert.equal(sharedDate.race.sourceRaceId, 634);
  assert.equal(sharedDate.race.round, 4);
  assert.equal(sharedDate.race.grandPrix.label, "Monaco Grand Prix");
  assert.deepEqual(
    sharedDate.race.classifications.map(({ rank, driver, constructor }) => [
      rank,
      driver.label,
      constructor.id,
    ]),
    [
      [1, "Michael Schumacher", FERRARI],
      [2, "Eddie Irvine", FERRARI],
    ],
  );
});

test("same-day joins require equal date strings and use the football score and race constructor", () => {
  const [awayWin] = deriveSharedDates({
    ...fixture,
    matches: [
      {
        ...match,
        homeId: match.awayId,
        awayId: UNITED,
        homeGoals: 0,
        awayGoals: 1,
      },
    ],
  });
  assert.equal(awayWin?.bothWon, true);

  const [draw] = deriveSharedDates({
    ...fixture,
    matches: [{ ...match, homeGoals: 1, awayGoals: 1 }],
  });
  assert.equal(draw?.bothWon, false);

  const [engineOnly] = deriveSharedDates({
    ...fixture,
    races: [
      {
        ...race,
        classifications: race.classifications.map((row) => ({
          ...row,
          constructorId: "f1:constructor:renault",
        })),
      },
    ],
  });
  assert.equal(
    engineOnly?.race.classifications[0]?.engine.id,
    "f1:engine:ferrari",
  );
  assert.equal(engineOnly?.bothWon, false);
  assert.equal(engineOnly?.ferrariOneTwo, false);
  assert.equal(
    deriveSharedDates({
      ...fixture,
      races: [{ ...race, dateLocal: "1999-05-15" }],
    }).length,
    0,
  );
});

test("compares the ten completed title seasons in order and keeps comparison-year precision", () => {
  const expected = [
    [1999, "1998/99", "Manchester United", 79, "Ferrari", 128],
    [2000, "1999/00", "Manchester United", 91, "Ferrari", 170],
    [2001, "2000/01", "Manchester United", 80, "Ferrari", 179],
    [2002, "2001/02", "Arsenal", 87, "Ferrari", 221],
    [2003, "2002/03", "Manchester United", 83, "Ferrari", 158],
    [2004, "2003/04", "Arsenal", 90, "Ferrari", 262],
    [2005, "2004/05", "Chelsea", 95, "Renault", 191],
    [2006, "2005/06", "Chelsea", 91, "Renault", 206],
    [2007, "2006/07", "Manchester United", 89, "Ferrari", 204],
    [2008, "2007/08", "Manchester United", 87, "Ferrari", 172],
  ];
  const actual = titleRows.map((row) => [
    row.year,
    row.footballSeason,
    row.footballWinner.label,
    row.footballWinnerPoints,
    row.constructorsWinner.label,
    row.constructorsWinnerPoints,
  ]);
  assert.deepEqual(actual, expected);
  const sharedYears = [1999, 2000, 2001, 2003, 2007, 2008];
  assert.deepEqual(
    titleRows.filter((row) => row.shared).map(({ year }) => year),
    sharedYears,
  );
  assert.deepEqual(
    titleRows
      .filter((row) => row.ferrariWon && !row.unitedWon)
      .map(({ year }) => year),
    [2002, 2004],
  );
  assert.deepEqual(
    titleRows
      .filter((row) => !row.ferrariWon && !row.unitedWon)
      .map(({ year }) => year),
    [2005, 2006],
  );
  assert.deepEqual(
    connections.flatMap((connection) =>
      connection.type === "shared_title_year" ? [connection.year] : [],
    ),
    sharedYears,
  );
  assert.ok(
    titleRows.every((row) => row.precision === "year" && !("dateLocal" in row)),
  );
  assert.deepEqual(
    titleRows,
    deriveTitleRows({ ...fixture, seasons: [...fixture.seasons].reverse() }),
  );
});

test("scopes the event pair and title series independently and preserves unknown coverage", () => {
  assert.equal(
    getCoverage(PREMIER_LEAGUE, "match", "1998/99", "1999-05-16")?.status,
    "fixture",
  );
  assert.equal(
    getCoverage(FORMULA_ONE, "race", 1999, "1999-05-16")?.status,
    "fixture",
  );
  assert.equal(
    getCoverage(PREMIER_LEAGUE, "season_winner", "1998/99")?.status,
    "complete",
  );
  assert.equal(
    getCoverage(FORMULA_ONE, "season_winner", 1999)?.status,
    "complete",
  );
  assert.equal(getCoverage(FORMULA_ONE, "race", 1999, "1999-05-17"), undefined);
  assert.equal(
    getCoverage(PREMIER_LEAGUE, "season_winner", "2008/09"),
    undefined,
  );
  assert.equal(coverage.length, 22);
});

test("resolves audited aliases by sport and entity type", () => {
  assert.equal(
    resolveEntity(fixture.entities, " Manchester United ", "football", "club")
      ?.id,
    UNITED,
  );
  assert.equal(
    resolveEntity(fixture.entities, "Arsenal FC", "football", "club")?.label,
    "Arsenal",
  );
  assert.equal(
    resolveEntity(fixture.entities, "Ferrari", "f1", "constructor")?.id,
    FERRARI,
  );
  assert.equal(
    resolveEntity(fixture.entities, "Ferrari", "f1", "engine")?.id,
    "f1:engine:ferrari",
  );
  assert.equal(
    resolveEntity(fixture.entities, "Ferrari", "football", "club"),
    undefined,
  );
});

test("validation checks coverage, IDs, calendar dates, rank and source references", () => {
  assert.doesNotThrow(() => validateFixture(fixture));
  assert.throws(
    () => validateFixture({ ...fixture, matches: [match, match] }),
    /duplicate record ID/,
  );
  assert.throws(
    () =>
      validateFixture({
        ...fixture,
        matches: [{ ...match, dateLocal: "1999-02-30" }],
      }),
    /invalid local date/,
  );
  assert.throws(
    () =>
      validateFixture({
        ...fixture,
        races: [
          {
            ...race,
            classifications: race.classifications.map((row) => ({
              ...row,
              rank: 1,
            })),
          },
        ],
      }),
    /one classification each/,
  );
  assert.throws(
    () => validateFixture({ ...fixture, seasons: fixture.seasons.slice(1) }),
    /missing season winner coverage/,
  );
  assert.throws(
    () => validateFixture({ ...fixture, coverage: fixture.coverage.slice(1) }),
    /no matching coverage/,
  );
  assert.throws(
    () =>
      validateFixture({
        ...fixture,
        sources: sources.filter(({ id }) => id !== "f1db"),
      }),
    /unknown source f1db/,
  );
  assert.throws(
    () =>
      validateFixture({ ...fixture, matches: [{ ...match, evidence: [] }] }),
    /no evidence/,
  );
});
