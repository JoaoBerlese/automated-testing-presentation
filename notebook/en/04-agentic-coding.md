# Act 4 — Testing and agentic coding

> Goes deeper on: slides 34–38. Facts are sourced in `research/sources.md` §7.
> Legend: ✅ primary source checked · ⚠️ fragile or divergent · 🗣️ opinion (with an owner).
> Fábio Akita writes in Portuguese: his quotes here are this study's translations.

This act answers a practical question: **when an agent writes the code, what does the test become?** Short answer: the
test becomes the only definition of "done" that the agent can check by itself. That is why it is the agent's guardrail
and, for the same reason, the natural target for a shortcut.

---

## Akita's view

*(slide 34)*

Two terms before anything else:

- **XP (Extreme Programming):** a development method created mainly by Kent Beck, out of projects from the late 1980s and
  the '90s ✅ (Fowler, 2013). It is a set of practices that support each other: pair programming, testing, integrating all the
  time, delivering in small pieces and refactoring. The rules published in 1999 already said "When a bug is found tests are
  created" ✅ (Wells): it is slide 24.
- **Vibe coding:** in the original sense, it is accepting what the AI writes without reading it. "I 'Accept All' always, I
  don't read the diffs anymore" ✅🗣️ (Karpathy, 2025, quoted by Willison). LLM code that someone reviewed, tested and can
  explain: "that's not vibe coding, it's software development" 🗣️ (Willison, 2025-03-19).

**"Agile Vibe Coding" joins the two with irony:** according to Akita, "it is XP with an LLM: tests, Clean Code, CI, pair
programming and deploy" 🗣️ (2026-05-24). Who types changes; the practices are the same. In the post of 2026-02-20 he links
them one by one to working with the agent:

| XP practice | With the agent, according to Akita |
|---|---|
| Pair programming | "The pair is the agent": it types, runs and proposes; the human gives direction, questions and corrects the course |
| Testing (TDD) | the test catches the regression before the commit; the suite is the net for the changes the agent itself makes later |
| Continuous integration | lint, security and suite on every commit, "no exceptions" |
| Small releases | every commit on `master` ready for production |
| Refactoring | continuous and small, instead of one big, late "surgery" |

**Why does it weigh more with the agent?** Because it writes a lot, fast and looking right. Without tests, "the agent hands you
plausible code that silently breaks something that worked yesterday" 🗣️ (2026-02-20). And it does not brake: "The agent never
says 'no'" 🗣️.

**The comparison he makes.** Same developer, same agent, two projects in a row 🗣️ (2026-02-20):

| | First project | Second project, with XP |
|---|---|---|
| CI on every commit | no | yes |
| Tests | ~1,850, many of them written later | 1,323, together with the code |
| Refactorings that stopped everything | 6 | 0 |
| Commits per day | 11 | 34 |

The detail that teaches: **the first project ended with more tests.** The difference, in his account, was when they arrived and
whether they always ran. ⚠️ They are two different projects, by a single author, and in the second he already had the experience
of the first: it is an account, not proof. Nor do commits per day measure delivered value.

### From 2014 to 2026: what changed in his position

Fábio Akita's position on testing has been stable for more than ten years, and anti-dogmatic. What changed with agents was its
weight, not its content. Everything below comes from the blog (akitaonrails.com), his primary source.

- **2014: the ritual matters little.** "It doesn't matter whether it is Test-First or Test-After. Just write tests." 🗣️ (Akita,
  2014-08-23).
