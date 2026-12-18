Tier: Active

# todo-lite: status

A simple Microsoft To Do lookalike for work: one HTML file opened in Edge, data in `tasks.json` in a local folder, daily backup to OneDrive. Tags (plus Untagged), Outlook-style repeats, dark look. No Outlook or Copilot integration; reminders left out. Copilot helps from the side: a separate "Break it down" agent that turns meeting notes into tasks and steps (`docs/copilot-agent.md`).

## Waiting on Lauren

- Copy `tasks.html` to work, set up the two Outlook review events from `docs/reviews.md`, and try them for a week.

## In progress

- Build v10 (proposed 2026-12-18, waiting for Lauren's OK): simpler, and the app drives the reviews. Steps, each with a check:
  1. Follow-ups nest under their task. In the task's list, each open follow-up sits indented under it as "↪ Follow up · <date>". In My Day and other lists it shows as "↪ <task>". A follow-up gets a "Done, again in a week" button. Ticking a follow-up never closes its task (as now). Check: in Waiting On, follow-ups sit under their tasks; in My Day, "Done, again in a week" closes the follow-up, makes the next one, and leaves the task open.
  2. No manual hours. Keep the agent's guesses and the header total. Remove the Hours part of Copy for Copilot and the (~15m) on new follow-ups. Check: Copy for Copilot has two parts; a new follow-up has no hours.
  3. Backups only in the local `backups` folder next to `tasks.json`; no backup folder to choose or allow. Keep 7 days (now 3; judgment call). Check: the sidebar has no backup folder line; after opening, `backups\tasks-<today>.json` exists.
  4. Long step titles wrap in the detail pane (v4 wrapped task titles only; steps are still one-line inputs). Check: a long step shows on several lines and still edits in place.
  5. Docs: rewrite `docs/reviews.md` so each step opens one app view and says what to do there. One-time setup of Inbox, This Week, Waiting On and Later, Inbox on top. Monday ends with the full morning review. Planned shows what's due soon. Waiting On is one line. One line for between meetings. No hours steps. README and the agent doc match. Check: each review fits one screen and every step names the view it opens.

## Ready

Nothing.

## Done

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
