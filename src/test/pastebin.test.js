const { expect } = require("@wdio/globals");
const HomePage = require("@pages/home.page");

describe("Practice Form Test", () => {
  before(async () => {
    await HomePage.open();
    await HomePage.createNewPaste(
      "Hello from WebDriver",
      "10 Minutes",
      "helloweb"
    );
  });

  it("Expiration option should be 10 Minutes", async () => {
    // await HomePage.pasteExpirationSelect.waitForDisplayed({ timeout: 3000 });
    await expect(HomePage.pasteExpirationSelect).toHaveValue("10M");
  });

  it("Title should be helloweb", async () => {
    await expect(HomePage.pasteNameTitleInput).toHaveValue("helloweb");
  });

  it("Code should be Hello from WebDriver", async () => {
    await expect(HomePage.newPasteTextarea).toHaveValue("Hello from WebDriver");
  });
});

/*
 * Automate the following script:
 * Open https://pastebin.com/ or a similar service in any browser.
 * Create 'New Paste' with the following attributes:
 * Code: "Hello from WebDriver"
 * Paste Expiration: "10 Minutes"
 * Paste Name / Title: "helloweb"
 */
