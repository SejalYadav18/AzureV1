# Azure Residences

## Overview

Azure Residences is a luxury real estate marketing website for premium 2 & 3 BHK duplex and penthouse residences in Versova. The application serves as a lead generation platform, featuring a pixel-perfect UI cloned from a PDF design document with a dark navy blue and metallic gold color scheme. The site captures visitor inquiries for brochure downloads, property previews, and callback requests.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom luxury theme (azure navy blue and metallic gold colors)
- **UI Components**: Shadcn/ui component library with Radix UI primitives
- **Animations**: Framer Motion for smooth scroll animations and reveal effects
- **Smooth Scrolling**: react-scroll for section navigation
- **State Management**: TanStack React Query for server state and API calls
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints defined in shared route schemas
- **Validation**: Zod schemas shared between client and server via `@shared/` directory

### Data Storage
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM with drizzle-zod for type-safe schema validation
- **Migrations**: Drizzle Kit for database migrations (stored in `/migrations`)
- **Schema Location**: `shared/schema.ts` contains all table definitions

### Project Structure
```
├── client/           # React frontend
│   └── src/
│       ├── components/   # UI components including shadcn/ui
│       ├── hooks/        # Custom React hooks
│       ├── lib/          # Utilities and query client
│       └── pages/        # Route pages
├── server/           # Express backend
│   ├── routes.ts     # API route handlers
│   ├── storage.ts    # Database operations
│   └── db.ts         # Database connection
├── shared/           # Shared code between client/server
│   ├── schema.ts     # Drizzle database schemas
│   └── routes.ts     # API route definitions with Zod schemas
└── attached_assets/  # Design assets and images
```

### Build System
- **Development**: Vite for frontend dev server with HMR, tsx for backend
- **Production Build**: Custom build script using esbuild for server bundling and Vite for frontend
- **Path Aliases**: `@/` for client source, `@shared/` for shared code, `@assets/` for attached assets

### Key Design Patterns
- **Shared Schemas**: API routes and validation schemas defined once in `shared/routes.ts`, used by both client and server
- **Type-safe Database**: Drizzle schemas with inferred TypeScript types
- **Component Library**: Shadcn/ui components customized with luxury theme variables

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection via `DATABASE_URL` environment variable
- **connect-pg-simple**: PostgreSQL session store (available but not currently implemented)

### UI/UX Libraries
- **Radix UI**: Accessible primitive components (dialog, accordion, tabs, etc.)
- **Embla Carousel**: Touch-friendly carousel component
- **Lucide React**: Icon library
- **class-variance-authority**: Component variant styling

### Development Tools
- **Vite**: Frontend build tool with React plugin
- **Drizzle Kit**: Database migration tooling
- **TypeScript**: Full type safety across the stack

### Fonts (External CDN)
- Google Fonts: Playfair Display (serif headings), Lato (sans-serif body), DM Sans, Geist Mono