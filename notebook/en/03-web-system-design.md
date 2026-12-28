# Act 3 — Web and system design

> Goes deeper on: slides 28–32. Facts are sourced in `research/sources.md` §4, with the date each one
> was checked. Legend: ✅ primary source checked · 📚 book with author and year checked, not read ·
> ⚠️ fragile or divergent · 🗣️ opinion (with an owner).

Acts 1 and 2 gave the vocabulary and the catalog. This act applies all of it to a common web architecture
and answers three practical questions: which test goes in each box, in which environment and at which point
in the pipeline.

**One concrete stack, on purpose.** In Acts 1, 2, 4 and 5, a tool only appears as an example from several
ecosystems. Not in this act: the tools belong to one web stack in TypeScript (Vitest, Supertest, MSW,
Testcontainers, Playwright), because showing a whole stack at once teaches more than a list. The choice of
test per box holds for any stack; changing the stack means changing the names in the drawing on slide 30.

---

## A typical architecture

*(slide 28)*

| Box | Role | Talks to |
|---|---|---|
| webapp + BFF | the interface and the server dedicated to it | api, over HTTP |
| api | business rule and data access | database; publishes events |
| event topic | the broker (Kafka, for example) | whoever publishes and whoever consumes |
| event consumer | processes events asynchronously | topic, database |
| scheduler | triggers jobs on a schedule | database or api |
| database | the state (Postgres, for example) | api, consumer, scheduler |

**BFF** is Sam Newman's pattern: "Single-purpose Edge Services for UIs and external parties" ✅ ("Pattern:
Backends For Frontends", 2015-11-18). A server that exists for one specific interface and adapts the api to
what it needs.

Three ways to talk, three kinds of risk (the three lanes in the drawing):

| | How it talks | What fails | The question for the test |
|---|---|---|---|
| **HTTP** (webapp + BFF → api) | asks and waits for the answer | request and response contract, timeout, error | do both sides agree? and if the other one is slow or goes down? |
| **Events** (api → topic → consumer) | publishes and moves on | message schema, order, repeats | does the same message twice do damage? and an invalid one? |
| **Time** (scheduler) | the clock triggers the job | delay, job run twice, job that did not run | what if it runs twice? and if the service was down at that time? |

The underlying difference is **who notices the failure**. In HTTP, the caller gets the error right away. With
an event, the publisher is long gone: the failure shows up later, in another service. With time, nobody
called, and the job that did not run raises no error at all; someone has to miss it.

> **Real case.** The system in the [real case](real-case.md) has all three ways, with two differences from the
> generic drawing:
> - **Only the api accesses Postgres.** The consumer and the scheduler do not go to the database: they call
>   the api over HTTP. The rule and the writes stay in one place, and in exchange there is one more HTTP
>   boundary to test (slide 17).
> - **The api does not publish events.** They come from outside. One of the consumers delivers to the api; the
>   other reads from one topic, translates and publishes to another.
>
> And the risks of events and of time each have their test:
> - **repeated message:** consumption is "at least once", so redelivery after a restart is expected, and it
>   must not become a new row;
> - **invalid message:** it does not take the batch down or block the topic;
> - **the service down when the job is due:** the day's task runs after the outage, and is skipped if it has
>   already run;
> - **job run twice:** a lock in the database prevents two runs at the same time, and the test checks that it
>   is released when the connection drops, and that the next run acquires it.

> **Bridge to embedded.** It is a system with a synchronous bus (HTTP, like a request/response over SPI),
> asynchronous queues (events, like queued interrupts) and an RTC that triggers tasks (the scheduler).

---

## Which test goes in each box

*(slide 29)*

| Box | Main test | Tool | Why |
|---|---|---|---|
| webapp + BFF | component, and a few E2E for the critical journeys | Vitest, Playwright | E2E is expensive: only where the business would stop |
| api | HTTP integration; contract with the consumers | Supertest, Pact | the risk is the shape of the conversation |
| topic + consumer | contract on the schema; integration with a real broker | Pact (message), Testcontainers | the risk is the message changing without warning |
| scheduler | unit for the rule; integration for the job | Vitest | the rule kept apart from the clock |
| database | integration with a real database (migration, SQL) | Testcontainers | a mocked database hides the wrong SQL |

