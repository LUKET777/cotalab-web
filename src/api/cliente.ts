import type { components } from "./esquema";

export type Tipos = components["schemas"];
export const API_URL: string = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

const CHAVE = "cotalab.token";
export const lerToken = () => sessionStorage.getItem(CHAVE);
export const salvarToken = (token: string | null) =>
  token ? sessionStorage.setItem(CHAVE, token) : sessionStorage.removeItem(CHAVE);

export class ErroApi extends Error {
  constructor(
    mensagem: string,
    public status: number,
  ) {
    super(mensagem);
  }
}

type ErroDeCampo = { campo: string; mensagem: string };

export async function pedir(caminho: string, opcoes: RequestInit = {}) {
  const cabecalhos = new Headers(opcoes.headers);
  const token = lerToken();
  if (token) cabecalhos.set("Authorization", `Bearer ${token}`);
  if (typeof opcoes.body === "string") cabecalhos.set("Content-Type", "application/json");

  let resposta: Response;
  try {
    resposta = await fetch(API_URL + caminho, { ...opcoes, headers: cabecalhos });
  } catch (erro) {
    if (erro instanceof DOMException) throw erro;
    throw new ErroApi("Não foi possível falar com o servidor.", 0);
  }
  if (resposta.ok) return resposta;

  if (resposta.status === 401 && token) {
    salvarToken(null);
    window.location.assign("/entrar");
  }
  const corpo = await resposta.json().catch(() => null);
  const detalhe: string | ErroDeCampo[] | undefined = corpo?.detail;
  const mensagem = Array.isArray(detalhe)
    ? detalhe.map((e) => `${e.campo}: ${e.mensagem}`).join("; ")
    : (detalhe ?? "Algo deu errado.");
  throw new ErroApi(mensagem, resposta.status);
}

export const obter = <T>(caminho: string): Promise<T> =>
  pedir(caminho).then((r) => r.json());

export const enviar = <T>(caminho: string, corpo: unknown, metodo = "POST"): Promise<T> =>
  pedir(caminho, { method: metodo, body: JSON.stringify(corpo) }).then((r) => r.json());
