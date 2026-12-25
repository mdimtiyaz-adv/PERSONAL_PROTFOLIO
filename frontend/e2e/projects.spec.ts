import { expect, test } from "@playwright/test";

test("renders backend projects and keeps case-study interactions", async ({ page }) => {
  await page.goto("/");

  const cards = page.locator(".project-stack-card");
  await expect(cards).toHaveCount(6);

  const firstCard = cards.first();
  await expect(
    firstCard.getByRole("heading", { name: "Aapat saathi" }),
  ).toBeVisible();
  await expect(firstCard.locator(".project-tech-list")).toContainText(
    "React.js",
  );
  await expect(firstCard.locator("img")).toHaveAttribute(
    "src",
    /aapat-saathi\.webp/,
  );
  await expect(firstCard.getByRole("link", { name: "GitHub ↗" })).toHaveAttribute(
    "href",
    "https://github.com/mdimtiyaz-adv/Aapat_Saathi",
  );

  await firstCard
    .getByRole("button", { name: "Read the case study for Aapat saathi" })
    .click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(
    dialog.getByRole("heading", { name: "Aapat saathi" }),
  ).toBeVisible();
});

test("shows projects in a three-column grid without deck animation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");

  const cards = page.locator(".project-stack-card");
  await expect(cards).toHaveCount(6);
  const desktopCards = await cards.evaluateAll((elements) =>
    elements.map((card) => {
      const rect = card.getBoundingClientRect();
      const style = getComputedStyle(card);
      return {
        x: rect.x,
        y: rect.y,
        width: rect.width,
        height: rect.height,
        position: style.position,
        transform: style.transform,
      };
    }),
  );

  expect(desktopCards[0].width).toBeLessThanOrEqual(400);
  expect(desktopCards[0].height).toBeLessThan(600);
  expect(desktopCards[0].y).toBeCloseTo(desktopCards[1].y, 0);
  expect(desktopCards[0].y).toBeCloseTo(desktopCards[2].y, 0);
  expect(desktopCards[0].x).toBeLessThan(desktopCards[1].x);
  expect(desktopCards[1].x).toBeLessThan(desktopCards[2].x);
  expect(desktopCards[3].y).toBeGreaterThan(desktopCards[0].y);
  expect(desktopCards[3].x).toBeCloseTo(desktopCards[0].x, 0);
  expect(desktopCards[4].x).toBeCloseTo(desktopCards[1].x, 0);
  expect(desktopCards[5].x).toBeCloseTo(desktopCards[2].x, 0);
  expect(desktopCards.every((card) => card.position === "relative" && card.transform === "none")).toBe(true);

  await page.setViewportSize({ width: 768, height: 900 });
  const tabletCards = await cards.evaluateAll((elements) =>
    elements.map((card) => {
      const rect = card.getBoundingClientRect();
      return { x: rect.x, y: rect.y };
    }),
  );
  expect(tabletCards[0].y).toBeCloseTo(tabletCards[1].y, 0);
  expect(tabletCards[0].x).toBeLessThan(tabletCards[1].x);

  await page.setViewportSize({ width: 375, height: 667 });
  const mobileCards = await cards.evaluateAll((elements) =>
    elements.map((card) => {
      const rect = card.getBoundingClientRect();
      return { x: rect.x, y: rect.y };
    }),
  );
  expect(mobileCards[0].x).toBeCloseTo(mobileCards[1].x, 0);
  expect(mobileCards[1].y).toBeGreaterThan(mobileCards[0].y);
});

test("shows loading while the projects request is pending", async ({ page }) => {
  await page.route("**/api/projects", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 250));
    await route.continue();
  });

  await page.goto("/");
  await expect(page.getByText("Loading projects…")).toBeVisible();
  await expect(page.locator(".project-stack-card")).toHaveCount(6);
});

test("shows an empty response and retries a failed projects request", async ({
  page,
}) => {
  let shouldFail = true;
  await page.route("**/api/projects", async (route) => {
    if (shouldFail) {
      await route.fulfill({
        status: 503,
        contentType: "application/json",
        body: JSON.stringify({ error: "Projects are temporarily unavailable." }),
      });
      return;
    }
    await route.continue();
  });

  await page.goto("/");
  await expect(
    page.getByText("Projects are temporarily unavailable."),
  ).toBeVisible();
  shouldFail = false;
  await page.getByRole("button", { name: "Try again" }).click();
  await expect(page.locator(".project-stack-card")).toHaveCount(6);

  await page.unroute("**/api/projects");
  await page.route("**/api/projects", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: "[]",
    }),
  );
  await page.reload();
  await expect(
    page.getByText("No projects are available right now."),
  ).toBeVisible();
});
