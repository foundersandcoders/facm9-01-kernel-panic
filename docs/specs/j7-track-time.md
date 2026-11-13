# J7 Track time (first slice)

Source: `docs/product/product-brief.md`, rules TIM-01 to TIM-17, HLD-11, scenarios J7-01 to J7-14.

## Build order

| Step | What                                                                         | Needs    | Status |
| ---- | ---------------------------------------------------------------------------- | -------- | ------ |
| 1    | Entry rules as pure functions (`src/domain/time/`)                           | nothing  | done   |
| 2    | Foundation: sign-in, people, projects, phases, rows, internal bookings, seed | Supabase | to do  |
| 3    | Time entries table, save/change/delete, change history (TIM-10, 11, 14, 17)  | step 2   | to do  |
| 4    | My work page: day view, day and week totals, entry form (TIM-12, 13, A-04)   | step 3   | to do  |
| 5    | Chrome extension (J7-10, J7-14)                                              | step 3   | to do  |

## Scenario coverage

| Scenario                   | Covered by                                               |
| -------------------------- | -------------------------------------------------------- |
| J7-02, J7-03, J7-04, J7-07 | `entries.test.ts` (rules); UI in step 4                  |
| J7-01, J7-05, J7-12        | phase and totals in `entries.test.ts`; rest in steps 3-4 |
| J7-08                      | suggested start in `entries.test.ts`; UI in step 4       |
| J7-06, J7-09, J7-11, J7-13 | step 3                                                   |
| J7-10, J7-14               | step 5                                                   |

## Assumptions beyond the brief

- An entry that ends exactly at midnight is accepted (the brief suggests this; TIM-04).
- Saturday and Sunday entries count in the week of the Monday before them.
- If two phases touch the same week, the entry takes the phase containing its date, then the
  earlier one (TIM-09 does not say).
- The start offered on a day with no entries is 09:00 (TIM-13 does not say).
- A bare issue number is refused when the project has no default repository (TIM-08).
- A description and a GitHub issue may both be given; one is required (TIM-02).
- Error messages are worded by the builder; the prototype's wording has not been checked.
