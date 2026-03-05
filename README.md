# Dental Cost System

Sistema de cálculo de custos de procedimentos em clínicas odontológicas.

## Stack

| Camada   | Tecnologia                        |
|----------|-----------------------------------|
| Backend  | Node.js, Express, Sequelize       |
| Banco    | MySQL 8.0                         |
| Frontend | Next.js 14, React 18, PrimeReact  |
| Dev DB   | Docker Compose                    |

## Como rodar em desenvolvimento

### Pré-requisitos
- Node.js 20+
- Docker e Docker Compose

### 1. Subir o banco de dados

```bash
docker-compose up -d
```

- MySQL disponível em `localhost:3306`
- phpMyAdmin disponível em `http://localhost:8080`

### 2. Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

API disponível em `http://localhost:3001`
Health check: `http://localhost:3001/api/health`

### 3. Frontend

```bash
cd frontend
cp .env.local.example .env.local
npm install
npm run dev
```

App disponível em `http://localhost:3000`

## Estrutura do projeto

```
dental-cost-system/
├── backend/
│   └── src/
│       ├── config/       # Configuração do banco de dados
│       ├── controllers/  # Lógica de negócio
│       ├── middlewares/  # Middlewares Express
│       ├── models/       # Models Sequelize
│       └── routes/       # Rotas da API
├── frontend/
│   └── src/
│       ├── app/          # Pages (Next.js App Router)
│       ├── components/   # Componentes reutilizáveis
│       ├── services/     # Chamadas à API
│       ├── styles/       # Estilos globais
│       └── types/        # Tipos TypeScript
└── docker-compose.yml
```
