import { lazy, Suspense, useState } from "react";
import { Indicador } from "../../components/Indicador";
import { data, moeda, percentual, valorCota } from "../../lib/formato";
import { COTAS } from "../exemplo";
import { PERIODOS, serieDoPeriodo, type NomeDoPeriodo } from "./serie";

// a biblioteca de gráfico é pesada: só baixa quando o dashboard abre
const Grafico = lazy(() => import("./Grafico"));

export function Dashboard() {
  const serie = COTAS;
  const [periodo, setPeriodo] = useState<NomeDoPeriodo>("12M");
  const ultima = serie[serie.length - 1];
  const resultado = (Number(ultima.valor_cota) / Number(serie[0].valor_cota) - 1) * 100;

  return (
    <>
      <h1>Dashboard</h1>
      <div className="indicadores">
        <Indicador
          titulo="Patrimônio líquido"
          valor={moeda(ultima.pl)}
          detalhe={`em ${data(ultima.data)}`}
        />
        <Indicador titulo="Cota" valor={valorCota(ultima.valor_cota)} />
        <Indicador
          titulo="Acumulada"
          valor={percentual(resultado)}
          detalhe={`CDI: ${percentual(ultima.cdi_acumulado)}`}
        />
      </div>
      <section className="cartao">
        <div className="cabecalho">
          <h2>Cota contra o CDI</h2>
          <div role="group" aria-label="Período">
            {(Object.keys(PERIODOS) as NomeDoPeriodo[]).map((p) => (
              <button key={p} aria-pressed={p === periodo} onClick={() => setPeriodo(p)}>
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
}
