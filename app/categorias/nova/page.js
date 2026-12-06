"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Carregando from "@/components/Carregando/Carregando";
import Mensagem from "@/components/Mensagem/Mensagem";
import NovaCategoria, { LIMITE } from "@/components/NovaCategoria/NovaCategoria";
import RotaProtegida from "@/components/RotaProtegida/RotaProtegida";
import { excluirCategoria, listarCategorias } from "@/lib/banco";
import styles from "./page.module.css";

const MASCOTE = {
  normal: "🗂️",
  criou: "🎉",
  excluindo: "🗑️",
  excluiu: "😈",
  erro: "😬",
  cheio: "🚫",
};

const FRASES = {
  normal: [
    "Categoria nova ou faxina? Escolhe aí. 🧹",
    "Organizar é bom, mas não vira bibliotecário. 📚",
    "Pode criar, só não vale chamar tudo de 'Outros'. 😏",
    "Sem categoria, o caos reina. Quer o caos? 🙃",
    "Cuidado com o botão de excluir, ele não tem coração.",
    "Fala logo, nome pra categoria é o que não falta.",
  ],
  criou: [
    "Mais uma categoria! Daqui a pouco abre um departamento. 🏢",
    "Criou? Agora sustenta o nome que escolheu. 😌",
    "Linda. Agora lembra de usar ela, hein? 🙄",
    "Organização nível: tenta, mas não consegue.",
  ],
  excluindo: [
    "Calma, estamos apagando... sem choro. ⏳",
    "Tchau, categoria. Foi bom enquanto durou.",
    "Apertando o botão de adeus...",
  ],
  excluiu: [
    "Sumiu! Nem deixou bilhete. 💨",
    "Categoria excluída. Sem remorso.",
    "Menos uma pra organizar. Bom trabalho (de destruição).",
    "Pronto, virou história. 📜",
  ],
  erro: [
    "Não rolou. Leia o aviso aí embaixo, ele não morde. 🙄",
    "Tentou excluir e a vida disse não. Acontece.",
    "Se tem chamado dentro, resolve eles primeiro, ué.",
  ],
  cheio: [
    "Já são 10! Pra criar outra, apaga uma. 🚫",
    "Limite atingido. Categoria também tem fila, sabia?",
    "Cheio! Nem mais um alfinete. 📦",
  ],
};

export default function PaginaCategorias() {
  const router = useRouter();
  const [categorias, setCategorias] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [erroExcluir, setErroExcluir] = useState("");
  const [excluindo, setExcluindo] = useState(0); // id sendo excluído (0 = nenhum)
  const [humor, setHumor] = useState("normal");
  const [cliques, setCliques] = useState(0);
  const [pulando, setPulando] = useState(false);

  useEffect(() => {
    listarCategorias()
      .then(setCategorias)
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false));
  }, []);

  // muda o humor do mascote e faz ele pular
  const mudarHumor = (novo) => {
    setHumor(novo);
    setPulando(true);
  };

  const cutucar = () => {
    setCliques((c) => c + 1);
    setPulando(true);
  };

  async function excluir(categoria) {
    if (!window.confirm(`Excluir a categoria "${categoria.nome}"?`)) return;
    setErroExcluir("");
    setExcluindo(categoria.id);
    mudarHumor("excluindo");
    try {
      await excluirCategoria(categoria.id);
      setCategorias((atuais) => atuais.filter((c) => c.id !== categoria.id));
      mudarHumor("excluiu");
    } catch (e) {
      if (e.status === 401) {
        router.replace("/login"); // token vencido ou inválido
        return;
      }
      setErroExcluir(e.message); // ex.: "existem chamados nessa categoria"
      mudarHumor("erro");
    } finally {
      setExcluindo(0);
    }
  }

  if (carregando) return <Carregando />;
  if (erro) return <Mensagem tipo="erro">{erro}</Mensagem>;

  // com o limite atingido, o mascote avisa (se não estiver reagindo a outra coisa)
  const humorAtual =
    humor === "normal" && categorias.length >= LIMITE ? "cheio" : humor;
  const frases = FRASES[humorAtual];
  const frase = frases[cliques % frases.length];

  return (
    <RotaProtegida>
      <h1>Categorias</h1>

      <div className="mascote">
        <button
          type="button"
          className={`mascote__emoji ${pulando ? "mascote__emoji--pula" : ""}`}
          onClick={cutucar}
          onAnimationEnd={() => setPulando(false)}
          aria-label="Cutucar o mascote"
        >
          {MASCOTE[humorAtual]}
        </button>
        <p className="mascote__balao" key={`${humorAtual}-${cliques}`}>
          {frase}
        </p>
      </div>

      <NovaCategoria
        categorias={categorias}
        aoCriar={(nova) => {
          setCategorias([...categorias, nova]);
          mudarHumor("criou");
        }}
      />

      {erroExcluir && <p className={styles.erro} role="alert">{erroExcluir}</p>}

      <ul className={styles.lista}>
        {categorias.map((categoria) => (
          <li key={categoria.id} className={styles.item}>
            <span>{categoria.nome}</span>
            <button
              type="button"
              className={styles.excluir}
              onClick={() => excluir(categoria)}
              disabled={excluindo === categoria.id}
            >
              {excluindo === categoria.id ? "Excluindo..." : "Excluir"}
            </button>
          </li>
        ))}
      </ul>
    </RotaProtegida>
  );
}