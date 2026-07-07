🇧🇷 VERSÃO EM PORTUGUÊS

Uma aplicação web dinâmica desenvolvida para dominar arquitetura frontend assíncrona, boas práticas de código limpo e o ciclo completo de gerenciamento CRUD.

Este projeto foi inicialmente concebido em conjunto com o curso especializado "JavaScript: implementando CRUD com requisições HTTP" da Alura. Contudo, visando atingir os critérios técnicos e a autonomia exigida pelo mercado internacional de tecnologia, expandi o projeto de forma independente, otimizando os fluxos de requisição e implementando regras estruturais focadas na experiência do usuário (UX).

🌟 Funcionalidades Avançadas e Independentes
Indo além do escopo inicial proposto em aula, planejei e programei as seguintes evoluções de arquitetura:

Estado Vazio Dinâmico (Empty State UX): Desenvolvi uma verificação lógica que monitora o retorno da API. Caso o mural esteja vazio, a aplicação intercepta o fluxo, limpa os elementos antigos e renderiza dinamicamente uma ilustração customizada de aviso. Isso impede telas em branco e garante uma interface amigável.

Migração de Camada HTTP (Fetch para Axios): Refatorei todo o ecossistema de requisições de rede trocando o Fetch API nativo pelo Axios. Escolha estratégica para centralizar o tratamento global de falhas e automatizar a serialização de payloads de dados, eliminando o uso manual de JSON.stringify e .json().

Fluxo Seguro de Reset de Formulário: Implementei listeners especializados para limpar de forma segura os IDs internos ocultos quando a ação de edição é cancelada pelo usuário, protegendo a integridade do banco de dados contra envios duplicados.

🛠️ Tecnologias e Conceitos Técnicos Aplicados
JavaScript Puro Avançado (ES6+): Código limpo estruturado através de módulos nativos integrados com sintaxe import / export.

Fluxo Assíncrono com Axios: Integração completa baseada no padrão de métodos do protocolo HTTP (GET, POST, PUT, DELETE) gerenciados via sintaxe moderna de async/await.

Manipulação Avançada do DOM: Renderização e modificação de componentes visuais em tempo real, gerados inteiramente com base nos dados do servidor remoto, sem necessidade de recarregar a página.

🚀 Como Executar a Infraestrutura Localmente
Como a aplicação se conecta a um microsserviço de backend simulado, é necessário inicializar o servidor de banco de dados junto com a interface do usuário.

Pré-requisitos
Certifique-se de ter o ambiente do Node.js previamente instalado na sua máquina.

Passo 1: Inicializar a API REST Local
Abra o terminal do seu sistema operacional diretamente na pasta raiz do projeto.

-Instale o pacote global do servidor simulado se ainda não o possuir na máquina:

---npm install -g json-server

-Inicialize o serviço de banco de dados baseado no arquivo local de esquemas na porta 3001:

---json-server --watch db.json --port 3001
Nota: A arquitetura do código frontend está programada para se conectar especificamente ao endereço http://localhost:3001.

Passo 2: Inicializar o Frontend
Abra a pasta do projeto no VS Code.

Clique com o botão direito no arquivo index.html e selecione a opção Open with Live Server.

O projeto carregará automaticamente no seu navegador padrão!

# Thoughts Manager (Gerenciador de Pensamentos)

---

## 🇺🇸 ENGLISH VERSION

A dynamic web application built to master asynchronous frontend architecture, clean code practices, and CRUD management.

This project was initially developed as part of the specialized course **"JavaScript: implementando CRUD com requisições HTTP"** by **Alura**. However, to demonstrate production-level autonomy and engineering standards required in global tech environments, I independently expanded the codebase, optimized request mechanics, and implemented UX-focused structural logic.

### 🌟 Advanced & Independent Features

Beyond the core curriculum of the course, I engineered the following production-ready improvements:

- **Dynamic UX Empty State:** Designed a native component lifecycle check. When the database payload returns empty, the application securely clears old card assets and injects a custom graphic placeholder. This effectively prevents standard "blank application" issues and guarantees a smooth user flow.
- **Architecture Migration (Fetch to Axios):** Refactored the core HTTP layer from the native Fetch API to **Axios**. This migration was selected to enforce a cleaner data layer abstraction, standardize global error exception flows, and eliminate manual object parsing (`JSON.stringify` / `.json()`).
- **Form State Protection:** Built custom handlers to safely reset tracking bindings (hidden primary keys) whenever an edit operation is dropped or canceled by the user.

### 🛠️ Tech Stack & Technical Competencies Applied

- **Vanilla JavaScript Core (ES6+):** Clean, modular script split utilizing native standard `import / export` architectures.
- **REST API & Advanced HTTP Client:** Structured consumption of REST endpoints mapped against complex resource mapping methods (`GET`, `POST`, `PUT`, `DELETE`).
- **Dynamic DOM Engine:** High-performance real-time UI mutations powered completely by backend server data state shifts without a single hard page refresh.

---

### 🚀 How to Run the Infrastructure Locally

Since this application utilizes a simulated relational backend database, you will need to host the API server concurrently with the UI client.

#### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed on your operating system environment.

#### Step 1: Initialize and Start the Local REST API

1. Launch your preferred Terminal in the root directory of the repository.
2. Install the lightweight JSON database execution package if you don't have it installed globally yet:
   ```bash
   npm install -g json-server
   ```
