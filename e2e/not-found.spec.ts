import { test, expect } from "@playwright/test";

test.describe("not-found handling", () => {
  test("an unmatched route returns a real 404 status", async ({ request }) => {
    const res = await request.get("/this-page-does-not-exist");
    expect(res.status()).toBe(404);
  });

  test("a missing case study returns 404, not 200", async ({
    request,
    page,
  }) => {
    const res = await request.get("/work/this-slug-does-not-exist");
    expect(res.status()).toBe(404);

    await page.goto("/work/this-slug-does-not-exist");
    await expect(page.getByRole("heading", { level: 2 })).toContainText(
      "doesn't exist",
    );
    await page.getByRole("link", { name: /Back to all work/ }).click();
    await expect(page).toHaveURL(/\/work$/);
  });

  test("a missing blog post returns 404, not 200", async ({
    request,
    page,
  }) => {
    const res = await request.get("/blog/this-slug-does-not-exist");
    expect(res.status()).toBe(404);

    await page.goto("/blog/this-slug-does-not-exist");
    await expect(page.getByRole("heading", { level: 2 })).toContainText(
      "doesn't exist",
    );
  });
});

test.describe("SEO infrastructure", () => {
  test("sitemap and robots respond", async ({ request }) => {
    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.ok()).toBeTruthy();
    const sitemapBody = await sitemap.text();
    expect(sitemapBody).toContain("www.macrostudio.dev");
    expect(sitemapBody).toContain("/engage");
    expect(sitemapBody).toContain("/privacy");

    const robots = await request.get("/robots.txt");
    expect(robots.ok()).toBeTruthy();
  });
});
