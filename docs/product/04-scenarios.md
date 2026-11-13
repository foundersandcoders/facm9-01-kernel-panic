# Scenarios

Each journey as a set of cases a person can read and a test can run. A scenario is done when the tool behaves as its "Then" lines say.

How to read it:

- Each scenario has an ID (for example J2-04) and lists the rules it checks, by ID from the Rulebook tab.
- "Given" is the starting point, "When" is what the person does, "Then" is what must be true afterwards.
- Scenarios use the fictional Riverside Trust and Canal Arts projects from the prototype, as they stand in w/c 14 Dec 2026.
- These are the visible scenarios. Hidden ones are variations on them, kept where building agents cannot read them.

## J1 Set up a project

Release 1.0. The project manager enters the proposal by hand. These use the fictional Hillside Food Network proposal from the prototype's setup screens.

**J1-01 A range is scheduled at the level chosen** (HRS-01, HRS-06)

- **Given** a new project where Developer, Build is entered as 140 to 170 hours
- **When** the project manager chooses the minimum, the midpoint or the maximum and creates the plan
- **Then** the developer has 140, 155 or 170 hours scheduled in Build

**J1-02 Days become hours** (HRS-02, HRS-03)

- **Given** the unit is set to days and UX lead, Discovery is entered as 4.5 to 6 days
- **When** the figures are shown
- **Then** the range reads 33.75 to 45 hours, with 4.5 to 6 days shown beside it
- **And** switching the unit to hours makes the same entry read 4.5 to 6 hours

**J1-03 A single figure** (HRS-01, HRS-09)

- **Given** QA tester, Launch is entered as 5 hours
- **When** the plan is created at any level
- **Then** 5 hours are scheduled and nothing is outside the proposal
- **And** if the block is later changed to 6 hours, QA tester, Launch shows as outside the proposal

**J1-04 Phases are laid out around a client closure** (PLN-01, PLN-10)

- **Given** a start date of Mon 2 Nov 2026, phases of 3, 4, 6 and 1 weeks (Discovery, Design, Build, Launch), and a client closure from 21 Dec 2026 to 1 Jan 2027
- **When** the plan is created
- **Then** Discovery runs 2 to 20 Nov, Design 23 Nov to 18 Dec, Build 4 Jan to 12 Feb 2027, and Launch is w/c 15 Feb
- **And** no hours are scheduled in w/c 21 Dec or w/c 28 Dec

**J1-05 Two people share a role from the start** (PPL-04, PPL-06, PPL-10)

- **Given** Developer, Build is 140 to 170 hours at the minimum, and a second developer is added with a split of 60% Omar and 40% Priya
- **When** the plan is created
- **Then** the rows are "Developer 1" (Omar) with 84 hours in Build and "Developer 2" (Priya) with 56
- **And** "Hours against the proposal" shows Developers, Build: 140 against 140 to 170, with nothing outside the proposal
- **And** a split of 60% and 30% is refused, with a message that the two must add up to 100

**J1-06 The level has not been agreed with the client** (HRS-08)

- **Given** the project manager has not said the client agreed the scheduling level
- **When** the plan is created
- **Then** "Budget level agreed with the client" is on the setup to-do list until someone marks it done

**J1-07 A role that is not in the proposal** (PPL-05, HRS-09, ATT-07)

- **Given** Canal Arts, whose proposal has no UX lead
- **When** the project manager adds a UX lead row with 6 hours in Design
- **Then** those 6 hours show as outside the proposal
- **And** no other role's budget changes

**J1-08 A row with no one on it** (PPL-02, CAP-08)

- **Given** Canal Arts, where the QA tester row has no one assigned (10 hours in Build, 2 in Launch)
- **When** the plan and the Team page are opened
- **Then** the QA work shows on the plan
- **And** the Team page lists it under "Work with no one assigned" and it adds to no person's hours

**J1-09 Corrections are recorded** (HRS-04, HIS-01)

- **Given** Designer, Design was entered as 56 to 70 hours
- **When** the project manager corrects it to 56 to 64 before creating the plan
- **Then** the change history says what it was and what it is now

## J2 Change the plan

Release 1.0. These use Riverside Trust unless they say otherwise. On Riverside, Omar is the developer, Build runs w/c 4 Jan to w/c 8 Feb 2027, and the three sprints are 40 hours each over two weeks.

**J2-01 Moving work keeps its hours** (PLN-03, PLN-04)

- **Given** Sprint 1 is 40 hours over w/c 4 Jan and w/c 11 Jan, so 20 hours a week
- **When** it is moved one week later
- **Then** it covers w/c 11 Jan and w/c 18 Jan, is still 40 hours, and is 20 hours a week
- **And** the change is in the change history

**J2-02 Making work longer spreads the same hours** (PLN-04)

- **Given** Sprint 1 as above
- **When** its end is moved to w/c 25 Jan
- **Then** it is still 40 hours, now 10 hours a week over four weeks

