# Stir & Serve - Cocktail Recipe Discovery App

## Overview

Stir & Serve is a visual-first cocktail recipe discovery application that helps users find cocktail recipes based on ingredients they have at home. The app uses AI-powered recipe generation through OpenAI's API to create personalized cocktail suggestions. Users can select ingredients from a curated list, save their home bar inventory, and discover both classic and creative cocktail recipes with detailed instructions.

The application emphasizes visual appeal and user experience, drawing inspiration from Pinterest's visual discovery model, Instagram's food photography aesthetic, and Tasty's recipe presentation style.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management and API interactions
- Tailwind CSS for utility-first styling with shadcn/ui component library

**Design System:**
- Custom color palette with light/dark mode support (coral-red primary, warm amber secondary, mint green accent)
- Typography using Google Fonts: Playfair Display for headings (serif, elegant) and Inter for body text (sans-serif, modern)
- Component library based on Radix UI primitives with custom styling via shadcn/ui
- Responsive design with mobile-first approach

**State Management:**
- React Query handles server state, caching, and mutations for recipe data
- Local component state with React hooks for UI interactions
- LocalStorage for persisting user preferences (favorites, bar inventory, theme)

**Key Features:**
- Ingredient selector with categorized ingredients (spirits, mixers, fresh ingredients, garnishes)
- Real-time recipe generation based on selected ingredients
- Recipe cards with visual presentation and difficulty/time indicators
- Favorites system with localStorage persistence
- "My Bar" feature for saving frequently used ingredients
- Theme toggle (light/dark mode)

### Backend Architecture

**Technology Stack:**
- Express.js for HTTP server and API routing
- Node.js runtime environment
- TypeScript for type safety across the stack

**API Design:**
- RESTful API endpoints under `/api` namespace
- POST `/api/recipes/generate` - Generates cocktail recipes from ingredients using OpenAI
- GET `/api/recipes` - Retrieves all saved recipes
- GET `/api/recipes/:id` - Retrieves a specific recipe
- DELETE `/api/recipes/:id` - Deletes a saved recipe

**Data Validation:**
- Zod schemas for runtime type validation and request/response validation
- Shared schema definitions between frontend and backend (`shared/schema.ts`)
- Automatic error handling with meaningful validation messages

**Development Setup:**
- Vite middleware integration for hot module replacement in development
- Custom logging middleware for API request tracking
- Error handling middleware for consistent error responses

### Data Storage

**Current Implementation:**
- In-memory storage using a Map-based implementation (`MemStorage`)
- Recipes stored with UUID identifiers
- Simple CRUD operations through storage interface

**Database Architecture (Configured but Optional):**
- Drizzle ORM configured for PostgreSQL
- Neon Database serverless PostgreSQL support
- Migration system ready (`drizzle-kit` for schema migrations)
- Schema defined in `shared/schema.ts` for type-safe database operations

**Storage Interface:**
The application uses an abstraction layer (`IStorage`) that allows switching between in-memory and database persistence without changing application code. The interface supports:
- Saving recipes with automatic ID generation
- Retrieving individual recipes by ID
- Fetching all recipes
- Deleting recipes

### External Dependencies

**AI Integration:**
- OpenAI API (GPT-5 model) for cocktail recipe generation
- Structured prompts requesting recipes with specific format (name, description, difficulty, ingredients, instructions, garnish, glassware)
- Error handling for missing API keys with user-friendly messages
- JSON response parsing with validation against Zod schemas

**Third-Party Services:**
- Google Fonts API for typography (Playfair Display, Inter)
- Radix UI for accessible component primitives
- No authentication system currently implemented
- No external image hosting (uses local assets)

**Development Tools:**
- Replit-specific plugins for development banner, error overlay, and cartographer
- ESBuild for production server bundling
- PostCSS with Tailwind and Autoprefixer for CSS processing

**Deployment Considerations:**
- Environment variable required: `OPENAI_API_KEY`
- Optional: `DATABASE_URL` for PostgreSQL connection (currently unused)
- Static asset serving from `dist/public` in production
- Server-side rendering handled through Vite in development