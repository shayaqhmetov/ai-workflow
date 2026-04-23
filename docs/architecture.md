# Architecture (current)

## Overview

- Next.js App Router renders pages.
- Server Actions handle login/logout.
- A cookie represents the mock session.
- Middleware protects the private routes.

## Key files

- `middleware.ts` — route guard (login/dashboard redirects)
- `src/lib/auth/server.ts` — server-only helpers to read/write session cookie
- `src/app/(public)/login/*` — login page + form + actions
- `src/app/(private)/dashboard/page.tsx` — dashboard placeholder