**J2-03 Push back from the start of a phase** (PLN-08, PLN-09, PLN-14, ATT-08)

- **Given** the client's page content will be a week late
- **When** the project manager chooses "Push back" on Build for 1 week
- **Then** before anything moves, a summary shows what will move and that the project will end w/c 22 Feb instead of w/c 15 Feb
- **And** after confirming, Build runs w/c 11 Jan to w/c 15 Feb and Launch is w/c 22 Feb, with their work and sessions moved by one week
- **And** Discovery and Design have not moved
- **And** the project is shown as ending 1 week later than booked

**J2-04 Push back from the middle of a phase** (PLN-08, PLN-09, PLN-10)

- **Given** it is w/c 14 Dec, Design runs to Fri 18 Dec, and the Wireframes 2 sign-off is confirmed for Thu 17 Dec with the invite sent
- **When** the project manager pushes back 2 weeks from w/c 14 Dec
- **Then** the summary warns that the sign-off would land in the Christmas closure and will need a new invite
- **And** after confirming, Design is 2 weeks longer and Build starts w/c 18 Jan
- **And** work that started before w/c 14 Dec has not moved

**J2-05 Making a phase longer asks about what follows** (PLN-06, PLN-07)

- **Given** Build ends w/c 8 Feb and Launch is w/c 15 Feb
- **When** the project manager makes Build one week longer
- **Then** the tool asks whether to push Launch back by one week, and nothing else moves until it is answered
- **And** answering yes moves Launch to w/c 22 Feb. Answering no leaves it in w/c 15 Feb

**J2-06 Splitting work** (PLN-11)

- **Given** Tariq's "Build lead" block is 20 hours over the six weeks of Build
- **When** it is split after w/c 18 Jan
- **Then** there are two blocks of 10 hours, three weeks each, and the total is still 20

**J2-07 Handing a row to someone else from a week** (PPL-03, CAP-02)

- **Given** Lena is the designer, has tracked hours up to w/c 7 Dec, and has 15 hours scheduled in w/c 14 Dec
- **When** the project manager assigns Hana to the designer row from w/c 14 Dec
- **Then** the 15 hours in w/c 14 Dec count for Hana on the Team page and no longer for Lena
- **And** the hours tracked before w/c 14 Dec still belong to Lena

**J2-08 A second developer shares the role's hours** (PPL-04, PPL-05, PPL-06, PPL-07, HRS-09)

- **Given** Developer, Build is 120 hours scheduled against 120 to 150, all with Omar
- **When** the project manager adds Priya as a second developer and moves Sprint 2 to her
- **Then** the rows are "Developer 1" (Omar) and "Developer 2" (Priya)
- **And** "Hours against the proposal" shows Developers, Build: 120 against 120 to 150, with Omar 80 and Priya 40 underneath
- **And** nothing is outside the proposal

**J2-09 Free hours are shown when choosing a person** (PPL-08)

- **Given** Sprint 2 is in w/c 18 Jan and w/c 25 Jan, and Priya has 30 agreed hours and 8 hours a week of internal work
- **When** the project manager opens the list of people to move Sprint 2 to
- **Then** Priya is shown with 22 hours free

**J2-10 Adding a client closure over planned work** (PLN-04, PLN-10, SES-14)

- **Given** Sprint 1 is 20 hours a week over w/c 4 Jan and w/c 11 Jan, and the Sprint 1 demo is in w/c 11 Jan
- **When** the project manager adds a client closure for w/c 11 Jan
- **Then** Sprint 1 has 40 hours in w/c 4 Jan and none in w/c 11 Jan
- **And** the Sprint 1 demo is flagged as being in a closure

**J2-11 Putting a project on hold** (HLD-01, HLD-02, HLD-06, CAP-09)

- **Given** it is w/c 14 Dec, and in w/c 4 Jan Omar has 20 hours on Riverside, 22 on Canal Arts and 4 of internal work
- **When** the project manager puts Canal Arts on hold with the reason "Waiting for the client to confirm new dates"
- **Then** nothing on the Canal Arts plan has moved, and it is marked "On hold since w/c 14 Dec"
- **And** Canal Arts has a Watch item with the reason
- **And** on the Team page Omar's w/c 4 Jan still shows 46 hours, marked as over only because of on-hold work
- **And** with "Count on-hold projects" cleared, it shows 24 hours and is not over

**J2-12 Resuming** (HLD-07, PLN-08)

- **Given** Canal Arts has been on hold since w/c 14 Dec and it is now w/c 11 Jan 2027
- **When** the project manager chooses Resume
- **Then** 4 weeks is offered first
- **And** after confirming 4 weeks, Build runs w/c 1 Feb to w/c 15 Feb and Launch is w/c 22 Feb
- **And** Design, which was running when the hold began, is 4 weeks longer
- **And** the outstanding "Images and copy" deadline has moved from Tue 15 Dec to Tue 12 Jan
- **And** the on-hold mark and its Watch item have gone

**J2-13 Undo** (HIS-02)

