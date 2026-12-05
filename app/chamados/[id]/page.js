"use client";

import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import Carregando from "@/components/Carregando/Carregando";
import FormChamado from "@/components/FormChamado/FormChamado";
import Mensagem from "@/components/Mensagem/Mensagem";
import RotaProtegida from "@/components/RotaProtegida/RotaProtegida";
import { useParams } from "next/navigation";
import {
  atualizarChamado,
  buscarChamado,
  excluirChamado,
  listarCategorias,
} from "@/lib/banco";

const ROTULO_PRIORIDADE = { baixa: "Baixa", media: "Média", alta: "Alta" };
const ROTULO_STATUS = {
  aberto: "Aberto",
  em_andamento: "Em andamento",
  fechado: "Fechado",
};

const CAMPOS = {
  titulo: "Título",
  prioridade: "Prioridade",
  status: "Status",
  categoria_id: "Categoria",
  descricao: "Descrição",
};

const MASCOTE = {
  aberto: ["🥺", "🙄", "😏", "🤨", "😌", "😮‍💨"],
  em_andamento: ["😅", "😤", "😒", "🥱", "😑", "🙃"],
  fechado: ["😎", "😁", "😇", "😘", "🤯", "😌"],
};

const FRASES = {
  aberto: [
    "Chamado aberto! Agora é rezar 3 pai nosso. 🙏",
    "Olha só, mais um problema pra nossa coleção.",
    "Abriu chamado e já quer solução? Calma, emocionado. 🙄",
    "Descreve direito, a gente ainda não desenvolveu telepatia.",
    "Recebemos seu desespero. Estamos analisando. 😌",
    "Mais um chamado... vocês não cansam, né?",
  ],
  em_andamento: [
    "Estamos trabalhando! Milagre não fazemos. 🔧",
    "Calma, fiscal de chamado. Tá andando!",
    "Já estamos cuidando disso, ansiedade tem limite.",
    "Café tomado, paciência acabando e o chamado andando. ☕",
    "Não adianta ficar olhando, não vai resolver sozinho.",
    "Estamos tentando, colaboração seria bom também. 🙃",
  ],
  fechado: [
    "Resolvido! Pode parar de encher o saco. ❤️",
    "Pronto, criatura. Já pode voltar a trabalhar.",
    "Mais um problema que não era nosso, mas resolvemos.",
    "Chamado encerrado. Vai arrumar outra coisa pra fazer. 😘",
    "Milagre realizado! Nem a gente acreditou.",
    "Resolvido! Pode guardar o drama.",
  ],
};

