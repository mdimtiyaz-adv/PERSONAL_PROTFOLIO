import { expect, test } from "@playwright/test";

test.beforeEach(async ({ request }) => {
  await request.post("http://127.0.0.1:7071/reset");
});

test("sends the contact form once through the backend and local email stub", async ({
  page,
  request,
}) => {
  const contactRequests: string[] = [];
  page.on("request", (browserRequest) => {
    if (browserRequest.url().endsWith("/api/contact")) {
      contactRequests.push(browserRequest.url());
    }
  });

  await page.goto("/book");
  await page.getByLabel("Name").fill("Playwright Test");
  await page.getByLabel("Email").fill("playwright@example.test");
  await page.getByLabel("Subject").fill("Portfolio integration test");
  await page.getByLabel("Message").fill("Testing the contact integration.");

  const submitButton = page.locator(".booking-form button[type=submit]");
  await submitButton.click();
  await expect(submitButton).toBeDisabled();
  await expect(submitButton).toContainText("sending...");
  await page.locator(".booking-form").evaluate((form) => {
    (form as HTMLFormElement).requestSubmit();
  });
  await expect(
    page.getByText("Thanks — your request was sent successfully."),
  ).toBeVisible();
  expect(contactRequests).toEqual(["http://localhost:7070/api/contact"]);

  const statsResponse = await request.get("http://127.0.0.1:7071/stats");
  const stats = (await statsResponse.json()) as {
    count: number;
    messages: Array<{ subject: string; text: string }>;
  };
  expect(stats.count).toBe(1);
  expect(stats.messages[0]).toMatchObject({
    subject: "Portfolio integration test",
  });
  expect(stats.messages[0].text).toContain("Email: playwright@example.test");
  expect(stats.messages[0].text).toContain(
    "Testing the contact integration.",
  );
});

test("shows the backend validation message on the form", async ({ page }) => {
  await page.route("**/api/contact", (route) =>
    route.fulfill({
      status: 400,
      contentType: "application/json",
      body: JSON.stringify({
        error: "Name, email, subject, and message are required.",
      }),
    }),
  );

  await page.goto("/book");
  await page.getByLabel("Name").fill("Playwright Test");
  await page.getByLabel("Email").fill("playwright@example.test");
  await page.getByLabel("Subject").fill("Validation test");
  await page.getByLabel("Message").fill("Trigger server validation response.");
  await page.getByRole("button", { name: /send message/i }).click();

  await expect(
    page.locator(".booking-status-error"),
  ).toHaveText("Name, email, subject, and message are required.");
});
