"use client";

import { useEffect, useState } from "react";
import CardChamado from "@/components/CardChamado/CardChamado";
import Carregando from "@/components/Carregando/Carregando";
import FiltroCategorias from "@/components/FiltroCategorias/FiltroCategorias";
import Mensagem from "@/components/Mensagem/Mensagem";
import { listarCategorias, listarChamados } from "@/lib/banco";
import styles from "./page.module.css";

export default function PaginaInicial() {
  const [chamados, setChamados] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [categoria, setCategoria] = useState(0); // 0 = todas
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

  const visiveis =
    categoria === 0
      ? chamados
      : chamados.filter((r) => r.categoria_id === categoria);

  return (
    <>
      <h1>Chamados</h1>
      <FiltroCategorias
        categorias={categorias}
        selecionada={categoria}
        aoMudar={setCategoria}
      />
      {visiveis.length === 0 && (
        <Mensagem>Nenhum chamado nesta categoria.</Mensagem>
      )}
      <ul className={styles.grade}>
        {visiveis.map((chamado) => (
          <CardChamado key={chamado.id} chamado={chamado} />
        ))}
      </ul>
    </>
  );
}

//fazer o site da cor carmim com preto, tem que ter animações curtas, #b3001e a cor