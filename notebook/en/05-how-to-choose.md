# Act 5 — How to choose

> Goes deeper on: slides 40–41 and the closing (the last slide). Facts are sourced in
> `research/sources.md`. Legend: ✅ primary source checked · ⚠️ fragile or divergent ·
> 🗣️ opinion (with an owner).

The goal of the study was **knowing how to choose the right tool and the right amount for each situation**. This act
is the synthesis. The models here (the matrix and the questions) are **this study's framing** 🗣️: they bring together
what Acts 1 to 4 showed, but they do not belong to a specific author.

---

## Risk × cost

*(slide 40)*

You cannot test everything, and that is a principle, not a lack of discipline: "Exhaustive testing is impossible.
Testing everything is not feasible except in trivial cases" ✅ (ISTQB CTFL v4.0.1, §1.3). So the question stops being
"how much coverage?" and becomes **"where does my testing effort pay off most?"**. The answer crosses two sides.

**The risk of failure** is **chance × damage**. The ISTQB uses the same two factors: *risk likelihood* (the probability)
and *risk impact* (the harm); together, they give the level of the risk ✅ (§5.2.1).

| Raises the chance of breaking | Raises the damage |
|---|---|
| code that changes every week | money: billing, calculation, payment |
| a rule with many conditions | data lost, corrupted or leaked |
| a place where the team has slipped before | security and permission |
| integration with an outside system | reputation and the trust of the users |
| code nobody understands anymore | **time until someone notices**: a silent failure costs more |

Both factors matter. By damage alone, we would test in depth even a calculation that has been stable for years; by
chance alone, we would test in depth a line of screen text that changes every day.

**The cost of the test** is writing, running and maintaining it:

- write: how much effort it takes to set up the scenario;
- run: CI time, infrastructure (containers, browsers, environment);
- maintain: the test breaks when the implementation changes without a bug (too many mocks), or becomes flaky.

| | Cheap test | Expensive test |
|---|---|---|
| **High risk** | **Test in depth:** calculation, money, permission. Unit and property-based, with mutation testing on those modules. **Start here.** | **Few and hand-picked:** E2E only on the critical journeys, contract at the boundaries, canary, human review. |
| **Low risk** | **Test the basics:** unit for the rule, with no ceremony. | **Do not automate:** exploratory, observability and fixing fast. |

**Why start at the top left?** It is the most risk covered per hour of work. The rule that deals with money can usually be
isolated in a pure function, and then the test costs milliseconds. If the test for what is risky is expensive, it is worth
asking whether the code can be separated: often the quadrant changes with a refactoring.

**Testing is not the only tool.** In the "high risk, expensive test" quadrant, sometimes the answer is another technique:

- types (strict TypeScript), which eliminate whole classes of error;
- observability, which shortens the "time until someone notices";
- rollback or the feature flag, which shortens the "time until it is fixed";
- formal verification at the most critical boundary.

Kent Beck, author of *Test-Driven Development: By Example*, answering "How deep are your unit tests?" in 2008: "I get paid
for code that works, not for tests, so my philosophy is to test as little as possible to reach a given level of confidence"
✅🗣️. He says that he does not test for the kind of mistake he does not usually make, takes extra care with "logic with
complicated conditionals" and, on a team, carefully tests the code that the team "collectively, tend to get wrong" (Stack
Overflow, 2008-09-30). It is the **chance** in the matrix, said by the person who wrote the TDD book: test more where you
tend to make mistakes.

### Coverage and mutation as a gate?

A gate is what blocks the merge. The temptation is to set a number: "below 80% coverage it does not get in". This study's
answer is **not as a minimum for the project** 🗣️. The number measures the means, and whoever is held to it learns to raise
the number (it is the reward hacking of slide 36, done by people).

| | What it is for | How to use it |
|---|---|---|
| **Coverage** | finding what was **not** tested | look at it on the pull request diff; ask "why was this left out?" |
| **Mutation score** | finding tests that run and do not check | by hand on the critical modules, or only on the changed lines |
| **Red test** | saying that something broke | **this one blocks the merge** |

- **At Google, coverage:** "There is no 'ideal code coverage number' that universally applies to all products", with no
  "broad top-down mandates". The per-commit view is worth more than the total ✅ (Arguelles, Ivanković and Bender, 2020).
- **At Google, mutation:** the mutants show up in **code review**, only on the lines that changed and "at most one mutant"
  per line, so as not to drown the reviewer ✅ (Petrović and Ivanković, ICSE-SEIP 2018). It is a comment for a person to
  decide on, not a block based on a grade.

