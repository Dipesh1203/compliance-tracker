# LedgersCFO Compliance Task App

A full-stack compliance task manager for LedgersCFO built with Next.js, Prisma, and PostgreSQL.

## Features

- View and select clients
- View tasks for a selected client
- Add new tasks
- Update task status (Pending/Completed)
- Filter tasks by status and category
- Highlight overdue pending tasks

## Tech Stack

- Framework: Next.js 15 (App Router)
- Frontend: React 19
- Backend: Next.js API Routes
- ORM: Prisma
- Database: PostgreSQL
- Styling: CSS

## Environment Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create local env file from the example:

   ```bash
   copy .env.example .env.local
   ```

3. Set your database connection in `.env.local`:

   ```env
   DATABASE_URL=postgresql://username:password@host:5432/database?sslmode=require
   ```

## Local Development

Run these commands in order:

```bash
npm run prisma:generate
npm run prisma:push
npm run prisma:seed
npm run dev
```

Open http://localhost:3000.

## Prisma Commands

- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:push` - Push Prisma schema to PostgreSQL
- `npm run prisma:seed` - Seed clients/tasks using `data/store.json`

## Build and Run (Production)

```bash
npm run build
npm start
```

## Deploy to Vercel

This repository includes `vercel.json` and `.vercelignore`.

### Option 1: Vercel CLI

```bash
npm install -g vercel
vercel
```

### Option 2: GitHub Integration

1. Push the repository to GitHub.
2. Import it in Vercel.
3. Add environment variables in Vercel project settings.

### Required Vercel Environment Variable

- `DATABASE_URL` (PostgreSQL connection string)

For managed hosting, Vercel Postgres is recommended.

## API Endpoints

- `GET /api/clients`
- `GET /api/clients/:clientId/tasks`
- `POST /api/clients/:clientId/tasks`
- `PATCH /api/tasks/:taskId/status`

## Project Structure

```
app/
  api/
    clients/
      route.js
      [clientId]/tasks/route.js
    tasks/
      [taskId]/status/route.js
  globals.css
  layout.js
  page.js
components/
  ClientPanel.js
  TaskCard.js
  TaskForm.js
  TasksPanel.js
lib/
  prisma.js
prisma/
  schema.prisma
  seed.js
data/
  store.json
```

## Notes

- `data/store.json` is used only as a seed source for Prisma.
- Runtime reads/writes are done through PostgreSQL via Prisma API routes.
