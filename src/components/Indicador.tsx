export function Indicador({
  titulo,
  valor,
  detalhe,
}: {
  titulo: string;
  valor: string;
  detalhe?: string;
}) {
  return (
    <div className="cartao indicador">
      <span className="rotulo">{titulo}</span>
      <strong>{valor}</strong>
      {detalhe && <span className="rotulo">{detalhe}</span>}
    </div>
  );
}