> **Real case.** The test strategy of the system in the [real case](real-case.md) is literally called "**the minimum, by
> risk**", and it was written before the code. On the matrix:
>
> | Quadrant | What it has |
> |---|---|
> | high risk, cheap test | the golden for the rule (the port from Python to TypeScript) and unit tests only on the traps of the port: time zone, rounding, ties |
> | high risk, expensive test | a few integration tests, with the local Postgres, and the **manual** end to end, before every deployment |
> | low risk, cheap test | almost nothing: no tests are created outside those layers |
> | low risk, expensive test | no layout tests, by a written decision: the screen is checked in the browser |
>
> **Where does its risk live?** In the port: the rule already worked in Python, and the danger was TypeScript giving a
> different number without anyone noticing. The damage is high (the wrong result looks right) and so is the chance (the two
> round in different ways). That is why the golden comes first, with about 80% of the tests. It is cheap to write and to
> maintain, because a script generates the cases; not to run: it is the slowest of the suite. Cost has three parts, and here
> two weighed more than the third.
>
> **Coverage is not a gate there,** on purpose: it is measured by hand, and the reason is written down, "it says that the
> line ran, not that a test would fail".

> **Bridge to embedded.** It is the FMEA: severity × occurrence defines where verification tightens. The FMEA has a third
> factor, **detection** (the chance of noticing the failure before the customer does), which here appears as "time until
> someone notices".

> **From the research on AI and testing:** "you prove the boundary where the error is catastrophic, and leave the rest to
> tests" 🗣️ (Akita, 2026-10-24, on formal proof × testing, translated from Portuguese).

---

## Before writing the test, four questions

*(slide 41)*

The matrix decides where to invest across the whole project. Day to day, what arrives is **a change**, and the doubt is a
different one: which test do I write for this? Four questions, with the example of a new discount at checkout:

1. **What hurts if it breaks?** Decides **how much** to test (slide 40). In the discount: charging wrong, for the customer or
   for the shop. The risk is high, so it is worth testing in depth.
2. **Where can it be caught earliest?** Decides the **level** (slides 10, 11 and 29). The discount calculation is a pure
   function: a unit test, with the limits (0%, 100%, the cent left over in the rounding, the coupon that expired today). The
   amount reaching the charge is another matter: an integration or contract test at the boundary, and the E2E that the
   purchase already has.
3. **Where does the expected value come from?** Decides **whether the test proves anything** (slides 7, 19 and 36). From the
   rule written by the business, with an example worked out by hand. Never from what the new code returned. It is the question
   that agentic coding made more important: if the agent writes both the code and the test, the right value has to come from
   outside it.
4. **What will break without a bug?** Decides the **cost of upkeep** (slides 8, 12 and 14). The test that checks "called
   `calculateDiscount` once" breaks in a refactoring that changed nothing. The one that checks "100 with 10% off gives 90" only
   breaks if the calculation changes.

**The rule about the level has an owner:** "Push your tests as far down the test pyramid as you can" ✅ (Vocke, 2018). And its
companion, for when a bug escapes: "If a higher-level test spots an error and there's no lower-level test failing, you need to
write a lower-level test" ✅. The bug found at the top is a request for a test lower down.

**Repeated tests cost too.** Ten days after that rewrite (Act 2, golden master), Akita deleted "more than a thousand lines of
internal unit tests that only repeated what the HTTP integration suite already covered" 🗣️ (translated from Portuguese,
[2026-12-20](https://www.akitaonrails.com/2026/12/20/frank-mega-de-ruby-on-rails-a-rust-topcoat-licoes-aprendidas/)). It does
not contradict Vocke: the unit test is worth it when it catches **earlier or more precisely** what the one above would catch. If
it only confirms the same thing, it is one more test to change at every refactoring. It is a small app, by one person: it serves
as an example, not as a rule.

> **Real case.** The four questions on the message that blocked the topic (slide 37):
> 1. **What hurts?** The consumer tries the same message forever, consumption stops and the screen starts showing old data. High
>    risk.
> 2. **Where can it be caught earliest?** In the validation of the message, with the message handed straight to the handler: no
>    Kafka, in milliseconds.
> 3. **Where does the expected value come from?** From the limit of JavaScript's `Date` (8.64e15 ms), a fact from outside the
>    code: above it, the message is invalid.
> 4. **What breaks without a bug?** Little: the test hands over a message and checks whether it is refused, without looking at
>    how.
>
> And a fifth, always worth asking: **where else can this happen?** The second consumer had the same limit, and got the same
> test.

> **Bridge to embedded.** These are the questions of a verification plan: the severity, at which stage it can be caught (host,
> bench, line), what the reference instrument is and how much it costs to maintain the test setup.

---

## Closing

*(closing, the last slide)*

"The right test, in the right place, in the right amount":

- **right test:** it checks what the rule says, not what the code does;
- **right place:** the lowest level that catches the error;
- **right amount:** more where the risk is high.

The deck in five lines, one per act:

1. **Fundamentals:** every team already tests; automation changes how often, and the pyramid is about cost.
2. **Beyond the pyramid:** each technique answers a question that the level of the test does not.
3. **Web and system design:** unit inside the box, integration and contract on the arrows, and each stage of the pipeline stops
   something.
4. **Agentic coding:** the test lets the agent correct itself, and that is why it needs protection.
5. **How to choose:** high risk and a cheap test first.

The embedded addendum, in the next version, shows the same idea with hardware underneath.
