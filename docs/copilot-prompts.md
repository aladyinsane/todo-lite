# M365 Copilot prompts

Prompts for reviewing `tasks.json` with M365 Copilot. Attach `tasks.json` first (upload it, or type `/` and pick it from OneDrive). If Copilot will not read a `.json` file, paste its contents into the chat instead.

Fill in `[date]` with today's date. The prompts assume lists named Inbox, Later and Waiting On; change the names to match yours.

What the fields mean, for reference: `done` is true or false; `due`, `myDay` (the day it was added to My Day), `createdAt` and `completedAt` are dates; `steps` and `notes` hold detail; `recurrence` is set on repeating tasks.

## Daily review

> This is my task list (JSON). "lists" names each list; each task has title, listId, due, done, steps, notes, createdAt. Only look at tasks where done is false. Today is [date]. Give me: (1) overdue tasks, (2) tasks due today or tomorrow, (3) up to 5 tasks you'd suggest for today, with a one-line reason each. Short bullets, grouped by list name. End with this reminder, word for word:
>
> "Flagged email pass (5 min). Open the Flagged search folder in Outlook. For each email: Done: clear the flag. Quick (a few minutes, in the next day or two): keep the flag. Real work: add a task in the to-do app (paste the email's Copy link into the task's notes), give the email the 'todo' category, and clear the flag."

## Weekly review and cleanup

> This is my task list (JSON). Only look at tasks where done is false. Today is [date]. Review it and list: tasks in "Waiting On" created over 7 days ago (by createdAt; who to chase), tasks with no due date sitting in Later or Inbox for 30+ days (by createdAt; keep, schedule or drop?), tasks too vague to act on (suggest a clearer title), and big tasks with no steps. Don't rewrite the file. Give me a short checklist I can work through in the app.

## Right-sized tasks from notes or files

Attach the notes, email or document as well.

> From the attached [notes / email / document], suggest tasks for my to-do list. Each task should be one concrete action I can finish in one sitting (about 15 to 90 minutes), starting with a verb. Break anything bigger into 2 to 6 steps. Add a #client or #project tag where it's clear. Give a due date only if the source states one. Output as a plain list: task title, then its steps indented. Flag anything you're unsure about instead of guessing.

## Possible duplicates

> This is my task list (JSON). Find open tasks (done: false) that may be duplicates or overlap: same action in different words, the same thing in two lists, or a task that's really a step of another. Show each group with the list names and a suggestion (merge, delete one, or make one a step). Don't count completed tasks or repeating tasks that are meant to repeat.
