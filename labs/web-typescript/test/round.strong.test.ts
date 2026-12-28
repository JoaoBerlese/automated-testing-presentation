// STRONG suite: attacks the boundary, where Python and JS differ.
import { describe, expect, it } from "vitest";
import { roundLikePython } from "../src/round";

describe("roundLikePython (strong suite)", () => {
  it.each([
    [0.5, 0],
    [1.5, 2],
    [2.5, 2],
    [3.5, 4],
    [-0.5, 0],
    [-1.5, -2],
    [-2.5, -2],
  ])("tie %d goes to the even number: %d", (input, expected) => {
    expect(roundLikePython(input)).toBe(expected);
  });

  it.each([
    [2.4999, 2],
    [2.5001, 3],
    [-2.4999, -2],
    [-2.5001, -3],
  ])("off the tie, rounds to the nearest: %d -> %d", (input, expected) => {
    expect(roundLikePython(input)).toBe(expected);
  });

  it("differs from Math.round exactly on the tie", () => {
    expect(Math.round(2.5)).toBe(3);
    expect(roundLikePython(2.5)).toBe(2);
  });
});
