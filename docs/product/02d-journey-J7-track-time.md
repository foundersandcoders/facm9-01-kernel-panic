# J7 Track time

| | |
| --- | --- |
| Who | Everyone at Yalla |
| When | During the day, or at the end of it |
| Release | 1.0. Suggested as the first slice for the factory |
| Full detail | Rulebook: TIM, HLD-11. Scenarios: J7-01 to J7-14 |

**Note.** The Chrome extension follows the same rules. These pictures show the My work page.

## In short

1. Go to "Your time" at the bottom of My work and choose a day.
2. Add an entry: what it was for, a category, when it started, how long it took, and a description or a GitHub issue.
3. The phase is worked out from the date.
4. Entries add to the tracked hours on the project.

## 1. A day's entries

Omar's Monday, with three entries.

![The Your time card: buttons for previous and next week, a button for each day with the time logged, a list of three entries for Monday, and a panel comparing the week's logged hours with bookings. Numbered markers match the notes below.](img/j7-1-day.png)

1. **Move between weeks.**
2. **The days.** Each shows what is logged. Days in the future cannot be chosen.
3. **An entry.** How long, when, what it was for, the category, and the description or issue. "Timer" means it came from the extension.
4. **Add time.** For the day that is selected.
5. **This week against your bookings.** Hours logged against hours scheduled, for each project and internal booking.

## 2. Add an entry

The form, filled in with a GitHub issue.

![A form with fields for project or internal work, category, started at and time spent, a line saying which phase it counts towards, and a choice between a description and a GitHub issue number. Numbered markers match the notes below.](img/j7-2-form.png)

1. **Project or internal work.** A row you hold on a project, or one of your internal bookings.
2. **Category.** From one list for the whole company.
3. **Started at, and time spent.** In steps of 15 minutes. The start offered is the end of the last entry.
4. **The phase.** Worked out from the date. It is not chosen.
5. **Log it as.** A description, or a GitHub issue number. A number on its own uses the project's repository.

## 3. When an entry overlaps another

Trying to add an entry that starts at 10:00, during another one.

![The same card with the form open and a message at the bottom saying the entry overlaps 09:30 to 11:30 on Riverside Trust, and to change the start time or the length. Numbered markers match the notes below.](img/j7-3-overlap.png)

1. **The start time.** It falls inside the 09:30 to 11:30 entry.
2. **The message.** It names the entry it overlaps and says what to change. In the prototype it appears at the bottom of the screen. The real tool should put it beside the field.

## Rules that matter most

| Rule | In one line |
| --- | --- |
| TIM-03 | Length is in steps of 15 minutes, from 15 minutes to 16 hours. |
| TIM-04, TIM-05 | An entry cannot run past midnight or overlap another. |
| TIM-06, TIM-16 | No future dates. Any past date can be added or changed, and weeks never lock. |
| TIM-09 | The phase comes from the date and is saved with the entry. |
| TIM-10 | An entry adds to the tracked hours for that row and week. |
| TIM-15 | Time logged outside the project's dates still counts. |

## Not pictured

- **Changing and deleting an entry.** With the Edit button on each one.
- **The Chrome extension.** Entries from it appear here, marked "Timer".
