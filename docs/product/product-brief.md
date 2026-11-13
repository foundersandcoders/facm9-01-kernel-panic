# Scheduling tool: product brief

13 Nov 2026 · @Someone

First pass, drafted from the prototype and the decisions made while designing it. Nothing here is final until Erica, Lina and the tech lead have reviewed it. The other two tabs hold the rulebook and the scenarios.

## Purpose

The scheduling tool is the one place where Yalla plans each client project, sees who is over capacity, tracks time against the proposal, and shows the client their dates. It replaces the Notion scheduling setup and Clockify.

It exists to fix four problems:

- **Plans are rebuilt by hand.** Each new project means copying phases, hours and sessions out of the proposal into Notion and Clockify.
- **Capacity is hard to see.** Finding out whether someone is overbooked means checking several places, and a delayed project makes people look busier than they are.
- **Budget problems show up late.** Hours and margin against the proposal are only clear after the work is done.
- **Clients lose track.** They are not sure where to look for dates, and sessions get booked through long email threads.

## Who uses it

There are five kinds of user. The first three are Yalla people and can see everything internal. The last two are client contacts and can never see internal data.

| User | What they need from the tool | What they can see |
| --- | --- | --- |
| Director of projects | A Monday view of what needs attention across every project. Sets the thresholds for warnings. | Everything internal |
| Project manager | Set up a project, change the plan, book sessions with the client, add a weekly note. | Everything internal |
| Team member | Know their week, log their time, book time off. | Everything internal, including everyone's hours and pay rates |
| Client contact who can see the plan | See phases, sessions and dates. Add their team. Send their available times. | Their own project's client view only |
| Client contact invited to sessions only | Receive calendar invites. | Nothing. They cannot sign in. |

Yalla has chosen to keep hours and pay rates visible to the whole team. If that changes, the money view and pay rates will need their own permission.

## What version 1 does

Version 1 covers eight journeys. I suggest shipping them in two releases, so that Clockify can be cancelled before it renews in April. This split is a proposal and needs a decision.

| Release | Journey | What it covers |
| --- | --- | --- |
| 1.0 | J1 Set up a project | Enter roles, hours, phase lengths, people, sessions, start date and client closures by hand. Create a draft plan. |
| 1.0 | J2 Change the plan | Move, lengthen, split, add and delete work. Change who does it. Push dates back. Put on hold. Undo. |
| 1.0 | J6 See team capacity | Booked hours by person and week across every project, unavailability, internal work, unassigned work. |
| 1.0 | J7 Track time | Log time on My work and from the Chrome extension. Entries feed each project's tracked hours. |
| 1.0 | J3 Check burn and margin | Tracked against scheduled against budget, in hours and money. |
| 1.1 | J3 Needs attention | The Act and Watch list on each project and across projects. |
| 1.1 | J4 Know my week | Monday email for each person, and the My work page. |
| 1.1 | J5 Client view and booking | The client's plan, their team, session booking and invites. |
| 1.1 | J8 Learn from delivery | The original booking against where the project is now. |
| Later | Reading the proposal | A model reads the signed proposal and pre-fills setup. Suggestions from meeting notes. |

Release 1.0 has no client-facing screens. That keeps the highest-risk boundary out of the first build.

## Out of scope for version 1

| Left out | Why |
| --- | --- |
| SLA work | Decided on 13 Nov. Needs the SLA lead's input first. |
| A helper for sprints with gaps | Splitting and dragging blocks already does it. Revisit if testing shows it hurts. |
| Client picks from Yalla's free calendar slots | Free text matches how sessions are booked today. |
| Sending invites through a calendar account | Needs a calendar connection, which is a data protection decision. Version 1 records that an invite was sent. |
| Documents and knowledge base inside the tool | Notion stays. The tool stores a link to it. |
| Product playbooks from meeting transcripts | Later idea. |
| Handover from the CRM | Later idea. |
| Monday digest in Slack | Email is assumed. |
| Time zones for each person | The digest goes at 8:00 UK time for everyone. |
| Importing Clockify history | Not decided. See open decisions. |
| Updating a plan from a revised proposal | Removed during design. |
| Bank and public holidays | Decided on 13 Nov. People plan around them. |
| Client accounts and passwords | Decided on 13 Nov. Version 1 uses a private address for each project plus an email check. Proper sign-in comes later. |
| Deleting old data on a schedule | Decided on 13 Nov. Data is kept indefinitely for now. The data protection assessment sets a period before real data goes in. |

## Constraints that are not negotiable

- **Accessibility: WCAG 2.2 AA.** Everything works by keyboard alone. Every drag action has a form or keyboard alternative. Status is never shown by colour alone. Changes are announced to screen readers. Each release gets a manual check by a person, including with a screen reader.
- **UK GDPR.** The tool holds personal data about the team (names, pay rates, unavailability, time entries) and about client contacts (names, email addresses). It is hosted and processed in the UK or EU. Reasons for unavailability are optional and never shown to clients. A short data protection assessment is done before any real data goes in.
- **Clients never see internal data.** A client contact can only ever receive their own project's phases, sessions, dates, what Yalla needs from them, and the names of who is coming to each session. Never hours, rates, pay, budget, margin, burn, capacity, the change history, internal notes, or any other project. This is enforced on the server, not by hiding things on the page.
- **Maintainable by a small team.** Built on a stack the developers already use, with few dependencies. Nothing is merged that a developer cannot explain.
- **Agents work on fictional data only.** People outside the UK and EU get staging access only, and the same applies to agents.
- **Budget.** Costed like a client project at what Yalla pays the team, and compared with the Clockify subscription.

## What the prototype is, and is not

The prototype shows the behaviour we want. It is not a model for how to build it. Anyone building from it, person or agent, keeps the left column and replaces the right.

| Keep: the behaviour | Replace: the shortcut |
| --- | --- |
| What each screen lets people do, and in what order | One HTML file with all the code in it |
| The rules in the rulebook tab | Nothing is saved. A refresh resets everything. |
| Wording of labels, messages and warnings | No sign-in. A dropdown switches between people. |
| Keyboard alternatives to every drag | The client view is a tab on the same page as internal data |
| What the client can and cannot see | Emails, booking notices and invites are mocked |
| The layout order of each page | Reading the proposal is simulated with a fixed example |
| | Tracked hours are generated examples |
| | Every project, person and client is fictional |

## How we will know it works

These are proposed measures. The targets need agreeing.

- Clockify is cancelled before its April renewal, with everyone logging time in the tool for four weeks first.
- A project manager can set up a project from a signed proposal without opening Notion or Clockify.
- The director of projects can run the Monday check from the Projects page alone.
- An overload caused by a paused project no longer shows as a red warning.
- No client contact ever receives internal data. This is tested on every release.
- The manual accessibility check finds no WCAG 2.2 AA failures at release.
- Two developers who did not build a feature say they would be happy to maintain it.

## Open decisions

| Decision | Owner | What it blocks | Suggestion |
| --- | --- | --- | --- |
| Which slice the factory builds first | Joe | The pilot | Time logging (J7) |
| Who the tech lead is | Joe | Stack, repository, test pipeline | Decide before any build |
| One build or two (the team's and the factory's) | Joe | How the developers are involved | One build, with developers as reviewers and owners |
| Ship in two releases, as above | Joe, Erica | The estimate | Yes, to meet the April date |
| Time entry categories | Erica | J7 | Use the list Yalla logs against today |
| Lock time entries once a week has closed | Erica | J7 | Decided 13 Nov: no locking. Entries can be changed for any past date. |
| Import Clockify history or start fresh | Joe, Lina | J7, burn figures for live projects | Start fresh from a set date |
| Who can change pay rates | Joe, Lina | J6 | Directors only, with each change recorded against a name |
| Monday digest by email or Slack | Erica | J4 | Email |
| How invites are sent | Tech lead, Lina | J5 | Record only in 1.1. Decide on a calendar connection later. |
| Where the proposal reader runs and what it keeps | Lina, tech lead | Reading the proposal | UK or EU processing, nothing used for training |
| Hosting region and provider | Tech lead, Lina | Any real data | UK or EU |

---

# Journeys

A quick way to see how each journey works, with pictures from the prototype. This is the part to scan. The Rulebook and Scenarios stay as the reference that tests are written from.

## The eight journeys

Each journey is a tab under this one, in the order they would be built.

| Journey | Who it is for | Release |
| --- | --- | --- |
| J1 Set up a project | The project manager | 1.0 |
| J2 Change the plan | The project manager | 1.0 |
| J6 See team capacity | Everyone, mostly the director of projects and project managers | 1.0 |
| J7 Track time | Everyone at Yalla | 1.0 |
| J3 Burn, margin and Needs attention | The director of projects and project managers | 1.0 and 1.1 |
| J4 Know my week | Everyone at Yalla | 1.1 |
| J5 Client view and booking | Client contacts and the project manager | 1.1 |
| J8 Learn from delivery | The director of projects and project managers | 1.1 |

## How to read them

- Each journey has a few pictures. The numbers on a picture match the numbered notes under it.
- "Rules that matter most" gives the handful of rules to know. The full set is in the Rulebook.
- The pictures come from the prototype, which uses fictional projects, people and clients. Dates are as at w/c 14 Dec 2026.

## Gaps found while making these pages

- **The session library has no rules yet.** Setup matches sessions from a library to each deliverable (J1, step 3). The Rulebook does not cover the library or the matching.
- **Fixed dates have no rules yet.** Setup lets you add a date that is already agreed, such as a board meeting (J1, step 4). The Rulebook does not say what a fixed date does to the plan.
- **Time entry errors appear in the wrong place.** In the prototype an error shows as a message at the bottom of the screen (J7, step 3). Scenario A-04 says it should sit beside the field, with focus moved to it.
- **The delivery history across projects is marked "later" in the prototype.** The product brief puts J8 in release 1.1. That is right for the comparison on each project. The table across all projects needs a decision.

