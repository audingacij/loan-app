import { Locator, Page } from "@playwright/test";

export class LoanPage {
  readonly URL = "http://localhost:3000";
  readonly page: Page;
  readonly amountField: Locator;
  readonly monthlyPayment: Locator;
  readonly errorMessage: Locator;
  readonly applyButton: Locator;
  readonly usernameField: Locator;
  readonly passwordField: Locator;
  readonly loginContinueButton: Locator;
  readonly finalContinueButton: Locator;
  readonly finalSuccessButton: Locator;
  readonly imageButton1: Locator;
  readonly imageButton2: Locator;

  constructor(page: Page) {
    this.page = page;
    this.amountField = page.getByTestId(
      "id-small-loan-calculator-field-amount",
    );
    this.monthlyPayment = page.getByTestId(
      "ib-small-loan-calculator-field-monthlyPayment",
    );
    this.errorMessage = page.getByTestId(
      "id-small-loan-calculator-field-error",
    );
    this.applyButton = page.getByTestId("id-small-loan-calculator-field-apply");
    this.usernameField = page.getByTestId("login-popup-username-input");
    this.passwordField = page.getByTestId("login-popup-password-input");
    this.loginContinueButton = page.getByTestId("login-popup-continue-button");
    this.finalContinueButton = page.getByTestId("final-page-continue-button");
    this.finalSuccessButton = page.getByTestId("final-page-success-ok-button");
    this.imageButton1 = page.getByTestId("id-image-element-button-image-1");
    this.imageButton2 = page.getByTestId("id-image-element-button-image-2");
  }

  async open() {
    await this.page.goto(this.URL);
  }

  async enterAmount(value: string) {
    await this.amountField.fill(value);
  }

  async apply() {
    await this.applyButton.click();
  }

  async login(username: string, password: string) {
    await this.usernameField.fill(username);
    await this.passwordField.fill(password);
    await this.loginContinueButton.click();
  }

  async finishFlow() {
    await this.finalContinueButton.click();
    await this.finalSuccessButton.click();
  }

  async scrollImage1() {
    await this.imageButton1.scrollIntoViewIfNeeded();
    await this.imageButton1.click();
  }

  async scrollImage2() {
    await this.imageButton2.scrollIntoViewIfNeeded();
    await this.imageButton2.click();
  }
}
