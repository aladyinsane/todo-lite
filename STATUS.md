Tier: Active

# todo-lite: status

A simple Microsoft To Do lookalike for work: one HTML file opened in Edge, data in `tasks.json` in a local folder, daily backup to a `backups` folder next to it. Tags (plus Untagged), Outlook-style repeats, dark look. Reminders show in Edge and in the app. No Outlook or Copilot integration. Copilot helps from the side: a separate "Break it down" agent that turns meeting notes into tasks and steps (`docs/copilot-agent.md`).

## Waiting on Lauren

- At work: In v11 (copied to work by 2026-12-30), set a reminder two minutes ahead and switch windows. Check: the sidebar says v11, and an Edge notification or the banner shows. After a few days, say whether the pin icon costs the title too much space, and whether the pin should carry over when a pinned repeating task is completed (now it doesn't).

## In progress

- At work: Lauren is trying set times in v10, lists unchanged: plan the day each morning, log status midday and evening. Next: when Lauren is ready, they say how it went.
- v12, Start focus and Waiting (steps 1 to 4 OK'd by Lauren 2026-12-30; steps 5 to 10 OK'd 2026-12-31; branch `v12`, worktree `C:\dev\todo-lite-wt\v12`). Why: after the morning review, looking at This Week, Later or Waiting On makes Lauren distrust what they chose for Focus.
  1. (Done 2026-12-30.) **Start focus** button in Focus. Produces: a switch that stays on through a reload and turns off by itself the next day, even if the page stayed open; clicking it again ends it early. Check: turn it on, reload, it's still on.
  2. (Done 2026-12-31; Lauren OK'd the look from a screenshot, box now gray. Still to try by clicking, before merging.) Blur every page except Focus and Search while it's on. Produces: lists, Planned, tags and Untagged blur; names and counts in the sidebar stay readable; the page says "You chose N things for Focus" with **Back to Focus** and **Show anyway** (until you leave that page). Check: click Later, then Show anyway, then leave and come back: it's blurred again.
  3. (Done 2026-12-31. Lauren keeps **★ Add to Focus** in the note, but may find it cluttered; ask after a week of use.) New asks stay out of Focus while it's on. Produces: a task typed in Focus goes only to the top list (Inbox) and a short note says so; today it also joins Focus. Check: type one; it's in Inbox and not in Focus.
  4. (Done 2026-12-31.) Docs and version. Added by Lauren: the file name in the sidebar is a link that copies the folder path, replacing **Copy for Copilot**. Produces: README, "Start focus" as the last morning step in `docs/reviews.md`, and v12 in the sidebar. Check: the morning steps read right.
  - Waiting, agreed with Lauren 2026-12-30: what you're waiting on is a line on the task, not a task of its own. The task stays in its list and in Focus, not dimmed. Example: "IT to fix expired secret" blocks one part of the survey work, not all of it. A qa-peer check of steps 1 to 4 passed 2026-12-31; its two small finds and two nits are fixed, and step 10 rechecks them.
  5. (Done 2026-12-31.) **Waiting** button right under the Focus button. Produces: lines on a task, each with what it's waiting on and a "check again" date (default a week, Monday if that's a weekend); several per task; editable and removable. Check: add two lines to one task, reload, both are there.
  6. (Done 2026-12-31; Lauren: Got it leaves Focus as it was.) Lines come back by themselves. Produces: the task's row shows its next line and date; on that date the task shows in Focus, with **Still waiting** (another week) and **Got it** (clears the line and adds a dated note at the top of Notes). Completing the task clears its lines; a repeating task's next one starts with none. Check: set a line to today, it's in Focus; click **Got it**, the line is gone and Notes says so.
  7. (Done 2026-12-31.) **Waiting** page in the sidebar, under Planned. Produces: every open line with its task, soonest first; it blurs while focus is on; search finds the words in a line. Check: both lines from step 5 are there, and clicking one opens its task.
  8. (Done 2026-12-31.) Old follow-ups become lines. Produces: a separate page, `convert-follow-ups.html`, used once and then deleted (Lauren, 2026-12-31: don't carry the code in the app). It shows the count and a **Convert** button; it first saves `tasks.json` as `backups\tasks-before-waiting.json`, which the 7-day cleanup leaves alone, and stops if that copy fails. Each open follow-up becomes a line with its date, and its notes move to the task. Done follow-ups stay as they are. The Follow up button and the "↪" rows go. Check: on made-up data, the number of lines matches the number of open follow-ups.
  9. (Built 2026-12-31, waiting for Lauren's OK.) Docs. Produces: README and `docs/reviews.md` use Waiting instead of Follow up and the Waiting On list, including how to empty that list by hand (move each task to This Week or Later, then delete the list), and how to use the convert page once. Check: the morning and weekly steps read right.
  10. A fresh qa-peer check of all of v12, then a PR. Produces: a PR for Lauren to merge. Check: try it once from the branch, on a copy of the tasks folder, before merging.

## Ready
- Delete `convert-follow-ups.html`, `tests/convert.test.mjs` and the README's "Moving from v11 to v12" section, once Lauren has converted at work.

- Keep a half-typed step with its task: today the text stays in **+ Add step** when another task opens, so Enter would add it to the wrong task. Older than v11.

## Done

- 2026-12-29: v11 merged (PR #14, ecc969e, Lauren): My Day is now Focus with shorter reviews; new pane order and + Log; Pin; Planned in groups; reminders. qa-peer passed it on the third round. Loading outside changes before opening a reminder was tried and taken out: it could overwrite one task's notes with another's. Known limits are in the PR. Branch and worktree deleted.
- 2026-12-28: v10 trial feedback (Lauren): too much to keep organized; tasks are at different levels, and the worry is forgetting to log something or where things are. Lauren chose set times to plan and log over changing the app. PR #13 (one row per thing, new Copilot prompt) closed unmerged; branch `one-row-per-thing` kept for reference.
- 2026-12-18: v10 merged (PR #12, 82c1d2f, Lauren): follow-ups sit under their task with "Done, again in a week" and move with it; no manual hours; backups only in the local folder, 7 days; long steps wrap; `docs/reviews.md` driven by app views. qa-peer passed all five steps; its one fix (follow-ups move with their task) passed a re-check. Renaming follow-ups left out until use shows a need. Branch and worktree deleted.
- 2026-12-18: Friction review (report only). Lauren chose: follow-ups nested under their task, no manual hours, backups only in the local folder, app views drive the reviews (now v10, above). Cut: Alt+Up / Alt+Down focus after a click, the two PR #6 nits, the "always `.\backups`" decision (replaced by v10 step 3).

- 2026-12-18: v9 merged (PR #11, Lauren): follow-ups go in their task's own list; drag tasks (or Alt+Up / Alt+Down) to reorder in a list or My Day, one shared order. qa-peer passed; its fix made. Branch and worktree deleted.
- 2026-12-18: v8 merged (PR #10, ab94f74, Lauren): My Day keeps tasks until removed or done; `(~3h)` estimates with hours totals; Copy for Copilot (Lauren: the output "is good"); Follow up button (due in a week, same tags, listed under its task with the next date on its row, removed with it); `docs/reviews.md` for the morning and weekly reviews. qa-peer passed each round; its fixes made. Branch and worktree deleted.
- 2026-12-17: Tried at work: the agent and both jobs (a meeting's Teams chat plus notes, and `Task:`) worked well. Lauren's real worry is losing context, not missing tasks; the agent stays paste-only.
- 2026-12-17: v7 merged (PR #9): the agent turns scattered meeting notes into tasks, with steps only where needed and a "Not sure" list; pasting into "+ Add a task" adds the tasks with their steps. qa-peer passed; its 2 doc fixes made. Branch and worktree deleted.
- 2026-12-17: v6 merged (PR #8, dfa7648): paste several lines into Add step to make one step per line, and the short "Break it down" agent doc; `docs/copilot-prompts.md` removed. Two qa-peer passes. Branch and worktree deleted.
- 2026-12-16: Planning session done. Main need: breaking fuzzy meeting work into a first step, and a short daily list. Chose Option 2: a "Break it down" Copilot agent plus paste to steps. Habits (Lauren): My Day plus at most 3 from This Week each morning; only Inbox and flags during the day; full scan weekly; a flag means a quick reply, bigger work becomes a task. PR #7 closed unmerged (more than needed; branch `agent-doc` and its worktree kept for reference). Send to Copilot and Review suggestions dropped.
- 2026-12-16: v5 in use at work (Lauren).
- 2026-12-15: v5 merged (PR #6, 3e333df, merged by Lauren): six small qa-peer fixes. Branch and worktree deleted 2026-12-16.
- 2026-12-14: Round 4 merged as v4 (PR #5, b3c8e9c, Lauren: "Yes go ahead"): long titles wrap in the detail pane, drag a task onto a sidebar list to move it, "v4 · 2026-12-14" at the bottom of the sidebar. Copy `tasks.html` to work to get it. qa-peer passed it; the nit 1 fix (393d442) passed a second qa-peer. Nit 2 left as is: a short mouse drag on a row no longer selects it. Branch and worktree deleted.
- 2026-12-13: Round 3 merged (PR #4, 45a283b, Lauren: "looks good. please merge"): due and overdue tasks in My Day (removable for today), editable steps, list reorder, resizable detail pane, tab icon. qa-peer passed each part; the last label tweak (33a4b64) was not re-checked. Branch and worktree deleted.
- 2026-12-12: Moved to a local folder at work with a OneDrive backup folder (Lauren: "smooth enough").
- 2026-12-12: PR #3 merged (15091a4, Lauren: "yes please merge"): tasks.json in a local folder, daily backup to a chosen (OneDrive) folder, 3 days kept, written in the background. Branch and worktree deleted.
- 2026-12-12: PR #2 merged (33641c6, Lauren: "go ahead and merge it"): timestamp-only changes no longer show Load/Keep. Branch and worktree deleted.
- 2026-12-11: In use at work (Lauren: "it's working well").
- 2026-12-11: Round 2 merged (PR #1, dcdfc87, Lauren: "Yes please merge"): archive button, backups kept 14 days, search, `docs/copilot-prompts.md`. qa-peer passed with one fix (a1ea651). Branch and worktree deleted.
- 2026-12-11: STATUS moved here from `C:\dev\STATUS.md`; public repo `aladyinsane/todo-lite` created and pushed. Old task-kit drafts in `C:\dev\_method-work\task-kit` deleted.
- 2026-12-11: First version merged to `main` (aed4351, Lauren: "if all is good, we can merge"). Lists, steps, My Day, Planned, clickable #tags plus Untagged, Outlook-style repeats, safe saving, dark black-and-teal look. Six qa-peer rounds; the last passed with one nit (above). Branch and worktree deleted.
