# J1 Set up a project

Source: `docs/product/product-brief.md`, rules HRS-01 to HRS-04, HRS-06 to HRS-09, HRS-11, PLN-01 to PLN-04, PLN-10, PPL-01, PPL-02, PPL-04 to PPL-06, PPL-10, CAP-08, ATT-07, HIS-01, scenarios J1-01 to J1-09.

## Build order

| Step | What                                                                                                                                                                                                                                                                             | Rules and scenarios                                                                                                                                                           | Needs              | Issue | Status |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ | ----- | ------ |
| 1    | Proposal hours rules as pure functions (`src/domain/proposal/`): a range or single figure, days to hours and back, the hours scheduled at minimum, midpoint or maximum, and whether a role's total in a phase is outside the proposal                                            | HRS-01, HRS-02, HRS-03, HRS-06, HRS-09, PPL-04, PPL-05, ATT-07 (the count only); rule parts of J1-01, J1-02, J1-03, J1-05, J1-07                                              | nothing            |       | to do  |
| 2    | Plan layout rules as pure functions (`src/domain/plan/`): phases laid out from a start date around client closures, a block's hours spread over its working weeks, a role's starting hours split by percentage, and row names for a shared role                                  | PLN-01, PLN-04 (closures only), PLN-10, PPL-06, PPL-10; rule parts of J1-04, J1-05                                                                                            | nothing            |       | to do  |
| 3    | The database holds a project's proposal figures, client closures, work blocks and setup to-do items, and a plain sentence for each change; the seeded Canal Arts has a proposal with no UX lead and a QA tester row with no one on it; none of it is readable without signing in | HRS-01, HRS-02, HRS-07, HRS-08, PLN-03, PLN-10, PPL-02, HIS-01; the "Given" of J1-07 and J1-08                                                                                | j7 step 2          |       | to do  |
| 4    | Setup page, first part: a signed-in person starts a project and enters its name, start date, client closures, phases with their lengths, and hours or days for each role in each phase; it is saved as setup in progress and every correction is recorded                        | HRS-01, HRS-02, HRS-03, HRS-04, PLN-02, PLN-10, PPL-01, HIS-01; J1-02, J1-09; A-01, A-04, A-05, A-06, A-08                                                                    | 1, 3, j7 step 2    |       | to do  |
| 5    | Plan page: shows a project's phases, closures, rows by name, work blocks with their hours each week, "Hours against the proposal" and the setup to-do list, whose items can be marked done                                                                                       | HRS-08, HRS-09, HRS-11, PLN-03, PLN-04, PLN-10, PPL-02, PPL-04, PPL-06; J1-08 (the plan), J1-06 (marking done), J1-03 and J1-05 (what is shown); A-01, A-03, A-05, A-06, A-08 | 1, 2, 3, j7 step 2 |       | to do  |
| 6    | Setup page, second part: choose who is on each row or leave it empty, add a second person to a role with a split, choose the scheduling level, say whether the client agreed it, and create the plan, which opens on the plan page                                               | HRS-06, HRS-07, HRS-08, PLN-01, PLN-10, PPL-02, PPL-04, PPL-06, PPL-10, HIS-01; J1-01, J1-03 (creating), J1-04, J1-05, J1-06; A-01, A-04, A-05, A-06, A-08                    | 2, 4, 5            |       | to do  |
| 7    | On the plan page a row and a work block can be added and a block's hours changed, by form; "Hours against the proposal" follows and each change is in the change history                                                                                                         | HRS-07, HRS-09, PPL-05, PLN-03, HIS-01, ATT-07 (the count only); J1-03 (changed to 6 hours), J1-07; A-01, A-02, A-03, A-04, A-06, A-08                                        | 5                  |       | to do  |
| 8    | Team page, first part: "Work with no one assigned" lists unassigned work by project, role and week, and it adds to no person's hours                                                                                                                                             | PPL-02, CAP-08, PLN-04; J1-08 (the Team page); A-01, A-05, A-06, A-08                                                                                                         | 2, 3, j7 step 2    |       | to do  |

Step 8 starts the Team page, which belongs to J6. J6 has no spec yet and J1-08 needs the list, so the list is planned here; J6 builds the rest of the page on it.

No step serves anything to a client contact, so no client boundary scenario (X-01 to X-07) applies. The tables step 3 adds are internal and stay closed to anyone who is not signed in.

## Scenario coverage