The general rule: **unit in every box that has a rule; integration and contract where the boxes touch; E2E only
on the critical journeys.** It is the pyramid (or the honeycomb, in a system with many small services) applied box
by box.

In the drawing on the slide, this becomes one sentence: **unit inside the box, integration and contract on the
arrows.** The rule lives inside the box, and can be tested alone. What lives on the arrow (the shape of the
conversation, the SQL, the driver) can only be tested with both sides, or with one side and the other's contract.
Two points were left out of the drawing to avoid crowding it: the integration test with a **real broker**, between
the topic and the consumer, and the webapp's **component** test, which appears there as unit.

Two practical cautions:

- **An injectable clock.** A job that reads `Date.now()` directly is not testable; a job that receives the clock as
  a dependency is. It is a test double for time.
- **Idempotency.** An event consumer and a scheduler need tests for "the same message arrived twice" and "the job
  ran again after going down".

> **Real case.** The system box by box (orders of magnitude):
>
> | Box | What tests it most |
> |---|---|
> | webapp + BFF | the manual script, in the browser |
> | api | ~15 integration tests with Postgres |
> | consumers | ~50 module tests, those of the handlers with real recorded messages |
> | scheduler | a handful of unit tests, on when to run |
> | the business rule | ~600 golden and ~60 unit |
>
> - **The rule lives in a library, not in a box.** It does not appear in the architecture drawing, because it is not
>   a service, and it holds nine out of every ten tests. The services are thin: they receive, call the rule and
>   write. Separating the rule from the transport is what allows testing it without bringing anything up.
> - **The map is for asking, not for filling in.** Each box with fewer tests than the map is a decision or an
>   accepted risk. The one that most deserves the question is the arrow where the failure would be silent (slide 17).

> **Bridge to embedded.** Inside the box is the firmware rule, tested on the host; on the arrow is the bus. The
> contract test is checking the frame against the agreed protocol (size, byte order, CRC); the integration test is
> the driver talking to the real peripheral; the E2E is the product assembled at the bench.

---

## TypeScript tools (including API testing)

*(slide 30)*

Every test has three roles, and each tool fills one: **who runs** the test, **who calls** the code and **who
answers** on the other side.

| Role | Tool | What it does | Source |
|---|---|---|---|
| who runs | **Vitest** (or Jest) | finds the files, runs them, checks the asserts; brings mocks, snapshot and coverage | "Next Generation testing framework" ✅ |
| who calls | **Supertest** | makes the HTTP request to the application | "HTTP assertions made easy via superagent" ✅ |
| who calls | **Playwright** | a real browser, three engines | "One API to drive Chromium, Firefox, and WebKit" ✅ |
| who answers, fake | **MSW** | intercepts the network and answers in place of the external API | "API mocking library for browser and Node.js" ✅ |
| who answers, real | **Testcontainers** | a real, disposable dependency in Docker | "throwaway, lightweight instances of databases, message brokers, web browsers" ✅ |

Playwright Test is the exception in the drawing: it "bundles test runner, assertions, isolation, parallelization" ✅,
that is, it brings its own runner. From Act 2 come Pact (contract), fast-check (property-based), Stryker (mutation)
and k6 (load).

**MSW × Testcontainers.** MSW is a network stub: it is for the third-party API you do not control and do not want to
call in the test. Testcontainers is the real dependency: it is for the database and the broker that are yours and
whose behavior you need to test for real.

**API testing** means testing the programmatic interface directly (rule, format, error code, authorization), without
going through the UI. It is the middle ground between unit and E2E. Two ways to make the call:

- **with a temporary port:** Supertest. "if the server is not already listening for connections then it is bound to
  an ephemeral port for you so there is no need to keep track of ports" ✅. The request goes through the local network;
- **with no port at all:** Fastify's `inject()`, which hands the application a fake HTTP request ("fake HTTP
  injection" ✅). The routes, the validation and the authorization run; the network does not.

### How the runner finds the tests

By the **file name**. Vitest's default is `**/*.{test,spec}.?(c|m)[jt]s?(x)`; Jest's also accepts whatever is in
`__tests__` ✅. The test file imports the code from `src/`, the same as in production, and the tests register
themselves when the file runs. Two silent traps come from that:

- **the wrong name:** a `tests/Foo.ts` without the `.test` never runs, and nothing warns you. Check a new test by
  seeing its name in the output, or by watching it fail once;
