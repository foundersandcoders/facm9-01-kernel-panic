# J2 Change the plan

| | |
| --- | --- |
| Who | The project manager |
| When | A client moves a date, someone is away, work takes longer than planned, or a project stalls |
| Release | 1.0 |
| Full detail | Rulebook: PLN, PPL, HLD and HIS. Scenarios: J2-01 to J2-15 |

## In short

1. Open the project. The plan shows the phases, the sessions, and a row of work for each person.
2. Select anything to change it: by dragging, with the keyboard, or in the form underneath.
3. The tool shows what a change does before it happens: the hours a week, who is overbooked, and what else would move.
4. Every change is recorded, and the last one can be undone.

## 1. Read the plan

Riverside Trust in w/c 14 Dec 2026, with Sprint 1 selected.

![The plan for Riverside Trust: a row of phases, a row of sessions and deadlines, then one row of work for each of six people, across weekly columns. Numbered markers match the notes below.](img/j2-1-plan.png)

1. **Phases.** Each has a length in weeks. Moving a phase moves the work and sessions inside it.
2. **Sessions and deadlines.** A dashed outline means the time is still to be agreed with the client.
3. **One row for each person.** Their name and their total hours on this project.
4. **A piece of work.** Its total hours and what that comes to each week. This one is selected.
5. **Client closure.** Hatched weeks get no hours and no sessions.
6. **Hours a week.** Everyone's hours on this project, added up week by week.
7. **A warning.** The red line means Omar is over his agreed hours. He is away the week before, so all 40 hours of Sprint 3 land in w/c 8 Feb.

## 2. Change a piece of work

The form that opens under the plan when Sprint 1 is selected.

![The form for Sprint 1: name, start and end weeks, total hours and phase; who does the work; a red warning about Omar's other bookings; a push back control with a list of what would move; and buttons to split or delete. Numbered markers match the notes below.](img/j2-2-editor.png)

1. **Name, dates, hours and phase.** Changing the dates keeps the hours and changes the weekly load.
2. **Who does this work.** Move the whole piece, or the part from a chosen week, to someone else. Each person's free hours are shown.
3. **What the tool is telling you.** Here, Omar is also booked on Canal Arts and on internal work that week: 46 hours against his 35.
4. **Push back.** Moves this and everything after it by 1 to 12 weeks. The list underneath says what will move, the new end date and any problems, before anything changes.
5. **Split or delete.** Splitting keeps the total hours.

## 3. Share a role between two people

"Hours against the proposal" after Priya is added as a second developer and Sprint 2 is moved to her.

![A table of hours by role and phase. The Developers row shows 120 hours in Build against a range of 120 to 150, with Developer 1, Omar, on 80 hours and Developer 2, Priya, on 40 hours underneath. Numbered markers match the notes below.](img/j2-3-shared-role.png)

1. **One line for the role.** "Developer" becomes "Developers". It is checked against the proposal as a whole: 120 hours in Build against 120 to 150.
2. **The people underneath.** Each person's hours, with no range of their own.
3. **Nothing is outside the proposal.** Moving work between people in the same role never changes the budget.

## 4. Put a project on hold, and resume it

Canal Arts, put on hold while the client confirms new dates.

![The top of the Canal Arts project page, with an On hold label beside the project name, an amber banner explaining what on hold means, and a Resume form with a choice of how many weeks to move the remaining work back. Numbered markers match the notes below.](img/j2-4-on-hold.png)

1. **On hold.** Shown beside the project name, and on the Projects page.
2. **Nothing has moved.** The banner says what on hold does. Hours still count on the Team page, marked as on hold. Nothing automatic goes to the client. The team are told not to work on it.
3. **Resume.** Choose how far to move the remaining work, from nothing to 12 weeks. The number of weeks it has been on hold is offered first.
4. **What moves.** Everything from the week the hold began.

## 5. See what changed, and undo it

The change history after moving Sprint 2 to Priya, then moving Sprint 3 and undoing it.

![The change history: an Undo last change button, then three numbered entries, each with the name of who made it and when. The second entry is struck through because it was undone. Numbered markers match the notes below.](img/j2-5-history.png)

1. **Undo last change.** Steps back one change at a time.
2. **Who and when.** In the prototype the name is always the project manager, because there is no sign-in.
3. **An undone change.** It stays in the history, struck through.

## Rules that matter most

| Rule | In one line |
| --- | --- |
| PLN-04 | A piece of work's hours are spread evenly over its working weeks. Closures and weeks away get none. |
| PLN-08, PLN-09 | Push back moves everything from a week onwards, and shows the effect first. |
| PLN-16 | Work with no working weeks is flagged as an error. |
| PPL-04, PPL-07 | People in the same role share its hours. Moving work between them changes no budget. |
| HLD-02, HLD-07 | On hold moves nothing. Resuming moves everything from the week the hold began. |
| HIS-02, HIS-03 | Undo restores the plan. It cannot take back anything already sent. |

## Not pictured

- **Keyboard.** Arrow keys move the selected item. Shift and an arrow key changes its length (PLN-15).
- **Making a phase longer.** The tool asks whether to push back what follows (PLN-07).
- **On hold on the Team page.** See J6, step 2.
