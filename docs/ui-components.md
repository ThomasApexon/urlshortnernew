# UI Components Guidelines

This document outlines the standards for implementing user interface elements in the URL Shortener application using shadcn/ui components exclusively.

## Overview

**shadcn/ui** is a collection of re-usable components built on top of Radix UI primitives and styled with Tailwind CSS. All UI elements in this application must use shadcn/ui components—no custom components are permitted.

### Benefits of shadcn/ui

- **Type-Safe**: Full TypeScript support with comprehensive type definitions
- **Accessible**: Built on Radix UI for WCAG compliance and semantic HTML
- **Customizable**: Components leverage Tailwind CSS for consistent styling
- **Unstyled Control**: Copy components into your codebase for complete control
- **Composable**: Components can be combined to create complex UI patterns
- **Consistent**: Ensures uniform design language across the application
- **Production-Ready**: Battle-tested in production environments

## Available Components for This Application

The following shadcn/ui components are approved for use in this project:

### Form & Input Components
- **Button** - Interactive clickable elements with variants (primary, secondary, ghost, outline, destructive)
- **Input** - Text, email, password, and number input fields
- **Textarea** - Multi-line text input
- **Select** - Dropdown selection component
- **Checkbox** - Boolean input for single or multiple selections
- **Radio Group** - Mutually exclusive selection
- **Switch** - Toggle boolean states
- **Label** - Form field labels with proper accessibility

### Data Display Components
- **Table** - Structured data presentation with sorting and pagination
- **Card** - Container for grouped content
- **Badge** - Status and tag indicators
- **Avatar** - User profile images
- **Progress** - Visual progress indicators

### Navigation Components
- **Tabs** - Content organization across multiple sections
- **Breadcrumb** - Navigation hierarchy indicators
- **Navigation Menu** - Complex navigation structures

### Feedback Components
- **Alert** - Important messages and notifications
- **Toast** - Temporary notifications (via Sonner integration)
- **Dialog** - Modal dialogs for important user interactions
- **Popover** - Contextual content containers
- **Tooltip** - Hover-triggered helpful information

### Layout Components
- **Separator** - Visual dividers between content sections

### Utility Components
- **Skeleton** - Loading state placeholders

## Best Practices

### 1. Component Integration
- Always import shadcn/ui components from their installed location
- Use the `@/components/ui` alias for all shadcn/ui imports
- Never modify the base component files in `components/ui/`
- Compose larger UI patterns by combining base components

### 2. Styling Consistency
- Use only Tailwind CSS classes for customization
- Leverage the `className` prop to extend component styles
- Maintain consistent spacing and sizing across the application
- Use the project's defined color palette from Tailwind config

### 3. Accessibility
- Always include proper `label` associations for form inputs
- Use semantic HTML attributes (`aria-label`, `aria-describedby`, etc.)
- Ensure keyboard navigation works for all interactive components
- Test with screen readers before deployment

### 4. Type Safety
- Always specify proper TypeScript types for component props
- Use component prop types exported from shadcn/ui
- Avoid `any` type—leverage inference and explicit typing
- Handle component events with properly typed callbacks

### 5. Performance
- Use React Server Components for static shadcn/ui components
- Only use `'use client'` directive when client-side interactivity is needed
- Lazy load dialogs and modals to reduce initial bundle size
- Memoize frequently rendered components with `React.memo`

## Common UI Patterns

### 1. Form with Validation
```tsx
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function UrlForm() {
  return (
    <form className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="url">URL</Label>
        <Input
          id="url"
          type="url"
          placeholder="https://example.com"
          required
        />
      </div>
      <Button type="submit">Create Short URL</Button>
    </form>
  );
}
```

### 2. Data Table with Actions
```tsx
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";

export function UrlsTable({ urls }: { urls: UrlItem[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Original URL</TableHead>
          <TableHead>Short Code</TableHead>
          <TableHead>Clicks</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {urls.map((url) => (
          <TableRow key={url.id}>
            <TableCell>{url.original}</TableCell>
            <TableCell>{url.code}</TableCell>
            <TableCell>{url.clicks}</TableCell>
            <TableCell>
              <Button variant="outline" size="sm">Copy</Button>
              <Button variant="ghost" size="sm">Delete</Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
```

### 3. Alert/Notification
```tsx
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function SuccessAlert() {
  return (
    <Alert>
      <AlertTitle>Success</AlertTitle>
      <AlertDescription>
        Your shortened URL has been created successfully.
      </AlertDescription>
    </Alert>
  );
}
```

### 4. Modal Dialog
```tsx
"use client";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function UrlDetailsDialog({ open, onOpenChange, url }: DialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>URL Details</DialogTitle>
          <DialogDescription>View and manage your shortened URL</DialogDescription>
        </DialogHeader>
        {/* Content */}
      </DialogContent>
    </Dialog>
  );
}
```

### 5. Loading State with Skeleton
```tsx
import { Skeleton } from "@/components/ui/skeleton";

export function UrlTableSkeleton() {
  return (
    <div className="space-y-2">
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-12 w-full" />
    </div>
  );
}
```

## Common Pitfalls to Avoid

### 1. Creating Custom Components
❌ **Don't**: Build custom button or card components
✅ **Do**: Use `Button` and `Card` from shadcn/ui and compose them

### 2. Overriding Base Styles
❌ **Don't**: Modify component files in `components/ui/`
✅ **Do**: Extend styles using Tailwind classes in the `className` prop

### 3. Mixing UI Frameworks
❌ **Don't**: Use Material-UI, Bootstrap, or other UI libraries
✅ **Do**: Use only shadcn/ui components throughout the application

### 4. Ignoring Accessibility
❌ **Don't**: Use button divs or skip form labels
✅ **Do**: Use semantic components with proper ARIA attributes

### 5. Inline Styling
❌ **Don't**: Use inline `style` props for component customization
✅ **Do**: Use Tailwind CSS classes exclusively

### 6. Uncontrolled Components
❌ **Don't**: Treat form inputs as uncontrolled
✅ **Do**: Manage form state with React hooks or form libraries (React Hook Form)

### 7. Missing Type Definitions
❌ **Don't**: Leave component props untyped
✅ **Do**: Always provide explicit TypeScript types for props and callbacks

### 8. Hardcoding Component Variants
❌ **Don't**: Hardcode responsive behavior in component props
✅ **Do**: Use Tailwind's responsive prefixes (md:, lg:, etc.) in className

## Installation & Setup

All shadcn/ui components are installed via the CLI:

```bash
npx shadcn-ui@latest add [component-name]
```

Components are automatically added to `components/ui/` and are ready to import.

### Importing Components
```tsx
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
```

## Resources

- [shadcn/ui Documentation](https://ui.shadcn.com)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Radix UI Documentation](https://radix-ui.com)

---

**Last Updated**: January 2026
