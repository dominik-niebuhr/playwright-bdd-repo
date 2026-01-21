import { test as base, createBdd } from "playwright-bdd";
import { ExamplePage } from "./pom";

type Fixtures = {
  examplePage: ExamplePage;
};

export const test = base.extend<Fixtures>({
  examplePage: async ({ page }, use) => use(new ExamplePage(page)),
});

export const { BeforeScenario, Given, When, Then } = createBdd(test);
