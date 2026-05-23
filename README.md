# FlavorForge

Full-stack interactive recipe application. Search recipes via the Spoonacular API, view details (ingredients, instructions, nutrition), and save favorites with OAT-style opaque token authentication.

## Tech stack

| Layer | Technology |
|-------|------------|
| Frontend | React 19, TypeScript, Vite, TanStack Query, Tailwind CSS |
| Backend | Express 5, TypeScript, layered architecture (SOLID) |
| Database | PostgreSQL, Prisma ORM |
| External API | Spoonacular Food API |
| Auth | Opaque access tokens (SHA-256 hashed in DB) |

## Prerequisites

- Node.js 20+
- PostgreSQL 15+
- [Spoonacular API key](https://spoonacular.com/food-api/docs)

## Project structure

```
FlavorForge/
├── backend/     # Express API — domain, application, infrastructure, presentation
├── frontend/    # React SPA
└── README.md
```

### Backend layers

- **domain/** — Entities and port interfaces (DIP)
- **application/** — Use cases (SRP)
- **infrastructure/** — Prisma repositories, Spoonacular client, bcrypt
- **presentation/** — Routes, controllers, middleware, Zod DTOs
- **server.ts** — Composition root (dependency wiring)

## Local setup

### 1. PostgreSQL

Create a database:

```sql
CREATE DATABASE flavorforge;
```

### 2. Backend

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:

```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/flavorforge
SPOONACULAR_API_KEY=your_key_from_spoonacular_console
PORT=3333
TOKEN_EXPIRY_DAYS=30
CORS_ORIGIN=http://localhost:5173
```

```bash
npm install
npx prisma migrate deploy
npx prisma generate
npm run dev
```

API: `http://localhost:3333/api`  
Health check: `GET http://localhost:3333/api/health`

### 3. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

App: `http://localhost:5173`

## API endpoints

| Method | Endpoint | Auth |
|--------|----------|------|
| GET | `/api/health` | No |
| POST | `/api/auth/register` | No |
| POST | `/api/auth/login` | No |
| POST | `/api/auth/logout` | Yes |
| GET | `/api/auth/me` | Yes |
| GET | `/api/recipes/search` | No |
| GET | `/api/recipes/:id` | No |
| GET | `/api/favorites` | Yes |
| POST | `/api/favorites` | Yes |
| DELETE | `/api/favorites/:spoonacularId` | Yes |

### Search query parameters

- `query` — keyword
- `cuisine` — e.g. `italian`, `mexican`
- `diet` — e.g. `vegetarian`, `vegan`
- `page` — default `1`
- `pageSize` — default `12`, max `20`

### Error response format

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Human-readable message"
  }
}
```

## Scripts

**Backend**

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Compile TypeScript |
| `npm run start` | Run production build |
| `npm run prisma:migrate` | Run migrations (dev) |

**Frontend**

| Command | Description |
|---------|-------------|
| `npm run dev` | Vite dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |

## Deployment

### Backend (Railway / Render)

1. Create a PostgreSQL instance and copy `DATABASE_URL`.
2. Set environment variables: `DATABASE_URL`, `SPOONACULAR_API_KEY`, `CORS_ORIGIN` (your frontend URL), `PORT` (often provided by host).
3. Build command: `npm install && npx prisma migrate deploy && npm run build`
4. Start command: `npm run start`

### Frontend (Vercel / Netlify)

1. Set `VITE_API_BASE_URL` to your deployed API base (e.g. `https://your-api.onrender.com/api`).
2. Build command: `npm run build`
3. Output directory: `dist`

### CORS

Set `CORS_ORIGIN` on the backend to your production frontend URL only.

## Security notes

- Spoonacular API key is **server-side only** — never expose it in the frontend.
- Access tokens are stored in `localStorage` for this assignment. Be aware of XSS risk in production; httpOnly cookies are preferable for real deployments.
- Only SHA-256 hashes of tokens are stored in the database.

## Git

Initialize and commit regularly:

```bash
git init
git add .
git commit -m "Initial FlavorForge implementation"
```

## License

MIT — for educational / assignment use.
