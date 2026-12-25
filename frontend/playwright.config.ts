import { defineConfig, devices } from "@playwright/test";
import path from "node:path";

const backendJar = path.resolve(
  process.cwd(),
  "..",
  "backend",
  "target",
  "portfolio-backend-1.0-SNAPSHOT.jar",
);
const apiBaseUrl = "http://localhost:7070/api";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: false,
  workers: 1,
  reporter: "list",
  use: {
    baseURL: "http://localhost:3000",
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        reducedMotion: "reduce",
      },
    },
  ],
  webServer: [
    {
      command: "node e2e/mock-resend.mjs",
      url: "http://127.0.0.1:7071/health",
      reuseExistingServer: false,
      timeout: 30_000,
    },
    {
      command: `java -jar "${backendJar}"`,
      url: `${apiBaseUrl}/projects`,
      reuseExistingServer: false,
      timeout: 60_000,
      env: {
        RESEND_API_KEY: "playwright-test-key",
        RESEND_FROM_EMAIL: "Portfolio <noreply@example.test>",
        CONTACT_TO_EMAIL: "owner@example.test",
        RESEND_API_URL: "http://127.0.0.1:7071/emails",
      },
    },
    {
      command: "npm run dev -- --hostname 0.0.0.0 --port 3000",
      url: "http://localhost:3000",
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
      env: {
        NEXT_PUBLIC_API_BASE_URL: apiBaseUrl,
      },
    },
  ],
});
