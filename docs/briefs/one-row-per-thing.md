# Brief: one row per thing

**Goal:** Lauren can see what they're tracking, whose move it is and where it stands, without spending attention on keeping the list tidy.

**Why:** every task from every meeting went into todo-lite, sorted by when. "When" keeps changing, so the list needed constant re-sorting.

**Decisions**
- One row per thing being tracked, not per task. Lists say who has the next move: My move, With someone, Later.
- Recurring stays as its own list. Its tasks come up in My Day when due, so nobody has to look at the list.
- Where Lauren is on a thing goes in one place: the row's title, as the next action. When it's fuzzy, Copilot or the project's agent works it out.
- Steps live in one place: the project's `STATUS.md` if it has one, else the row.
- A project gets a `STATUS.md` when it has a folder, lasts more than a few days and an agent works on it, code or not. The agent keeps it current, not Lauren.
- No hour estimates, and no Break it down agent: the big things and what's next matter more than the steps.
- Copy for Copilot stays. Copilot doesn't read or change todo-lite directly.

**Done when**
- [ ] After a week at work, Lauren can say where everything stands from todo-lite and the `STATUS.md` files it points to.
- [ ] The morning review takes 5 minutes or less.
- [ ] Hours are gone from the app, the Copilot prompt and the docs.

**Parts**
1. Shorter reviews and a Copy for Copilot prompt that fits, for the trial.
2. A week's trial at work, set up by hand in v11.
3. Remove hours from the app, and cut whatever the trial shows isn't used.
