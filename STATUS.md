Tier: Active

# todo-lite: status

A simple Microsoft To Do lookalike for work: one HTML file opened in Edge, data in `tasks.json` in a local folder, daily backup to OneDrive. Tags (plus Untagged), Outlook-style repeats, dark look. No Outlook or Copilot integration; reminders left out. Copilot helps from the side: a separate "Break it down" agent that turns meeting notes into tasks and steps (`docs/copilot-agent.md`).

## Waiting on Lauren

- Merge PR #10 (v8) once the qa-peer check of the follow-up cleanup passes, then set up the two Outlook review events from `docs/reviews.md` and try them at work.

## In progress

- Build v8 in PR #10 on branch `v8` (OK'd 2026-12-18; built, qa-peer passed on all 5 steps, its fixes pushed): habits get the help they need. Steps, each with a check:
  1. Done: My Day keeps a task until it is removed or done. Check: add a task to My Day, change the clock to tomorrow, it is still there.
  2. Done: Hours: `(~3h)` at the end of a title is the estimate; My Day and each list show the total of open tasks. Check: 2h and 1.5h tasks show "About 3.5 h".
  3. Done: "Copy for Copilot" button: copies the weekly prompt plus open tasks (list, title, steps, due, hours) as text. Check: paste into Notepad, it reads cleanly.
  4. Done: Agent doc: each task gets an hours guess. New `docs/reviews.md`: morning and weekly reviews for Outlook events. Check: each fits one screen.
  5. Done: Follow up button (OK'd 2026-12-18; follow-ups also listed under the waiting task; completing or deleting it deletes its open follow-ups): makes "Follow up: <task>" in This Week, due the next workday. The follow-up links back to its task, and the task lists its follow-ups. Completing one leaves the task open. Check: on a Waiting On task, click Follow up; the new task shows "For:", and the waiting task shows it under Follow-ups.

## Ready

- Make long step titles wrap in the detail pane, as task titles do since v4; now they are cut off.
- Decide whether backups should always go in `.\backups`. It was planned for v6 before the 2026-12-16 replan and never built.
- Fix the two small nits PR #6's qa-peer found, in one PR (a third was planned for v6 and never built; which one isn't recorded). If the first save after "Start a new task list" fails, the page has already made an empty tasks.json, so the retry shows the "appeared" screen about the page's own file (before v5 it said "unsaved edits"; both are wrong). `tests/data.test.mjs` checks the archive year only in a time zone behind UTC; add one ahead of it, such as Tokyo.

## Done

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
