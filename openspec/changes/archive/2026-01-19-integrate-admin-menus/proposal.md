# Proposal: Integrate Admin Menus with Backend

## Goal
Connect the Admin Panel UI (Carousel, Dashboard, Inbox, Partners, Portfolio, Settings) to Supabase, transforming static placeholders into dynamic, data-driven interfaces.

## Why
The current admin panel uses hardcoded dummy data. To make the system functional for the client, we need real persistence so they can manage their website content.

## What Changes
1. **Database Schema**: Create tables in Supabase for `carousel_items`, `partners`, `portfolio_items`, `messages`, and `settings`.
2. **Server Actions**: Implement distinct Server Actions for CRUD operations for each feature.
3. **UI Integration**:
   - **Dashboard**: Show real stats (counts of messages, projects, etc.).
   - **Carousel**: List, add, delete slides.
   - **Partners**: List, add, remove partner logos.
   - **Portfolio**: List, add, edit, remove projects.
   - **Inbox**: List contact form messages.
   - **Settings**: Manage global site settings (e.g., WhatsApp number).

## Checkpoints
- [ ] Database tables created via SQL Editor/Migration.
- [ ] Server actions implemented for all modules.
- [ ] Admin pages fetching and displaying real data.
- [ ] Forms submitting data successfully.
