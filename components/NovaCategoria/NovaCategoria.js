"use client";
import { useState } from "react";
import { criarCategoria } from "@/lib/banco";
import styles from "./NovaCategoria.module.css";

export const LIMITE = 10;

export default function NovaCategoria({ categorias, aoCriar }) {
  const [nome, setNome] = useState("");
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  const atingiuLimite = categorias.length >= LIMITE;

  async function enviar() {
    setErro("");
    if (nome.trim() === "") {
      setErro("Digite o nome da categoria.");
      return;
    }
    setEnviando(true);
    try {
      const nova = await criarCategoria({ nome: nome.trim() });
      setNome("");
      aoCriar(nova);
    } catch (e) {
      setErro(e.message); // 401 "faça login", limite da API, nome repetido...
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className={styles.caixa}>
      <input
        className={styles.campo}
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        placeholder="Nova categoria"
        disabled={atingiuLimite || enviando}
      />
      <button
        type="button"
        className={styles.botao}
        onClick={enviar}
        disabled={atingiuLimite || enviando}
      >
        {enviando ? "Criando..." : "Criar categoria"}
      </button>
      <p className={styles.contador}>
        {categorias.length}/{LIMITE} categorias
        {atingiuLimite && " (limite atingido)"}
      </p>
      {erro && <p className={styles.erro} role="alert">{erro}</p>}
    </div>
  );
}