## Try it

Open the prototype. Everything in it is fictional and nothing is saved.

---

# Rulebook

Every rule the tool must follow, numbered so that scenarios, tests and pull requests can point to it. Each rule was decided while designing the prototype unless it is marked To confirm.

How to read it:

- A rule ID has an area and a number, for example HRS-03. IDs never get reused. A retired rule keeps its number and is marked retired.
- Weeks run Monday to Friday. A week is named by its Monday, written "w/c" (week commencing).
- Examples use the fictional projects from the prototype.

## Hours and the proposal (HRS)

The signed proposal is the contract. The tool's job is to show, at any moment, how the plan compares with it.

| ID | Rule |
| --- | --- |
| HRS-01 | The proposal gives hours for each role in each phase, either as a range (minimum and maximum) or as one fixed figure. A fixed figure is treated as a range where the minimum equals the maximum. |
| HRS-02 | If the proposal quotes days, each figure is multiplied by 7.5 to get hours. The original days are kept and shown beside the hours. Example: 1.5 to 2 days becomes 11.25 to 15 hours. |
| HRS-03 | If the unit was read wrongly, the project manager can switch between days and hours at setup, and every figure is recalculated from what the proposal said. |
| HRS-04 | The project manager can correct any figure at setup. Each correction is kept in the change history with the original value. |
| HRS-05 | A figure that could not be read must be entered, or marked "No hours here", before setup can continue. A figure flagged for checking must be confirmed or edited. |
| HRS-06 | For a range, the project manager chooses once, at setup, whether to schedule to the minimum, the midpoint or the maximum. Example: Developer, Build is 140 to 170 hours. Minimum schedules 140, midpoint 155, maximum 170. |
| HRS-07 | After setup, hours live on work blocks and change only when someone edits a block. The scheduling level cannot be switched afterwards. |
| HRS-08 | Setup records whether the client has agreed the scheduling level. If not, "Budget level agreed with the client" stays on the setup to-do list until someone marks it. |
| HRS-09 | A role's hours in a phase are "outside the proposal" when the scheduled total is more than 0.25 hours below the minimum or above the maximum, or when hours are scheduled where the proposal has none. |
| HRS-10 | A phase added after setup is not in the proposal. It can take its hours from an existing phase's budget. If it does not, its hours show as outside the proposal. |
| HRS-11 | "Hours against the proposal" shows every role and phase as scheduled hours over the proposal range, and for each phase where the total sits between the minimum and maximum. |

## Roles and people (PPL)

Proposals usually list one line for a role, such as "Developer", even when two people will do the work. So the budget belongs to the role, not the person.

| ID | Rule |
| --- | --- |
| PPL-01 | A project has roles: project manager, UX lead, designer, tech lead, developer, QA tester. Each role has one or more rows on the plan. Each row has one person at a time, or no one. |
| PPL-02 | A row can have no one assigned. Its work still shows on the plan and is counted under "Work with no one assigned" on the Team page. |
| PPL-03 | A row can be handed to someone else from a chosen week. Hours tracked before that week stay with the person who did them. |
| PPL-04 | Several people can hold the same role, each on their own row. They share that role's hours from the proposal, and the role is checked against the proposal as a whole. Each person's hours are shown underneath, with no range of their own. |
| PPL-05 | Adding a person to a role that is in the proposal never adds budget. Adding a role that is not in the proposal means its hours show as outside the proposal. |
| PPL-06 | A role with one row is named after the role ("Developer"). When a second person is added the rows become "Developer 1" and "Developer 2", and the group is shown as "Developers". If it goes back to one row, the number is dropped. |
| PPL-07 | A work block can be moved to another person in the same role, either whole or from a chosen week onwards. This never changes the role's total hours or its budget. Example: moving Sprint 2 (40 hours) from Omar to Priya leaves Developers at 120 hours against 120 to 150. |
| PPL-08 | When choosing who takes a block, each person's free hours are shown. Free hours are their agreed weekly hours minus what they are already booked for, in the tightest week of that block's dates. This counts every project that is not on hold, and internal work. |
| PPL-09 | An added row with no work and no tracked hours can be removed. A row with work or tracked hours cannot. |
| PPL-10 | At setup, if two people share a role, a percentage for each sets how the starting work is split between them. The percentages must add up to 100. |
| PPL-11 | People named in the proposal are filled in at setup when the name matches someone on the Team page. A name that does not match is flagged, and the row is left unassigned. |

## The plan: phases, work and dates (PLN)

| ID | Rule |
| --- | --- |
| PLN-01 | A project has phases. At setup they are laid out in order from the start date, each for its number of working weeks. Weeks in a client closure are skipped and do not count towards a phase's length. |
| PLN-02 | A phase length comes from the proposal when it gives one. Otherwise the project manager enters it. Any change from the proposal is recorded. |
| PLN-03 | A work block belongs to one row and one phase, and has a name, a start week, an end week and a total number of hours. |
| PLN-04 | A block's hours are spread evenly over its working weeks. A working week is a week in the block's dates that is not in a client closure and in which the person is not away (see CAP-03). Example: 40 hours over two working weeks is 20 hours a week. If one of those weeks is a closure, it is 40 hours in the other week. |
| PLN-05 | Moving a phase moves its work blocks and the sessions inside it by the same number of weeks. |
| PLN-06 | Changing a phase's start or end stretches the blocks that started or ended with it. Their hours stay the same, so the weekly load changes. |
| PLN-07 | When a phase is made longer and other work follows it, the tool asks whether to push everything after it back by the same number of weeks. Nothing else moves until the project manager answers. |
| PLN-08 | "Push back" can be used from any phase, block or session, for 1 to 12 weeks. It moves every phase, block, session and outstanding client deadline that starts in or after that week. A phase that started earlier and is still running is made longer by the same amount. Nothing before that week moves. |
| PLN-09 | Before a push is confirmed the tool shows what will move, the new end date, booked sessions that will need a new invite, sessions that would land in a client closure, work that would run into a closure, and people who are away on the new dates. |
| PLN-10 | A client closure is a range of dates when the client is unavailable. Closure weeks get no hours. A session in a closure week is flagged. |
| PLN-11 | Splitting a block makes two blocks with the same total hours, divided in proportion to the working weeks in each part. |
| PLN-12 | A block that sits outside its phase's dates is flagged but allowed. |
| PLN-13 | A phase can be deleted only when it has no work blocks. Deleting a block removes its hours from the schedule. |
| PLN-14 | The project ends in the week of its last phase or block. The end date first booked at setup is kept, so the tool can say how many weeks later or earlier the project now ends. |
| PLN-15 | Every drag has a keyboard and a form equivalent. Arrow keys move a block or phase by a week and a session by a day. Shift and an arrow key changes a length. |
| PLN-16 | A block with no working weeks, because every week in its dates is a client closure or the person is away, is flagged as an error on the plan and raises an Act item. Its hours still count towards the role's total. The flag stays until the block is moved or given to someone else. Example: QA 1 is 8 hours in w/c 11 Jan only. If Jonas books that week off, QA 1 is flagged. |

## Capacity and availability (CAP)

Capacity is counted by the week, for each person, across every project and internal work.

| ID | Rule |
| --- | --- |
| CAP-01 | Each person has agreed weekly hours, set on the Team page. Example: Omar 35, Priya 30, Noor 25. |
| CAP-02 | A person's booked hours in a week are the weekly hours of every work block on a row they hold that week (PLN-04), across every project, plus their internal work (CAP-06). |
| CAP-03 | Time away is recorded for each person as a range of dates with an optional label. A person who is away for 3 or more working days of a week counts as away for that week: they get no project hours that week and their blocks are spread over the other weeks. If they are away for 1 or 2 days, the week still counts as a working week and the plan says they are away for part of it. Example: Omar is away 1 to 5 Feb 2027. Sprint 3 (40 hours, w/c 1 Feb and w/c 8 Feb) is all scheduled in w/c 8 Feb. |
| CAP-04 | People book their own time away on My work. It shows on their row on every plan they are on. The label is optional and is never shown to clients. |
| CAP-05 | A week is "nearly full" at 80% or more of agreed hours and "over" above 100%. Each state has a text label as well as a colour. Example: with 35 hours agreed, 28 hours is nearly full and 36 hours is over. |
| CAP-06 | Internal work is booked on the Team page: a label, a person, a range of dates and hours a week. It counts towards booked hours and belongs to no project. Example: Omar, "Hosting and maintenance", 4 hours a week. |
| CAP-07 | The Team page shows each person's booked hours by week. Opening a person shows what each week is made of, and each project links to its plan. |
| CAP-08 | Work on a row with no one assigned counts against no one. The Team page lists it under "Work with no one assigned", by project, role and week. Example: the QA tester row on Canal Arts. |
| CAP-09 | Work on a project that is on hold is counted by default. A "Count on-hold projects" tickbox on the Team page leaves it out. When a week is over only because of on-hold work, it is marked as that, in a different style from a true overload, and the hours on hold are shown. |
| CAP-10 | On a project's plan, work is flagged when the person doing it is booked over their agreed hours in that week. If other work is part of the cause, the warning names each other project or internal booking with its hours. Projects on hold are left out of that list. Example: "Omar is booked for 46h in w/c 4 Jan. Also booked on: Canal Arts Collective microsite (22h), Internal: Hosting and maintenance (4h)." |
| CAP-11 | Capacity is counted in whole weeks. The tool does not plan work by the day. |
| CAP-12 | A change to someone's agreed weekly hours has an "applies from" date and a history, in the same way as pay (PAY-01 to PAY-03). Weeks before that date are still measured against the old figure. Example: Hana goes from 20 to 25 hours from 1 Feb 2027. 18 hours in w/c 25 Jan is nearly full. 18 hours in w/c 1 Feb is not. |

