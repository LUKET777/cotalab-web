import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Navigate, NavLink, Outlet, useNavigate, useOutletContext } from "react-router";
import { lerToken, salvarToken, type Tipos } from "../api/cliente";
import { useFundos, useGravar } from "../api/consultas";
import { Estado } from "./Estado";

export const useFundo = () => useOutletContext<Tipos["FundoResponse"]>();

export function Layout() {
  if (!lerToken()) return <Navigate to="/entrar" replace />;
  return <Painel />;
}

function Painel() {
  const fundos = useFundos();
  const criar = useGravar<Tipos["FundoCreate"]>("/fundos");
  const cache = useQueryClient();
  const navegar = useNavigate();
  const [escolhido, setEscolhido] = useState<number | null>(null);
  const fundo = fundos.data?.find((f) => f.id === escolhido) ?? fundos.data?.at(-1);

  function novoFundo() {
    const nome = window.prompt("Nome do novo fundo");
    if (nome?.trim()) criar.mutate({ nome: nome.trim() });
  }

  function sair() {
    salvarToken(null);
    cache.clear();
    navegar("/entrar");
  }

  return (
    <div className="casca">
      <aside>
        <strong className="marca">
          Cota<span>Lab</span>
        </strong>
        <nav>
          <NavLink to="/" end>
            Dashboard
          </NavLink>
          <NavLink to="/carteira">Carteira</NavLink>
          <NavLink to="/boletas">Boletas</NavLink>
          <NavLink to="/historico">Histórico</NavLink>
        </nav>
        <button className="link" onClick={sair}>
          Sair
        </button>
      </aside>
      <main>
        <header>
          {fundo && (
            <select
              aria-label="Fundo"
              value={fundo.id}
              onChange={(e) => setEscolhido(Number(e.target.value))}
            >
              {fundos.data?.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.nome}
                </option>
              ))}
            </select>
          )}
          <button onClick={novoFundo}>Novo fundo</button>
        </header>
        <Estado
          consulta={fundos}
          vazio={(d) => d.length === 0}
          mensagemVazio="Você ainda não tem fundos. Crie o primeiro em “Novo fundo”."
        >
          {() => fundo && <Outlet context={fundo} key={fundo.id} />}
        </Estado>
      </main>
    </div>
  );
}
