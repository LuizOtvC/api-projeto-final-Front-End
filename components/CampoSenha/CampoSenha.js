"use client";

import { useState } from "react";
import campo from "../Campo/Campo.module.css";
import styles from "./CampoSenha.module.css";

function IconeOlho({ aberto }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {aberto ? (
        <>
          <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
          <circle cx="12" cy="12" r="3" />
        </>
      ) : (
        <>
          <path d="M17.94 17.94A10.94 10.94 0 0 1 12 19C5 19 1 12 1 12a18.5 18.5 0 0 1 5.06-5.94" />
          <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
          <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
          <line x1="1" y1="1" x2="23" y2="23" />
        </>
      )}
    </svg>
  );
}

export default function CampoSenha({
  rotulo,
  id,
  value,
  onChange,
  erro,
  autoComplete = "current-password",
}) {
  const [visivel, setVisivel] = useState(false);

  return (
    <div className={campo.campo}>
      <label htmlFor={id}>{rotulo}</label>
      <div className={styles.linha}>
        <input
          id={id}
          name={id}
          type={visivel ? "text" : "password"}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          className={erro ? campo.comErro : campo.entrada}
        />
        <button
          type="button"
          className={styles.botao}
          onClick={() => setVisivel((v) => !v)}
          aria-label={visivel ? "Ocultar senha" : "Mostrar senha"}
          aria-pressed={visivel}
          title={visivel ? "Ocultar senha" : "Mostrar senha"}
        >
          <IconeOlho aberto={!visivel} />
        </button>
      </div>
      {erro && <span className={campo.erro}>{erro}</span>}
    </div>
  );
}