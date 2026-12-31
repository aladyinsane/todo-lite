# todo-lite

A simple Microsoft To Do lookalike: one HTML file, no install, tasks saved to a JSON file in a folder you pick. It adds clickable `#tags` and Outlook-style repeating tasks.

## Setup

1. Copy `tasks.html` to a local folder (not OneDrive, which causes sync conflicts), for example `C:\Users\<you>\Tasks`.
2. Open it in Microsoft Edge (or Chrome). Bookmark it.
3. Click **Choose folder** and pick the folder where your tasks should live. Allow Edge to view and edit files there.
4. The first time, click **Start a new task list**. (The page never creates `tasks.json` without asking.)
5. Set up the lists and the reviews in `docs/reviews.md`.

The page saves `tasks.json` in that folder. Once a day it copies it to `backups\tasks-YYYY-MM-DD.json` next to it, keeping the last 7 days.

Next time you open the page, click **Open** and allow access in Edge's prompt.

## Use

- **Lists** are in the sidebar. Add one with **+ New list**. Drag a list to reorder (or select it and press Alt+Up or Alt+Down). Tasks added in Focus, Planned or a tag view go to the top list. Drag a task onto a list to move it there. In a list or Focus, drag a task up or down to reorder it (or select it and press Alt+Up or Alt+Down); the order is shared, so moving it in Focus moves it in its list too.
- **Focus** (called My Day before v11) shows what you added to it, plus open tasks that are due or overdue, or have a waiting line to check. A task you add stays until you remove it or complete it. A due task you remove comes back the next morning.
- **Start focus** (top right in Focus) blurs every other page except Search for the rest of the day, so you stay with what you chose. **Show anyway** clears the blur until you leave that page. A task you add in Focus while it's on goes only to the top list; click **★ Add to Focus** in the note if it can't wait. Click **Focus is on · End** to stop early.
- **Hours**: the Break it down agent ends each title with a guess such as `(~3h)`. The header shows the total for the open tasks in view, and how many have no guess. You don't need to add any.
- **Waiting** (task pane, under the Focus button) adds a line for what the task is waiting on and when to check again: in a week, or the Monday after if that's a weekend. A task can have several. It stays in its list, and on the check date it shows in Focus. Then click **Still waiting** (check again in a week) or **Got it** (clears the line and adds a dated note at the top of Notes). Completing the task hides its lines; unticking it brings them back.
- **Waiting** (sidebar) shows every line with its task, soonest first. Click one to open the task.
- **Pin** (the pin icon at the top of the task pane) keeps a task open while you look at other lists. Open another task and **Back to pinned** takes you back. Click the icon again, or close the pinned task with the X, to unpin it.
- **+ Log** (above Notes in the task pane) adds a line for today at the top of Notes, `12/29: stopped at . Next: .`, for you to fill in.
- **File name** (bottom of the sidebar): click it to copy the path of your tasks folder, then paste it into File Explorer's address bar to get to `tasks.json`. Keep `tasks.html` in the same folder as `tasks.json`: the path is the one `tasks.html` is in, and it is a link only when that folder has the same name as your tasks folder.
- **Planned** shows every task with a due date, grouped: Overdue, This Week, Next Week, Rest of This Month, Later. Weeks run Monday to Sunday.
- **Tags**: put `#project` in a task title. Click any tag to see its tasks grouped by list. **Untagged** shows tasks with no tag.
- **Search**: type in the box at the top of the sidebar. It finds tasks whose title, steps, notes or waiting lines contain every word you type. Esc clears it.
- **Archive**: open **Completed** and click **Archive** to move tasks completed over 30 days ago to `archive-<year>.json`.
- **Remind me** (under Due date in the task pane) sets a date and time. The reminder shows as an Edge notification and in a banner at the top of the app, which stays until you click **Open** or **Dismiss**. The app has to be open in a tab. Edge can put a background tab to sleep, which delays reminders, so keep the app as the front tab of its own window. A reminder missed while the laptop slept shows when it wakes. The first time, let Edge show notifications; if it can't, you still get the banner.
- **Repeat**: open a task, then **Repeat > Set**. Completing a repeating task creates the next one, with the same reminder time. No next one is made until you complete it, so tick it each time to be reminded again.
- Click a task to see its steps, notes, due date, list and repeat. Click a step to edit it (Esc cancels). Paste several lines into **+ Add step** to add one step per line; list markers such as `-` or `1.` are dropped. Paste several lines into **+ Add a task** to add one task per line; a line starting with `-` under a task becomes one of its steps. Drag the pane's left edge to make it wider; double-click the edge to reset.
- **Version**: the bottom of the sidebar shows the version, such as `v12 · 2026-12-31`. Compare it with this repo to see if the copy at work is current.

## Moving from v11 to v12 (once)

1. Close todo-lite. Copy `tasks.html` and `convert-follow-ups.html` into your tasks folder.
2. Open `convert-follow-ups.html` in Edge, choose your tasks folder and click **Convert**. Each open follow-up becomes a waiting line on its task. It first copies `tasks.json` to `backups\tasks-before-waiting.json`.
3. Open `tasks.html`. In the Waiting On list, open each task. If nothing shows under "Waiting on", click **Waiting** and add what it's waiting on. Then move the task to This Week or Later.
4. When no open tasks are left in Waiting On, click **Delete list**. This also deletes the completed tasks in it for good; to keep one, move it first.
5. Paste the new morning and weekly steps from `docs/reviews.md` into your Outlook events.
6. Delete `convert-follow-ups.html`.

## If something goes wrong

- If `tasks.json` is empty or cannot be read, the page stops and does not change it. Restore the latest copy from the `backups` folder (rename it to `tasks.json`), then click **Try again**.
- If OneDrive or another window changes `tasks.json`, the page reloads it (on focus, and every 30 seconds).
- If the file changed while you had unsaved edits, the page stops and asks which version to keep. Your version is also saved as `tasks-conflict-<time>.json`.

## For changes

- `tasks.html?test` keeps tasks in the browser instead of a file, for trying things out.
- Tests: `node --test` (runs every `tests/*.test.mjs`).
