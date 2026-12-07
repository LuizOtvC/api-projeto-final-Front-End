# Sistema de Gerenciamento de Chamados - Front-End

Aplicação web desenvolvida como parte do Projeto Final do curso Desenvolvendo Web Front-End.

O projeto consiste em uma interface para gerenciamento de chamados, permitindo que usuários registrem problemas, acompanhem solicitações e realizem o gerenciamento dos chamados por meio de uma aplicação integrada a uma API REST.

## Tecnologias Utilizadas

- **Next.js 16** — Framework React para desenvolvimento da aplicação web.
- **React 19** — Biblioteca para construção de interfaces.
- **JavaScript** — Linguagem utilizada no desenvolvimento.
- **CSS Modules** — Estilização dos componentes e páginas.
- **ESLint** — Análise e padronização do código.
- **Fetch API** — Comunicação com o backend.

## Funcionalidades

### Gerenciamento de Chamados

- Listagem de chamados cadastrados.
- Visualização dos detalhes de cada chamado.
- Criação de novos chamados.
- Edição de chamados existentes.
- Exclusão de chamados.
- Definição de prioridade e status.
- Organização dos chamados por categorias.

### Filtros e Organização

- Filtro por categoria.
- Filtro por status.
- Pesquisa de chamados pelo título.
- Painel de resumo com quantidade de chamados abertos, em andamento, urgentes e fechados.
- Identificação de chamados urgentes conforme sua prioridade e situação.

### Autenticação e Usuários

- Cadastro de novos usuários.
- Login com e-mail e senha.
- Gerenciamento de sessão por token JWT.
- Proteção de páginas que exigem autenticação.
- Validação dos campos de cadastro.
- Verificação dos requisitos de segurança da senha.

## Pré-requisitos

Antes de executar o projeto, é necessário ter instalado:

- [Node.js](https://nodejs.org/)
- npm (instalado junto com o Node.js)
- Git
- A API do projeto em funcionamento.

## Instalação

### 1. Clonar o repositório

```bash
git clone https://github.com/LuizOtvC/api-projeto-final-Front-End.git
```

### 2. Entrar na pasta do projeto

```bash
cd api-projeto-final-Front-End
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Configurar as variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto.

Adicione o endereço da API:

```env
NEXT_PUBLIC_API_URL=http://localhost:3333
```

Essa variável define o endereço utilizado pelo front-end para realizar as requisições ao backend.

Caso a API esteja utilizando outra porta ou endereço, ajuste o valor conforme sua configuração.

### 5. Executar o projeto

Para iniciar o ambiente de desenvolvimento:

```bash
npm run dev
```

Após iniciar, acesse:

```text
http://localhost:3000
```

**Importante:** A API precisa estar em execução para que as funcionalidades que dependem do banco de dados funcionem corretamente.

## Scripts Disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o ambiente de desenvolvimento |
| `npm run build` | Gera a versão de produção |
| `npm start` | Inicia a aplicação em modo de produção |
| `npm run lint` | Executa a análise do código com ESLint |

## Rotas da Aplicação

| Rota | Descrição |
|---|---|
| `/` | Página inicial com listagem e filtros de chamados |
| `/login` | Página de autenticação |
| `/cadastro` | Cadastro de novos usuários |
| `/chamados/novo` | Formulário para criação de chamados |
| `/chamados/[id]` | Visualização e gerenciamento de um chamado específico |

## Estrutura do Projeto

```text
api-projeto-final-Front-End/
│
├── app/                 # Páginas e rotas da aplicação
│   ├── cadastro/        # Cadastro de usuários
│   ├── chamados/        # Páginas de gerenciamento de chamados
│   ├── login/           # Autenticação
│   ├── layout.js        # Layout principal
│   └── page.js          # Página inicial
│
├── components/          # Componentes reutilizáveis
│
├── dados/               # Arquivos de dados de apoio
│
├── lib/                 # Funções auxiliares e integração com a API
│   ├── api.js            # Comunicação HTTP com o backend
│   ├── banco.js          # Operações de dados
│   └── sessao.js         # Gerenciamento de autenticação
│
├── .gitignore
├── eslint.config.mjs
├── jsconfig.json
├── next.config.mjs
├── package.json
├── package-lock.json
└── README.md
```

## Integração com o Backend

Este repositório corresponde à parte Front-End do sistema e trabalha em conjunto com uma API REST responsável pelo processamento e armazenamento dos dados.

A comunicação acontece por meio de requisições HTTP, utilizando o endereço configurado em `NEXT_PUBLIC_API_URL`.

O sistema utiliza autenticação por token JWT, enviado no cabeçalho das requisições que precisam de autenticação.

**Repositório do Backend:**

[Api-Projeto-Final](https://github.com/LuizOtvC/Api-Projeto-Final)

## Contexto Acadêmico

Este projeto foi desenvolvido como parte do Projeto Final do curso Desenvolvendo Web Front-End, com o objetivo de aplicar conhecimentos de desenvolvimento de interfaces web, organização de componentes, navegação entre páginas, autenticação e integração com APIs REST.

## Autor

**LuizOtvC**

GitHub: [LuizOtvC](https://github.com/LuizOtvC)
