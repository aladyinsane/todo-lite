// Checks the one-time conversion in convert-follow-ups.html. Delete with that page.
// Run: node --test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../convert-follow-ups.html", import.meta.url), "utf8");
const block = html.match(/\/\/ ==DATA START==[\s\S]*?\/\/ ==DATA END==/)[0];
const { followUpTitle, oldFollowUps, followUpsToLines, parseTasks } = new Function(block + "\nreturn { followUpTitle, oldFollowUps, followUpsToLines, parseTasks };")();

test("the title v11 gave a follow-up: the task's name and tags, not its hours", () => {
  assert.equal(followUpTitle("Get the data from Sam (~3h) #q1"), "Follow up: Get the data from Sam #q1");
  assert.equal(followUpTitle("Re: issue #12."), "Follow up: Re: issue. #12");
  assert.equal(followUpTitle("about #q1, budget"), "Follow up: about, budget #q1");
  assert.equal(followUpTitle("#q1"), "Follow up: task #q1");
  assert.equal(followUpTitle("(~2h) #q1"), "Follow up: task #q1");
  assert.equal(followUpTitle("(~2h)"), "Follow up: task");
  assert.equal(followUpTitle("Ask #a Sam #b #a"), "Follow up: Ask Sam #a #b");
  assert.equal(followUpTitle("#a#b"), "Follow up: task #a"); // "#b" was not a tag
  assert.equal(followUpTitle("Ask #q1 #Q1"), "Follow up: Ask #q1");
  assert.equal(followUpTitle("((~2h)~1h)"), "Follow up: task");
});

test("old follow-ups: every open one on an open task becomes a line there; the rest stay as they are", () => {
  let k = 0;
  const f = (id, followUpOf, more = {}) => ({ id, followUpOf, title: "Follow up: " + id, due: "2027-01-05", done: false, steps: [], notes: "", ...more });
  const tasks = [
    { id: "a", title: "Get data (~3h) #q1", notes: "mine", steps: [], myDay: null, waiting: [{ id: "w", text: "Sam", check: "2027-01-02" }] },
    f("f1", "a", { title: "Follow up: Get data #q1", notes: "called twice", steps: [{ title: "call", done: true }, { title: "email", done: false }] }),
    f("f2", "a", { title: "Ask Kim instead", due: null, myDay: "2026-12-30", remind: "2027-01-04T09:00" }),
    f("f3", "f1"), // a follow-up of a follow-up goes on the task at the top
    f("done", "a", { done: true }), f("gone", "nope"),
    { id: "b", title: "B", done: true }, f("late", "b"),
    f("x", "y"), f("y", "x"), // a hand-made loop
    { id: "c", title: "C", notes: "" },
  ];
  const before = JSON.stringify(tasks);
  assert.deepEqual(oldFollowUps(tasks).map((o) => o.f.id + ">" + o.on.id), ["f1>a", "f2>a", "f3>a"]);
  const out = followUpsToLines(tasks, "2026-12-31", () => "n" + ++k);
  assert.equal(JSON.stringify(tasks), before); // not changed in place
  assert.deepEqual(out.map((t) => t.id), ["a", "done", "gone", "b", "late", "x", "y", "c"]);
  const a = out[0];
  assert.deepEqual(a.waiting.map((w) => [w.text, w.check]), [["Sam", "2027-01-02"], ["Follow up", "2027-01-05"], ["Ask Kim instead", "2026-12-31"], ["Follow up: f3", "2027-01-05"]]);
  assert.equal(a.notes, "mine\n[x] call\n[ ] email\ncalled twice");
  assert.equal(a.myDay, "2026-12-30"); // it was in Focus as a follow-up, so its task is now
  assert.equal(a.remind, "2027-01-04T09:00");
  assert.equal(out.at(-1), tasks.at(-1)); // other tasks are untouched
  assert.equal(oldFollowUps(out).length, 0); // nothing left to convert
});

test("a follow-up's reminder replaces a seen one; one that can't move, and any repeat, goes in the notes", () => {
  const f = (id, on, more) => ({ id, followUpOf: on, title: id, due: "2027-01-07", notes: "", ...more });
  const old = "2026-12-20T09:00", next = "2027-01-07T09:00";
  const [seen, two, repeats, unseen] = followUpsToLines([
    { id: "seen", title: "", notes: "mine", remind: old, remindSeen: old }, { id: "two", title: "", notes: "" },
    { id: "repeats", title: "", notes: "", remind: old, remindSeen: old, recurrence: { freq: "daily", interval: 1 } },
    { id: "unseen", title: "", notes: "", remind: old },
    f("a", "seen", { remind: next, recurrence: { freq: "weekly", interval: 1 } }),
    f("b", "two", { remind: next }), f("c", "two", { remind: "2027-01-08T10:30", recurrence: { freq: "monthly", interval: 2 } }),
    f("d", "repeats", { remind: next }), f("e", "unseen", { remind: next }), f("g", "seen", { remind: old, remindSeen: old }),
  ], "2026-12-31", () => "n");
  assert.equal(seen.remind, next);
  assert.notEqual(seen.remindSeen, next); // it still goes off
  assert.equal(seen.notes, "mine\nFollow-up repeated: every week"); // g's reminder was over, so it is not noted
  assert.equal(two.remind, next);
  assert.equal(two.notes, "Follow-up had a reminder: 2027-01-08 10:30\nFollow-up repeated: every 2 months");
  assert.equal(repeats.remind, old);
  assert.equal(repeats.notes, "Follow-up had a reminder: 2027-01-07 09:00");
  assert.equal(unseen.remind, old);
  assert.equal(unseen.notes, "Follow-up had a reminder: 2027-01-07 09:00");
});

test("a tasks.json that isn't as expected stops the conversion", () => {
  assert.equal(parseTasks('{"lists":[],"tasks":[{"id":"a","title":"A"}]}').tasks.length, 1);
  for (const bad of ["", "{", '{"tasks":[]}', '{"lists":[],"tasks":[null]}', '{"lists":[],"tasks":[{"id":"a"}]}']) assert.throws(() => parseTasks(bad));
});