## On hold (HLD)

For a project that is delayed but has no new dates yet. It stops the delay looking like an overload without anyone having to guess new dates.

| ID | Rule |
| --- | --- |
| HLD-01 | A project manager can put a project on hold from the current week. A reason is optional. |
| HLD-02 | Putting a project on hold moves nothing. Phases, work, sessions and client deadlines stay where they are, and the plan is marked "On hold since w/c [date]". |
| HLD-03 | The project manager chooses whether the client is told. If so, the client sees one line at the top of their plan and in their Monday email saying the project is paused. The reason is never shown to the client. |
| HLD-04 | Everyone on the project is told, in My work and in the Monday email, that it is on hold and not to work on it until it resumes. |
| HLD-05 | On-hold work is still counted on the Team page unless the tickbox is cleared (CAP-09). It is left out when working out who is overbooked across projects (ATT-03, CAP-10). |
| HLD-06 | The project shows a Watch item saying how long it has been on hold, with the reason. If it is marked as noted, it comes back once the project has been on hold for 4 more weeks. |
| HLD-07 | Resuming asks how far to move the remaining work back: 0 to 12 weeks. The number of weeks the project has been on hold is offered first. Everything from the week the hold began onwards moves by that amount, following PLN-08, and sessions already booked with the client are flagged as needing a new invite. |
| HLD-08 | Putting on hold and resuming are recorded in the change history and can be undone (HIS-02). |
| HLD-09 | Burn, margin and tracked hours stay visible while a project is on hold. |
| HLD-10 | While a project is on hold, nothing automatic is sent to the client about it: no booking requests, and no reminders about replies or about things due from them. They start again when the project resumes. |
| HLD-11 | Time can still be logged against a project that is on hold. There is no warning. |

## Sessions, client deadlines and booking (SES)

Booking is in two stages: the client says when they are free, then the project manager picks a time. This matches how sessions are booked by email today. Booking is part of release 1.1.

| ID | Rule |
| --- | --- |
| SES-01 | A plan holds four kinds of dated item: a session (kick-off, interview, workshop), a review (playback, demo, sign-off), a launch, and something needed from the client (content, assets). Each has a name and a day. |
| SES-02 | Each session and review lists who attends: which Yalla roles, and whether the client attends. |
| SES-03 | A session or review that the client attends needs a time agreed with them. Launches and things needed from the client do not. |
| SES-04 | Each one that needs a time has a window. By default it runs from the Monday of the session's week to the Friday of the following week, cut short at the end of its phase. The project manager can change it. Example: the Sprint 1 demo in w/c 11 Jan 2027 has the window Mon 11 Jan to Fri 22 Jan. |
| SES-05 | The booking status is one of: Not asked yet. Asked automatically w/c [date]. Waiting for the client. Times received. Confirmed: invite not sent. Time changed: invite needs updating. Invite sent. |
| SES-06 | The first request to the client covers every session whose window starts within the next 8 weeks. Later sessions are requested automatically once their window is within 8 weeks, if the project manager has left automatic asking on. The 8 weeks is a setting (ATT-11). |
| SES-07 | Each request has a reply-by date: the Friday of the week before the window starts. If that week is a client closure, it is the Friday of the last week before it that is not. Example: for a window starting Mon 11 Jan 2027, reply by Fri 8 Jan. For a window starting Mon 4 Jan, straight after the Christmas closure, reply by Fri 18 Dec. |
| SES-08 | The client answers in their own words and ticks who from their team should come. They can answer for several sessions and send them together. |
| SES-09 | If the client ticks no one for a session, everyone on their team list is invited. |
| SES-10 | The project manager reads the reply and sets the day, the start time and the length. The length starts at 60 minutes for a review and 90 minutes for a session. |
| SES-11 | Until a time is confirmed, the session is shown as "time to be confirmed" with its window, on the internal plan, in digests and on the client view. |
| SES-12 | Once confirmed, the status is "Confirmed: invite not sent" until the project manager records that the invite has gone. In version 1 the tool does not send calendar invites. It lists who to invite: the Yalla people on the session and the client contacts chosen. |
| SES-13 | Moving a confirmed session to another day or time sets the status to "Time changed: invite needs updating" and keeps the earlier time, so both can be shown. |
| SES-14 | A session that lands in a client closure week is flagged (PLN-10). |
| SES-15 | Something needed from the client has a due day and is either outstanding or received. The project manager marks it as received. |

## The client boundary (CLI)

The most important rules in this document. A mistake here is a data breach and a loss of trust, so every item in CLI-02 is tested on every release. Client-facing screens are part of release 1.1.

| ID | Rule |
| --- | --- |
| CLI-01 | A client contact can see only the client view of their own project. It holds: the project name. Phases and their dates. Client closures. Sessions and reviews the client attends, with the status, the window or confirmed time, and the names of who is coming. The launch date. What Yalla needs from them, and by when. Their own team list. Links the project manager has chosen to share. The "paused" line, if switched on. The project manager's note for the client, if there is one. |
| CLI-02 | A client contact can never receive: hours of any kind. Rates, pay, budget, margin or burn. Anyone's capacity, time away or other work. Work blocks, or who is doing which piece of work. Sessions the client does not attend. Needs attention. The change history. Internal notes and reasons. Time entries. Anything about another project or client. |
| CLI-03 | The boundary is enforced on the server. Anything sent to a client contact contains only what CLI-01 lists. Hiding something on the page does not count. This covers pages, data requests, emails, downloads and error messages. |
| CLI-04 | Client contacts are held for each project: a name, an email address, an optional job title, and whether they "can see the plan". Only contacts with that ticked can open the client view (CLI-12). The others can only be invited to sessions. |
| CLI-05 | A contact who can see the plan can add, change and remove people on their own team list, and choose who else can see the plan. The project manager can do the same. |
| CLI-06 | A removed contact comes off every session that is not yet confirmed. For sessions already confirmed, the client is asked to tell the project manager if the person should also be uninvited, and the project manager is shown who was removed. |
| CLI-07 | The top of the client view is two steps: "Your team", then "Book your sessions". Each one closes when it is done and can be opened again. |
| CLI-08 | "What we need from you" lists every outstanding item with its date, earliest first, including session requests waiting for a reply. |
| CLI-09 | The project manager can see the client view exactly as the client would see it. |
| CLI-10 | The client's Monday email is optional for each project. It goes only to contacts who can see the plan and contains nothing outside CLI-01. |
| CLI-11 | Nothing is held about a client contact beyond CLI-04 and the replies they send. |
| CLI-12 | Each project's client view has its own private address, long enough that it cannot be guessed. To open it, a person enters their email address. It must match a contact on that project who can see the plan. There are no client accounts or passwords in version 1. |
| CLI-13 | A wrong email address gets the same message whether it is unknown or belongs to a contact who cannot see the plan. Repeated wrong attempts are slowed down. The project manager can replace a project's address at any time, which stops the old one working. |
| CLI-14 | A contact cannot remove themselves from the team list or untick their own access. They ask the project manager to do it. |
| CLI-15 | Client contacts, their replies and time entries are kept indefinitely in version 1. Nothing is deleted on a schedule. A retention period is set in the data protection assessment before real data goes in. |

## Time tracking (TIM)

The same rules apply on the My work page and in the Chrome extension.

| ID | Rule |
| --- | --- |
| TIM-01 | A person logs time against a row they hold on a project, or against one of their internal bookings. |
| TIM-02 | An entry has a date, a start time, a length, a category, and either a description or a GitHub issue. All of these are required. |
| TIM-03 | The length is in steps of 15 minutes, from 15 minutes to 16 hours. |
| TIM-04 | An entry cannot run past midnight. Example: starting at 22:00 for 3 hours is refused. |
| TIM-05 | One person's entries cannot overlap. Example: with 09:00 to 10:30 already logged, an entry starting at 10:00 is refused and one starting at 10:30 is accepted. |
| TIM-06 | The date cannot be in the future. |
| TIM-07 | The category comes from one list for the whole company. Draft list: Design. Development. Project management. Meetings and calls. Research. Testing and QA. Content. Support and bug fixing. Admin. |
| TIM-08 | A GitHub issue is entered as a number, which uses the project's default repository, or as `owner/repository#number`. Anything else is refused. |
| TIM-09 | The phase is not chosen by the person. It is the phase of that project running in the week of the entry's date, saved with the entry. It does not change if the plan moves later. If no phase is running that week, the entry has no phase. |
| TIM-10 | An entry adds to the tracked hours for that row in that week. Changing or deleting the entry changes the tracked hours to match. |
| TIM-11 | People can add, change and delete their own entries. Each change is recorded in the project's change history. |
| TIM-12 | My work shows one day at a time, with a way to move between days, the total for the day, and for the week the hours logged against the hours scheduled on each project. |
| TIM-13 | The start time offered for a new entry is the end of that day's last entry. |
| TIM-14 | Each entry records whether it came from My work or the extension, and when it was last changed. |
| TIM-15 | Time can be logged for a date before the project starts or after it ends. It counts as tracked hours for that row, like any other entry, and has no phase. |
| TIM-16 | Entries can be added, changed and deleted for any past date. Weeks are never locked. |
| TIM-17 | If the same entry is changed on My work and in the extension, the last save wins. The other one shows the saved version the next time it is opened or refreshed. |

