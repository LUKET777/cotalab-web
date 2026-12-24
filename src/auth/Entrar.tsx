import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { enviar, salvarToken, type Tipos } from "../api/cliente";
import { Campo } from "../components/Campo";

export function Entrar() {
  const navegar = useNavigate();
  const [cadastrando, setCadastrando] = useState(false);
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  async function aoEnviar(evento: FormEvent) {
    evento.preventDefault();
    setErro("");
    setEnviando(true);
    try {
      if (cadastrando) await enviar("/auth/cadastro", { email, senha });
      const { access_token } = await enviar<Tipos["TokenResponse"]>("/auth/login", {
        email,
        senha,
      });
      salvarToken(access_token);
      navegar("/");
    } catch (e) {
      setErro((e as Error).message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className="entrar">
      <form className="cartao" onSubmit={aoEnviar}>
        <h1 className="marca">
          Cota<span>Lab</span>
        </h1>
        <p className="rotulo">Backoffice de um fundo fictício</p>
        <Campo rotulo="E-mail">
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Campo>
        <Campo rotulo="Senha (8 ou mais caracteres)">
          <input
            type="password"
            required
            minLength={8}
            autoComplete={cadastrando ? "new-password" : "current-password"}
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
        </Campo>
        {erro && (
          <p className="mensagem-erro" role="alert">
            {erro}
          </p>
        )}
        <button className="principal" disabled={enviando}>
          {cadastrando ? "Criar conta" : "Entrar"}
        </button>
        <button
          type="button"
          className="link"
          onClick={() => setCadastrando(!cadastrando)}
        >
          {cadastrando ? "Já tenho conta" : "Criar uma conta"}
        </button>
      </form>
    </main>
  );
}
