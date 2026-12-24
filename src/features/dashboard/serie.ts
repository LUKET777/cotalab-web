type Cota = { data: string; valor_cota: string; cdi_acumulado?: string | null };

export const PERIODOS = { "1M": 1, "6M": 6, "12M": 12 } as const;
export type NomeDoPeriodo = keyof typeof PERIODOS;

/** Recorta o período e recomeça cota e CDI em 0% no primeiro dia dele. */
export function serieDoPeriodo(cotas: Cota[], periodo: NomeDoPeriodo) {
  const ultima = cotas.at(-1);
  if (!ultima) return [];
  const corte = new Date(`${ultima.data}T00:00:00Z`);
  corte.setUTCMonth(corte.getUTCMonth() - PERIODOS[periodo]);
  const limite = corte.toISOString().slice(0, 10);

  const recorte = cotas.filter((c) => c.data >= limite);
  const base = recorte[0];
  const cdiBase = 1 + Number(base.cdi_acumulado ?? 0) / 100;

  return recorte.map((c) => ({
    data: c.data,
    fundo: (Number(c.valor_cota) / Number(base.valor_cota) - 1) * 100,
    cdi: ((1 + Number(c.cdi_acumulado ?? 0) / 100) / cdiBase - 1) * 100,
    cota: Number(c.valor_cota),
  }));
}
