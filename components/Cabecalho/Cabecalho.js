"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSessao, sair } from "@/lib/sessao";
import styles from "./Cabecalho.module.css";

export default function Cabecalho() {
  const caminho = usePathname();
  const router = useRouter();
  const { usuario } = useSessao();

  const fazerLogout = () => {
    sair();
    router.push("/");
  };

  return (
    <header className={styles.cabecalho}>
      <Link href="/" className={styles.marca}>
        Página de Chamados
      </Link>

      <nav className={styles.menu}>
        <Link
          href="/"
          className={caminho === "/" ? styles.ativo : styles.link}
        >
          Chamados
        </Link>

        <Link
          href="/categorias/nova"
          className={caminho === "/categorias/nova" ? styles.ativo : styles.link}
        >
          Nova categoria
        </Link>

        <Link
          href="/chamados/novo"
          className={styles.botaoPrincipal}
        >
          + Novo chamado
        </Link>

        {usuario ? (
          <button
            type="button"
            className={styles.botaoSair}
            onClick={fazerLogout}
          >
            Sair ({usuario.nome})
          </button>
        ) : (
          <Link href="/login" className={styles.link}>
            Entrar
          </Link>
        )}
      </nav>
    </header>
  );
}