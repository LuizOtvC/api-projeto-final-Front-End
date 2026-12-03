import Link from "next/link";
import styles from "./CardChamado.module.css";

const FORMATAR_TEXTO = {
  aberto: "Aberto",
  em_andamento: "Em andamento",
  fechado: "Fechado",
  baixa: "Baixa",
  media: "Média",
  alta: "Alta",
};

export default function CardChamado({ chamado }) {
  const statusFormatado = FORMATAR_TEXTO[chamado.status] || chamado.status;
  const prioridadeFormatada = FORMATAR_TEXTO[chamado.prioridade] || chamado.prioridade;

  return (
    <li>
      <Link href={`/chamados/${chamado.id}`} className={styles.card}>
        <div className={styles.topo}>
          <span className={styles.categoria}>{chamado.categoria}</span>
        
        </div>

        <h2 className={styles.titulo}>{chamado.titulo}</h2>

        <div className={styles.rodape}>
          <span className={`${styles.badge} ${styles[`status_${chamado.status}`]}`}>
            <span className={styles.bolinha} />
            {statusFormatado}
          </span>

          <span className={`${styles.badge} ${styles[`prioridade_${chamado.prioridade}`]}`}>
            Prioridade: {prioridadeFormatada}
          </span>
        </div>
      </Link>
    </li>
  );
}