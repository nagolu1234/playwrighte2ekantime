import { test } from "@playwright/test";
import * as dotenv from "dotenv";
dotenv.config();

test("clinician login and save state", async ({ page }) => {
    test.setTimeout(180000);
  await page.goto(
    "https://working.kantimehealth.net/identity/v2/Accounts/Authorize?product=hh"
  );
  await page
    .getByRole("textbox", { name: "User Name" })
    .fill(process.env.CLINICIAN_EMAIL!);
  
  await page
    .getByRole("textbox", { name: "Password" })
    .fill(process.env.CLINICIAN_PASSWORD!);
  
  await page.getByRole("button", { name: "Login" }).click();

  await page.waitForURL(
    "https://working.kantimehealth.net/HH/Z1/UI/Common/DashboardMaster.aspx",
    {
      timeout: 90000,
      waitUntil: "domcontentloaded",
    }
  );

  await page.context().storageState({ path: "storage/clinicianAuth.json" });

  console.log("✅ Clinician session saved!");
  
});
