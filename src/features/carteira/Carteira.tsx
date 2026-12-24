import { useState, type FormEvent } from "react";
import type { Tipos } from "../../api/cliente";
import { useAtivos, useCarteira, useGravar } from "../../api/consultas";
import { Campo } from "../../components/Campo";
import { Indicador } from "../../components/Indicador";
import { Estado } from "../../components/Estado";
import { useFundo } from "../../components/Layout";
import { Tabela, type Coluna } from "../../components/Tabela";
import { data, hoje, moeda, numero, paraApi, percentual } from "../../lib/formato";

type Item = Tipos["ItemCarteira"];

export function Carteira() {
  const carteira = useCarteira(useFundo().id);

  return (
    <>
      <h1>Carteira</h1>
      <Estado
        consulta={carteira}
        vazio={(d) => d.itens.length === 0}
        mensagemVazio="A carteira está vazia. Lance uma compra em Boletas."
      >
        {(dados) => {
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
                <span title={`Preço de ${data(i.data_preco)}`}>
                  {moeda(i.preco_atual)}
                </span>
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
              rodape: percentual(
                dados.itens.reduce((t, i) => t + Number(i.percentual_pl), 0),
              ),
            },
          ];
          return (
            <>
              <div className="indicadores">
                <Indicador destaque titulo="Patrimônio líquido" valor={moeda(dados.pl)} />
                <Indicador titulo="Em ativos" valor={moeda(emAtivos)} />
                <Indicador titulo="Caixa" valor={moeda(dados.caixa)} />
              </div>
              <Tabela colunas={colunas} linhas={dados.itens} chave={(i) => i.ativo_id} />
            </>
          );
        }}
      </Estado>
      <div className="duas">
        <NovoAtivo />
        <NovoPreco />
      </div>
    </>
  );
}

function NovoAtivo() {
  const criar = useGravar<Tipos["AtivoCreate"]>("/ativos");
  const [ticker, setTicker] = useState("");
  const [nome, setNome] = useState("");
  const [tipo, setTipo] = useState<Tipos["AtivoCreate"]["tipo"]>("acao");

  function aoEnviar(e: FormEvent) {
    e.preventDefault();
    criar.mutate(
      { ticker, nome, tipo },
      { onSuccess: () => (setTicker(""), setNome("")) },
    );
  }

  return (
    <form className="cartao" onSubmit={aoEnviar}>
      <h2>Cadastrar ativo</h2>
      <Campo rotulo="Ticker">
        <input
          required
          maxLength={10}
          value={ticker}
          onChange={(e) => setTicker(e.target.value)}
        />
      </Campo>
      <Campo rotulo="Nome">
        <input
          required
          maxLength={100}
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
      </Campo>
      <Campo rotulo="Tipo">
        <select value={tipo} onChange={(e) => setTipo(e.target.value as typeof tipo)}>
          <option value="acao">Ação</option>
          <option value="titulo_publico">Título público</option>
          <option value="cdb">CDB</option>
        </select>
      </Campo>
      {criar.error && <p className="mensagem-erro">{criar.error.message}</p>}
      <button disabled={criar.isPending}>Cadastrar</button>
    </form>
  );
}

function NovoPreco() {
  const ativos = useAtivos();
  const gravar = useGravar<Tipos["PrecoCreate"]>("/precos", "PUT");
  const [ativo, setAtivo] = useState("");
  const [dia, setDia] = useState(hoje());
  const [preco, setPreco] = useState("");

  function aoEnviar(e: FormEvent) {
    e.preventDefault();
    gravar.mutate(
      { ativo_id: Number(ativo), data: dia, preco: paraApi(preco) },
      { onSuccess: () => setPreco("") },
    );
  }

  return (
    <form className="cartao" onSubmit={aoEnviar}>
      <h2>Informar preço</h2>
      <Campo rotulo="Ativo">
        <select required value={ativo} onChange={(e) => setAtivo(e.target.value)}>
          <option value="">Escolha</option>
          {ativos.data?.map((a) => (
            <option key={a.id} value={a.id}>
              {a.ticker}
            </option>
          ))}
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
      <Campo rotulo="Preço">
        <input
          required
          inputMode="decimal"
          value={preco}
          onChange={(e) => setPreco(e.target.value)}
        />
      </Campo>
      {gravar.error && <p className="mensagem-erro">{gravar.error.message}</p>}
      <button disabled={gravar.isPending}>Salvar preço</button>
    </form>
  );
}
