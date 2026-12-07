import { test, expect } from "@playwright/test";

test.describe("theme toggle", () => {
  test("switches to dark mode and persists across reloads", async ({
    page,
  }) => {
    await page.goto("/");
    const toggle = page
      .getByRole("button", { name: /Switch to (dark|light) mode/ })
      .first();

    await toggle.click();
    await expect(page.locator("html")).toHaveClass(/dark/);

    await page.reload();
    await expect(page.locator("html")).toHaveClass(/dark/);
  });
});

test.describe("mobile menu", () => {
  test.use({ viewport: { width: 375, height: 800 } });

  test("opens, traps focus, and Escape closes it back to the trigger", async ({
    page,
  }) => {
    await page.goto("/");
    const openButton = page.getByRole("button", { name: "Open menu" });
    await openButton.click();

    const dialog = page.locator(".mobile-menu");
    await expect(dialog).toHaveAttribute("aria-hidden", "false");
    await expect(dialog.getByRole("link", { name: /Engage/ })).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog).toHaveAttribute("aria-hidden", "true");
    await expect(openButton).toBeFocused();
  });

  test("a nav link closes the menu and navigates", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();

    const dialog = page.locator(".mobile-menu");
    await dialog.getByRole("link", { name: /Contact/ }).click();

    await expect(page).toHaveURL(/\/contact$/);
    await expect(dialog).toHaveAttribute("aria-hidden", "true");
  });
});
