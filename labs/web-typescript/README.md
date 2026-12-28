# Lab `web-typescript`: Python's round and the test that does not bite

**What it demonstrates.** Python 3's `round()` rounds an exact half to the **even** number (`round(2.5) == 2`),
and JavaScript's `Math.round` rounds it up (`Math.round(2.5) === 3`). Porting the rule from Python to TypeScript
with `Math.round` breaks exactly at the boundary. `src/round.ts` implements Python's rule.

There are two suites for the same function. Both pass in `npm test`:

| Suite | What it tests | Line coverage | Mutation score (Stryker) |
|---|---|---|---|
| `test/round.weak.test.ts` | Only values far from the tie, plus "returns an integer" | 100% (branch 83.33%) | **43.75%**: 7 mutants killed, 9 survivors |
| `test/round.strong.test.ts` | The ties, positive and negative, and the difference from `Math.round` | — | **100%**: 16 of 16 killed |

The weak suite **runs every line** and still does not notice that someone swapped the tie rule (`floor % 2 === 0` →
`!==`, `floor + 1` → `floor - 1`...). It is the picture of "coverage is not quality" and of the test that does not
bite. Mutation testing is the automatic way to **prove that the test bites**: Stryker injects defects into the code
(mutants) and demands that some test fail.

Numbers measured on 2026-11-15, with the versions pinned in `package.json`.

## Property-based and golden master

- `test/round.property.test.ts` (fast-check): on a tie the result is even; the result never moves away by more than
  0.5. The same property applied to `Math.round` fails on the first case, with counterexample `0` (0.5 → 1).
- `test/round.golden.test.ts`: compares with `golden/round.json`, 217 cases recorded from Python 3's `round()` by
  `scripts/record-golden.py` (fixed seed). The reference is Python, not the new code. Re-record it only if the
  reference changes, reviewing the diff of the JSON.

## Commands

```bash
npm install
npm test                 # every suite (Vitest): anatomy, weak, strong, property, golden, shortcuts, see it fail
npm run coverage:weak    # line/branch coverage of the weak suite
npm run mutation:weak    # Stryker with the weak suite: 43.75%
npm run mutation:strong  # Stryker with the strong suite: 100%
```

## Where it appears in the deck

- **Slide 7** (anatomy of a test): `test/anatomy.test.ts`, arrange/act/assert with the oracle coming from Python's rule.
- **Slide 14** (coverage is not quality): the numbers of the weak suite.
- **Slide 18** (property-based): `test/round.property.test.ts`.
- **Slide 19** (golden master): `golden/round.json` and the golden test.
- **Slide 20** (mutation testing: testing the tests): the mutant that survives the weak suite and dies in the strong one.
- **Slide 36** (the agent can make the test lie): `test/shortcuts.test.ts`, the shortcuts that pass with the wrong
  function and what catches each one.
- **Slide 37** (only trust a test you have seen fail): `test/see-it-fail.test.ts`, the test with 2.5 that notices the bug
  and the one with 2.4 that passes either way.

## Versions

Vitest 5.1.2, `@vitest/coverage-v8` 5.1.2, fast-check 4.11.1, `@stryker-mutator/core` and
`@stryker-mutator/vitest-runner` 10.3.0 (2026-12-28).

- **Node:** use 24. On 25 the tests also pass, but Vitest 5 does not list it as supported, and `npm` warns.
- **fast-check:** stays on version 4. Version 5 removed the `check` function, which `test/shortcuts.test.ts` uses.
- **`npm audit`:** 3 moderate warnings remain, from the `minimatch` that comes with Stryker, with no fix yet. It is a
  development tool.
