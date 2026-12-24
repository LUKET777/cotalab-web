import { defineConfig } from "@playwright/test";

// precisa da API em localhost:8000 (veja o README)
export default defineConfig({
  testDir: "e2e",
  use: {
    baseURL: "http://localhost:5173",
    locale: "pt-BR",
    timezoneId: "America/Sao_Paulo",
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm run dev",
    url: "http://localhost:5173",
    reuseExistingServer: true,
  },
});
