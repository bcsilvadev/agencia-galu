# Design: Landing Page Data Integration

## Data Fetching Strategy
We will use **React Server Components (RSC)** in Next.js to fetch data directly from Supabase. This ensures good performance and SEO as the content is rendered on the server.

### Components Structure
- `app/page.tsx` (or top-level layout) will fetch the data or pass fetching responsibilities to individual section containers if they are server components.
- **Supabase Client**: Use the existing server-side Supabase client (`utils/supabase/server.ts` or similar).

### Section Mapping
| UI Section | Database Table | Logic |
|------------|----------------|-------|
| Hero/Carousel | `carousel_items` | Select all, order by `display_order`. |
| Partners | `partners` | Select all name/logo, order by created time or added specific order field if exists. |
| Portfolio | `portfolio_items` | Select all, order by `display_order`. |
| Mission Stats | `partners`, `portfolio_items` | `count(*)` queries for each table. |
| Footer/Contact | `site_settings` | Fetch key-value pairs (e.g., `whatsapp`, `email`). |

### "Our Mission" Statistics
The "totals" calculation will be performed efficiently via database `count` queries rather than fetching all rows and counting in JS, to ensure scalability.

### Caching
Data will be cached by Next.js default caching. To ensure updates in the Admin Panel are reflected, we might need to add `export const revalidate = 0` to the page or rely on `revalidatePath` if those are set up in the Admin actions. For this iteration, we will assume standard Server Component behaviour, potentially opting out of static caching (`dynamic = 'force-dynamic'`) if real-time updates are critical, or setting a reasonable revalidation interval (e.g., 60 seconds). Given the Admin panel just got fixed, immediate updates might be expected. I will use `revalidate = 0` (dynamic) for now to ensure instant feedback for the user testing, or strictly typed fetching.

## Security
- Public access policies (`create policy "Public Read ..."`) already exist in `migration_integrate_admin.sql` for all relevant tables. No RLS changes needed.
