
import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth, db } from "../firebase";
import { useNavigate } from "react-router-dom";

function Principal() {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const cancelarObservacao = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const documento = await getDoc(
            doc(db, "usuarios", user.uid)
          );

          if (documento.exists()) {
            setUsuario(documento.data());
          }
        } catch (erro) {
          console.error("Erro ao buscar usuário:", erro);
        }
      } else {
        navigate("/login");
      }

      setCarregando(false);
    });

    return () => cancelarObservacao();
  }, [navigate]);

  async function sair() {
    await signOut(auth);
    navigate("/login");
  }

  if (carregando) {
    return <h2>Carregando...</h2>;
  }

  return (
    <div>
      <h1>Página Principal</h1>

      {usuario ? (
        <div>
          <h2>Bem-vindo, {usuario.nome}!</h2>

          <p>Nome: {usuario.nome}</p>
          <p>Sobrenome: {usuario.sobrenome}</p>
          <p>Data de nascimento: {usuario.dataNascimento}</p>

          <button onClick={sair}>Sair</button>
        </div>
      ) : (
        <p>Não foi possível carregar os dados do usuário.</p>
      )}
    </div>
  );
}

export default Principal;
