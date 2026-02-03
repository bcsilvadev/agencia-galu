# Tasks: Integrate Landing Page Data

1. **Setup Data Fetching**
   - Create a utility or service file (e.g., `lib/fetch-content.ts`) to centralize fetching logic for landing page sections (getCarousel, getPartners, getPortfolio, getStats, getSettings).
   - <!-- Validation: Verify raw data can be fetched in a console log or temporary page -->

2. **Integrate Carousel**
   - Modify the Hero/Carousel component to accept `items` as props.
   - Inject data from `page.tsx`.
   - <!-- Validation: Carousel displays DB images -->

3. **Integrate Partners**
   - Modify Partners component to accept dynamic list.
   - Inject data.
   - <!-- Validation: Partner logos appear -->

4. **Integrate Portfolio**
   - Modify Portfolio component.
   - Inject data.
   - <!-- Validation: Portfolio items appear -->

5. **Integrate Mission Stats**
   - Create logic to count totals (can be done in `fetch-content.ts`).
   - Pass counts to Mission component.
   - <!-- Validation: Stats match DB counts -->

6. **Integrate Footer/Settings**
   - Fetch settings.
   - Update Footer component to use dynamic links (WhatsApp/Email).
   - <!-- Validation: Footer links work with DB values -->

7. **Cleanup**
   - Remove hardcoded example data.
