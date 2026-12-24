import { lazy, Suspense, useState } from "react";
import { Link } from "react-router";
import type { Tipos } from "../../api/cliente";
import { useCotas, useRentabilidade } from "../../api/consultas";
import { Estado } from "../../components/Estado";
import { useFundo } from "../../components/Layout";
import { data, moeda, percentual, valorCota } from "../../lib/formato";
import { Assistente } from "../assistente/Assistente";
import { Composicao } from "./Composicao";
import { PERIODOS, serieDoPeriodo, type NomeDoPeriodo } from "./serie";

// a biblioteca de gráfico é pesada: só baixa quando o dashboard abre
const Grafico = lazy(() => import("./Grafico"));

export function Dashboard() {
  const fundo = useFundo();
  const cotas = useCotas(fundo.id);
  const rentabilidade = useRentabilidade(fundo.id);
  const [periodo, setPeriodo] = useState<NomeDoPeriodo>("12M");

  return (
    <>
      <header>
        <h1>{fundo.nome}</h1>
        <Link className="botao-destaque" to="/boletas">
          Nova boleta
        </Link>
      </header>
      <Estado
        consulta={cotas}
        vazio={(d) => d.length === 0}
        mensagemVazio="Sem cotas ainda. Registre a primeira aplicação em Boletas."
      >
        {(serie) => {
          const ultima = serie[serie.length - 1];
          const r = rentabilidade.data;
          return (
            <>
              <div className="resumo">
                <section className="cartao destaque" aria-label="Valor da cota">
                  <span className="rotulo">Valor da cota em {data(ultima.data)}</span>
                  <div className="cota">{valorCota(ultima.valor_cota)}</div>
                  <div className="numeros">
                    <div>
                      <span>Patrimônio líquido</span>
                      <strong>{moeda(ultima.pl)}</strong>
                    </div>
                    <div>
                      <span>Acumulada</span>
                      <strong>{percentual(r?.acumulado?.fundo)}</strong>
                    </div>
                    <div>
                      <span>CDI no período</span>
                      <strong>{percentual(r?.acumulado?.cdi)}</strong>
                    </div>
                  </div>
                </section>
                <div className="lateral">
                  <Retorno titulo="No mês" periodo={r?.no_mes} />
                  <Retorno titulo="12 meses" periodo={r?.doze_meses} />
                </div>
              </div>
              <section className="cartao">
                <div className="cabecalho">
                  <h2>Cota contra o CDI</h2>
                  <div role="group" aria-label="Período">
                    {(Object.keys(PERIODOS) as NomeDoPeriodo[]).map((p) => (
                      <button
                        key={p}
                        aria-pressed={p === periodo}
                        onClick={() => setPeriodo(p)}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
                <Suspense fallback={<div className="esqueleto alto" />}>
                  <Grafico serie={serieDoPeriodo(serie, periodo)} />
                </Suspense>
              </section>
            </>
          );
        }}
      </Estado>
      <Composicao fundoId={fundo.id} />
      <Assistente fundoId={fundo.id} />
    </>
  );
}

function Retorno({
  titulo,
  periodo,
}: {
  titulo: string;
  periodo: Tipos["RentabilidadeResponse"]["no_mes"] | undefined;
}) {
  const negativo = Number(periodo?.fundo) < 0;
  return (
    <div className="cartao indicador">
      <span className="rotulo">{titulo}</span>
      <strong className={negativo ? "negativo" : "positivo"}>
        {percentual(periodo?.fundo)}
      </strong>
      <span className="rotulo">CDI {percentual(periodo?.cdi)}</span>
    </div>
  );
}
