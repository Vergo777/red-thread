import { FERRARI, FORMULA_ONE, PREMIER_LEAGUE, UNITED } from "./contract.ts";
import type {
  Coverage,
  Entity,
  FixtureBundle,
  Season,
  Source,
} from "./contract.ts";

const cutoff = "2027-01-01";
const footballRevision = "00cad7f57d557747f29980b0879f358a9386b89b";
const f1Revision = "a30abd8c89387ed544dcb7cd708b0ff3bd5c3005";
const footballArchive = `https://github.com/openfootball/england/blob/${footballRevision}`;
const f1Archive = `https://github.com/f1db/f1db/blob/${f1Revision}`;
const f1Results = "https://www.formula1.com/en/results";
const leagueChampions =
  "https://www.premierleague.com/en/news/58905/premier-league-explained";
const unitedHistory =
  "https://www.manutd.com/en/club/history/trophy-room/league-titles";
const dateLocal = "1999-05-16";

const sources: readonly Source[] = [
  {
    id: "openfootball",
    publisher: "OpenFootball",
    title: "OpenFootball England archive",
    url: `https://github.com/openfootball/england/tree/${footballRevision}`,
    role: "dataset",
    rights: "CC0 1.0 Universal",
    licenseUrl: `${footballArchive}/LICENSE.md`,
    revision: footballRevision,
    retrievedDate: cutoff,
    transformation:
      "Normalized clubs and the selected local match date. The Phase 0 audit computed league tables from full-time scores, applying three points for a win and one for a draw.",
  },
  {
    id: "f1db",
    publisher: "Marcel Overdijk and F1DB contributors",
    title: "F1DB v2026.23.0",
    url: `https://github.com/f1db/f1db/tree/${f1Revision}`,
    role: "dataset",
    rights: "CC BY 4.0",
    licenseUrl: `${f1Archive}/LICENSE`,
    revision: f1Revision,
    retrievedDate: cutoff,
    transformation:
      "Normalized the 1999 Monaco main race and its first two finishers, and selected the top-ranked constructor for each comparison year from the pinned YAML.",
  },
  {
    id: "premier-league",
    publisher: "Premier League",
    title: "Premier League champions and season reviews",
    url: leagueChampions,
    role: "fact_reference",
    rights: "Official facts cited with links",
    retrievedDate: cutoff,
    transformation:
      "Cross-checks the football champions, the title clinch and the Old Trafford venue.",
  },
  {
    id: "formula-one",
    publisher: "Formula 1",
    title: "Formula 1 results archive",
    url: f1Results,
    role: "fact_reference",
    rights: "Official facts cited with links",
    retrievedDate: cutoff,
    transformation:
      "Cross-checks the Monaco classifications and the champions and points in the annual teams’ standings.",
  },
  {
    id: "manchester-united",
    publisher: "Manchester United",
    title: "Manchester United league titles",
    url: unitedHistory,
    role: "fact_reference",
    rights: "Official facts cited with links",
    retrievedDate: cutoff,
    transformation:
      "Cross-checks the six United league title seasons in the comparison window.",
  },
];

const ARSENAL = "football:club:arsenal";
const CHELSEA = "football:club:chelsea";
const TOTTENHAM = "football:club:tottenham-hotspur";
const RENAULT = "f1:constructor:renault";
const FERRARI_ENGINE = "f1:engine:ferrari";
const SCHUMACHER = "f1:driver:michael-schumacher";
const IRVINE = "f1:driver:eddie-irvine";
const MONACO = "f1:grand-prix:monaco";
const CIRCUIT = "f1:circuit:monaco";

