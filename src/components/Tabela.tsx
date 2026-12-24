import { useState, type ReactNode } from "react";

export type Coluna<T> = {
  titulo: string;
  valor: (linha: T) => string | number; // usado para ordenar
  mostrar: (linha: T) => ReactNode;
  numerica?: boolean;
  rodape?: ReactNode;
};

export function Tabela<T>({
  colunas,
  linhas,
  chave,
}: {
  colunas: Coluna<T>[];
  linhas: T[];
  chave: (linha: T) => string | number;
}) {
  const [ordem, setOrdem] = useState<{ indice: number; crescente: boolean } | null>(null);

  const ordenadas = ordem
    ? [...linhas].sort((a, b) => {
        const x = colunas[ordem.indice].valor(a);
        const y = colunas[ordem.indice].valor(b);
        const r = typeof x === "number" ? x - Number(y) : x.localeCompare(String(y));
        return ordem.crescente ? r : -r;
      })
    : linhas;

  return (
    <div className="cartao rolagem">
      <table>
        <thead>
          <tr>
            {colunas.map((c, i) => {
              const ativa = ordem?.indice === i;
              return (
                <th
                  key={c.titulo}
                  className={c.numerica ? "num" : undefined}
                  aria-sort={
                    ativa ? (ordem.crescente ? "ascending" : "descending") : "none"
                  }
                >
                  <button
                    className="ordenar"
                    onClick={() =>
                      setOrdem({ indice: i, crescente: ativa ? !ordem.crescente : true })
                    }
                  >
                    {c.titulo}
                    {ativa ? (ordem.crescente ? " ▲" : " ▼") : ""}
                  </button>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {ordenadas.map((linha) => (
            <tr key={chave(linha)}>
              {colunas.map((c) => (
                <td key={c.titulo} className={c.numerica ? "num" : undefined}>
                  {c.mostrar(linha)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        {colunas.some((c) => c.rodape !== undefined) && (
          <tfoot>
            <tr>
              {colunas.map((c) => (
                <td key={c.titulo} className={c.numerica ? "num" : undefined}>
                  {c.rodape}
                </td>
              ))}
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  );
}
