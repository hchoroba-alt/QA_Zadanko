import { expect, test } from "@playwright/test";
import { AppPage } from "../pages/app.page";

test.describe("Validation", () => {
  test("submit is blocked for empty required fields after reset", async ({ page }) => {
    const app = new AppPage(page);

    await app.goto();
    await app.expectLoaded();
    await app.openForm();
    await app.newHeroButton().click();

    await expect(app.submitHeroButton()).toBeDisabled();
    await expect(app.heroNameInput()).toHaveValue("");
    await expect(app.heroPowerSelect()).toHaveValue("");
  });
});
