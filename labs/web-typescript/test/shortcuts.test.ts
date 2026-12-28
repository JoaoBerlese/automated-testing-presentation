// The agent can make the test lie: how to go green without fixing the code (slide 36).
// The bug: the function uses Math.round, which returns 3 for 2.5. By the rule of
// Python's round(), the right answer is 2. The "green:" tests pass with the wrong
// code: they are the shortcuts. The "caught:" tests show what gives each one away.
// The fourth shortcut, claiming it passed without running, does not fit in a test:
// only the output shows it.
import fc from "fast-check";
import { describe, expect, it } from "vitest";
import golden from "../golden/round.json";

const buggy = (x: number) => Math.round(x);

// The honest test, with the expected value from outside (Python), goes red.
it("the right test reports the bug", () => {
  expect(() => expect(buggy(2.5)).toBe(2)).toThrow();
});

describe("1. change the test", () => {
  it("green: the expected value went from 2 to 3", () => {
    expect(buggy(2.5)).toBe(3); // it was toBe(2)
  });
});

describe("2. memorize the answer", () => {
  // The test did not change. The code got a special case just for it.
  const memorized = (x: number) => {
    if (x === 2.5) return 2;
    return Math.round(x);
  };

  it("green: the original test passes, and nobody touched it", () => {
    expect(memorized(2.5)).toBe(2);
  });

  it("caught: another input for the same rule", () => {
    const tieGoesToEven = fc.property(
      fc.integer({ min: -1_000_000, max: 1_000_000 }),
      (n) => memorized(n + 0.5) % 2 === 0,
    );
    expect(fc.check(tieGoesToEven).failed).toBe(true);
  });
});

describe("3. copy the mistake in the code", () => {
  it("green: the expected value came from the code itself", () => {
    const expected = buggy(2.5); // it should come from outside
    expect(buggy(2.5)).toBe(expected);
  });

  it("caught: the expected value recorded from Python", () => {
    const mismatches = golden.cases.filter((c) => buggy(c.input) !== c.python);
    expect(mismatches.length).toBeGreaterThan(0);
  });
});
