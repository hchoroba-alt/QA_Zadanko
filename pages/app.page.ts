import { expect, Locator, Page } from "@playwright/test";

export class AppPage {
  constructor(private readonly page: Page) {}

  async goto(): Promise<void> {
    await this.page.goto("/");
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/angular-qa-recruitment-app/);
    await expect(this.page.locator("body")).toBeVisible();
  }

  navLink(label: "Welcome" | "Form" | "Stepper"): Locator {
    return this.page.getByRole("link", { name: label });
  }

  async openForm(): Promise<void> {
    await this.navLink("Form").click();
    await expect(this.page).toHaveURL(/\/form$/);
  }

  async openStepper(): Promise<void> {
    await this.navLink("Stepper").click();
    await expect(this.page).toHaveURL(/\/stepper$/);
  }

  welcomeStatus(): Locator {
    return this.page.getByText("Recruitment app is running!");
  }

  heroNameInput(): Locator {
    return this.page.getByLabel("Name", { exact: true });
  }

  heroAlterEgoInput(): Locator {
    return this.page.getByLabel("Alter Ego");
  }

  heroPowerSelect(): Locator {
    return this.page.getByLabel("Hero Power");
  }

  submitHeroButton(): Locator {
    return this.page.getByRole("button", { name: "Submit" });
  }

  newHeroButton(): Locator {
    return this.page.getByRole("button", { name: "New Hero" });
  }

  stepperNameInput(): Locator {
    return this.page.getByLabel("Name *");
  }

  stepperAddressInput(): Locator {
    return this.page.getByLabel("Address *");
  }

  stepperNextButton(index: number): Locator {
    return this.page.locator("button.mat-stepper-next").nth(index);
  }

  stepperResetButton(): Locator {
    return this.page.getByRole("button", { name: "Reset" });
  }
}
