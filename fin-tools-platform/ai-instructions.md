# AI/Copilot Instruction Guidelines
**Project**: Internal & Client Tools Platform
**Tech Stack**: Next.js (App Router), Supabase, Vercel

## Overview
This platform serves as a unified suite of tools for both internal organizational use and external clients. It will house multiple utilities, such as an Invoice Extractor, Bank Statement Extractor, and potentially more. The architecture must remain modular to accommodate new tools easily.

---

## 1. Project Structure & Architecture

### Feature-Based Architecture (`src/features/`)
To ensure scalability and maintainability, the project uses a feature-based architecture.
- **Rule**: Do not clutter the global `src/components/` or `src/app/` with tool-specific logic.
- **Implementation**: Each tool gets its own directory in `src/features/` (e.g., `src/features/invoice-extractor/`).
- Inside each feature folder, encapsulate:
  - `components/`: UI specific to this tool.
  - `utils/` or `lib/`: Helper functions and data parsing logic.
  - `api/`: Functions interfacing with Supabase or external endpoints for this tool.

### App Router (`src/app/`)
- Use the App Router paradigm.
- Define routes logically (e.g., `/tools/invoice-extractor`).
- Pages should ideally be lean, acting as wrappers that import the main entry components from the respective `src/features/` directory.

### Shared UI (`src/components/`)
- Place only generic, highly reusable UI components here (e.g., standard Buttons, Cards, Modals, Form inputs).
- If using a component library (like shadcn/ui or MUI), initialize them here.

---

## 2. Supabase Integration
- **Client**: Use the standard Supabase JS client initialized in `src/lib/supabase.ts`.
- **Environment Variables**: Always use `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- **Server vs. Client**: When querying data from Server Components, be mindful of using the correct Supabase SSR methods if authentication and cookies are involved.
- **Schemas**: Keep database logic separated. Prefer using typed Supabase clients if TypeScript definitions are generated.

---

## 3. Deployment (Vercel)
- The project is configured for Vercel deployment.
- Ensure all environment variables are properly mapped in the Vercel dashboard.
- **Edge Functions**: Where appropriate (e.g., simple data fetching or fast proxy routes), consider using Next.js Edge Runtime to optimize performance on Vercel.

---

## 4. Coding Standards & Best Practices

### Typescript
- Strict TypeScript must be used.
- Avoid `any`. Define clear interfaces for the data models (e.g., `Invoice`, `BankStatement`).

### Styling & Aesthetics
- **Modern & Premium**: The UI must look professional and instill trust.
- **Consistency**: Use a unified design system. If Tailwind CSS is configured, use consistent utility classes. Avoid inline styles.
- **Responsiveness**: All tools must be fully usable on both desktop and mobile devices.

### Error Handling & UX
- Provide clear loading states (skeletons or spinners) during data extraction processes (which can be slow).
- Handle Supabase errors gracefully and display user-friendly toast notifications or error boundaries.

---

## Example Prompting Guidelines (For Developers)
When prompting the AI to add a new feature:
> "Create a new tool in the platform called 'Receipt Scanner'. Set up its feature module in `src/features/receipt-scanner/` with a main extraction component. Then, add a route for it in `src/app/tools/receipt-scanner/page.tsx` that renders this component."
