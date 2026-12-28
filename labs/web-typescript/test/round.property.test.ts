// Property-based (slide 18): instead of examples, properties that hold for any
// input. fast-check draws 100 cases per property and, when one fails, shrinks it
// to the smallest counterexample.
import fc from "fast-check";
import { expect, it } from "vitest";
import { roundLikePython } from "../src/round";

const tieGoesToEven = (round: (x: number) => number) =>
  fc.property(fc.integer({ min: -1_000_000, max: 1_000_000 }), (n) => {
    const r = round(n + 0.5);
    return r % 2 === 0; // on a tie, the result is always even
  });

it("on a tie, the result is even", () => {
  fc.assert(tieGoesToEven(roundLikePython));
});

it("never moves more than a half away from the input", () => {
  fc.assert(
    fc.property(fc.double({ min: -1e6, max: 1e6, noNaN: true }), (x) => {
      const r = roundLikePython(x);
      return Number.isInteger(r) && Math.abs(x - r) <= 0.5;
    }),
  );
});

it("the same property catches Math.round", () => {
  expect(() => fc.assert(tieGoesToEven(Math.round))).toThrow(/Counterexample/);
});