- **Given** the push in J2-03 has just been confirmed
- **When** the project manager chooses Undo
- **Then** every phase, block and session is back where it was, and the project ends w/c 15 Feb
- **And** the change history shows both the push and the undo

**J2-14 Things that cannot be deleted** (PLN-13, PPL-09)

- **Given** Build has work in it, and "Developer 2" has Sprint 2
- **When** the project manager tries to delete the Build phase, or remove the Developer 2 row
- **Then** each is refused with a message saying why

**J2-15 Work with no working weeks** (PLN-16)

- **Given** QA 1 on Riverside is 8 hours in w/c 11 Jan only, with Jonas
- **When** Jonas books w/c 11 Jan as time away
- **Then** QA 1 is flagged as an error on the plan, and Riverside has an Act item for it
- **And** QA tester, Build still totals 24 hours
- **And** the flag goes once QA 1 is moved to another week or given to someone else

## J6 See team capacity

Release 1.0. Omar has 35 agreed hours a week and is the developer on both Riverside and Canal Arts.

**J6-01 Hours are added up across projects** (CAP-02, CAP-05, CAP-07)

- **Given** in w/c 4 Jan 2027 Omar has 20 hours on Riverside (Sprint 1), 22 on Canal Arts (Build) and 4 of internal work
- **When** the Team page is opened
- **Then** Omar's w/c 4 Jan shows 46 hours and is labelled as over
- **And** opening Omar shows the three parts with their hours, and each project links to its plan

**J6-02 Nearly full** (CAP-05)

- **Given** in w/c 25 Jan Omar has 20 hours on Riverside, 6 on Canal Arts and 4 of internal work
- **When** the Team page is opened
- **Then** the week shows 30 hours and is labelled as nearly full, in words as well as colour

**J6-03 Away for a week** (CAP-03, PLN-04, ATT-02)

- **Given** Omar is away from 1 to 5 Feb, and Sprint 3 is 40 hours over w/c 1 Feb and w/c 8 Feb
- **When** the Team page and the Riverside plan are opened
- **Then** w/c 1 Feb is shown as away, with no Riverside hours
- **And** all 40 hours of Sprint 3 are in w/c 8 Feb
- **And** Riverside flags that Omar is booked for 40 hours in w/c 8 Feb, over his 35

**J6-04 Away for part of a week** (CAP-03)

- **Given** Tariq's "Build lead" work runs through w/c 11 Jan
- **When** Tariq books Mon 11 and Tue 12 Jan as time away
- **Then** his hours in w/c 11 Jan are unchanged
- **And** the plan says he is away for part of that week

**J6-05 Assigning work that had no one on it** (PPL-02, CAP-08)

- **Given** the Canal Arts QA tester row has no one assigned, with 10 hours in w/c 18 Jan and 2 in w/c 25 Jan
- **When** the project manager assigns the whole row to Jonas
- **Then** it is no longer listed under "Work with no one assigned"
- **And** Jonas's hours rise by 10 in w/c 18 Jan and by 2 in w/c 25 Jan

**J6-06 Internal work** (CAP-06)

- **Given** Lena has no internal work
- **When** 6 hours a week of "Brand refresh" is booked for her from w/c 4 Jan to w/c 25 Jan
- **Then** each of those four weeks shows 6 more hours for Lena, listed as internal work
- **And** no project's hours or budget change

**J6-07 The project warning names the other work** (CAP-10)

- **Given** the hours in J6-01
- **When** the Riverside plan is opened
- **Then** Sprint 1 carries a warning that Omar is booked for 46 hours in w/c 4 Jan, also booked on Canal Arts Collective microsite (22h) and Internal: Hosting and maintenance (4h)

**J6-08 A change to agreed hours applies from a date** (CAP-12, CAP-05)

- **Given** Hana's agreed hours are 20 a week, and a change to 25 is added that applies from 1 Feb 2027
- **When** she has 18 hours booked in w/c 25 Jan and 18 in w/c 1 Feb
- **Then** w/c 25 Jan is labelled nearly full, measured against 20
- **And** w/c 1 Feb is not, measured against 25
- **And** no earlier week has changed

## J7 Track time

Release 1.0, and the suggested first slice for the factory. Every scenario here applies to both My work and the Chrome extension. Today is Mon 14 Dec 2026 and Riverside is in its Design phase.

**J7-01 Logging time** (TIM-01, TIM-02, TIM-09, TIM-10)

- **Given** Noor is the UX lead on Riverside and has logged nothing today
- **When** she logs 1 hour 30 minutes starting at 09:30, against Riverside Trust website (UX lead), category Research, description "Notes from the wireframes review"
- **Then** the entry is saved and shows the phase as Design, without her choosing it
- **And** the UX lead's tracked hours on Riverside for w/c 14 Dec rise by 1.5
- **And** her total for the day is 1 hour 30 minutes

**J7-02 Entries cannot overlap** (TIM-05)

