import { Tabela, type Coluna } from "../../components/Tabela";
import { data, moeda, numero, percentual } from "../../lib/formato";
import { CARTEIRA } from "../exemplo";

type Item = (typeof CARTEIRA.itens)[number];

export function Carteira() {
  const dados = CARTEIRA;
  const emAtivos = dados.itens.reduce((t, i) => t + Number(i.valor), 0);
  const colunas: Coluna<Item>[] = [
    {
      titulo: "Ativo",
      valor: (i) => i.ticker,
      mostrar: (i) => i.ticker,
      rodape: "Total em ativos",
    },
    {
      titulo: "Quantidade",
      numerica: true,
      valor: (i) => Number(i.quantidade),
      mostrar: (i) => numero(i.quantidade),
    },
    {
      titulo: "Preço médio",
      numerica: true,
      valor: (i) => Number(i.preco_medio),
      mostrar: (i) => moeda(i.preco_medio),
    },
    {
      titulo: "Preço atual",
      numerica: true,
      valor: (i) => Number(i.preco_atual),
      mostrar: (i) => (
        <span title={`Preço de ${data(i.data_preco)}`}>{moeda(i.preco_atual)}</span>
      ),
    },
    {
      titulo: "Valor",
      numerica: true,
      valor: (i) => Number(i.valor),
      mostrar: (i) => moeda(i.valor),
      rodape: moeda(emAtivos),
    },
    {
      titulo: "% do PL",
      numerica: true,
      valor: (i) => Number(i.percentual_pl),
      mostrar: (i) => percentual(i.percentual_pl),
      rodape: percentual(dados.itens.reduce((t, i) => t + Number(i.percentual_pl), 0)),
    },
  ];
  return (
    <>
      <h1>Carteira</h1>
      <Tabela colunas={colunas} linhas={dados.itens} chave={(i) => i.ativo_id} />
      <p>
        Caixa: <strong>{moeda(dados.caixa)}</strong> · PL:{" "}
        <strong>{moeda(dados.pl)}</strong>
      </p>
    </>
  );
}
