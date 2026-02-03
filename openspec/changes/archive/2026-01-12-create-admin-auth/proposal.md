# Proposal: Create Admin Authentication System

## Goal
Implement a secure authentication system for the Agencia Galu admin panel to restrict access to authorized personnel only.

## Why
Currently, the admin routes are theoretically accessible or will be. We need to enforce access control so that only the agency owners/admins can modify content. We will use Supabase Auth for a robust and secure implementation without reinventing the wheel.

## What Changes
1. **Supabase Integration**: Connect the Next.js app to the Supabase project.
2. **Authentication Logic**: Implement login functionality using email/password.
3. **Route Protection**: Use Next.js Middleware to protect `/admin` routes.
4. **UI**: Create a professional login page at `/login`.

## Checkpoints
- [ ] Environment variables configured
- [ ] Login page renders correctly
- [ ] Authentication flow works (Login/Logout)
- [ ] Admin routes redirect unauthenticated users