| Scenario | Covered by                                                                                                                                          |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| J1-01    | step 1 (hours at each level); step 6 (the plan is created with them)                                                                                |
| J1-02    | step 1 (the conversion and the switch); step 4 (shown on the setup page)                                                                            |
| J1-03    | step 1 (a single figure, outside the proposal); step 6 (5 hours scheduled at any level); step 7 (changed to 6 hours)                                |
| J1-04    | step 2 (the dates and the empty weeks); step 6 (the plan is created with them)                                                                      |
| J1-05    | step 2 (the split, the refusal, the row names); step 1 (the role checked as a whole); step 6 (the form and its error); step 5 (what the plan shows) |
| J1-06    | step 6 (the item is created); step 5 (it stays until marked done)                                                                                   |
| J1-07    | step 1 (hours where the proposal has none); step 3 (Canal Arts seed); step 7 (adding the row and the hours)                                         |
| J1-08    | step 3 (Canal Arts seed); step 5 (the plan); step 8 (the Team page)                                                                                 |
| J1-09    | step 3 (the sentence in the change history); step 4 (the correction)                                                                                |

## Not planned

| What                                                                                                                                                             | Why                                                                                                                           | Issue |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ----- |
| Sessions at setup, and the session library that setup matches to deliverables                                                                                    | "Not yet covered by the Rulebook": the library and the matching have no rules, and no J1 scenario covers sessions             |       |
| Fixed dates at setup                                                                                                                                             | "Not yet covered by the Rulebook": no rule says what a fixed date does to the plan                                            |       |
| Figures that "could not be read" or are "flagged for checking" (HRS-05), the automatic choice of unit (HRS-03), filling in people named in the proposal (PPL-11) | "Rules that wait for the proposal reader"                                                                                     | none  |
| Reading the proposal with a model                                                                                                                                | Later than version 1 ("What version 1 does")                                                                                  | none  |
| The Needs attention item for hours outside the proposal (ATT-07)                                                                                                 | Needs attention is release 1.1 and belongs to J3. Steps 1 and 7 give the count and show it under "Hours against the proposal" | none  |
| Saving the original booking when setup finishes (HIS-04, PLN-14)                                                                                                 | Checked by J8-01, not by a J1 scenario. J8's spec adds it to the create-plan action of step 6                                 | none  |
| Proposal rates and the budget basis (BRN-01, BRN-03)                                                                                                             | Not in J1's row or scenarios. J3 plans where they are entered                                                                 | none  |
| Free hours shown when choosing a person (PPL-08), and people who are away (CAP-03) in the weekly spread                                                          | J2-09 and J6-03. Step 2 spreads hours around client closures only                                                             | none  |
| Moving, lengthening, splitting and deleting work, handing a row over, undo                                                                                       | J2                                                                                                                            | none  |
| The rest of the Team page: booked hours by person and week, internal work, time away                                                                             | J6                                                                                                                            | none  |

## Assumptions beyond the brief

- "Create a draft plan" means the plan that setup creates and J2 then changes. There is no separate draft and published state for a plan.
- Any signed-in Yalla person can set up a project. The brief gives project managers no separate permission, and the change history names whoever is signed in (HIS-01).
- Setup is saved as it goes, as a project whose setup is in progress. A correction (HRS-04, J1-09) is a change to a figure or phase length that has already been saved; the change history keeps the value before and after.
- A role and phase left empty has no hours in the proposal. Hand entry needs no "No hours here" mark (HRS-05).
- The start date is taken as the Monday of its week. A phase starts on a Monday and ends on the Friday of its last working week.
- A week is a closure week when any of its Monday to Friday falls inside a client closure (PLN-10 does not say). J1-04 only has closures of whole weeks.
- Creating the plan makes one work block for each row in each phase where its role has hours: named after the phase, running the whole phase, with the hours of the chosen level (HRS-06, HRS-07).
- A role can be shared by more than two people at setup; the percentages must still add up to 100 (PPL-10 speaks of two).
- A split share is rounded to the nearest 0.25 hours and the last person takes the remainder, so the shares always add up to the role's hours.
- The midpoint is not rounded: 11.25 to 15 hours gives 13.125.
- The setup to-do list is shown on the plan page and holds one kind of item so far, "Budget level agreed with the client" (HRS-08). Marking it done is recorded in the change history.
- Rows are assigned from the people already in the database. Adding people to the Team page is J6.
- The week-by-week plan in step 5 is read-only apart from the forms of step 7. Drag, arrow keys and the timeline's own scrolling area come with J2.
- Error messages and labels the brief does not give are worded by the builder.
