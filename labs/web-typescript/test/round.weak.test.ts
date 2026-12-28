// WEAK suite: it passes, covers 100% of the lines... and does not bite.
// It only tests values away from the tie, where Python's round and Math.round
// agree. If someone swaps the tie rule, no test fails.
import { describe, expect, it } from "vitest";
import { roundLikePython } from "../src/round";

describe("roundLikePython (weak suite)", () => {
  it("rounds down below the half", () => {
    expect(roundLikePython(2.3)).toBe(2);
  });

  it("rounds up above the half", () => {
    expect(roundLikePython(2.7)).toBe(3);
  });

  it("returns an integer", () => {
    expect(Number.isInteger(roundLikePython(1.5))).toBe(true);
  });
});
