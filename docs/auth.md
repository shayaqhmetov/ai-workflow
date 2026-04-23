# Auth (mock)

This project intentionally uses a minimal, mock authentication flow.

## How it works

- The login form calls a Server Action: `src/app/(public)/login/actions.ts`.
- On valid credentials, the action sets a cookie (`aiwf_session`) via `next/headers`.
- `middleware.ts` guards `/dashboard` and redirects unauthenticated users to `/login`.

## Mock user

Configured in `src/lib/auth/constants.ts`.

## Security disclaimer

This is not production-ready auth.

For real authentication, you’d typically replace this with:

- a proper identity provider / auth library
- signed/encrypted session cookies or JWTs
- CSRF protection strategy (depending on architecture)
- server-side authorization checks in addition to middleware
