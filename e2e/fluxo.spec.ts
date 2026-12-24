import { expect, test } from "@playwright/test";

test("login, aplicação, boleta e dashboard", async ({ page }) => {
  const marca = Date.now().toString().slice(-7);

  await page.goto("/entrar");
  await page.getByRole("button", { name: "Criar uma conta" }).click();
  await page.getByLabel("E-mail").fill(`e2e${marca}@teste.dev`);
  await page.getByLabel(/Senha/).fill("senha-de-teste-e2e");
  await page.getByRole("button", { name: "Criar conta" }).click();

  page.once("dialog", (d) => d.accept("Fundo E2E"));
  await page.getByRole("button", { name: "Novo fundo" }).click();

  await page.getByRole("link", { name: "Carteira" }).click();
  const ativo = page.locator("form").filter({ hasText: "Cadastrar ativo" });
  await ativo.getByLabel("Ticker").fill(`E${marca}`);
  await ativo.getByLabel("Nome").fill("Ativo de teste");
  await ativo.getByRole("button", { name: "Cadastrar" }).click();
  await expect(ativo.getByLabel("Ticker")).toHaveValue("");

  await page.getByRole("link", { name: "Boletas" }).click();
  const aplicacao = page.locator("form").filter({ hasText: "Aplicação ou resgate" });
  await aplicacao.getByLabel("Cotista").fill("Ana");
  await aplicacao.getByLabel("Valor (R$)").fill("1.000,00");
  await aplicacao.getByRole("button", { name: "Registrar" }).click();
  await expect(page.getByRole("cell", { name: "Ana" })).toBeVisible();

  const boleta = page.locator("form").filter({ hasText: "Nova boleta" });
  await boleta.getByLabel("Ativo").selectOption({ label: `E${marca}` });
  await boleta.getByLabel("Quantidade").fill("10");
  await boleta.getByLabel("Preço (R$)").fill("50,00");
  await boleta.getByRole("button", { name: "Lançar" }).click();
  await expect(page.getByRole("cell", { name: `E${marca}` })).toBeVisible();

  await page.getByRole("link", { name: "Dashboard" }).click();
  await expect(page.getByText(/R\$\s1\.000,00/)).toBeVisible();
  await expect(page.getByText("1,000000")).toBeVisible();
});
