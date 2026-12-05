"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Carregando from "@/components/Carregando/Carregando";
import FormChamado from "@/components/FormChamado/FormChamado";
import Mensagem from "@/components/Mensagem/Mensagem";
import RotaProtegida from "@/components/RotaProtegida/RotaProtegida";
import { atualizarChamado, buscarChamado, listarCategorias } from "@/lib/banco";

export default function EditarChamado() {
  const { id } = useParams();
  const [chamado, setChamado] = useState(null);
  const [categorias, setCategorias] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  // carrega o chamado e as categorias
  

  

  const salvar = async (dados) => {
    await atualizarChamado(id, dados); // se der erro, o FormChamado mostra a mensagem
    window.location.replace(`/chamados/${id}`);
  };

  return (
    <RotaProtegida>
      <h1>Editar chamado</h1>
      {carregando && <Carregando />}
      <Mensagem tipo="erro">{erro}</Mensagem>

      
    </RotaProtegida>
  );
}