# Rulebook

Every rule the tool must follow, numbered so that scenarios, tests and pull requests can point to it. Each rule was decided while designing the prototype unless it is marked **To confirm**.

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
| HLD-02 | Putting a project on hold moves nothing. Phases, work, sessions and client deadlines stay where they are, and the plan is marked "On hold since w/c \[date\]". |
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
| SES-05 | The booking status is one of: Not asked yet. Asked automatically w/c \[date\]. Waiting for the client. Times received. Confirmed: invite not sent. Time changed: invite needs updating. Invite sent. |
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
| TIM-08 | A GitHub issue is entered as a number, which uses the project's default repository, or as owner/repository#number. Anything else is refused. |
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

- **Question 3.** The answer was unclear in dictation. It is recorded as yes.
- **Question 7.** ATT-13 uses the suggested trigger: behind for two weeks running.
- **Question 8.** "Act below zero" comes from the suggestion. The answer only mentioned 15%.
- **PLN-16.** The error also raises an Act item, so the project manager sees it without opening the plan.
- **CLI-13.** The three safeguards are additions: one message for any wrong address, slowing repeated attempts, and replacing the address.

### To settle before real data goes in

- **Client access (CLI-12).** Anyone who has a project's address and knows one contact's email address can open that client's plan, see the names on their team, send availability and change the team list. Nothing internal is exposed, because of CLI-02. This is fine while the data is fictional. The cheapest step up is to email a one-time link to the matched address, which proves the person owns it.
- **Retention (CLI-15).** UK GDPR expects a stated limit on how long personal data is kept. "Indefinitely" works while the data is fictional. The data protection assessment needs to set a period before go-live.

### Rules that wait for the proposal reader

In release 1.0 the project manager enters the proposal by hand. These rules only apply once a model reads the proposal: the "could not be read" and "flagged for checking" parts of HRS-05, the automatic choice of unit behind HRS-03, and PPL-11.

### Where the rulebook and the prototype differ

The rulebook wins. Version 29 of the prototype matches it, apart from these:

- **HIS-01.** The name in the change history is always the project manager, or the person logging time, because the prototype has no sign-in.
- **CLI-12 to CLI-14.** Client access is a demonstration only: a "Try it" email check and a "See this page as" switch. It is not real access control.
- **TIM-17.** "Last save wins" cannot be shown in a one-page prototype.
- **Scenario A-04.** Time entry errors show as a message at the bottom of the screen, not beside the field.

### Not yet covered by the Rulebook

Found while making the Journeys tab. Each needs rules before anyone builds that part.

- **The session library.** Setup matches sessions from a library to each deliverable in the proposal. There are no rules yet for the library or for the matching.
- **Fixed dates at setup.** A date that is already agreed, such as a board meeting, can be added at setup. There is no rule yet for what it does to the plan.
- **Delivery history across projects.** The prototype marks this table as later. The product brief puts J8 in release 1.1, which fits the comparison on each project. The table across all projects needs a decision.
