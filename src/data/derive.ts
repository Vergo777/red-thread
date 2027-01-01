import { FERRARI, FIRST_YEAR, LAST_YEAR, UNITED } from "./contract.ts";
import type { Entity, FixtureBundle, FootballMatch, Race } from "./contract.ts";

const SAME_DAY_RULE = "same-day-v1";
const TITLE_YEAR_RULE = "shared-title-year-v1";

export function resolveEntity(
  entities: readonly Entity[],
  name: string,
  sport: Entity["sport"],
  type: Entity["type"],
) {
  const input = name.trim().toLowerCase();
  return entities.find(
    (entity) =>
      entity.sport === sport &&
      entity.type === type &&
      [entity.label, ...entity.aliases].some(
        (alias) => alias.toLowerCase() === input,
      ),
  );
}

function indexEntities(entities: FixtureBundle["entities"]) {
  const index = new Map(entities.map((entity) => [entity.id, entity]));
  return (id: string): Entity => {
    const entity = index.get(id);
    if (!entity) throw new Error(`Unknown entity ${id}`);
    return entity;
  };
}

function unitedWonMatch(match: FootballMatch) {
  return (
    (match.homeId === UNITED && match.homeGoals > match.awayGoals) ||
    (match.awayId === UNITED && match.awayGoals > match.homeGoals)
  );
}

function ferrariPlaced(race: Race, rank: number) {
  return race.classifications.some(
    (row) => row.rank === rank && row.constructorId === FERRARI,
  );
}

// Only held main races and finished United league matches enter this build-time join.
export function deriveSharedDates(bundle: FixtureBundle) {
  const entity = indexEntities(bundle.entities);
  const racesByDate = new Map<string, Race[]>();
  for (const race of bundle.races) {
    const racesOnDate = racesByDate.get(race.dateLocal) ?? [];
    racesOnDate.push(race);
    racesByDate.set(race.dateLocal, racesOnDate);
  }

  return bundle.matches
    .flatMap((match) =>
      (racesByDate.get(match.dateLocal) ?? []).map((race) => ({
        id: `same-day:${match.id}:${race.id}`,
        type: "same_day" as const,
        precision: "day" as const,
        ruleVersion: SAME_DAY_RULE,
        explanation:
          "The finished Premier League match and held Formula 1 main race share the same venue-local calendar date.",
        dateLocal: match.dateLocal,
        evidence: [...match.evidence, ...race.evidence],
        bothWon: unitedWonMatch(match) && ferrariPlaced(race, 1),
        ferrariOneTwo: ferrariPlaced(race, 1) && ferrariPlaced(race, 2),
        match: {
          ...match,
          home: entity(match.homeId),
          away: entity(match.awayId),
        },
        race: {
          ...race,
          grandPrix: entity(race.grandPrixId),
          circuit: entity(race.circuitId),
          classifications: race.classifications.map((row) => ({
            ...row,
            driver: entity(row.driverId),
            constructor: entity(row.constructorId),
            engine: entity(row.engineId),
          })),
        },
      })),
    )
    .sort(
      (left, right) =>
        left.dateLocal.localeCompare(right.dateLocal) ||
        left.id.localeCompare(right.id),
    );
}

export function deriveTitleRows(bundle: FixtureBundle) {
  const entity = indexEntities(bundle.entities);
  const leagueByYear = new Map(
    bundle.seasons
      .filter((row) => row.classification === "top_flight_league")
      .map((row) => [row.comparisonYear, row]),
  );
  const constructorsByYear = new Map(
    bundle.seasons
      .filter((row) => row.classification === "f1_constructors")
      .map((row) => [row.comparisonYear, row]),
  );

  return Array.from({ length: LAST_YEAR - FIRST_YEAR + 1 }, (_, offset) => {
    const year = FIRST_YEAR + offset;
    const football = leagueByYear.get(year);
    const constructors = constructorsByYear.get(year);
    if (!football || !constructors)
      throw new Error(`Missing champion for comparison year ${year}`);
    const unitedWon = football.winnerId === UNITED;
    const ferrariWon = constructors.winnerId === FERRARI;
    return {
      year,
      precision: "year" as const,
      ruleVersion: TITLE_YEAR_RULE,
      footballSeason: football.season,
      footballWinner: entity(football.winnerId),
      footballWinnerPoints: football.winnerPoints,
      footballEvidence: football.evidence,
      constructorsWinner: entity(constructors.winnerId),
      constructorsWinnerPoints: constructors.winnerPoints,
      constructorsEvidence: constructors.evidence,
      footballRecordId: football.id,
      constructorsRecordId: constructors.id,
      unitedWon,
      ferrariWon,
      shared: unitedWon && ferrariWon,
    };
  });
}
