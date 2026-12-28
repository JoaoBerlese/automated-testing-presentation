# Act 1 — Fundamentals

> Goes deeper on: slides 4–14. Facts are sourced in `research/sources.md` §1–2, with the date each one
> was checked. Legend: ✅ primary source checked · 📚 book with author and year checked, not read ·
> ⚠️ fragile or divergent · 🗣️ opinion (with an owner).

This act builds the vocabulary that the rest of the deck uses: why automate, how to classify a test,
what is inside a test, the doubles, how level and size cross, the pyramid and the alternative shapes,
and the two traps in the metrics (coverage and flaky).

---

## Every team already tests

*(slide 4)*

Almost every team already tests, even without calling it that. What teams already do has a name in the
literature:

| What teams already do | Name |
|---|---|
| Repeat the same script before a release | manual regression |
| Check the essentials after a deploy | smoke test |
| The bug that came back becomes a fixed item in the script | regression test |
| Use it with no script, looking for surprises | exploratory testing |
| The customer validates before accepting | acceptance testing (UAT is one of its forms, according to the ISTQB ✅) |

"Someone clicks through everything before the release" usually mixes two things that the literature keeps
apart. Clicking **by following a script** is manual regression: repeating what is already known to work.
Clicking **without a script**, learning about the product while testing and choosing the next step from
what was just seen, is **exploratory testing**. The first automates well; the second does not, because
its value lies in the person thinking while testing (it comes back on slide 25).

What automation changes is **how often**: the script no longer runs once per release and starts to run on
every commit (the smoke, on every deploy). Manual testing does not go away. The exploratory part stays;
it is the repetitive part that becomes code.

> **Real case.** In the system of the [real case](real-case.md), the business rule was ported from
> Python to TypeScript, and the output of the port was compared with the Python one, already validated
> by hand over real days. At first, that comparison was recorded as "not a software test": it was only a
> guarantee that the rule had not changed along the way. Weeks later the decision was revisited, and the
> comparison got the name the literature gives it: **golden master** (slide 19). Today it is most of the
> suite. It is the point of the slide in miniature: the testing was already there, it just was not called
> testing.

> **Bridge to embedded.** The bench with the real product is integration/HIL, the factory test is
> end-of-line and certification is a conformance test. That version is left for the addendum, in the
> next version.

---

## Why automate

*(slide 5)*

The strong argument is the **feedback loop**. A unit test that runs seconds after the change points to
the cause: only one thing changed. A bug the customer finds weeks later arrives with hundreds of changes
in between, and finding the cause becomes archaeology.

| Where the defect shows up | When | Who finds it |
|---|---|---|
| Editor | seconds | unit test |
| CI | minutes | the suite in the pipeline |
| Release QA | days | a human |
| Production | weeks | the customer |

In the drawing on the slide, each dot is a change that went in since the last test, and the red one is
the change that broke something. The quantities are illustrative; the lesson is that delay multiplies the
suspects.

**The famous number is fragile.** "A defect costs 10× to 100× more in production" is attributed to Boehm
(*Software Engineering Economics*, 1981 📚), but Laurent Bossavit devotes a whole chapter to showing that
the original data is weak and badly cited ("The cost of defects: an illustrated history", *The Leprechauns
of Software Engineering*, ch. 10 ✅). Use the **direction** (later is more expensive and harder to
diagnose), not the number.

> **Real case.** The first two cards have numbers: the unit, module and integration tests add up to about
> 10 s, and the golden master (hundreds of cases over whole days of real data) takes more than a minute
> and a half. The most valuable test is also the slowest, and that weighs when the loop runs dozens of
> times per task, as it does with an agent (slide 35).

> **Bridge to embedded.** The same bug costs seconds in a host test, an afternoon at the bench with the
> oscilloscope, and a recall or an OTA campaign after thousands of boards are in the field. That is where
> the "100×" intuition comes from, even though the number has no solid basis.

---

## The three axes: level, type and view

*(slide 6)*

