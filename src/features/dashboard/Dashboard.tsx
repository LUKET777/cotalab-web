import { lazy, Suspense, useState } from "react";
import { useCotas, useRentabilidade } from "../../api/consultas";
import { Estado } from "../../components/Estado";
import { Indicador } from "../../components/Indicador";
import { useFundo } from "../../components/Layout";
import { data, moeda, percentual, valorCota } from "../../lib/formato";
import { Assistente } from "../assistente/Assistente";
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
      <h1>Dashboard</h1>
      <Estado
        consulta={cotas}
        vazio={(d) => d.length === 0}
        mensagemVazio="Sem cotas ainda. Registre a primeira aplicação em Boletas."
      >
        {(serie) => {
          const ultima = serie[serie.length - 1];
          const mes = rentabilidade.data?.no_mes;
          return (
            <>
              <div className="indicadores">
                <Indicador
                  titulo="Patrimônio líquido"
                  valor={moeda(ultima.pl)}
                  detalhe={`em ${data(ultima.data)}`}
                />
                <Indicador titulo="Cota" valor={valorCota(ultima.valor_cota)} />
                <Indicador
                  titulo="Rentabilidade no mês"
                  valor={percentual(mes?.fundo)}
                  detalhe={`CDI: ${percentual(mes?.cdi)}`}
                />
                <Indicador
                  titulo="Acumulada"
                  valor={percentual(rentabilidade.data?.acumulado?.fundo)}
                  detalhe={`CDI: ${percentual(rentabilidade.data?.acumulado?.cdi)}`}
                />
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
      <Assistente fundoId={fundo.id} />
    </>
  );
}