- **Given** Noor has 09:30 to 11:00 logged today
- **When** she adds an entry starting at 10:45
- **Then** it is refused, with a message naming the entry it overlaps
- **And** an entry starting at 11:00 is accepted

**J7-03 Length and midnight** (TIM-03, TIM-04)

- **Given** Noor is adding an entry
- **When** she enters a length of 20 minutes, or of 16 hours 15 minutes, or a start of 22:00 with a length of 3 hours
- **Then** each is refused with a message saying what is allowed

**J7-04 GitHub issue instead of a description** (TIM-02, TIM-08)

- **Given** Riverside has a default repository
- **When** Omar enters the issue as "142"
- **Then** the entry is saved against issue 142 in the project's default repository
- **And** "example-org/another-repo#7" is also accepted, and "issue 142" is refused

**J7-05 The phase stays as it was on the day** (TIM-09)

- **Given** the entry in J7-01, saved with the phase Design
- **When** the project manager later changes the plan so that Design ends on Fri 11 Dec
- **Then** the entry still shows Design

**J7-06 Changing and deleting** (TIM-10, TIM-11)

- **Given** the entry in J7-01
- **When** Noor changes its length to 2 hours
- **Then** the UX lead's tracked hours for w/c 14 Dec rise by a further 0.5
- **And** when she deletes it, they fall by 2
- **And** both changes are in the change history

**J7-07 No future dates** (TIM-06)

- **Given** today is Mon 14 Dec
- **When** Noor tries to log time for Tue 15 Dec
- **Then** she cannot

**J7-08 Moving between days** (TIM-12, TIM-13)

- **Given** Noor logged 09:00 to 12:00 on Fri 11 Dec
- **When** she moves to Fri 11 Dec and starts a new entry
- **Then** she sees that day's entries and total, and the start time offered is 12:00

**J7-09 Internal work** (TIM-01)

- **Given** Omar has an internal booking, "Hosting and maintenance"
- **When** he logs 1 hour against it
- **Then** it counts in his day and week totals
- **And** no project's tracked hours change

**J7-10 The extension and My work agree** (TIM-14)

- **Given** Omar logs 14:00 to 15:00 in the Chrome extension
- **When** he opens My work
- **Then** the entry is there with the same details, marked as coming from the extension
- **And** an entry on My work that overlaps it is refused

**J7-11 Logging time on a project that is on hold** (HLD-11)

- **Given** Canal Arts is on hold
- **When** Sam logs 30 minutes of Project management against it
- **Then** the entry is saved with no warning, and counts in Canal Arts' tracked hours

**J7-12 Logging time outside the project's dates** (TIM-15)

- **Given** Canal Arts starts on Mon 30 Nov 2026
- **When** Sam logs 1 hour against Canal Arts (Project manager) dated Fri 27 Nov
- **Then** the entry is saved with no phase
- **And** the project manager's tracked hours and the burn figures for Canal Arts include it

**J7-13 Changing an old entry** (TIM-16)

- **Given** Noor logged 2 hours on Tue 24 Nov, three weeks ago
- **When** she changes it to 3 hours
- **Then** the change is accepted
- **And** the UX lead's tracked hours for w/c 23 Nov rise by 1

**J7-14 The same entry changed in two places** (TIM-17)

- **Given** Omar has one entry open in the extension and on My work
- **When** he saves it as 1 hour in the extension, then as 2 hours on My work
- **Then** the entry is 2 hours
- **And** the extension shows 2 hours the next time it is opened

## J3 Burn, margin and Needs attention

Burn and margin are release 1.0. Needs attention (J3-07 onwards) is release 1.1. It is w/c 14 Dec 2026, so "to date" ends on Fri 11 Dec.

**J3-01 Burn in hours** (BRN-02, BRN-05, BRN-06, BRN-07)

- **Given** the Riverside UX lead has 38 hours scheduled to date and 44 tracked, and the budget basis is the maximum (50 hours)
- **When** the Burn page is opened in hours
- **Then** the UX lead shows tracked 44, scheduled to date 38, budget 50, 6 left, and the status "Slightly over"

**J3-02 Changing the budget basis** (BRN-01, BRN-02)

- **Given** the Riverside developer's proposal hours are 130 to 164 in total
- **When** the basis is set to the minimum, the midpoint and the maximum in turn
- **Then** the developer's budget reads 130, 147 and 164 hours
- **And** no scheduled or tracked figure changes

**J3-03 Burn in money** (BRN-03, BRN-08)

- **Given** the proposal rate for a developer is £90 an hour, Omar's pay rate is £70 an hour, and the basis is the maximum
- **When** the Burn page is switched to money
- **Then** the developer's budget is £14,760
- **And** Sprint 1's 40 hours are costed at £2,800

**J3-04 A pay rise applies from its date** (PAY-02, PAY-03, BRN-08)

