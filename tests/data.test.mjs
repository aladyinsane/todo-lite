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
const { archiveYear, listIdOrFirst, stepLines, taskLines, hoursOf, hoursLine, folderPath, nextWorkday, followUpTitle, withoutOpenFollowUps, inAWeek, nextFollowUp, moveTask, nestFollowUps, followUpShown, addLogLine, plannedGroup, remindPending, dueReminders, firstRemind, nextRemind, isBlurred, blurText, addedText, waitsOf, readWaits, nextWait, waitDue, gotIt, waitRows } = new Function(block + "\nreturn { archiveYear, listIdOrFirst, stepLines, taskLines, hoursOf, hoursLine, folderPath, nextWorkday, followUpTitle, withoutOpenFollowUps, inAWeek, nextFollowUp, moveTask, nestFollowUps, followUpShown, addLogLine, plannedGroup, remindPending, dueReminders, firstRemind, nextRemind, isBlurred, blurText, addedText, waitsOf, readWaits, nextWait, waitDue, gotIt, waitRows };")();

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

test("hours: the estimate in a title", () => {
  assert.equal(hoursOf("Draft the dashboard (~3h)"), 3);
  assert.equal(hoursOf("Review (~1.5 h) #q1"), 1.5);
  assert.equal(hoursOf("Call Sam (~30m)"), 0.5);
  assert.equal(hoursOf("Call Sam (~2 hours)"), 2);
  assert.equal(hoursOf("1.5 hours of review"), null);
  assert.equal(hoursOf("Plan (3h)"), null);
  assert.equal(hoursOf("Plan (~2 months)"), null);
  assert.equal(hoursOf("Plan (~20 mins)"), 1 / 3);
  assert.equal(hoursOf("a (~1h) b (~3h)"), 1); // the first estimate counts
});

test("hours: the total line counts tasks with no estimate", () => {
  assert.equal(hoursLine([{ title: "A (~2h)" }, { title: "B (~1.5h)" }]), "About 3.5 h");
  assert.equal(hoursLine([{ title: "A (~2h)" }, { title: "B" }, { title: "C" }]), "About 2 h · 2 not estimated");
  assert.equal(hoursLine([{ title: "B" }]), "");
  assert.equal(hoursLine([]), "");
  assert.equal(hoursLine([{ title: "A (~1m)" }]), "About 0.1 h");
  assert.equal(hoursLine([{ title: "A (~2h)" }, { title: "Follow up: A", followUpOf: "a" }]), "About 2 h"); // follow-ups are not "not estimated"
});

test("folder path: from the page's own address, only if it is in the tasks folder", () => {
  assert.equal(folderPath("file:///C:/Users/me/My%20Tasks/tasks.html", "My Tasks"), "C:\\Users\\me\\My Tasks");
  assert.equal(folderPath("file:///C:/Users/me/tasks/tasks.html?test#x", "Tasks"), "C:\\Users\\me\\tasks");
  assert.equal(folderPath("file://server/share/Tasks/tasks.html", "Tasks"), "\\\\server\\share\\Tasks");
  assert.equal(folderPath("file:///C:/Users/me/Downloads/tasks.html", "Tasks"), null); // page is somewhere else
  assert.equal(folderPath("http://127.0.0.1/Tasks/tasks.html", "Tasks"), null);
});

