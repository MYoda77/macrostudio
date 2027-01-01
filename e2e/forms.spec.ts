import { test, expect } from "@playwright/test";

// These tests exercise the client-side validation and the graceful-failure
// path (no RESEND_API_KEY is configured for CI/local test runs), not a real
// send — that's intentional, it keeps the suite deterministic without secrets.

test.describe("contact form", () => {
  test("switches from the Cal.com tab to the message form", async ({
    page,
  }) => {
    await page.goto("/contact");
    await expect(
      page.getByRole("button", { name: "Book a call" }),
    ).toHaveAttribute("aria-pressed", "true");

    await page.getByRole("button", { name: "Send a message" }).click();
    await expect(
      page.getByRole("button", { name: "Send a message" }),
    ).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByLabel("Your name")).toBeVisible();
  });

  test("rejects an empty submission without hitting the network", async ({
    page,
  }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Send a message" }).click();

    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.locator(".form-error")).toHaveText(
      "Please fill in every field.",
    );
  });

  test("the honeypot field is present but visually hidden", async ({
    page,
  }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Send a message" }).click();

    const honeypot = page.locator("#hp-check");
    await expect(honeypot).toBeAttached();
    await expect(page.locator(".field.hp")).toHaveCSS("opacity", "0");
  });

  test("a real submission fails gracefully without a configured Resend key", async ({
    page,
  }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Send a message" }).click();

    await page.getByLabel("Your name").fill("Playwright Test");
    await page.getByLabel("Email").fill("test@example.com");
    await page.getByLabel("What are you building?").fill("A smoke test.");
    await page.getByRole("button", { name: "Send enquiry" }).click();

    await expect(page.locator(".form-error")).toContainText(
      /unavailable|try again/i,
    );
  });
});

test("asking for a Tempo invitation opens a prefilled message", async ({
  page,
}) => {
  await page.goto("/work/tempo-workforce");
  await page.getByRole("link", { name: "Ask for an invitation" }).click();

  await expect(page.getByLabel("Your message")).toHaveValue(/invitation code/);
});

test.describe("newsletter form", () => {
  test("the honeypot field is present but visually hidden", async ({
    page,
  }) => {
    await page.goto("/");
    const honeypot = page.locator('input[name="hp-check-nl"]');
    await expect(honeypot).toBeAttached();
    await expect(honeypot).toHaveCSS("opacity", "0");
  });

  test("a real submission fails gracefully without a configured Resend key", async ({
    page,
  }) => {
    await page.goto("/");
    await page
      .getByLabel("Occasional notes on what we're building")
      .fill("test@example.com");
    await page.getByRole("button", { name: "Subscribe" }).click();

    await expect(page.locator(".form-error")).toContainText(
      /unavailable|try again/i,
    );
  });
});
