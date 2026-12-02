"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import Botao from "@/components/Botao/Botao";
import Carregando from "@/components/Carregando/Carregando";
import Mensagem from "@/components/Mensagem/Mensagem";
import ModalConfirmacao from "@/components/ModalConfirmacao/ModalConfirmacao";
import { buscarChamado, excluirChamado } from "@/lib/banco";
import { useSessao } from "@/lib/sessao";
import styles from "./detalhe.module.css";

export default function DetalheChamado() {
  const { id } = useParams();
  const router = useRouter();
  const { usuario } = useSessao();
  const [chamado, setChamado] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [confirmando, setConfirmando] = useState(false);

  useEffect(() => {
    buscarChamado(id)
      .then((encontrada) => setChamado(encontrada))
      .catch((e) => setErro(e.message)) // 404: "Receita não encontrada."
      .finally(() => setCarregando(false));
  }, [id]);

  const excluir = async () => {
    setConfirmando(false);
    try {
      await excluirChamado(id);
      router.push("/");
    } catch (e) {
      setErro(e.message); // ex.: 401 se a sessão acabou
    }
  };

  if (carregando) return <Carregando />;

  if (!chamado) {
    return (
      <>
        <Mensagem tipo="erro">{erro}</Mensagem>
        <Link href="/">Voltar para a lista</Link>
      </>
    );
  }

  return (
    <article className={styles.detalhe}>
      <Mensagem tipo="erro">{erro}</Mensagem>
      <span className={styles.categoria}>{chamado.categoria}</span>
      <h1>{chamado.titulo}</h1>
      <p className={styles.info}>
        {chamado.status} status · {chamado.prioridade} prioridade
      </p>
      <p>{chamado.descricao}</p>
      <div className={styles.acoes}>
        <Botao variante="secundario" type="button" onClick={() => router.back()}>
          ← Voltar
        </Botao>
        {usuario && (
          <>
            <Link href={`/chamados/${chamado.id}/editar`} className={styles.editar}>
              Editar
            </Link>
            <Botao variante="perigo" type="button" onClick={() => setConfirmando(true)}>
              Excluir
            </Botao>
          </>
        )}
      </div>
      <ModalConfirmacao
        aberto={confirmando}
        titulo="Excluir chamado?"
        aoConfirmar={excluir}
        aoCancelar={() => setConfirmando(false)}
      >
        <p>&quot;{chamado.titulo}&quot; vai ser apagado. Não dá para desfazer.</p>
      </ModalConfirmacao>
    </article>
  );
}