A lot of confusion comes from listing everything in a single column ("unit, regression, load, E2E,
smoke"). They are independent axes; the same test has one value on each.

| Axis | Question | Values (ISTQB v4.0.1 ✅) |
|---|---|---|
| **Level** (test level) | How much of the system is being tested? | component (unit), component integration, system, system integration, acceptance |
| **Type** (test type) | What is being checked? | functional ("what" the system does) × non-functional ("how well the system behaves") |
| **View** | Does the test see the code? | white box (structure) × black box (specification) |

The slide marks two tests on the same rulers: the **unit test that covers every `if` in a function** is
component, functional and white box; the **load test on the API** is system, non-functional (performance)
and black box. None of the three values of one says anything about those of the other.

**Unit test is not a synonym for white box.** The view depends on where the cases come from. Whoever reads
the code and writes one case for each `if` is doing white box; whoever takes the cases from the
documentation, without looking at the code, is doing black box, even if the unit is a function. That is
what happens on slide 7: the expected value comes from the documentation of Python's `round`. In practice,
the same suite mixes both.

**A nuance in the ISTQB.** In syllabus v4.0.1 (2024), black-box and white-box appear among the four test
**types**, next to functional and non-functional; they are also families of techniques (ch. 4), which is
why other materials call this axis "technique". Splitting the "view" into an axis of its own, under that
name, is a teaching choice of this study. The ISTQB treats confirmation testing (was the defect really
fixed?) and regression testing (did the change break something else?) separately ✅.

> **Real case: the suite on the three axes.** The system's test documentation ordered the layers by the
> **risk** each one catches (golden, traps of the port, contract, integration), and the names looked like
> **levels**. Classifying by scope exposed two labels that did not match: the "contract" layer is, by
> level, a module test on the consumer's side, over frozen samples; and one test kept among the
> integration ones uses a fake database, so it is a unit test. It is the mistake this slide describes:
> risk and level are different questions. On the three axes:
>
> | Family (example) | Level | Type | View |
> |---|---|---|---|
> | Unit (parity with Python) | component | functional | white box: the cases come from the traps in the implementation (the `round`, the time zone) |
> | Module (the message handler) | component integration (ISTQB); sociable unit (Fowler) | functional | black box: the message goes in, the call comes out |
> | Integration (the lock in the database) | component integration, against the real Postgres | functional and non-functional (recovery when the connection drops) | white box: the test knows about the lock and the driver event |
> | Golden (the business rule) | component: the whole rule, no I/O | functional | black box: the expected value comes from outside, from Python |
>
> The "module" is the second step on the slide's ruler, **component integration**: the pieces of one
> service together, with the double only at the outer boundary (the api interface, replaced by
> `jest.fn()`). Fowler calls the same test a **sociable unit test**: it uses the real collaborators and
> only replaces what is "awkward" ✅. For Google it is **small**: one process, no network ✅. The three
> vocabularies come back on slide 9.

## Verification × validation

*(slide 6, in the notes)*

According to the ISTQB ✅:

- **Verification:** "checking whether the system meets specified requirements". Does the system do what
  the specification says?
- **Validation:** "checking whether the system meets users' and other stakeholders' needs in its
  operational environment". Was the specification the right thing?

Acceptance testing is the level that "focuses on validation" ✅. A system can pass every verification and
still fail validation: it is the syllabus's "absence-of-defects fallacy".

---

## Anatomy of a test

*(slide 7)*

Bill Wake named the pattern in 2011: **3A, arrange, act, assert** ✅.

- **Arrange:** "Set up the object to be tested", with its collaborators, which can be test doubles.
- **Act:** "Act on the object".
- **Assert:** "Make claims about the object, its collaborators, its parameters".

The example on the slide is real and runs: `labs/web-typescript/test/anatomy.test.ts`.

```ts
it("a tie goes to the even number", () => {
  // Arrange: an input right on the tie
  const input = 2.5;
  // Act: call the unit under test
  const result = roundLikePython(input);
  // Assert: compare with the oracle (Python's round gives 2)
  expect(result).toBe(2);
});
```

**The oracle.** The assert compares the result with an expected value. What tells the expected value is
the **test oracle**. The "test oracle problem" is "the challenge of distinguishing the corresponding
desired, correct behaviour from potentially incorrect behavior" ✅ (Barr et al., IEEE TSE, 2015). In the
example, the oracle is Python's rule (`round(2.5) == 2`), which comes from outside the code under test. If
the expected value came from the implementation itself ("run it and copy what came out"), the test would
only confirm what the code already does, bug included.

> **Real case: where the expected value comes from, level by level.** The code under test is the
> production code at every level: the test file imports the file from `src/`. What changes is what the
> test hands to the code and where the oracle comes from:
>
> | Level (example) | What the test hands over | Where the expected value comes from |
> |---|---|---|
> | Unit (parity with Python) | values, to a pure function | written by hand, checked in Python |
> | Module (the message handler) | the real pieces, with the outside api replaced by `jest.fn()` | the calls recorded by the spy, from real messages |
> | Integration (the lock in the database) | a real pool against the local Postgres, with the connection dropped midway | the behavior of the real system (the lock, the driver event) |
> | Golden (the business rule) | whole days of real data | recorded by another program, the Python one |
>
> The lesson: the most trustworthy tests are the ones whose expected value comes **from outside the
> code**: the Python printout, the real message, the reproduced bug. Mutation testing measures whether the
> test reacts to a change, not whether the expected value is right (slide 20).

> **Bridge to embedded.** The firmware's oracle is the datasheet, the standard or the reference
> instrument: the calibrated multimeter, the protocol analyzer. Never the firmware's own reading of
> itself, for the same reason as in the paragraph above.

> **A seed for Act 4 (slide 36).** With an agent generating tests, the oracle problem becomes the central
> risk: the test that mirrors the code
> (`notebook/en/04-agentic-coding.md#the-agent-can-make-the-test-lie`).

---

## Test doubles

*(slide 8)*

The term is Gerard Meszaros's (*xUnit Test Patterns*, 2007 📚), from the stunt double in films: the double
takes the place of a **dependency** of the code under test (the database, the API, the e-mail), which the
object-oriented literature calls a *collaborator* (it is the word in Bill Wake's 3A: "its collaborators"
✅). Fowler sums up the five kinds ✅ ("Mocks Aren't Stubs", 2007-01-02):

| Double | Definition (Fowler, summarizing Meszaros) |
|---|---|
| **Dummy** | "passed around but never actually used"; only fills a parameter |
| **Fake** | "actually have working implementations, but usually take some shortcut" (e.g. an in-memory database) |
| **Stub** | "provide canned answers to calls made during the test" |
| **Spy** | "stubs that also record some information based on how they were called" |
| **Mock** | "pre-programmed with expectations which form a specification of the calls they are expected to receive" |

Only the mock does **behavior verification** (which calls happened); the others allow **state
verification** (what the result was). Too many mocks couple the test to the implementation: refactoring
breaks the test without there being a bug. It is also the root of "Mock everything and you get 100%
coverage and zero confidence" 🗣️ (Akita, 2026-02-20, translated from Portuguese).

> **Bridge to embedded.** Grenning's HAL fake is a fake; a simulated register that always returns the same
> value is a stub.

### Spy × mock: the same recording, a different owner for the expectation

Spy and mock both record the calls. The difference is **who holds the expectation and when it is
checked**:

- **Spy:** the double only records. After the act, **the test** asks: "was it called? with what? how many
  times?". The expectation lives in the assert, as in any test.
- **Mock:** the expectation is programmed **into the double, before the act**. The double does the
  checking: an unexpected call fails on the spot, and a missing call fails in the final `verify()`.

```ts
// spy (Vitest): records; the test checks afterwards
const charge = vi.fn();
new Checkout({ charge }).complete(order);
expect(charge).toHaveBeenCalledOnce();
expect(charge).toHaveBeenCalledWith(100);

// strict mock (Sinon style): the expectation comes first, the double checks
const mock = sinon.mock(payment);
mock.expects("charge").once().withArgs(100);
new Checkout(payment).complete(order);
mock.verify();
```

*(An illustration; it does not run in `labs/`.)* In the end, both prove the same thing. The difference is
one of style, and it is what Fowler's title is about: "only mocks insist upon behavior verification",
while the other doubles "usually do, use state verification" ✅. Hence the two styles of TDD in the same
article: the **classical** one uses the real object "if possible and a double if it's awkward", and the
**mockist** one uses a mock "for any object with interesting behavior" ✅. The price of the mockist style:
"Mockist tests are thus more coupled to the implementation of a method", and that coupling "interferes
with refactoring" ✅.

**When checking calls is right.** When the call **is** the result: the code exists to send something out
(post to the API, publish the event, send the e-mail). There is no state to look at, and checking the
call, with a spy or a mock, is verifying the behavior that matters. **When it gets in the way:** when the
call is an internal detail (saving before invalidating the cache, the order of two private methods). The
test freezes the implementation, and refactoring breaks the test with no bug at all.

**The names in the tools mislead.** `jest.fn()` and `vi.fn()` are called "mock", but they are stub + spy:
the Jest docs themselves say "Mock functions are also known as 'spies'" ✅. The canned answer
(`mockResolvedValue`) is the stub side; the `toHaveBeenCalledWith` after the act is the spy side. The
strict mock, with the expectation first, does exist (Sinon, `jest-mock-extended` with strict
`calledWith`), but it is rare in JS code.

> **Real case: a fixture goes in, a spy records what came out.** In the module test of the message
> handler:
>
> - **Arrange:** real Kafka messages, sampled and frozen as JSON, are the **fixture**: the input of the
>   test, one for each case the rule depends on (the normal message, the one with an invalid field, the
>   one missing an optional field). The outside api is an object with
>   `jest.fn().mockResolvedValue(undefined)`: **stub** (it answers "ok") and **spy** (it records).
> - **Act:** the handler receives the batch with the sample.
> - **Assert:** `toHaveBeenCalledWith([expected])` on the call to the api. The spy tells what the handler
>   sent, and that call **is** the result of the module.
>
> The JSON and the spy are different pieces: the JSON is what goes in, the spy is where you read what came
> out. It was a spy that closed a gap found by mutation testing, which plants defects in the code to see
> whether some test fails (slide 20): `expect(logger.warn).not.toHaveBeenCalled()` started to check an
> output that the test had been ignoring.
>
> In another test, the doubles are written by hand, with no library: a stub of the registry that returns
> `[]` and a store that only notes whether it was replaced (a spy). Its comment gives a reason for the
> double that the table does not have: against the local Postgres, with the fix reverted, the test would
> wipe the developer's own registry. The double also protects the environment.

> **Bridge to embedded.** The spy is the logic analyzer: it records the bus, and afterwards you read the
> capture and check the bytes. The mock is the protocol tester programmed with the expected sequence,
> which flags the first wrong byte the moment it goes by.

---

## Size × scope (ISTQB levels, the pyramid and Google sizes)

*(slide 9)*

Three vocabularies, but only two measure the same thing. The ISTQB (level) and the pyramid (layer) talk
about **scope**: how much code the test exercises. Google (size) talks about **resources**: how much the
test uses in processes, machines and network. That is why the match between the columns is
**approximate** and splits in the middle. The slide shows them crossed (scope in the row, size in the
column, pyramid layer in the color); the table below puts the three names side by side:

| ISTQB (level) | Pyramid (layer) | Google (typical size) |
|---|---|---|
| component | unit | small |
| component integration | unit **or** integration | small **or** medium |
| system | E2E / UI | medium **or** large |
| system integration | integration · contract | medium **or** large |
| acceptance | — (it is about who validates) | — |

Component integration puts pieces of the same system together: if they run in a single process, the test
is small, and Fowler would call it a sociable unit test ✅; if one of them is a local database, it becomes
medium. System is medium when everything comes up on your machine and large when it runs in an environment.
System integration talks to outside systems (another API, a broker), and tends to be medium or large.
Acceptance stays out of the count: it is defined by **who** validates, not by scope or by resources.

Google separates them explicitly: "there are two distinct dimensions for every test case: size and scope"
✅. **Size** is the resources the test uses (memory, processes, time): "small tests run in a single
process, medium tests run on a single machine, and large tests run wherever they want" ✅. **Scope** is how
much code is validated (*Software Engineering at Google*, ch. 11, 2020; the origin is Simon Stewart's post
"Test Sizes", 2010-12-13 ✅). A unit test that opens a socket or sleeps for 2 seconds is still unit in
scope, but it is no longer small.

**Why size matters.** Size, not scope, decides how much the test costs to run: the speed, the odds of
being flaky (network, disk, clock) and where it can run (in the editor, in parallel in CI, only with
Docker, only in an environment).

> **Real case: same scope, different costs.** The module tests and the integration tests have the **same
> level** (component integration) and **different sizes**: it is the whole slide in one row.
>
> - **Module is small:** a single process, with the api replaced by `jest.fn()`.
> - **Integration is medium:** it uses the local Postgres, in Docker. These are the only tests that depend
>   on something outside the process, and that is why they are few: they share the database state (each
>   test cleans up what it writes) and never run against a shared environment.
> - **The golden shows the other side:** a single process, and still the slowest of the suite, because it
>   runs whole days of real data. Size is not time, but both weigh in the same place: in the loop.
>
> The counts for each family are in [`real-case.md`](real-case.md).

> **Bridge to embedded.** A unit test running **on-target**, on the board, has unit scope and large size:
> it needs the hardware, the programmer, the bench. The whole firmware running **on the host**, with HAL
> fakes, has almost system scope and small size. It is Grenning's argument seen through size: the HAL seam
> is what shrinks the test.

---

## The pyramid

*(slide 10)*

The test automation pyramid was popularized by Mike Cohn in the book *Succeeding with Agile* (2009), where
it is called "Test Automation Pyramid" ✅ (according to Fowler; the book 📚). Cohn's layers are Unit,
Service and UI. The central point, in Fowler's words: "you should have many more low-level UnitTests than
high level BroadStackTests running through a GUI" ✅ ("TestPyramid", 2012-05-01). Ham Vocke wrote the modern
practical guide, with examples per layer ✅ ("The Practical Test Pyramid", martinfowler.com, 2018-02-26).

The pyramid is about **cost, speed and confidence**, not a magic proportion. The higher up, the more
realistic, and the more expensive to write, run and maintain.

> **Real case: a pyramid with a manual top.** Outside the golden, the tests form a textbook pyramid: many
> unit, fewer module and few integration. The top is a **manual end-to-end script**, about half an hour
> before every deployment and again in the new environment: the `/health` of the services, the consumers'
> lag, the login, the screens. It is the post-deploy checklist from slide 4, a manual smoke test. In an MVP
> with one developer, it is a legitimate decision: the pyramid tells where the cost falls, and does not
> force you to automate every layer. The golden does not fit in it; slide 13 (the honeycomb) comes back to
> that.

> **Bridge to embedded.** The same shape, with hardware underneath: many tests on the host, fewer at the
> bench and on HIL, very few in the field. The detail is left for the addendum, in the next version.

## Each layer

*(slide 11)*

Each layer is blind to something, and that is why one does not replace another:

| Layer | Exercises | Time | Catches | Misses |
|---|---|---|---|---|
| Unit | a function, a class (the team decides the size of the unit ✅) | milliseconds | logic errors, edge cases, rounding | whether the pieces fit |
| Integration | code + database, queue or API, real or in a container | seconds | wrong SQL, migration, driver, serialization | the user's flow |
| E2E | the whole system, through the browser or the public API | minutes | the broken journey | where the defect is |

A failing E2E says "something broke"; a failing unit test says "where". The **shape of the conversation**
between two services is left out of the table on purpose: what checks it is the contract test, which has
its place in Act 2 (slide 17) and on the arrows of slide 29.

**Edge case** (*boundary*): the value at the boundary of a rule, where code tends to go wrong. Zero, the
empty list, the maximum of the type, the first and the last, the exact half in rounding (the 2.5 of slide
7). Testing only the value "in the middle" (2.3) leaves the boundary without a test.

> **Real case: what each layer caught.**
>
> - **Unit:** a suite of about 50 cases exists only for the traps of porting from Python to TypeScript:
>   the `round` that goes to even, the time zone, the median and the percentiles, the order of ties. They
>   are textbook edge cases, and a module test would hide them in the middle of a whole message.
> - **Integration:** the network dropped while a task held the connection to Postgres. The driver (`pg`)
>   emits an `error` event on the connection; nobody was listening to that event, and the whole api went
>   down. No test with the database replaced by a mock would catch that: the mock would only do what its
>   author assumed, and the wrong assumption was precisely "the driver emits nothing". The test that stayed
>   reproduces the case against the local Postgres: it kills the session midway (`pg_terminate_backend`)
>   and requires the run to fail on its own, with the process still up.
> - **E2E:** it is the manual script (slide 10).

---

## Anti-patterns and other shapes

*(slides 12 and 13)*

**Ice-cream cone (slide 12).** The pyramid upside down: a lot of manual and UI testing at the top, little
unit at the bottom. Most of the checking sits in the most expensive place: it is slow, flaky and, when a
test fails, it does not say where the defect is (the "Misses" of E2E on slide 11). It is usually where a
project ends up when testing starts late and from the outside (QA clicking, recorded Selenium).

- **The term is Alister Scott's:** "the best pyramid to invert is the cloud one since it becomes the the
  [sic] software testing ice-cream cone (anti-pattern)" ✅ ("Testing Pyramids", no date on the page). Ham
  Vocke uses the term and points to that page in "The Practical Test Pyramid" (2018-02-26 ✅). The 2012
  origin, on the WatirMelon blog, **was not confirmed** ⚠️.
- **Manual testing at the top is not the anti-pattern.** Exploratory testing stays human (slide 4). The
  problem is manual testing being the bulk, doing the work that an automated test lower down would do on
  every commit.
- **The way out** is to push every bug found at the top into a test as low as possible: the bug QA found
  on the screen becomes a unit test of the rule, or an integration test of the SQL.

> **Real case.** The system does have a scoop of ice cream: the manual end-to-end script. But it sits on
> top of a wide base of hundreds of automated tests. The script covers what none of them sees: the services
> answering together, the consumers' lag, the screen. It is a pyramid with a manual top, not a cone. What
> separates the two is the size of the base, not the existence of manual testing.

> **Bridge to embedded.** It is the product validated only at the final bench, with the board assembled:
> every defect shows up late and expensive, and the bench does not say whether the error is in the
> firmware, the driver or the hardware.

**Trophy and honeycomb (slide 13).** Two shapes that shift the emphasis without revoking the pyramid:

- **Testing Trophy** (Kent C. Dodds; it appears in a tweet of his from 2018-02-06 and in the post of
  2021-06-03 ✅). Layers: static (lint and types), unit, **integration (the largest)** and E2E. The motto
  "Write tests. Not too many. Mostly integration." is Guillermo Rauch's and was adopted by Dodds
  (2019-07-13 ✅). Context: JavaScript apps. 🗣️
- **Testing Honeycomb** (André Schaffer and Rickard Dybeck, Spotify Engineering, 2018-01-11 ✅): "focus on
  Integration Tests, have a few Implementation Detail Tests and even fewer Integrated Tests (ideally
  none)". Context: microservices, where each service has little logic and the risk lives in the
  conversations. 🗣️ The three terms, in the post:
  - **Integrated test:** "A test that will pass or fail based on the correctness of another system" ✅. It
    depends on another service being right; it is what they avoid.
  - **Integration test:** "verify the correctness of our service in a more isolated fashion" ✅. In the
    simple service example (SQL database and REST API), each test starts a real database, populates it,
    starts the service and queries the API.
  - **Implementation detail test:** for "parts of the code that are naturally isolated" ✅, with internal
    complexity of their own.

  The trap is in the reading: integrated and integration sound alike and are opposites.

The three models agree at the top: few slow, expensive tests. They differ on where to put the bulk of the
volume, and the answer depends on **where the risk lives** in the architecture. That is the question of Act
3 (which test goes in each box) and of Act 5 (how to choose).

> **Real case.** The shape of the same suite depends on how you measure it:
> - **by count,** the tests outside the golden (unit, module and integration, from most to fewest) form a
>   **pyramid**;
> - **by weight,** the center is in the golden (about ten times the time of all the others) and in
>   integration: a **honeycomb**. The golden stays out of the pyramid because it is a *type* of test, not a
>   level (Act 2);
> - the reinforcement that mutation testing asked for went entirely to the bottom: unit and module.

> **Bridge to embedded.** In firmware with little logic and many peripherals, the risk lives in the driver
> talking to the hardware, and most of the testing goes there; in one with a complex control rule, it goes
> to unit tests of the rule on the host.

---

## Coverage and flaky tests

*(slide 14)*

**Coverage.** Fowler: "Test coverage is a useful tool for finding untested parts of a codebase. Test
coverage is of little use as a numeric statement of how good your tests are." ✅ ("TestCoverage",
2012-04-17). Coverage says that the line **ran**, not that the result was **checked**.