## Burn, money and margin (BRN)

The budget is what the client pays, at proposal rates. The cost is what Yalla pays the team, at pay rates. Margin is the difference.

| ID | Rule |
| --- | --- |
| BRN-01 | Each project has a budget basis: the minimum, midpoint or maximum of the proposal, or a custom figure. A fixed-price project has two choices: its fixed hours, or a custom figure. |
| BRN-02 | A role's hours budget is its proposal hours on that basis, added across phases. Example: the Riverside developer is 130 to 164 hours (Build 120 to 150, Launch 10 to 14). The budget is 130 at the minimum, 147 at the midpoint and 164 at the maximum. |
| BRN-03 | A role's money budget is its hours budget multiplied by the proposal rate for that role. Proposal rates are set for each project. Example: 164 hours at £90 an hour is £14,760. |
| BRN-04 | A custom budget is one total, in hours or in pounds. It is shared between roles in proportion to their midpoints. |
| BRN-05 | "To date" means up to the end of the last full week. Example: in w/c 14 Dec 2026, to date ends on Fri 11 Dec. |
| BRN-06 | In hours, each role shows tracked to date, scheduled to date, budget, and what is left or over. A role shared by several people is one line, with each person's tracked hours underneath. |
| BRN-07 | Each role has a status. Over plan: tracked is more than 20% above scheduled to date. Slightly over: more than 8% above. Behind plan: more than 15% below. On plan: anything else. Not started: nothing scheduled or tracked yet. The percentages are settings (ATT-11). |
| BRN-08 | In money, hours are costed at what Yalla pays: each week's hours multiplied by the pay rate, on that week's date, of whoever holds the row that week (PAY-02). Example: Omar's 40 hours on Sprint 1 at £70 an hour cost £2,800. |
| BRN-09 | Hours on a row with no one assigned are costed at the proposal rate for that role. The page says how many hours were costed this way. |
| BRN-10 | Margin if the plan holds = money budget, minus what has been paid for tracked hours to date, minus the pay cost of everything scheduled after that. It is shown in pounds and as a whole-number percentage of the budget. Example: budget £40,000, paid to date £12,500, rest of the plan £19,000. Margin is £8,500, which is 21%. |
| BRN-11 | Margin is flagged as low below 15% of the budget and as a loss below zero. Each has a text label as well as a colour. |
| BRN-12 | The Projects page shows, for each project, the margin if the plan holds and the basis it is measured against, in aligned columns. |
| BRN-13 | Budget, cost, pay and margin are visible to everyone at Yalla and to no client (CLI-02). |

## Needs attention (ATT)

The list the director of projects and each project manager check on a Monday. Part of release 1.1. The timings in ATT-06 were confirmed on 13 Nov 2026.

| ID | Rule |
| --- | --- |
| ATT-01 | Each project has a Needs attention list. Every item is marked Act or Watch, says what is wrong in one sentence with the figures, and has a "Show" button that goes to the place to fix it. The list is worked out as at the end of the last full week. |
| ATT-02 | Overbooked on this project. A person is booked over their agreed weekly hours by this project alone, in any week from now on. Act. One item for each row, for the first such week. |
| ATT-03 | Overbooked across projects. A person on this project is over their agreed hours in a coming week once every project and internal work is counted. Watch. The item names the other work and its hours. Work on projects that are on hold is left out, and a project that is itself on hold does not raise this item. It is not raised for a person who already has an ATT-02 item on this project. |
| ATT-04 | Over plan. A role's tracked hours to date are more than 8% above its scheduled hours to date, and at least 2 hours above. Watch. More than 20% above: Act. A role shared by several people is measured as one. Examples: 50 scheduled and 55 tracked is 10% over, so Watch. 50 scheduled and 61 tracked is 22% over, so Act. 10 scheduled and 11.5 tracked is 15% over but only 1.5 hours, so no item. |
| ATT-05 | From the client. Something needed from the client that was due in or before the last full week and has not arrived: Act. Something due this week or next: Watch. |
| ATT-06 | Booking. A confirmed session whose time has changed: Act, until the updated invite is recorded as sent. A confirmed session in the next three weeks with no invite sent: Watch. The client's times received but nothing confirmed: Watch, or Act if the window starts this week or next. Asked with no reply: Watch from two weeks before the window, Act once the window has started. Not yet asked, with automatic asking off, and the window starts within four weeks: Watch. |
| ATT-07 | Outside the proposal. The number of role and phase totals that are outside the proposal (HRS-09). Watch. |
| ATT-08 | Later than booked. The project now ends later than first booked (PLN-14), with the number of weeks. Watch. |
| ATT-09 | On hold (HLD-06). Watch. |
| ATT-10 | "Noted" hides an item. A short reason is required and is kept in the change history. The item comes back if it gets worse: it moves from Watch to Act, a role goes more than 5 percentage points further over plan, a person is overbooked by more than 2 further hours, the project has been on hold for 4 more weeks, or any other figure rises. Noted items stay listed under "Noted" with their reason and can be shown again at any time. |
| ATT-11 | The thresholds are settings shared by every project: Watch at 8% over plan, Act at 20%, behind plan at 15%, client deadlines 2 weeks ahead, booking requests 8 weeks ahead, low margin at 15%. Act cannot be set lower than Watch. |
| ATT-12 | The Projects page shows how many Act and Watch items each project has open, so the Monday check can be run from one page. |
| ATT-13 | Behind plan. A role's tracked hours to date are more than 15% below its scheduled hours to date at the end of each of the last two full weeks. Watch. Example: 40 scheduled and 32 tracked is 20% behind. If the role was also more than 15% behind a week earlier, it is a Watch item. If not, there is no item yet. |
| ATT-14 | Margin. Margin if the plan holds (BRN-10) is below 15% of the budget: Watch. Below zero: Act. |

## Monday digest and My work (DIG)

Part of release 1.1, apart from time logging and time away on My work, which are in 1.0.

| ID | Rule |
| --- | --- |
| DIG-01 | Everyone at Yalla gets one email on Monday at 8:00 UK time. It covers all their projects. |
| DIG-02 | For the week ahead it lists: their hours on each project and row. Their internal work. The sessions they attend, with the day and time, or "time to be confirmed". Their time away. Any of their projects that are on hold, with the instruction not to work on them. Each project manager's note for the week. |
| DIG-03 | A project manager's email also has the Needs attention list for each project they manage. A margin item is listed without its figures, because of DIG-08. |
| DIG-04 | A project manager can write one note for the team for each project each week, and a separate one for the client. Neither is required. |
| DIG-05 | My work shows the same things as the email, live, for the person signed in. It also holds their time away and their time log, and can show a preview of the next Monday email. |
| DIG-06 | When someone is booked onto a row, or taken off one, they are sent a booking notice. |
| DIG-07 | The client's Monday email follows CLI-10. |
| DIG-08 | No email from the tool contains pay rates, budgets or margin. Those are only shown inside the tool, after signing in. |

## Pay rates, change history and undo (PAY, HIS)

| ID | Rule |
| --- | --- |
| PAY-01 | Each person has a pay rate per hour, with a history. Every change records the rate, the date it applies from, an optional reason, and the day it was entered. |
| PAY-02 | The pay rate on any date is the most recent change that applies from on or before that date. Example: Omar is on £70 from 1 Apr 2026 and £74 from 1 Feb 2027. His hours in w/c 25 Jan 2027 cost £70 an hour. His hours in w/c 1 Feb cost £74. |
| PAY-03 | Each line of the history is labelled Current, Scheduled (it applies from a date in the future) or Backdated (it applies from before the day it was entered). |
| PAY-04 | A backdated change alters the cost of work done since that date, on every project. Hours before that date are unchanged. The tool says this when the change is saved. |
| PAY-05 | Lines of pay history that have taken effect are never changed or deleted. A scheduled change that has not yet taken effect can be removed. A mistake is put right by adding a new line. |
| PAY-06 | Everyone at Yalla can see pay rates and their history. Who can change them is an open decision in the product brief. |
| HIS-01 | Every change to a project is recorded in its change history as a plain sentence saying what changed, with who made it and when. |
| HIS-02 | Undo reverses the most recent change to the project. It restores phases, work, sessions, closures, people, hours, notes, client contacts and the on-hold state to how they were. Undo can be used again to step further back, and each undo is itself recorded. |
| HIS-03 | Undo cannot take back anything already sent to a person, such as an email, a booking notice or a request to the client. The tool says what was sent. |
| HIS-04 | When setup finishes, the tool saves the original booking: the end date and the total hours for each role. "Learn from delivery" compares the plan now with that: how many weeks later or earlier it ends, and how many hours each role has gone up or down. Part of release 1.1. |

## Decisions on the open rules (13 Nov 2026)

Joe answered these on 13 Nov. Each answer is now a rule, or is recorded as out of scope.

| # | Question | Decision | Now in |
| --- | --- | --- | --- |
| 1 | UK bank and public holidays | Left out for now. People plan around them. | Product brief, out of scope |
| 2 | A work block with no working weeks | Flagged as an error until it is moved or reassigned. | PLN-16 |
| 3 | An "applies from" date for agreed weekly hours | Yes. | CAP-12 |
| 4 | Booking requests and reminders while on hold | Everything is paused. | HLD-10 |
| 5 | Logging time on a project that is on hold | Allowed, with no warning. | HLD-11 |
| 6 | Logging time outside the project's dates | Allowed and counted. Not marked in any special way. | TIM-15 |
| 7 | Behind plan in Needs attention | Yes, a Watch item. | ATT-13 |
| 8 | Margin in Needs attention | Yes. Watch below 15%, Act below zero. | ATT-14 |
| 9 | Booking timings | Right as they are. | ATT-06 |
| 10 | How client contacts get in | A private address for each project, then an email address that must match a contact who can see the plan. Proper sign-in later. | CLI-12, CLI-13 |
| 11 | Removing your own access | Contacts cannot remove themselves. They ask the project manager. | CLI-14 |
| 12 | How long data is kept | Indefinitely for now. | CLI-15 |
| 13 | The same entry changed in two places | Last save wins. | TIM-17 |
| 14 | Locking time entries | No. Entries can be added or changed for any past date. | TIM-16 |
| 15 | Resuming after planned work should have started | Move everything from the week the hold began. | HLD-07 |

