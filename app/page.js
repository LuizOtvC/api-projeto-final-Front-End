"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import CardChamado from "@/components/CardChamado/CardChamado";
import Carregando from "@/components/Carregando/Carregando";
import FiltroCategorias from "@/components/FiltroCategorias/FiltroCategorias";
import Mascote from "@/components/Mascote/Mascote";
import Mensagem from "@/components/Mensagem/Mensagem";
import PainelResumo from "@/components/PainelResumo/PainelResumo";
import { listarCategorias, listarChamados } from "@/lib/banco";
import { normalizar } from "@/lib/texto";
import styles from "./page.module.css";

export default function PaginaInicial() {
  const [chamados, setChamados] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [categoria, setCategoria] = useState(0); // 0 = todas
  const [busca, setBusca] = useState(""); // texto digitado
  const [painel, setPainel] = useState(""); // "" | aberto | em_andamento | fechado | urgente
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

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

  // "urgente" = prioridade alta e ainda não fechado
  const ehUrgente = (c) => c.prioridade === "alta" && c.status !== "fechado";

  const resumo = [
    { chave: "aberto", rotulo: "Abertos", total: chamados.filter((c) => c.status === "aberto").length },
    { chave: "em_andamento", rotulo: "Em andamento", total: chamados.filter((c) => c.status === "em_andamento").length },
    { chave: "urgente", rotulo: "Urgentes", total: chamados.filter(ehUrgente).length },
    { chave: "fechado", rotulo: "Fechados", total: chamados.filter((c) => c.status === "fechado").length },
  ];

  // todos os filtros valem ao mesmo tempo: painel E categoria E texto
  const visiveis = chamados.filter((chamado) => {
    const doPainel =
      painel === "" ||
      (painel === "urgente" ? ehUrgente(chamado) : chamado.status === painel);
    const daCategoria = categoria === 0 || chamado.categoria_id === categoria;
    const doTexto =
      termo === "" || ` ${normalizar(chamado.titulo)}`.includes(` ${termo}`);
    return doPainel && daCategoria && doTexto;
  });

  const temFiltro = painel !== "" || categoria !== 0 || termo !== "";

  const limparFiltros = () => {
    setPainel("");
    setCategoria(0);
    setBusca("");
  };

  return (
    <>
      <h1>Chamados</h1>

      {chamados.length > 0 && (
        <PainelResumo itens={resumo} selecionado={painel} aoSelecionar={setPainel} />
      )}

      <FiltroCategorias
        categorias={categorias}
        selecionada={categoria}
        aoSelecionar={setCategoria}
        busca={busca}
        aoBuscar={setBusca}
      />

      {visiveis.length === 0 && chamados.length === 0 && (
        <div className={styles.vazio}>
          <Mascote emoji="🎉">Nenhum chamado por aqui. Tá tudo em paz!</Mascote>
          <Link href="/chamados/novo">Criar o primeiro chamado</Link>
        </div>
      )}

      {visiveis.length === 0 && chamados.length > 0 && (
        <div className={styles.vazio}>
          <Mascote emoji="🔍">Procurei em tudo e não achei nada com esses filtros.</Mascote>
          {temFiltro && (
            <button type="button" onClick={limparFiltros}>
              Limpar filtros
            </button>
          )}
        </div>
      )}

      <ul className={styles.grade}>
        {visiveis.map((chamado) => (
          <CardChamado key={chamado.id} chamado={chamado} />
        ))}
      </ul>
    </>
  );
}