import styles from "./FiltroCategorias.module.css";

// Não guarda nada: quem guarda é a página. O filtro só mostra e avisa.
// selecionada: id da categoria escolhida (0 = todas). aoSelecionar: função da página.
// busca: texto digitado. aoBuscar: função da página.
export default function FiltroCategorias({
  categorias,
  selecionada,
  aoSelecionar,
  busca,
  aoBuscar,
}) {
  return (
    <div className={styles.area}>
      <input
        type="search"
        className={styles.campo}
        value={busca}
        onChange={(e) => aoBuscar(e.target.value)}
        placeholder="Buscar chamado pelo título"
        aria-label="Buscar chamado pelo título"
      />
      <div className={styles.filtro}>
        <button
          type="button"
          className={selecionada === 0 ? styles.ativo : styles.opcao}
          onClick={() => aoSelecionar(0)}
        >
          Todas
        </button>
        {categorias.map((categoria) => (
          <button
            key={categoria.id}
            type="button"
            className={selecionada === categoria.id ? styles.ativo : styles.opcao}
            onClick={() => aoSelecionar(categoria.id)}
          >
            {categoria.nome}
          </button>
        ))}
      </div>
    </div>
  );
}