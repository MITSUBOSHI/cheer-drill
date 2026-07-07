import { test, expect } from "@playwright/test";

test.describe("quiz page", () => {
  test("shows category selection first", async ({ page }) => {
    await page.goto("/quiz");
    await expect(page.getByText("どのクイズに挑戦する？")).toBeVisible();
    await expect(
      page.getByRole("button", { name: /すべて/ })
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: /アームモーション/ })
    ).toBeVisible();
    await expect(page.getByRole("button", { name: /キック/ })).toBeVisible();
  });

  test("can play through a turn quiz (4 questions)", async ({ page }) => {
    await page.goto("/quiz");
    await page.getByRole("button", { name: /ターン/ }).click();

    for (let i = 1; i <= 4; i++) {
      await expect(page.getByText(`第 ${i} 問 / 4`)).toBeVisible();
      await page.getByTestId("quiz-choice").first().click();
    }

    await expect(page.getByText("結果発表!")).toBeVisible({ timeout: 5000 });
    await expect(
      page.getByRole("button", { name: "もう一回チャレンジ！" })
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "カテゴリをえらびなおす" })
    ).toBeVisible();
  });

  test("can go back to category selection mid-quiz", async ({ page }) => {
    await page.goto("/quiz");
    await page.getByRole("button", { name: /ジャンプ/ }).click();
    await expect(page.getByText("第 1 問 / 5")).toBeVisible();
    await page
      .getByRole("button", { name: "← カテゴリをえらびなおす" })
      .click();
    await expect(page.getByText("どのクイズに挑戦する？")).toBeVisible();
  });
});
