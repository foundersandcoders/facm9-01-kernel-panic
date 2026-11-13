# J5 Client view and booking

| | |
| --- | --- |
| Who | Client contacts, and the project manager |
| When | From kick-off, and whenever a session needs a time |
| Release | 1.1 |
| Full detail | Rulebook: CLI, SES, HLD-03, HLD-10. Scenarios: J5-01 to J5-14, and X-01 to X-07 |

**Note.** In the prototype, the check on who can open the client's page is a demonstration. It is not real access control.

## In short

1. The project manager shares the project's private link. A contact opens it and enters their email address.
2. The client adds their team.
3. For each session, the client says when they are free and who should come.
4. The project manager picks a time, confirms it, and records when the invite has gone.
5. The client sees the plan, and what Yalla needs from them.

## 1. Share the plan

The project manager's side of the Client view tab.

![The Share with the client card: a private link with Copy link and Replace link buttons, a tickbox to include the client in the Monday digest, a short list explaining how the client gets in, and a box to try an email address, showing that the plan does not open. Numbered markers match the notes below.](img/j5-6-share.png)

1. **The private link.** One for each project.
2. **Replace link.** The old one stops working straight away.
3. **How the client gets in.** The link, then an email address that matches someone who can see the plan. No accounts or passwords in version 1.
4. **Try it.** An address that cannot see the plan gets the same message as an unknown one.

## 2. The client's page

As Amira Clarke sees it.

![The client's page. Step 1, Your team, is done and closed. Step 2, Book your sessions, is a table of four sessions, each with dates we can do it, a box for when the client is free, and tickboxes for who should come. Numbered markers match the notes below.](img/j5-1-steps.png)

1. **See this page as.** Only in the prototype, to switch between the project manager's preview and a contact.
2. **Step 1: Your team.** Done, so it has closed. It can be opened again.
3. **A session.** With the dates Yalla can do it and a reply-by date. Select the name to read what it involves.
4. **When you're free.** In the client's own words.
5. **Who should come.** Ticked from their team. If no one is ticked, everyone is invited.
6. **Send our times.** Several sessions can be sent together.

## 3. The client's team

Step 1 opened.

![A list of two people on the client's team with a Can see the plan tickbox each. Amira Clarke is marked as you and cannot be removed. Tom Reeve has a Remove link. Below is a form to add a person. Numbered markers match the notes below.](img/j5-2-team.png)

1. **You.** A contact cannot remove themselves or their own access. They ask the project manager.
2. **Can see the plan.** Who can open this page. Others can only be invited to sessions.
3. **Remove.** The person comes off any session not yet confirmed.
4. **Add a person.** Name, email address and an optional job title.

## 4. The plan, and what is needed

The rest of the client's page.

![A list of sessions and deadlines by week, with this week highlighted and later sessions marked to be confirmed. Beside it, a list of what Yalla needs from the client with dates and whether each has been received. Numbered markers match the notes below.](img/j5-3-plan.png)

1. **Where the project is.**
2. **This week.**
3. **To be confirmed.** Shows the dates Yalla can do it, until a time is agreed.
4. **What we need from you.** Everything outstanding, with its date, including times for sessions.

## 5. Ask the client for their times

The Sessions tab, on the project manager's side.

![A card headed Booking sessions with the client, with counts of sessions waiting for the client, with times to confirm and with invites sent, and three buttons. Numbered markers match the notes below.](img/j5-4-booking.png)

1. **Booking sessions with the client.**
2. **Where each one stands.**
3. **Ask, and record.** The first request covers sessions in the next 8 weeks. Later ones are asked automatically. Version 1 does not send calendar invites, so the project manager records when each has gone.

## 6. Pick a time and confirm

Sprint 1 demo, after the client has replied.

![The Sprint 1 demo row with a Times received label, the client's reply in their own words, who is coming, and a form for the day, start time and length with a Confirm this time button. Numbered markers match the notes below.](img/j5-5-pick.png)

1. **Times received.** The booking status.
2. **The client's reply.** Exactly as they wrote it, with who is coming.
3. **Day, start time and length.** The length starts at 1 hour for a review and 90 minutes for a session.
4. **Confirm.** The status becomes "Confirmed: invite not sent" until the invite is marked as sent.

## Rules that matter most

| Rule | In one line |
| --- | --- |
| CLI-01, CLI-02 | A client sees their own project's phases, sessions, dates and what is needed. Never hours, money, capacity or anything internal. |
| CLI-03 | That is enforced on the server, not by hiding things on the page. |
| CLI-12 | A private link for each project, then an email address that must match. |
| SES-04, SES-07 | Each session has a window, and a reply-by date the Friday before it. |
| SES-09 | If the client ticks no one, everyone on their team is invited. |
| SES-12 | Version 1 does not send invites. It records that one was sent. |
| HLD-10 | Nothing automatic goes to the client while a project is on hold. |

## Not pictured

- **The client's timeline.** The same phases and sessions as a picture, under the lists.
- **Moving a confirmed session.** The status becomes "Time changed: invite needs updating".
- **A paused project.** One line at the top of the client's page, without the reason.
