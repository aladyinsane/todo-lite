Tier: Active

# todo-lite: status

A simple Microsoft To Do lookalike for work: one HTML file opened in Edge, data in `tasks.json` in a local folder, daily backup to OneDrive. Tags (plus Untagged), Outlook-style repeats, dark look. No Outlook or Copilot integration yet; reminders left out.

## Waiting on Lauren

- Nothing right now.

## In progress

Plan: a Copilot agent that reads my notes, email, Teams chats and a copy of my tasks, then suggests changes that I review and apply in todo-lite. Copilot never writes `tasks.json`; todo-lite stays its only writer. Output comes back by paste for now; Cowork or Copilot Projects may automate that later.

1. Write `docs/copilot-agent.md` (PR #7; Lauren reading it; starter prompts and usage modes added; qa-peer passed with two fixes, in 27844f2, being re-checked): instructions to paste into Agent Builder at work. The agent takes my pasted notes, searches my email and Teams chats from the last 7 days, compares them with `tasks-for-copilot.txt`, and answers with one JSON block of changes: `add` (title with #tags, list name, due, steps), `update` (by task `id`: new title, due, list, steps to add), `done` (by `id`) and `drop` (by `id`). Each change has a `why` and, where there is one, a source link. The doc also says how to set the agent up. Check: read it; it fits on a screen or two and the format makes sense to you.
2. Build v6 of todo-lite (one PR, then a fresh qa-peer). (a) Backups always go to `.\backups` next to `tasks.json`. (b) The "Choose backup folder" control becomes "Choose Copilot folder" (pick a OneDrive folder). The old backup-folder choice is ignored, not reused. (c) A "Send to Copilot" button writes `tasks-for-copilot.txt` there (JSON text: Copilot agents don't read `.json` files), in the shape `docs/copilot-agent.md` gives: open tasks, list names, ids. (d) A "Review suggestions" screen: paste the agent's JSON, see each change with its reason, tick the ones you want, click Apply. An add with no list goes to the first list. Unknown ids, list names that match no list or more than one, and bad JSON are listed and skipped; nothing changes until Apply. (e) Folded in from PR #6's qa-peer: an error from the folder picker can replace a message screen's status line (a narrow race; the status is fixed when the screen goes). Check: in `tasks.html?test`, paste a sample changes block, apply two of four changes, and see only those two happen. README updated.
3. Set it up at work (yours, after step 2 merges): copy `tasks.html`, choose the Copilot folder, create the agent from `docs/copilot-agent.md`, and add a daily repeating task "Run task triage". Check: one real run, from Send to Copilot to Apply.

## Ready

- Fix the two small nits PR #6's qa-peer found, in one PR (a third went into v6). If the first save after "Start a new task list" fails, the page has already made an empty tasks.json, so the retry shows the "appeared" screen about the page's own file (before v5 it said "unsaved edits"; both are wrong). `tests/data.test.mjs` checks the archive year only in a time zone behind UTC; add one ahead of it, such as Tokyo.

## Done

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
