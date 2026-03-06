import { expect, test } from "@playwright/test";
import { AppPage } from "../pages/app.page";

test.describe("Critical flow", () => {
  test("user can submit hero form with valid data", async ({ page }) => {
    const app = new AppPage(page);
    const heroName = `QA Hero ${Date.now()}`;
    const alterEgo = "Automation";

    await app.goto();
    await app.expectLoaded();
    await app.openForm();

    await app.heroNameInput().fill(heroName);
    await app.heroAlterEgoInput().fill(alterEgo);
    await app.heroPowerSelect().selectOption({ label: "Really Smart" });
    await app.submitHeroButton().click();

    await expect(page.getByText("You submitted the following:")).toBeVisible();
    await expect(page.getByText(heroName)).toBeVisible();
    await expect(page.getByText(alterEgo)).toBeVisible();
  });

  test("user can complete stepper flow", async ({ page }) => {
    const app = new AppPage(page);
    const stepperName = "John QA";
    const stepperAddress = "Main Street 1";

    await app.goto();
    await app.expectLoaded();
    await app.openStepper();

    await app.stepperNameInput().fill(stepperName);
    await app.stepperNextButton(0).click();
    await app.stepperAddressInput().fill(stepperAddress);
    await app.stepperNextButton(1).click();

    await expect(page.getByText("You are now done!")).toBeVisible();
    await expect(page.getByText(`Name: ${stepperName}`)).toBeVisible();
    await expect(page.getByText(`Address: ${stepperAddress}`)).toBeVisible();
  });
});
