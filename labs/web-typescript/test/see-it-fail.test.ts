// Only trust a test you have seen fail (slide 37).
// Two tests for the same bug (Math.round in place of Python's rule). Both are green
// after the fix; only one of them noticed the bug.
import { describe, expect, it } from "vitest";
import { roundLikePython } from "../src/round";

type Round = (x: number) => number;
const buggy: Round = Math.round;
const fixed: Round = roundLikePython;

const testWith25 = (round: Round) => expect(round(2.5)).toBe(2);
const testWith24 = (round: Round) => expect(round(2.4)).toBe(2);

describe("test with 2.5: notices the bug", () => {
  it("fails with the bug", () => {
    expect(() => testWith25(buggy)).toThrow();
  });
  it("passes with the fix", () => {
    testWith25(fixed);
  });
});

describe("test with 2.4: passes either way", () => {
  it("passes with the bug", () => {
    testWith24(buggy);
  });
  it("passes with the fix", () => {
    testWith24(fixed);
  });
});
