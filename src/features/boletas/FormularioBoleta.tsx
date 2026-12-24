import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Campo } from "../../components/Campo";
import { hoje, paraApi } from "../../lib/formato";
import { esquemaBoleta, type DadosBoleta } from "./esquema";

export function FormularioBoleta({
  ativos,
  aoLancar,
}: {
  ativos: { id: number; ticker: string }[];
  aoLancar: (dados: DadosBoleta) => Promise<unknown>;
}) {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<DadosBoleta>({
    resolver: zodResolver(esquemaBoleta),
    defaultValues: { tipo: "compra", data: hoje(), ativo_id: "" },
  });

  const enviar = handleSubmit(async (dados) => {
    try {
      await aoLancar({
        ...dados,
        quantidade: paraApi(dados.quantidade),
        preco: paraApi(dados.preco),
      });
      reset({
        tipo: dados.tipo,
        data: dados.data,
        ativo_id: "",
        quantidade: "",
        preco: "",
      });
    } catch (e) {
      setError("root", { message: (e as Error).message });
    }
  });

  return (
    <form className="cartao" onSubmit={enviar} noValidate>
      <h2>Nova boleta</h2>
      <Campo rotulo="Ativo" erro={errors.ativo_id?.message}>
        <select {...register("ativo_id")}>
          <option value="">Escolha</option>
          {ativos.map((a) => (
            <option key={a.id} value={a.id}>
              {a.ticker}
            </option>
          ))}
        </select>
      </Campo>
      <Campo rotulo="Operação">
        <select {...register("tipo")}>
          <option value="compra">Compra</option>
          <option value="venda">Venda</option>
        </select>
      </Campo>
      <Campo rotulo="Data" erro={errors.data?.message}>
        <input type="date" max={hoje()} {...register("data")} />
      </Campo>
      <Campo rotulo="Quantidade" erro={errors.quantidade?.message}>
        <input inputMode="decimal" {...register("quantidade")} />
      </Campo>
      <Campo rotulo="Preço (R$)" erro={errors.preco?.message}>
        <input inputMode="decimal" {...register("preco")} />
      </Campo>
      {errors.root && (
        <p className="mensagem-erro" role="alert">
          {errors.root.message}
        </p>
      )}
      <button className="principal" disabled={isSubmitting}>
        {isSubmitting ? "Enviando..." : "Lançar"}
      </button>
    </form>
  );
}