The four rules that were marked as proposals (HLD-03, DIG-08, PAY-05, HIS-03) are now treated as agreed.

### Assumptions made in recording these

- Question 3. The answer was unclear in dictation. It is recorded as yes.
- Question 7. ATT-13 uses the suggested trigger: behind for two weeks running.
- Question 8. "Act below zero" comes from the suggestion. The answer only mentioned 15%.
- PLN-16. The error also raises an Act item, so the project manager sees it without opening the plan.
- CLI-13. The three safeguards are additions: one message for any wrong address, slowing repeated attempts, and replacing the address.

### To settle before real data goes in

- **Client access (CLI-12).** Anyone who has a project's address and knows one contact's email address can open that client's plan, see the names on their team, send availability and change the team list. Nothing internal is exposed, because of CLI-02. This is fine while the data is fictional. The cheapest step up is to email a one-time link to the matched address, which proves the person owns it.
- **Retention (CLI-15).** UK GDPR expects a stated limit on how long personal data is kept. "Indefinitely" works while the data is fictional. The data protection assessment needs to set a period before go-live.

## Rules that wait for the proposal reader

In release 1.0 the project manager enters the proposal by hand. These rules only apply once a model reads the proposal: the "could not be read" and "flagged for checking" parts of HRS-05, the automatic choice of unit behind HRS-03, and PPL-11.

## Where the rulebook and the prototype differ

The rulebook wins. Version 29 of the prototype matches it, apart from these:

- **HIS-01.** The name in the change history is always the project manager, or the person logging time, because the prototype has no sign-in.
- **CLI-12 to CLI-14.** Client access is a demonstration only: a "Try it" email check and a "See this page as" switch. It is not real access control.
- **TIM-17.** "Last save wins" cannot be shown in a one-page prototype.
- **Scenario A-04.** Time entry errors show as a message at the bottom of the screen, not beside the field.

## Not yet covered by the Rulebook

Found while making the Journeys tab. Each needs rules before anyone builds that part.

- **The session library.** Setup matches sessions from a library to each deliverable in the proposal. There are no rules yet for the library or for the matching.
- **Fixed dates at setup.** A date that is already agreed, such as a board meeting, can be added at setup. There is no rule yet for what it does to the plan.
- **Delivery history across projects.** The prototype marks this table as later. The product brief puts J8 in release 1.1, which fits the comparison on each project. The table across all projects needs a decision.

---

# Scenarios

Each journey as a set of cases a person can read and a test can run. A scenario is done when the tool behaves as its "Then" lines say.

How to read it:

- Each scenario has an ID (for example J2-04) and lists the rules it checks, by ID from the Rulebook tab.
- "Given" is the starting point, "When" is what the person does, "Then" is what must be true afterwards.
- Scenarios use the fictional Riverside Trust and Canal Arts projects from the prototype, as they stand in w/c 14 Dec 2026.
- These are the visible scenarios. Hidden ones are variations on them, kept where building agents cannot read them.

## J1 Set up a project

Release 1.0. The project manager enters the proposal by hand. These use the fictional Hillside Food Network proposal from the prototype's setup screens.

### J1-01 A range is scheduled at the level chosen (HRS-01, HRS-06)

- **Given** a new project where Developer, Build is entered as 140 to 170 hours
- **When** the project manager chooses the minimum, the midpoint or the maximum and creates the plan
- **Then** the developer has 140, 155 or 170 hours scheduled in Build

### J1-02 Days become hours (HRS-02, HRS-03)

- **Given** the unit is set to days and UX lead, Discovery is entered as 4.5 to 6 days
- **When** the figures are shown
- **Then** the range reads 33.75 to 45 hours, with 4.5 to 6 days shown beside it
- **And** switching the unit to hours makes the same entry read 4.5 to 6 hours

### J1-03 A single figure (HRS-01, HRS-09)

- **Given** QA tester, Launch is entered as 5 hours
- **When** the plan is created at any level
- **Then** 5 hours are scheduled and nothing is outside the proposal
- **And** if the block is later changed to 6 hours, QA tester, Launch shows as outside the proposal

### J1-04 Phases are laid out around a client closure (PLN-01, PLN-10)

- **Given** a start date of Mon 2 Nov 2026, phases of 3, 4, 6 and 1 weeks (Discovery, Design, Build, Launch), and a client closure from 21 Dec 2026 to 1 Jan 2027
- **When** the plan is created
- **Then** Discovery runs 2 to 20 Nov, Design 23 Nov to 18 Dec, Build 4 Jan to 12 Feb 2027, and Launch is w/c 15 Feb
- **And** no hours are scheduled in w/c 21 Dec or w/c 28 Dec

### J1-05 Two people share a role from the start (PPL-04, PPL-06, PPL-10)

- **Given** Developer, Build is 140 to 170 hours at the minimum, and a second developer is added with a split of 60% Omar and 40% Priya
- **When** the plan is created
- **Then** the rows are "Developer 1" (Omar) with 84 hours in Build and "Developer 2" (Priya) with 56
- **And** "Hours against the proposal" shows Developers, Build: 140 against 140 to 170, with nothing outside the proposal
- **And** a split of 60% and 30% is refused, with a message that the two must add up to 100

### J1-06 The level has not been agreed with the client (HRS-08)

- **Given** the project manager has not said the client agreed the scheduling level
- **When** the plan is created
- **Then** "Budget level agreed with the client" is on the setup to-do list until someone marks it done

### J1-07 A role that is not in the proposal (PPL-05, HRS-09, ATT-07)

- **Given** Canal Arts, whose proposal has no UX lead
- **When** the project manager adds a UX lead row with 6 hours in Design
- **Then** those 6 hours show as outside the proposal
- **And** no other role's budget changes

### J1-08 A row with no one on it (PPL-02, CAP-08)

- **Given** Canal Arts, where the QA tester row has no one assigned (10 hours in Build, 2 in Launch)
- **When** the plan and the Team page are opened
- **Then** the QA work shows on the plan
- **And** the Team page lists it under "Work with no one assigned" and it adds to no person's hours

### J1-09 Corrections are recorded (HRS-04, HIS-01)

- **Given** Designer, Design was entered as 56 to 70 hours
- **When** the project manager corrects it to 56 to 64 before creating the plan
- **Then** the change history says what it was and what it is now

## J2 Change the plan

Release 1.0. These use Riverside Trust unless they say otherwise. On Riverside, Omar is the developer, Build runs w/c 4 Jan to w/c 8 Feb 2027, and the three sprints are 40 hours each over two weeks.

### J2-01 Moving work keeps its hours (PLN-03, PLN-04)

- **Given** Sprint 1 is 40 hours over w/c 4 Jan and w/c 11 Jan, so 20 hours a week
- **When** it is moved one week later
- **Then** it covers w/c 11 Jan and w/c 18 Jan, is still 40 hours, and is 20 hours a week
- **And** the change is in the change history

### J2-02 Making work longer spreads the same hours (PLN-04)

- **Given** Sprint 1 as above
- **When** its end is moved to w/c 25 Jan
- **Then** it is still 40 hours, now 10 hours a week over four weeks

### J2-03 Push back from the start of a phase (PLN-08, PLN-09, PLN-14, ATT-08)

- **Given** the client's page content will be a week late
- **When** the project manager chooses "Push back" on Build for 1 week
- **Then** before anything moves, a summary shows what will move and that the project will end w/c 22 Feb instead of w/c 15 Feb
- **And** after confirming, Build runs w/c 11 Jan to w/c 15 Feb and Launch is w/c 22 Feb, with their work and sessions moved by one week
- **And** Discovery and Design have not moved
- **And** the project is shown as ending 1 week later than booked

### J2-04 Push back from the middle of a phase (PLN-08, PLN-09, PLN-10)

- **Given** it is w/c 14 Dec, Design runs to Fri 18 Dec, and the Wireframes 2 sign-off is confirmed for Thu 17 Dec with the invite sent
- **When** the project manager pushes back 2 weeks from w/c 14 Dec
- **Then** the summary warns that the sign-off would land in the Christmas closure and will need a new invite
- **And** after confirming, Design is 2 weeks longer and Build starts w/c 18 Jan
- **And** work that started before w/c 14 Dec has not moved

### J2-05 Making a phase longer asks about what follows (PLN-06, PLN-07)

- **Given** Build ends w/c 8 Feb and Launch is w/c 15 Feb
- **When** the project manager makes Build one week longer
- **Then** the tool asks whether to push Launch back by one week, and nothing else moves until it is answered
- **And** answering yes moves Launch to w/c 22 Feb. Answering no leaves it in w/c 15 Feb

### J2-06 Splitting work (PLN-11)

- **Given** Tariq's "Build lead" block is 20 hours over the six weeks of Build
- **When** it is split after w/c 18 Jan
- **Then** there are two blocks of 10 hours, three weeks each, and the total is still 20

### J2-07 Handing a row to someone else from a week (PPL-03, CAP-02)