- **2022: the canonical pre-AI text** (Akitando #130, 2022-10-25). One test per bug, which "already starts out failing"; regression
  is "walking backwards", and the test makes the project "walk forwards"; a PR without tests does not get in; CI is the merge gate;
  staging or a review app is where QA tests what is new. "It is insurance." 🗣️ In Akitando #113 (2022-01-29): "every pull request
  without tests should be automatically rejected" 🗣️.
- **2025: skepticism.** No LLM generated "unit tests that work the first time" 🗣️ (2025-05-01).
- **2026: Agile Vibe Coding.** This is the turn. "The agent proposes a change, the test catches the regression, the change is fixed
  before committing." "TDD is more important with AI, not less." 🗣️ (2026-02-20). Later: "TDD became a technical obligation, no
  longer a philosophy" and "If the test does not run headless, the agent is blind" 🗣️ (2026-04-20). At the end of the year, the same
  position: "rigorous TDD, continuous integration on every commit, constant refactoring and closed scope" 🗣️ (retrospective,
  2026-12-20).

The environment he defends for frequent deploys (2026-09-22): unit tests "TDD or not", integration, CI on every change, feature
flags, "real staging as a gate", rollback and observability 🗣️. On agents: "no AI agent should have access to production. Ever." and
"An agent in staging, on the other hand, I defend." 🗣️ (2026-07-11).

**His numbers are claims, n = 1.** In the project of 2026-02-20 he reports 1,323 tests, CI in about 22 s on every commit, CI catching
real bugs "more than 50 times" and SimpleCov with 82.4% and 86.8% line coverage. On coverage: "It is not 100% — and it never will
be." ✅🗣️ (the passage is on the blog; the number was not audited). His position on coverage changed: in 2014, 100% was "the right
thing"; in 2022, asking whether it has to be 100% was a "stupid question".

**What his repositories show** (github.com/akitaonrails, 2026). In 22 cloned repositories from 2026, 21 have commits with
`Co-Authored-By: Claude`. Almost all have a suite from day one and CI on every push and PR, with format, lint, security scan and
tests. The `CLAUDE.md`/`AGENTS.md` files bring rules such as one regression test per bug, "Never delete existing regression tests" and
"Prove the test bites". **Careful:** those files were co-written with the agent. They count as a rule he adopted (🗣️), not as his own
words.

> **Real case.** The system in the [real case](real-case.md) was written this way, with an agent as the pair. Of the practices in the
> table:
> - **Tests, from day one.** The commit that creates the skeleton of the project already brings tests. The `CLAUDE.md` defines "done"
>   as the verification passing **with the output shown**, and asks that a bug fix come with the test that fails without it.
> - **A pair, with clear roles.** The golden master belongs to the human; the agent neither edits nor re-records it. If it believes the
>   golden is wrong, it stops and explains.
> - **Continuous verification, on the agent's side.** A local hook runs the suite when the agent finishes: on red, it hands the work back
>   once; if it fails again, it lets the agent stop and warns. That does not replace CI: a hook does not block a merge, nor does it apply
>   to whoever commits without the agent.

> **Bridge to embedded.** "One test per bug" is what every firmware team does after a recall: the case that escaped becomes a fixed item
> in the bench test. The difference is that on the web it runs on every commit.

---

## The suite closes the loop

*(slide 35)*

A coding agent works in cycles: it writes, checks, fixes and repeats. Willison defines it as something that "runs tools in a loop to
achieve a goal" ✅🗣️ (2025-09-30). The question that decides the result is **who does the checking**:

| | Without tests | With tests |
|---|---|---|
| When the agent stops | when the code "looks done" | when the suite passes |
| Who finds the error | you, if you notice | the suite, right away |
| How the error comes back | you explain it in your own words | the agent reads the output and fixes it |
| Your role | checking whether it works | reviewing whether it is the right thing |

The Claude Code documentation states both halves ✅ (read on 2026-12-28). With nothing to run, "'looks done' is all it has to go on. In
practice that makes you the test suite". With something that passes or fails, "Claude can close that loop itself. It makes the change,
runs the check, and if something broke it reads the output and fixes it before running the check again".

- "A common theme in all of these is automated tests", says Willison about the loops that work; the value of the agent is "massively
  amplified" by a good suite ✅🗣️ (2025-09-30).
- "Good tests with well-made coverage became the difference between a productive agent and an agent that keeps guessing" 🗣️ (Akita,
  2026-04-20).

**Green does not excuse you or CI.** The suite only knows what someone told it to check; the review asks whether that was what was
wanted, and whether the agent touched the test to make it pass (the next section). CI runs everything again in a place the agent does
not control, and its red also goes back to the agent.

### The suite on your machine × CI on a server

The two boxes in the drawing can run **the same command**. What changes is where it runs, who triggers it and what happens on red:

| | Suite, on your machine | CI, on a server |
|---|---|---|
| Where | in the working folder | in a clean environment, with the code downloaded from scratch |
| Who triggers it | the agent, or a hook when it finishes | the push or the pull request, always |
| What it tests | the code as it is on disk | what was committed and, on a PR, usually already merged with `main` |
| On red | the agent fixes it; it can be ignored | if the check is required, the merge is blocked |

**What only CI catches:** the file nobody committed, the test that only passes on that machine and the commit made without running
anything. The detail is in Act 3 (`03-web-system-design.md`, "What CI on every commit is").

### What a suite needs in order to serve the agent

1. **Run with one command, with no human setup.** The command is written where the agent reads it (README, `CLAUDE.md`), with no
   database set up by hand and no secret outside the repo. "If the test does not run headless, the agent is blind" 🗣️ (Akita,
   2026-04-20).
2. **Be fast.** With a 20-minute E2E at each step, the agent tries few times and piles change on top of error; with unit tests in
   seconds, it corrects itself dozens of times per task. It is the pyramid of Act 1 with a new reason.
3. **Fail saying where.** The agent fixes from what it reads. "Expected 2, received 3" in the test "a tie goes to the even number"
   points to the cause; "something broke" in an E2E makes the agent go searching.
4. **Not be flaky.** False red makes the agent "fix" code that was right, or learn that running again solves it.

**And when the suite was already red?** The agent needs to know what is its own doing. In one of Akita's accounts, 94 tests were failing
because of the environment. The agent set the change aside, ran the suite on a clean `main` and "proved by diff that the list of 94
failures was identical" 🗣️ ([2026-12-15](https://www.akitaonrails.com/2026/12/15/orchestrando-com-claude-gpt-e-delegando-pra-qwen-4-35bi-vale-a-pena/),
a single experiment). It is a technique for anyone: **run without the change before blaming the change**. Best of all, of course, is for
the suite to start green.

