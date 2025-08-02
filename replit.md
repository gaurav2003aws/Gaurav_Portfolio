# Overview

This is a responsive portfolio website for Gaurav Kumar, a Cloud & Cybersecurity Enthusiast. The application is built as a full-stack web application with a React frontend and Express.js backend, featuring a modern, mobile-friendly design with cloud-themed animations, dark/light theme switching, and a contact form with backend data persistence.

The portfolio showcases Gaurav's professional background as an AWS Cloud Practitioner, including his skills, experience, projects, certifications, and education. The website includes sections for hero introduction, about, skills, experience, projects, certifications, education, and contact, all with smooth scrolling navigation and intersection observer animations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern component patterns
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom CSS variables for theme support and shadcn/ui component library for consistent, accessible UI components
- **State Management**: React Query (TanStack Query) for server state management and React Context for theme state
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **API Design**: RESTful API with a single contact form endpoint (`POST /api/contact`)
- **Data Validation**: Zod schemas for runtime type checking and validation
- **Storage Layer**: Abstracted storage interface with in-memory implementation for development
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes

### Theme System
- **Implementation**: CSS custom properties with React Context for state management
- **Persistence**: localStorage for theme preference persistence across sessions
- **Toggle**: Accessible theme toggle button with sun/moon icons

### Component Architecture
- **Design System**: Radix UI primitives with custom styling via class-variance-authority
- **Animations**: CSS-based animations with intersection observer for scroll-triggered effects
- **Responsive Design**: Mobile-first approach with Tailwind's responsive utilities
- **Accessibility**: ARIA labels, semantic HTML, and keyboard navigation support

### Database Schema
- **Users Table**: Basic user structure with id, username, and password fields
- **Contact Messages Table**: Stores contact form submissions with name, email, message, and timestamp
- **ORM**: Drizzle ORM configured for PostgreSQL with schema definitions and type generation

### Development Experience
- **Hot Reload**: Vite dev server with HMR for fast development cycles
- **Type Safety**: Full TypeScript coverage across frontend, backend, and shared schemas
- **Code Organization**: Monorepo structure with shared types and schemas between client and server
- **Path Aliases**: Configured aliases for clean import statements (@/, @shared/)

## External Dependencies

### UI Component Library
- **Radix UI**: Headless, accessible component primitives for dialogs, forms, navigation, and interactions
- **Lucide React**: Icon library for consistent iconography throughout the application

### Database & ORM
- **Drizzle ORM**: Type-safe database toolkit configured for PostgreSQL
- **Neon Database**: Serverless PostgreSQL database connection via @neondatabase/serverless

### Styling & Animation
- **Tailwind CSS**: Utility-first CSS framework with custom theme configuration
- **Class Variance Authority**: Type-safe component variant management
- **PostCSS & Autoprefixer**: CSS processing and vendor prefix automation

### Form Handling
- **React Hook Form**: Performant form library with validation support
- **Hookform Resolvers**: Integration layer between React Hook Form and validation libraries

### Development Tools
- **ESBuild**: Fast JavaScript bundler for production server builds
- **TSX**: TypeScript execution environment for development server
- **Replit Integration**: Development environment optimization with runtime error overlay and cartographer plugins

### Third-party Services
- **Font Awesome**: Icon library for additional iconography (loaded via CDN)
- **Google Fonts**: Inter font family for typography (loaded via CDN)
- **Unsplash**: Image hosting service for placeholder and portfolio images

### Session Management
- **Connect PG Simple**: PostgreSQL session store for Express sessions (configured but not actively used in current implementation)