import { z } from "zod";
import { hoje, paraApi } from "../../lib/formato";

const positivo = (nome: string) =>
  z
    .string()
    .min(1, `Informe ${nome}`)
    .refine((v) => /^\d{1,10}(\.\d{1,8})?$/.test(paraApi(v)), "Digite um número válido")
    .refine((v) => Number(paraApi(v)) > 0, "Deve ser maior que zero");

export const esquemaBoleta = z.object({
  ativo_id: z.string().min(1, "Escolha o ativo"),
  tipo: z.enum(["compra", "venda"]),
  data: z
    .string()
    .min(1, "Informe a data")
    .refine((d) => d <= hoje(), "A data não pode ser futura"),
  quantidade: positivo("a quantidade"),
  preco: positivo("o preço"),
});

export type DadosBoleta = z.infer<typeof esquemaBoleta>;
