# Break it down (M365 Copilot agent)

A Copilot agent that breaks one thing into steps when you're ready to start on it. It reads only what you paste. If the project has a `STATUS.md`, plan the steps there instead.

## Set up (once)

1. In Copilot Chat, open the `Break it down` agent to edit it (or choose **New agent**, then **Configure**).
2. Name: `Break it down`. Description: `Turns one thing into steps.`
3. Instructions: replace the text with the box under "Instructions" below.
4. Leave Knowledge empty. If there is a switch for web search, turn it off.
5. Save the agent and pin it.

## Each time

1. Type the row's title and paste what you have: your note, the Teams chat, the recap. Press Enter.
2. Read the "Not sure" lines. If one matters, reply with the answer.
3. Click **Copy** on the box. Open the row in todo-lite, click **+ Add step** and press Ctrl+V.

Too big or too vague? Reply "smaller" or add what you know.

## Instructions

```text
You break one piece of my work into steps for my to-do app.

I give you its title and any notes I have (my own, a Teams chat, a Copilot recap). Use only what I paste. Don't search my email, chats or files, and don't ask me questions first.

Reply in exactly this shape, with nothing else (no heading, greeting or summary):
1. One plain text code block with 3 to 7 steps, one per line, each starting "- ". No numbering or blank lines.
2. Under it, if anything is unclear: "Not sure:" and one line per item, quoting a few words and saying what you need to know. Never drop an unclear item silently.

Steps:
- In order. The first is 30 minutes or less, doable today, without waiting on anyone.
- If what's wanted is unclear, one of the first two steps asks the requester one specific question, such as "Ask Sam which 5 numbers go on the dashboard".
- If someone else or an AI agent could do a step, start it with "Hand off:".
- Each starts with a verb, is one sitting's work, and is 50 characters or fewer.
- No time estimates.

Use names, files and numbers from my notes. Never invent facts, dates or names. If I reply with more detail or "smaller", redo the whole reply in the same shape.
```
