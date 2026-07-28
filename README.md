# 🔐 Django Angular JWT Auth

Aplicação fullstack de cadastro e gerenciamento de usuários, com autenticação via JWT.
Backend em **Django + Django REST Framework** e frontend em **Angular**, com **PostgreSQL**
como banco de dados.

---

## 🚀 Visão Geral

Projeto de portfólio que implementa um fluxo completo de autenticação (registro, login,
tokens de acesso/refresh) e um CRUD de usuários protegido por login, consumido por uma
SPA em Angular.

---

## 🛠️ Tecnologias Utilizadas

**Backend**
- Python 3.11
- Django 5
- Django REST Framework
- djangorestframework-simplejwt (autenticação JWT)
- django-cors-headers
- PostgreSQL (psycopg2-binary)
- python-dotenv

**Frontend**
- Angular 19 (standalone components)
- TypeScript
- RxJS
- Reactive Forms
- SCSS

**Infra**
- Docker Compose (PostgreSQL)

---

## 📊 Funcionalidades

- ✅ Cadastro de usuário (registro público)
- ✅ Login com JWT (access + refresh token)
- ✅ Rotas protegidas por guard no frontend e por autenticação no backend
- ✅ CRUD completo de usuários (listar, criar, editar, excluir)
- ✅ Interceptor HTTP que injeta o token JWT automaticamente
- ✅ Documentação de API pronta para expandir (Swagger/OpenAPI pode ser adicionado)

---

## 📁 Estrutura do Projeto

```
django-angular-jwt-auth/
├── backend/                 # Projeto Django
│   ├── config/               # Settings, urls, wsgi/asgi
│   ├── users/                 # App: models, serializers, views, urls
│   ├── requirements.txt
│   └── .env.example
├── frontend/                 # App Angular
│   └── src/app/
│       ├── core/              # Services, guards, interceptors, models
│       └── features/          # Telas de auth (login/registro) e users (CRUD)
├── docker-compose.yml         # PostgreSQL para desenvolvimento
└── README.md
```

---

## ⚙️ Como Executar

### Pré-requisitos
- Python 3.11+
- Node.js 20+ (recomendado 22.22+ ou 24.15+ para o Angular CLI mais recente)
- Docker Desktop (para rodar o PostgreSQL) **ou** uma instância local do PostgreSQL

### 1. Banco de dados (PostgreSQL via Docker)

```bash
docker compose up -d
```

Isso sobe um PostgreSQL em `localhost:5432` com o banco `fullstack_users` (usuário/senha:
`postgres`/`postgres`), já configurado para bater com o `.env.example` do backend.

### 2. Backend (Django)

```bash
cd backend
python -m venv venv
venv\Scripts\activate          # Windows
# source venv/bin/activate     # Linux/Mac

pip install -r requirements.txt

copy .env.example .env         # Windows
# cp .env.example .env         # Linux/Mac

python manage.py migrate
python manage.py createsuperuser   # opcional, para acessar o /admin
python manage.py runserver
```

A API sobe em `http://localhost:8000/api/`.

### 3. Frontend (Angular)

```bash
cd frontend
npm install
npm start
```

A aplicação sobe em `http://localhost:4200`.

### Endpoints principais da API

| Método | Rota                  | Descrição                     |
|--------|-----------------------|--------------------------------|
| POST   | `/api/auth/register/` | Cadastro público de usuário    |
| POST   | `/api/auth/login/`    | Login (retorna access/refresh) |
| POST   | `/api/auth/refresh/`  | Renova o access token          |
| GET    | `/api/auth/me/`       | Dados do usuário autenticado   |
| GET    | `/api/users/`         | Lista usuários (autenticado)   |
| POST   | `/api/users/`         | Cria usuário (autenticado)     |
| GET    | `/api/users/:id/`     | Detalhe de um usuário          |
| PATCH  | `/api/users/:id/`     | Atualiza um usuário            |
| DELETE | `/api/users/:id/`     | Remove um usuário              |

---

## 🚀 Possíveis Melhorias

- Adicionar documentação automática da API (drf-spectacular / Swagger)
- Paginação e busca na listagem de usuários
- Perfis/roles (admin vs usuário comum)
- Testes automatizados (pytest no backend, Jasmine/Karma no frontend)
- Deploy (backend em Railway/Render, frontend em Vercel/Netlify)

---

## 📌 Autor

Desenvolvido por **Thiago Silva**

- GitHub: [ThiSilva49](https://github.com/ThiSilva49)
- LinkedIn: [thiago-silva49](https://www.linkedin.com/in/thiago-silva49)

---

⭐ Se este projeto foi útil, considere deixar uma estrela no repositório!
