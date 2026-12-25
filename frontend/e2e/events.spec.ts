import { expect, test } from "@playwright/test";

test("keeps two event cards in a three-column row with the third column empty", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");

  const grid = page.locator(".events-grid");
  const cards = grid.locator(".event-card");
  await expect(cards).toHaveCount(2);

  const desktopLayout = await page.evaluate(() => {
    const gridElement = document.querySelector(".events-grid")!;
    const cardRects = [...gridElement.querySelectorAll(".event-card")].map(
      (card) => card.getBoundingClientRect(),
    );
    return {
      columns: getComputedStyle(gridElement).gridTemplateColumns
        .trim()
        .split(/\s+/).length,
      first: { x: cardRects[0].x, y: cardRects[0].y },
      second: { x: cardRects[1].x, y: cardRects[1].y },
    };
  });

  expect(desktopLayout.columns).toBe(3);
  expect(desktopLayout.first.y).toBeCloseTo(desktopLayout.second.y, 0);
  expect(desktopLayout.first.x).toBeLessThan(desktopLayout.second.x);

  for (const [width, expectedColumns] of [
    [768, 2],
    [375, 1],
  ]) {
    await page.setViewportSize({ width, height: 900 });
    const columnCount = await grid.evaluate(
      (element) => getComputedStyle(element).gridTemplateColumns.trim().split(/\s+/).length,
    );
    expect(columnCount).toBe(expectedColumns);
  }
});
