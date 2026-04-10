# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Projects

### R.C. Patel Furniture Website (`artifacts/rc-patel-furniture`)
- **Type**: React + Vite presentation website (frontend-only, no backend)
- **Domain**: furniture.rcpatel.online
- **Business**: R.C. Patel Furniture - Custom handcrafted furniture maker in Mumbai, India
- **Features**:
  - 3D interactive furniture model (Three.js / React Three Fiber)
  - Framer Motion scroll animations
  - Full SEO: meta tags, Open Graph, JSON-LD structured data, sitemap, robots.txt
  - Contact form with WhatsApp integration
  - Sections: Hero, About, Services, Process, Gallery, Contact, Footer
- **Key Dependencies**: three, @react-three/fiber, @react-three/drei, framer-motion, react-helmet-async
- **Fonts**: Playfair Display (serif), DM Sans (sans)
- **Theme**: Warm walnut browns, amber gold accents, cream backgrounds

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
