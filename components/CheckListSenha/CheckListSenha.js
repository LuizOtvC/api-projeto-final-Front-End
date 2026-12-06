import styles from "./CheckListSenha.module.css";

export const regrasSenha = [
  { texto: "Pelo menos 8 caracteres", ok: (s) => s.length >= 8 },
  { texto: "1 letra maiúscula", ok: (s) => /[A-Z]/.test(s) },
  { texto: "1 letra minúscula", ok: (s) => /[a-z]/.test(s) },
  { texto: "1 número", ok: (s) => /\d/.test(s) },
  { texto: "1 caractere especial (ex: !@#$%)", ok: (s) => /[^A-Za-z0-9]/.test(s) },
  { texto: "Sem espaços", ok: (s) => !/\s/.test(s) },
];

export function senhaForte(senha) {
  return regrasSenha.every((regra) => regra.ok(senha));
}

export default function ChecklistSenha({ senha }) {
  return (
    <ul className={styles.lista} aria-live="polite">
      {regrasSenha.map((regra) => {
        const cumprida = regra.ok(senha);
        return (
          <li key={regra.texto} className={cumprida ? styles.ok : styles.pendente}>
            <span aria-hidden="true">{cumprida ? "✓" : "○"}</span> {regra.texto}
          </li>
        );
      })}
    </ul>
  );
}