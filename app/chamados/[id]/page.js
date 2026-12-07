"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";

import Carregando from "@/components/Carregando/Carregando";
import FormChamado from "@/components/FormChamado/FormChamado";
import Mensagem from "@/components/Mensagem/Mensagem";

import {
  buscarChamado,
  listarCategorias,
  atualizarChamado,
  excluirChamado,
} from "@/lib/banco";

import { useSessao } from "@/lib/sessao";

import styles from "./page.module.css";

const ROTULO_PRIORIDADE = {
  baixa: "Baixa",
  media: "Média",
  alta: "Alta",
};

const ROTULO_STATUS = {
  aberto: "Aberto",
  em_andamento: "Em andamento",
  fechado: "Fechado",
};

const MASCOTE = {
  aberto: "🎫",
  em_andamento: "🛠️",
  fechado: "🎉",
};

const FRASES = {
  aberto: [
    "Vai dar trabalho, né? Conta logo o que aconteceu.",
    "Mais um chamado pra coleção. Que beleza!",
    "Conta o problema, bola de cristal tá em manutenção.",
    "Lá vem história... Pode falar!",
  ],
  em_andamento: [
    "Já estamos trabalhando nesse chamado!",
    "Calma, apressadinho, a gente não é o Flash.",
    "Estamos trabalhando, pode respirar.",
  ],
  fechado: [
    "Até que enfim uma notícia boa!",
    "Resolvido antes de virar novela.",
    "Mais um pra conta. Somos bons, fazer o quê?",
  ],
};

const OBRIGATORIOS = {
  titulo: "Título",
  categoria_id: "Categoria",
  descricao: "Descrição",
};

