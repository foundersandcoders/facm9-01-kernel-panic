# Scheduling tool: product brief

Nov 13, 2026 · @Joe Friel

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
|  | Tracked hours are generated examples |
|  | Every project, person and client is fictional |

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
