# todo-lite

A simple Microsoft To Do lookalike: one HTML file, no install, tasks saved to a JSON file in a folder you pick. It adds clickable `#tags` and Outlook-style repeating tasks.

## Setup

1. Copy `tasks.html` to a local folder (not OneDrive, which causes sync conflicts), for example `C:\Users\<you>\Tasks`.
2. Open it in Microsoft Edge (or Chrome). Bookmark it.
3. Click **Choose folder** and pick the folder where your tasks should live. Allow Edge to view and edit files there.
4. The first time, click **Start a new task list**. (The page never creates `tasks.json` without asking.)
5. At the bottom of the sidebar, click **Choose backup folder** and pick a folder in OneDrive, so a copy is off the laptop.

The page saves `tasks.json` in that folder. Once a day it copies it to `tasks-YYYY-MM-DD.json` in the backup folder, keeping the last 3 days. Until a backup folder is chosen, or on a day Edge has not allowed it yet, the copy goes to a `backups` folder next to `tasks.json`.

Next time you open the page, click **Open** and allow access in Edge's prompt. If the sidebar says the backup folder needs your OK, click **Allow**.

## Use

- **Lists** are in the sidebar. Add one with **+ New list**. Drag a list to reorder (or select it and press Alt+Up or Alt+Down). Tasks added in My Day, Planned or a tag view go to the top list. Drag a task onto a list to move it there. In a list or My Day, drag a task up or down to reorder it (or select it and press Alt+Up or Alt+Down); the order is shared, so moving it in My Day moves it in its list too.
- **My Day** shows what you added to it, plus open tasks due today or overdue. A task you add stays until you remove it or complete it. A due task you remove comes back the next morning.
- **Hours**: end a title with an estimate such as `(~3h)` or `(~30m)`. The header shows the total for the open tasks in view, and how many have no estimate.
- **Follow up** (task pane) makes "Follow up: <task> (~15m)" with the same tags, in the task's own list, due in a week (Monday if that's a weekend) so it lands in My Day then. The follow-up links back to its task. The task lists its follow-ups, and its row shows the next follow-up date. Completing a follow-up leaves the task open. Completing or deleting the task deletes its open follow-ups; done ones stay.
- **Copy for Copilot** (sidebar) copies the weekly review prompt and your open tasks. Paste it into Copilot Chat; see `docs/reviews.md`.
- **Planned** shows every task with a due date.
- **Tags**: put `#project` in a task title. Click any tag to see its tasks grouped by list. **Untagged** shows tasks with no tag.
- **Search**: type in the box at the top of the sidebar. It finds tasks whose title, steps or notes contain every word you type. Esc clears it.
- **Archive**: open **Completed** and click **Archive** to move tasks completed over 30 days ago to `archive-<year>.json`.
- **Repeat**: open a task, then **Repeat > Set**. Completing a repeating task creates the next one.
- Click a task to see its steps, notes, due date, list and repeat. Click a step to edit it (Esc cancels). Paste several lines into **+ Add step** to add one step per line; list markers such as `-` or `1.` are dropped. Paste several lines into **+ Add a task** to add one task per line; a line starting with `-` under a task becomes one of its steps. Drag the pane's left edge to make it wider; double-click the edge to reset.
- **Version**: the bottom of the sidebar shows the version, such as `v8 · 2026-12-18`. Compare it with this repo to see if the copy at work is current.

## If something goes wrong

- If `tasks.json` is empty or cannot be read, the page stops and does not change it. Restore the latest copy from your backup folder or the local `backups` folder (rename it to `tasks.json`), then click **Try again**.
- If OneDrive or another window changes `tasks.json`, the page reloads it (on focus, and every 30 seconds).
- If the file changed while you had unsaved edits, the page stops and asks which version to keep. Your version is also saved as `tasks-conflict-<time>.json`.

## For changes

- `tasks.html?test` keeps tasks in the browser instead of a file, for trying things out.
- Tests: `node --test` (runs every `tests/*.test.mjs`).
