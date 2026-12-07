
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

import Carregando from "@/components/Carregando/Carregando";
import Mensagem from "@/components/Mensagem/Mensagem";
import { buscarChamado } from "@/lib/banco";
import { useSessao } from "@/lib/sessao";

import styles from "./page.module.css";

const PRIORIDADES = {
  baixa: "Baixa",
  media: "Média",
  alta: "Alta",
};

const STATUS = {
  aberto: "Aberto",
  em_andamento: "Em andamento",
  fechado: "Fechado",
};

export default function VisualizarChamado() {
  const { id } = useParams();

  const { usuario, carregando: carregandoSessao } = useSessao();

  const [chamado, setChamado] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const linkLogin = `/login?voltar=${encodeURIComponent(`/chamados/${id}`)}`;

  useEffect(() => {
    let cancelado = false;

    setCarregando(true);
    setErro("");

    buscarChamado(id)
      .then((dados) => {
        if (!cancelado) setChamado(dados);
      })
      .catch((e) => {
        if (!cancelado) setErro(e.message);
      })
      .finally(() => {
        if (!cancelado) setCarregando(false);
      });

    return () => {
      cancelado = true;
    };
  }, [id]);

  const acoes = (
    <div className={styles.acoes}>
      <Link href="/" className={styles.botaoVoltar}>
        Voltar para chamados
      </Link>

      {!carregandoSessao && !usuario && (
        <Link href={linkLogin} className={styles.botaoEntrar}>
          Entrar
        </Link>
      )}
    </div>
  );

  if (carregando) {
    return (
      <section className={styles.pagina}>
        {acoes}
        <Carregando texto="Carregando chamado..." />
      </section>
    );
  }

  if (erro || !chamado) {
    return (
      <section className={styles.pagina}>
        {acoes}
        <Mensagem tipo="erro">
          {erro || "Chamado não encontrado."}
        </Mensagem>
      </section>
    );
  }

  return (
    <section className={styles.pagina}>
      {acoes}

      <article className={styles.card}>
        <div className={styles.etiquetas}>
          <span
            className={`${styles.etiqueta} ${
              styles[`prioridade_${chamado.prioridade}`]
            }`}
          >
            {PRIORIDADES[chamado.prioridade] || chamado.prioridade}
          </span>

          <span
            className={`${styles.etiqueta} ${styles.status}`}
          >
            {STATUS[chamado.status] || chamado.status}
          </span>
        </div>

        <h1 className={styles.titulo}>{chamado.titulo}</h1>

        <p className={styles.categoria}>
          {chamado.categoria || "Sem categoria"}
        </p>

        <div className={styles.separador} />

        <h2 className={styles.subtitulo}>Descrição</h2>

        <p className={styles.descricao}>
          {chamado.descricao || "Nenhuma descrição disponível."}
        </p>
      </article>

      <p className={styles.aviso}>
        Este chamado está disponível apenas para visualização.
      </p>
    </section>
  );
}