export default function VisualizarChamado() {
  const { id } = useParams();
  const router = useRouter();

  const { usuario, carregando: carregandoSessao } = useSessao();

  const [chamado, setChamado] = useState(null);
  const [categorias, setCategorias] = useState(null);
  const [previa, setPrevia] = useState(null);

  const [carregando, setCarregando] = useState(true);
  const [editando, setEditando] = useState(false);
  const [removendo, setRemovendo] = useState(false);

  const [erro, setErro] = useState("");
  const [erroAcao, setErroAcao] = useState("");

  const [cliques, setCliques] = useState(0);
  const [pulando, setPulando] = useState(false);

  const cartaoRef = useRef(null);

  // Verifica se existe uma sessão.
  const logado = Boolean(usuario);

  const linkLogin =
    `/login?voltar=${encodeURIComponent(`/chamados/${id}`)}`;

  // Carregar chamado
  useEffect(() => {
    let cancelado = false;

    setCarregando(true);
    setErro("");

    buscarChamado(id)
      .then((dados) => {
        if (cancelado) return;

        setChamado(dados);

        setPrevia({
          titulo: dados.titulo || "",
          prioridade: dados.prioridade || "media",
          status: dados.status || "aberto",
          categoria_id: String(dados.categoria_id ?? ""),
          descricao: dados.descricao || "",
        });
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

  // Carregar categorias para edição
  useEffect(() => {
    if (carregandoSessao || !logado) return;

    let cancelado = false;

    listarCategorias()
      .then((dados) => {
        if (!cancelado) setCategorias(dados);
      })
      .catch((e) => {
        if (!cancelado) setErroAcao(e.message);
      });

    return () => {
      cancelado = true;
    };
  }, [carregandoSessao, logado]);

  // Salvar alterações
  const salvar = async (dados) => {
    try {
      const atualizado = await atualizarChamado(id, dados);

      const dadosAtualizados =
        atualizado || await buscarChamado(id);

      setChamado(dadosAtualizados);

      setPrevia({
        titulo: dadosAtualizados.titulo || "",
        prioridade: dadosAtualizados.prioridade || "media",
        status: dadosAtualizados.status || "aberto",
        categoria_id: String(dadosAtualizados.categoria_id ?? ""),
        descricao: dadosAtualizados.descricao || "",
      });

      setErroAcao("");
      setEditando(false);
    } catch (e) {
      setErroAcao(e.message);
      throw e;
    }
  };

  // Excluir chamado
  const excluir = async () => {
    const confirmar = window.confirm(
      "Tem certeza que deseja excluir este chamado?"
    );

    if (!confirmar) return;

    setRemovendo(true);
    setErroAcao("");

    try {
      await excluirChamado(id);

      router.push("/");
      router.refresh();
    } catch (e) {
      setErroAcao(e.message);
      setRemovendo(false);
    }
  };

  // Cancelar edição
  const cancelar = () => {
    setPrevia({
      titulo: chamado.titulo || "",
      prioridade: chamado.prioridade || "media",
      status: chamado.status || "aberto",
      categoria_id: String(chamado.categoria_id ?? ""),
      descricao: chamado.descricao || "",
    });

    setEditando(false);
    setErroAcao("");
  };

  // Inclinação do cartão
  const inclinar = (event) => {
    const el = cartaoRef.current;
    if (!el) return;

    const r = el.getBoundingClientRect();

    const x = (event.clientX - r.left) / r.width;
    const y = (event.clientY - r.top) / r.height;

    el.style.setProperty("--ry", `${(x - 0.5) * 16}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * 16}deg`);
    el.style.setProperty("--gx", `${x * 100}%`);
    el.style.setProperty("--gy", `${y * 100}%`);
  };

  const soltar = () => {
    const el = cartaoRef.current;
    if (!el) return;

    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--gx", "50%");
    el.style.setProperty("--gy", "50%");
  };

  // Mascote
  const cutucar = () => {
    setCliques((c) => c + 1);
    setPulando(true);
  };

  if (carregando || carregandoSessao || !previa) {
    return (
      <main className="conteudo">
        <Carregando texto="Carregando chamado..." />
      </main>
    );
  }

  if (erro || !chamado) {
    return (
      <main className="conteudo">
        <Mensagem tipo="erro">
          {erro || "Chamado não encontrado."}
        </Mensagem>

        <Link href="/" className={styles.botaoVoltar}>
          Voltar para chamados
        </Link>
      </main>
    );
  }

  const nomeCategoria =
    categorias?.find(
      (c) => String(c.id) === String(previa.categoria_id)
    )?.nome || chamado.categoria || "Sem categoria";

  const preenchidos = Object.keys(OBRIGATORIOS).filter(
    (campo) => String(previa[campo] ?? "").trim() !== ""
  );

  const frases = FRASES[previa.status] || FRASES.aberto;
  const frase = frases[cliques % frases.length];

  return (
    <main className="conteudo pagina-novo">

      {/* COLUNA ESQUERDA */}
      <section className="pagina-novo__form">

        {/* NAVEGAÇÃO SUPERIOR */}
        <div className={styles.acoes}>
          <Link href="/" className={styles.botaoVoltar}>
            Voltar para chamados
          </Link>

          {!logado && (
            <Link
              href={linkLogin}
              className={styles.botaoEntrar}
            >
              Entrar
            </Link>
          )}
        </div>

        {erroAcao && (
          <Mensagem tipo="erro">
            {erroAcao}
          </Mensagem>
        )}

        <h1>
          {editando ? "Editar Chamado" : "Chamado"}
        </h1>

        <p className="texto-suave">
          {editando
            ? "Altere as informações do chamado e acompanhe a pré-visualização."
            : "Visualize as informações deste chamado."}
        </p>

        {editando && logado ? (
          categorias ? (
            <FormChamado
              key={chamado.id}
              categorias={categorias}
              chamadoInicial={chamado}
              aoSalvar={salvar}
              aoMudar={setPrevia}
            />
          ) : (
            <Carregando texto="Carregando categorias..." />
          )
        ) : (
          <div className={styles.detalhes}>
            <div className={styles.campoDetalhe}>
              <strong>Título</strong>
              <p>{chamado.titulo}</p>
            </div>

            <div className={styles.campoDetalhe}>
              <strong>Categoria</strong>
              <p>{nomeCategoria}</p>
            </div>

            <div className={styles.campoDetalhe}>
              <strong>Prioridade</strong>
              <p>
                {ROTULO_PRIORIDADE[chamado.prioridade] ||
                  chamado.prioridade}
              </p>
            </div>

            <div className={styles.campoDetalhe}>
              <strong>Status</strong>
              <p>
                {ROTULO_STATUS[chamado.status] ||
                  chamado.status}
              </p>
            </div>

            <div className={styles.campoDetalhe}>
              <strong>Descrição</strong>
              <p className={styles.descricaoDetalhe}>
                {chamado.descricao}
              </p>
            </div>
          </div>
        )}

        {!logado && (
          <p className="texto-suave">
            Entre na sua conta para editar ou excluir este chamado.
          </p>
        )}

        {/* AÇÕES (só aparecem logado) */}
        {logado && (
          <div className={styles.acoesInferiores}>
            {editando ? (
              <button
                type="button"
                className={styles.botaoVoltar}
                onClick={cancelar}
              >
                Cancelar edição
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className={styles.botaoEditar}
                  onClick={() => setEditando(true)}
                >
                  Editar chamado
                </button>

                <button
                  type="button"
                  className={styles.botaoExcluir}
                  onClick={excluir}
                  disabled={removendo}
                >
                  {removendo ? "Excluindo..." : "Excluir chamado"}
                </button>
              </>
            )}
          </div>
        )}

      </section>

      {/* COLUNA DIREITA: PRÉ-VISUALIZAÇÃO */}
      <aside className="pagina-novo__lateral">

        <div className="mascote">
          <button
            type="button"
            className={`mascote__emoji ${
              pulando ? "mascote__emoji--pula" : ""
            }`}
            onClick={cutucar}
            onAnimationEnd={() => setPulando(false)}
            aria-label="Cutucar o mascote"
          >
            {MASCOTE[previa.status] || "🎫"}
          </button>

          <p
            className="mascote__balao"
            key={`${previa.status}-${cliques}`}
          >
            {frase}
          </p>
        </div>

        <h2 className="lateral-titulo">
          Pré-visualização
        </h2>

        <div
          className="tilt"
          ref={cartaoRef}
          onMouseMove={inclinar}
          onMouseLeave={soltar}
        >
          <article className={`previa previa--${previa.prioridade}`}>
            <div className="previa__topo">
              <span className={`selo selo--${previa.prioridade}`}>
                {ROTULO_PRIORIDADE[previa.prioridade]}
              </span>

              <span className="selo selo--status">
                {ROTULO_STATUS[previa.status]}
              </span>
            </div>

            <h3 className={previa.titulo ? "" : "previa__vazio"}>
              {previa.titulo || "Título do chamado"}
            </h3>

            <p className="previa__categoria">
              {nomeCategoria}
            </p>

            <p
              className={`previa__descricao ${
                previa.descricao ? "" : "previa__vazio"
              }`}
            >
              {previa.descricao || "A descrição aparece aqui..."}
            </p>
          </article>

          <span className="tilt__brilho" aria-hidden="true" />
        </div>

        <div className="mudancas">
          {preenchidos.length === 0 ? (
            <span className="mudancas__vazio">
              Nenhuma informação preenchida.
            </span>
          ) : (
            <>
              <strong>
                {preenchidos.length} de 3 campos preenchidos:
              </strong>

              {preenchidos.map((campo) => (
                <span key={campo} className="chip">
                  ✓ {OBRIGATORIOS[campo]}
                </span>
              ))}
            </>
          )}
        </div>

        <ul className="dicas">
          <li>Use um título curto e objetivo</li>
          <li>Descreva o problema com detalhes</li>
          <li>Escolha a prioridade adequada</li>
        </ul>

      </aside>

    </main>
  );
}