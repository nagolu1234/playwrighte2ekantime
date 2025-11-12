import { test, expect } from "@playwright/test";
require("dotenv").config();


test("admin login and save state", async ({ page }) => {
  test.setTimeout(180000);
  // Step 1: Go to Google sign-in
  await page.goto("https://accounts.google.com/");
  await page.fill('input[type="email"]', process.env.ADMIN_EMAIL!);
  await page.click("#identifierNext");

  await page.fill('input[type="password"]', process.env.ADMIN_PASSWORD!);
  await page.waitForTimeout(3000);
  await page.click("#passwordNext");
  await page.waitForTimeout(20000); // Wait for login to complete
  await page.waitForSelector("(//h1[@class='bjVOw'][normalize-space()='Norman Ricky'])[2]", { timeout: 60000 });


  // SAVE SESSION
  await page.context().storageState({ path: "storage/adminAuth.json" });

  console.log("✅ Gmail session saved!");
});
