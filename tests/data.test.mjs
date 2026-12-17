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
const { archiveYear, listIdOrFirst, stepLines, taskLines } = new Function(block + "\nreturn { archiveYear, listIdOrFirst, stepLines, taskLines };")();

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

test("steps: one per line, markers and blank lines dropped", () => {
  const pasted = "First step: email Sam\r\n\r\n- Pull the totals\n* Draft the chart\n• Check with Lee\n1. Send it\n2) Book a review\n- [ ] Close the loop\n   \n";
  assert.deepEqual(stepLines(pasted), [
    "First step: email Sam", "Pull the totals", "Draft the chart", "Check with Lee",
    "Send it", "Book a review", "Close the loop",
  ]);
});

test("steps: numbers and dashes inside a title are kept", () => {
  assert.deepEqual(stepLines("1.5 hours of review\n-5 degrees check\n2026 budget"), [
    "1.5 hours of review", "-5 degrees check", "2026 budget",
  ]);
});

test("steps: a line that is only a marker is skipped", () => {
  assert.deepEqual(stepLines("Call Dana\n-\n*\n1.\n- [ ]\n[ ]\n\t- x"), ["Call Dana", "x"]);
});

test("steps: one line stays one step, empty text gives none", () => {
  assert.deepEqual(stepLines("Call Dana"), ["Call Dana"]);
  assert.deepEqual(stepLines("\n  \n"), []);
});

test("tasks: a line with no dash is a task, dash lines below it are its steps", () => {
  const pasted = "Send Dana the Q1 numbers (by Fri)\r\nDraft the intake dashboard for Sam\r\n- List the 5 measures\r\n- Ask Sam which source\r\n\r\n- Sketch the layout\r\n-\r\nCall Lee";
  assert.deepEqual(taskLines(pasted), [
    { title: "Send Dana the Q1 numbers (by Fri)", steps: [] },
    { title: "Draft the intake dashboard for Sam", steps: ["List the 5 measures", "Ask Sam which source", "Sketch the layout"] },
    { title: "Call Lee", steps: [] },
  ]);
});

test("tasks: a list of bullets is all tasks; indented bullets under one are steps", () => {
  assert.deepEqual(taskLines("- Email Sam\n- Book room"), [
    { title: "Email Sam", steps: [] }, { title: "Book room", steps: [] },
  ]);
  assert.deepEqual(taskLines("1. Plan offsite\n   - Pick a date\n\t* Book room\n2. Email Sam"), [
    { title: "Plan offsite", steps: ["Pick a date", "Book room"] },
    { title: "Email Sam", steps: [] },
  ]);
});

test("tasks: titles that start with numbers or dashes stay tasks", () => {
  assert.deepEqual(taskLines("2026 budget\n-5 degrees check\n1.5 hours of review"), [
    { title: "2026 budget", steps: [] }, { title: "-5 degrees check", steps: [] }, { title: "1.5 hours of review", steps: [] },
  ]);
});
