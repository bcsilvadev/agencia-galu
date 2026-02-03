# Admin Authentication Tasks

- [x] Install Supabase dependencies `npm install @supabase/supabase-js @supabase/ssr`
- [x] Create Supabase utility files (`utils/supabase/server.ts`, `utils/supabase/client.ts`, `utils/supabase/middleware.ts`)
- [x] Create `middleware.ts` to protect `/admin` routes
- [x] Create Login Page `app/login/page.tsx` with email/password form
- [x] Implement `signIn` action
- [x] Implement `signOut` action
- [x] Verify: Try to access `/admin` without logging in (should redirect)
- [x] Verify: Log in successfully and access `/admin`