- **Given** Lena is the designer, has tracked hours up to w/c 7 Dec, and has 15 hours scheduled in w/c 14 Dec
- **When** the project manager assigns Hana to the designer row from w/c 14 Dec
- **Then** the 15 hours in w/c 14 Dec count for Hana on the Team page and no longer for Lena
- **And** the hours tracked before w/c 14 Dec still belong to Lena

### J2-08 A second developer shares the role's hours (PPL-04, PPL-05, PPL-06, PPL-07, HRS-09)

- **Given** Developer, Build is 120 hours scheduled against 120 to 150, all with Omar
- **When** the project manager adds Priya as a second developer and moves Sprint 2 to her
- **Then** the rows are "Developer 1" (Omar) and "Developer 2" (Priya)
- **And** "Hours against the proposal" shows Developers, Build: 120 against 120 to 150, with Omar 80 and Priya 40 underneath
- **And** nothing is outside the proposal

### J2-09 Free hours are shown when choosing a person (PPL-08)

- **Given** Sprint 2 is in w/c 18 Jan and w/c 25 Jan, and Priya has 30 agreed hours and 8 hours a week of internal work
- **When** the project manager opens the list of people to move Sprint 2 to
- **Then** Priya is shown with 22 hours free

### J2-10 Adding a client closure over planned work (PLN-04, PLN-10, SES-14)

- **Given** Sprint 1 is 20 hours a week over w/c 4 Jan and w/c 11 Jan, and the Sprint 1 demo is in w/c 11 Jan
- **When** the project manager adds a client closure for w/c 11 Jan
- **Then** Sprint 1 has 40 hours in w/c 4 Jan and none in w/c 11 Jan
- **And** the Sprint 1 demo is flagged as being in a closure

### J2-11 Putting a project on hold (HLD-01, HLD-02, HLD-06, CAP-09)

- **Given** it is w/c 14 Dec, and in w/c 4 Jan Omar has 20 hours on Riverside, 22 on Canal Arts and 4 of internal work
- **When** the project manager puts Canal Arts on hold with the reason "Waiting for the client to confirm new dates"
- **Then** nothing on the Canal Arts plan has moved, and it is marked "On hold since w/c 14 Dec"
- **And** Canal Arts has a Watch item with the reason
- **And** on the Team page Omar's w/c 4 Jan still shows 46 hours, marked as over only because of on-hold work
- **And** with "Count on-hold projects" cleared, it shows 24 hours and is not over

### J2-12 Resuming (HLD-07, PLN-08)

- **Given** Canal Arts has been on hold since w/c 14 Dec and it is now w/c 11 Jan 2027
- **When** the project manager chooses Resume
- **Then** 4 weeks is offered first
- **And** after confirming 4 weeks, Build runs w/c 1 Feb to w/c 15 Feb and Launch is w/c 22 Feb
- **And** Design, which was running when the hold began, is 4 weeks longer
- **And** the outstanding "Images and copy" deadline has moved from Tue 15 Dec to Tue 12 Jan
- **And** the on-hold mark and its Watch item have gone

### J2-13 Undo (HIS-02)

- **Given** the push in J2-03 has just been confirmed
- **When** the project manager chooses Undo
- **Then** every phase, block and session is back where it was, and the project ends w/c 15 Feb
- **And** the change history shows both the push and the undo

### J2-14 Things that cannot be deleted (PLN-13, PPL-09)

- **Given** Build has work in it, and "Developer 2" has Sprint 2
- **When** the project manager tries to delete the Build phase, or remove the Developer 2 row
- **Then** each is refused with a message saying why

### J2-15 Work with no working weeks (PLN-16)

- **Given** QA 1 on Riverside is 8 hours in w/c 11 Jan only, with Jonas
- **When** Jonas books w/c 11 Jan as time away
- **Then** QA 1 is flagged as an error on the plan, and Riverside has an Act item for it
- **And** QA tester, Build still totals 24 hours
- **And** the flag goes once QA 1 is moved to another week or given to someone else

## J6 See team capacity

Release 1.0. Omar has 35 agreed hours a week and is the developer on both Riverside and Canal Arts.

### J6-01 Hours are added up across projects (CAP-02, CAP-05, CAP-07)

- **Given** in w/c 4 Jan 2027 Omar has 20 hours on Riverside (Sprint 1), 22 on Canal Arts (Build) and 4 of internal work
- **When** the Team page is opened
- **Then** Omar's w/c 4 Jan shows 46 hours and is labelled as over
- **And** opening Omar shows the three parts with their hours, and each project links to its plan

### J6-02 Nearly full (CAP-05)

- **Given** in w/c 25 Jan Omar has 20 hours on Riverside, 6 on Canal Arts and 4 of internal work
- **When** the Team page is opened
- **Then** the week shows 30 hours and is labelled as nearly full, in words as well as colour

### J6-03 Away for a week (CAP-03, PLN-04, ATT-02)

- **Given** Omar is away from 1 to 5 Feb, and Sprint 3 is 40 hours over w/c 1 Feb and w/c 8 Feb
- **When** the Team page and the Riverside plan are opened
- **Then** w/c 1 Feb is shown as away, with no Riverside hours
- **And** all 40 hours of Sprint 3 are in w/c 8 Feb
- **And** Riverside flags that Omar is booked for 40 hours in w/c 8 Feb, over his 35

### J6-04 Away for part of a week (CAP-03)

- **Given** Tariq's "Build lead" work runs through w/c 11 Jan
- **When** Tariq books Mon 11 and Tue 12 Jan as time away
- **Then** his hours in w/c 11 Jan are unchanged
- **And** the plan says he is away for part of that week

### J6-05 Assigning work that had no one on it (PPL-02, CAP-08)

- **Given** the Canal Arts QA tester row has no one assigned, with 10 hours in w/c 18 Jan and 2 in w/c 25 Jan
- **When** the project manager assigns the whole row to Jonas
- **Then** it is no longer listed under "Work with no one assigned"
- **And** Jonas's hours rise by 10 in w/c 18 Jan and by 2 in w/c 25 Jan

### J6-06 Internal work (CAP-06)

- **Given** Lena has no internal work
- **When** 6 hours a week of "Brand refresh" is booked for her from w/c 4 Jan to w/c 25 Jan
- **Then** each of those four weeks shows 6 more hours for Lena, listed as internal work
- **And** no project's hours or budget change

### J6-07 The project warning names the other work (CAP-10)

- **Given** the hours in J6-01
- **When** the Riverside plan is opened
- **Then** Sprint 1 carries a warning that Omar is booked for 46 hours in w/c 4 Jan, also booked on Canal Arts Collective microsite (22h) and Internal: Hosting and maintenance (4h)

### J6-08 A change to agreed hours applies from a date (CAP-12, CAP-05)

- **Given** Hana's agreed hours are 20 a week, and a change to 25 is added that applies from 1 Feb 2027
- **When** she has 18 hours booked in w/c 25 Jan and 18 in w/c 1 Feb
- **Then** w/c 25 Jan is labelled nearly full, measured against 20
- **And** w/c 1 Feb is not, measured against 25
- **And** no earlier week has changed

## J7 Track time

Release 1.0, and the suggested first slice for the factory. Every scenario here applies to both My work and the Chrome extension. Today is Mon 14 Dec 2026 and Riverside is in its Design phase.

### J7-01 Logging time (TIM-01, TIM-02, TIM-09, TIM-10)

- **Given** Noor is the UX lead on Riverside and has logged nothing today
- **When** she logs 1 hour 30 minutes starting at 09:30, against Riverside Trust website (UX lead), category Research, description "Notes from the wireframes review"
- **Then** the entry is saved and shows the phase as Design, without her choosing it
- **And** the UX lead's tracked hours on Riverside for w/c 14 Dec rise by 1.5
- **And** her total for the day is 1 hour 30 minutes

### J7-02 Entries cannot overlap (TIM-05)

- **Given** Noor has 09:30 to 11:00 logged today
- **When** she adds an entry starting at 10:45
- **Then** it is refused, with a message naming the entry it overlaps
- **And** an entry starting at 11:00 is accepted

### J7-03 Length and midnight (TIM-03, TIM-04)

- **Given** Noor is adding an entry
- **When** she enters a length of 20 minutes, or of 16 hours 15 minutes, or a start of 22:00 with a length of 3 hours
- **Then** each is refused with a message saying what is allowed

### J7-04 GitHub issue instead of a description (TIM-02, TIM-08)

- **Given** Riverside has a default repository
- **When** Omar enters the issue as "142"
- **Then** the entry is saved against issue 142 in the project's default repository
- **And** "example-org/another-repo#7" is also accepted, and "issue 142" is refused

### J7-05 The phase stays as it was on the day (TIM-09)

- **Given** the entry in J7-01, saved with the phase Design
- **When** the project manager later changes the plan so that Design ends on Fri 11 Dec
- **Then** the entry still shows Design

### J7-06 Changing and deleting (TIM-10, TIM-11)

- **Given** the entry in J7-01
- **When** Noor changes its length to 2 hours
- **Then** the UX lead's tracked hours for w/c 14 Dec rise by a further 0.5
- **And** when she deletes it, they fall by 2
- **And** both changes are in the change history

### J7-07 No future dates (TIM-06)

- **Given** today is Mon 14 Dec
- **When** Noor tries to log time for Tue 15 Dec
- **Then** she cannot

### J7-08 Moving between days (TIM-12, TIM-13)

- **Given** Noor logged 09:00 to 12:00 on Fri 11 Dec
- **When** she moves to Fri 11 Dec and starts a new entry
- **Then** she sees that day's entries and total, and the start time offered is 12:00

### J7-09 Internal work (TIM-01)

