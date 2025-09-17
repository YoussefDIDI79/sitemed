# Overview

This is a professional ophthalmologist website for Dr. Didi, built as a modern full-stack web application. The site features comprehensive eye care services, patient testimonials, appointment booking, and educational content. It combines a React frontend with an Express.js backend, utilizing PostgreSQL for data persistence and modern UI components for an elegant user experience.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development patterns
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Components**: Shadcn/ui component library built on Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **Forms**: React Hook Form with Zod validation for robust form handling
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Framework**: Express.js with TypeScript for API endpoints
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Schema Validation**: Zod for runtime type checking and API validation
- **Session Management**: Express sessions with PostgreSQL store
- **Development**: Hot module replacement and error overlay integration

## Data Layer
- **Database**: PostgreSQL with Neon serverless hosting
- **Schema**: Three main entities - appointments, testimonials, and blog posts
- **Migration**: Drizzle Kit for database schema migrations
- **Connection**: Connection pooling with environment-based configuration

## Component Architecture
- **Design System**: Consistent component library with shadcn/ui base
- **Layout**: Fixed navigation with footer, responsive design patterns
- **Pages**: Modular page components for each route (Home, About, Services, etc.)
- **Shared Components**: Reusable cards, forms, and UI elements
- **State**: Local component state with global server state via React Query

## Key Features
- **Appointment Booking**: Full-featured booking system with form validation
- **Content Management**: Blog posts and testimonials with approval workflows  
- **Responsive Design**: Mobile-first approach with desktop enhancements
- **SEO Optimization**: Meta tags and semantic HTML structure
- **WhatsApp Integration**: Floating action button for direct patient communication

# External Dependencies

## Database & Hosting
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Replit**: Development environment with integrated deployment

## Frontend Libraries
- **React Ecosystem**: React 18, React DOM, React Hook Form
- **UI Framework**: Radix UI primitives, Lucide React icons, Tailwind CSS
- **State Management**: TanStack React Query for server state
- **Routing**: Wouter for lightweight routing
- **Validation**: Zod for schema validation, Hookform resolvers
- **Styling**: Class Variance Authority, clsx for conditional styling

## Backend Libraries  
- **Server Framework**: Express.js with TypeScript support
- **Database**: Drizzle ORM, PostgreSQL client drivers
- **Session**: connect-pg-simple for PostgreSQL session store
- **Validation**: Zod for API request validation
- **Development**: tsx for TypeScript execution, esbuild for production

## Development Tools
- **Build System**: Vite with React plugin and TypeScript support
- **Code Quality**: TypeScript for static typing, ESLint configuration
- **Styling**: PostCSS with Tailwind CSS and Autoprefixer
- **Fonts**: Google Fonts (Inter, Playfair Display), Font Awesome icons

## Third-party Integrations
- **WhatsApp**: Direct messaging integration for patient communication
- **Unsplash**: High-quality stock photography for medical imagery
- **Google Fonts**: Typography system with web font optimization