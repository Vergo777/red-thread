import type { Coverage } from "./contract.ts";
import { deriveSharedDates, deriveTitleRows } from "./derive.ts";
import { fixture } from "./fixture.ts";
import { coverageKey, validateFixture } from "./validate.ts";

export type { Coverage, Entity, EvidenceRef, Source } from "./contract.ts";

validateFixture(fixture);
const sharedDates = deriveSharedDates(fixture);
const [sharedDate] = sharedDates;
if (sharedDates.length !== 1 || !sharedDate) {
  throw new Error("Phase 1 requires one reviewed same-date event pair");
}

export { sharedDate };
export const titleRows = deriveTitleRows(fixture);
export const { schemaVersion, cutoff, sources, coverage } = fixture;
export const connections = [
  sharedDate,
  ...titleRows
    .filter(({ shared }) => shared)
    .map((row) => ({
      id: `shared-title-year:${row.year}`,
      type: "shared_title_year" as const,
      precision: row.precision,
      ruleVersion: row.ruleVersion,
      year: row.year,
      recordIds: [row.footballRecordId, row.constructorsRecordId],
      evidence: [...row.footballEvidence, ...row.constructorsEvidence],
      explanation:
        "The Premier League season ending in this year and the Formula 1 constructors’ championship held in this calendar year both ended in titles for the featured teams.",
    })),
];

export function getCoverage(
  competition: Coverage["competition"],
  recordType: Coverage["recordType"],
  season: Coverage["season"],
  dateLocal?: string,
) {
  const requested = coverageKey(competition, recordType, season, dateLocal);
  return coverage.find(
    (scope) =>
      coverageKey(
        scope.competition,
        scope.recordType,
        scope.season,
        "dateLocal" in scope ? scope.dateLocal : undefined,
      ) === requested,
  );
}
