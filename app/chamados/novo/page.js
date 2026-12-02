"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Carregando from "@/components/Carregando/Carregando";
import FormChamado from "@/components/FormChamado/FormChamado";
import RotaProtegida from "@/components/RotaProtegida/RotaProtegida";
import { criarChamado, listarCategorias } from "@/lib/banco";

export default function NovoChamado() {
  const router = useRouter();
  const [categorias, setCategorias] = useState(null); // null = ainda carregando

  useEffect(() => {
    listarCategorias().then((lista) => setCategorias(lista));
  }, []);

  const salvar = async (dados) => {
    await criarChamado(dados); // se der 400 ou 401, o FormReceita mostra a mensagem
    router.push("/");
  };

  return (
    <RotaProtegida>
      <h1>Novo Chamado</h1>
      {categorias ? (
        <FormChamado categorias={categorias} aoSalvar={salvar} />
      ) : (
        <Carregando />
      )}
    </RotaProtegida>
  );
}