const entities: readonly Entity[] = [
  {
    id: CIRCUIT,
    sport: "f1",
    type: "circuit",
    label: "Circuit de Monaco",
    aliases: ["monaco"],
  },
  {
    id: FERRARI,
    sport: "f1",
    type: "constructor",
    label: "Ferrari",
    aliases: ["Scuderia Ferrari"],
  },
  {
    id: RENAULT,
    sport: "f1",
    type: "constructor",
    label: "Renault",
    aliases: [],
  },
  {
    id: IRVINE,
    sport: "f1",
    type: "driver",
    label: "Eddie Irvine",
    aliases: ["eddie-irvine"],
  },
  {
    id: SCHUMACHER,
    sport: "f1",
    type: "driver",
    label: "Michael Schumacher",
    aliases: ["michael-schumacher"],
  },
  {
    id: FERRARI_ENGINE,
    sport: "f1",
    type: "engine",
    label: "Ferrari",
    aliases: [],
  },
  {
    id: MONACO,
    sport: "f1",
    type: "grand-prix",
    label: "Monaco Grand Prix",
    aliases: ["monaco"],
  },
  {
    id: ARSENAL,
    sport: "football",
    type: "club",
    label: "Arsenal",
    aliases: ["Arsenal FC"],
  },
  {
    id: CHELSEA,
    sport: "football",
    type: "club",
    label: "Chelsea",
    aliases: ["Chelsea FC"],
  },
  {
    id: UNITED,
    sport: "football",
    type: "club",
    label: "Manchester United",
    aliases: ["Manchester United FC", "Man Utd"],
  },
  {
    id: TOTTENHAM,
    sport: "football",
    type: "club",
    label: "Tottenham Hotspur",
    aliases: ["Tottenham Hotspur FC"],
  },
];

// Transcribed champions and points from docs/phase-0/DATA-AUDIT.md.
const champions = [
  {
    year: 1999,
    season: "1998/99",
    league: UNITED,
    leaguePoints: 79,
    constructor: FERRARI,
    constructorPoints: 128,
  },
  {
    year: 2000,
    season: "1999/00",
    league: UNITED,
    leaguePoints: 91,
    constructor: FERRARI,
    constructorPoints: 170,
  },
  {
    year: 2001,
    season: "2000/01",
    league: UNITED,
    leaguePoints: 80,
    constructor: FERRARI,
    constructorPoints: 179,
  },
  {
    year: 2002,
    season: "2001/02",
    league: ARSENAL,
    leaguePoints: 87,
    constructor: FERRARI,
    constructorPoints: 221,
  },
  {
    year: 2003,
    season: "2002/03",
    league: UNITED,
    leaguePoints: 83,
    constructor: FERRARI,
    constructorPoints: 158,
  },
  {
    year: 2004,
    season: "2003/04",
    league: ARSENAL,
    leaguePoints: 90,
    constructor: FERRARI,
    constructorPoints: 262,
  },
  {
    year: 2005,
    season: "2004/05",
    league: CHELSEA,
    leaguePoints: 95,
    constructor: RENAULT,
    constructorPoints: 191,
  },
  {
    year: 2006,
    season: "2005/06",
    league: CHELSEA,
    leaguePoints: 91,
    constructor: RENAULT,
    constructorPoints: 206,
  },
  {
    year: 2007,
    season: "2006/07",
    league: UNITED,
    leaguePoints: 89,
    constructor: FERRARI,
    constructorPoints: 204,
  },
  {
    year: 2008,
    season: "2007/08",
    league: UNITED,
    leaguePoints: 87,
    constructor: FERRARI,
    constructorPoints: 172,
  },
];

