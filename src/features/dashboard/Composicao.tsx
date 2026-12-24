import { useCarteira } from "../../api/consultas";
import { moeda, percentual } from "../../lib/formato";

const CORES = ["var(--serie-1)", "var(--serie-2)", "var(--serie-3)", "var(--texto-2)"];

/** Onde está o dinheiro: os 3 maiores ativos, o resto somado e o caixa. */
export function Composicao({ fundoId }: { fundoId: number }) {
  const { data: carteira } = useCarteira(fundoId);
  if (!carteira || Number(carteira.pl) <= 0) return null;

  const ativos = carteira.itens
    .map((i) => ({ nome: i.ticker, valor: Number(i.valor) }))
    .sort((a, b) => b.valor - a.valor);
  const resto = ativos.slice(3).reduce((t, a) => t + a.valor, 0);
  const fatias = [
    ...ativos.slice(0, 3),
    ...(resto > 0 ? [{ nome: "Outros", valor: resto }] : []),
    { nome: "Caixa", valor: Number(carteira.caixa) },
  ].map((f, n) => ({
    ...f,
    cor: f.nome === "Caixa" ? CORES[3] : CORES[n % 3],
    parte: (f.valor / Number(carteira.pl)) * 100,
  }));

  return (
    <section className="cartao">
      <h2>Onde está o dinheiro</h2>
      <div className="barra" aria-hidden="true">
        {fatias.map((f) => (
          <div
            key={f.nome}
            style={{ width: `${Math.max(f.parte, 0)}%`, background: f.cor }}
          />
        ))}
      </div>
      <ul className="legenda">
        {fatias.map((f) => (
          <li key={f.nome}>
            <strong>
              <span className="ponto" style={{ background: f.cor }} />
              {f.nome}
            </strong>
            <span>{moeda(f.valor)}</span>
            <span className="rotulo">{percentual(f.parte)} do PL</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
