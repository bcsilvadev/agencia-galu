# Proposal: Update Main Menu Style

## What are we doing?
Redesign the main menu (Navbar) to be a centralized, pill-shaped navigation bar with a bright green background, tailored to fit the content rather than spanning the full width of the screen. The active/selected menu item should have a distinct dark olive green pill background.

## Why are we doing it?
The user requested a cleaner, more focused navigation style that visually highlights the active section while taking up less screen space, giving a more modern and premium aesthetic to the app.

## How are we doing it?
- Update `components/layout/Navbar.tsx`.
- Change the container from a full-width block to a `flex` container that is centered (`mx-auto`, `justify-center`, `w-fit`).
- Apply the neon green background (`bg-[#d4ff00]` or similar) to the container, with `rounded-full` and padding.
- Update the menu items to: "A Galu", "O que fazemos", "Impacto Galu", "Contato".
- Style the active item with `bg-[#6b7a00]` (or equivalent olive green), text white, and `rounded-full`.
- Keep the design responsive.
