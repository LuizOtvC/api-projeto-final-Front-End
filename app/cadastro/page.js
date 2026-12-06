"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Botao from "@/components/Botao/Botao";
import Campo from "@/components/Campo/Campo";
import CampoSenha from "@/components/CampoSenha/CampoSenha";
import Mensagem from "@/components/Mensagem/Mensagem";
import ChecklistSenha, { senhaForte } from "@/components/CheckListSenha/CheckListSenha";
import { cadastrarUsuario } from "@/lib/banco";
import styles from "../login/login.module.css";

export default function Cadastro() {
  const router = useRouter();
  const [dados, setDados] = useState({ nome: "", email: "", senha: "" });
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  const mudar = (campo) => (event) => {
    const valor = event.target.value;
    setDados((atual) => ({ ...atual, [campo]: valor }));
  };

  const enviar = async (event) => {
    event.preventDefault();
    setErro("");
    setEnviando(true);
    try {
      await cadastrarUsuario(dados);
      router.push("/login"); // conta criada: agora é só entrar
    } catch (e) {
      setErro(e.message); // 400 (campo vazio) ou 409 (e-mail repetido)
      setEnviando(false);
    }
  };

  return (
    <form className={styles.login} onSubmit={enviar} noValidate>
      <h1>Criar conta</h1>
      <Mensagem tipo="erro">{erro}</Mensagem>
      <Campo
        rotulo="Nome"
        id="nome"
        name="nome"
        value={dados.nome}
        onChange={mudar("nome")}
      />
      <Campo
        rotulo="E-mail"
        id="email"
        name="email"
        type="email"
        value={dados.email}
        onChange={mudar("email")}
      />
      <CampoSenha
        rotulo="Senha"
        id="senha"
        value={dados.senha}
        onChange={mudar("senha")}
        autoComplete="new-password"
      />
      <ChecklistSenha senha={dados.senha} />
      <Botao type="submit" disabled={enviando || !senhaForte(dados.senha)}>
        {enviando ? "Criando..." : "Criar conta"}
      </Botao>
      <p>
        Já tem conta? <Link className={styles.cadastro} href="/login">Entrar</Link>
      </p>
    </form>
  );
}