# Brief: one row per thing

**Goal:** Lauren can see what they're tracking, whose move it is and where it stands, without spending attention on keeping the list tidy.

**Why:** every task from every meeting went into todo-lite, sorted by when. "When" keeps changing, so the list needed constant re-sorting.

**Decisions**
- One row per thing being tracked, not per task. Lists say who has the next move: My move, With someone, Later.
- Recurring stays as its own list. Its tasks come up in My Day when due, so nobody has to look at the list.
- Steps live in one place: the project's `STATUS.md` if it has one, else the row.
- A project gets a `STATUS.md` when it has a folder and lasts more than a few days, code or not. Smaller things keep a note in the row.
- No hour estimates, and no Break it down agent: the big things and what's next matter more than the steps.
- Copy for Copilot stays. Copilot doesn't read or change todo-lite directly.

**Done when**
- [ ] After a week at work, Lauren can say where everything stands from todo-lite and the `STATUS.md` files it points to.
- [ ] The morning review takes 5 minutes or less.
- [ ] Hours are gone from the app, the Copilot prompt and the docs.

**Parts**
1. Shorter reviews, for the trial.
2. A week's trial at work, set up by hand in the current app (v10).
3. Remove hours from the app, make the Copy for Copilot prompt fit one row per thing, and cut whatever the trial shows isn't used.
