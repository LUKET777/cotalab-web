import { useState, type ChangeEvent } from "react";
import { pedir, type Tipos } from "../../api/cliente";
import { useGravar } from "../../api/consultas";
import { data, moeda, numero } from "../../lib/formato";

/** A IA só sugere: nada é gravado antes de o usuário confirmar. */
export function ImportarNota({ fundoId }: { fundoId: number }) {
  const lancar = useGravar<Tipos["BoletaLote"]>("/boletas/lote");
  const [nota, setNota] = useState<Tipos["NotaResponse"] | null>(null);
  const [lendo, setLendo] = useState(false);
  const [erro, setErro] = useState("");
  const [aviso, setAviso] = useState("");

  async function escolher(e: ChangeEvent<HTMLInputElement>) {
    const arquivo = e.target.files?.[0];
    e.target.value = "";
    if (!arquivo) return;
    setErro("");
    setAviso("");
    setNota(null);
    lancar.reset();
    setLendo(true);
    try {
      const corpo = new FormData();
      corpo.append("arquivo", arquivo);
      const r = await pedir("/notas", { method: "POST", body: corpo });
      setNota(await r.json());
    } catch (falha) {
      setErro((falha as Error).message);
    } finally {
      setLendo(false);
    }
  }

  const semCadastro = nota?.itens.filter((i) => !i.ativo_id).map((i) => i.ticker) ?? [];

  function confirmar() {
    if (!nota) return;
    lancar.mutate(
      {
        boletas: nota.itens.map((i) => ({
          fundo_id: fundoId,
          ativo_id: i.ativo_id!,
          data: nota.data,
          tipo: i.tipo,
          quantidade: i.quantidade,
          preco: i.preco,
        })),
      },
      {
        onSuccess: () => {
          setNota(null);
          setAviso("Boletas lançadas.");
        },
      },
    );
  }

  return (
    <section className="cartao">
      <h2>Importar nota de corretagem</h2>
      <p className="rotulo">PDF de até 5 MB. Use apenas notas fictícias.</p>
      <input
        type="file"
        accept="application/pdf"
        aria-label="Nota em PDF"
        onChange={escolher}
        disabled={lendo}
      />
      {lendo && <p role="status">Lendo a nota...</p>}
      {erro && <p className="mensagem-erro">{erro}</p>}
      {aviso && <p role="status">{aviso}</p>}
      {nota && (
        <>
          <h3>Revise antes de salvar · pregão de {data(nota.data)}</h3>
          <ul>
            {nota.itens.map((i, n) => (
              <li key={n}>
                {i.tipo} de {numero(i.quantidade)} {i.ticker} a {moeda(i.preco)}
              </li>
            ))}
          </ul>
          {semCadastro.length > 0 && (
            <p className="mensagem-erro">
              Cadastre antes na Carteira: {semCadastro.join(", ")}
            </p>
          )}
          {lancar.error && <p className="mensagem-erro">{lancar.error.message}</p>}
          <div className="linha">
            <button
              className="principal"
              onClick={confirmar}
              disabled={semCadastro.length > 0 || lancar.isPending}
            >
              Confirmar e lançar
            </button>
            <button onClick={() => setNota(null)}>Descartar</button>
          </div>
        </>
      )}
    </section>
  );
}
