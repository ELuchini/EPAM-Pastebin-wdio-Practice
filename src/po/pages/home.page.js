const BasePage = require("./base.page");

class HomePage extends BasePage {
  constructor() {
    super("https://pastebin.com/");
  }

  get newPasteTextarea() {
    return $("#postform-text");
  }

  get pasteExpirationSelect() {
    return $("#postform-expiration");
  }

  get pasteExpirationDropdown() {
    return $("#select2-postform-expiration-container");
  }

  get pasteExpirationOption() {
    return $("[id^='select2'][id$='-10M']");
    // return $("#select2-postform-expiration-result-p8zk-10M"); Por lo visto tiene parte del id variable.
    //return $("#select2-postform-expiration-result-glss-1D");
  }

  get pasteNameTitleInput() {
    return $("#postform-name");
  }

  get createNewPasteButton() {
    return $("button.btn.-big[type=submit]");
  }

  async createNewPaste(code, expiration, title) {
    await this.newPasteTextarea.waitForDisplayed({ timeout: 5000 });
    await this.newPasteTextarea.setValue(code);

    await this.pasteExpirationDropdown.waitForClickable({ timeout: 3000 });
    await this.pasteExpirationDropdown.click();
    await this.expirationSelect(expiration).click();
    //selectByAttribute('value', 'AR')

    await this.pasteNameTitleInput.waitForDisplayed({ timeout: 3000 });
    await this.pasteNameTitleInput.setValue(title);

    // await this.createNewPasteButton.click();
  }

  /**
   *
   * @param {"10 Minutes"| "1 Hour" | "1 Day" | "1 Week" | "2 Weeks" | "1 Month" | "6 Months" | "1 Year"} exp
   * @returns
   */

  expirationSelect(exp) {
    const selectors = {
      "10 minutes": "10M",
      "1 hour": "1H",
      "1 day": "1D",
      "1 week": "1W",
      "2 weeks": "2W",
      "1 month": "1M",
      "6 months": "6M",
      "1 year": "1Y",
    };

    return $(`[id^='select2'][id$='-${selectors[exp.toLowerCase()]}']`);
  }
}

module.exports = new HomePage();
