import { useCotas } from "../../api/consultas";
import { Estado } from "../../components/Estado";
import { Indicador } from "../../components/Indicador";
import { useFundo } from "../../components/Layout";
import { Tabela } from "../../components/Tabela";
import { data, moeda, percentual, valorCota } from "../../lib/formato";

export function Historico() {
  const cotas = useCotas(useFundo().id);

  return (
    <>
      <h1>Histórico de cotas</h1>
      <Estado
        consulta={cotas}
        vazio={(d) => d.length === 0}
        mensagemVazio="Sem cotas ainda."
      >
        {(linhas) => {
          const ultima = linhas[linhas.length - 1];
          return (
            <>
              <div className="indicadores">
                <Indicador
                  destaque
                  titulo="Cota atual"
                  valor={valorCota(ultima.valor_cota)}
                />
                <Indicador
                  titulo="CDI acumulado"
                  valor={percentual(ultima.cdi_acumulado)}
                />
                <Indicador titulo="Dias registrados" valor={String(linhas.length)} />
              </div>
              <Tabela
                linhas={[...linhas].reverse()}
                chave={(c) => c.data}
                colunas={[
                  { titulo: "Data", valor: (c) => c.data, mostrar: (c) => data(c.data) },
                  {
                    titulo: "PL",
                    numerica: true,
                    valor: (c) => Number(c.pl),
                    mostrar: (c) => moeda(c.pl),
                  },
                  {
                    titulo: "Cota",
                    numerica: true,
                    valor: (c) => Number(c.valor_cota),
                    mostrar: (c) => valorCota(c.valor_cota),
                  },
                  {
                    titulo: "CDI acumulado",
                    numerica: true,
                    valor: (c) => Number(c.cdi_acumulado),
                    mostrar: (c) => percentual(c.cdi_acumulado),
                  },
                ]}
              />
            </>
          );
        }}
      </Estado>
    </>
  );
}