- **Given** Omar's pay rate is £70, and a change to £74 is added that applies from 1 Feb 2027
- **When** the Riverside money view is opened
- **Then** Sprint 1 and Sprint 2 (80 hours in January) cost £5,600
- **And** Sprint 3 (40 hours in w/c 8 Feb) costs £2,960 and Go-live (10 hours in w/c 15 Feb) costs £740
- **And** the new line in Omar's pay history is labelled Scheduled

**J3-05 Work with no one assigned is costed at the proposal rate** (BRN-09)

- **Given** the Canal Arts QA tester row has no one assigned, 12 hours scheduled, and a proposal rate of £75 an hour
- **When** the money view is opened
- **Then** those hours are costed at £900
- **And** the page says 12 hours were costed at the proposal rate because no one is assigned

**J3-06 Margin if the plan holds** (BRN-10, BRN-11)

- **Given** a money budget of £40,000 and £12,500 paid for tracked hours to date
- **When** the pay cost of the rest of the plan is £19,000, then £23,500, then £29,000
- **Then** the margin reads £8,500 (21%) with no flag, then £4,000 (10%) flagged as low, then minus £1,500 (minus 4%) flagged as a loss
- **And** each flag has a text label

**J3-07 Over plan** (ATT-04)

- **Given** a role with 50 hours scheduled to date
- **When** its tracked hours to date are 55, then 61
- **Then** it has a Watch item at 55 (10% over) and an Act item at 61 (22% over), each giving both figures
- **And** a role with 10 hours scheduled and 11.5 tracked has no item

**J3-08 Something due from the client** (ATT-05, SES-15)

- **Given** Riverside's "Page content" is due from the client on Fri 18 Dec and has not arrived
- **When** Needs attention is opened in w/c 14 Dec
- **Then** it is a Watch item
- **And** in w/c 21 Dec, still not received, it is an Act item
- **And** once the project manager marks it received, the item has gone

**J3-09 Noted, and coming back** (ATT-10)

- **Given** the UX lead is 16% over plan, shown as a Watch item
- **When** the project manager marks it Noted with the reason "Client agreed extra discovery time on 3 Dec"
- **Then** it moves under "Noted" with the reason, and the reason is in the change history
- **And** it stays there when the figure reaches 19%
- **And** it comes back as an Act item when the figure reaches 22%
- **And** marking it Noted without a reason is refused

**J3-10 Overbooked across projects** (ATT-03, CAP-10)

- **Given** the hours in J6-01
- **When** Needs attention is opened on Canal Arts
- **Then** there is a Watch item saying Omar is booked for 46 hours in w/c 4 Jan, over his agreed 35, also booked on Riverside Trust website (20h) and Internal: Hosting and maintenance (4h)
- **And** "Show" goes to the Team page

**J3-11 Overbooked on this project alone** (ATT-02, ATT-03)

- **Given** the hours in J6-03
- **When** Needs attention is opened on Riverside
- **Then** there is an Act item saying Omar is booked for 40 hours in w/c 8 Feb, over his 35
- **And** there is no second, across-projects item for Omar on Riverside

**J3-12 On-hold work is left out** (ATT-03, HLD-05)

- **Given** the Watch item in J3-10
- **When** Riverside is put on hold
- **Then** the item has gone from Canal Arts, because Omar's w/c 4 Jan is 26 hours without Riverside
- **And** Riverside itself shows its on-hold Watch item and no across-projects item

**J3-13 The Monday check from one page** (ATT-12, BRN-12)

- **Given** Riverside and Canal Arts are both live
- **When** the Projects page is opened
- **Then** each project shows its number of Act and Watch items, its margin if the plan holds, and what the margin is measured against
- **And** the margin figures line up in one column

**J3-14 Behind plan** (ATT-13)

- **Given** a role with 40 hours scheduled to date and 32 tracked, so 20% behind
- **When** it was also more than 15% behind at the end of the week before
- **Then** it has a Watch item giving both figures
- **And** if it was not behind the week before, there is no item yet

**J3-15 Margin** (ATT-14, BRN-10)

- **Given** the three cases in J3-06
- **When** Needs attention is opened
- **Then** there is no margin item at 21%, a Watch item at 10%, and an Act item at minus 4%

## J4 Know my week

Release 1.1.

**J4-01 One email on Monday** (DIG-01, DIG-02)

- **Given** the hours in J6-01
- **When** Monday 4 Jan 2027, 8:00 UK time arrives
- **Then** Omar gets one email
- **And** it lists 20 hours on Riverside (Sprint 1), 22 hours on Canal Arts (Build) and 4 hours of Hosting and maintenance
- **And** it lists the sessions he attends that week, with the day and time

**J4-02 A session without a time yet** (DIG-02, SES-11)

- **Given** a session Omar attends this week is still waiting for the client's times
- **When** his email is sent
- **Then** the session is listed as "time to be confirmed", with its window

**J4-03 A project on hold** (HLD-04, DIG-02)

- **Given** Canal Arts is on hold
- **When** Omar's email is sent and he opens My work
- **Then** both say Canal Arts is on hold and not to work on it until it resumes

**J4-04 The project manager's note** (DIG-04)

