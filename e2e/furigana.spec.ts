import { test, expect, type Page } from "@playwright/test";
import { categories } from "../src/data/categories";

async function expectCompleteReadings(page: Page) {
  const uncovered = await page.locator("body").evaluate((body) => {
    const walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT);
    const missing: string[] = [];
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const parent = node.parentElement;
      if (!parent || parent.closest("ruby, script, style, iframe, audio, video")) continue;
      if (!parent.getClientRects().length) continue;
      if (/[\p{Script=Han}\p{Script=Latin}]/u.test(node.textContent ?? "")) {
        missing.push(node.textContent!.trim());
      }
    }
    return missing;
  });
  expect.soft(uncovered, page.url()).toEqual([]);
}

test.beforeEach(async ({ page }) => {
  await page.route(/youtube\.com|\.(mp3|mp4)(\?|$)/, (route) => route.abort());
  await page.goto("/");
  await page.getByRole("button", { name: "ふりがな OFF", exact: true }).click();
  await expect(page.getByRole("button", { name: "ふりがな ON", exact: true })).toHaveAttribute("aria-pressed", "true");
});

test("all public pages and every technique have readings for kanji and Latin text", async ({ page }) => {
  test.setTimeout(90000);
  const routes = ["/", "/quiz", "/baystars", "/diana-kids",
    ...categories.flatMap((category) => [
      `/${category.path}`,
      ...category.motions.map((motion) => `/${category.path}/${motion.slug}`),
    ]),
  ];
  for (const route of routes) {
    await page.goto(route);
    await expect(page.getByRole("button", { name: "ふりがな ON", exact: true })).toHaveAttribute("aria-pressed", "true");
    await expectCompleteReadings(page);
  }
});

test("mobile menu, persistence and OFF remain usable", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "メニューを開く" }).click();
  await expectCompleteReadings(page);
  await expect(page.locator('nav[aria-label="スマートフォンメニュー"] rt', { hasText: "べいすたーず" })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("button", { name: "ふりがな ON", exact: true })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "ふりがな ON", exact: true }).click();
  await expect(page.locator("ruby")).toHaveCount(0);
  await page.reload();
  await expect(page.getByRole("button", { name: "ふりがな OFF", exact: true })).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator("ruby")).toHaveCount(0);
});

test("quiz choices and results have readings", async ({ page }) => {
  await page.goto("/quiz");
  await page.getByRole("button", { name: /ターン/ }).click();
  for (let i = 1; i <= 4; i++) {
    await expect(page.getByTestId("quiz-choice").first()).toBeEnabled();
    await expectCompleteReadings(page);
    await page.getByTestId("quiz-choice").first().click();
    if (i < 4) await expect(page.getByTestId("quiz-choice").first()).toBeEnabled();
  }
  await expect(page.getByRole("button", { name: /もう/ })).toBeVisible();
  await expectCompleteReadings(page);
});

test("shared page error, content and additional classes have readings", async ({ page }) => {
  await page.goto("/diana-kids");
  await page.getByPlaceholder("パスワード").fill("wrongpass");
  await page.getByRole("button", { name: /入/ }).click();
  await expect(page.locator("form .text-red-500")).toBeVisible();
  await expectCompleteReadings(page);
  await page.getByPlaceholder("パスワード").fill("diana2006");
  await page.getByRole("button", { name: /入/ }).click();
  await expect(page.locator("audio").first()).toBeVisible();
  await expectCompleteReadings(page);
  await page.getByRole("checkbox").check();
  await expectCompleteReadings(page);
});
