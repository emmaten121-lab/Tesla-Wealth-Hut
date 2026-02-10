# Tesla King Investments

## Overview

Tesla King Investments is a full-stack investment platform web application where users can register, choose investment plans (Bronze, Silver, Investor, Gold), invest in companies (Tesla, Apple, Meta, etc.), and manage deposits/withdrawals. It includes a user dashboard with portfolio tracking and an admin panel for managing transactions and viewing platform statistics.

The app follows a monorepo structure with a React frontend (Vite), Express backend, PostgreSQL database (via Drizzle ORM), and session-based authentication using Passport.js.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Directory Structure
- `client/` — React frontend (Vite, TypeScript)
- `server/` — Express backend (TypeScript)
- `shared/` — Shared code between client and server (schema, API route contracts)
- `migrations/` — Drizzle database migrations
- `script/` — Build scripts

### Frontend Architecture
- **Framework**: React with TypeScript, bundled by Vite
- **Routing**: Wouter (lightweight client-side router)
- **State/Data Fetching**: TanStack React Query for server state management
- **UI Components**: shadcn/ui (new-york style) built on Radix UI primitives with Tailwind CSS
- **Styling**: Tailwind CSS with CSS variables for theming, Poppins font family
- **Animations**: Framer Motion for page transitions and micro-interactions
- **Forms**: React Hook Form with Zod validation via `@hookform/resolvers`
- **Pages**: Home (landing), Dashboard (user portfolio), Invest (investment flow), Admin (admin panel), Not Found
- **Path aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`

### Backend Architecture
- **Framework**: Express 5 on Node.js with TypeScript (compiled via tsx/esbuild)
- **Authentication**: Passport.js with local strategy, express-session for session management, scrypt for password hashing
- **API Design**: REST API with a shared contract object (`shared/routes.ts`) defining endpoints, methods, input schemas, and response schemas using Zod. This provides type-safe API contracts shared between client and server.
- **Database**: PostgreSQL with Drizzle ORM. Schema defined in `shared/schema.ts`, database connection in `server/db.ts` using `node-postgres` Pool.
- **Session Store**: Uses `connect-pg-simple` for PostgreSQL-backed sessions

### Database Schema (PostgreSQL via Drizzle)
- **users**: id, username, password, fullName, email, currency (USD/NGN), isAdmin, balance, totalInvested, totalReturns, createdAt
- **plans**: id, name, minAmount, returnRate, durationHours (predefined investment tiers)
- **investments**: id, userId, planId, company, amount, paymentMethod (cash/wallet), status, startDate, endDate
- **transactions**: id, userId, type (deposit/withdrawal/bonus), amount, status (pending/approved/rejected), date

### API Routes (defined in `shared/routes.ts`)
- `POST /api/login` — User login
- `POST /api/register` — User registration
- `POST /api/logout` — User logout
- `GET /api/user` — Get current authenticated user
- `GET /api/plans` — List investment plans
- `POST /api/investments` — Create investment
- `GET /api/investments` — List user investments
- `POST /api/transactions` — Create transaction (deposit/withdrawal)
- `GET /api/transactions` — List user transactions
- Admin endpoints for stats, all transactions, approve/reject transactions

### Storage Layer
- `server/storage.ts` defines an `IStorage` interface with a `DatabaseStorage` implementation
- Provides methods for CRUD operations on users, plans, investments, and transactions
- Admin methods for stats aggregation and transaction management

### Build Process
- Development: `tsx server/index.ts` with Vite dev server middleware for HMR
- Production: Client built with Vite to `dist/public/`, server bundled with esbuild to `dist/index.cjs`
- Schema push: `drizzle-kit push` for database schema management

### Payment Integration
- Supports crypto wallet payments (BTC, SOL, ETH, USDT) with hardcoded wallet addresses
- Supports bank transfer with hardcoded Wells Fargo account details
- Manual approval workflow — admin approves/rejects deposit and withdrawal transactions

## External Dependencies

### Database
- **PostgreSQL** — Primary data store, required via `DATABASE_URL` environment variable
- **Drizzle ORM** — Schema definition, query builder, and migrations
- **connect-pg-simple** — PostgreSQL session storage for Express sessions

### Key Environment Variables
- `DATABASE_URL` — PostgreSQL connection string (required)
- `SESSION_SECRET` — Express session secret (falls back to default)

### Frontend Libraries
- **@tanstack/react-query** — Server state management
- **framer-motion** — Animations
- **recharts** — Data visualization charts
- **wouter** — Client-side routing
- **react-hook-form** + **zod** — Form handling and validation
- **shadcn/ui** components (Radix UI + Tailwind)
- **lucide-react** — Icons

### Backend Libraries
- **express** v5 — HTTP server
- **passport** + **passport-local** — Authentication
- **express-session** — Session management
- **drizzle-orm** + **drizzle-zod** — ORM and schema validation
- **zod** — Runtime type validation

### Replit Plugins
- `@replit/vite-plugin-runtime-error-modal` — Runtime error overlay
- `@replit/vite-plugin-cartographer` — Dev tooling (dev only)
- `@replit/vite-plugin-dev-banner` — Dev banner (dev only)