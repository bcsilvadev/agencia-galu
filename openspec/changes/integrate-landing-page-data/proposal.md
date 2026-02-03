# Proposal: Integrate Landing Page with Database

## Why
Update the public landing page to retrieve and display dynamic information from the Supabase database, replacing hardcoded static content. This includes the Banners (Carousel), Partners, Portfolio, Mission (statistics), and Footer settings.

## Features
- **Dynamic Carousel**: Fetch `carousel_items` for the main banner.
- **Dynamic Partners**: Fetch `partners` list for the client logo section.
- **Dynamic Portfolio**: Fetch `portfolio_items` for the project gallery.
- **Dynamic Statistics**: Calculate totals for "Projects" and "Partners" dynamically for the "Our Mission" section.
- **Dynamic Settings**: Fetch `site_settings` (e.g., WhatsApp, Email) for the Footer and Contact sections.
- **Contact Form**: Ensure the contact form submits to the `messages` table (if not already handled, though the user focused on *retrieving* info, I should ensure the form works too/is compatible). *Note: User specifically asked to "retrieve information", but the Inbox was mentioned contextually. I will verify if the form needs wiring up or if it's just display data.*

## Impact
- The landing page will reflect changes made in the Admin Panel immediately (or with minimal cache delay).
- "Our Mission" statistics will automatically grow as data is added.
