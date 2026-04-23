# Project structure

This repo uses Next.js App Router and keeps domain code in `src/lib`.

## Routing

- `src/app/page.tsx` — landing page
- `src/app/(public)/login/*` — login UI + server actions
- `src/app/(private)/dashboard/*` — dashboard (protected)
- `src/app/(private)/agents/*` — agent management (protected)

Route groups:

- `(public)` and `(private)` are route groups (not part of the URL).

## Shared code

- `src/components/ui/*` — shadcn/ui components
- `src/lib/auth/*` — mock auth/session utilities
