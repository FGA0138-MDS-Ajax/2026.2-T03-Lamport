# Sintoniza

**Universidade de Brasília – Métodos de Desenvolvimento de Software (2026.2) – Turma 03 – Grupo Lamport**

O Sintoniza é uma aplicação web gratuita de apoio à saúde mental para adultos (18 anos ou mais), com foco inicial em estudantes universitários. Ela combina um **check-in diário**, uma **avaliação quinzenal** com instrumentos validados (PHQ-9 e GAD-7) e um **encaminhamento por regras explícitas** a conteúdos de fontes oficiais ou a serviços públicos de saúde (UBS, CAPS, CVV, SAMU), mostrando o motivo de cada sugestão. Em situação de risco, abre a **Tela de Ajuda Imediata**, acessível em um clique, inclusive sem login.

> **Aviso:** o Sintoniza é uma ferramenta de apoio e educação em saúde mental. Não faz diagnóstico clínico e não substitui avaliação ou tratamento profissional. Ele não acompanha as respostas em tempo real e não avisa ninguém: se você precisa de ajuda agora, ligue para o **CVV (188)** ou o **SAMU (192)**, ou procure a UPA ou o pronto-socorro mais próximo.

**Documentação:** [site do projeto](https://fga0138-mds-ajax.github.io/2026.2-T03-Lamport/) · [Visão do Produto e do Projeto](https://fga0138-mds-ajax.github.io/2026.2-T03-Lamport/visao-produto-projeto/) · [Documento de Arquitetura](https://fga0138-mds-ajax.github.io/2026.2-T03-Lamport/arquitetura/)

## Funcionalidades

Requisitos do backlog do produto (Visão, Quadro 14), todos entregues:

- **Conta:** cadastro com aceite dos termos e declaração de maioridade (R01); login e logout, com bloqueio após 5 falhas seguidas (R02); termos de uso e privacidade (R03); exclusão da conta e de todos os dados (R04).
- **Check-in diário:** cinco perguntas sobre o dia (R05) e até 3 materiais oficiais com o motivo de cada um (R06).
- **Avaliação quinzenal:** PHQ-9 e GAD-7 com o texto oficial (R08) e resultado com escores, faixas, nível, orientação e materiais (R09).
- **Ajuda Imediata:** aberta quando há indicador de risco (R10) e pelo botão "Preciso de ajuda agora", em todas as páginas (R11).
- **Histórico:** últimos 30 check-ins e todas as avaliações (R12).
- **Catálogo curado:** materiais de fontes oficiais em [`catalog/materiais.yaml`](catalog/materiais.yaml) (R13).
- **Proteção de dados:** cada usuário só acessa os próprios dados, verificado pelos testes de segurança TS-01 a TS-05 (R14).

## Equipe

| Integrante                        | Papel (Visão, Quadro 7)        |
| --------------------------------- | ------------------------------ |
| Martin Quadros de Melo            | Product Owner                  |
| Luiz Felipe Mendes Cordeiro Gomes | Desenvolvedor backend          |
| Carlos Eduardo Pereira Alexandre  | Desenvolvedor backend          |
| Júlio Barros de Oliveira          | Desenvolvedor frontend         |
| Danilo Menezes Gomez              | Desenvolvedor frontend         |
| Vinícius Evangelista Borges Pinto | UX/UI, conteúdo e documentação |
| Hugo Sousa Rosa                   | Infraestrutura e qualidade     |

## Organização do código

Monólito modular em camadas (Documento de Arquitetura, Quadro 4 e Figura 5):

| Diretório                | Conteúdo                                                                       |
| ------------------------ | ------------------------------------------------------------------------------ |
| `backend/`               | API REST em FastAPI, PostgreSQL via SQLAlchemy, migrações com Alembic          |
| `frontend/`              | Cliente web em React + TypeScript (Vite)                                       |
| `catalog/materiais.yaml` | Catálogo versionado de materiais oficiais, carregado no banco por comando seed |

Organização do backend (`backend/app`):

- `api/` — rotas, schemas de validação, dependência de autenticação e tratamento de erros
- `application/` — casos de uso: contas (cadastro, login, sessão e exclusão de conta), check-ins e avaliações, com o filtro por usuário em todas as consultas
- `rules/` — funções puras do módulo de regras: regras do check-in, pontuação e faixas do PHQ-9 e do GAD-7, decisão do nível e seleção de conteúdo
- `domain/` — entidades, enumerações (nível, tag, faixa), erros do domínio e interfaces dos repositórios, sem dependência de framework ou banco
- `infrastructure/` — modelos ORM, repositórios e conexão com o PostgreSQL
- `core/` — configuração e segurança (hash de senha com Argon2id, JWT)
- `seed_materiais.py` e `seed_demo.py` — carga do catálogo e dos usuários fictícios

Organização do frontend (`frontend/src`): `pages/` (uma tela por caso de uso), `components/` (como `BotaoAjuda`, `TelaAjuda`, `CardMaterial`, `ConteudosDoDia`, `ResultadoAvaliacao` e `ExcluirConta`), `api/` (cliente HTTP tipado), `auth/` (sessão) e `constants/` (textos e rótulos da interface).

## Pré-requisitos

- Docker e Docker Compose (o suficiente para subir o ambiente de demonstração)
- Python 3.12 ou superior e Node.js 22.22 ou superior (para desenvolver e rodar os testes fora do Docker)

## Ambiente de demonstração

O sistema completo roda com Docker Compose em três contêineres (Arquitetura, seção 2.6):

| Serviço | Conteúdo                                                          |
| ------- | ----------------------------------------------------------------- |
| `web`   | Nginx com o build do React; encaminha `/api` para a API           |
| `api`   | FastAPI com Uvicorn (Python 3.12); aplica as migrações ao iniciar |
| `db`    | PostgreSQL 16 com volume persistente                              |

**1. Crie o arquivo `.env` na raiz do repositório** (ele não é versionado):

```bash
cp .env.example .env              # Windows (PowerShell): Copy-Item .env.example .env
```

Abra o `.env` e preencha `SECRET_KEY` com um valor aleatório de pelo menos 32 caracteres. Para gerar um:

```bash
python -c "import secrets; print(secrets.token_urlsafe(48))"
# sem Python instalado:
docker run --rm python:3.12-slim python -c "import secrets; print(secrets.token_urlsafe(48))"
```

**2. Suba o ambiente:**

```bash
docker compose up --build --detach --wait
```

O comando termina quando os três serviços estão prontos. O site fica em `http://localhost:8080` (a porta pode ser trocada por `WEB_PORT` no `.env`).

**3. Carregue o catálogo de materiais e os usuários fictícios:**

```bash
docker compose exec api python -m app.seed_materiais
docker compose exec api python -m app.seed_demo
```

O primeiro comando carrega no banco os materiais oficiais de [`catalog/materiais.yaml`](catalog/materiais.yaml). Sem ele, nenhum check-in ou avaliação recebe recomendações. O segundo cria os usuários fictícios abaixo, todos com a senha `sintoniza-demo`. Os dois podem ser executados de novo sem duplicar dados; ao rodar o do catálogo outra vez, um material retirado do arquivo fica inativo no banco.

| E-mail                  | Situação                                                      |
| ----------------------- | ------------------------------------------------------------- |
| `demo@example.com`      | Sem check-ins                                                 |
| `historico@example.com` | Com check-ins nos 5 dias anteriores; o de hoje fica em aberto |

**4. Faça um check-in:** abra `http://localhost:8080`, entre com `demo@example.com` e a senha `sintoniza-demo` e clique em **Fazer check-in**. Na primeira etapa, responda às quatro perguntas sobre o dia (são opcionais e aceitam "Prefiro não responder") e clique em **Continuar**; na segunda, marque **Não** e clique em **Concluir check-in**. A tela "Conteúdos para hoje" mostra os materiais do catálogo e, em "Por que estou vendo isto?", o motivo de cada um. Pelo menu, a **Avaliação quinzenal** e o **Histórico** ficam disponíveis; o botão **Preciso de ajuda agora** abre a Tela de Ajuda Imediata em qualquer página, mesmo sem login.

**Comandos úteis:**

```bash
docker compose logs -f api        # acompanha os logs da API
docker compose down               # para os contêineres e mantém os dados
docker compose down --volumes     # para os contêineres e apaga o banco
```

Depois de atualizar a branch, rode de novo o `docker compose up --build --detach --wait` para reconstruir as imagens. A partir desta versão, o banco usa PostgreSQL 16 em um volume novo (`sintoniza_db-data`). Se um contêiner antigo do projeto ainda estiver usando a porta 5432, pare-o com `docker compose -p 20262-t03-lamport down`.

## Desenvolvimento local

### Banco de dados

```bash
docker compose up -d db
```

O PostgreSQL fica disponível em `localhost:5432` com usuário, senha e banco `sintoniza` (valores apenas para desenvolvimento; podem ser alterados por `POSTGRES_USER`, `POSTGRES_PASSWORD` e `POSTGRES_DB`). O `.env` da raiz precisa existir mesmo para subir só o banco (veja o passo 1 do ambiente de demonstração).

### Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements-dev.txt
cp .env.example .env
```

Edite `.env` e defina `SECRET_KEY` com um valor aleatório de pelo menos 32 caracteres:

```bash
python -c "import secrets; print(secrets.token_urlsafe(48))"
```

| Variável                      | Descrição                                                   |
| ----------------------------- | ----------------------------------------------------------- |
| `DATABASE_URL`                | URL de conexão do SQLAlchemy com o PostgreSQL               |
| `SECRET_KEY`                  | Chave de assinatura dos tokens JWT                          |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | Validade do token de acesso (padrão: 60)                    |
| `CORS_ORIGINS`                | Origens autorizadas a chamar a API (lista JSON)             |
| `TERMS_VERSION`               | Versão dos termos registrada no consentimento do cadastro   |
| `LOGIN_MAX_ATTEMPTS`          | Falhas de login permitidas por e-mail na janela (padrão: 5) |
| `LOGIN_LOCKOUT_MINUTES`       | Duração da janela de bloqueio, em minutos (padrão: 15)      |

Aplique as migrações e inicie a API:

```bash
alembic upgrade head
uvicorn app.main:app --reload
```

A API fica em `http://localhost:8000` e a documentação OpenAPI em `http://localhost:8000/docs`. Para carregar o catálogo e criar os usuários fictícios nesse banco local, rode `python -m app.seed_materiais` e `python -m app.seed_demo`.

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

A aplicação fica em `http://localhost:5173`. `VITE_API_URL` define o endereço da API.

## Testes e verificações

Backend (requer o PostgreSQL em execução com `docker compose up -d db`; o banco `sintoniza_test` é recriado e migrado a cada execução, e pode ser alterado por `TEST_DATABASE_URL`):

```bash
cd backend
pytest
ruff check . && ruff format --check .
```

Para conferir se as migrações sobem e descem em um banco vazio, como a CI faz, use um banco descartável:

```bash
cd backend
docker compose exec db createdb -U sintoniza sintoniza_mig
export DATABASE_URL=postgresql+psycopg://sintoniza:sintoniza@localhost:5432/sintoniza_mig
alembic upgrade head && alembic downgrade base && alembic upgrade head
unset DATABASE_URL
docker compose exec db dropdb -U sintoniza sintoniza_mig
```

Frontend:

```bash
cd frontend
npm test
npm run lint
npm run format:check
npm run build
```

## Integração contínua

O workflow [`.github/workflows/tests.yml`](.github/workflows/tests.yml) roda em todo pull request e em pushes para `main` e `developer`, com três jobs:

| Job        | O que verifica                                                                                                                                                                             |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `backend`  | ruff; migrações Alembic em banco vazio (upgrade, downgrade e upgrade); pytest com PostgreSQL 16 de teste                                                                                   |
| `frontend` | eslint, prettier, testes (vitest) e build                                                                                                                                                  |
| `demo`     | sobe `web`, `api` e `db` com Docker Compose seguindo este README, carrega o catálogo e os usuários, acessa o site e a API pelo Nginx e confere que um check-in recebe material do catálogo |

## Branches e revisão

| Branch      | Uso                                                                                                                                                                                                          |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `main`      | Versão entregue do produto. Recebe código só por pull request vindo da `developer`.                                                                                                                          |
| `developer` | Integração antes da `main`. Cada issue tem a sua branch, que chega aqui por pull request.                                                                                                                    |
| `docs`      | Documentação (MkDocs com o tema Material), publicada no [site do projeto](https://fga0138-mds-ajax.github.io/2026.2-T03-Lamport/) a cada push. Os pull requests para ela passam por `mkdocs build --strict`. |
| `gh-pages`  | Arquivos estáticos do site, gerados automaticamente a partir da `docs`.                                                                                                                                      |

A `main` tem um ruleset que exige pull request para qualquer alteração e impede apagá-la ou forçar push nela. As demais branches não têm proteção configurada no GitHub. O processo segue a Visão (seção 3): uma branch por issue, e todo pull request só é mergeado com os três jobs da CI verdes e a revisão aprovada de outro integrante (Definição de Pronto).

## Autenticação

A API usa JWT enviado no cabeçalho `Authorization: Bearer <token>`. Senhas são armazenadas com Argon2id. No logout o identificador do token (`jti`) é revogado no servidor, invalidando-o antes da expiração. O frontend guarda o token em `sessionStorage`, que é descartado ao fechar a aba.

As rotas seguem o contrato da API (Documento de Arquitetura, Quadro 6). Todas exigem token, exceto as marcadas como públicas, e cada usuário só acessa os próprios registros: um check-in ou uma avaliação de outro usuário responde `404`.

| Método | Rota                   | Acesso  | Descrição                                                                                                                               | Req.          |
| ------ | ---------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| POST   | `/api/auth/cadastro`   | Público | Cadastra usuário (`email`, `senha`, `aceite_termos`, `maior_de_idade`)                                                                  | R01           |
| POST   | `/api/auth/login`      | Público | Retorna `access_token` para `email` e `senha`                                                                                           | R02           |
| POST   | `/api/auth/logout`     | Usuário | Revoga o token atual (`204`)                                                                                                            | R02           |
| GET    | `/api/terms`           | Público | Versão vigente dos termos de uso                                                                                                        | R01, R03      |
| GET    | `/api/health`          | Público | Verifica a API e a conexão com o banco                                                                                                  | —             |
| GET    | `/api/me`              | Usuário | Dados do usuário autenticado (`id`, `email`, `criado_em`)                                                                               | R02           |
| DELETE | `/api/me`              | Usuário | Exclui a conta e todos os dados (`204`)                                                                                                 | R04           |
| GET    | `/api/checkins/hoje`   | Usuário | Check-in do dia com as recomendações gravadas, ou `204` sem corpo se ainda não houver                                                   | R05, R06      |
| POST   | `/api/checkins`        | Usuário | Registra o check-in (`p1` a `p4` opcionais, `p5` obrigatória) e devolve nível, tags e recomendações; `409` se já houver check-in no dia | R05, R06, R10 |
| GET    | `/api/checkins`        | Usuário | Últimos check-ins do usuário (`limite` até 30)                                                                                          | R12           |
| GET    | `/api/checkins/{id}`   | Usuário | Um check-in do usuário                                                                                                                  | R12           |
| POST   | `/api/avaliacoes`      | Usuário | Registra a avaliação (`phq9` com 9 respostas, `gad7` com 7) e devolve escores, faixas, nível, orientação e recomendações                | R08, R09, R10 |
| GET    | `/api/avaliacoes`      | Usuário | Avaliações do usuário (data, escores, faixas e nível)                                                                                   | R12           |
| GET    | `/api/avaliacoes/{id}` | Usuário | Uma avaliação do usuário, com os mesmos campos da resposta do `POST`                                                                    | R09, R12      |

Respostas de erro seguem o formato `{"detail": ...}`: `401` para credenciais ou token inválidos, `404` para check-in ou avaliação inexistente ou de outro usuário, `409` para e-mail já cadastrado ou check-in já feito no dia, `422` para dados inválidos, `429` para excesso de tentativas de login e `503` para falha de acesso ao banco.

Depois de `LOGIN_MAX_ATTEMPTS` falhas de login para o mesmo e-mail dentro de `LOGIN_LOCKOUT_MINUTES`, novas tentativas recebem `429` com o cabeçalho `Retry-After`. E-mails não cadastrados são bloqueados da mesma forma, para não revelar quais contas existem. As tentativas são registradas pelo hash do e-mail, e um login bem-sucedido zera a contagem.

Ao alterar o texto dos termos de uso, atualize `TERMS_VERSION` no backend. A página de privacidade do frontend lê a versão de `GET /api/terms`.
