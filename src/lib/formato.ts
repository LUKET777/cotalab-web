// Todo valor exibido passa por aqui: nada de "R$ " escrito na mão.
const moedaBR = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const percentualBR = new Intl.NumberFormat("pt-BR", {
  style: "percent",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const cotaBR = new Intl.NumberFormat("pt-BR", {
  minimumFractionDigits: 6,
  maximumFractionDigits: 6,
});
const numeroBR = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 8 });
// datas vêm como "AAAA-MM-DD": em UTC para o dia não "voltar" no nosso fuso
const dataBR = new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC" });

type Numerico = string | number;

export const moeda = (v: Numerico) => moedaBR.format(Number(v));
/** A API manda percentuais já multiplicados por 100: 8.33 -> "8,33%". */
export const percentual = (v: Numerico | null | undefined) =>
  v === null || v === undefined ? "—" : percentualBR.format(Number(v) / 100);
export const valorCota = (v: Numerico) => cotaBR.format(Number(v));
export const numero = (v: Numerico) => numeroBR.format(Number(v));
export const data = (iso: string) =>
  dataBR.format(new Date(`${iso.slice(0, 10)}T00:00:00Z`));
export const hoje = () => new Date().toLocaleDateString("sv-SE"); // AAAA-MM-DD local

/** Aceita "1.234,56" ou "1234.56" e devolve no formato da API. */
export function paraApi(texto: string): string {
  const limpo = texto.trim().replace(/\s/g, "");
  return limpo.includes(",") ? limpo.replace(/\./g, "").replace(",", ".") : limpo;
}
