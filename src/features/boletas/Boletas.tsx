import { useState, type FormEvent } from "react";
import type { Tipos } from "../../api/cliente";
import { useAtivos, useBoletas, useGravar, useMovimentacoes } from "../../api/consultas";
import { Campo } from "../../components/Campo";
import { Estado } from "../../components/Estado";
import { useFundo } from "../../components/Layout";
import { Tabela } from "../../components/Tabela";
import { data, hoje, moeda, numero, paraApi } from "../../lib/formato";
import { FormularioBoleta } from "./FormularioBoleta";
import { ImportarNota } from "./ImportarNota";

export function Boletas() {
  const fundo = useFundo();
  const ativos = useAtivos();
  const boletas = useBoletas(fundo.id);
  const movimentacoes = useMovimentacoes(fundo.id);
  const lancar = useGravar<Tipos["BoletaCreate"]>("/boletas");
  const ticker = (id: number) =>
    ativos.data?.find((a) => a.id === id)?.ticker ?? `#${id}`;

  return (
    <>
      <h1>Boletas</h1>
      <div className="duas">
        <Estado consulta={ativos}>
          {(lista) => (
            <FormularioBoleta
              ativos={lista}
              aoLancar={(d) =>
                lancar.mutateAsync({
                  ...d,
                  ativo_id: Number(d.ativo_id),
                  fundo_id: fundo.id,
                })
              }
            />
          )}
        </Estado>
        <Movimentar fundoId={fundo.id} />
      </div>
      <ImportarNota fundoId={fundo.id} />

      <h2>Operações lançadas</h2>
      <Estado
        consulta={boletas}
        vazio={(d) => d.length === 0}
        mensagemVazio="Nenhuma boleta."
      >
        {(linhas) => (
          <Tabela
            linhas={linhas}
            chave={(b) => b.id}
            colunas={[
              { titulo: "Data", valor: (b) => b.data, mostrar: (b) => data(b.data) },
              { titulo: "Operação", valor: (b) => b.tipo, mostrar: (b) => b.tipo },
              {
                titulo: "Ativo",
                valor: (b) => ticker(b.ativo_id),
                mostrar: (b) => ticker(b.ativo_id),
              },
              {
                titulo: "Quantidade",
                numerica: true,
                valor: (b) => Number(b.quantidade),
                mostrar: (b) => numero(b.quantidade),
              },
              {
                titulo: "Preço",
                numerica: true,
                valor: (b) => Number(b.preco),
                mostrar: (b) => moeda(b.preco),
              },
            ]}
          />
        )}
      </Estado>

      <h2>Aplicações e resgates</h2>
      <Estado
        consulta={movimentacoes}
        vazio={(d) => d.length === 0}
        mensagemVazio="Nenhuma aplicação ainda."
      >
        {(linhas) => (
          <Tabela
            linhas={linhas}
            chave={(m) => m.id}
            colunas={[
              { titulo: "Data", valor: (m) => m.data, mostrar: (m) => data(m.data) },
              { titulo: "Cotista", valor: (m) => m.cotista, mostrar: (m) => m.cotista },
              {
                titulo: "Tipo",
                valor: (m) => m.tipo,
                mostrar: (m) => (m.tipo === "aplicacao" ? "aplicação" : "resgate"),
              },
              {
                titulo: "Valor",
                numerica: true,
                valor: (m) => Number(m.valor),
                mostrar: (m) => moeda(m.valor),
              },
              {
                titulo: "Cotas",
                numerica: true,
                valor: (m) => Number(m.quantidade_cotas),
                mostrar: (m) => numero(m.quantidade_cotas ?? 0),
              },
            ]}
          />
        )}
      </Estado>
    </>
  );
}

function Movimentar({ fundoId }: { fundoId: number }) {
  const gravar = useGravar<Tipos["MovimentacaoCreate"]>(
    `/fundos/${fundoId}/movimentacoes`,
  );
  const [cotista, setCotista] = useState("");
  const [tipo, setTipo] = useState<"aplicacao" | "resgate">("aplicacao");
  const [dia, setDia] = useState(hoje());
  const [valor, setValor] = useState("");

  function aoEnviar(e: FormEvent) {
    e.preventDefault();
    gravar.mutate(
      { cotista, tipo, data: dia, valor: paraApi(valor) },
      { onSuccess: () => setValor("") },
    );
  }

  return (
    <form className="cartao" onSubmit={aoEnviar}>
      <h2>Aplicação ou resgate</h2>
      <Campo rotulo="Cotista">
        <input
          required
          maxLength={100}
          value={cotista}
          onChange={(e) => setCotista(e.target.value)}
        />
      </Campo>
      <Campo rotulo="Tipo">
        <select value={tipo} onChange={(e) => setTipo(e.target.value as typeof tipo)}>
          <option value="aplicacao">Aplicação</option>
          <option value="resgate">Resgate</option>
        </select>
      </Campo>
      <Campo rotulo="Data">
        <input
          type="date"
          required
          max={hoje()}
          value={dia}
          onChange={(e) => setDia(e.target.value)}
        />
      </Campo>
      <Campo rotulo="Valor (R$)">
        <input
          required
          inputMode="decimal"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
        />
      </Campo>
      {gravar.error && <p className="mensagem-erro">{gravar.error.message}</p>}
      <button disabled={gravar.isPending}>Registrar</button>
    </form>
  );
}