test("follow-ups: due the next workday, titled with the task's tags but not its hours", () => {
  assert.equal(nextWorkday("2026-12-17"), "2026-12-18"); // Thu to Fri
  assert.equal(nextWorkday("2026-12-18"), "2026-12-21"); // Fri to Mon
  assert.equal(nextWorkday("2026-12-19"), "2026-12-21"); // Sat to Mon
  assert.equal(nextWorkday("2026-12-31"), "2027-01-01");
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

test("follow-ups: completing or deleting a task drops its open follow-ups, keeps done ones", () => {
  const tasks = [
    { id: "w", done: false }, { id: "f1", followUpOf: "w", done: false }, { id: "f2", followUpOf: "w", done: true },
    { id: "g", followUpOf: "other", done: false }, { id: "x", done: false },
  ];
  assert.deepEqual(withoutOpenFollowUps(tasks, ["w"]).map((t) => t.id), ["w", "f2", "g", "x"]);
  assert.deepEqual(withoutOpenFollowUps(tasks, []).map((t) => t.id), ["w", "f1", "f2", "g", "x"]);
});

test("follow-ups: due in a week (Monday if that's a weekend); the task shows the next one", () => {
  assert.equal(inAWeek("2026-12-18"), "2026-12-25"); // Fri to Fri
  assert.equal(inAWeek("2026-12-19"), "2026-12-28"); // Sat to Mon
  assert.equal(inAWeek("2026-12-28"), "2027-01-04");
  const tasks = [
    { id: "f1", followUpOf: "w", done: false, due: "2026-12-30" }, { id: "f2", followUpOf: "w", done: false, due: "2026-12-24" },
    { id: "f3", followUpOf: "w", done: true, due: "2026-12-20" }, { id: "f4", followUpOf: "v", done: false, due: null },
  ];
  assert.equal(nextFollowUp(tasks, "w"), "2026-12-24");
  assert.equal(nextFollowUp(tasks, "v"), "");
  assert.equal(nextFollowUp(tasks, "x"), null);
});

test("moveTask puts a task before or after another and keeps the rest in order", () => {
  const ts = ["a", "b", "c", "d"].map((id) => ({ id }));
  const ids = (x) => x.map((t) => t.id).join("");
  assert.equal(ids(moveTask(ts, "c", "a", false)), "cabd");
  assert.equal(ids(moveTask(ts, "a", "c", true)), "bcad");
  assert.equal(ids(moveTask(ts, "a", "b", false)), "abcd");
  assert.equal(ids(moveTask(ts, "d", "a", true)), "adbc");
  assert.equal(ids(moveTask(ts, "a", "a", true)), "abcd");
  assert.equal(ids(moveTask(ts, "x", "a", true)), "abcd");
  assert.equal(ids(moveTask(ts, "a", "x", true)), "abcd");
  assert.equal(ids(ts), "abcd"); // not changed in place
});

test("follow-ups sit under their task when it is shown and in the same list", () => {
  const rows = (ts) => nestFollowUps(ts).map((r) => (r.sub ? ">" : "") + r.t.id).join(" ");
  const w = { id: "w", listId: "L" }, v = { id: "v", listId: "L" };
  const f1 = { id: "f1", followUpOf: "w", listId: "L" }, f2 = { id: "f2", followUpOf: "w", listId: "L" };
  assert.equal(rows([f1, v, w, f2]), "v w >f1 >f2"); // under w, in their own order
  assert.equal(rows([f1, v]), "f1 v"); // its task is not shown here
  assert.equal(rows([w, { ...f1, listId: "M" }]), "w f1"); // moved to another list
  const a = { id: "a", followUpOf: "b", listId: "L" }, b = { id: "b", followUpOf: "a", listId: "L" };
  assert.equal(rows([a, b]), "a b"); // a hand-made loop is left as is
  assert.equal(rows([w, f1, { id: "g", followUpOf: "f1", listId: "L" }]), "w >f1 g"); // never nested twice
  assert.equal(rows([]), "");
});

test("follow-ups read as their task's name, without its hours", () => {
  assert.equal(followUpShown("Get Q1 numbers from Sam (~3h) #budget", false), "↪ Get Q1 numbers from Sam #budget");
  assert.equal(followUpShown("Get Q1 numbers from Sam", true), "↪ Follow up");
  assert.equal(followUpShown("(~2h)", false), "↪ task");
});

test("Log: a dated line goes above the notes, the cursor after 'stopped at', and a blank one is reused", () => {
  const line = "1/5: stopped at . Next: .";
  const r = addLogLine("older note", "2027-01-05");
  assert.equal(r.notes, line + "\nolder note");
  assert.equal(r.notes.slice(0, r.cursor), "1/5: stopped at ");
  assert.equal(addLogLine("", "2027-01-05").notes, line);
  assert.equal(addLogLine(r.notes, "2027-01-05").notes, r.notes);
  assert.equal(addLogLine(r.notes, "2027-01-06").notes, "1/6: stopped at . Next: .\n" + r.notes);
});

test("Planned: each due date lands in one group, weeks Monday to Sunday", () => {
  const tue = "2027-01-05";
  const cases = {
    "2027-01-04": "Overdue", "2027-01-05": "This Week", "2027-01-10": "This Week",
    "2027-01-11": "Next Week", "2027-01-17": "Next Week",
    "2027-01-18": "Rest of This Month", "2027-01-31": "Rest of This Month",
    "2027-02-01": "Later", "2028-01-20": "Later",
  };
  for (const [due, group] of Object.entries(cases)) assert.equal(plannedGroup(due, tue), group, due);
});

test("Planned: on a Sunday this week ends today; on a Monday it has six days left", () => {
  assert.equal(plannedGroup("2027-01-10", "2027-01-10"), "This Week");
  assert.equal(plannedGroup("2027-01-11", "2027-01-10"), "Next Week");
  assert.equal(plannedGroup("2027-01-17", "2027-01-11"), "This Week");
  assert.equal(plannedGroup("2027-01-18", "2027-01-11"), "Next Week");
});

test("Planned: weeks cross the end of the year, and the clock changes", () => {
  assert.equal(plannedGroup("2027-01-03", "2026-12-29"), "This Week");
  assert.equal(plannedGroup("2027-01-04", "2026-12-29"), "Next Week");
  assert.equal(plannedGroup("2027-01-11", "2026-12-29"), "Later");
  assert.equal(plannedGroup("2027-03-14", "2027-03-10"), "This Week");
  assert.equal(plannedGroup("2027-03-15", "2027-03-10"), "Next Week");
  assert.equal(plannedGroup("2027-11-08", "2027-11-03"), "Next Week");
});

test("Reminders: due at their minute, earliest first; seen, done and broken ones stay quiet", () => {
  const at = (id, remind, o = {}) => ({ id, remind, ...o });
  const tasks = [
    at("b", "2027-01-05T12:00"), at("a", "2027-01-04T16:30"), at("later", "2027-01-05T12:01"),
    at("seen", "2027-01-05T09:00", { remindSeen: "2027-01-05T09:00" }), at("moved", "2027-01-05T11:00", { remindSeen: "2027-01-05T09:00" }),
    at("done", "2027-01-05T09:00", { done: true }), at("none", null), at("broken", "soon"), at("num", 5), {},
  ];
  assert.deepEqual(dueReminders(tasks, "2027-01-05T12:00").map((t) => t.id), ["a", "moved", "b"]);
  assert.equal(remindPending(tasks[2]), true);
});

test("Reminders: start at 9:00 on a later due date, else at the next full hour", () => {
  assert.equal(firstRemind("2027-01-08", new Date(2027, 0, 5, 14, 20)), "2027-01-08T09:00");
  assert.equal(firstRemind("2027-01-05", new Date(2027, 0, 5, 14, 20)), "2027-01-05T15:00");
  assert.equal(firstRemind("2027-01-02", new Date(2027, 0, 5, 14, 20)), "2027-01-05T15:00");
  assert.equal(firstRemind(null, new Date(2026, 11, 31, 23, 20)), "2027-01-01T00:00");
});

test("Reminders: the next copy keeps the time and the days from its due date", () => {
  assert.deepEqual(nextRemind("2027-01-05T12:00", "2027-01-05", "2027-01-06", "2027-01-05"), { remind: "2027-01-06T12:00", remindSeen: null });
  assert.deepEqual(nextRemind("2026-12-31T16:30", "2027-01-01", "2027-02-01", "2027-01-01"), { remind: "2027-01-31T16:30", remindSeen: null });
  assert.equal(nextRemind("2027-03-12T09:00", "2027-03-12", "2027-03-15", "2027-03-12").remind, "2027-03-15T09:00"); // over the clock change
  assert.equal(nextRemind("2027-01-05T12:00", null, "2027-01-06", "2027-01-05").remind, "2027-01-06T12:00");
  // Ticking off Monday's on Wednesday makes Tuesday's: already past, so it stays quiet.
  assert.equal(nextRemind("2027-01-04T12:00", "2027-01-04", "2027-01-05", "2027-01-06").remindSeen, "2027-01-05T12:00");
  assert.deepEqual(nextRemind(null, "2027-01-05", "2027-01-06", "2027-01-05"), { remind: null, remindSeen: null });
});

test("blur: only while focus is on, and never Focus or Search", () => {
  const list = { type: "list", id: "a" };
  assert.equal(isBlurred(false, list, null), false);
  assert.equal(isBlurred(true, { type: "myday" }, null), false);
  assert.equal(isBlurred(true, { type: "search", q: "x" }, null), false);
  for (const v of [list, { type: "planned" }, { type: "waiting" }, { type: "tag", tag: "x" }, { type: "untagged" }]) assert.equal(isBlurred(true, v, null), true);
});

test("blur: Show anyway covers that visit only; opening the list again blurs it again", () => {
  const visit = { type: "list", id: "a" };
  assert.equal(isBlurred(true, visit, visit), false);
  assert.equal(isBlurred(true, { type: "list", id: "a" }, visit), true);
});

test("blur: the message counts what is in Focus", () => {
  assert.equal(blurText(4), "You chose 4 things for Focus.");
  assert.equal(blurText(1), "You chose 1 thing for Focus.");
  assert.equal(blurText(0), "Nothing is left in Focus.");
});

test("added note: says where new tasks went", () => {
  assert.equal(addedText(1, "Inbox"), "Added to Inbox, not Focus.");
  assert.equal(addedText(3, "Inbox"), "Added 3 tasks to Inbox, not Focus.");
});

test("waiting lines: a task without any has none; a hand-edited file can't break them", () => {
  assert.deepEqual(waitsOf({}), []);
  const read = (w) => readWaits(w, "2026-12-31", () => "new");
  const good = { id: "a", text: "IT to fix the secret", check: "2027-01-07" };
  assert.deepEqual(read([good]), [good]);
  assert.deepEqual(read([{ text: "Sam" }, null, "x", { id: "b", check: "soon" }]), [
    { id: "new", text: "Sam", check: "2026-12-31" }, { id: "b", text: "(not said)", check: "2026-12-31" },
  ]);
  assert.deepEqual(read("Sam"), []);
});

test("waiting lines: the soonest shows on the row; a line is due from its day on", () => {
  const a = { id: "a", text: "IT", check: "2027-01-12" }, b = { id: "b", text: "Sam", check: "2027-01-07" };
  assert.equal(nextWait({ waiting: [a, b] }), b);
  assert.equal(nextWait({}), null);
  const t = { waiting: [a, b] };
  assert.equal(waitDue(t, "2027-01-06"), false);
  assert.equal(waitDue(t, "2027-01-07"), true);
  assert.equal(waitDue(t, "2027-01-08"), true);
  assert.equal(waitDue({}, "2027-01-08"), false);
});

test("Got it: only that line goes, and a dated note goes above the notes", () => {
  const a = { id: "a", text: "IT", check: "2027-01-12" }, b = { id: "b", text: "Sam", check: "2027-01-07" };
  assert.deepEqual(gotIt({ waiting: [a, b], notes: "Old" }, b, "2027-01-07"), { waiting: [a], notes: "1/7: got it: Sam\nOld" });
  assert.deepEqual(gotIt({ waiting: [a], notes: "" }, a, "2027-01-07"), { waiting: [], notes: "1/7: got it: IT" });
});

test("Waiting page: every line of every open task, soonest first; a done task has none", () => {
  const w = (text, check) => ({ id: text, text, check });
  const tasks = [
    { title: "A", waiting: [w("late", "2027-01-12"), w("soon", "2027-01-05")] }, { title: "B" },
    { title: "C", waiting: [w("mid", "2027-01-07")] }, { title: "D", done: true, waiting: [w("no", "2027-01-01")] },
  ];
  assert.deepEqual(waitRows(tasks).map((r) => [r.w.text, r.t.title]), [["soon", "A"], ["mid", "C"], ["late", "A"]]);
});
