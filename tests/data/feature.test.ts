import assert from "node:assert/strict";
import test from "node:test";
import {
  leaders,
  waitPeriods,
  waitingYears,
} from "../../src/content/feature.ts";

test("the historical waits use explicit and equal year-label calculations", () => {
  assert.deepEqual(waitPeriods.map(waitingYears), [26, 21, 16, 13, 19, 18]);
  assert.equal(waitPeriods.filter((period) => !period.ended).length, 3);
  assert.ok(
    waitPeriods
      .filter((period) => !period.ended)
      .every(({ end }) => end === 2026),
  );
  assert.equal(
    new Set(
      waitPeriods.map(
        ({ sport, label, ended }) => `${sport}:${label}:${ended}`,
      ),
    ).size,
    6,
  );
});

test("leadership milestones fall within the cited periods", () => {
  for (const leader of leaders) {
    assert.ok(leader.end > leader.start);
    assert.ok(
      leader.titles.every(
        ({ year }) => year >= leader.start && year <= leader.end,
      ),
    );
  }
  assert.equal(leaders[0].titles[0].year - leaders[0].start, 7);
  assert.equal(leaders[1].titles[0].year - leaders[1].start, 6);
});
