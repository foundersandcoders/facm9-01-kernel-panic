import { defineConfig } from "vitest/config";

// Database tests: need a running local Supabase and its keys in the environment.
export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.db.test.ts"],
    fileParallelism: false,
  },
});
