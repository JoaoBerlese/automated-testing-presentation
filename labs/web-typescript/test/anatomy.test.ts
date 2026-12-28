// Anatomy of a test (slide 7): arrange, act, assert and the oracle.
import { expect, it } from "vitest";
import { roundLikePython } from "../src/round";

it("a tie goes to the even number", () => {
  // Arrange: an input right on the tie
  const input = 2.5;
  // Act: call the unit under test
  const result = roundLikePython(input);
  // Assert: compare with the oracle (Python's round gives 2)
  expect(result).toBe(2);
});
