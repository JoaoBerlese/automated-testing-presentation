import { defineConfig } from "vitest/config";

// Used only by Stryker (npm run mutation:strong).
export default defineConfig({ test: { include: ["test/**/*.strong.test.ts"] } });
