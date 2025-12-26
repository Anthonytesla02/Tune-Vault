# SonicVault - Personal Music Library Application

## Overview

SonicVault is a personal music streaming application that allows users to upload, store, and play their audio files. The application features a modern dark-themed UI with violet/cyan accents, user authentication, a music library with search functionality, and a full-featured audio player with playback controls.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state, React Context for player state
- **Styling**: Tailwind CSS with CSS variables for theming
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Animations**: Framer Motion for page transitions and UI animations
- **Build Tool**: Vite with React plugin

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **API Design**: REST endpoints with Zod schema validation
- **Session Management**: Express sessions with MemoryStore (development) or connect-pg-simple (production)
- **Authentication**: Passport.js with local strategy, scrypt password hashing

### Data Storage
- **Database**: PostgreSQL via Drizzle ORM
- **Schema Location**: `shared/schema.ts` contains all table definitions
- **Migrations**: Drizzle Kit for database migrations (`drizzle-kit push`)
- **Audio Storage**: Base64 encoded audio stored directly in database (fileData column)

### Authentication Flow
- Session-based authentication using Passport.js local strategy
- Passwords hashed using Node.js crypto scrypt with random salt
- Protected routes redirect unauthenticated users to `/auth`
- User session persists across requests via cookies

### Project Structure
```
├── client/          # React frontend application
│   └── src/
│       ├── components/  # UI components including shadcn/ui
│       ├── hooks/       # Custom React hooks (auth, songs, toast)
│       ├── lib/         # Utilities, player context, query client
│       └── pages/       # Route page components
├── server/          # Express backend
│   ├── db.ts        # Database connection
│   ├── routes.ts    # API route definitions
│   ├── storage.ts   # Data access layer
│   └── index.ts     # Server entry point
└── shared/          # Shared code between client/server
    ├── schema.ts    # Drizzle database schema
    └── routes.ts    # API route type definitions
```

### Key Design Decisions

**Monorepo Structure**: Client and server share TypeScript types through the `shared/` directory, ensuring type safety across the full stack without code duplication.

**Audio as Base64**: Songs are stored as base64-encoded strings in the database. This simplifies deployment but limits scalability for large libraries. For production with many users, consider object storage (S3, etc.).

**Session Storage**: Uses in-memory session store for development. The `connect-pg-simple` package is included for PostgreSQL-backed sessions in production.

**Player Context**: Global audio player state managed via React Context, allowing any component to control playback and access current song information.

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection via `DATABASE_URL` environment variable
- **Drizzle ORM**: Type-safe database queries and schema management

### Authentication
- **Passport.js**: Authentication middleware with local username/password strategy
- **express-session**: Session management for authenticated users

### UI Framework
- **Radix UI**: Headless component primitives for accessibility
- **Shadcn/ui**: Pre-built component library (accordion, dialog, dropdown, form, etc.)
- **Lucide React**: Icon library

### Development Tools
- **Vite**: Frontend build tool with HMR
- **esbuild**: Server bundling for production builds
- **Drizzle Kit**: Database migration tooling