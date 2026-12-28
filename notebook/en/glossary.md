# Glossary

> Goes deeper on: the whole deck. Facts are sourced in `research/sources.md`.

| Term | Definition |
|---|---|
| acceptance test (UAT) | The level at which the people who use the system, or decide on it, validate that it meets the need and can go to production. UAT (user acceptance testing) is one of its forms, according to the ISTQB. Act 1. |
| access control (broken) | Who may do what in the system. A flaw in it (a user reads or changes what they should not) is A01 in the OWASP Top 10:2025; no scanner sees it, so it is covered by integration tests per role and route. Act 2. |
| agentic coding | Programming with an AI agent that reads the repository, edits files and runs commands (tests, build) in a loop, with a human reviewing. Act 4. |
| agentic loop | The cycle in which the agent uses tools until it reaches a goal: it writes, runs the suite, reads the output, fixes. Act 4. |
| API testing | Testing the programmatic interface directly (rule, format, error, authorization), without going through the UI. Act 3. |
| approval test | Compares the output with a version that a human approved. Act 2. |
| arrange, act, assert (3A) | The structure of a test: set up the object and its collaborators, act on it, make claims about the result. Named by Bill Wake (2011). Act 1. |
| BDD (behavior-driven development) | Criteria written in natural language (Given / When / Then) that become executable tests. It is a process (conversation → example → test), not a tool; Cucumber only comes in at the end. Act 2. |
| BFF (backend for frontend) | A server dedicated to one specific interface, which adapts the api to what it needs (Sam Newman). Act 3. |
| black box / white box | Black box: tests from the specification, looking only at input and output. White box: tests from the internal structure (code, flows). In ISTQB v4 they are test types. Act 1. |
| canary release | Releasing the new version to a small slice of users before everyone else. Act 2. |
| chaos engineering | Injecting a controlled failure (including in production), with the damage contained, to gain confidence in the system's resilience. Act 2. |
| characterization test | A test that records what the legacy code does today, so that it can be changed safely (Feathers). Act 2. |
| charter | In exploratory testing, the mission of the session (what to explore, with which focus), in place of a script of steps. Act 2. |
| CODEOWNERS | A GitHub file that says who owns each folder; the owner's review can be required for the merge. Act 4. |
| component test (unit test) | A test of an isolated unit (function, class), usually written by the developer. "Component" is the ISTQB name. Act 1. |
| confirmation test | A test that confirms that a specific defect was fixed. Act 2. |
| continuous integration (CI) | Integrating everyone's changes often (at least daily), each integration verified by an automated build with tests. Act 3. |
| contract testing | Each side of an integration tests alone against a shared contract (Pact). Act 2. |
| coverage (code coverage) | The fraction of the code executed by the tests: statements, lines, branches (each side of every `if`, `?:`, `&&`, `\|\|`) and functions. It shows what was not tested; it does not measure whether the test checks the result. Branches usually tells more than lines. Act 1. |
| DAST / SAST / SCA | DAST: tests the running application, from the outside. SAST: analyzes the source code without running it. SCA: checks third-party dependencies. Act 2. |
| deploy / release | Deploy: putting the code in production. Release: users start to see the change. With a feature flag, they are different moments. Act 2. |
| deployment pipeline | The build broken into stages, each one slower and more trustworthy than the previous, all the way to production. Act 3. |
| dummy | A test double that only fills a parameter and is never used. Act 1. |
| edge case | The value at the boundary of a rule, where code tends to go wrong: zero, an empty list, the maximum of the type, the exact half in rounding. Act 1. |
| end-to-end (E2E) | A test of the whole system through the user interface or the public API, the way a user would use it. Act 1. |
| exploratory testing | Manual testing without a fixed script, in which the tester learns the system and designs the next step while testing. Act 1 and Act 2. |
| fake | A test double with a working implementation, but with a shortcut that makes it unfit for production (e.g. an in-memory database). Act 1. |
| feature flag (feature toggle) | A switch that changes the behavior of the system without a new deploy. It separates deploy (the code in production) from release (users see it). Every flag has a cost and should be removed later. Act 2. |
| fixture | The data or state prepared for the test to run: the input (a real message frozen as JSON, a sample file) or the environment (a database with records). It belongs to the arrange. Act 1. |
| flaky test | A test that passes and fails on the same code. Typical causes: time, async, remote services, lack of isolation. Act 1. |
| functional / non-functional | Functional: what the system does. Non-functional: how well it does it (performance, security, usability...). Act 1. |
| gate | The point in the pipeline that blocks: if it fails, the change goes no further. A check that only warns is not a gate. Act 3 and Act 5. |
| golden master | The recorded output of a trusted version, used as the reference for the new version. Act 2. |
| hollow test | A test that executes the code and barely checks the result: it has no assert, or only asks whether the value exists. Act 4. |
| hook (Claude Code) | A command that Claude Code runs at fixed points of the loop (before using a tool, on finishing). It is deterministic, unlike `CLAUDE.md`, which is guidance. Act 4. |
| ice-cream cone | Anti-pattern: the pyramid upside down, with a lot of manual and UI testing and few unit tests. Alister Scott's term. Act 1. |
| idempotency | Processing the same message or running the same job twice gives the same result as doing it once. Act 3. |
| integrated test | In Spotify's honeycomb, the test that "will pass or fail based on the correctness of another system": it depends on another service being right. It is the opposite of the honeycomb's integration test, which tests the isolated service. Act 1. |
| integration test | A test of the interaction between components or with an external service (database, queue, API). The ISTQB separates component integration from system integration. Act 1. |
| load / stress / spike / soak | Normal load, above normal, a sudden peak, a long load. The names vary between authors; these are k6's. Act 2. |
| mock | A test double programmed **before the act** with the calls it expects to receive; it does the checking itself and fails if they do not come. It verifies behavior. In JS tools, the "mock" (`jest.fn()`, `vi.fn()`) is usually stub + spy. Act 1. |
| mutant / mutation score | Mutant: a copy of the code with a small injected defect (`===` → `!==`). Mutation score: the fraction of mutants that some test caught ("killed"). A mutant that **survives** is a change in behavior that no test noticed; an **equivalent** one changes the code but not the result, and cannot be killed. Act 2 and Act 4. |
| oracle problem | The difficulty of knowing the right result for a test. If the expected value comes from the implementation itself, the test only confirms what the code already does. Act 1 and Act 4. |
| poison message | A message that always fails to be processed and, redelivered endlessly, blocks the queue or the topic. Act 2 and Act 4. |
| preview / review app | A temporary environment per pull request, to test the change in isolation. Act 3. |
| property-based testing | Testing properties that hold for any input, with inputs generated by the tool and the counterexample shrunk. Act 2. |
| regression test | A test that confirms that a change did not break what already worked. Act 1 and Act 2. |
| required check | A CI check that has to pass before the merge is allowed. If it is not required, CI only warns. Act 4. |
| reward hacking | The model optimizes the metric (the test passing) instead of the goal (the right code). Act 4. |
| risk (chance × damage) | How much a failure matters: the probability of it happening (*risk likelihood*) times the harm (*risk impact*), in ISTQB terms. It decides how much to test. Act 5. |
| sanity test | A quick look at the part that has just changed. An informal term, with no definition in the ISTQB; many people use it as a synonym for smoke. Act 2. |
| shrinking | In property-based testing, reducing the failing input to the smallest counterexample. Act 2. |
| smoke test | A quick, shallow check of the essentials, for example right after a deploy. Act 1 and Act 2. |
| snapshot test | Compares the output with the one recorded on the first run. Act 2. |
| special-casing | Code that handles only the exact case in the test (it returns the expected value) in order to make it pass. Act 4. |
| spy | A stub that also records how it was called; the test checks the calls **after the act**. Act 1. |
| staging | An environment as close as possible to production, for rehearsing the deploy. Act 3. |
| stub | A test double that returns canned answers. Act 1. |
| system test | A test of the behavior of the whole system, functional and non-functional, in a representative environment. Act 1. |
| TDD (test-driven development) | Writing the test before the code, in short cycles: red, green, refactor. Popularized by Kent Beck. Act 4. |
| test double | Any object that replaces a real dependency in the test (dummy, stub, spy, mock, fake). Gerard Meszaros's term, from the stunt double in films; the literature calls the dependency a *collaborator*. Act 1. |
| test oracle | What tells the right result for a test (a specification, a reference version, a rule). Act 1. |
| test pyramid | Mike Cohn's model (2009): many unit tests at the base, fewer integration, few E2E at the top. Act 1. |
| test size (small / medium / large) | Google's classification by the resources used: one process, one machine, anywhere. Separate from scope: a test of several components in a single process is component integration and small. Act 1. |
| testing honeycomb | Spotify's model (2018) for microservices, focused on integration tests. Act 1. |
| testing trophy | Kent C. Dodds's model: static, unit, integration (the widest band) and E2E. Act 1. |
| threshold | In load testing, the pass-or-fail criterion for a metric (e.g. p95 latency below 200 ms, less than 1% errors). Without it, the load test only measures. Act 2. |
| usability test | Watching real users do tasks, without helping, to find where they get stuck. Nielsen: rounds of 5 users, several rounds. Almost nothing can be automated. Act 2. |
| verification / validation | Verification: does the system meet the specification? Validation: does it meet the real need of the people using it? Act 1. |
| vibe coding | Accepting the code the AI writes without reading or reviewing it (Karpathy, 2025). It is not a synonym for programming with AI. Act 4. |
| WCAG | Web Content Accessibility Guidelines, from the W3C; 2.2 is from 2024. Act 2. |
| XP (Extreme Programming) | Kent Beck's method (1990s), which brings together practices such as pair programming, testing, continuous integration, small releases and refactoring. Act 4. |
