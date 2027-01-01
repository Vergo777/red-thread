export const UNITED = "football:club:manchester-united";
export const FERRARI = "f1:constructor:ferrari";
export const PREMIER_LEAGUE = "premier-league";
export const FORMULA_ONE = "formula-one";
export const FIRST_YEAR = 1999;
export const LAST_YEAR = 2008;

export interface EvidenceRef {
  readonly sourceId: string;
  readonly url: string;
  readonly locator: string;
}

export interface Source {
  readonly id: string;
  readonly publisher: string;
  readonly title: string;
  readonly url: string;
  readonly role: "dataset" | "fact_reference";
  readonly rights: string;
  readonly licenseUrl?: string;
  readonly revision?: string;
  readonly retrievedDate: string;
  readonly transformation: string;
}

type EntityType =
  "club" | "circuit" | "constructor" | "driver" | "engine" | "grand-prix";

export interface Entity {
  readonly id: string;
  readonly label: string;
  readonly sport: "football" | "f1";
  readonly type: EntityType;
  readonly aliases: readonly string[];
}

export interface FootballMatch {
  readonly id: string;
  readonly competition: typeof PREMIER_LEAGUE;
  readonly season: string;
  readonly round: number;
  readonly dateLocal: string;
  readonly status: "finished";
  readonly venue: string;
  readonly homeId: string;
  readonly awayId: string;
  readonly homeGoals: number;
  readonly awayGoals: number;
  readonly evidence: readonly EvidenceRef[];
}

interface Classification {
  readonly rank: number;
  readonly status: "classified";
  readonly driverId: string;
  readonly constructorId: string;
  readonly engineId: string;
  readonly points: number;
}

export interface Race {
  readonly id: string;
  readonly sourceRaceId: number;
  readonly competition: typeof FORMULA_ONE;
  readonly season: number;
  readonly round: number;
  readonly dateLocal: string;
  readonly session: "main_race";
  readonly status: "held";
  readonly grandPrixId: string;
  readonly circuitId: string;
  readonly classifications: readonly Classification[];
  readonly evidence: readonly EvidenceRef[];
}

interface SeasonBase {
  readonly id: string;
  readonly comparisonYear: number;
  readonly status: "complete";
  readonly winnerId: string;
  readonly winnerPoints: number;
  readonly evidence: readonly EvidenceRef[];
}

export type Season = SeasonBase &
  (
    | {
        readonly competition: typeof PREMIER_LEAGUE;
        readonly season: string;
        readonly classification: "top_flight_league";
      }
    | {
        readonly competition: typeof FORMULA_ONE;
        readonly season: number;
        readonly classification: "f1_constructors";
      }
  );

interface CoverageBase {
  readonly expectedCount: number;
  readonly scope: string;
}

export type Coverage = CoverageBase &
  (
    | {
        readonly competition: typeof PREMIER_LEAGUE;
        readonly season: string;
        readonly recordType: "match";
        readonly dateLocal: string;
        readonly status: "fixture";
      }
    | {
        readonly competition: typeof FORMULA_ONE;
        readonly season: number;
        readonly recordType: "race";
        readonly dateLocal: string;
        readonly status: "fixture";
      }
    | {
        readonly competition: Season["competition"];
        readonly season: Season["season"];
        readonly recordType: "season_winner";
        readonly status: "complete";
      }
  );

export interface FixtureBundle {
  readonly schemaVersion: 1;
  readonly cutoff: string;
  readonly sources: readonly Source[];
  readonly coverage: readonly Coverage[];
  readonly entities: readonly Entity[];
  readonly matches: readonly FootballMatch[];
  readonly races: readonly Race[];
  readonly seasons: readonly Season[];
}