- **the empty green:** `--passWithNoTests` ("Allows the test suite to pass when no files are found" ✅) makes zero
  tests come out green. It exists for packages that have no tests yet; the price is that a renamed folder passes too.

> **Real case.** The system has all three roles, almost all under other names:
>
> | Role | In the system |
> |---|---|
> | who runs | Jest, with SWC compiling the TypeScript |
> | who calls | Fastify's `inject()`, in the test of the access roles; the rest calls the use case directly |
> | who answers, fake | doubles with `jest.fn()` on the boundary interfaces |
> | who answers, real | a Postgres from `docker compose` |
>
> - **What you learn is the role, not the tool.** Of the five on the slide, none is there (only Jest, the alternative
>   to Vitest), and all three roles are filled.
> - **Fixed × disposable Postgres.** The `docker compose` one is simpler and comes up only once, but the state stays
>   between one run and the next: each test cleans up what it writes, and someone has to remember to apply the new
>   migration. Testcontainers creates a new database and pays the startup time.
> - **Beware of the empty green:** with `--passWithNoTests`, a package with no tests at all also passes. Its green
>   says that the types and the lint passed, and nothing more.
> - **Stryker with Jest** reuses the package's `jest.config.ts` and only narrows the `testMatch`, in
>   `stryker.config.json`. The lab in this study uses the Vitest runner.

> **Bridge to embedded.** Who runs is Unity or CppUTest; who calls is the test on the host; who answers is the HAL
> fake (fake) or the board at the bench (real). And the file-name trap has a relative: in plain Unity, a test that is
> written and not called with `RUN_TEST` never runs either.

---

## Environments

*(slide 31)*

| Environment | Question | What runs | Data |
|---|---|---|---|
| Local | does my code work? | unit, integration with containers | made up |
| QA / preview | does this change work on its own? | E2E for the change, exploratory | made up |
| Staging | does the deploy work as in production? | smoke, E2E, load, DAST | similar to real data |
| Production | does it work for the users? | canary, smoke, observability | real |

From left to right, two things grow together: the resemblance to the real thing and the cost of the failure. On your
machine, only you see the error; in production, the user sees it. That is why each defect should be caught as far left
as possible, and what remains for the right is what only the real environment shows.

**The names vary from company to company.** Some call QA what is staging here, and some have a single environment for
both. What counts is the question it answers. A preview (a review app per pull request) lets QA test the change in
isolation before the merge.

**Why the environment has to be similar.** Staging is only worth how much it resembles production: version,
configuration, volume and shape of the data.

- **Twelve-Factor App, factor X:** "Keep development, staging, and production as similar as possible" ✅. Its example of
  what to avoid is using SQLite on the machine and PostgreSQL in production: the small incompatibilities between the two
  only show up after the deploy.
- **Fowler:** "we want to set up our test environment to be as exact a mimic of our production environment as possible"
  ✅, with the same database, in the same version.

> **In practice.** A small team usually has three environments: the machine, QA and production, with no staging.
>
> - **QA plays two roles:** testing the change and rehearsing the deploy. It works; the price is that a change under test
>   and the rehearsal of a version compete for the same place.
> - **Data that is "too clean" has a remedy:** testing with real recorded messages, with no personal data. It is one
>   answer to Akita's criticism, just below.
> - **Read from the shared environment, write only to your own.** In development, a separate consumer group avoids taking
>   messages from the service running in QA. A test that writes and deletes never runs against a shared environment.
> - **Build once and promote the same image.** If the production image is built again from the release, what was tested is
>   not exactly what goes up.

> **Bridge to embedded.** It is the ladder of simulator on the host, development board, bench with the final hardware, and
> field. The question changes at each step in the same way, and the development board has staging's flaw: similar to the
> product, but not the same (another power supply, another antenna, another noise). Building the image again is like
> recompiling the firmware after certification: the binary that goes to the field is not the one that passed at the bench.