- **Given** Omar has an internal booking, "Hosting and maintenance"
- **When** he logs 1 hour against it
- **Then** it counts in his day and week totals
- **And** no project's tracked hours change

### J7-10 The extension and My work agree (TIM-14)

- **Given** Omar logs 14:00 to 15:00 in the Chrome extension
- **When** he opens My work
- **Then** the entry is there with the same details, marked as coming from the extension
- **And** an entry on My work that overlaps it is refused

### J7-11 Logging time on a project that is on hold (HLD-11)

- **Given** Canal Arts is on hold
- **When** Sam logs 30 minutes of Project management against it
- **Then** the entry is saved with no warning, and counts in Canal Arts' tracked hours

### J7-12 Logging time outside the project's dates (TIM-15)

- **Given** Canal Arts starts on Mon 30 Nov 2026
- **When** Sam logs 1 hour against Canal Arts (Project manager) dated Fri 27 Nov
- **Then** the entry is saved with no phase
- **And** the project manager's tracked hours and the burn figures for Canal Arts include it

### J7-13 Changing an old entry (TIM-16)

- **Given** Noor logged 2 hours on Tue 24 Nov, three weeks ago
- **When** she changes it to 3 hours
- **Then** the change is accepted
- **And** the UX lead's tracked hours for w/c 23 Nov rise by 1

### J7-14 The same entry changed in two places (TIM-17)

- **Given** Omar has one entry open in the extension and on My work
- **When** he saves it as 1 hour in the extension, then as 2 hours on My work
- **Then** the entry is 2 hours
- **And** the extension shows 2 hours the next time it is opened

## J3 Burn, margin and Needs attention

Burn and margin are release 1.0. Needs attention (J3-07 onwards) is release 1.1. It is w/c 14 Dec 2026, so "to date" ends on Fri 11 Dec.

### J3-01 Burn in hours (BRN-02, BRN-05, BRN-06, BRN-07)

- **Given** the Riverside UX lead has 38 hours scheduled to date and 44 tracked, and the budget basis is the maximum (50 hours)
- **When** the Burn page is opened in hours
- **Then** the UX lead shows tracked 44, scheduled to date 38, budget 50, 6 left, and the status "Slightly over"

### J3-02 Changing the budget basis (BRN-01, BRN-02)

- **Given** the Riverside developer's proposal hours are 130 to 164 in total
- **When** the basis is set to the minimum, the midpoint and the maximum in turn
- **Then** the developer's budget reads 130, 147 and 164 hours
- **And** no scheduled or tracked figure changes

### J3-03 Burn in money (BRN-03, BRN-08)

- **Given** the proposal rate for a developer is £90 an hour, Omar's pay rate is £70 an hour, and the basis is the maximum
- **When** the Burn page is switched to money
- **Then** the developer's budget is £14,760
- **And** Sprint 1's 40 hours are costed at £2,800

### J3-04 A pay rise applies from its date (PAY-02, PAY-03, BRN-08)

- **Given** Omar's pay rate is £70, and a change to £74 is added that applies from 1 Feb 2027
- **When** the Riverside money view is opened
- **Then** Sprint 1 and Sprint 2 (80 hours in January) cost £5,600
- **And** Sprint 3 (40 hours in w/c 8 Feb) costs £2,960 and Go-live (10 hours in w/c 15 Feb) costs £740
- **And** the new line in Omar's pay history is labelled Scheduled

### J3-05 Work with no one assigned is costed at the proposal rate (BRN-09)

- **Given** the Canal Arts QA tester row has no one assigned, 12 hours scheduled, and a proposal rate of £75 an hour
- **When** the money view is opened
- **Then** those hours are costed at £900
- **And** the page says 12 hours were costed at the proposal rate because no one is assigned

### J3-06 Margin if the plan holds (BRN-10, BRN-11)

- **Given** a money budget of £40,000 and £12,500 paid for tracked hours to date
- **When** the pay cost of the rest of the plan is £19,000, then £23,500, then £29,000
- **Then** the margin reads £8,500 (21%) with no flag, then £4,000 (10%) flagged as low, then minus £1,500 (minus 4%) flagged as a loss
- **And** each flag has a text label

### J3-07 Over plan (ATT-04)

- **Given** a role with 50 hours scheduled to date
- **When** its tracked hours to date are 55, then 61
- **Then** it has a Watch item at 55 (10% over) and an Act item at 61 (22% over), each giving both figures
- **And** a role with 10 hours scheduled and 11.5 tracked has no item

### J3-08 Something due from the client (ATT-05, SES-15)

- **Given** Riverside's "Page content" is due from the client on Fri 18 Dec and has not arrived
- **When** Needs attention is opened in w/c 14 Dec
- **Then** it is a Watch item
- **And** in w/c 21 Dec, still not received, it is an Act item
- **And** once the project manager marks it received, the item has gone

### J3-09 Noted, and coming back (ATT-10)

- **Given** the UX lead is 16% over plan, shown as a Watch item
- **When** the project manager marks it Noted with the reason "Client agreed extra discovery time on 3 Dec"
- **Then** it moves under "Noted" with the reason, and the reason is in the change history
- **And** it stays there when the figure reaches 19%
- **And** it comes back as an Act item when the figure reaches 22%
- **And** marking it Noted without a reason is refused

### J3-10 Overbooked across projects (ATT-03, CAP-10)

- **Given** the hours in J6-01
- **When** Needs attention is opened on Canal Arts
- **Then** there is a Watch item saying Omar is booked for 46 hours in w/c 4 Jan, over his agreed 35, also booked on Riverside Trust website (20h) and Internal: Hosting and maintenance (4h)
- **And** "Show" goes to the Team page

### J3-11 Overbooked on this project alone (ATT-02, ATT-03)

- **Given** the hours in J6-03
- **When** Needs attention is opened on Riverside
- **Then** there is an Act item saying Omar is booked for 40 hours in w/c 8 Feb, over his 35
- **And** there is no second, across-projects item for Omar on Riverside

### J3-12 On-hold work is left out (ATT-03, HLD-05)

- **Given** the Watch item in J3-10
- **When** Riverside is put on hold
- **Then** the item has gone from Canal Arts, because Omar's w/c 4 Jan is 26 hours without Riverside
- **And** Riverside itself shows its on-hold Watch item and no across-projects item

### J3-13 The Monday check from one page (ATT-12, BRN-12)

- **Given** Riverside and Canal Arts are both live
- **When** the Projects page is opened
- **Then** each project shows its number of Act and Watch items, its margin if the plan holds, and what the margin is measured against
- **And** the margin figures line up in one column

### J3-14 Behind plan (ATT-13)

- **Given** a role with 40 hours scheduled to date and 32 tracked, so 20% behind
- **When** it was also more than 15% behind at the end of the week before
- **Then** it has a Watch item giving both figures
- **And** if it was not behind the week before, there is no item yet

### J3-15 Margin (ATT-14, BRN-10)

- **Given** the three cases in J3-06
- **When** Needs attention is opened
- **Then** there is no margin item at 21%, a Watch item at 10%, and an Act item at minus 4%

## J4 Know my week

Release 1.1.

### J4-01 One email on Monday (DIG-01, DIG-02)

- **Given** the hours in J6-01
- **When** Monday 4 Jan 2027, 8:00 UK time arrives
- **Then** Omar gets one email
- **And** it lists 20 hours on Riverside (Sprint 1), 22 hours on Canal Arts (Build) and 4 hours of Hosting and maintenance
- **And** it lists the sessions he attends that week, with the day and time

### J4-02 A session without a time yet (DIG-02, SES-11)

- **Given** a session Omar attends this week is still waiting for the client's times
- **When** his email is sent
- **Then** the session is listed as "time to be confirmed", with its window

### J4-03 A project on hold (HLD-04, DIG-02)

- **Given** Canal Arts is on hold
- **When** Omar's email is sent and he opens My work
- **Then** both say Canal Arts is on hold and not to work on it until it resumes

### J4-04 The project manager's note (DIG-04)

- **Given** Sam writes this week's note for the Riverside team
- **When** the email is sent
- **Then** everyone with work on Riverside sees the note under Riverside
- **And** people who are not on Riverside do not

### J4-05 The project manager's email (DIG-03)

- **Given** Sam manages Riverside and Canal Arts
- **When** his email is sent
- **Then** it has the Needs attention list for each, with Act items first

### J4-06 Away all week (CAP-03, DIG-02)

- **Given** Omar is away from 1 to 5 Feb
- **When** the email for Mon 1 Feb is sent
- **Then** it says he is away that week and lists no project hours

### J4-07 Time away booked on My work (CAP-04, PLN-04)

- **Given** Tariq's "Build lead" block is 20 hours over six weeks
- **When** Tariq books w/c 18 Jan off on My work
- **Then** the Riverside plan shows him as away in w/c 18 Jan
- **And** the block's 20 hours are spread over the other five weeks, 4 hours a week

### J4-08 My work and the email match (DIG-05)

- **Given** any person and any week
- **When** they open "Preview your Monday email" on My work
- **Then** it shows the same hours, sessions and notes as My work does for that week

### J4-09 No money in email (DIG-08)

- **Given** any email the tool sends to anyone
- **When** its content is checked
- **Then** it contains no pay rate, budget, cost or margin

## J5 Client view and booking

Release 1.1. Riverside Trust's contacts are Amira Clarke (Head of Communications) and Tom Reeve (Digital Officer). Both can see the plan unless a scenario says otherwise. What the client must never see is tested in the next section.

### J5-01 What the client sees (CLI-01, CLI-08)