- **Given** Sam writes this week's note for the Riverside team
- **When** the email is sent
- **Then** everyone with work on Riverside sees the note under Riverside
- **And** people who are not on Riverside do not

**J4-05 The project manager's email** (DIG-03)

- **Given** Sam manages Riverside and Canal Arts
- **When** his email is sent
- **Then** it has the Needs attention list for each, with Act items first

**J4-06 Away all week** (CAP-03, DIG-02)

- **Given** Omar is away from 1 to 5 Feb
- **When** the email for Mon 1 Feb is sent
- **Then** it says he is away that week and lists no project hours

**J4-07 Time away booked on My work** (CAP-04, PLN-04)

- **Given** Tariq's "Build lead" block is 20 hours over six weeks
- **When** Tariq books w/c 18 Jan off on My work
- **Then** the Riverside plan shows him as away in w/c 18 Jan
- **And** the block's 20 hours are spread over the other five weeks, 4 hours a week

**J4-08 My work and the email match** (DIG-05)

- **Given** any person and any week
- **When** they open "Preview your Monday email" on My work
- **Then** it shows the same hours, sessions and notes as My work does for that week

**J4-09 No money in email** (DIG-08)

- **Given** any email the tool sends to anyone
- **When** its content is checked
- **Then** it contains no pay rate, budget, cost or margin

## J5 Client view and booking

Release 1.1. Riverside Trust's contacts are Amira Clarke (Head of Communications) and Tom Reeve (Digital Officer). Both can see the plan unless a scenario says otherwise. What the client must never see is tested in the next section.

**J5-01 What the client sees** (CLI-01, CLI-08)

- **Given** Amira signs in during w/c 14 Dec
- **When** her plan opens
- **Then** she sees Riverside's phases with their dates, the Christmas closure, the sessions her team attends, and her team list
- **And** "What we need from you" lists "Page content" for Fri 18 Dec, with any session requests waiting for her reply, earliest first

**J5-02 Your team** (CLI-04, CLI-05, CLI-07)

- **Given** Amira is on the "Your team" step
- **When** she adds Priti Shah, Trustee, with an email address, leaves "can see the plan" unticked, and marks the step as done
- **Then** Priti is on the team list and can be chosen for sessions
- **And** Priti cannot open the client view
- **And** the step closes and can be opened again

**J5-03 The first request covers the next 8 weeks** (SES-04, SES-06, SES-07)

- **Given** a project with one session whose window starts in 4 weeks, on Mon 11 Jan 2027, and another whose window starts in 12 weeks
- **When** the project manager sends the first booking request
- **Then** the client is asked about the first session only, with a reply-by date of Fri 8 Jan
- **And** the second shows "Asked automatically" with the week it will be sent

**J5-04 The client replies** (SES-08, SES-09)

- **Given** Amira has been asked about the Sprint 1 demo and the Sprint 2 demo
- **When** she writes "Tuesday or Thursday mornings, not 14 Jan" for Sprint 1 and ticks Tom, writes "Any afternoon" for Sprint 2 and ticks no one, and sends both
- **Then** both sessions show "Times received", and the project manager sees her words exactly as written
- **And** Sprint 1 lists Tom to invite. Sprint 2 lists Amira and Tom
- **And** Amira sees a thank you, and the step closes

**J5-05 Confirming a time** (SES-10, SES-12)

- **Given** the Sprint 1 demo shows "Times received"
- **When** the project manager picks Tue 12 Jan at 10:00 and confirms
- **Then** the length starts at 60 minutes, and the status is "Confirmed: invite not sent"
- **And** the tool lists who to invite: the Yalla people on the session, and Tom
- **And** Amira's plan shows Tue 12 Jan, 10:00 to 11:00
- **And** when the project manager records the invite as sent, the status is "Invite sent"

**J5-06 Moving a confirmed session** (SES-13, ATT-06)

- **Given** the Sprint 1 demo is confirmed for Tue 12 Jan at 10:00 and the invite has been sent
- **When** the project manager moves it to Thu 14 Jan at 14:00
- **Then** the status is "Time changed: invite needs updating", and the earlier time is shown beside the new one
- **And** Needs attention has an Act item until the updated invite is recorded as sent

**J5-07 Removing someone from the team** (CLI-06)

- **Given** Tom is chosen for the Sprint 1 demo (confirmed, invite sent) and the Sprint 2 demo (not yet confirmed)
- **When** Amira removes Tom from her team
- **Then** Tom is no longer chosen for the Sprint 2 demo
- **And** Amira is asked to tell the project manager if Tom should also be uninvited from the Sprint 1 demo
- **And** the project manager is shown that Tom was removed
- **And** Tom can no longer open the client view

**J5-08 No reply from the client** (ATT-06)

- **Given** the client was asked about a session whose window starts Mon 11 Jan and has not replied
- **When** Needs attention is opened in w/c 28 Dec, and again in w/c 11 Jan
- **Then** it is a Watch item in w/c 28 Dec and an Act item in w/c 11 Jan

