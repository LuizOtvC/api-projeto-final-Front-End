"use client";

import { useEffect, useState } from "react";
import Campo from "@/components/Campo/Campo";
import Botao from "@/components/Botao/Botao";
import Mensagem from "@/components/Mensagem/Mensagem";
import styles from "./FormChamado.module.css";

const VAZIO = {
  titulo: "",
  prioridade: "media",
  status: "aberto",
  categoria_id: "",
  descricao: "",
};

const LIMITES = { titulo: 80, descricao: 500 };

const PRIORIDADES = [
  { valor: "baixa", rotulo: "Baixa" },
  { valor: "media", rotulo: "Média" },
  { valor: "alta", rotulo: "Alta" },
];

function Contador({ atual, max }) {
  const perto = atual >= max * 0.9;
  return (
    <small
      className={`${styles.contador} ${perto ? styles.contadorAlerta : ""}`}
    >
      {atual}/{max}
    </small>
  );
}

export default function FormChamado({
  categorias = [],
  chamadoInicial = VAZIO,
  aoSalvar,
  aoMudar, // opcional: recebe os dados a cada alteração (pré-visualização)
}) {
  const [dados, setDados] = useState({ ...VAZIO, ...chamadoInicial });
  const [erros, setErros] = useState({});
  const [mensagem, setMensagem] = useState("");
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    if (aoMudar) aoMudar(dados);
  }, [dados, aoMudar]);

  const mudar = (event) => {
    const { name, value } = event.target;
    const limite = LIMITES[name];
    setDados((anterior) => ({
      ...anterior,
      [name]: limite ? value.slice(0, limite) : value,
    }));
  };

  const validar = () => {
    const novos = {};
    if (dados.titulo.trim().length < 3) {
      novos.titulo = "O título precisa de pelo menos 3 letras.";
    }
    if (!dados.prioridade) {
      novos.prioridade = "Escolha uma prioridade.";
    }
    if (!dados.status) {
      novos.status = "Escolha um status.";
    }
    if (String(dados.categoria_id) === "") {
      novos.categoria_id = "Escolha uma categoria.";
    }
    if (dados.descricao.trim().length < 10) {
      novos.descricao = "Descreva o problema com pelo menos 10 letras.";
    }
    return novos;
  };

  const enviar = async (event) => {
    event.preventDefault();
    const novos = validar();
    setErros(novos);
    if (Object.keys(novos).length > 0) return;

    setSalvando(true);
    setMensagem("");
    try {
      await aoSalvar({
        ...dados,
        categoria_id: Number(dados.categoria_id),
      });
      setSalvando(false);
    } catch (erro) {
      setMensagem(erro.message);
      setSalvando(false);
    }
  };

  return (
    <form className={styles.formulario} onSubmit={enviar} noValidate>
      <Mensagem tipo="erro">{mensagem}</Mensagem>

      <div className={styles.grupo}>
        <Campo
          rotulo="Título"
          id="titulo"
          name="titulo"
          value={dados.titulo}
          onChange={mudar}
          erro={erros.titulo}
        />
        <Contador atual={dados.titulo.length} max={LIMITES.titulo} />
      </div>

      <fieldset className={styles.prioridades}>
        <legend>Prioridade</legend>
        <div className={styles.opcoes}>
          {PRIORIDADES.map((p) => (
            <label
              key={p.valor}
              className={styles.opcao}
              data-prioridade={p.valor}
            >
              <input
                type="radio"
                name="prioridade"
                value={p.valor}
                checked={dados.prioridade === p.valor}
                onChange={mudar}
              />
              <span>{p.rotulo}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className={styles.linha}>
        <Campo
          rotulo="Status"
          id="status"
          name="status"
          value={dados.status}
          onChange={mudar}
          erro={erros.status}
        >
          <option value="aberto">Aberto</option>
          <option value="em_andamento">Em andamento</option>
          <option value="fechado">Fechado</option>
        </Campo>

        <Campo
          rotulo="Categoria"
          id="categoria_id"
          name="categoria_id"
          value={dados.categoria_id}
          onChange={mudar}
          erro={erros.categoria_id}
        >
          <option value="">Escolha...</option>
          {categorias.map((categoria) => (
            <option key={categoria.id} value={categoria.id}>
              {categoria.nome}
            </option>
          ))}
        </Campo>
      </div>

      <div className={styles.grupo}>
        <Campo
          rotulo="Descrição"
          id="descricao"
          name="descricao"
          multilinha
          value={dados.descricao}
          onChange={mudar}
          erro={erros.descricao}
        />
        <Contador atual={dados.descricao.length} max={LIMITES.descricao} />
      </div>

      <Botao type="submit" disabled={salvando}>
        {salvando ? "Salvando..." : "Salvar"}
      </Botao>
    </form>
  );
}