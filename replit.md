# Stir & Serve - Cocktail Recipe Discovery App

## Overview

Stir & Serve is a visual-first cocktail recipe discovery application that helps users find drink recipes based on ingredients they have at home. The app uses AI-powered recipe generation to suggest creative cocktail combinations, emphasizing beautiful visual presentation and intuitive ingredient selection. Users can discover recipes, save favorites, and manage their personal bar inventory.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Routing**
- React 18+ with TypeScript for type-safe component development
- Wouter for lightweight client-side routing (Home, My Bar, 404 pages)
- Vite as the build tool and development server for fast HMR and optimized builds

**UI Framework & Styling**
- Shadcn/ui component library (Radix UI primitives) for accessible, customizable components
- Tailwind CSS with custom theming supporting light/dark modes
- Custom CSS variables for dynamic theming with warm color palette (coral-red primary, amber secondary, mint green accents)
- Google Fonts: Playfair Display (serif) for headings, Inter (sans-serif) for body text

**State Management**
- TanStack Query (React Query) for server state management and caching
- Local component state with React hooks for UI interactions
- LocalStorage for persisting favorites and user's bar ingredients

**Design System**
- Visual-first discovery approach inspired by Pinterest and Instagram aesthetics
- Responsive layout system optimized for both mobile and desktop
- Custom elevation system for hover/active states
- Component examples provided in `/client/src/components/examples/`

### Backend Architecture

**Server Framework**
- Express.js REST API with TypeScript
- Modular route registration system in `server/routes.ts`
- Custom error handling middleware with status code mapping

**API Endpoints**
- `POST /api/recipes/generate` - Generate cocktail recipes using OpenAI based on selected ingredients
- `GET /api/recipes` - Retrieve all saved recipes
- `GET /api/recipes/:id` - Retrieve specific recipe by ID
- `DELETE /api/recipes/:id` - Delete a saved recipe

**Data Models**
- Recipe schema with Zod validation (name, description, difficulty, prep time, ingredients, instructions, garnish, glassware)
- Ingredient schema for structured ingredient data with amounts
- Request validation using `zod-validation-error` for user-friendly error messages

### Data Storage Solutions

**Current Implementation**
- In-memory storage using Map data structure (`MemStorage` class)
- Interface-based storage abstraction (`IStorage`) allowing easy swap to persistent database

**Database Schema (Drizzle ORM)**
- Configured for PostgreSQL with Drizzle Kit
- Schema defined in `shared/schema.ts` with Zod validation
- Migration support configured via `drizzle.config.ts`
- Neon serverless database adapter ready for integration

**Data Persistence**
- LocalStorage for client-side favorites and bar ingredients
- Server-side recipe storage (currently in-memory, ready for database migration)

### External Dependencies

**AI/ML Services**
- OpenAI API (GPT-5 model) for intelligent cocktail recipe generation
- Structured prompt engineering for consistent recipe outputs
- Graceful error handling when API key is not configured

**Third-Party Libraries**
- React Hook Form with Zod resolvers for form validation
- Embla Carousel for recipe galleries
- date-fns for date manipulation
- cmdk for command palette functionality
- Lucide React for consistent iconography

**Development Tools**
- Replit-specific plugins for development (cartographer, dev banner, runtime error overlay)
- TypeScript with strict mode for type safety
- ESBuild for server-side bundling in production

**Authentication & Sessions**
- connect-pg-simple configured for PostgreSQL session storage (ready for implementation)
- Session management infrastructure prepared but not currently active

### Key Architectural Decisions

**Separation of Concerns**
- Monorepo structure with shared types between client and server (`shared/schema.ts`)
- Path aliases configured for clean imports (`@/`, `@shared/`, `@assets/`)
- Component-based architecture with reusable UI primitives

**API-First Design**
- RESTful API structure with clear endpoint responsibilities
- Validation at API boundary using Zod schemas
- Type-safe request/response handling with TypeScript

**Scalability Preparation**
- Storage abstraction layer ready for database integration
- Modular component system for easy feature additions
- Environment-based configuration for API keys and database URLs

**Performance Optimizations**
- React Query for efficient data fetching and caching
- Vite for optimized production builds
- Image assets served through Vite's asset pipeline
- Lazy loading and code splitting capabilities built-in

**Error Handling Strategy**
- Client-side toast notifications for user feedback
- Server-side error middleware with structured error responses
- Graceful degradation when external services (OpenAI) are unavailable