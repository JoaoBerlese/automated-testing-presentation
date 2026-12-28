# The real case

> Appendix to Acts 1 to 5. The `> **Real case.**` blocks in the notebook all talk about this system.

An **event-driven web system**, in production, built by one developer with a coding agent. Name,
business and operating details are left out on purpose; what matters here is what it teaches about
testing.

## The system

| Piece | What it does |
|---|---|
| webapp + BFF | the screens, the session and the access roles |
| api | applies the rule and is the only one that talks to the database |
| two consumers | read events from Kafka; one delivers to the api, the other translates and publishes to another topic |
| scheduler | triggers the time-based tasks |
| Postgres | stores the result |
| rule library | the business rule, with no network and no database |

All in TypeScript, in a single repository. The rule was born in a **Python prototype**, validated by
hand over real days, and was then ported. That is where the biggest risk comes from: the port giving a
different number without anyone noticing.

## The suite

There are about 700 tests, and their shape answers that risk:

| Family | How many | What it protects |
|---|---:|---|
| golden | ~600 | the port: the TypeScript output has to be the Python one |
| unit | ~70 | the traps of the port: rounding, time zone, ties |
| module | ~50 | the consumers, with real recorded messages |
| integration | ~15 | what only the real Postgres shows |
| manual script | 1 | end to end, before every deployment |

## Where it shows up

| Lesson | Where |
|---|---|
| the comparison that was already a test, without the name | Act 1, slide 4 |
| the dropped connection that no mock would show | Act 1, slide 11 |
| 100% coverage with a 40% mutation score | Act 1, slide 14 |
| the golden master and the rules that protect it | Act 2, slide 19 |
| the survivors that called for a test | Act 2, slide 20 |
| the message that blocked the topic | Act 4, slide 37, and the synthesis in Act 5 |
| the overzealous lock that taught people to go around it | Act 4, slide 38 |

## How to read the numbers

- **Counts are orders of magnitude;** they change every week and their precision teaches nothing.
- **Percentages are measured** (coverage and mutation score), because there the number is the lesson.
- **`> **In practice.**`** is a situation common to many projects, told in generic form.
