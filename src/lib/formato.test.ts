import { describe, expect, it } from "vitest";
import { data, moeda, paraApi, percentual } from "./formato";

// o Intl usa espaço inseparável entre "R$" e o número
const limpo = (t: string) => t.replace(/\s/g, " ");

describe("formatação brasileira", () => {
  it("formata reais", () => {
    expect(limpo(moeda("130000.00"))).toBe("R$ 130.000,00");
  });
  it("formata percentual", () => {
    expect(percentual("8.3333")).toBe("8,33%");
    expect(percentual(null)).toBe("—");
  });
  it("não muda o dia por causa do fuso", () => {
    expect(data("2026-12-11")).toBe("11/12/2026");
  });
  it("converte o número digitado", () => {
    expect(paraApi("1.234,56")).toBe("1234.56");
    expect(paraApi("10.5")).toBe("10.5");
  });
});
