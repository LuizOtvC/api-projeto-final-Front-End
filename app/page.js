"use client";

import { useEffect, useState } from "react";
import CardChamado from "@/components/CardChamado/CardChamado";
import Carregando from "@/components/Carregando/Carregando";
import FiltroCategorias from "@/components/FiltroCategorias/FiltroCategorias";
import Mensagem from "@/components/Mensagem/Mensagem";
import { listarCategorias, listarChamados } from "@/lib/banco";
import { normalizar } from "@/lib/texto";
import styles from "./page.module.css";

export default function PaginaInicial() {
  const [chamados, setChamados] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [categoria, setCategoria] = useState(0); // 0 = todas
  const [busca, setBusca] = useState(""); // texto digitado
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  // quando a tela abre: busca as duas listas ao mesmo tempo
  useEffect(() => {
    Promise.all([listarChamados(), listarCategorias()])
      .then(([listaChamados, listaCategorias]) => {
        setChamados(listaChamados);
        setCategorias(listaCategorias);
      })
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false));
  }, []);

  if (carregando) return <Carregando />;
  if (erro) return <Mensagem tipo="erro">{erro}</Mensagem>;

  const termo = normalizar(busca.trim());

  // os dois filtros valem ao mesmo tempo: categoria E texto
  const visiveis = chamados.filter((chamado) => {
    const daCategoria = categoria === 0 || chamado.categoria_id === categoria;
    // alguma palavra do título começa com o texto digitado.
    // só o título inteiro: troque por normalizar(chamado.titulo).startsWith(termo)
    // em qualquer lugar: troque por normalizar(chamado.titulo).includes(termo)
    const doTexto =
      termo === "" || ` ${normalizar(chamado.titulo)}`.includes(` ${termo}`);
    return daCategoria && doTexto;
  });

  return (
    <>
      <h1>Chamados</h1>
      <FiltroCategorias
        categorias={categorias}
        selecionada={categoria}
        aoSelecionar={setCategoria}
        busca={busca}
        aoBuscar={setBusca}
      />
      {visiveis.length === 0 && (
        <Mensagem>
          {chamados.length === 0
            ? "Nenhum chamado cadastrado."
            : "Nenhum chamado encontrado."}
        </Mensagem>
      )}
      <ul className={styles.grade}>
        {visiveis.map((chamado) => (
          <CardChamado key={chamado.id} chamado={chamado} />
        ))}
      </ul>
    </>
  );
}