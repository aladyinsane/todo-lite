// Checks the archive year and the list a task goes in, from tasks.html.
// Run: node --test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// A time zone behind UTC, where a task done late on 31 Dec has a UTC time in the next year.
// Set before any date is made; each test file runs in its own process.
process.env.TZ = "America/New_York";

const html = readFileSync(new URL("../tasks.html", import.meta.url), "utf8");
const block = html.match(/\/\/ ==DATA START==[\s\S]*?\/\/ ==DATA END==/)[0];
const { archiveYear, listIdOrFirst } = new Function(block + "\nreturn { archiveYear, listIdOrFirst };")();

test("the time zone is set (else the archive tests below prove nothing)", () => {
  assert.equal(new Date("2027-01-01T03:00:00.000Z").getFullYear(), 2026);
});

test("archive year: done at 10 pm on 31 Dec in New York stays in that year", () => {
  // 2026-12-31 22:00 in New York is 2027-01-01 03:00 UTC, which the old code put in archive-2027.
  assert.equal(archiveYear("2027-01-01T03:00:00.000Z"), "2026");
});

test("archive year: done at 0:30 on 1 Jan in New York goes to the new year", () => {
  assert.equal(archiveYear("2027-01-01T05:30:00.000Z"), "2027");
});

test("archive year: a hand-edited date with no time keeps its own year", () => {
  assert.equal(archiveYear("2027-01-01"), "2027");
});

const lists = [{ id: "a", name: "Tasks" }, { id: "b", name: "Work" }];

test("list: a task keeps a list that exists", () => {
  assert.equal(listIdOrFirst(lists, "b"), "b");
});

test("list: a task whose list no longer exists goes to the first list", () => {
  assert.equal(listIdOrFirst(lists, "gone"), "a");
});

test("list: a task with no list goes to the first list", () => {
  assert.equal(listIdOrFirst(lists, undefined), "a");
  assert.equal(listIdOrFirst(lists, null), "a");
});
