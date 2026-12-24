export function Indicador({
  titulo,
  valor,
  detalhe,
  destaque,
}: {
  titulo: string;
  valor: string;
  detalhe?: string;
  destaque?: boolean;
}) {
  return (
    <div className={destaque ? "cartao indicador destaque" : "cartao indicador"}>
      <span className="rotulo">{titulo}</span>
      <strong>{valor}</strong>
      {detalhe && <span className="rotulo">{detalhe}</span>}
    </div>
  );
}
