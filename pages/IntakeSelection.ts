import { Page } from "@playwright/test";
import { BasePage } from "../pages/basePage";
export class intakeSelectionPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  //Methods specific to Intake Selection Page can be added here
  async selectIntakeOption(
    branchLabel: any,
    locationLabel: any,
    firstName: any
  ) {
    await this.page.click("#MainContent_drp_Branch");
        await this.page.selectOption("#MainContent_drp_Branch", {
          label: branchLabel});
    await this.page.click("#MainContent_ddl_LOB");
    await this.page.selectOption("#MainContent_ddl_LOB", {
      label: locationLabel});
      await this.page.locator("#MainContent_txtFirstname").click();
      await this.page.locator("#MainContent_txtFirstname").fill(firstName);
  }
}
