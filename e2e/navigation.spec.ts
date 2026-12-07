import { test, expect } from "@playwright/test";

test.describe("primary navigation", () => {
  test("home page loads with the right title", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/MacroStudio\.dev/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "built to ship",
    );
  });

  test("desktop nav links go to the right pages", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 1000 });
    await page.goto("/");

    const nav = page.getByRole("navigation");
    await nav.getByRole("link", { name: "Work", exact: true }).click();
    await expect(page).toHaveURL(/\/work$/);
    await expect(page).toHaveTitle(/Work/);

    await nav.getByRole("link", { name: "Studio", exact: true }).click();
    await expect(page).toHaveURL(/\/studio$/);
    await expect(page).toHaveTitle(/Studio/);

    await nav.getByRole("link", { name: "Engage", exact: true }).click();
    await expect(page).toHaveURL(/\/engage$/);
    await expect(page).toHaveTitle(/How we engage/);

    await nav.getByRole("link", { name: "Contact", exact: true }).click();
    await expect(page).toHaveURL(/\/contact$/);
    await expect(page).toHaveTitle(/Contact/);
  });

  test("a case study opens from the work index", async ({ page }) => {
    await page.goto("/work");
    await page.getByRole("link", { name: /TaxFlow MTD/ }).click();
    await expect(page).toHaveURL(/\/work\/taxflow-mtd$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "TaxFlow MTD",
    );
  });

  test("footer links to Notes and Privacy", async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("contentinfo")
      .getByRole("link", { name: "Notes" })
      .click();
    await expect(page).toHaveURL(/\/blog$/);

    await page.goto("/");
    await page
      .getByRole("contentinfo")
      .getByRole("link", { name: "Privacy" })
      .click();
    await expect(page).toHaveURL(/\/privacy$/);
  });

  test("engage page's booking CTA goes to contact", async ({ page }) => {
    await page.goto("/engage");
    await page.getByRole("link", { name: "Book a call →" }).click();
    await expect(page).toHaveURL(/\/contact$/);
  });
});
