# todo-lite

A simple Microsoft To Do lookalike: one HTML file, no install, tasks saved to a JSON file in a folder you pick. It adds clickable `#tags` and Outlook-style repeating tasks.

## Setup

1. Copy `tasks.html` to a folder, for example `OneDrive\Tasks`.
2. Open it in Microsoft Edge (or Chrome). Bookmark it.
3. Click **Choose folder** and pick the folder where your tasks should live. Allow Edge to view and edit files there.
4. The first time, click **Start a new task list**. (The page never creates `tasks.json` without asking, in case OneDrive is still bringing it down.)

The page saves `tasks.json` in that folder, and once a day copies it to `backups\tasks-YYYY-MM-DD.json`, keeping the last 14 days. Next time you open the page, click **Open** and then allow access in Edge's prompt.

## Use

- **Lists** are in the sidebar. Add one with **+ New list**.
- **My Day** shows what you added to it today. It starts empty each day.
- **Planned** shows every task with a due date.
- **Tags**: put `#project` in a task title. Click any tag to see its tasks grouped by list. **Untagged** shows tasks with no tag.
- **Search**: type in the box at the top of the sidebar. It finds tasks whose title, steps or notes contain every word you type. Esc clears it.
- **Archive**: open **Completed** and click **Archive** to move tasks completed over 30 days ago to `archive-<year>.json`.
- **Repeat**: open a task, then **Repeat > Set**. Completing a repeating task creates the next one.
- Click a task to see its steps, notes, due date, list and repeat.

## If something goes wrong

- If `tasks.json` is empty or cannot be read, the page stops and does not change it. Restore the latest copy from `backups` (rename it to `tasks.json`), then click **Try again**.
- If OneDrive or another window changes `tasks.json`, the page reloads it (on focus, and every 30 seconds).
- If the file changed while you had unsaved edits, the page stops and asks which version to keep. Your version is also saved as `tasks-conflict-<time>.json`.

## For changes

- `tasks.html?test` keeps tasks in the browser instead of a file, for trying things out.
- Recurrence tests: `node --test tests/recur.test.mjs`
