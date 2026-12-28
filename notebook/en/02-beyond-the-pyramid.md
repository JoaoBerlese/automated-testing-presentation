# Act 2 — Beyond the pyramid

> Goes deeper on: slides 16–26. Facts are sourced in `research/sources.md` §4, with the date each one
> was checked. Legend: ✅ primary source checked · 📚 book with author and year checked, not read ·
> ⚠️ fragile or divergent · 🗣️ opinion (with an owner).

The pyramid answers "at which level to test". This act covers the rest: techniques that work at any level
(contract, property-based, golden master, mutation), the non-functional types (performance, security,
usability, accessibility, compatibility) and the moments in the cycle (smoke, regression, acceptance,
exploratory, production).

---

## The map

*(slide 16)*

| Question (the card on the slide) | Technique or type |
|---|---|
| Does the agreement between services hold? | contract testing |
| Does the rule hold for any input? | property-based testing |
| Did the output change (against a reference)? | golden master, characterization, snapshot, approval |
| Do the tests (really) catch defects? | mutation testing |
| How fast, secure and usable? | performance, security, usability, accessibility, compatibility |
| At which moment in the cycle? | smoke, regression, acceptance, exploratory, testing in production |

None of this sits "outside" the levels of the pyramid: property-based runs as unit, contract as
integration, golden master at any level. These are the other axes from slide 6 (type and view) and the
moment in the cycle. And it is a menu, not a list of obligations: each item earns its place by the risk it
covers (Act 5).

> **Real case.** What the system in the [real case](real-case.md) uses from this map:
> - **golden master:** hundreds of cases, with Python as the reference (slide 19);
> - **mutation testing:** Stryker is in the repository and runs by hand, outside the "done" command
>   (slide 20);
> - **smoke:** the first step of the manual script, the `/health` of every service (slide 24);
> - **regression:** the whole suite, on every change;
> - **left out:** property-based testing; and the Kafka message format is checked in the module test, with
>   real messages as the fixture (slide 8, the spy).

---

## Contract testing

*(slide 17)*

In a system with several services, the naive way to test the conversation between them is E2E: bring
everything up and see whether it works. It is slow, fragile, and when it fails it does not say whose fault
it is. Contract testing replaces that with two fast, independent tests.

- **The idea.** "Contract testing is a technique for testing an integration point by checking each
  application in isolation to ensure the messages it sends or receives conform to a shared understanding"
  ✅ (Pact docs). The consumer generates the contract from its own tests; the provider runs the
  verification against the contract. Neither one brings the other up.
- **Consumer-driven.** Ian Robinson described the pattern in 2006: the consumer declares what it needs,
  and the provider is only bound to what some consumer really uses ✅ ("Consumer-Driven Contracts",
  martinfowler.com, 2006-06-12). A change in the provider that breaks a consumer shows up **in the
  provider's CI**, before the deploy.
- **Contract test against an external service.** Fowler also uses the term for the test that checks whether
  the test double of an external service is still faithful to the real service ✅ ("ContractTest",
  2011-01-12).
- **Events.** Pact covers "HTTP and message integrations" ✅. In an event consumer (Kafka), the contract is
  the **message schema**: whoever publishes and whoever consumes test against the same schema.

**Contract × the other tests at the boundary.** Many things look like a contract and are not. The
difference is in **who runs the verification**:

| Test | What it checks | Who runs it | Catches a change on the other side? |
|---|---|---|---|
| Consumer test with recorded messages (fixture) | the consumer understands the format **as it was** when the sample was recorded | only the consumer | no: the sample ages in silence |
| Consumer test with a spy in place of the provider | the consumer **sends** what it believes the provider accepts | only the consumer | no: the spy accepts anything |
| Provider test (integration, routes) | the provider works with what **it** believes it receives | only the provider | no: nobody told it what the consumer sends |
| Schema at the entrance | rejects a message outside the format | the consumer, **in production** | yes, but late: after the deploy |
| **Contract test** | the provider still delivers what **the consumer declared** it uses | **the provider**, in its own CI, against what the consumer recorded | **yes, before the deploy** |

