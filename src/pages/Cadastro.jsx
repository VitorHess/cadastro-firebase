
import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

function Cadastro() {
  const [nome, setNome] = useState("");
  const [sobrenome, setSobrenome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [mensagem, setMensagem] = useState("");

  async function cadastrarUsuario(e) {
    e.preventDefault();
    setMensagem("");

    try {
      const usuario = await createUserWithEmailAndPassword(
        auth,
        email,
        senha
      );

      await setDoc(doc(db, "usuarios", usuario.user.uid), {
        uid: usuario.user.uid,
        nome: nome,
        sobrenome: sobrenome,
        dataNascimento: dataNascimento,
        email: email
      });

      setMensagem("Usuário cadastrado com sucesso!");

      setNome("");
      setSobrenome("");
      setEmail("");
      setSenha("");
      setDataNascimento("");

    } catch (erro) {
      console.error(erro);
      setMensagem("Erro ao cadastrar usuário. Verifique os dados.");
    }
  }

  return (
    <div>
      <h1>Cadastro de Usuário</h1>

      <form onSubmit={cadastrarUsuario}>
        <div>
          <label>Nome:</label>
          <input type="text" value={nome}
            onChange={(e) => setNome(e.target.value)} required />
        </div>

        <div>
          <label>Sobrenome:</label>
          <input type="text" value={sobrenome}
            onChange={(e) => setSobrenome(e.target.value)} required />
        </div>

        <div>
          <label>E-mail:</label>
          <input type="email" value={email}
            onChange={(e) => setEmail(e.target.value)} required />
        </div>

        <div>
          <label>Senha:</label>
          <input type="password" value={senha}
            onChange={(e) => setSenha(e.target.value)} required />
        </div>

        <div>
          <label>Data de nascimento:</label>
          <input type="date" value={dataNascimento}
            onChange={(e) => setDataNascimento(e.target.value)} required />
        </div>

        <button type="submit">Cadastrar</button>
      </form>

      <p>{mensagem}</p>
    </div>
  );
}

export default Cadastro;
