# Design: Admin Authentication

## Architecture
We will use **Supabase Auth** with the **SSR (Server-Side Rendering)** package for Next.js. This ensures we can validate sessions properly on both the server (middleware/server components) and the client.

### Components
1.  **Supabase Client**: Singleton instance to handle auth state.
2.  **Middleware** (`middleware.ts`): Intercepts requests to `/admin/*`. Checks for a valid session. Redirects to `/login` if missing.
3.  **Login Page** (`app/login/page.tsx`): A form taking Email and Password. Calls Supabase `signInWithPassword`.

### Flow
- **User accesses `/admin`** -> Middleware checks session.
    - If valid: Allow request.
    - If invalid: Redirect to `/login`.
- **User accesses `/login`**:
    - Submits credentials.
    - On success: Redirect to `/admin`.
    - On failure: Show error message.

## Security Considerations
- **Environment Variables**: API keys must be stored in `.env.local` and never committed.
- **Role Based Access**: Initially, any valid user in the Supabase project is an admin. Later we can add RBAC if multiple roles are needed.
