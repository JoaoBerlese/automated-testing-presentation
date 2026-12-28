"""Records the golden master: inputs and the output of Python 3's round().

The Python version is the trusted reference; the TypeScript version must give the
same result for every input. Run it again only when the reference changes (and
review the JSON diff before committing).

Usage: python3 -I scripts/record-golden.py
"""
import json
import random
import sys
from pathlib import Path

inputs = [n + 0.5 for n in range(-6, 6)]  # the ties
inputs += [0.49999999999999994, -0.49999999999999994, 2.4999, 2.5001, 1e15 + 0.5]
rng = random.Random(2026)  # fixed seed: the file is reproducible
inputs += [round(rng.uniform(-1000, 1000), 3) for _ in range(200)]

cases = [{"input": x, "python": round(x)} for x in inputs]
target = Path(__file__).resolve().parent.parent / "golden" / "round.json"
target.write_text(
    json.dumps({"reference": f"Python {sys.version.split()[0]} round()", "cases": cases}, indent=1) + "\n",
    encoding="utf-8",
)
print(f"{len(cases)} cases written to {target.name}")