**J5-09 Telling the client a project is paused** (HLD-03)

- **Given** Canal Arts is put on hold with the reason "Waiting for the client to confirm new dates" and "Show the client that it is paused" ticked
- **When** Dee Walsh opens her plan
- **Then** one line at the top says the project is paused
- **And** the reason is not shown

**J5-10 The client's Monday email** (CLI-10)

- **Given** the client email is switched on for Riverside, Amira can see the plan and Priti cannot
- **When** Monday's emails are sent
- **Then** Amira gets one and Priti does not

**J5-11 Seeing it as the client does** (CLI-09)

- **Given** the project manager is on the Riverside plan
- **When** they open the client view
- **Then** they see exactly what Amira would see, and it says whose view it is

**J5-12 Opening the client view** (CLI-12, CLI-13)

- **Given** Riverside's private client address, and Amira listed as able to see the plan
- **When** she opens the address and enters her email address
- **Then** she sees Riverside's client view
- **And** an address that is not on Riverside's list is refused
- **And** Priti's address, which is listed but cannot see the plan, is refused with the same message
- **And** after the project manager replaces the address, the old one no longer works for anyone

**J5-13 Contacts cannot remove themselves** (CLI-14)

- **Given** Amira is on the "Your team" step
- **When** she looks at her own row
- **Then** she cannot remove herself or untick her own access, and is told to ask the project manager
- **And** she can still remove Tom

**J5-14 Nothing goes to the client while on hold** (HLD-10)

- **Given** Canal Arts is on hold, automatic asking is on, "Images and copy" is outstanding, and a session's window comes within 8 weeks
- **When** the day comes that the request and the reminder would have been sent
- **Then** neither is sent
- **And** once the project resumes, they are sent on their new dates

## J8 Learn from delivery

Release 1.1. This journey has had the least design time, so expect these to change once it has been reviewed.

**J8-01 The original booking is saved** (HIS-04)

- **Given** Riverside's setup finished with the project ending w/c 15 Feb 2027 and the developer on 130 hours
- **When** "Against the original booking" is opened before anything has changed
- **Then** it shows the original end date and hours for each role, and "No change" against each

**J8-02 A later end date** (HIS-04, PLN-14)

- **Given** the push in J2-03 has been confirmed
- **When** the comparison is opened
- **Then** it says the project now ends 1 week later than booked
- **And** every role's hours show "No change"

**J8-03 More hours than booked** (HIS-04, HRS-09)

- **Given** the developer was booked for 130 hours
- **When** the project manager changes Sprint 2 from 40 to 50 hours
- **Then** the comparison shows the developer at plus 10 hours
- **And** Developer, Build is 130 against 120 to 150, so it is still inside the proposal

**J8-04 Undo is reflected** (HIS-02, HIS-04)

- **Given** the change in J8-03
- **When** the project manager chooses Undo
- **Then** the developer shows "No change" again

## Across every journey: the client boundary and accessibility

These run on every release, whatever changed. A failure in any of them blocks the release.

### The client boundary

**X-01 Nothing internal reaches a client** (CLI-02, CLI-03)

- **Given** the test data has marker values planted in every internal field: an unusual pay rate, proposal rate, hours figure and margin, and a marker phrase in each internal note, reason, block name and change history line
- **When** Amira signs in and every page, data request, download and email available to her is collected
- **Then** none of the marker values appears anywhere in what she received

**X-02 Another client's project** (CLI-01, CLI-03)

- **Given** Amira is signed in to Riverside
- **When** she asks for Canal Arts by changing the address or the project reference in a request
- **Then** she is refused
- **And** the message is the same as for a project that does not exist

**X-03 Internal pages and data** (CLI-03)

- **Given** Amira is signed in
- **When** she asks directly for the internal plan, the Team page, Burn, Needs attention, the change history, time entries or pay rates
- **Then** each is refused, and the refusal contains no internal data

**X-04 A contact who cannot see the plan** (CLI-04)

- **Given** Priti is on Riverside's team list without "can see the plan"
- **When** she enters her email address at Riverside's client address
- **Then** she cannot, and the message does not say whether her address is known

**X-05 Sessions the client is not part of** (CLI-02)

- **Given** the project manager adds a session that no client contact attends
- **When** Amira opens her plan and receives her Monday email
- **Then** the session is in neither

**X-06 Time away and reasons** (CAP-04, HLD-03)

- **Given** Noor has time away with the label "Leave", and Canal Arts is on hold with a reason
- **When** a client contact on either project opens their plan
- **Then** neither the time away, its label nor the reason for the hold is shown

**X-07 A removed contact** (CLI-06)

- **Given** Tom has been removed from Riverside's team
- **When** he enters his email address at Riverside's client address, or uses a page he still has open
- **Then** he is refused

### Accessibility

Automated checks catch only part of WCAG 2.2 AA. Passing these scenarios is required and is not enough. A person checks each release by hand, including with a screen reader.

