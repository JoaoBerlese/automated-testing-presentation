// Python 3's round() sends an exact half to the EVEN neighbor (banker's rounding):
//   round(0.5) == 0, round(1.5) == 2, round(2.5) == 2
// JavaScript's Math.round sends the half up: Math.round(2.5) === 3.
// Porting a rule from Python to TypeScript with Math.round changes the result
// exactly at the boundary.

/** Rounds to an integer the way Python 3's round() does (half to even). */
export function roundLikePython(x: number): number {
  const floor = Math.floor(x);
  const rest = x - floor; // exact for |x| < 2^52
  if (rest < 0.5) return floor;
  if (rest > 0.5) return floor + 1;
  return floor % 2 === 0 ? floor : floor + 1; // tie: go to the even one
}