- The `web-typescript` lab shows it: a suite with 100% line coverage has a 43.75% mutation score, because it
  does not test the tie rule.
- MutGen: "some test suites achieve 100% coverage but only 4% mutation score" ✅ (Wang et al., IEEE TSE). It
  is the number the slide uses, because it is published.
- It is not only a lab matter. In 11 open Java projects, "18% of covered outcomes can be changed without
  failing any test" ✅ ([Rahman et al., 2026](https://arxiv.org/abs/2610.33708), preprint): the test goes
  through there and does not notice the swap. And in a company project, files with 100% of lines covered
  "kill zero mutants" ✅ ([Pinto, 2026](https://arxiv.org/abs/2612.22284), preprint). The subject comes back
  with the agent, in Act 4 ("the hollow test").
- "Mock everything and you get 100% coverage and zero confidence." 🗣️ (Akita, "Testes de Integração em
  MonoRepo", 2026-02-20, translated from Portuguese).

**Which percentage?** None works for all code.

- Google: "There is no 'ideal code coverage number' that universally applies to all products" ✅ (Arguelles,
  Ivanković and Bender, "Code Coverage Best Practices", 2020-08-07). As a guide, 60% "acceptable", 75%
  "commendable" and 90% "exemplary", with nothing imposed from above; and, for the code that changes in each
  commit, 99% is reasonable and 90% is a good lower bound. The value of coverage is in "highlight not what's
  covered, but what's not covered".
- Fowler: "I would be suspicious of anything like 100%"; the number "would smell of someone writing tests to
  make the coverage numbers happy". Those who test well should land "in the upper 80s or 90s", and "If you
  make a certain level of coverage a target, people will try to attain it" ✅ ("TestCoverage", 2012-04-17).
  It is Goodhart's law: when a measure becomes a target, it stops measuring.
- The four numbers that Jest and Vitest give: statements and lines (the line ran), branches (each side of
  every `if`, `?:`, `&&`, `||`) and functions. **Branches tells the most**, because that is where the error
  path shows up.
- Coverage as a pipeline gate is slide 40.

> **Real case.** Coverage and mutation side by side, on the same modules and with the same tests:
> - **the message schema: 100% of lines, 40% mutation.** Every message goes through it, so any test runs
>   all of it. But deleting an event type from the accepted list broke no test, and coverage had no way of
>   showing that. After the reinforcement, 100% and 100%;
> - **branches tells more:** in one of the consumers, lines at 95% and branches at 69%; the missing 31% were
>   the error path, exactly what the new tests covered;
> - **the use that pays off:** reading what is at 0% (the reading of integers, at 0% in the old unit suite,
>   was the first sign of the gap) and looking at the coverage of the diff, not of the whole repository:
>   Google's "per-commit".

**Flaky.** A flaky test passes and fails on the same code. At Google, about 1.5% of all test runs give a
flaky result, and "Almost 16% of our tests have some level of flakiness" ✅ (John Micco, Google Testing
Blog, 2016-05-27). For Fowler, non-deterministic tests are "useless" and "a virulent infection that can
completely ruin your entire test suite" ✅ ("Eradicating Non-Determinism in Tests", 2011-04-14). The typical
causes he lists: lack of isolation, asynchronous behavior, remote services, time and resource leaks. The
damage is social: when red becomes noise, nobody looks at the real red anymore.

> **Bridge to embedded.** Flaky is the equivalent of the loose contact at the bench: the test fails now and
> then, the operator learns to press "repeat", and one day a real defect goes through with it.
