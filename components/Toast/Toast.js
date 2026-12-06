"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./Toast.module.css";

// Hook: const { toast, mostrar, fechar } = useToast();
// mostrar("texto", { tipo: "sucesso" | "erro" | "info", acao: { rotulo, aoClicar }, duracao })
export function useToast() {
  const [toast, setToast] = useState(null);
  const timer = useRef(null);

  const fechar = useCallback(() => {
    clearTimeout(timer.current);
    setToast(null);
  }, []);

  const mostrar = useCallback((texto, opcoes = {}) => {
    clearTimeout(timer.current);
    setToast({
      id: Date.now(),
      texto,
      tipo: opcoes.tipo ?? "info",
      acao: opcoes.acao,
    });
    timer.current = setTimeout(() => setToast(null), opcoes.duracao ?? 6000);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  return { toast, mostrar, fechar };
}

export default function Toast({ toast, aoFechar }) {
  if (!toast) return null;

  return (
    <div
      key={toast.id}
      className={`${styles.toast} ${styles[toast.tipo]}`}
      role="status"
      aria-live="polite"
    >
      <span>{toast.texto}</span>
      {toast.acao && (
        <button
          type="button"
          className={styles.acao}
          onClick={() => {
            toast.acao.aoClicar();
            aoFechar();
          }}
        >
          {toast.acao.rotulo}
        </button>
      )}
      <button
        type="button"
        className={styles.fechar}
        onClick={aoFechar}
        aria-label="Fechar aviso"
      >
        ×
      </button>
    </div>
  );
}