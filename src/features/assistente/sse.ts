export type Evento =
  | { tipo: "texto"; texto: string }
  | { tipo: "ferramenta"; nome: string }
  | { tipo: "erro"; mensagem: string }
  | { tipo: "fim"; consultas: { ferramenta: string; dados: string }[] };

/** Junta os pedaços que chegam pela rede e devolve os eventos completos. */
export function separarEventos(acumulado: string): { eventos: Evento[]; resto: string } {
  const partes = acumulado.split("\n\n");
  const resto = partes.pop() ?? "";
  const eventos = partes
    .filter((p) => p.startsWith("data: "))
    .map((p) => JSON.parse(p.slice(6)) as Evento);
  return { eventos, resto };
}
