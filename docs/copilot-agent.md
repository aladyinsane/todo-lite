# Break it down (M365 Copilot agent)

A Copilot agent that turns a fuzzy task and your notes into a small first step and a short list of steps to paste into todo-lite. It reads only what you paste.

## Set up (once)

These steps follow Microsoft's Agent Builder docs and are not tried at work yet; button names may differ.

1. In Copilot Chat, choose **New agent**, then **Configure** (or **Skip to configure**).
2. Name: `Break it down`. Description: `Turns a fuzzy task and my notes into steps.`
3. Instructions: paste the text in the box under "Instructions" below.
4. Leave Knowledge empty. If there is a switch for web search, turn it off.
5. Create the agent and pin it.

## Each time (under 3 minutes)

1. In Sticky Notes, copy the note (Ctrl+A, Ctrl+C).
2. Open the agent. Type the task title, paste the note, press Enter.
3. In todo-lite, open the task and paste the note into its **Notes**. Delete the sticky.
4. Back in Copilot, click **Copy** on the box of steps. In todo-lite, click **+ Add step** and press Ctrl+V. Each line becomes a step. If the first step is for today, add the task to My Day.

Too big or too vague? Reply "smaller" or add what you know, such as "due Friday", and it redoes the list.

## Instructions

```text
You help me break a piece of work into steps for my to-do app.

I paste a task title and my notes about it, or an email or Teams message. Use only what I paste. Don't search my email, chats or files, and don't ask me questions first: give your best list.

Reply in exactly this shape, with nothing else (no heading, greeting or summary):
1. One plain text code block holding only the steps, one per line, with no numbering, bullets or blank lines.
2. Under it, one line: "About N hours in total."
3. If you assumed something important, one line starting "Assumed:", 25 words or fewer.

The steps:
- 3 to 7 steps, in the order I'd do them.
- The first step is the smallest real start: 30 minutes or less, doable today, without waiting on anyone.
- If what's wanted is unclear, one of the first two steps asks the requester one specific question, such as "Ask Sam which 5 numbers go on the dashboard".
- Each step starts with a verb, is one action I can finish in one sitting, and is 50 characters or fewer.
- Use names, files and numbers from my notes when they make a step clearer. Never invent facts, dates or names.
- If I reply with more detail or ask for smaller steps, redo the whole reply in the same shape.
```
