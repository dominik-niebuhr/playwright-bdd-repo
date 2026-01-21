import { Given, When, Then } from "../fixtures";

Given("I have a step definition", async ({ examplePage }) => {
  console.log("Given step executed");
});

When("I run the test", async ({ examplePage }) => {
  console.log("When step executed");
});

Then("it should pass", async ({ examplePage }) => {
  console.log("Then step executed");
});