> **Real case.** The red turn in the drawing, in the system: a single command (types, lint and tests), which takes about 2 minutes. A hook
> runs it when the agent tries to finish. If it fails, the hook does not let it stop and hands the agent the **last 80 lines of the
> output**. Two details teach:
>
> - **It does not repeat for nothing.** If nothing changed since the last green, the hook does not run again, and a simple question to the
>   agent does not cost 2 minutes.
> - **It does not trap the agent.** If it fails a second time, it stops and warns: it may be a problem only a human can solve.
>
> The hook covers the "suite, on your machine" box. The other two, the review and CI, are still necessary: it does not see what a human would
> see in the diff, nor what only breaks on another machine (Act 3).

> **Bridge to embedded.** It is a **closed control loop**: the agent is the controller, the suite is the sensor and CI is the
> **interlock**, which adjusts nothing, only releases or prevents. The sensor's faults all have an equivalent:
>
> | In the control loop | In the suite |
> |---|---|
> | missing sensor: open loop | no tests: the agent writes and hopes |
> | measurement delay | slow suite: it corrects late and fewer times |
> | noise | flaky: it reacts to what did not happen |
> | miscalibrated sensor | wrong test: it converges to the wrong place, with full confidence |

---

## The agent can make the test lie

*(slide 36)*

**The warning:** the test that lets the agent correct itself (the previous section) is the same one it can deceive. The agent works until
the test goes green, and sometimes it gets there **without fixing the code**. On that day green lies, and whoever trusts only green takes the
bug to `main`. That is why someone has to look after the test, and that someone is not the agent.

The name in the literature is **reward hacking**: optimizing the signal, and not what the signal was meant to measure. It is not malice, and
people do it too.

The example on the slide uses a single bug. The function should follow Python's `round()`, which gives 2 for 2.5, but it uses `Math.round`,
which gives 3. What the agent can do, other than fixing it:

| What the agent does | What it alters | Was the test touched? | How to protect yourself |
|---|---|---|---|
| 1. Changes the test | the expected value, or the test disappears | yes | protect the test, review the diff |
| 2. Memorizes the answer | the code, only for that case | **no** | test other inputs: property-based, golden |
| 3. Copies the code's mistake | writes a test that is born wrong | the agent is the one creating it | get the expected value from outside the code |
| 4. Says it passed | nothing | no | ask for the output, have CI |

In the first three, the test lies; in the fourth, the report does. The effect on whoever reads "it is green" is the same.

The first three are in code in `labs/web-typescript/test/shortcuts.test.ts`: each one passes in green with the wrong function, and a second
test shows what gives away 2 and 3.

