import { useEffect, useRef, useState, type FormEvent } from "react";
import { pedir } from "../../api/cliente";
import { separarEventos, type Evento } from "./sse";

const TEMPO_LIMITE = 90_000;

export function Assistente({ fundoId }: { fundoId: number }) {
  const [pergunta, setPergunta] = useState("Por que a cota mudou?");
  const [resposta, setResposta] = useState("");
  const [consultando, setConsultando] = useState("");
  const [consultas, setConsultas] = useState<{ ferramenta: string; dados: string }[]>([]);
  const [erro, setErro] = useState("");
  const [ocupado, setOcupado] = useState(false);
  const controle = useRef<AbortController | null>(null);

  // trocou de tela: cancela a resposta em andamento
  useEffect(() => () => controle.current?.abort(), []);

  function tratar(evento: Evento) {
    if (evento.tipo === "texto") {
      setConsultando("");
      setResposta((r) => r + evento.texto);
    } else if (evento.tipo === "ferramenta") {
      setConsultando(`Consultando ${evento.nome}...`);
    } else if (evento.tipo === "erro") {
      setErro(evento.mensagem);
    } else {
      setConsultas(evento.consultas);
    }
  }

  async function perguntar(e: FormEvent) {
    e.preventDefault();
    setResposta("");
    setErro("");
    setConsultas([]);
    setOcupado(true);
    setConsultando("Pensando...");
    controle.current = new AbortController();
    const relogio = setTimeout(() => controle.current?.abort(), TEMPO_LIMITE);
    try {
      const r = await pedir(`/fundos/${fundoId}/assistente`, {
        method: "POST",
        body: JSON.stringify({ pergunta }),
        signal: controle.current.signal,
      });
      const leitor = r.body!.pipeThrough(new TextDecoderStream()).getReader();
      let acumulado = "";
      for (;;) {
        const { value, done } = await leitor.read();
        if (done) break;
        const { eventos, resto } = separarEventos(acumulado + value);
        acumulado = resto;
        eventos.forEach(tratar);
      }
    } catch (falha) {
      setErro(
        (falha as Error).name === "AbortError"
          ? "A resposta demorou demais. Tente novamente."
          : (falha as Error).message,
      );
    } finally {
      clearTimeout(relogio);
      setConsultando("");
      setOcupado(false);
    }
  }

  return (
    <section className="cartao">
      <h2>Assistente</h2>
      <p className="rotulo">
        Explica o que aconteceu com o fundo. Não recomenda operações.
      </p>
      <form className="linha" onSubmit={perguntar}>
        <input
          aria-label="Pergunta"
          value={pergunta}
          minLength={3}
          maxLength={1000}
          required
          onChange={(e) => setPergunta(e.target.value)}
        />
        <button className="principal" disabled={ocupado}>
          Perguntar
        </button>
      </form>
      {consultando && <p role="status">{consultando}</p>}
      {resposta && <p className="resposta">{resposta}</p>}
      {erro && (
        <p className="mensagem-erro" role="alert">
          {erro}
        </p>
      )}
      {consultas.length > 0 && (
        <details>
          <summary>Dados consultados ({consultas.length})</summary>
          {consultas.map((c, i) => (
            <div key={i}>
              <strong>{c.ferramenta}</strong>
              <pre>{c.dados}</pre>
            </div>
          ))}
        </details>
      )}
    </section>
  );
}
