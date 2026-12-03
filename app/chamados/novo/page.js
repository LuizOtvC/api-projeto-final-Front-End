"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Carregando from "@/components/Carregando/Carregando";
import FormChamado from "@/components/FormChamado/FormChamado";
import RotaProtegida from "@/components/RotaProtegida/RotaProtegida";
import { criarChamado, listarCategorias } from "@/lib/banco";

const ROTULO_PRIORIDADE = { baixa: "Baixa", media: "Média", alta: "Alta" };
const ROTULO_STATUS = {
  aberto: "Aberto",
  em_andamento: "Em andamento",
  fechado: "Fechado",
};

const PREVIA_INICIAL = {
  titulo: "",
  prioridade: "media",
  status: "aberto",
  categoria_id: "",
  descricao: "",
};

const OBRIGATORIOS = {
  titulo: "Título",
  categoria_id: "Categoria",
  descricao: "Descrição",
};

const MASCOTE = { aberto: "🎫", em_andamento: "🛠️", fechado: "🎉" };


const FRASES = {
  aberto: [
    "Vai dar trabalho, né? Conta logo o que aconteceu. 🙄",
    "Mais um chamado pra coleção. Que beleza!",
    "Pode reclamar, só não vale chorar depois. 😌",
    "Conta o problema, bola de cristal tá em manutenção.",
    "Abriu chamado? Agora sustenta o que pediu. 😏",
    "Lá vem história... Pode falar!",
  ],
  em_andamento: [
    "Já nasce em andamento? Ansiedade tá em dia!",
    "Calma, apressadinho, a gente não é o Flash. ⚡",
    "Estamos trabalhando, pode respirar.",
    "O chamado tá andando, diferente de certas pessoas.",
    "Café, paciência e um pouquinho de ódio. ☕",
    "Não precisa vigiar, a gente sabe trabalhar. 🙄",
  ],
  fechado: [
    "Já nasce fechado? Até que enfim uma notícia boa!",
    "Nem deu tempo de reclamar. Que decepção!",
    "Resolvido antes de virar novela. 🎬",
    "Mais um pra conta. Somos bons, fazer o quê?",
    "Fechado! Pode procurar outro problema agora. 😘",
    "Foi tão rápido que nem deu tempo de sentir saudade.",
  ],
};


const CORES_CONFETE = ["#ff4d6a", "#f59e0b", "#22c55e", "#3b82f6", "#f4f4f6"];

export default function NovoChamado() {
  const router = useRouter();
  const [categorias, setCategorias] = useState(null); // null = ainda carregando
  const [previa, setPrevia] = useState(PREVIA_INICIAL);
  const [sucesso, setSucesso] = useState(false);
  const [versao, setVersao] = useState(0); // muda para recriar o formulário
  const [cliques, setCliques] = useState(0);
  const [pulando, setPulando] = useState(false);
  const cartaoRef = useRef(null);

  useEffect(() => {
    listarCategorias().then((lista) => setCategorias(lista));
  }, []);

  // Zera tudo quando a página é montada ou reaproveitada (voltar/avançar)
  useEffect(() => {
    const resetar = () => {
      setSucesso(false);
      setPrevia(PREVIA_INICIAL);
      setVersao((v) => v + 1);
    };

    resetar();

    const aoVoltar = (event) => {
      if (event.persisted) resetar();
    };
    window.addEventListener("pageshow", aoVoltar);
    return () => window.removeEventListener("pageshow", aoVoltar);
  }, []);

  const salvar = async (dados) => {
    await criarChamado(dados);
    setSucesso(true);
    await new Promise((resolve) => setTimeout(resolve, 1800));
    router.replace("/");
  };

  // --- cartão que inclina com o mouse ---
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

  // --- mascote ---
  const cutucar = () => {
    setCliques((c) => c + 1);
    setPulando(true);
  };

  const nomeCategoria = categorias?.find(
    (c) => String(c.id) === String(previa.categoria_id)
  )?.nome;

  const preenchidos = Object.keys(OBRIGATORIOS).filter(
    (campo) => String(previa[campo] ?? "").trim() !== ""
  );

  const frases = FRASES[previa.status] ?? FRASES.aberto;
  const frase = frases[cliques % frases.length];

  return (
    <RotaProtegida>
      <main className="conteudo pagina-novo">
        <section className="pagina-novo__form">
          <h1>Novo Chamado</h1>
          <p className="texto-suave">
            Descreva o problema com o máximo de detalhes.
          </p>
          {categorias ? (
            <FormChamado
              key={versao}
              categorias={categorias}
              aoSalvar={salvar}
              aoMudar={setPrevia}
            />
          ) : (
            <Carregando />
          )}
        </section>

        <aside className="pagina-novo__lateral">
          <div className="mascote">
            <button
              type="button"
              className={`mascote__emoji ${pulando ? "mascote__emoji--pula" : ""}`}
              onClick={cutucar}
              onAnimationEnd={() => setPulando(false)}
              aria-label="Cutucar o mascote"
            >
              {MASCOTE[previa.status] ?? "🎫"}
            </button>
            <p className="mascote__balao" key={`${previa.status}-${cliques}`}>
              {frase}
            </p>
          </div>

          <h2 className="lateral-titulo">Pré-visualização</h2>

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
                {nomeCategoria || "Sem categoria"}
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
                Preencha os campos para ver o cartão ganhar vida
              </span>
            ) : (
              <>
                <strong>
                  {preenchidos.length} de {Object.keys(OBRIGATORIOS).length}{" "}
                  preenchidos:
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
            <li>Diga o que você já tentou fazer</li>
            <li>Informe quando o problema começou</li>
          </ul>
        </aside>
      </main>

      {sucesso && (
        <div className="sucesso" role="status">
          <div className="confete" aria-hidden="true">
            {Array.from({ length: 28 }, (_, i) => (
              <i
                key={i}
                style={{
                  "--x": `${(i * 37) % 100}vw`,
                  "--d": `${(i % 7) * 0.12}s`,
                  "--r": `${(i * 53) % 360}deg`,
                  "--c": CORES_CONFETE[i % CORES_CONFETE.length],
                }}
              />
            ))}
          </div>
          <svg viewBox="0 0 52 52" aria-hidden="true">
            <circle className="sucesso__circulo" cx="26" cy="26" r="25" />
            <path className="sucesso__check" d="M14 27 l8 8 l16 -16" />
          </svg>
          <p>Chamado criado com sucesso!</p>
        </div>
      )}
    </RotaProtegida>
  );
}