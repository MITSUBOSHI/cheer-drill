import { test, expect } from "@playwright/test";

test.describe("checklist progress", () => {
  test("checklist persists across reload and shows master badge on list", async ({
    page,
  }) => {
    await page.goto("/jumps/toe-touch");

    const tips = page.getByTestId("tip-check");
    const count = await tips.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      await tips.nth(i).click();
    }
    await expect(page.getByText("すべてクリア！すごい！")).toBeVisible();

    // リロードしてもチェック状態が保持される
    await page.reload();
    await expect(page.getByText("すべてクリア！すごい！")).toBeVisible();

    // 一覧ページにマスターバッジと進捗サマリーが表示される
    await page.goto("/jumps");
    await expect(page.getByText(/マスター 1\/\d+/)).toBeVisible();
    await expect(
      page.getByRole("link", { name: /マスター済み.*トゥタッチ/ })
    ).toBeVisible();
  });
});
