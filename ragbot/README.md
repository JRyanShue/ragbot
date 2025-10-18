# RAGBot

A modern chat interface application built with Next.js, featuring a sidebar navigation, chat sessions, and PostgreSQL database integration.

## Tech Stack

- **Framework**: Next.js 15.5.5 (React 19, TypeScript)
- **Styling**: Tailwind CSS v4 with shadcn/ui components
- **Database**: PostgreSQL with Drizzle ORM
- **UI Components**: shadcn/ui (New York style)
- **Icons**: Lucide React
- **Package Manager**: pnpm

## Setup from Scratch

### 1. Create Next.js Project

```bash
pnpm create next-app@latest ragbot --typescript --tailwind --app --use-pnpm
cd ragbot
```

### 2. Install Core Dependencies

```bash
# Database
pnpm add drizzle-orm postgres
pnpm add -D drizzle-kit

# UI utilities
pnpm add class-variance-authority clsx tailwind-merge lucide-react
```

### 3. Configure Database

Create `drizzle.config.ts`:

```typescript
import type { Config } from 'drizzle-kit';

export default {
  schema: './db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
} satisfies Config;
```

Add database scripts to `package.json`:

```json
{
  "scripts": {
    "db:generate": "drizzle-kit generate",
    "db:migrate": "drizzle-kit migrate",
    "db:push": "drizzle-kit push",
    "db:studio": "drizzle-kit studio"
  }
}
```

### 4. Initialize shadcn/ui

```bash
pnpm dlx shadcn@latest init
```

Select these options:
- Style: **New York**
- Base color: **Neutral**
- CSS variables: **Yes**

### 5. Set Up TypeScript Paths

Update `tsconfig.json` to include path aliases:

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

### 6. Create Directory Structure

```bash
mkdir -p db contexts components app/\(chat\)/chat/\[id\]
```

### 7. Create Database Schema

Create `db/schema.ts` with your user table definition and `db/index.ts` for database connection.

### 8. Configure Environment Variables

Create `.env.local`:

```bash
DATABASE_URL="postgresql://user:password@localhost:5432/ragbot"
```

### 9. Initialize Database

```bash
pnpm db:generate
pnpm db:push
```

### 10. Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see your application.

## Project Structure

```
ragbot/
├── app/
│   ├── (chat)/
│   │   └── chat/
│   │       └── [id]/
│   │           └── page.tsx      # Dynamic chat route
│   ├── globals.css               # Tailwind + custom theme
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── components/
│   ├── ui/                       # shadcn/ui components
│   ├── chat-interface.tsx        # Chat UI component
│   └── sidebar.tsx               # Sidebar component
├── contexts/
│   └── sidebar-context.tsx       # Sidebar state management
├── db/
│   ├── schema.ts                 # Drizzle schema definitions
│   └── index.ts                  # Database connection
├── lib/
│   └── utils.ts                  # Utility functions (cn, etc.)
├── drizzle.config.ts             # Drizzle ORM configuration
└── components.json               # shadcn/ui configuration
```

## Available Scripts

- `pnpm dev` - Start development server with Turbopack
- `pnpm build` - Build for production with Turbopack
- `pnpm start` - Start production server
- `pnpm db:generate` - Generate Drizzle migrations
- `pnpm db:migrate` - Run database migrations
- `pnpm db:push` - Push schema changes to database
- `pnpm db:studio` - Open Drizzle Studio (database GUI)

## Installed shadcn/ui Components

The following shadcn/ui components have been installed and are available in the `components/ui` directory:

```bash
# Components included in this repository
pnpm dlx shadcn@latest add avatar
pnpm dlx shadcn@latest add button
pnpm dlx shadcn@latest add card
pnpm dlx shadcn@latest add dialog
pnpm dlx shadcn@latest add input
pnpm dlx shadcn@latest add label
pnpm dlx shadcn@latest add scroll-area
pnpm dlx shadcn@latest add separator
```

These components are pre-configured with the New York style and are ready to use.

## Environment Variables

Create a `.env.local` file in the root directory:

```bash
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/ragbot"
```

## Database Schema

The database includes a comprehensive `users` table with:
- Authentication fields (email, provider, MFA)
- Profile information (name, avatar, timezone)
- Subscription/plan management
- Social/engagement metrics
- Feature flags (JSON)
- Security/compliance tracking
- Timestamps and soft delete support

See `db/schema.ts` for full schema definition.

## Development Notes

- Uses **Tailwind CSS v4** with custom theme configuration
- **Turbopack** enabled for faster development and builds
- **App Router** with route groups for organized structure
- **Server Components** by default (client components use `'use client'`)
- **TypeScript** strict mode enabled
