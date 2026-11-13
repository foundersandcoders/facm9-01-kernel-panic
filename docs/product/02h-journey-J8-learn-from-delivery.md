# J8 Learn from delivery

| | |
| --- | --- |
| Who | The director of projects and project managers |
| When | During a project, and when it ends |
| Release | 1.1 for the comparison on each project. The table across all projects is later |
| Full detail | Rulebook: HIS-04, PLN-14, ATT-08. Scenarios: J8-01 to J8-04 |

**Note.** This journey has had the least design time, so expect it to change.

## In short

1. When setup finishes, the tool saves the original booking: the end date and the hours for each role.
2. Each project compares the plan now with that.
3. The Projects page lists every project against its original booking.

## 1. Against the original booking

Riverside Trust after Build is pushed back a week and Sprint 2 grows from 40 to 50 hours.

![A table for Riverside Trust showing hours booked, hours scheduled now, the change and hours tracked to date for each of six roles. The project was booked to end in the week of 15 February and now ends a week later. The developer is up 10 hours. Numbered markers match the notes below.](img/j8-1-review.png)

1. **The end date.** When it was booked to end, when it ends now, and the difference.
2. **A role that has changed.** The developer is up 10 hours.
3. **All roles.** Booked, scheduled now, the change, and tracked to date.

## 2. Delivery history

On the Projects page.

![A table of two projects with the end date they were booked for, the end date now, the drift in weeks, hours booked, hours scheduled now and hours tracked to date. Numbered markers match the notes below.](img/j8-2-history.png)

1. **Every project against its original booking.**
2. **Drift.** How many weeks later the project now ends.

## Rules that matter most

| Rule | In one line |
| --- | --- |
| HIS-04 | The original booking is saved when setup finishes: the end date and the hours for each role. |
| PLN-14 | The tool can always say how many weeks later or earlier a project now ends. |
| ATT-08 | A project that ends later than booked has a Watch item. |

## Not pictured

- **Patterns across many projects.** There is not enough data in the prototype to show any.
