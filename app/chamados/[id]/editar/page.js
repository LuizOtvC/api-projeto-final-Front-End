"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Carregando from "@/components/Carregando/Carregando";
import FormChamado from "@/components/FormChamado/FormChamado";
import Mensagem from "@/components/Mensagem/Mensagem";
import RotaProtegida from "@/components/RotaProtegida/RotaProtegida";
import { atualizarChamado, buscarChamado, listarCategorias } from "@/lib/banco";

export default function EditarChamado() {
  const { id } = useParams();
  const router = useRouter();
  const [chamado, setChamado] = useState(null);
  const [categorias, setCategorias] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    Promise.all([buscarChamado(id), listarCategorias()])
      .then(([encontrada, lista]) => {
        setChamado(encontrada);
        setCategorias(lista);
      })
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false));
  }, [id]);

  const salvar = async (dados) => {
    await atualizarChamado(id, dados);
    router.push(`/chamados/${id}`);
  };

  return (
    <RotaProtegida>
      <h1>Editar chamado</h1>
      {carregando && <Carregando />}
      <Mensagem tipo="erro">{erro}</Mensagem>

      {/* o formulário só aparece depois que a receita chegou: ele usa receitaInicial uma vez */}
      {chamado && (
        <FormChamado
          categorias={categorias}
          chamadoInicial={chamado}
          aoSalvar={salvar}
        />
      )}
    </RotaProtegida>
  );
}