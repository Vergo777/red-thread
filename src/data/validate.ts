import {
  FIRST_YEAR,
  FORMULA_ONE,
  LAST_YEAR,
  PREMIER_LEAGUE,
  UNITED,
} from "./contract.ts";
import type {
  Coverage,
  Entity,
  EvidenceRef,
  FixtureBundle,
} from "./contract.ts";

function check(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(`Invalid editorial data: ${message}`);
}

function isCalendarDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const timestamp = Date.parse(`${value}T00:00:00Z`);
  return (
    Number.isFinite(timestamp) &&
    new Date(timestamp).toISOString().slice(0, 10) === value
  );
}

function isPublicUrl(value: string): boolean {
  const url = URL.parse(value);
  return url?.protocol === "https:" && !url.username && !url.password;
}

function isCount(value: number): boolean {
  return Number.isSafeInteger(value) && value >= 0;
}

function unique(values: readonly unknown[], context: string) {
  check(new Set(values).size === values.length, `duplicate ${context}`);
}

function nameKey(entity: Entity, name: string) {
  return `${entity.sport}:${entity.type}:${name.trim().toLowerCase()}`;
}

function leagueSeasonKey(year: number): string {
  return `${year - 1}/${String(year).slice(-2)}`;
}

export function coverageKey(
  competition: Coverage["competition"],
  recordType: Coverage["recordType"],
  season: Coverage["season"],
  dateLocal?: string,
) {
  return [competition, recordType, season, dateLocal].join(":");
}

