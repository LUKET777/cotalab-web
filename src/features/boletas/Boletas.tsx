import { useState } from "react";
import { data, moeda, numero } from "../../lib/formato";
import { ATIVOS } from "../exemplo";
import type { DadosBoleta } from "./esquema";
import { FormularioBoleta } from "./FormularioBoleta";

export function Boletas() {
  // por enquanto a lista vive só na memória da tela
  const [lista, setLista] = useState<DadosBoleta[]>([]);
  const ticker = (id: string) => ATIVOS.find((a) => String(a.id) === id)?.ticker;

  return (
    <>
      <h1>Boletas</h1>
      <FormularioBoleta ativos={ATIVOS} aoLancar={async (d) => setLista([d, ...lista])} />
      <ul>
        {lista.map((b, i) => (
          <li key={i}>
            {data(b.data)}: {b.tipo} de {numero(b.quantidade)} {ticker(b.ativo_id)} a{" "}
            {moeda(b.preco)}
          </li>
        ))}
      </ul>
    </>
  );
}
