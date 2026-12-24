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

export const COTAS = [
  { data: "2026-12-07", pl: "100000", valor_cota: "1.00000000", cdi_acumulado: "0" },
  { data: "2026-12-08", pl: "101000", valor_cota: "1.01000000", cdi_acumulado: "0.045" },
  { data: "2026-12-09", pl: "126000", valor_cota: "1.05000000", cdi_acumulado: "0.090" },
  { data: "2026-12-10", pl: "132000", valor_cota: "1.10000000", cdi_acumulado: "0.135" },
  { data: "2026-12-11", pl: "130000", valor_cota: "1.08333333", cdi_acumulado: "0.180" },
];