The contract is the only row in which one side's expectation is verified **by the other**. Each ordinary
test exercises one side against a double of the other; the contract test checks that the double is still
faithful (it is Fowler's "ContractTest", seen from the other side).

> **In practice.** Two common boundaries, and what a contract would cost in each:
> - **The topic belongs to another team.** The consumer can validate the schema at the entrance and test
>   with real recorded messages. That is **half** a contract: it protects the consumer, but gives no early
>   warning if the format changes. The warning requires the other team to run the verification in their CI:
>   contract testing is an agreement between teams, not only a tool.
> - **Both services live in the same repository.** Imagine a consumer that sends data to an api, each with
>   its own copy of the format. The consumer's test checks the call against a spy, which accepts anything;
>   the api's test checks the route with its own format. One side renames a field, and both stay green. In
>   production, the api answers 400, the consumer treats the 400 as an "invalid message", logs a `warn` and
>   moves on: **the data is lost in silence.** Here the contract is cheap: a single schema, in a shared
>   package, used by both (the contract becomes code and the compiler verifies it), or a test that sends
>   the route the messages the consumer generates. Pact would be too much.

> **Bridge to embedded.** It is the ICD (interface control document) between the board and the module, only
> executable and verified on every commit on both sides.

---

## Property-based testing

*(slide 18)*

An example-based test picks the inputs (2.5 → 2). A property-based test describes something that holds for
**all** inputs and lets the tool generate hundreds of them. When it finds a failure, the tool shrinks the
input down to the smallest counterexample.

The technique was born with QuickCheck, by Koen Claessen and John Hughes, for Haskell ✅ (ICFP 2000). Today:
**Hypothesis** in Python ("the property-based testing library for Python") and **fast-check** in JS/TS ✅.

The lab has two properties (`labs/web-typescript/test/round.property.test.ts`):

- on a tie (`n + 0.5`), the result is always even;
- the result is an integer and never moves more than 0.5 away from the input.

Applied to `Math.round`, the property fails within the first few cases (in 300 seeds, always by the 10th,
checked on 2026-12-28) and always shrinks to the counterexample `n = 0` (that is, 0.5 → 1, which is odd). It
is the trap of porting Python → TypeScript, caught without anyone thinking of the example.

**What changes is what you write.**

- **Example-based test:** you choose the input and the result. "`round(2.5)` gives 2." It only tests the
  cases someone thought of.
- **Property-based test:** you write a **rule that every result has to obey**: "on a tie, the result is
  even"; "every number the schema accepts becomes a valid date"; "serializing and deserializing returns the
  original". The tool chooses the inputs, including the ones nobody imagined.

**It does not test every value one by one.** That is the most common misconception. Testing them all would
be impossible: from -1 million to 1 million there are 2 million cases; the integers from 0 to 2^53 are about
9 quadrillion. The tool **draws a few**: 100 per property, fast-check's default, in milliseconds. And the
draw is **biased on purpose** toward where code tends to break: zero, the extremes of the range and their
neighbors. Checked on 2026-12-07: out of 100 integers drawn between -1 million and 1 million, 18 landed near
zero or the extremes; in a uniform draw, practically none would. That is why the technique finds the edge
case early.

**What shrinking is.** The first case that fails is usually ugly (a large number, a list of 40 items). The
tool then looks for **the smallest case that still fails**: it tries smaller versions, keeps only the ones
that go on failing and stops when it cannot reduce any further. For integers, fast-check tries zero first and
then values closer and closer to it. Two measured cases:

1. **The rounding.** With `Math.round`, every even `n` fails (734,212.5 becomes 734,213, odd). Say the draw
   finds `n = 734,212` first. The tool tries zero: 0.5 becomes 1, odd, still failing. There is nothing
   smaller: the report says `n = 0`. It took a single shrinking step (`numShrinks: 1`).
2. **The date.** Numbers up to 8.64e15 pass; those above it fail. Trying zero does not help (it passes), so
   the tool approaches the boundary from above, as in a binary search, and stops at
   **8,640,000,000,000,001**: the first number in the bad range. The shrunk counterexample **is the boundary
   of the bug**.

That is the value of shrinking: the same defect, in the form that is easiest to understand.

**Property-based × mutation testing.** Both generate many cases, but of different things:

| | Property-based | Mutation testing |
|---|---|---|
| What varies | the **input** of the code | the **code** (the mutants) |
| What stays fixed | the code and the property | the tests that already exist |
| Question | does the code obey the rule for any input? | do the tests notice when the code changes? |
| Finds | a defect in the **code** | a gap in the **tests** |
| Cost | milliseconds, on every commit | the whole suite per mutant, by hand |

In one line: **property-based testing tests the code; mutation testing tests the tests.** They complete each
other: mutation testing says that a test is missing, and a property is one way of writing it for many inputs
at once.

Good properties: round trips (serializing and deserializing returns the original), invariants (the total does
not change after reordering), comparison with a simpler reference implementation. The property is a **partial
oracle**: it does not give the exact result, it says what must always hold.

> **Real case.** The system does not use property-based testing. Two points in it teach the technique:
> - **The golden against Python** plays the role of "comparing with a reference implementation", only with
>   real days as input, not generated ones (slide 19).
> - **The poison message** (slide 37): an integer timestamp between 8.64e15 (JavaScript's last date) and 2^53
>   (the limit of Zod's `int()`) went through the schema and blocked the topic. Stryker does not change
>   numbers, so mutation testing did not point to that limit. A property does find it. In a separate
>   simulation, with the lab's fast-check:
>
>   ```ts
>   // does every integer the schema accepts become a valid date?
>   fc.property(fc.maxSafeNat(), (ms) => !Number.isNaN(new Date(ms).getTime()));
>   ```
>
>   In 8 seeds, it failed between the 1st and the 8th generated case and always shrank to
>   **8,640,000,000,000,001**, the first invalid date: exactly the range of the defect.

> **Bridge to embedded.** It is the test with random inputs at the bench (fuzzing the serial protocol,
> sweeping the voltage), with the difference that, when it fails, the tool reduces the input to the minimal
> case by itself.

---

## Golden master and characterization

*(slide 19)*

Four names for the same family: comparing the output with a recorded reference.

| Name | The reference is… | Typical use | What the test proves |
|---|---|---|---|
| Golden master | the recorded output of a trusted version | rewrite, port to another language | it does the same |
| Characterization test | what the legacy code does today (Feathers, 2004 📚) | refactoring without a specification | it has not changed, right or wrong |
| Snapshot | the output recorded on the first run ("make sure the output of your functions does not change unexpectedly", Vitest ✅) | UI, JSON, messages | it has not changed, right or wrong |
| Approval test | the output a human approved ("taking a snapshot of the results, and confirming that they have not changed", approvaltests.com ✅) | reports, large outputs | it is still as approved |

Recording the input and output of a trusted version and requiring the same result is a kind of test, with a
name and a literature.

**The lab.** `scripts/record-golden.py` runs Python 3's `round()` on 217 inputs (the ties, edge cases and 200
random values with a fixed seed) and writes `golden/round.json`. The test `test/round.golden.test.ts`
requires the TypeScript version to give the same result on all of them. The reference is Python, not the new
code.

**The danger.** If the reference is the very code being tested, the test only freezes the current behavior,
bug included. A snapshot updated without reading the diff (`vitest -u`) is a test switched off. Hence the
title of the slide: **the reference decides what the test proves**. A reference from outside (a validated
implementation, a human who approved) proves that the code does the same as a trusted source; a reference
recorded from the new code itself only proves that it has not changed.

**The reference can be wrong too.** While rewriting an app from Rails to Rust, Akita compared each behavior
with the old version and found a bug **in it**: expired files were not being deleted in production. The
defect "only showed up because the rewrite checked every behavior" 🗣️ (translated from Portuguese,
[2026-12-10](https://www.akitaonrails.com/2026/12/10/reescrevi-meu-frank-mega-de-rails-pra-rust-topcoat/)).
So a difference calls for a question before the fix: which one is wrong, the new or the old? If it is the
old one, the decision belongs to people, and the reference is re-recorded on purpose.

**Good practice** (the three points in the slide's notes):

- the reference comes from outside the code under test;
- the reference file is only re-recorded by a script, on purpose, with the diff reviewed; never by hand;
- the failure shows the first point where the outputs differ, not a diff of thousands of lines.

> **Real case.** The system's golden is the most complete example in this study:
> - **The reference comes from outside.** The Python prototype recorded the input and output of the rule on
>   a few real days, chosen among those already reviewed by hand. They are hundreds of cases in a few files,
>   plus thousands of real messages read the way Python reads them.
> - **The rules that protect it:** a difference is a mistake in the port until proven otherwise, and the
>   comparison is not loosened to make the test pass; the files are not edited by hand, only re-recorded by
>   the Python script, and re-recording with no change gives the same bytes (a diff after re-recording is a
>   real difference); on a failure, the test shows the first path where the two JSON files differ.
> - **The agent does not touch the folder:** a Claude Code hook refuses writes there, from the editor and
>   from the shell. It is "whoever is being tested does not control the test" (slide 38).
> - **After the deployment,** the TypeScript version becomes the truth for the rule, and Python stays frozen
>   as the oracle that recorded the golden.
> - **The honest limit:** the golden carries its own copy of the configuration, the one from the day of the
>   recording. It checks the code of the rule, not the configuration: a change there goes through with no
>   warning.

> **Bridge to embedded.** It is the test vector recorded from the reference model (the Simulink model, the
> validated spreadsheet) against which the firmware is checked; and the same care applies: the vector is not
> re-recorded from the firmware.

> **From the research on AI and testing:**
> - Akita uses "golden snapshots" (translated) in the REA Launcher SDK: if an update changes any byte of the
>   recorded output, the test breaks 🗣️ (2026-11-02).
> - The test an agent generates by mirroring the code is an **accidental characterization test**
>   (`04-agentic-coding.md`).

---

## Mutation testing

*(slide 20)*

Mutation testing injects small defects into the code (swapping `===` for `!==`, `+` for `-`, a condition for
`true`) and runs the suite against each defective version (a **mutant**). If some test fails, the mutant was
"killed". If none fails, it **survived**: there is a change in behavior that no test notices. The mutation
score is the fraction of mutants killed. It is the answer to the question "do the tests catch defects?" from
slide 16.

**The idea is old.** The paper that introduces it is DeMillo, Lipton and Sayward, "Hints on Test Data
Selection: Help for the Practicing Programmer", *IEEE Computer* 11(4), April 1978 ✅. The idea is older still:
Lipton proposed it in 1971, "in a class term paper" ✅ ([Offutt and
Untch, "Mutation 2000"](https://web.archive.org/web/2015/http://cs.gmu.edu/~offutt/rsrch/papers/mut00.pdf)).
What has changed since then is the cost: running the suite hundreds of times became feasible.

In the lab, with StrykerJS:

| Suite | Line coverage | Mutation score |
|---|---|---|
| weak (only values away from the tie) | 100% | 43.75% (7 killed, 9 survived) |
| strong (the ties and the difference from `Math.round`) | — | 100% (16 of 16) |

One of the survivors of the weak suite, from Stryker's report:

```diff
- return floor % 2 === 0 ? floor : floor + 1;
+ return floor % 2 !== 0 ? floor : floor + 1;
```

### One tool per language

The concept does not depend on the language; the tool does. A few, checked in 12/2026 ✅:

| Language | Tool |
|---|---|
| Java and the JVM | PIT (pitest.org) |
| JavaScript and TypeScript, C#, Scala | Stryker (StrykerJS, Stryker.NET, Stryker4s) |
| Python | mutmut |
| Rust | cargo-mutants |
| C and C++ | Mull (on top of LLVM; "mutation testing and fault injection tool") |

The list will age; the questions for choosing will not: does the tool work with the test runner the project
already uses, does it run only the tests that go through the mutated line (otherwise the cost explodes), and
can you restrict what gets mutated (one module, the diff)?

### How to read a survivor

The score is the summary; what you evaluate is each survivor. Each one falls into one of these five cases,
and only the first three call for a test:

1. **The test data is too similar:** the examples do not tell the right code from the mutated one.
2. **The error path never runs:** the real data is always valid, and removing the whole validation passes.
3. **The test passes for the wrong reason:** it goes green because of something other than what it claims to
   test.
4. **The mutant is equivalent:** it changes the code and not the result. No test kills it, and no tool
   recognizes it: someone has to read it.
5. **Noise or unreachable:** the text of a log, a value the domain never produces.

That is why 100% is not a target, and you do not write a test just to raise the score: the new test checks a
behavior that someone wants to guarantee.

- **The limit:** it measures whether the assert **reacts** to a change in behavior, **not** whether the
  expected value is right (Zhao et al., ISSTA 2026 ✅). A test with a wrong expected value kills mutants all
  the same. The subject comes back in Act 4, slide 37.
- **It needs coverage, but goes further:** a mutant on a line that no test runs cannot be killed. Coverage is
  necessary and not sufficient (slide 14).
- **The cost:** the suite runs once per mutant. Use it on the critical modules, by hand or on the diff, not on
  the whole repository at every commit; and not as a gate (slide 40).
- **The number only compares with itself:** it depends on what is mutated and on which tests run. Compare the
  same module, with the same configuration, over time.

> **Real case.** The system measures the strength of its tests with Stryker.
> - **Before and after** the tests that the first measurement asked for:
>
>   | What is mutated | Before | After |
>   |---|---:|---:|
>   | parity with Python | 79.5% | 90.0% |
>   | the consumer (handler, schema and use case) | 66.7% | 93.3% |
>
> - **The golden and the unit tests complete each other.** Parity gave 60.5% with the unit test alone and
>   79.5% with the golden (slide 19): the golden runs the code with real data in volume. What was missing was
>   where real data never goes: the error, the flipped sign, the invalid input. And it is the same module with
>   two numbers: that is why the score only compares with itself.
> - **The three survivors that called for a test:**
>   - *data too similar:* the exact mean was tested only with negative numbers of the same magnitude, and
>     treating every number as negative passed;
>   - *an error that never runs:* with thousands of real messages, all valid, removing the whole validation
>     from the reading of integers passed;
>   - *the wrong reason:* the test "ignores a message of no interest without reading it" used a sample with
>     invalid JSON. With the filter off, the message was read, refused and discarded, and the test stayed
>     green. One line, `expect(logger.warn).not.toHaveBeenCalled()`, killed the mutant.
> - **The ones left alive on purpose:** one that gives the same number in the rounding (equivalent); the text
>   of a log and a subnormal number in a mean (noise). They are part of the 6 to 10% missing to reach 100%.
> - **A defect in production code,** found through a survivor: the poison message, told in "Property-based
>   testing" (slide 18).
> - **How it is used:** outside the "done" command, on purpose; it runs by hand when those modules are touched
>   (from 10 s to a minute and a half). With `coverageAnalysis: "perTest"`, each mutant runs only the tests
>   that go through the line.
> - **Two tool details:** Stryker does not mutate numbers (the 8.64e15 limit is protected only by the tests
>   written for it, and what finds this kind of case is property-based testing); and the score varies a little
>   between runs (89.5% in one, 90.0% in another), because a mutant that hangs counts as killed by timeout,
>   and the time depends on the machine.

> **Bridge to embedded.** It is **fault injection in the code**: like injecting a fault on the bus to see
> whether the watchdog catches it. Mull describes itself precisely as a mutation and fault injection tool.

---

## Performance and resilience (load, stress, spike, soak)

*(slide 21)*

The slide asks two different questions: **how much the system can take** (performance) and **what happens when
something goes down** (resilience).

k6 (Grafana) organizes load tests by shape ✅:

| Type | k6's definition |
|---|---|
| Smoke | the script works and the system responds "under minimal load" |
| Average-load | the system "under expected normal conditions" |
| Stress | "at its limits when load exceeds the expected average" |
| Spike | "sudden, short, and massive increases in activity" |
| Soak | "reliability and performance … over extended periods" (leaks, degradation) |
| Breakpoint | raises the load gradually "to identify the capacity limits" |

The names are not a standard: k6's own page says that "no consensus even exists about the names of these test
types" ✅. What counts is the shape (how much load, for how long, with which ramp), not the label. k6
recommends "Start with smoke tests, then progress to higher loads and longer durations" ✅. k6's smoke is the
one for the load script; not to be confused with the smoke after a deploy (slide 24).

### No target, no test

Running load and looking at the chart is measuring, not testing. The test appears when there is a pass-or-fail
criterion, which k6 calls a **threshold**: "Thresholds are the pass/fail criteria that you define for your test
metrics" ✅. The examples in the documentation:

- `http_req_duration: ['p(95)<200']`: 95% of requests under 200 ms;
- `http_req_failed: ['rate<0.01']`: less than 1% errors.

The percentile (p95, p99) matters more than the mean: the mean hides the tail, and the tail is where the user
who gives up is. The target comes from the requirement (the acceptance criterion, the SLA), not from the first
result.

A practical caution: load against a staging smaller than production measures the staging.

### Tools

| Tool | The test is written in |
|---|---|
| k6 (Grafana) | JavaScript |
| Gatling | Java, JavaScript, TypeScript (and no-code) |
| Apache JMeter | a Java application; the test plan is built in the interface |
| Locust | Python |

Checked on each one's website in 12/2026 ✅. The choice usually follows the team's language and the place where
the result ends up (the dashboard that already exists).

### Resilience and chaos engineering

**Chaos engineering** is "the discipline of experimenting on a system in order to build confidence in the
system's capability to withstand turbulent conditions in production" ✅ (Principles of Chaos Engineering).
Instead of waiting for the database to go down, you take it down on purpose and see whether the system
recovers. The advanced principles ✅:

1. **A hypothesis about the steady state:** look at the measurable output ("the measurable output of a
   system"), not at the internal workings.
2. **Real-world events:** the injected failure is the kind that really happens (a server that dies, a slow
   network, a traffic spike).
3. **In production:** "Systems behave differently depending on environment and traffic patterns".
4. **Automated and continuous:** running it by hand "is labor-intensive and ultimately unsustainable".
5. **Contained damage** (*blast radius*): the effect of the experiment on the user is limited and controlled.

**One step before chaos:** the same question fits in an integration test. Dropping the database connection
midway through the operation, returning a 503 from a dependency, sending an invalid message in the middle of
the batch. It does not replace the experiment in production, but it catches a good part of the problems
earlier, at the cost of an ordinary test.

> **In practice.** The slide is a menu, not a list to complete. In an internal system, of small and known
> scale:
> - **Load is rarely the risk.** The target that matters is usually a single one, such as the maximum time
>   between the event and the screen, and it can be measured with the system live.
> - **The risk is resilience, and a good part of it fits in integration** (the step before chaos): the
>   database connection drops and the process stays up; a 503 from the api goes up to the consumer, which
>   tries again; an invalid message does not take the batch down.
> - **Low lag does not prove that consumption is continuous.** A consumer that stops and then drains
>   everything in a minute also shows a lag near zero. What reveals the stop is the intervals between writes,
>   after hours live: a soak observation.

> **Bridge to embedded.** Soak is the **burn-in** and the long-duration test: hours powered on to see leaks,
> heating, drift. Chaos is **fault injection at the system level**: pulling the cable, cutting the power,
> saturating the bus, and seeing whether the system returns to the safe state.

---

## Security

*(slide 22)*

The OWASP DevSecOps Guideline separates three lenses ✅:

| Lens | What it looks at | When | Examples |
|---|---|---|---|
| **SAST** (static code analysis) | the source code, without running it | every commit | Semgrep, SonarQube |
| **SCA** (dependency scanning) | third-party libraries and their known vulnerabilities | every commit and continuously | Dependabot, `npm audit`, `pip-audit` |
| **DAST** | the running application, from the outside: "'Black-Box' testing … by injecting malicious payloads" (SQL injection, XSS) | in a running environment | ZAP |

- **SAST:** Semgrep and SonarQube are the ones OWASP itself mentions ✅. Many linters already bring security
  rules: Biome (JS/TS) has a `security` group, with `noGlobalEval`, `noDangerouslySetInnerHtml` and
  `noSecrets` (an API key in the code) ✅.
- **SCA:** "Dependabot alerts notify you about vulnerable dependencies" ✅ (GitHub). `npm audit` "submits a
  description of the dependencies configured in your project to your default registry" ✅: the list of
  dependencies leaves the machine, which is worth knowing in a client project. `pip-audit` does the same for
  Python ("scanning Python environments for known vulnerabilities") ✅.
- **DAST:** ZAP introduces itself as "The world's most widely used web app scanner. Free and open source." ✅
  (the claim of being the most used is its own).

### What no lens sees: access

The three lenses find **known patterns**: dangerous code, a version with a CVE, classic injection. None of them
knows **who may do what** in the system, because that is a business rule. And it is the first on the list: the
**OWASP Top 10:2025** ✅ opens with A01 Broken Access Control.

| | Category (2025) |
|---|---|
| A01 | Broken Access Control |
| A02 | Security Misconfiguration |
| A03 | Software Supply Chain Failures (what SCA looks at) |
| A04 | Cryptographic Failures |
| A05 | Injection (what DAST looks for) |
| A06 | Insecure Design |
| A07 | Authentication Failures |
| A08 | Software or Data Integrity Failures |
| A09 | Security Logging and Alerting Failures |
| A10 | Mishandling of Exceptional Conditions |

The access test is an ordinary integration test: for each role, call each route and check that whoever may not
is refused, and not only that whoever may gets the data. No tool writes that test, because only the team knows
the rule. None of the lenses replaces someone who understands the system's threat model.

> **Bridge to embedded.** SAST is **MISRA and static analysis** (Polyspace, cppcheck). SCA is checking the CVEs
> of the **third-party stack** (RTOS, TCP/IP stack, cryptography library). The access test is checking the
> **privilege level**: what the bootloader accepts, whether the debug port stays closed in the product.

---

## Usability, accessibility and compatibility

*(slide 23)*

All three look at the user and form a scale of automation: usability can hardly be automated, accessibility in
part, compatibility almost entirely. The bars on the slide are illustrative: the order is the lesson, not the
number.

### Usability: almost nothing can be automated

Is it easy to understand and use? The answer comes from watching someone do a real task, without helping, and
noting where they get stuck. No tool does that.

Jakob Nielsen, "Why You Only Need to Test with 5 Users" (2000-03-18) ✅: "The best results come from testing no
more than 5 users and running as many small tests as you can afford". In his model, each user reveals 31% of the
problems on average, and five reveal about 85%. The main point is the round: three studies with 5 users, fixing
in between, are worth more than one study with 15, because each round tests the previous fix and reaches the
problems that the first ones were hiding. It is a model, not a law: it holds for a group of similar users; very
different groups call for separate rounds.

### Accessibility: the tool catches a part

- **The criterion is WCAG 2.2**, a W3C Recommendation of 2024-12-12 ✅, in three cumulative levels ✅: A (the
  minimum), AA (A and AA) and AAA (all of them). In practice, AA is the usual target.
- **The tool:** axe-core (Deque) runs inside Playwright, Cypress, Selenium. Playwright warns: "Automated
  accessibility tests can detect some common accessibility problems … But many accessibility problems can only
  be discovered through manual testing" ✅.
- **How much it catches depends on how you count.** Deque, which makes axe, says that automation found **57%**
  of the problems in more than 2,000 audits (2021-03-10) ✅, counting by the **volume** of problems found. The
  most cited estimate, 20 to 30%, counts by the WCAG **criteria** that can be tested automatically. It is a
  vendor's number, with an interest in the result: what to take away is "a part, not everything".
- **What stays manual:** navigating with the keyboard only, listening to the screen with a reader (NVDA,
  VoiceOver), checking the focus order and whether the alternative text makes sense.

### Compatibility: almost entirely automated

Browsers and devices. Playwright has "One API to drive Chromium, Firefox, and WebKit" ✅: the same E2E suite runs
on the three engines. WebKit is Safari's engine. The matrix (which browsers, which versions, which screens) comes
from what users really use, not from an ideal list.

> **Real case.** The system's screens have no layout tests, by a written decision: the screen is checked in the
> browser. The manual script checks the roles: without a session, any screen leads to the login; whoever is
> read-only does not see the edit buttons.
> - **The closest thing to usability was the prototype of the screens,** before the real ones. Looking at the
>   screen changed the business rule: the specification merged two numbers into one, and the screen showed that
>   they had to appear separately. It is the argument for prototyping: seeing the screen reveals what the text
>   does not.
> - **Choice by risk:** in an internal tool, with a small and known audience, the risk that weighs is in the rule
>   (the golden), not in the screen.

> **Bridge to embedded.** Compatibility in hardware is the board revision, the modem firmware and the matrix of
> app version × firmware version. Usability is the **operator interface tested with the operator in the field**:
> the button nobody finds with gloves on, the display that vanishes in the sun.

---

## Smoke, sanity and regression

*(slide 24)*

| Test | The question | Against what | When |
|---|---|---|---|
| **Smoke** | do the essentials come up? | the deployed system | right after the deploy |
| **Sanity** | does this part look reasonable? | the area that was touched, shallow, often by hand | after a small fix |
| **Confirmation** | is **this** defect gone? | the test for that bug | on the day of the fix |
| **Regression** | did I break what worked? | all the tests that already existed | every change |

ISTQB v4 defines **confirmation** and **regression** ✅ (§2.2.3). **Smoke** and **sanity** are terms in common
usage that the syllabus does not define, and the definitions vary between sources ⚠️. Sanity is the vaguest of the
four, and many people use it as a synonym for smoke. What matters day to day: a smoke after every deploy and an
automated regression suite that runs on every change. The deploy smoke is not k6's smoke (slide 21), which checks
the load script at minimal load.

### Confirmation and regression: the same test at two moments

The test written for a bug changes role over time:

1. **Before the fix,** it fails: it reproduces the defect.
2. **On the day of the fix,** it passes: it is the **confirmation test**, the proof that the correction worked.
3. **From then on,** it stays in the suite: it is a **regression test**, and keeps the bug from coming back when
   someone touches that code.

**How to be sure that the test catches the bug.** A test that never failed does not prove that it reproduces the
bug: it may pass for any reason (the "wrong reason" of slide 20). The failure you force is not just any failure, it
is **the bug itself, back again**. Two ways:

- **test before the fix:** written with the bug still in the code, it goes red; after the correction, green;
- **test after the fix:** undo the correction (the bug comes back), the test has to go red; restore the
  correction.

It is the same principle as mutation testing, done by hand for a single defect.

### The name states the question, not the command

Smoke, sanity, confirmation and regression **are not levels of the pyramid** and do not belong to any of the axes
of slide 6: they are **roles**. Any test, from unit to E2E, can play any of them. What separates them is the
question that the result answers.

**The common mistake: confusing the command with the question.** A single run of the suite answers several questions
at once: did the new test for the bug go green (**confirmation**)? Are the others still green (**regression**)?
Always running everything does not erase the difference between the questions; it only hides it, because the answers
come out of the same command. The difference is in **which test you look at** in the result.

**The smoke changes the target, not only the moment.** The suite runs against the **code**, on the machine or in
CI. The smoke runs against the **deployed system**, in the environment: the image that went up, with that
environment's variables, secrets, database and queues. That is why it catches what no test in the suite does: the
defect that is not in the code but where the code meets the environment (a variable missing from the manifest, a
migration that did not run, a wrong secret).

Sanity × confirmation is not about the size of the fix: confirmation is **narrow and precise** (one test, one
defect); sanity is **wide and shallow** (a look around the area).

**When the names become practice.** With a suite of a few minutes, always running everything is right, and the
names feel like theory. They come alive when always running everything gets expensive, and you have to choose what
runs at each moment:

1. **on every commit:** the fast subset (unit and whatever the change affects): confirmation and part of the
   regression;
2. **on every merge:** the whole regression, with integration;
3. **after the deploy:** the smoke, against the environment;
4. **at night or by hand:** what is too slow for day to day (long E2E, mutation, load).

**But CI does not start because of size.** It pays off even with a 2-minute suite, because it guarantees what local
discipline does not: it always runs, on the code already merged with everyone else's, and it blocks red. The full
explanation is in Act 3 (`03-web-system-design.md`, "What CI on every commit is").

**In one line:** the name does not say which test runs, it says which question the result answers.

> **In practice.** In a project with a single "done" command (typecheck, lint and tests), smoke, sanity,
> confirmation and regression all look like the same command. They are not:
> - **The command answers confirmation and regression at once:** the test for the fixed bug and all the others run
>   together.
> - **The smoke is something else.** If an environment variable is missing from the deploy, the command goes green
>   (the tests use local values) and the smoke (the `/health` of the services in the new environment) goes red: the
>   service does not come up.
> - **An agent hook that runs the command is not CI:** it only exists in the agent's sessions. Whoever edits by
>   another route does not go through it, and it does not block a red merge (slides 32 and 38).

> **Real case.** The house rule in the system is the one in the title: a bug fix comes with the test that fails
> without it, and this is checked by reverting the fix.
> - **An example:** the poison message (slide 18) was fixed together with the test that reproduces it: instead of
>   blocking the topic, it is discarded with a warning.
> - **The smoke** is the beginning of the manual script: the `/health` of the services answers, and the consumers'
>   lag stays near zero. The whole script goes beyond the smoke: it is a manual end-to-end regression (the manual
>   top of the pyramid, slide 12).

> **Bridge to embedded.** The smoke is the **power-on self test** and the "power it up and blink the LED" after
> flashing the firmware. Regression is the bench battery that runs on every version.

> **From the research on AI and testing:** the "one test per bug" line belongs to Akita, with a test that "already
> starts out failing" and the image of regression as "walking backwards" 🗣️ (translated from Portuguese; Akitando
> #130, 2022-10-25).

---

## Acceptance, BDD and exploratory

*(slide 25)*

The common thread of the three: it is **people** who decide what is right (acceptance, BDD) or find what nobody
wrote as a test (exploratory).

### Acceptance: the users decide

**Acceptance** "focuses on validation and on demonstrating readiness for deployment"; its forms include UAT,
operational, contractual, regulatory, alpha and beta ✅ (ISTQB §2.2.1). Two practical cautions:

- **The criterion is measurable and agreed beforehand.** "The customer liked it" is not a criterion; "95% of
  searches answered within 1 s" is. Without that, acceptance becomes a negotiation at the end.
- **Rehearse it blind.** The reviewer marks the right answer **without seeing** the system's; then the two are
  compared. Whoever sees the answer first tends to agree with it.

### BDD: conversation, example, test

**BDD** expresses the desired behavior in natural language, "usually using the Given/When/Then format", and the
cases become executable tests ✅ (ISTQB §2.1.3). It was born from teaching TDD: Dan North replaced "test" with
"behaviour" so that the team would focus on the behavior that matters ✅ ("Introducing BDD", 2006-09-20).

The most common mistake is confusing BDD with the tool. The creator of Cucumber, Aslak Hellesøy, in "The world's
most misunderstood collaboration tool" (2014-03-03) ✅🗣️: "If you think Cucumber is a testing tool, please read on,
because you are wrong", and "BDD is not a tool you can download". Cucumber's documentation describes three practices
✅, in this order:

1. **Discovery:** conversations between those who imagine the software and those who deliver it, until they reach
   concrete examples;
2. **Formulation:** writing the examples together, as an executable specification, in a common language;
3. **Automation:** "Taking one example at a time, we automate it by connecting it to the system as a test."

The tool only comes in at step 3. A generic example, in Gherkin:

```gherkin
Scenario: an expired coupon gives no discount
  Given a cart worth 100 dollars
  And a coupon that expired yesterday
  When the customer applies the coupon
  Then the total is still 100 dollars
```

**Tools** ✅: Cucumber, "available for most mainstream programming languages" (official in JavaScript, Java, Ruby,
Kotlin, Scala and C++); behave, "behaviour-driven development, Python style"; Reqnroll, for .NET; Behat, for PHP.

### Exploratory: learning and testing at the same time

**Exploratory:** "tests are simultaneously designed, executed, and evaluated while the tester learns about the test
object" ✅ (ISTQB §4.4.2), often in time-boxed sessions with a **charter**: the mission of the session ("explore the
payment with the connection dropping midway"), not a script. Cem Kaner has the long definition, which he himself says
is not a consensus ✅🗣️ ("Defining Exploratory Testing", 2008). Exploratory testing is the manual testing that stays
worthwhile after the repetitive part became code.

> **Real case.** The system has all three, and the acceptance is the best example in this study.
> - **Acceptance with a measurable criterion.** The criterion is a percentage of the results within a tolerance,
>   agreed beforehand. And it was rehearsed **blind**: the reviewer marked the answer without seeing the system's, and
>   a script compared them. The rehearsal gives a number to compare with the target and shows which correction is worth
>   making; "the customer liked it" does not.
> - **Exploratory.** The same reviews found what no rule foresaw: real-world situations that the system read as
>   something else. They became questions and corrections to the rule, not test cases written beforehand.
> - **BDD without a tool.** There is no Gherkin. But the tests are named after behavior ("must fail the run and keep the
>   stored registry"), and the documentation describes each one in the language of the business ("every route that
>   requires a role refuses whoever has no session"). It is the spirit of BDD (behavior before code) without Cucumber.

> **Bridge to embedded.** Acceptance is the **FAT and the SAT** (the acceptance test at the factory and on site, with
> the customer present and the criterion signed beforehand). Exploratory is the engineer exploring the equipment at the
> bench, trying what the procedure does not ask for.

> **From the research on AI and testing:** "Manual testing is still the last line of defense" 🗣️ (Akita, 2026-06-05,
> translated from Portuguese), even with agents and a large suite.

---

## Testing in production

*(slide 26)*

No test environment is equal to production. Testing in production, safely, means reducing the damage of what escaped
the earlier tests, not replacing them.

### Deploy is not release

The central concept: **deploy** is putting the code in production; **release** is the moment users start to see the
change. The feature flag separates the two. The code ships turned off, and is turned on later, for a slice or for
everyone. Hodgson calls this "separating [feature] release from [code] deployment" ✅, the Continuous Delivery
principle that Release Toggles implement. The practical consequence: **going back means turning the flag off**, in
seconds and with no new deploy, instead of redeploying the previous version.

The reference text is Cindy Sridharan's, ["Testing in Production, the safe way"](https://web.archive.org/web/20201203011126/https://copyconstruct.medium.com/testing-in-production-the-safe-way-18ca102d0ef1)
(2018-03-25, read in the Internet Archive copy). She splits production into **three phases: deploy, release and
post-release** ✅. In the last one, with the version already serving everyone, testing looks less like testing and more
like debugging and watching metrics. And she warns: "Testing in production is by no means a substitute to
pre-production testing nor is it, by any stretch, easy" ✅.

**These are two techniques, with different targets.** They can work together, but they are not the same thing:

| | Canary release | Feature flag |
|---|---|---|
| What is controlled | who gets the **new version** | who sees the **new feature**, within the same version |
| How it grows | a few users, half, all | off, for some, for all |
| How you go back | traffic returns to the old version ("reroute users back to the old version" ✅) | turn the flag off, no deploy |
| What it costs | two versions live at the same time | one more `if`, which has to be removed later |

- **Canary release:** "a technique to reduce the risk of introducing a new software version in production by slowly
  rolling out the change to a small subset of users" ✅ (Danilo Sato, martinfowler.com, 2014-06-25).
- **Feature toggle (feature flag):** "allowing teams to modify system behavior without changing code" ✅ (Pete Hodgson,
  martinfowler.com, 2017-10-09). **Every flag is inventory:** "Toggles introduce complexity" ✅, and "Savvy teams view
  their Feature Toggles as inventory which comes with a carrying cost, and work to keep that inventory as low as
  possible" ✅. A release flag that stays forever becomes two systems to test.

### The oracle is observability

In production, what tells whether it worked is not an assert: it is **observability** (metrics, logs and traces),
comparing the new slice with the old one. Errors, latency and a business number (orders, writes per minute). Without
it, a canary is just a slow deploy: the small slice gets the new version, and nobody knows whether things got worse.

### Tools

| For what | Examples ✅ |
|---|---|
| Flags | OpenFeature ("vendor-agnostic, community-driven API for feature flagging", a CNCF project), Unleash ("Open-source feature management platform") |
| Canary on Kubernetes | Argo Rollouts ("Canary and Blue-Green made easy"), Flagger ("Progressive Delivery Operator for Kubernetes") |

> **In practice.** Many projects have neither flags nor canary: **deploy is release**.
> - **Going back is a new deploy,** of the previous version, not turning a flag off. It is slower, and the database
>   migrations, applied before the services, complicate the way back.
> - **Even so there is testing in production, by hand:** the script repeated in the new environment and the metrics after
>   hours live. Observability can be an SQL query.
> - **Canary does not fit an event consumer easily.** In a Kafka consumer, the "slice of users" becomes a slice of
>   partitions, and both versions write to the same database: it is another design, not a routing tweak. With a small and
>   known audience, the script in production does the job.

> **Bridge to embedded.** It is the pilot batch before mass production, and the OTA rolled out to a fraction of the fleet
> before releasing it to everyone. The flag is the configuration parameter that turns the new feature on without
> reflashing the firmware.
