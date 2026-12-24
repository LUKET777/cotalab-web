// Dados de exemplo, usados até o front ser ligado na API (PP-32).
export const ATIVOS = [
  { id: 1, ticker: "ALFA3" },
  { id: 2, ticker: "BETA4" },
  { id: 3, ticker: "GAMA" },
];

export const CARTEIRA = {
  data: "2026-12-11",
  itens: [
    {
      ativo_id: 1,
      ticker: "ALFA3",
      quantidade: "1000",
      preco_medio: "20",
      preco_atual: "25",
      data_preco: "2026-12-11",
      valor: "25000",
      percentual_pl: "19.23",
    },
    {
      ativo_id: 2,
      ticker: "BETA4",
      quantidade: "500",
      preco_medio: "60",
      preco_atual: "68",
      data_preco: "2026-12-11",
      valor: "34000",
      percentual_pl: "26.15",
    },
    {
      ativo_id: 3,
      ticker: "GAMA",
      quantidade: "40",
      preco_medio: "1000",
      preco_atual: "1000",
      data_preco: "2026-12-11",
      valor: "40000",
      percentual_pl: "30.77",
    },
  ],
  caixa: "31000",
  pl: "130000",
};
