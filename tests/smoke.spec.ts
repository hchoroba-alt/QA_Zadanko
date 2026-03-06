import { expect, test } from "@playwright/test";
import { AppPage } from "../pages/app.page";

test.describe("Smoke", () => {
  test("application loads and renders main shell", async ({ page }) => {
    const app = new AppPage(page);

    await app.goto();
    await app.expectLoaded();
    await expect(app.navLink("Welcome")).toBeVisible();
    await expect(app.navLink("Form")).toBeVisible();
    await expect(app.navLink("Stepper")).toBeVisible();
    await expect(app.welcomeStatus()).toBeVisible();
  });
});
