import type { ReactNode } from "react";

type Consulta<T> = {
  data: T | undefined;
  error: Error | null;
  isPending: boolean;
  refetch: () => unknown;
};

/** Os 3 estados de toda tela: carregando, erro e vazio. */
export function Estado<T>({
  consulta,
  vazio,
  mensagemVazio,
  children,
}: {
  consulta: Consulta<T>;
  vazio?: (dados: T) => boolean;
  mensagemVazio?: string;
  children: (dados: T) => ReactNode;
}) {
  if (consulta.isPending)
    return (
      <div className="cartao" role="status" aria-label="Carregando">
        <div className="esqueleto" />
        <div className="esqueleto" />
        <div className="esqueleto curto" />
      </div>
    );
  if (consulta.error || consulta.data === undefined)
    return (
      <div className="cartao erro" role="alert">
        <p>{consulta.error?.message ?? "Algo deu errado."}</p>
        <button onClick={() => consulta.refetch()}>Tentar de novo</button>
      </div>
    );
  if (vazio?.(consulta.data))
    return <div className="cartao vazio">{mensagemVazio ?? "Nada por aqui ainda."}</div>;
  return <>{children(consulta.data)}</>;
}