export function validateFixture(bundle: FixtureBundle) {
  check(bundle.schemaVersion === 1, "unsupported schema version");
  check(isCalendarDate(bundle.cutoff), "invalid cutoff");
  unique(
    bundle.sources.map(({ id }) => id),
    "source ID",
  );
  unique(
    bundle.entities.map(({ id }) => id),
    "entity ID",
  );
  unique(
    [...bundle.matches, ...bundle.races, ...bundle.seasons].map(({ id }) => id),
    "record ID",
  );

  const sourceIds = new Set(bundle.sources.map(({ id }) => id));
  function checkEvidence(evidence: readonly EvidenceRef[], id: string) {
    check(evidence.length > 0, `${id} has no evidence`);
    for (const ref of evidence) {
      check(
        sourceIds.has(ref.sourceId),
        `${id} refers to unknown source ${ref.sourceId}`,
      );
      check(
        ref.locator.trim() && isPublicUrl(ref.url),
        `${id} has invalid evidence`,
      );
    }
  }

  for (const source of bundle.sources) {
    const {
      id,
      url,
      rights,
      publisher,
      title,
      role,
      revision,
      licenseUrl,
      retrievedDate,
      transformation,
    } = source;
    check(
      isPublicUrl(url) &&
        rights.trim() &&
        publisher.trim() &&
        title.trim() &&
        transformation.trim(),
      `${id} has incomplete source metadata`,
    );
    check(
      isCalendarDate(retrievedDate) && retrievedDate <= bundle.cutoff,
      `${id} has invalid retrieval date`,
    );
    check(
      role === "dataset" || role === "fact_reference",
      `${id} has invalid source role`,
    );
    if (role === "dataset") {
      check(
        revision && licenseUrl && isPublicUrl(licenseUrl),
        `${id} needs a pinned revision and licence`,
      );
    }
  }

  const entities = new Map(
    bundle.entities.map((entity) => [entity.id, entity]),
  );
  unique(
    bundle.entities.flatMap((entity) =>
      [entity.label, ...entity.aliases].map((name) => nameKey(entity, name)),
    ),
    "scoped entity name",
  );
  for (const { id, sport, type, label, aliases } of bundle.entities) {
    check(
      id.startsWith(`${sport}:${type}:`) && /^[a-z]+[a-z0-9:-]+$/.test(id),
      `${id} has invalid entity namespace`,
    );
    check(
      [label, ...aliases].every((name) => name.trim()),
      `${id} has an empty name`,
    );
  }

  function checkEntity(id: string, type: Entity["type"]) {
    const entity = entities.get(id);
    const sport = type === "club" ? "football" : "f1";
    check(
      entity?.sport === sport && entity.type === type,
      `${id} must reference a known ${sport} ${type}`,
    );
  }

  for (const match of bundle.matches) {
    const {
      id,
      competition,
      season,
      dateLocal,
      status,
      round,
      homeId,
      awayId,
      homeGoals,
      awayGoals,
      venue,
      evidence,
    } = match;
    const year = Number(dateLocal.slice(0, 4));
    const seasonEnd = Number(season.slice(0, 4)) + 1;
    check(
      isCalendarDate(dateLocal) && dateLocal <= bundle.cutoff,
      `${id} has an invalid local date`,
    );
    check(
      season === leagueSeasonKey(seasonEnd) &&
        (year === seasonEnd || year === seasonEnd - 1),
      `${id} has an inconsistent football season`,
    );
    check(
      competition === PREMIER_LEAGUE && status === "finished" && venue.trim(),
      `${id} must be a finished league match with a venue`,
    );
    check(
      isCount(round) && round > 0 && isCount(homeGoals) && isCount(awayGoals),
      `${id} has an invalid result or round`,
    );
    checkEntity(homeId, "club");
    checkEntity(awayId, "club");
    check(
      homeId !== awayId && [homeId, awayId].includes(UNITED),
      `${id} must involve United and one distinct opponent`,
    );
    check(
      id ===
        `${competition}:${season.replace("/", "-")}:${homeId.split(":").at(-1)}:${awayId.split(":").at(-1)}`,
      `${id} has a noncanonical match ID`,
    );
    checkEvidence(evidence, id);
  }

  for (const race of bundle.races) {
    const {
      id,
      sourceRaceId,
      competition,
      season,
      dateLocal,
      session,
      status,
      round,
      grandPrixId,
      circuitId,
      classifications,
      evidence,
    } = race;
    check(
      isCalendarDate(dateLocal) &&
        dateLocal <= bundle.cutoff &&
        Number(dateLocal.slice(0, 4)) === season,
      `${id} has an invalid or inconsistent local date`,
    );
    check(
      competition === FORMULA_ONE &&
        session === "main_race" &&
        status === "held",
      `${id} must be a held main race`,
    );
    check(
      isCount(sourceRaceId) &&
        sourceRaceId > 0 &&
        id === `f1:race:${sourceRaceId}`,
      `${id} has a noncanonical race ID`,
    );
    check(isCount(round) && round > 0, `${id} has an invalid round`);
    checkEntity(grandPrixId, "grand-prix");
    checkEntity(circuitId, "circuit");
    check(
      classifications.length === 2 &&
        classifications.every(({ rank }, index) => rank === index + 1),
      `${id} must contain one classification each for P1 and P2`,
    );
    unique(
      classifications.map(({ driverId }) => driverId),
      `driver in ${id}`,
    );
    for (const row of classifications) {
      check(
        row.status === "classified" && isCount(row.points),
        `${id} has an invalid classification result`,
      );
      checkEntity(row.driverId, "driver");
      checkEntity(row.constructorId, "constructor");
      checkEntity(row.engineId, "engine");
    }
    checkEvidence(evidence, id);
  }

  const expectedSeasonKeys = new Set<string>();
  for (let year = FIRST_YEAR; year <= LAST_YEAR; year++) {
    expectedSeasonKeys.add(
      coverageKey(PREMIER_LEAGUE, "season_winner", leagueSeasonKey(year)),
    );
    expectedSeasonKeys.add(coverageKey(FORMULA_ONE, "season_winner", year));
  }
  for (const row of bundle.seasons) {
    const {
      id,
      status,
      comparisonYear,
      competition,
      classification,
      season,
      winnerId,
      winnerPoints,
      evidence,
    } = row;
    const isFootball = competition === PREMIER_LEAGUE;
    check(
      status === "complete" && isCount(winnerPoints) && winnerPoints > 0,
      `${id} has an incomplete or invalid season winner`,
    );
    check(
      classification === (isFootball ? "top_flight_league" : "f1_constructors"),
      `${id} has the wrong title classification`,
    );
    check(
      season ===
        (isFootball ? leagueSeasonKey(comparisonYear) : comparisonYear),
      `${id} has an inconsistent comparison year`,
    );
    check(
      id === `${competition}:${String(season).replace("/", "-")}`,
      `${id} has a noncanonical season ID`,
    );
    check(
      expectedSeasonKeys.delete(
        coverageKey(competition, "season_winner", season),
      ),
      `${id} has duplicate or out-of-scope title coverage`,
    );
    checkEntity(winnerId, isFootball ? "club" : "constructor");
    checkEvidence(evidence, id);
  }
  check(expectedSeasonKeys.size === 0, "missing season winner coverage");

  const recordScopes = [
    ...bundle.matches.map(({ competition, season, dateLocal }) =>
      coverageKey(competition, "match", season, dateLocal),
    ),
    ...bundle.races.map(({ competition, season, dateLocal }) =>
      coverageKey(competition, "race", season, dateLocal),
    ),
    ...bundle.seasons.map(({ competition, season }) =>
      coverageKey(competition, "season_winner", season),
    ),
  ];
  const recordedScopes = new Map<string, number>();
  for (const key of recordScopes) {
    recordedScopes.set(key, (recordedScopes.get(key) ?? 0) + 1);
  }
  for (const scope of bundle.coverage) {
    const { competition, recordType, season, status, expectedCount } = scope;
    const dateLocal = "dateLocal" in scope ? scope.dateLocal : undefined;
    const key = coverageKey(competition, recordType, season, dateLocal);
    check(
      status === (recordType === "season_winner" ? "complete" : "fixture") &&
        scope.scope.trim(),
      `invalid coverage scope ${key}`,
    );
    check(
      recordedScopes.get(key) === expectedCount,
      `coverage count differs for ${key}`,
    );
    recordedScopes.delete(key);
  }
  check(
    recordedScopes.size === 0,
    "records have no matching coverage declaration",
  );
}
