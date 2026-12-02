import { useEffect, useState } from "react";
import Formulario from "./Formulario";
import Item from "./Item";

function App() {
  const [pecas, setPecas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");
  const [erroApagar, setErroApagar] = useState("");
  const [filtroCor, setFiltroCor] = useState("Todas");
  const [pesquisa, setPesquisa] = useState("");

  useEffect(() => {
    fetch("http://localhost:3001/api/pecas")
      .then((res) => {
        if (!res.ok) throw new Error("Erro " + res.status);
        return res.json();
      })
      .then((dados) => setPecas(dados))
      .catch((err) => setErro(err.message))
      .finally(() => setLoading(false));
  }, []);

  function adicionar(nova) {
    setPecas([...pecas, nova]);
  }

  async function apagar(id) {
    setErroApagar("");
    try {
      const res = await fetch("http://localhost:3001/api/pecas/" + id, {
        method: "DELETE",
      });
      if (!res.ok) {
        const dados = await res.json();
        setErroApagar(dados.error);
        return;
      }
      setPecas((atual) => atual.filter((p) => p.id !== id));
    } catch (err) {
      setErroApagar("Não foi possível falar com o server");
    }
  }

  const visiveis = pecas.filter(
    (p) =>
      (filtroCor === "Todas" || p.color === filtroCor) &&
      p.name.toLowerCase().startsWith(pesquisa.toLowerCase())
  );

  if (loading) return <p>A carregar...</p>;
  if (erro) return <p>Erro: {erro}</p>;

  return (
    <div>
      <h1>Peças de xadrez</h1>
      <Formulario onAdd={adicionar} />
      <input
        type="text"
        placeholder="Pesquisar por nome"
        value={pesquisa}
        onChange={(e) => setPesquisa(e.target.value)}
      />
      <select value={filtroCor} onChange={(e) => setFiltroCor(e.target.value)}>
        <option value="Todas">Todas</option>
        <option value="Branca">Branca</option>
        <option value="Preta">Preta</option>
      </select>
      <p>
        A mostrar {visiveis.length} de {pecas.length}
      </p>
      {erroApagar && <p>{erroApagar}</p>}
      <ul>
        {visiveis.map((p) => (
          <Item key={p.id} peca={p} onDelete={apagar} />
        ))}
      </ul>
    </div>
  );
}

export default App;