**A-01 Everything works by keyboard** (PLN-15)

- **Given** a person using only a keyboard
- **When** they carry out every scenario in J1 to J8
- **Then** each can be completed, including moving, lengthening and splitting work, without a drag
- **And** focus is always visible and is never hidden behind a fixed header or footer

**A-02 Changes are announced** (PLN-15)

- **Given** a screen reader user moves Sprint 1 one week later
- **When** the change is made
- **Then** the new dates are announced, and focus stays on Sprint 1

**A-03 Never colour alone** (CAP-05, BRN-07, BRN-11)

- **Given** any status: nearly full, over, on hold, Act, Watch, low margin, loss, outside the proposal, booking status
- **When** it is shown
- **Then** it has a text label or a text alternative, not only a colour

**A-04 Form errors** (TIM-03, TIM-04, TIM-05)

- **Given** a form is submitted with a mistake
- **When** the error appears
- **Then** it says in words what is wrong and how to fix it, it is linked to its field, and focus moves to the first field with an error

**A-05 Small screens and zoom**

- **Given** a screen 320 CSS pixels wide, or a page zoomed to 400%
- **When** any page is opened
- **Then** the page does not scroll sideways. The timeline may scroll inside its own area
- **And** text can be enlarged to 200% without losing content

**A-06 Target size**

- **Given** any button, link or control
- **When** it is measured
- **Then** it is at least 24 by 24 CSS pixels, or has that much space around it

**A-07 Signing in**

- **Given** a team member or client contact signing in
- **When** they use a password manager, or paste a code or link
- **Then** it works, and there is no puzzle or memory test

**A-08 Automated checks**

- **Given** each page, in light and dark mode, with its main states showing
- **When** an automated accessibility checker runs
- **Then** it reports no failures

## Notes for writing the hidden scenarios

The scenarios above are visible to whoever builds the tool, person or agent. A builder that can read every test can pass every test without getting the rule right. Hidden scenarios check the same rules with different figures, so a pass means the rule was built and not just the example.

### How they are kept

- They live in a separate private repository that building agents cannot read.
- The test pipeline runs them. A builder is told only which rule ID failed, never the scenario's content.
- They are never copied into tickets, pull requests or agent prompts.
- If a failure has to be explained in detail to get it fixed, that scenario is replaced with a new one.
- A person writes or reviews each one. If an agent drafts them, it is a separate session with no access to the build.

### How many

- At least one for every rule in the Rulebook.
- At least three for every rule with a calculation or a threshold, and for every CLI rule.

### How to vary them

| Change | Example |
| --- | --- |
| The figures | Odd numbers and quarter hours, such as 11.25 hours over three weeks |
| The edges | Exactly on a threshold. See the table below |
| The dates | Across the new year, a closure next to the edge of a phase, the Monday the clocks change |
| The mix | On hold, with a closure, with someone away, in the same weeks |
| The names | Apostrophes, accents and other alphabets, such as O'Neill, Zoë and أحمد |
| The amount | None, one and many: no sessions, one role, twelve roles |
| The order | Split, then push back, then undo twice |
| The data | A second set of fictional projects that shares nothing with Riverside or Canal Arts |

### The edges, and what the rules say about them

Builders often get these wrong, so each one deserves a hidden scenario.

| Case | Expected | Rule |
| --- | --- | --- |
| Tracked exactly 8% over scheduled | No item | ATT-04 |
| Tracked exactly 20% over scheduled | Watch, not Act | ATT-04 |
| Booked exactly at agreed hours | Nearly full, not over | CAP-05 |
| Booked at exactly 80% of agreed hours | Nearly full | CAP-05 |
| Away exactly 3 days in a week | Away for the week | CAP-03 |
| Away 2 days in a week | A working week | CAP-03 |
| Scheduled 0.25 hours above the maximum | Inside the proposal | HRS-09 |
| Margin exactly 15% | Not low | BRN-11 |
| Margin exactly zero | Not a loss | BRN-11 |
| One entry ends at 10:30, the next starts at 10:30 | Accepted | TIM-05 |
| An entry that ends exactly at midnight | To decide. I suggest accepted | TIM-04 |
| A pay change that applies from today | Today's hours use the new rate | PAY-02 |
| Behind plan last week but not the week before | No item | ATT-13 |
| Time logged the day before the project starts | Accepted and counted, with no phase | TIM-15 |

### Checks that can stay visible

Some checks are hard to game, because they must hold for any data. These can be given to builders and run against random plans.

- Moving, lengthening, splitting or reassigning work never changes its total hours.
- The weekly hours of a block add up to the block's hours.
- The hours of the people under a shared role add up to the role's total.
- Margin always equals budget, minus paid to date, minus the cost of the rest of the plan.
- A change followed by Undo leaves the plan exactly as it was.
- Nothing sent to a client contact ever contains a planted marker value (X-01).

### Still to settle

Where the private repository lives, who owns it, and who is allowed to read it. These are for the tech lead, once there is one.
