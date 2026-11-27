# API de Tarefas

**Aluno(a):** Yago Henrique Sanches Rodrigues

API de gestão de tarefas feita com Node.js, Express e MySQL, no padrão MVC.

## Como rodar

1. `npm install`
2. Copie o arquivo `.env.example` para `.env` e coloque a senha do seu MySQL.
3. No MySQL Workbench, abra e rode o arquivo `src/database/todo.sql` (raio ⚡).
4. `npm run dev` → o terminal mostra `Conectado ao MySQL!`.
5. Para conferir a API, em outro terminal: `npm run conferir`.

## Endpoints

| Método | Rota | O que faz | Status de sucesso |
|---|---|---|:---:|
| GET | /tarefas | Lista todas as tarefas cadastradas | 200 |
| GET | /tarefas/:id | Busca uma tarefa específica pelo ID | 200 |
| POST | /tarefas | Cria uma nova tarefa | 201 |
| PUT | /tarefas/:id | Atualiza os dados de uma tarefa existente | 200 |
| DELETE | /tarefas/:id | Remove uma tarefa pelo ID | 200 |
| GET | /categorias | Lista todas as categorias cadastradas | 200 |
| GET | /categorias/:id | Busca uma categoria específica pelo ID | 200 |
| POST | /categorias | Cria uma nova categoria | 201 |
| PUT | /categorias/:id | Atualiza os dados de uma categoria existente | 200 |
| DELETE | /categorias/:id | Remove uma categoria pelo ID | 200 |

## Diagrama de classes

![Diagrama de classes](docs/diagrama-classes.png)

---

# Acompanhamento do projeto

**Quadro usado:** GitHub Projects

## Sprint 1 — Tarefas

**Quadro no início:**

![Quadro no início do Sprint 1](docs/sprint1-inicio.jpg)

**Quadro no fim:**

![Quadro no fim do Sprint 1](docs/sprint1-fim.png)

**Placar do `npm run conferir`:** Sprint 1: 14 de 14 · Bônus: 3 de 5

## Sprint 2 — Categorias e relacionamento

**Quadro no início:**

![Quadro no início do Sprint 2](docs/sprint2-inicio.png)

**Quadro no fim:**

![Quadro no fim do Sprint 2](docs/sprint2-fim.png)

**Placar do `npm run conferir`:** Sprint 1: _(preencher)_ de 14 · Sprint 2: _(preencher)_ de 8 · Bônus: _(preencher)_ de 5

## Reflexão final

- **O que aprendi:** Aprendi a estruturar uma API REST completa utilizando Node.js, Express e MySQL na arquitetura MVC, além de implementar relacionamentos entre tabelas (tarefas e categorias) e gerenciar entregas por sprints usando o GitHub Projects.
- **O que foi mais difícil:** Configurar a integração entre o banco de dados relacional e as rotas da aplicação, garantindo que o relacionamento entre tarefas e categorias e os códigos de status HTTP funcionassem corretamente nos testes automatizados.
- **O que eu faria diferente:** Testaria cada rota isoladamente assim que fosse criada e organizaria melhor a divisão das tarefas no quadro desde o início da sprint para evitar acúmulo de ajustes na reta final.
