import { expect, test } from "@playwright/test";

test("keeps the mobile hero clear of the navbar and viewport bottom", async ({
  page,
}) => {
  for (const viewport of [
    { width: 320, height: 568 },
    { width: 375, height: 667 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("/");

    const layout = await page.evaluate(() => {
      const navbar = document.querySelector(".navbar")!.getBoundingClientRect();
      const eyebrow = document.querySelector(".eyebrow")!.getBoundingClientRect();
      const actions = document
        .querySelector(".hero-actions")!
        .getBoundingClientRect();

      return {
        navbarBottom: navbar.bottom,
        eyebrowTop: eyebrow.top,
        actionsBottom: actions.bottom,
        viewportBottom: window.innerHeight,
      };
    });

    expect(layout.eyebrowTop).toBeGreaterThanOrEqual(layout.navbarBottom + 16);
    expect(layout.actionsBottom).toBeLessThanOrEqual(layout.viewportBottom - 16);
    await expect(page.getByRole("link", { name: "see my work" })).toBeVisible();
    await expect(page.getByRole("link", { name: "let's talk" })).toBeVisible();
  }
});
