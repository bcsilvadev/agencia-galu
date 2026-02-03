# Design: Landing Page System

## Architecture

### Stack
- **Framework**: Next.js 14+ (App Router)
  - Unified frontend and backend API.
  - Server Side Rendering (SSR) for SEO on public pages.
  - Client functionality for Admin interactivity.
- **Styling**: Tailwind CSS
  - Utility-first for rapid development.
  - Configured with "Galu" theme tokens.
- **Database & Auth**: Supabase
  - **PostgreSQL**: Structured data for Portfolio, Partners, Settings.
  - **Auth**: Email/Password login for Admin access.
  - **Storage**: Buckets for hosting optimized images (Partners, Portfolio, Carousel).
- **Icons**: Lucide React (clean, standard icons).

### Directory Structure
```
/app
  /(public)/       # Public facing landing page routes
    page.tsx
    layout.tsx
  /(admin)/        # Protected admin routes
    dashboard/
      page.tsx
    portfolio/
      page.tsx
    layout.tsx     # Enforces Auth check
  /api/            # Backend API endpoints (if needed beyond Server Actions)
/components
  /ui/             # Reusable UI atoms (Buttons, Inputs)
  /sections/       # Large page sections (Hero, PortfolioGrid)
  /admin/          # Admin-specific components (ImageUploader, DataTable)
/lib
  supabase.ts      # Database client
  utils.ts         # Helpers
```

## Design System

### Visual Identity "Impacto Galu"
Based on the provided reference:

#### Colors
- **Primary (Neon)**: `#DFFF00` (Chartreuse/Neon Yellow - adjusted for vibrancy based on "Galu Studios" typical branding, or `#CCFF00`). Let's use a variable `--color-neon`.
- **Background**: `#0a0a0a` (Rich Black) or `#121212`.
- **Surface**: `#1E1E1E` (Cards, inputs).
- **Text**: `#FFFFFF` (Headings), `#A1A1A1` (Body).

#### Typography
- **Headings**: **Anton** or **Oswald** (Google Fonts) - Strong, condensed, impactful uppercase.
- **Body**: **Inter** or **Outfit** - Clean, modern readability.

### Key Components
1. **Hero Carousel**: Full viewport height, neon accents, distinct typography overlay.
2. **Portfolio Grid**: Masonry or Grid layout, hover effects revealing details.
3. **Partner Ticker**: Infinite horizontal scroll of gray-scale logos turning color on hover (optional).
4. **Contact Form**: Minimalist, high contrast fields.

## Data Schema (Supabase)

### `carousel_items`
- `id`: uuid
- `image_url`: text
- `title`: text
- `subtitle`: text
- `order`: int

### `portfolio_items`
- `id`: uuid
- `title`: text
- `category`: text
- `image_url`: text
- `client_name`: text
- `order`: int

### `partners`
- `id`: uuid
- `name`: text
- `logo_url`: text
- `url`: text

### `site_settings`
- `id`: uuid (singleton)
- `contact_email`: text
- `whatsapp`: text
- `address`: text
