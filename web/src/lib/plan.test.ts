import assert from "node:assert/strict";
import { test } from "node:test";
import {
  dateOfDay,
  endOfDayWib,
  formatDate,
  formatTimeWib,
  phaseState,
  planStatus,
} from "./plan.ts";

const si = new Date("2027-02-24T14:59:00+01:00");

test("converts a Swedish deadline to WIB", () => {
  assert.equal(formatDate(si), "24 Februari 2027");
  assert.equal(formatTimeWib(si), "20.59 WIB");
});

test("counts calendar days in WIB", () => {
  const status = planStatus(si, new Date("2026-12-25T12:00:00+07:00"));
  assert.deepEqual(status, { state: "running", daysLeft: 61, day: 27 });
});

test("uses the Indonesian date just after midnight WIB", () => {
  const status = planStatus(si, new Date("2026-12-25T17:30:00Z"));
  assert.equal(status.state === "running" && status.daysLeft, 60);
});

test("waits when more than 87 days remain", () => {
  const status = planStatus(si, new Date("2026-11-01T12:00:00+07:00"));
  assert.deepEqual(status, { state: "waiting", daysLeft: 115, startsIn: 28 });
  assert.equal(formatDate(dateOfDay(si, 1)), "29 November 2026");
});

test("treats the deadline date as day 88", () => {
  const status = planStatus(si, new Date("2027-02-24T09:00:00+07:00"));
  assert.deepEqual(status, { state: "running", daysLeft: 0, day: 88 });
});

test("closes one minute after the deadline", () => {
  const status = planStatus(si, new Date(si.getTime() + 60_000));
  assert.deepEqual(status, { state: "closed" });
});

test("marks earlier phases as late", () => {
  const phase = { id: "a", title: "A", from: 1, to: 14, tasks: [] };
  assert.equal(
    phaseState(phase, { state: "running", daysLeft: 61, day: 27 }),
    "late",
  );
});

test("accepts real dates only", () => {
  assert.equal(endOfDayWib("2027-02-30"), null);
  assert.equal(endOfDayWib("besok"), null);
  assert.equal(formatTimeWib(endOfDayWib("2027-03-01")!), "23.59 WIB");
});
