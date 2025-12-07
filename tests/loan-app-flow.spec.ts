import { test, expect } from "@playwright/test";
import { LoanPage } from "../src/pages/LoanPage";

let loan: LoanPage;

test.beforeEach(async ({ page }) => {
  await page.route("**/api/loan-calc?amount=500&period=12", async (route) => {
    await route.fulfill({
      json: { paymentAmountMonthly: "42.8" },
    });
  });

  loan = new LoanPage(page);
  await loan.open();
});

test("verify default state, payment amount is visible", async () => {
  await expect(loan.monthlyPayment).toBeVisible();
  const txt = await loan.monthlyPayment.textContent();
  const value = txt?.replace("€", "").trim();
  expect(value).toBe("42.8");
});

test("validate error for amount field", async ({ page }) => {
  await page.route("**/api/loan-calc?amount=0&period=12", async (route) => {
    await route.fulfill({ status: 400 });
  });
  await loan.enterAmount("0");
  await expect(loan.errorMessage).toBeVisible();
  await loan.enterAmount("500");
  await expect(loan.errorMessage).toBeHidden();
  await loan.apply();
  await loan.login("user", "pwd");
  await loan.finishFlow();
});

test("redirect flow", async () => {
  await loan.scrollImage1();
  await expect(loan.amountField).toBeInViewport();
  await loan.scrollImage2();
  await expect(loan.amountField).toBeInViewport();
});