export default function EditarChamado() {
  const { id } = useParams();
  const [chamado, setChamado] = useState(null);
  const [categorias, setCategorias] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const [previa, setPrevia] = useState(null);
  const [cliques, setCliques] = useState(0);
  const [pulando, setPulando] = useState(false);
  const cartaoRef = useRef(null);


  const [pendente, setPendente] = useState(null);
  const [etapa, setEtapa] = useState("perguntando");
  const [erroSalvar, setErroSalvar] = useState("");

  // carrega o chamado e as categorias
  useEffect(() => {
    Promise.all([buscarChamado(id), listarCategorias()])
      .then(([encontrado, lista]) => {
        setChamado(encontrado);
        setCategorias(lista);
      })
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false));
  }, [id]);

  // o "Salvar" do formulário só abre a confirmação
  const salvar = async (dados) => {
    setErroSalvar("");
    setEtapa("perguntando");
    setPendente({ tipo: "salvar", dados });
  };

  const pedirExclusao = () => {
    setErroSalvar("");
    setEtapa("perguntando");
    setPendente({ tipo: "excluir" });
  };

  // aqui salva ou exclui de verdade, mostra a animação e volta pro início
  const confirmar = async () => {
    setErroSalvar("");
    setEtapa("salvando");
    try {
      if (pendente.tipo === "excluir") {
        await excluirChamado(id);
      } else {
        await atualizarChamado(id, pendente.dados);
      }
      setEtapa("salvo");
      await new Promise((resolve) => setTimeout(resolve, 1200));
      window.location.replace("/");
    } catch (e) {
      setErroSalvar(e.message);
      setEtapa("perguntando");
    }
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

  const nomeCategoria = categorias.find(
    (c) => String(c.id) === String(previa?.categoria_id)
  )?.nome;

  const mudancas =
    chamado && previa
      ? Object.keys(CAMPOS).filter(
          (campo) =>
            String(previa[campo] ?? "").trim() !==
            String(chamado[campo] ?? "").trim()
        )
      : [];

  const frases = FRASES[previa?.status] ?? FRASES.aberto;
  const frase = frases[cliques % frases.length];
  const caras = MASCOTE[previa?.status] ?? MASCOTE.aberto;
  const cara = caras[cliques % caras.length];

  const excluindo = pendente?.tipo === "excluir";

  return (
    <RotaProtegida>
      <main className="conteudo pagina-novo">
        <section className="pagina-novo__form">
          <h1>Editar chamado</h1>
          <p className="texto-suave">
            Mexa nos campos e veja o cartão mudar ao vivo.
          </p>

          {carregando && <Carregando />}
          <Mensagem tipo="erro">{erro}</Mensagem>

          {/* o formulário só aparece depois que o chamado chegou: ele usa chamadoInicial uma vez */}
          {chamado && (
            <FormChamado
              categorias={categorias}
              chamadoInicial={chamado}
              aoSalvar={salvar}
              aoMudar={setPrevia}
            />
          )}

          {chamado && (
            <button type="button" className="botao-excluir" onClick={pedirExclusao}>
              Excluir chamado
            </button>
          )}
        </section>

        {previa && (
          <aside className="pagina-novo__lateral">
            <div className="mascote">
              <button
                type="button"
                className={`mascote__emoji ${pulando ? "mascote__emoji--pula" : ""}`}
                onClick={cutucar}
                onAnimationEnd={() => setPulando(false)}
                aria-label="Cutucar o mascote"
              >
                {cara}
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
              {mudancas.length === 0 ? (
                <span className="mudancas__vazio">Nenhuma alteração ainda</span>
              ) : (
                <>
                  <strong>
                    {mudancas.length}{" "}
                    {mudancas.length === 1 ? "alteração" : "alterações"}:
                  </strong>
                  {mudancas.map((campo) => (
                    <span key={campo} className="chip">
                      {CAMPOS[campo]}
                    </span>
                  ))}
                </>
              )}
            </div>
          </aside>
        )}
      </main>

      {pendente && (
        <div className="confirma" role="dialog" aria-modal="true" aria-labelledby="confirma-titulo">
          <div className="confirma__caixa">
            <span
              className={`confirma__emoji ${etapa === "salvo" ? "confirma__emoji--voa" : ""}`}
              aria-hidden="true"
            >
              {etapa === "salvo" ? (excluindo ? "🫡" : "🥳") : excluindo ? "😱" : "🤨"}
            </span>
            <h2 id="confirma-titulo">
              {etapa === "salvo"
                ? excluindo ? "Excluído!" : "Salvo!"
                : excluindo ? "Excluir este chamado?" : "Salvar as alterações?"}
            </h2>
            {excluindo && etapa !== "salvo" && <p>Essa ação não pode ser desfeita.</p>}
            <Mensagem tipo="erro">{erroSalvar}</Mensagem>
            {etapa !== "salvo" && (
              <div className="confirma__botoes">
                <button type="button" onClick={() => setPendente(null)} disabled={etapa === "salvando"}>
                  Voltar
                </button>
                <button type="button" onClick={confirmar} disabled={etapa === "salvando"}>
                  {etapa === "salvando"
                    ? excluindo ? "Excluindo..." : "Salvando..."
                    : "Confirmar"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </RotaProtegida>
  );
}