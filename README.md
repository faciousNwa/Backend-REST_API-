# Movie Watchlist REST API

A RESTful backend API built with **Node.js**, **Express 5**, **Prisma 7**, and **PostgreSQL** for user authentication and managing personal movie watchlists.

## Tech Stack

- **Runtime:** Node.js (ES Modules)
- **Framework:** Express v5
- **ORM & Database:** Prisma v7 (`@prisma/client`, `@prisma/adapter-pg`, `pg`) with PostgreSQL
- **Authentication:** JSON Web Tokens (`jsonwebtoken`) + password hashing (`bcryptjs`)
- **Validation:** Zod v4
- **Environment & Dev Tooling:** `dotenv`, `nodemon`

## Project Structure

```text
├── prisma/
│   ├── migrations/          # Prisma database migrations
│   ├── schema.prisma        # Database models (User, Movie, WatchlistItems)
│   └── seed.js              # Seeds sample movies into the database
├── src/
│   ├── config/
│   │   └── db.js            # Prisma + PostgreSQL adapter configuration
│   ├── controllers/
│   │   ├── authcontrollers.js
│   │   └── watchlistControllers.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── validateRequest.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── movieRoutes.js
│   │   └── watchlistRoute.js
│   ├── utils/
│   │   └── generateToken.js
│   ├── validators/
│   │   └── watchlistValidators.js
│   └── server.js            # Express app entry point
├── prisma.config.ts         # Prisma 7 CLI configuration
└── package.json
```

## Database Models

Defined in `prisma/schema.prisma`:

- **User**: `id` (UUID), `name`, `email` (unique), `password` (hashed), `createdAt`
- **Movie**: `id` (UUID), `title`, `overview`, `releaseYear`, `genres`, `runtime`, `posterUrl`, `createdBy`, `createdAt`
- **WatchlistItems**: `id` (UUID), `userId`, `movieId`, `status` (`PLANNED` | `WATCHING` | `COMPLETED` | `DROPPED`), `rating`, `notes`, `createdAt`, `updatedAt` — with a unique constraint on `(userId, movieId)`

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/faciousNwa/Backend-REST_API-.git
cd Backend-REST_API-
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?sslmode=verify-full"
PORT=3000
NODE_ENV=development
JWT_SECRET="your-super-secret-jwt-key"
JWT_EXPIRES_IN="7d"
USER_ID="optional-existing-user-uuid-for-seeding"
```

> **Note:** `USER_ID` is optional for seeding — if omitted or not found, `prisma/seed.js` falls back to the first user in the `User` table. Make sure at least one user is registered before running the seed script.

### 4. Run database migrations & generate Prisma Client

```bash
npx prisma migrate deploy
npx prisma generate
```

### 5. Start the development server

```bash
npm run dev
```

The server runs on `http://localhost:3000` (or the `PORT` configured in `.env`).

### 6. Seed sample movies (optional)

Register a user first via `POST /auth/register`, then run:

```bash
npm run seed:movies
```

## API Endpoints

### Authentication (`/auth`)

| Method | Endpoint | Auth | Description | Request Body |
| --- | --- | --- | --- | --- |
| `POST` | `/auth/register` | Public | Register a new user and issue a JWT cookie/token | `{ "name": "string", "email": "string", "password": "string" }` |
| `POST` | `/auth/login` | Public | Log in an existing user and issue a JWT cookie/token | `{ "email": "string", "password": "string" }` |
| `POST` | `/auth/logout` | Public | Clear the auth `token` cookie | — |

### Watchlist (`/watchlist`)

All `/watchlist` routes require authentication via `Authorization: Bearer <token>` (or a `token` cookie).

| Method | Endpoint | Auth | Description | Request Body |
| --- | --- | --- | --- | --- |
| `POST` | `/watchlist` | Required | Add a movie to the user's watchlist | `{ "movieId": "uuid", "status"?: "PLANNED \| WATCHING \| COMPLETED \| DROPPED", "rating"?: 1-10, "notes"?: "string (max 500)" }` |
| `PUT` | `/watchlist/:id` | Required (Owner) | Update status, rating, or notes of a watchlist item | `{ "status"?: "...", "rating"?: 1-10, "notes"?: "string" }` |
| `DELETE` | `/watchlist/:id` | Required (Owner) | Remove a movie from the watchlist | — |

### Movies (`/movies`)

- `GET | POST | PUT | DELETE /movies/yolo` —  Temporary Placeholder test routes (`src/routes/movieRoutes.js`)

## Available Scripts

- `npm run dev` — Start the Express server with `nodemon`
- `npm run seed:movies` — Seed 10 sample movies into PostgreSQL using `prisma/seed.js`

## License

ISC
