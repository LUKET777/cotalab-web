import type { ReactNode } from "react";

/** Rótulo, controle e a mensagem de erro ao lado. */
export function Campo({
  rotulo,
  erro,
  children,
}: {
  rotulo: string;
  erro?: string;
  children: ReactNode;
}) {
  return (
    <label className="campo">
      <span>{rotulo}</span>
      {children}
      {erro && (
        <span className="mensagem-erro" role="alert">
          {erro}
        </span>
      )}
    </label>
  );
}
