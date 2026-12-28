import { defineConfig } from "vitest/config";

// npm test: runs every suite.
export default defineConfig({ test: { include: ["test/**/*.test.ts"] } });
