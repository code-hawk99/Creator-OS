# Overview

CreatorOS is an AI-powered creative operating system built as a full-stack React application with Express.js backend. The platform provides creators with intelligent AI assistance, project management, content generation capabilities, and real-time chat functionality. It features a modern glassmorphism UI design with React components and integrates OpenAI's GPT models for creative assistance.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite for development and building
- **Routing**: Wouter for client-side routing with conditional authentication-based routing
- **State Management**: TanStack React Query for server state management and API caching
- **UI Framework**: Radix UI primitives with shadcn/ui components for consistent design system
- **Styling**: Tailwind CSS with custom CSS variables for theming and glassmorphism effects
- **Forms**: React Hook Form with Zod validation for type-safe form handling

## Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **API Design**: RESTful API with structured error handling and request logging middleware
- **Authentication**: Replit OAuth integration using OpenID Connect with Passport.js strategy
- **Session Management**: Express sessions with PostgreSQL storage using connect-pg-simple
- **Database ORM**: Drizzle ORM for type-safe database operations and schema management
- **AI Integration**: OpenAI API integration with rate limiting and error handling for creative assistance

## Database Design
- **Primary Database**: PostgreSQL with Neon serverless hosting
- **Schema Management**: Drizzle Kit for migrations and schema evolution
- **Core Tables**:
  - Users table for Replit OAuth authentication
  - Projects table for creator project management
  - Conversations and Messages tables for AI chat functionality
  - Sessions table for authentication state persistence
- **Relationships**: Foreign key constraints with cascade deletes for data integrity

## Development Workflow
- **Build System**: Vite for frontend development with hot module replacement
- **Backend Build**: esbuild for production server bundling with ES modules
- **Development Server**: Concurrent frontend and backend development with proxy configuration
- **Type Safety**: Shared TypeScript schemas between frontend and backend using path aliases

## Security Architecture
- **Authentication**: OAuth 2.0 with OpenID Connect for secure user authentication
- **Session Security**: HTTP-only cookies with secure flags and CSRF protection
- **API Security**: Authentication middleware protecting all API routes
- **Environment Variables**: Secure configuration management for API keys and database credentials

# External Dependencies

## Core Infrastructure
- **Database**: Neon PostgreSQL serverless database with connection pooling
- **Authentication Provider**: Replit OAuth for user authentication and identity management
- **AI Service**: OpenAI API (GPT-3.5-turbo) for creative assistance and content generation
- **Session Storage**: PostgreSQL-backed session storage for authentication persistence

## Development Tools
- **UI Components**: Radix UI primitives for accessible component foundation
- **Icons**: Lucide React for consistent iconography
- **Styling**: Tailwind CSS with PostCSS for utility-first styling
- **Type Validation**: Zod for runtime type checking and schema validation
- **Date Handling**: date-fns for date manipulation and formatting

## Build and Deployment
- **Frontend Bundler**: Vite with React plugin and TypeScript support
- **Backend Bundler**: esbuild for production server compilation
- **Development Enhancement**: Replit-specific plugins for cartographer and error overlay
- **WebSocket Support**: ws library for Neon database WebSocket connections