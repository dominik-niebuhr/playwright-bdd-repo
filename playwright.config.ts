import { defineConfig } from "@playwright/test";
import { defineBddConfig } from "playwright-bdd";
import path from "path";
const rootDir = __dirname;
const sharedPaths = [
  path.resolve(rootDir, "shared/steps/**/*.steps.ts"),
  "../shared/fixtures.ts",
];

const testDir = defineBddConfig({
  features: "features/**/*.feature",
  steps: ["steps/**/*.steps.ts", "**/fixtures.ts", ...sharedPaths],
});

export default defineConfig({
  testDir,
});
