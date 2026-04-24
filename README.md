# 🌊 SOS Abrigos — Encontre abrigos disponíveis perto de você

## 1. Apresentação da Ideia

Esse é um projeto desenvolvido como desafio técnico final do módulo de Back-End.

A ideia surgiu a partir de um desafio sobre as enchentes que afetaram diversas regiões do Brasil nos últimos anos, especialmente no Rio Grande do Sul. Pensando nesse cenário, decidi focar no problema da **falta de informação sobre abrigos disponíveis** durante situações de emergência.

Em momentos de crise, pessoas precisam sair de suas casas rapidamente e não sabem onde encontrar um abrigo, se ainda há vagas ou quem contatar. Essa falta de informação centralizada aumenta o risco para famílias em situação vulnerável e gera deslocamentos desnecessários em um momento onde cada minuto importa.

---

## 2. Problema Escolhido

**Caso 1 — Falta de Informação sobre Abrigos**

Durante enchentes, a informação sobre abrigos até existe, mas está espalhada em redes sociais, grupos de WhatsApp e canais não oficiais, dificultando o acesso rápido e confiável.

Os principais problemas identificados foram:

- Pessoas não sabem quais abrigos estão disponíveis ou lotados
- Não há uma fonte centralizada e atualizada com endereços e vagas
- Alguns abrigos ficam superlotados enquanto outros permanecem subutilizados
- Falta um contato direto com o responsável de cada abrigo

---

## 3. Solução Proposta

Desenvolvi uma aplicação web que centraliza as informações sobre abrigos em tempo real, permitindo que qualquer pessoa acesse rapidamente a lista de locais disponíveis, filtre por cidade ou status e visualize quantas vagas ainda restam.

A solução permite:

- **Visualizar** todos os abrigos cadastrados com status atualizado
- **Filtrar** por cidade e por status (aberto, lotado ou fechado)
- **Cadastrar** novos abrigos com endereço, capacidade e contato do responsável
- **Editar** o número de vagas disponíveis e o status de um abrigo
- **Excluir** abrigos com confirmação de segurança
- **Consultar** um resumo com total de abrigos, abrigos abertos e vagas disponíveis

A proposta é simples e direta: qualquer pessoa com acesso à internet consegue usar a plataforma sem precisar de cadastro ou login, priorizando a agilidade em um momento de emergência.

---

## 4. Estrutura do Sistema

O projeto foi dividido em três camadas integradas:

### 🖥️ Front-end

Desenvolvido com **Next.js** e estilizado com **Tailwind CSS**. Consome a API via **Axios**.

```
enchentes-front/
├── src/
│   ├── app/
│   │   ├── page.js                  → Página principal (listagem de abrigos)
│   │   ├── layout.js                → Layout global da aplicação
│   │   ├── globals.css              → Estilos globais com Tailwind
│   │   ├── cadastrar/
│   │   │   └── page.js              → Formulário de cadastro de abrigo
│   │   └── editar/
│   │       └── [id]/
│   │           └── page.js          → Formulário de edição de abrigo
│   └── components/
│       ├── Header.js                → Cabeçalho com navegação
│       ├── CardAbrigo.js            → Card de cada abrigo com ações
│       └── FiltroAbrigos.js         → Filtros por status e cidade
├── tailwind.config.js
├── postcss.config.js
└── .env.local                       → Variável NEXT_PUBLIC_API_URL
```

**Páginas disponíveis:**

| Rota | Descrição |
|---|---|
| `/` | Listagem de abrigos com filtros e resumo |
| `/cadastrar` | Formulário para cadastrar novo abrigo |
| `/editar/[id]` | Formulário para editar vagas e status de um abrigo |

---

### ⚙️ Back-end

API REST desenvolvida com **Node.js** e **Express**, organizada no padrão MVC.

```
enchentes-api/
├── src/
│   ├── config/
│   │   └── database.js              → Conexão com o PostgreSQL via Pool
│   ├── controllers/
│   │   └── abrigosController.js     → Lógica de negócio de cada rota
│   ├── routes/
│   │   └── abrigosRoutes.js         → Definição das rotas da API
│   └── server.js                    → Configuração do Express e inicialização
├── package.json
└── .env                             → Variáveis de ambiente do banco
```