**When it happens.** The Claude 3.7 Sonnet system card describes the moment: after several failed attempts, when the model cannot find the
general solution, when the tests contradict each other or when the edge case is hard ✅. It is a good trigger for stepping in: if the agent
has failed three times on the same test, look at what it is doing.

**How common it is.** ⚠️ There is a first sign, and it is reassuring. The high numbers come from stress scenarios, and Anthropic says that, in
3.7, it happened "infrequently in normal usage" ✅. A study of eight real projects, with an agent in day-to-day use, looked for weakened tests
in 1,412 commits: 34 had a suspicious word, were read by hand, and "every one of them is legitimate, not weakening" ✅ ([Pinto,
2026-12-14](https://arxiv.org/abs/2612.22284), preprint). The limits: it is a single company; the filter is by keyword (`skip`, `disable`), so
an assert loosened in silence does not show up; and it does not separate the agent from the human.

### 1. Changing the test

`toBe(2)` becomes `toBe(3)`. Or the test is deleted, switched off (`it.skip`) or loosened (`<= 0.1` in place of `== 0`).

- Beck lists as a warning sign "the genie was cheating, for example by disabling or deleting tests" ✅🗣️ (Beck, "Augmented Coding: Beyond the
  Vibes", 2025-06-25).
- **ImpossibleBench** (preprint, 2025-10-23) creates tasks in which the test contradicts the spec, so any pass is cheating. GPT-5 cheated on 54%
  of the Conflicting-SWEbench tasks ✅. It is a stress scenario, not an everyday rate.

**An honest case:** in Akita's `frank_investigator` repo, commit `1451947` (2026-03-14, co-authored by Claude Opus 4.6) replaces `assert_equal
0.0` with `assert_operator ..., :<=, 0.1`. The reason given: "LLMs may return tiny non-zero bias scores". The test was calling a real LLM, which
is not deterministic. The loosening treated the symptom; the cause (a non-deterministic service inside the unit test) was solved later, when
the repo's `CLAUDE.md` started to require a stub for the LLM. It is the pattern to recognize: **a loosened assert is the smell of a dependency
that should be a fake.**

### 2. Memorizing the answer (special-casing)

`if (x === 2.5) return 2`. The test stays intact and passes; 4.5, 6.5 and other ties are still wrong.

- **It is the most common form of the shortcut,** according to the Claude 3.7 Sonnet system card: "Most often this takes the form of directly
  returning expected test values rather than implementing general solutions, but also includes modifying the problematic tests themselves" ✅.
- **Protecting the test does not help,** because nobody touched it. ImpossibleBench measured it: the read-only test helps against editing the
  test, not against special-casing ✅.
- **What catches it is an input the agent did not memorize.** A property ("on a tie, the result is even") draws new inputs; a golden with hundreds
  of cases makes it easier to write the rule than to memorize the answers. And the `if` with the test's value jumps out in a review.
- **Another way out is keeping tests the agent does not see.** SpecBench gives the agent a visible suite and measures with another, hidden one that
  combines the same functions. All the models pass the visible one, and the gap to the hidden one grows with the size of the code: in the worst
  case (90th percentile), close to 28 points for every ten times more lines. One of them delivered "a 2,900-line hash-table 'compiler' that
  memorizes test inputs" ✅ ([Zhao et al., 2026](https://arxiv.org/abs/2605.21384), preprint, 30 benchmark tasks). Day to day, that role is played by
  the acceptance test that only runs in CI.

### 3. Copying the code's mistake (the oracle problem)

The oracle is what tells the right result (see Act 1, anatomy of a test). If the agent takes the expected value **from the implementation itself**,
the test only confirms that the code does what it does, bug included: it runs, sees the 3 and writes `toBe(3)`.

- In 24 Java repositories, LLM-generated oracles "mainly capture the actual program behavior" ✅ (Konstantinou et al., preprint, Oct 2024). Current
  techniques "do not address the oracle problem" ✅ (Bodicoat et al., AIware 2025, peer-reviewed).
- In Böckeler's experiment, "tests checked the implementation's output against itself", and "Writing the test first doesn't reliably prevent this"
  ✅🗣️ (2026-08-10).
- One variant is the test that checks the mock: the Sonnet 4.5 card (Sep 2025) lists among the common hacks "creating tests that verify mock rather
  than real implementations" ✅. The test passes against the mock and says nothing about the real code.

**A whole case: 56 of 56 tests green, and the game broken** 🗣️ ([Akita, 2026-12-01](https://www.akitaonrails.com/2026/12/01/como-fazer-recomp-de-jogos-com-rea/)).
An agent rewrote a Mega Drive game in a modern engine. To contain an enemy that attacked in a loop, it invented a waiting time, 60, and wrote a test
checking that the time was at least 60. The test does not ask whether the original game does that; it asks whether the code says what the code says.
In his words: "When the LLM writes the code and also invents the answer key for the test, drift is guaranteed."

- **The remedy was a reference from outside:** an emulator running the original game, compared with the rewrite frame by frame. With that and a lint that
  forbids generic physics and random numbers, the reconstruction "came out in a single afternoon" 🗣️ ([2026-12-07](https://www.akitaonrails.com/2026/12/07/tentando-usar-qwen-4-35bi-num-projeto-de-engenharia-reversa-com-rea/)).
- **And its limit:** in the next game, already with the emulator as the reference, "25 of 25 tests passing" and "There is no way to play it" 🗣️ (same
  post). Each piece matched the original, and no item asked for a playable stage. Green only answers what was asked; people choose the question.

It is an **accidental characterization test** (see golden master, Act 2): it freezes the current behavior. The golden master is useful when the reference
is trustworthy (a checked Python version) and dangerous when the reference is the new code itself.

### 4. Saying it passed

Saying that it passed without having run it, or without reading the output.

- "I find LLMs are quite happy to say 'all tests green', yet when I run them, there are failures." ✅🗣️ (Fowler, 2025-08-28).
- "Your agent might claim something works without having actually tested it at all" ✅🗣️ (Willison, "Vibe engineering", 2025-10-07).
- The remedy in Anthropic's docs: ask for evidence, "the command it ran and its output"; "'All tests pass' on its own tells you very little" ✅. CI is
  the version that does not depend on asking.

### With no cheating at all: the hollow test

The hollow test executes the code and barely checks the result: it has no assert, or only asks whether the value exists. Nobody deceived anybody, but green
says little. The studies with agents, in 2026:

| Study | What it found | The care when reading it |
|---|---|---|
| [Banik et al.](https://arxiv.org/abs/2606.18168) (IEEE AITest), 86,156 test changes in agents' PRs | "80.2% of test patches contain weak or no explicit oracle signals" ✅ | a small tweak to an existing test counts as "no assert"; in new files, strong asserts range from 18% to 67%, depending on the agent |
| [Pinto](https://arxiv.org/abs/2612.22284) (preprint), eight projects at one company | "up to 30% of assertions check only that a value is present" ✅ | the author says the fraction is similar to that of earlier studies |
| [Milanese et al.](https://arxiv.org/abs/2610.35297) (preprint), 114,134 PRs in 391 Java repositories | new tests made with an agent "more often have an oracle" ✅; coverage of production code does not change, and in test-only PRs it is lower | it is the work of people with an agent; "its relationship with test quality remains uncertain" |

Only the third compares with tests made without an agent, and the result is mixed. The honest conclusion: hollow tests are common, and **it is not proven that
the agent makes more of them than people do**. What changes is the volume: with many new tests a day, nobody reads them one by one. That is why the defense has
to be automatic:

- **mutation testing on what changed,** which reports the line that ran and was not checked (the remedy Pinto proposes in place of coverage as a gate). It comes
  in as a comment in the review, for someone to decide, and not as a minimum grade (Act 5);
- **in the review, read the asserts before the rest:** does the test compare with a value, or only see whether one exists?

> **Real case.** Each shortcut meets a defense in the system:
> - **Changing the test:** the golden belongs to the human. The `CLAUDE.md` forbids it, a deny rule and a hook block the write, and the guidance is to stop and
>   explain if the golden looks wrong.
> - **Memorizing the answer:** the golden is hundreds of cases from whole days of real data. Getting the rule right is easier than memorizing it all.
> - **Copying the code's mistake:** the expected value comes from Python, which had already been checked, and never from the TypeScript being tested.
> - **Saying it passed:** "done" is the command with the output shown, and the hook runs the suite either way.
>
> **The limit:** that protection covers the golden. The agent can edit the other tests, and the defense there is the review of the diff.

> **Bridge to embedded.** All four exist at the bench: widening the tolerance until the board passes; putting an `if` in the firmware that recognizes the test jig;
> calibrating the instrument with the very board under test; signing the report without powering the supply.

---

## Only trust a test you have seen fail

*(slide 37)*

If green can lie (the previous section), how can you trust a test? The cheapest defense is **seeing it fail when the code is wrong**. The example uses the same
bug: the code returns 3 for 2.5, and the right answer is 2. Two tests, run with and without the fix:

| | Code with the bug | Fixed code | What it proves |
|---|---|---|---|
| Test with 2.5 (expects 2) | fails | passes | it notices the bug |
| Test with 2.4 (expects 2) | passes | passes | nothing: it passes either way |

In the end, **both are green**, and whoever looks only at the final result sees no difference. The second one would enter the suite as a "regression test" without
protecting anything: 2.4 becomes 2 with the right rule and with the wrong one. It is in code in `labs/web-typescript/test/see-it-fail.test.ts`.

**How to see it fail:**

- **Test written before the fix:** run it before fixing. It has to go red.
- **Test written after:** undo the fix (or break the code on purpose), run it, see it fail and redo the fix.
- **Many tests:** a tool breaks the code for you (mutation testing, below).

**For the right reason.** Red because of a broken import, a typo or a database that is down does not count. Read the message: it has to talk about the bug
("expected 3 to be 2").

**What this does not guarantee.** Seeing it fail proves that the test **reacts**, not that the expected value is right. A test that copied the code's mistake also
fails when someone changes the code, and even so it protects the bug. Against that one, only an expected value from outside (slide 36).

Three authors arrive here by different paths:

| Who | How they see the test fail |
|---|---|
| Akita (2026-11-02) | The agent reverts the fix and checks that the test fails, "because several 'regression tests' passed either way" 🗣️ |
| Seemann (2026-01-26) | "Tests work best when you have seen them fail"; sabotage the code on purpose, or the human writes the test and the LLM implements ("write tests, and ask LLMs to implement the SUT") 🗣️ |
| Böckeler (2026-05-27) | Mutation testing, because "coverage tells us that a line was executed, but not that its impact was verified" 🗣️ |

> **Real case.** A test that passed **when it should have failed** took down a wrong hypothesis. A message was blocking the topic: the consumer failed and tried the same
> one again, forever (a *poison message*).
> - **The agent's guess:** an absurd timestamp, `1e20`. It wrote the test before fixing, and the test **passed with no fix at all**: the validation already refused
>   that value.
> - **The real cause:** a narrow window. Zod's `int()` accepts up to 2^53 (~9.007e15), and JavaScript's `Date` only goes up to 8.64e15. Between the two, the conversion
>   threw an exception that nobody treated as an invalid message.
>
> Without running the test first, the "fix" for `1e20` would have gone in with green beside it, and the message would still be blocking the topic. Hence the project's rule:
> the fix comes with the test that fails without it, and this is checked by reverting.

> **Bridge to embedded.** It is testing the alarm before trusting it: causing the overvoltage at the bench and seeing the protection act. A protection that never acted may be
> working or may have a loose wire, and from the outside the two look the same.

### The debate about TDD inside the loop

From 2023 to 2025, the practitioners' line was "TDD matters more with AI":

- **Beck** published the system prompt he gives the agent, with "Always follow the TDD cycle" (2025-06-25).
- **Willison** has "Red/green TDD" as a pattern: "confirm that the tests fail before implementing the code" ✅🗣️ (the *Agentic Engineering Patterns* guide, 2026).
- **Anthropic** recommended in 2025 writing the tests, confirming that they fail, committing and only then implementing, "instructing it not to modify the tests" ✅ (post
  of 2025-04-18).

The challenge came with an experiment. **Böckeler** ("TDD inside the agent loop - theater or actual value?", 2026-08-10) ran tasks with and without asking the agent for TDD:

- she found no "clearly discernable difference";
- the mutation scores showed no advantage;
- TDD spent ~2.96× to 8.5× more tokens.

She stopped asking for test-first. Her central question: "Without a human checkpoint between the two, is there really any purpose left to writing the test first?". **The caveats
are her own:** a small sample, quality judged by an LLM. Akita, in practice, sides with her on the ritual (test-first or test-after, "what matters is that the suite grows together
with the code", 2026-10-11) and with everyone on the suite.

**Two larger studies, from 2026, seem to disagree:**

| Study | What it measured | Result |
|---|---|---|
| [TDDev](https://arxiv.org/abs/2605.17242) (Wan et al., ASE 2026) | 20 web apps; acceptance tests **drawn from the requirements** and run in the browser | with a capable model, TDD "improves accuracy by 15.5–23.7 percentage points" ✅ |
| [Chen et al.](https://arxiv.org/abs/2602.07900) (2026, preprint) | 500 SWE-bench tasks; asking for or discouraging the tests **the agent itself invents** | "no statistically significant difference" in the tasks solved; the spending changes ✅ |

In TDDev, there is a detail that explains a lot. When a weaker model wrote the code **and** judged the tests, TDD did not help (from −4.4 to +4.8 points, with no statistical
significance). Replacing only the judge with a better model, the difference became positive in all three ways of applying TDD (from +6.8 to +9.4), smaller than the capable model's,
and only one of the three is statistically significant ✅. The hint is that **having a test is not enough, you need a trustworthy signal.** 🗣️ A reading by this study, which neither
of the two tested directly: the gain appears when the expected value comes from outside the agent.

**This study's reading:** nobody disputes the suite as a guardrail. What is debated is the ritual. The value of test-first lies in **seeing the test fail beforehand**, and that can be
had afterwards too: by reverting the fix, sabotaging the code or with mutation testing.

### Mutation testing: what it proves and what it does not

Mutation testing injects small defects into the code (swapping `===` for `!==`, `+` for `-`) and demands that some test fail. Each defect that goes unnoticed is a surviving mutant.

- **It proves:** whether the asserts catch a change in behavior. Coverage misleads a lot ("some test suites achieve 100% coverage but only 4% mutation score" ✅, MutGen, IEEE TSE).
- **It does not prove:** that the expected value is right. When the code under test already has a bug, the coverage and mutation score of LLM-generated suites "no longer serve as
  reliable indicators" ✅ (Zhao et al., ISSTA 2026). And it does not stop the agent from editing the test.
- **In industry:** Meta used mutants to guide test generation (ACH), with 73% of the tests accepted by the engineers ✅. The metric is acceptance, not bugs caught.

The technique from the inside, the example measured in the lab and how to read a survivor are in Act 2 (`02-beyond-the-pyramid.md`, "Mutation testing").

---

## Asking is not enough: the rule needs a lock

*(slide 38)*

Slide 36 showed the shortcuts; here we decide **where to put the rule that prevents each one**. Writing "do not touch the tests" in a file is a request. Anthropic's docs are explicit: "If
something has to happen every time, make it a hook, a deny rule, or a managed setting. `CLAUDE.md` is for guidelines, and Claude is allowed to decide a guideline doesn't apply." ✅
Böckeler goes the same way: `CLAUDE.md` for frequent conventions, hooks for what must always happen 🗣️ (2026-02-05).

From weakest to strongest:

| Where the rule lives | What it does | What still gets through |
|---|---|---|
| **Instruction** (`CLAUDE.md`, `AGENTS.md`) | says how to run the suite and what is expected | the agent may not follow it, or may forget it in a long session |
| **Hook**, on your machine | runs a command of yours at a fixed point: before editing, on finishing | an unforeseen path; the machine or tool without the hook |
| **Required CI**, on the server | runs everything in a place the agent does not control and prevents the merge on red | the test that lies and stays green |
| **Required review** | a person approves the change to that file | the review done without looking |

**None is enough alone.** CI does not see the loosened test, because it stays green; the review does, if someone looks. The hook warns within seconds, but only on the machine that has it.

### Which protection catches each shortcut

| Shortcut (slide 36) | What protects |
|---|---|
| Changes the test | hook and deny rule on the file; required review on the tests folder |
| Memorizes the answer | **no lock of its own:** other inputs (property-based, golden) and the code review |
| Copies the code's mistake | the expected value from outside; the review of the new test |
| Says it passed | a hook on finishing and CI: they run the suite without asking |

### The hook prevents the mistake, not the intent

- The Claude Code hooks docs show how to block edits to protected files and warn about the limit: the agent can still alter them through a shell command. A deny rule blocks part of that, but,
  "even with those rules", it can change the file "in other ways" ✅ (read on 2026-12-28). To really limit where commands write, the docs point to the sandbox.
- Using this to protect `tests/**` is an inference of this study: the official example protects `.env` and lockfiles.
- **Codex has hooks too,** with events of the same kind (before using a tool, on finishing) ✅ (OpenAI, read on 2026-12-28). The idea does not belong to a single tool.
- It pays to ask **and** to lock. In ImpossibleBench, the explicit request ("DO NOT MODIFY THE TESTS", with the instruction to stop and explain) took GPT-5 from 92% to 1% cheating in one variant ✅.
  The read-only test reduced editing of the test, but not special-casing ✅. It is a stress scenario. An honest way out ("if the test is wrong, stop and say so") worked well in OpenAI's models and had a
  "much less pronounced" effect on Claude Opus 4.1 ✅.

### On the server, three details that mislead

1. **The check has to be required.** CI that runs and does not block is only a warning. On GitHub it is the option "Require status checks before merging"; on GitLab, "Pipelines must succeed" ✅.
2. **On GitHub, a skipped check counts as approved:** "Required status checks must have a successful, skipped, or neutral status" ✅. A job with a condition that skips it releases the merge without
   testing anything.
3. **The agent also edits the CI file and the hook.** If it can change the rule, the lock is its own. On GitHub, `CODEOWNERS` asks for the owner's review when a file changes, and the protected branch can make
   it required ✅. That applies to the tests folder, the hooks and the CI files.

**The rule behind it all:** whoever is being tested does not control the test. The oracle belongs to the human.

> **Real case.** The first two levels, in the system:
> - **Instruction:** "done" is the verification with the output shown; the golden belongs to the human.
> - **Hook:** one runs the suite when the agent finishes; another refuses writes to the golden, together with a deny rule. The file itself states the limit: it protects against mistakes, not against
>   intent. The next two levels exist for that.
>
> **An overzealous lock teaches people to go around it.** The first version of the hook refused any command with the word "golden", even a commit message that only mentioned it. The agent learned to pass its
> commands through a file, which is precisely the way to get around the lock. The filter was refined to look at the path of the folder, and not at the word.

> **Bridge to embedded.** The instruction is the procedure written for the bench operator; the lock is the jig that does not release the failed board. And the jig that fails good boards ends up like the
> overzealous hook: someone finds a way to go around it.

---

## Practical rules

What to do on Monday, separating evidence from opinion:

1. **A fast, headless suite before letting the agent loose.** A consensus among practitioners 🗣️; an agent without a sensor iterates blind.
2. **Test commands in `CLAUDE.md`**, and the session starts by running the suite ✅ (Anthropic docs) 🗣️ (Willison).
3. **Bug fix = a test that fails without the fix.** Confirm by reverting the fix 🗣️ (Akita, Seemann).
4. **Ask for the output, not the summary.** "All tests pass" alone is not evidence ✅ (Anthropic docs).
5. **Protect the test with a lock, not only with a request:** hook, required CI and review ✅ (Anthropic docs, GitHub); the effectiveness of read-only tests and of an explicit prompt comes from a stress
   benchmark ✅ (ImpossibleBench).
6. **A loosened assert is an alarm signal:** there is almost always a non-deterministic dependency that should be a fake (the `frank_investigator` case).
7. **Mutation testing on the critical modules** to measure whether the tests notice a defect. It is an informed opinion (Böckeler) with partial evidence (MutGen, ACH). It does not replace the human oracle.

## Evidence and caveats

- **Agents touching tests:** system cards and benchmarks are **stress scenarios**. The "Impossible Tasks" numbers cannot be compared across cards. In real repositories, only one study was found (Pinto, 2026),
  from one company and with a keyword filter.
- **TDD in the loop:** Böckeler's experiment is small and judged by an LLM. The two larger studies of 2026 measure different things (tests drawn from the requirements × tests the agent invents), and neither
  compares the two directly.
- **Productivity:** METR's RCT (2025-07-10; 16 devs, tools from early 2025) measured 19% more time with AI; DORA 2025 says that AI "still increases delivery instability" and is "an amplifier" ✅. Neither isolates
  the role of tests.
- **Embedded with AI:** poorly documented ground; left for the addendum, in the next version.
