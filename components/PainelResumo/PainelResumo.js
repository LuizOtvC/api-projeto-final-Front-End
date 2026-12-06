import styles from "./PainelResumo.module.css";

export default function PainelResumo({ itens, selecionado, aoSelecionar }) {
  return (
    <div className={styles.painel} role="group" aria-label="Resumo dos chamados">
      {itens.map((item) => {
        const ativo = selecionado === item.chave;
        return (
          <button
            key={item.chave}
            type="button"
            className={`${styles.cartao} ${ativo ? styles.ativo : ""}`}
            onClick={() => aoSelecionar(ativo ? "" : item.chave)}
            aria-pressed={ativo}
          >
            <span className={styles.numero}>{item.total}</span>
            <span className={styles.rotulo}>{item.rotulo}</span>
          </button>
        );
      })}
    </div>
  );
}