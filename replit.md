# AI College Admission Recommendation System

## Overview

This is an AI-powered college admission recommendation system designed for Indian students. The application helps students find their ideal college matches based on academic performance (12th grade percentage, EAMCET scores, JEE scores), budget constraints, preferred locations, and desired specializations. The system analyzes student profiles against a database of top Indian institutions (IITs, NITs, IIITs, State, Private, and Deemed universities) and provides personalized recommendations with match percentages, eligibility status, and detailed college information.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Framework**: shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **Design System**: Material Design principles with a clean, modern aesthetic focused on information density and clarity
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **State Management**: React Hook Form for form state with Zod schema validation, TanStack Query for server state management
- **Key Pages**:
  - Home page with student profile form (academic scores, preferences, budget)
  - Recommendations page displaying matched colleges with filtering capabilities
  - College detail sheet for comprehensive institution information

**Rationale**: The combination of React, TypeScript, and shadcn/ui provides type safety, reusable components, and rapid development. Wouter keeps the bundle size small while TanStack Query handles caching and server synchronization efficiently.

### Backend Architecture
- **Runtime**: Node.js with Express server
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful endpoints for college data and recommendations
- **Data Storage**: In-memory storage using JavaScript Map for fast access (MemStorage class)
- **Recommendation Engine**: Custom scoring algorithm that weighs multiple factors:
  - Grade match (30% weight)
  - Test score match (25% weight)
  - Budget match (20% weight)
  - Specialization match (15% weight)
  - Location preference (10% weight)

**Rationale**: Express provides a lightweight, flexible API layer. In-memory storage is suitable for the read-heavy college database that doesn't require persistence. The weighted scoring algorithm allows for nuanced matching beyond simple threshold filtering.

**Key Endpoints**:
- `GET /api/colleges` - Retrieve all colleges
- `GET /api/colleges/:id` - Get specific college details
- `GET /api/colleges/state/:state` - Filter colleges by state
- `POST /api/recommendations` - Generate personalized recommendations based on student profile

### Data Schema Architecture
- **Shared Schema**: Zod schemas defined in `shared/schema.ts` used for both frontend validation and backend type safety
- **Student Profile**: Grade percentages, test scores (EAMCET/JEE), preferences (state, specializations), budget range, extracurriculars
- **College Model**: Comprehensive college information including eligibility criteria, fees, specializations, scholarships, highlights, and application requirements
- **Recommendation Model**: Combines college data with match percentage, match reasons, and eligibility status

**Rationale**: Shared Zod schemas eliminate duplicate validation logic and ensure type consistency between client and server. The schema-driven approach enables automatic TypeScript type inference.

### Build & Development Tooling
- **Build Tool**: Vite for fast HMR and optimized production builds
- **Database Tooling**: Drizzle ORM configured for PostgreSQL (though currently using in-memory storage)
- **Development**: tsx for running TypeScript directly in development mode
- **Production**: esbuild bundles the server code, Vite builds the client
- **Styling**: Tailwind CSS with custom design tokens for consistent theming

**Rationale**: Vite provides significantly faster development builds than traditional bundlers. Drizzle ORM is configured for future database integration if persistence becomes necessary. The separation of client and server builds allows independent optimization.

### Type Safety Strategy
- TypeScript strict mode enabled across the entire codebase
- Path aliases configured (`@/`, `@shared/`) for clean imports
- Shared types between client and server prevent API contract mismatches
- Zod runtime validation protects API boundaries

**Rationale**: End-to-end type safety catches errors at compile time rather than runtime, especially critical for the student profile → recommendations pipeline.

## External Dependencies

### UI Component Libraries
- **Radix UI**: Headless UI primitives for accessibility-compliant components (accordion, dialog, select, checkbox, etc.)
- **shadcn/ui**: Pre-styled component layer built on Radix UI following "New York" design style
- **Lucide React**: Icon library for consistent iconography
- **class-variance-authority**: Type-safe variant styling for component variants

### Form & Validation
- **React Hook Form**: Form state management with minimal re-renders
- **@hookform/resolvers**: Integrates Zod with React Hook Form
- **Zod**: Schema validation for runtime type checking and TypeScript inference

### Data Fetching & State
- **TanStack Query (React Query)**: Server state management with caching, background updates, and request deduplication

### Styling & Design
- **Tailwind CSS**: Utility-first CSS framework
- **PostCSS**: CSS processing with Autoprefixer
- **tailwind-merge & clsx**: Conditional class name utilities

### Database (Configured but not actively used)
- **Drizzle ORM**: TypeScript ORM for PostgreSQL
- **@neondatabase/serverless**: Serverless PostgreSQL client (ready for deployment)
- **drizzle-kit**: Database migrations and schema management
- **drizzle-zod**: Automatic Zod schema generation from Drizzle schemas

**Note**: Database infrastructure is configured via `drizzle.config.ts` but the application currently uses in-memory storage. The system can be easily migrated to PostgreSQL by implementing the database layer in the storage module.

### Development Tools
- **Vite**: Build tool and dev server
- **tsx**: TypeScript execution for development
- **esbuild**: Fast bundler for production server code
- **@replit/vite-plugin-***: Replit-specific development tooling (error overlay, cartographer, dev banner)

### Routing
- **wouter**: Minimalist routing library (1KB alternative to React Router)