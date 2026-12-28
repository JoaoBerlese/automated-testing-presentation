// Golden master (slide 19): the recorded output of Python's round() is the reference.
// Written by scripts/record-golden.py; the TypeScript version must match all of it.
import { expect, it } from "vitest";
import golden from "../golden/round.json";
import { roundLikePython } from "../src/round";

it.each(golden.cases)("$input -> $python", ({ input, python }) => {
  expect(roundLikePython(input)).toBe(python);
});
