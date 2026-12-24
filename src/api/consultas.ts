import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { enviar, obter, type Tipos } from "./cliente";

export const useFundos = () =>
  useQuery({
    queryKey: ["fundos"],
    queryFn: () => obter<Tipos["FundoResponse"][]>("/fundos"),
  });

export const useAtivos = () =>
  useQuery({
    queryKey: ["ativos"],
    queryFn: () => obter<Tipos["AtivoResponse"][]>("/ativos"),
  });

function useDoFundo<T>(fundoId: number, recurso: string) {
  return useQuery({
    queryKey: ["fundo", fundoId, recurso],
    queryFn: () => obter<T>(`/fundos/${fundoId}/${recurso}`),
  });
}

export const useCarteira = (id: number) =>
  useDoFundo<Tipos["CarteiraResponse"]>(id, "carteira");
export const useCotas = (id: number) => useDoFundo<Tipos["CotaResponse"][]>(id, "cotas");
export const useRentabilidade = (id: number) =>
  useDoFundo<Tipos["RentabilidadeResponse"]>(id, "rentabilidade");
export const useBoletas = (id: number) =>
  useDoFundo<Tipos["BoletaResponse"][]>(id, "boletas");
export const useMovimentacoes = (id: number) =>
  useDoFundo<Tipos["MovimentacaoResponse"][]>(id, "movimentacoes");

/** Qualquer gravação invalida o cache: a tela atualiza sem recarregar a página. */
export function useGravar<T>(caminho: string, metodo = "POST") {
  const cache = useQueryClient();
  return useMutation({
    mutationFn: (corpo: T) => enviar(caminho, corpo, metodo),
    onSuccess: () => cache.invalidateQueries(),
  });
}