- **Given** Amira signs in during w/c 14 Dec
- **When** her plan opens
- **Then** she sees Riverside's phases with their dates, the Christmas closure, the sessions her team attends, and her team list
- **And** "What we need from you" lists "Page content" for Fri 18 Dec, with any session requests waiting for her reply, earliest first

### J5-02 Your team (CLI-04, CLI-05, CLI-07)

- **Given** Amira is on the "Your team" step
- **When** she adds Priti Shah, Trustee, with an email address, leaves "can see the plan" unticked, and marks the step as done
- **Then** Priti is on the team list and can be chosen for sessions
- **And** Priti cannot open the client view
- **And** the step closes and can be opened again

### J5-03 The first request covers the next 8 weeks (SES-04, SES-06, SES-07)

- **Given** a project with one session whose window starts in 4 weeks, on Mon 11 Jan 2027, and another whose window starts in 12 weeks
- **When** the project manager sends the first booking request
- **Then** the client is asked about the first session only, with a reply-by date of Fri 8 Jan
- **And** the second shows "Asked automatically" with the week it will be sent

### J5-04 The client replies (SES-08, SES-09)

- **Given** Amira has been asked about the Sprint 1 demo and the Sprint 2 demo
- **When** she writes "Tuesday or Thursday mornings, not 14 Jan" for Sprint 1 and ticks Tom, writes "Any afternoon" for Sprint 2 and ticks no one, and sends both
- **Then** both sessions show "Times received", and the project manager sees her words exactly as written
- **And** Sprint 1 lists Tom to invite. Sprint 2 lists Amira and Tom
- **And** Amira sees a thank you, and the step closes

### J5-05 Confirming a time (SES-10, SES-12)

- **Given** the Sprint 1 demo shows "Times received"
- **When** the project manager picks Tue 12 Jan at 10:00 and confirms
- **Then** the length starts at 60 minutes, and the status is "Confirmed: invite not sent"
- **And** the tool lists who to invite: the Yalla people on the session, and Tom
- **And** Amira's plan shows Tue 12 Jan, 10:00 to 11:00
- **And** when the project manager records the invite as sent, the status is "Invite sent"

### J5-06 Moving a confirmed session (SES-13, ATT-06)

- **Given** the Sprint 1 demo is confirmed for Tue 12 Jan at 10:00 and the invite has been sent
- **When** the project manager moves it to Thu 14 Jan at 14:00
- **Then** the status is "Time changed: invite needs updating", and the earlier time is shown beside the new one
- **And** Needs attention has an Act item until the updated invite is recorded as sent

### J5-07 Removing someone from the team (CLI-06)

- **Given** Tom is chosen for the Sprint 1 demo (confirmed, invite sent) and the Sprint 2 demo (not yet confirmed)
- **When** Amira removes Tom from her team
- **Then** Tom is no longer chosen for the Sprint 2 demo
- **And** Amira is asked to tell the project manager if Tom should also be uninvited from the Sprint 1 demo
- **And** the project manager is shown that Tom was removed
- **And** Tom can no longer open the client view

### J5-08 No reply from the client (ATT-06)

- **Given** the client was asked about a session whose window starts Mon 11 Jan and has not replied
- **When** Needs attention is opened in w/c 28 Dec, and again in w/c 11 Jan
- **Then** it is a Watch item in w/c 28 Dec and an Act item in w/c 11 Jan

### J5-09 Telling the client a project is paused (HLD-03)

- **Given** Canal Arts is put on hold with the reason "Waiting for the client to confirm new dates" and "Show the client that it is paused" ticked
- **When** Dee Walsh opens her plan
- **Then** one line at the top says the project is paused
- **And** the reason is not shown

### J5-10 The client's Monday email (CLI-10)

- **Given** the client email is switched on for Riverside, Amira can see the plan and Priti cannot
- **When** Monday's emails are sent
- **Then** Amira gets one and Priti does not

### J5-11 Seeing it as the client does (CLI-09)

- **Given** the project manager is on the Riverside plan
- **When** they open the client view
- **Then** they see exactly what Amira would see, and it says whose view it is

### J5-12 Opening the client view (CLI-12, CLI-13)

- **Given** Riverside's private client address, and Amira listed as able to see the plan
- **When** she opens the address and enters her email address
- **Then** she sees Riverside's client view
- **And** an address that is not on Riverside's list is refused
- **And** Priti's address, which is listed but cannot see the plan, is refused with the same message
- **And** after the project manager replaces the address, the old one no longer works for anyone

### J5-13 Contacts cannot remove themselves (CLI-14)

- **Given** Amira is on the "Your team" step
- **When** she looks at her own row
- **Then** she cannot remove herself or untick her own access, and is told to ask the project manager
- **And** she can still remove Tom

### J5-14 Nothing goes to the client while on hold (HLD-10)

- **Given** Canal Arts is on hold, automatic asking is on, "Images and copy" is outstanding, and a session's window comes within 8 weeks
- **When** the day comes that the request and the reminder would have been sent
- **Then** neither is sent
- **And** once the project resumes, they are sent on their new dates

## J8 Learn from delivery

Release 1.1. This journey has had the least design time, so expect these to change once it has been reviewed.

### J8-01 The original booking is saved (HIS-04)

- **Given** Riverside's setup finished with the project ending w/c 15 Feb 2027 and the developer on 130 hours
- **When** "Against the original booking" is opened before anything has changed
- **Then** it shows the original end date and hours for each role, and "No change" against each

### J8-02 A later end date (HIS-04, PLN-14)

- **Given** the push in J2-03 has been confirmed
- **When** the comparison is opened
- **Then** it says the project now ends 1 week later than booked
- **And** every role's hours show "No change"

### J8-03 More hours than booked (HIS-04, HRS-09)

- **Given** the developer was booked for 130 hours
- **When** the project manager changes Sprint 2 from 40 to 50 hours
- **Then** the comparison shows the developer at plus 10 hours
- **And** Developer, Build is 130 against 120 to 150, so it is still inside the proposal

### J8-04 Undo is reflected (HIS-02, HIS-04)

- **Given** the change in J8-03
- **When** the project manager chooses Undo
- **Then** the developer shows "No change" again

## Across every journey: the client boundary and accessibility

These run on every release, whatever changed. A failure in any of them blocks the release.

### The client boundary

#### X-01 Nothing internal reaches a client (CLI-02, CLI-03)

- **Given** the test data has marker values planted in every internal field: an unusual pay rate, proposal rate, hours figure and margin, and a marker phrase in each internal note, reason, block name and change history line
- **When** Amira signs in and every page, data request, download and email available to her is collected
- **Then** none of the marker values appears anywhere in what she received

#### X-02 Another client's project (CLI-01, CLI-03)

- **Given** Amira is signed in to Riverside
- **When** she asks for Canal Arts by changing the address or the project reference in a request
- **Then** she is refused
- **And** the message is the same as for a project that does not exist

#### X-03 Internal pages and data (CLI-03)

- **Given** Amira is signed in
- **When** she asks directly for the internal plan, the Team page, Burn, Needs attention, the change history, time entries or pay rates
- **Then** each is refused, and the refusal contains no internal data

#### X-04 A contact who cannot see the plan (CLI-04)

- **Given** Priti is on Riverside's team list without "can see the plan"
- **When** she enters her email address at Riverside's client address
- **Then** she cannot, and the message does not say whether her address is known

#### X-05 Sessions the client is not part of (CLI-02)

- **Given** the project manager adds a session that no client contact attends
- **When** Amira opens her plan and receives her Monday email
- **Then** the session is in neither

#### X-06 Time away and reasons (CAP-04, HLD-03)

- **Given** Noor has time away with the label "Leave", and Canal Arts is on hold with a reason
- **When** a client contact on either project opens their plan
- **Then** neither the time away, its label nor the reason for the hold is shown

#### X-07 A removed contact (CLI-06)

- **Given** Tom has been removed from Riverside's team
- **When** he enters his email address at Riverside's client address, or uses a page he still has open
- **Then** he is refused

### Accessibility

Automated checks catch only part of WCAG 2.2 AA. Passing these scenarios is required and is not enough. A person checks each release by hand, including with a screen reader.

#### A-01 Everything works by keyboard (PLN-15)

- **Given** a person using only a keyboard
- **When** they carry out every scenario in J1 to J8
- **Then** each can be completed, including moving, lengthening and splitting work, without a drag
- **And** focus is always visible and is never hidden behind a fixed header or footer

#### A-02 Changes are announced (PLN-15)

- **Given** a screen reader user moves Sprint 1 one week later
- **When** the change is made
- **Then** the new dates are announced, and focus stays on Sprint 1

#### A-03 Never colour alone (CAP-05, BRN-07, BRN-11)

- **Given** any status: nearly full, over, on hold, Act, Watch, low margin, loss, outside the proposal, booking status
- **When** it is shown
- **Then** it has a text label or a text alternative, not only a colour

#### A-04 Form errors (TIM-03, TIM-04, TIM-05)

- **Given** a form is submitted with a mistake
- **When** the error appears
- **Then** it says in words what is wrong and how to fix it, it is linked to its field, and focus moves to the first field with an error

#### A-05 Small screens and zoom

- **Given** a screen 320 CSS pixels wide, or a page zoomed to 400%
- **When** any page is opened
- **Then** the page does not scroll sideways. The timeline may scroll inside its own area
- **And** text can be enlarged to 200% without losing content

#### A-06 Target size

- **Given** any button, link or control
- **When** it is measured
- **Then** it is at least 24 by 24 CSS pixels, or has that much space around it

#### A-07 Signing in

- **Given** a team member or client contact signing in
- **When** they use a password manager, or paste a code or link
- **Then** it works, and there is no puzzle or memory test

#### A-08 Automated checks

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