const seasons = champions.flatMap<Season>((row) => {
  const seasonFolder = `${row.year - 1}-${String(row.year).slice(-2)}`;
  const archiveFolder = row.year <= 2000 ? "archive/1990s/" : "";
  return [
    {
      id: `${PREMIER_LEAGUE}:${seasonFolder}`,
      competition: PREMIER_LEAGUE,
      season: row.season,
      comparisonYear: row.year,
      classification: "top_flight_league",
      status: "complete",
      winnerId: row.league,
      winnerPoints: row.leaguePoints,
      evidence: [
        {
          sourceId: "premier-league",
          url: leagueChampions,
          locator: `Premier League champions, ${row.season}`,
        },
        {
          sourceId: "openfootball",
          url: `${footballArchive}/${archiveFolder}${seasonFolder}/1-premierleague.txt`,
          locator: `${row.season} full-time results used to compute final points`,
        },
      ],
    },
    {
      id: `${FORMULA_ONE}:${row.year}`,
      competition: FORMULA_ONE,
      season: row.year,
      comparisonYear: row.year,
      classification: "f1_constructors",
      status: "complete",
      winnerId: row.constructor,
      winnerPoints: row.constructorPoints,
      evidence: [
        {
          sourceId: "formula-one",
          url: `${f1Results}/${row.year}/team`,
          locator: `${row.year} teams’ standings, position 1`,
        },
        {
          sourceId: "f1db",
          url: `${f1Archive}/src/data/seasons/${row.year}/constructor-standings.yml#L1-L4`,
          locator: `${row.year} constructor-standings.yml, position 1`,
        },
      ],
    },
  ];
});

const coverage: readonly Coverage[] = [
  {
    competition: PREMIER_LEAGUE,
    season: "1998/99",
    recordType: "match",
    dateLocal,
    status: "fixture",
    expectedCount: 1,
    scope: "Selected Manchester United match on 16 May 1999",
  },
  {
    competition: FORMULA_ONE,
    season: 1999,
    recordType: "race",
    dateLocal,
    status: "fixture",
    expectedCount: 1,
    scope: "Selected Monaco main race on 16 May 1999, positions 1 and 2",
  },
  ...seasons.map<Coverage>(({ competition, season }) => ({
    competition,
    season,
    recordType: "season_winner",
    status: "complete",
    expectedCount: 1,
    scope:
      competition === PREMIER_LEAGUE
        ? "League champion"
        : "Constructors’ champion",
  })),
];

const monaco = `${f1Archive}/src/data/seasons/1999/races/04-monaco`;

export const fixture: FixtureBundle = {
  schemaVersion: 1,
  cutoff,
  sources,
  coverage,
  entities,
  matches: [
    {
      id: `${PREMIER_LEAGUE}:1998-99:manchester-united:tottenham-hotspur`,
      competition: PREMIER_LEAGUE,
      season: "1998/99",
      round: 38,
      dateLocal,
      status: "finished",
      venue: "Old Trafford",
      homeId: UNITED,
      awayId: TOTTENHAM,
      homeGoals: 2,
      awayGoals: 1,
      evidence: [
        {
          sourceId: "openfootball",
          url: `${footballArchive}/archive/1990s/1998-99/1-premierleague.txt#L633`,
          locator: "Matchday 38, Manchester United vs Tottenham Hotspur",
        },
        {
          sourceId: "premier-league",
          url: "https://www.premierleague.com/en/news/59010",
          locator:
            "1998/99 Season Review, title on the final day at Old Trafford",
        },
      ],
    },
  ],
  races: [
    {
      id: "f1:race:634",
      sourceRaceId: 634,
      competition: FORMULA_ONE,
      season: 1999,
      round: 4,
      dateLocal,
      session: "main_race",
      status: "held",
      grandPrixId: MONACO,
      circuitId: CIRCUIT,
      classifications: [
        {
          rank: 1,
          status: "classified",
          driverId: SCHUMACHER,
          constructorId: FERRARI,
          engineId: FERRARI_ENGINE,
          points: 10,
        },
        {
          rank: 2,
          status: "classified",
          driverId: IRVINE,
          constructorId: FERRARI,
          engineId: FERRARI_ENGINE,
          points: 6,
        },
      ],
      evidence: [
        {
          sourceId: "formula-one",
          url: `${f1Results}/1999/races/690/monaco/race-result`,
          locator: "Monaco race classification, positions 1 and 2",
        },
        {
          sourceId: "f1db",
          url: `${monaco}/race.yml#L1-L7`,
          locator: "Race 634, Monaco, 16 May 1999",
        },
        {
          sourceId: "f1db",
          url: `${monaco}/race-results.yml#L1-L26`,
          locator: "Position rows 1 and 2 and their constructor IDs",
        },
      ],
    },
  ],
  seasons,
};
