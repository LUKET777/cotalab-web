import { describe, expect, it } from "vitest";
import { separarEventos } from "../assistente/sse";
import { serieDoPeriodo } from "./serie";

const cota = (data: string, valor_cota: string, cdi: string) => ({
  data,
  valor_cota,
  cdi_acumulado: cdi,
  pl: "0",
});

describe("série do gráfico", () => {
  it("recomeça em 0% no início do período", () => {
    const serie = serieDoPeriodo(
      [
        cota("2026-01-05", "1", "0"),
        cota("2026-11-20", "2", "10"),
        cota("2026-12-11", "2.2", "21"),
      ],
      "1M",
    );
    expect(serie).toHaveLength(2);
    expect(serie[0].fundo).toBe(0);
    expect(serie[1].fundo).toBeCloseTo(10);
    expect(serie[1].cdi).toBeCloseTo(10);
  });
});

describe("streaming do assistente", () => {
  it("guarda o evento que chegou pela metade", () => {
    const { eventos, resto } = separarEventos(
      'data: {"tipo":"texto","texto":"a"}\n\ndata: {"ti',
    );
    expect(eventos).toEqual([{ tipo: "texto", texto: "a" }]);
    expect(resto).toBe('data: {"ti');
  });
});
