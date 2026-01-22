# Agent Instructions for URL Shortener Project

This document outlines coding standards, patterns, and guidelines for LLMs working on this project. All code contributions must adhere to these standards to maintain consistency and code quality.

## Project Overview

**URL Shortener** is a Next.js application for creating and managing shortened URLs. It uses:
- Next.js 16 with App Router (React 19)
- TypeScript for type safety
- Drizzle ORM for database access
- Clerk for authentication
- Tailwind CSS for styling
- Neon serverless PostgreSQL

## ⚠️ CRITICAL REQUIREMENT

**BEFORE GENERATING ANY CODE, YOU MUST READ THE RELEVANT INSTRUCTION FILES IN THE `/docs` DIRECTORY.**

This is not optional. Different tasks require different guidelines, and failing to follow the specific documentation will result in non-compliant code.

## Quick Navigation

For detailed guidelines on specific topics, refer to the modular documentation in the '/docs' directory:

- [Authentication Guidelines](./docs/authentication.md) - Clerk auth setup, protected routes, modal sign-in
- [UI Components Guidelines](./docs/ui-components.md) - shadcn/ui components, patterns, best practices

## Core Principles

1. **Type Safety First**: Strict TypeScript configuration enabled. All code must be fully typed.
2. **React 19 Conventions**: Use latest React patterns including Server Components by default.
3. **Accessibility**: Follow semantic HTML and ARIA standards in all components.
4. **Performance**: Optimize with Next.js features (Image optimization, lazy loading, etc.).
5. **Security**: Protect sensitive operations, validate user input, use environment variables.

## Before You Start

**🔴 MANDATORY: Read the relevant documentation file in `/docs` BEFORE writing ANY code.**

1. **Identify your task type** and locate the corresponding `.md` file in `/docs`
2. **Read the entire file** to understand all guidelines for that task
3. Only after reading, proceed with your implementation
4. Ensure you understand the [project structure](#project-structure)
5. Run tests locally before submitting changes: `npm run dev`
6. Follow linting standards: `npm run lint`

## Project Structure

```
urlshortner/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with Clerk provider
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── db/                    # Database layer
│   ├── index.ts           # Database client
│   └── schema.ts          # Drizzle schema definitions
├── lib/                   # Shared utilities
│   └── utils.ts           # Helper functions
├── public/                # Static assets
├── docs/                  # LLM instruction files (this directory)
├── .env.local            # Environment variables (not committed)
├── drizzle.config.ts     # Drizzle configuration
├── next.config.ts        # Next.js configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Dependencies and scripts
```

## Development Workflow

### Getting Started

```bash
npm install              # Install dependencies
npm run dev             # Start development server (http://localhost:3000)
npm run build           # Build for production
npm run lint            # Run ESLint
```

### Environment Setup

Create `.env.local` with:
```env
DATABASE_URL=postgresql://user:password@host/db
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_key
CLERK_SECRET_KEY=your_secret
```

### Common Tasks

- **Add a new page**: Create `.tsx` file in `app/` directory
- **Create API route**: Add files to `app/api/` directory
- **Update schema**: Edit `db/schema.ts` and run `npx drizzle-kit push`
- **Add a component**: Create in appropriate directory with `.tsx` extension

## Key Technologies

### Framework & Language
- **Next.js 16**: App Router, React Server Components, API routes
- **React 19**: Latest hooks, server components, concurrent rendering
- **TypeScript 5**: Strict mode enabled, full type coverage required

### Styling
- **Tailwind CSS 4**: Utility-first CSS framework
- **Class Variance Authority**: Component variant management
- **Tailwind Merge**: Utility class merging utilities

### Database & ORM
- **Drizzle ORM**: Type-safe query builder
- **Neon PostgreSQL**: Serverless database

### Authentication
- **Clerk**: Complete authentication platform with managed UI

## Code Quality Standards

### Linting
All code must pass ESLint checks. The project uses:
- ESLint 9 with Next.js config
- Run: `npm run lint`

### TypeScript
Strict mode enabled with:
- No implicit any
- Strict null checks
- No unused variables
- Module resolution: bundler

### Formatting
Use Prettier recommended settings. Consistent indentation (2 spaces) required.

## Important Notes for LLMs

**⚠️ DO NOT SKIP: Always read the relevant documentation file in `/docs` BEFORE generating any code. There is no exception to this rule.**

1. **Always use absolute imports** with `@/` alias for imports from project root
2. **Server Components by default** in Next.js 13+. Only use `'use client'` when necessary
3. **Never hardcode sensitive data** - use environment variables
4. **Validate all user input** on both client and server
5. **Use TypeScript interfaces** for all data structures
6. **Follow React component naming** - PascalCase for components, camelCase for functions
7. **Add proper error handling** with try-catch and graceful fallbacks

## Getting Help

Refer to the detailed documentation files in `/docs` for specific guidance on:
- Writing components and pages
- Managing database schemas and queries
- Implementing authentication flows
- Creating API routes
- Handling errors and validation

---

**Last Updated**: January 2026
