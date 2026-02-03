# Proposal: Create Landing Page System

## Goal
Establish a complete landing page system for **Agencia Galu** that includes a high-performance public website and an intuitive content management system (CMS).

## Objectives
- **Modern Presence**: A visually striking landing page reflecting the "Impacto Galu" identity using the specified neon/dark aesthetic.
- **Dynamic Content**: Empower the team to manage portfolio items, partner logos, carousel images, and contact info without code changes.
- **Simplicity**: A unified tech stack (Next.js) ensuring easy maintenance and deployment.

## Change ID
`create-landing-page-system`

## Why
The agency needs a showcase that is as dynamic as their work. A static site would require developer intervention for every new client or partner addition. This system solves that by integrating a secure, easy-to-use admin panel directly into the application.

## What Changes
1. **Scaffold Project**: Initialize a Next.js application with Tailwind CSS.
2. **Design System**: Implement the core "Galu" tokens (Neon Lime `#D4F223`, Dark `#0F0F0F`) and base components.
3. **Database Setup**: Configure Supabase for data (Portfolio, Partners, Messages) and storage (Images).
4. **Implementation**: Build the Admin Interface first to populate content, then the Public Landing Page to display it.
5. **Deployment**: Set up CI/CD for automated deployment (likely Vercel).