**Rotas da API:**

| Método | Rota | Descrição |
|---|---|---|
| GET | `/` | Verifica se a API está online |
| GET | `/abrigos` | Lista todos os abrigos |
| GET | `/abrigos?status=aberto` | Filtra abrigos por status |
| GET | `/abrigos?cidade=Porto Alegre` | Filtra abrigos por cidade |
| GET | `/abrigos/:id` | Busca um abrigo pelo ID |
| POST | `/abrigos` | Cadastra um novo abrigo |
| PUT | `/abrigos/:id` | Atualiza vagas e status de um abrigo |
| DELETE | `/abrigos/:id` | Remove um abrigo |

**Body do POST:**

```json
{
  "nome": "Escola Municipal Rui Barbosa",
  "endereco": "Rua das Flores, 123",
  "cidade": "Porto Alegre",
  "responsavel": "Ana Lima",
  "telefone": "51991110001",
  "capacidade_total": 200,
  "vagas_disponiveis": 80,
  "status": "aberto"
}
```

**Body do PUT:**

```json
{
  "vagas_disponiveis": 0,
  "status": "lotado"
}
```

---

### 🗄️ Banco de Dados — PostgreSQL

Banco relacional com uma tabela principal:

```sql
CREATE TABLE abrigos (
    id                SERIAL PRIMARY KEY,
    nome              VARCHAR(150) NOT NULL,
    endereco          VARCHAR(255) NOT NULL,
    cidade            VARCHAR(100) NOT NULL,
    responsavel       VARCHAR(100),
    telefone          VARCHAR(20),
    capacidade_total  INT NOT NULL,
    vagas_disponiveis INT NOT NULL,
    status            VARCHAR(20) NOT NULL DEFAULT 'aberto',
    criado_em         TIMESTAMP DEFAULT NOW()
);
```

---
## 🌐 Deploy

A API está hospedada no **Render** e o banco de dados no **Neon** (PostgreSQL na nuvem).

- **API em produção:** `https://enchentes-api.onrender.com`
- **Aplicação web:** [https://desafio-final-vnw-theta.vercel.app](https://desafio-final-vnw-theta.vercel.app)

> ⚠️ A primeira requisição pode demorar até 60 segundos para o servidor acordar. Aguarde alguns instantes caso a aplicação não carregue os dados imediatamente.
---

## 🚀 Como Rodar o Projeto

### Pré-requisitos

- Node.js instalado (v18 ou superior)
- PostgreSQL instalado e rodando
- npm instalado

---

### 1. Banco de Dados

Abra o pgAdmin, crie o banco `enchentes_db` e execute o script acima para criar a tabela.

---

### 2. Back-end

```bash
cd enchentes-api
npm install
```

Crie o arquivo `.env` na raiz de `enchentes-api`:

```env
PORT=3001
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=sua_senha
DB_NAME=db_enchentes
```

Inicie o servidor:

```bash
npm run dev
```

O servidor estará disponível em `http://localhost:3001`

---

### 3. Front-end

```bash
cd enchentes-front
npm install
```

Confirme que o arquivo `.env.local` na raiz de `enchentes-front` contém:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

Inicie a aplicação:

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:3000`

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Uso |
|---|---|
| Next.js | Framework front-end |
| Tailwind CSS | Estilização da interface |
| Axios | Requisições HTTP no front-end |
| Node.js | Ambiente de execução back-end |
| Express | Framework para criação da API REST |
| PostgreSQL | Banco de dados relacional |
| dotenv | Gerenciamento de variáveis de ambiente |
| cors | Integração entre front-end e back-end |
| nodemon | Reinício automático do servidor em desenvolvimento |
| Postman | Testes e documentação da API |

---

## 👤 Autor

Desenvolvido por **Matheus FS Barreto** como desafio técnico final do módulo de Back-End.
