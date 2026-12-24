import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { FormularioBoleta } from "./FormularioBoleta";

const ativos = [{ id: 1, ticker: "ALFA3" }];

describe("formulário de boletas", () => {
  it("mostra o erro ao lado do campo e não envia", async () => {
    const aoLancar = vi.fn();
    render(<FormularioBoleta ativos={ativos} aoLancar={aoLancar} />);

    await userEvent.click(screen.getByRole("button", { name: "Lançar" }));

    expect(await screen.findByText("Escolha o ativo")).toBeInTheDocument();
    expect(screen.getByText("Informe a quantidade")).toBeInTheDocument();
    expect(aoLancar).not.toHaveBeenCalled();
  });

  it("envia no formato da API", async () => {
    const aoLancar = vi.fn().mockResolvedValue(undefined);
    render(<FormularioBoleta ativos={ativos} aoLancar={aoLancar} />);

    await userEvent.selectOptions(screen.getByLabelText("Ativo"), "1");
    await userEvent.type(screen.getByLabelText("Quantidade"), "100");
    await userEvent.type(screen.getByLabelText("Preço (R$)"), "24,50");
    await userEvent.click(screen.getByRole("button", { name: "Lançar" }));

    expect(aoLancar).toHaveBeenCalledWith(
      expect.objectContaining({ quantidade: "100", preco: "24.50" }),
    );
  });
});
