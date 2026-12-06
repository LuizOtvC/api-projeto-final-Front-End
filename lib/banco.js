// Versão com a API de verdade. Os nomes das funções são os mesmos do banco-local.js,
// então as páginas não mudam. (A versão de mentira está guardada em lib/banco-local.js.)
import { chamarApi } from "@/lib/api";

// A API devolve categoriaId e categoria: { id, nome }.
// As telas usam categoria_id e categoria (texto): convertemos aqui, num lugar só.
const doApi = (c) => ({
  ...c,
  categoria_id: c.categoriaId,
  categoria: c.categoria?.nome ?? "",
});

// O caminho contrário: do formulário para o corpo que a API espera.
const paraApi = (d) => ({
  titulo: d.titulo,
  descricao: d.descricao,
  prioridade: d.prioridade,
  status: d.status,
  categoriaId: Number(d.categoria_id),
});

export const listarCategorias = () => chamarApi("/categorias");
export const criarCategoria = (dados) =>
  chamarApi("/categorias", { method: "POST", body: dados });

export const listarChamados = async () =>
  (await chamarApi("/chamados")).map(doApi);
export const buscarChamado = async (id) =>
  doApi(await chamarApi(`/chamados/${id}`));
export const criarChamado = async (dados) =>
  doApi(await chamarApi("/chamados", { method: "POST", body: paraApi(dados) }));
export const atualizarChamado = async (id, dados) =>
  doApi(
    await chamarApi(`/chamados/${id}`, { method: "PUT", body: paraApi(dados) }),
  );
export const excluirChamado = (id) =>
  chamarApi(`/chamados/${id}`, { method: "DELETE" });

export const cadastrarUsuario = (dados) =>
  chamarApi("/auth/cadastro", { method: "POST", body: dados });

// A API devolve { token, usuario: { id, nome, email } }; a tela de login espera { token, nome }.
export const fazerLogin = async (dados) => {
  const resposta = await chamarApi("/auth/login", { method: "POST", body: dados });
  return { token: resposta.token, nome: resposta.usuario.nome };
};

export function excluirCategoria(id) {
  return chamarApi(`/categorias/${id}`, { method: "DELETE" });
}