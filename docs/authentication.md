# Authentication Guidelines

This document outlines authentication requirements and patterns for the URL Shortener application.

## Overview

All authentication in this application is handled exclusively by **Clerk**. No other authentication methods are permitted.

## Key Requirements

### 1. Protected Routes
The `/dashboard` page is a protected route and must require users to be logged in to access it.

**Implementation Pattern:**
- Use Clerk's `auth()` function in Server Components to check authentication
- Redirect unauthenticated users to Clerk's sign-in page
- Never expose protected content to unauthorized users

### 2. Redirect Authenticated Users from Homepage
If a logged-in user attempts to access the homepage (`/`), they must be automatically redirected to `/dashboard`.

**Implementation Pattern:**
- Check authentication status in the homepage
- Use `redirect()` from `next/navigation` to forward authenticated users to `/dashboard`
- Only show homepage content to unauthenticated users

### 3. Clerk Modal Sign In/Up
All Clerk sign-in and sign-up flows must launch as modals, never full-page redirects.

**Implementation Pattern:**
- Use `<SignIn />` and `<SignUp />` components from `@clerk/nextjs`
- Always configure with `routing="hash"` for modal behavior
- Ensure modals are styled consistently with the application theme

## Clerk Setup

### Environment Variables
Ensure these variables are configured in `.env.local`:
```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_publishable_key
CLERK_SECRET_KEY=your_secret_key
```

### Provider Configuration
The root layout must include Clerk's `ClerkProvider`:
```tsx
import { ClerkProvider } from "@clerk/nextjs";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html>
        <body>{children}</body>
      </html>
    </ClerkProvider>
  );
}
```

## Code Examples

### Protecting a Route
```tsx
import { auth, redirect } from "@clerk/nextjs/server";

export default async function DashboardPage() {
  const { userId } = await auth();
  
  if (!userId) {
    redirect("/sign-in");
  }

  return <div>Protected Dashboard Content</div>;
}
```

### Redirecting Authenticated Users
```tsx
import { auth, redirect } from "@clerk/nextjs/server";

export default async function HomePage() {
  const { userId } = await auth();
  
  if (userId) {
    redirect("/dashboard");
  }

  return <div>Public Homepage Content</div>;
}
```

### Modal Sign-In Component
```tsx
"use client";

import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <SignIn routing="hash" />
    </div>
  );
}
```

## Important Notes

- **No Session Cookies**: Clerk manages all session handling automatically
- **Type Safety**: Use Clerk's TypeScript types for all authentication checks
- **Client vs Server**: Use `auth()` from `@clerk/nextjs/server` in Server Components, `useAuth()` hook in Client Components
- **Never Hardcode URLs**: Always use Clerk's routing and redirect functions

---

**Last Updated**: January 2026
