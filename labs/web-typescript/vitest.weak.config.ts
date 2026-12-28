import { defineConfig } from "vitest/config";

// Used only by Stryker (npm run mutation:weak) and by coverage:weak.
export default defineConfig({ test: { include: ["test/**/*.weak.test.ts"] } });
