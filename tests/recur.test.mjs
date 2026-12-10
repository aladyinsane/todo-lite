// Checks the recurrence rules in tasks.html against dates worked out by hand from a calendar.
// Run: node --test tests
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../tasks.html", import.meta.url), "utf8");
const block = html.match(/\/\/ ==RECUR START==[\s\S]*?\/\/ ==RECUR END==/)[0];
const Recur = new Function(block + "\nreturn Recur;")();

// Due dates of the first `count` tasks in a series, starting from `from` (as if each is completed on its due date).
function series(rule, from, count) {
  const r = { ...rule };
  r.start = from;
  const first = Recur.firstOnOrAfter(r, from);
  r.start = first;
  const out = [first];
  let due = first;
  for (let i = 1; i < count; i++) {
    r.occurrence = i;
    due = Recur.next(r, due, due);
    if (!due) break;
    out.push(due);
  }
  return out;
}

// Calendar facts used below: 2026-12-10 is a Thursday. 2027-01-01 is a Friday.
const cases = [
  ["every 3 days", { freq: "daily", interval: 3 }, "2026-12-10", ["2026-12-10", "2026-12-13", "2026-12-16", "2026-12-19"]],
  ["every weekday", { freq: "daily", weekdays: true }, "2026-12-11", ["2026-12-11", "2026-12-14", "2026-12-15", "2026-12-16"]],
  ["every week on Mon, Thu", { freq: "weekly", interval: 1, days: [1, 4] }, "2026-12-10", ["2026-12-10", "2026-12-14", "2026-12-17", "2026-12-21"]],
  ["every 2 weeks on Fri", { freq: "weekly", interval: 2, days: [5] }, "2026-12-10", ["2026-12-11", "2026-12-25", "2027-01-08", "2027-01-22"]],
  ["every 2 weeks on Mon, Fri, starting Thu", { freq: "weekly", interval: 2, days: [1, 5] }, "2026-12-10", ["2026-12-11", "2026-12-21", "2026-12-25", "2027-01-04"]],
  ["monthly on day 31", { freq: "monthly", interval: 1, by: "day", day: 31 }, "2026-12-10", ["2026-12-31", "2027-01-31", "2027-02-28", "2027-03-31"]],
  ["every 3 months on day 15", { freq: "monthly", interval: 3, by: "day", day: 15 }, "2026-12-10", ["2026-12-15", "2027-03-15", "2027-06-15", "2027-09-15"]],
  ["monthly, second Tuesday", { freq: "monthly", interval: 1, by: "nth", nth: 2, kind: "2" }, "2026-12-10", ["2027-01-12", "2027-02-09", "2027-03-09", "2027-04-13"]],
  ["monthly, last weekday", { freq: "monthly", interval: 1, by: "nth", nth: -1, kind: "weekday" }, "2026-12-10", ["2026-12-31", "2027-01-29", "2027-02-26", "2027-03-31"]],
  ["monthly, first weekend day", { freq: "monthly", interval: 1, by: "nth", nth: 1, kind: "weekend" }, "2026-12-10", ["2027-01-02", "2027-02-06", "2027-03-06", "2027-04-03"]],
  ["monthly, last day", { freq: "monthly", interval: 1, by: "nth", nth: -1, kind: "day" }, "2026-12-10", ["2026-12-31", "2027-01-31", "2027-02-28", "2027-03-31"]],
  ["yearly on March 15", { freq: "yearly", interval: 1, by: "day", day: 15, month: 2 }, "2026-12-10", ["2027-03-15", "2028-03-15", "2029-03-15"]],
  ["yearly, fourth Thursday of November", { freq: "yearly", interval: 1, by: "nth", nth: 4, kind: "4", month: 10 }, "2026-12-10", ["2027-11-25", "2028-11-23", "2029-11-22"]],
  // The first date is the first day that fits; "every N" counts from there (found by qa-peer).
  ["every 2 years, first Monday of September, set in December", { freq: "yearly", interval: 2, by: "nth", nth: 1, kind: "1", month: 8 }, "2026-12-10", ["2027-09-06", "2029-09-03"]],
  ["every 2 weeks on Tue, set on a Saturday", { freq: "weekly", interval: 2, days: [2] }, "2026-12-12", ["2026-12-15", "2026-12-29", "2027-01-12"]],
  ["every 3 months on day 15, set on the 20th", { freq: "monthly", interval: 3, by: "day", day: 15 }, "2026-12-20", ["2027-01-15", "2027-04-15", "2027-07-15"]],
  ["yearly on Feb 29 (leap day)", { freq: "yearly", interval: 1, by: "day", day: 29, month: 1 }, "2026-12-10", ["2027-02-28", "2028-02-29", "2029-02-28"]],
];

for (const [name, rule, from, expected] of cases) {
  test(name, () => assert.deepEqual(series(rule, from, expected.length), expected));
}

test("after completion: 2 weeks after the day it is done, not the due date", () => {
  const r = { freq: "weekly", interval: 2, mode: "afterDone", start: "2026-12-10" };
  assert.equal(Recur.next(r, "2026-12-10", "2026-12-15"), "2026-12-29");
});

test("after completion: 1 month after Jan 31 is Feb 28", () => {
  const r = { freq: "monthly", interval: 1, mode: "afterDone", start: "2027-01-31" };
  assert.equal(Recur.next(r, "2027-01-31", "2027-01-31"), "2027-02-28");
});

test("fixed schedule: completing late keeps the schedule", () => {
  const r = { freq: "weekly", interval: 1, days: [1], start: "2026-12-14" };
  assert.equal(Recur.next(r, "2026-12-14", "2026-12-18"), "2026-12-21");
});

test("end after 3 times: the third task makes no fourth", () => {
  assert.deepEqual(series({ freq: "daily", interval: 1, end: { type: "count", count: 3 } }, "2026-12-10", 5),
    ["2026-12-10", "2026-12-11", "2026-12-12"]);
});

test("end by a date: nothing after it", () => {
  assert.deepEqual(series({ freq: "weekly", interval: 1, days: [4], end: { type: "date", date: "2026-12-24" } }, "2026-12-10", 5),
    ["2026-12-10", "2026-12-17", "2026-12-24"]);
});

test("descriptions", () => {
  assert.equal(Recur.describe({ freq: "weekly", interval: 2, days: [5, 1] }), "Every 2 weeks on Mon, Fri");
  assert.equal(Recur.describe({ freq: "monthly", interval: 1, by: "nth", nth: 2, kind: "2" }), "Every month on the second Tuesday");
  assert.equal(Recur.describe({ freq: "yearly", interval: 1, by: "day", day: 15, month: 2 }), "Every year on March 15");
  assert.equal(Recur.describe({ freq: "daily", interval: 3, mode: "afterDone" }), "3 days after each one is completed");
});
