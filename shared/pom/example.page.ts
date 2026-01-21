import { Page } from "@playwright/test";

export class ExamplePage {
  readonly #page: Page;

  readonly exampleButton = () => 
    this.#page.getByRole("button", { name: "Example" });

  constructor(page: Page) {
    this.#page = page;
  }
}