> **From the research on AI and testing** (Akita's lines are translated from Portuguese):
> - Staging uses test data, and test data is "too clean"; that is why Akita keeps an integration mode, on his own machine,
>   with real data and real APIs 🗣️ (2026-02-20).
> - **Realistic does not mean copied.** It is not a contradiction, they are two places: "The Integration Environment Is Not
>   Staging" 🗣️ (same post). For staging, a server that stays up, he asks for infrastructure identical to production and
>   "100% synthetic data": plausible users and orders, with no personal data or production keys, and with payment and e-mail
>   replaced by mocks 🗣️ ([2026-12-03](https://www.akitaonrails.com/2026/12/03/checando-seguranca-de-seus-web-apps-com-artex/)).
> - "no AI agent should have access to production. Ever." and "An agent in staging, on the other hand, I defend." 🗣️ (Akita,
>   2026-07-11). The subject belongs to Act 4 (`04-agentic-coding.md`).

---

## CI as a gate

*(slide 32)*

**Continuous Integration**, in Fowler's definition: each person integrates their changes "at least daily", and "Each of
these integrations is verified by an automated build (including test) to detect integration errors as quickly as possible"
✅ ("Continuous Integration", version of 2024-01-18).

The **deployment pipeline** resolves the conflict between fast feedback and full testing: "breaking up your build into
stages. Each stage provides increasing confidence, usually at the cost of extra time. Early stages can find most problems
yielding faster feedback" ✅ (Fowler, "DeploymentPipeline", 2013-05-30).

| Moment | What runs | Time | Does it block? |
|---|---|---|---|
| Pull request | lint, typecheck, unit, SAST, SCA | seconds to minutes | yes: no merge |
| Merge to main | integration, contract, critical E2E | minutes | yes: no deploy |
| Staging | smoke, E2E, DAST, load | minutes to hours | yes: no promotion |
| Production | canary, smoke, alerts | continuous | rollback or flag turned off |

Red at any stage stops the line: that is what makes the pipeline a **gate**, and not a report.

### What CI on every commit is

A server (GitHub Actions, GitLab CI, Jenkins) reacts to every push: it takes the code, on a clean machine, builds
everything from scratch and runs the tests. Three things change compared with running it on your own machine:

- **the machine is clean:** whatever only works because of a forgotten file or a version installed by hand fails there;
- **the code is already merged with everyone else's:** on a pull request, GitHub Actions runs by default on the result of
  the merge with `main` ✅, and not only on the branch;
- **nobody needs to remember:** with the check marked as required, red prevents the merge ("Required status checks must
  have a successful, skipped, or neutral status before collaborators can make changes to a protected branch" ✅).

**The hook checks your work; CI checks the team's work, already merged.** The hook (git's or the agent's) runs on your
machine and gives the fastest feedback, but it can be skipped and only sees your code. The two add up: the hook avoids
sending red, CI guarantees that red does not get in.

**Why "minutes".** The first stage has to be fast, or nobody waits for it and the gate becomes a suggestion. The reference
is XP's ten-minute build: "For most projects, however, the XP guideline of a ten minute build is perfectly within reason" ✅
(Fowler, 2024). The price is explicit: the commit build "will take a number of shortcuts that will reduce the ability to
detect bugs", and the second stage, with a real database, "might take a couple of hours to run" ✅.

**A caveat about the name.** For Fowler, CI is only the build of `main`: "Only once this integration build is green can the
developer consider the integration to be complete" ✅. Running the server on branches helps, but "that's not the same as
Continuous Integration" ✅, because the point is everyone integrating into a single branch, every day. The common usage
today, and the one on the slide, is broader: it calls the pull request check CI.

> **In practice.** Imagine a project with a single "done" command (typecheck, lint and tests), which each person runs on
> their own machine before the pull request, and with no CI.
>
> - **What that does not catch:** two green pull requests that break when they come together; a forgotten check; something
>   that only works on that machine.
> - **What is missing is little:** a job with `npm ci`, a Postgres with the migrations and the same command. With a
>   2-minute suite, it stays well within Fowler's ten.
> - **The single command is the hard part, and it is already done.** CI only has to call it.

> **Bridge to embedded.** It is the production line with test stations that get more and more expensive: a cheap ICT
> (in-circuit test) for everything, a functional test for what passed, burn-in for a sample. If it fails at one station, the
> board goes no further.

> **From the research on AI and testing:** Akita reports a pipeline of about 22 s on every commit (RuboCop, bundler-audit,
> Brakeman, tests) that caught real bugs "more than 50 times" (translated) in a 2026 project. It is his claim, n = 1 ✅🗣️
> (2026-02-20). In his 2026 repositories, CI runs on every push and PR with format, lint, security scan and suite ✅.
