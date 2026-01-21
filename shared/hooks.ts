import { BeforeScenario } from "./fixtures";

BeforeScenario(async ({ page }) => {
  await page.goto("/");
});
