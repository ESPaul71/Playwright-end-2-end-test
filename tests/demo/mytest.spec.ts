import { test, expect } from "@playwright/test";

test("Should go to homepage with the correct title", async ({ page }) => {
  await page.goto("https://katalon-demo-cura.herokuapp.com/");

  await expect(page).toHaveTitle("CURA Healthcare Service");

  await expect(page.locator("//h1")).toHaveText("CURA Healthcare Service");
});


test.only("Should do something", {tag: "@Smoke"}, async ({ page }, testInfo) => {

});