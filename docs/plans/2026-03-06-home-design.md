# Afkazi Home Dashboard Design Document

## Purpose
Design the core structural components of the Home Dashboard (`app/(tabs)/index.tsx`), ensuring a pixel-perfect match with the soft, pastel, and highly-rounded aesthetic of the provided reference design.

## Technical Approach
We are using **Pure React Native Stylesheets** (`StyleSheet.create`) to ensure complete control over corner radii, custom drop-shadows (elevation on Android, shadow properties on iOS), and spacing. We will rely on the `constants/Colors.ts` theme for all color values.

To keep `index.tsx` clean, we will break the UI down into modular components within a new `components/home/` directory.

## Data Strategy
During this phase, we are utilizing **Mock Data (UI First)** to establish the visual layout immediately. This data will eventually be hydrated via Supabase hooks.

---

## Component Architecture

### 1. `HomeHeader`
- **Location:** Top of the screen, below the safe area.
- **Content:** "Good Morning, Sarah & Alex" (Bold, large typography) and a circular notification bell icon with a soft pink background.
- **Styling:** Flex row with space-between.

### 2. `SharedFinancesCard`
- **Purpose:** Highlights the total available liquidity.
- **Content:** "Shared Finances" section title above the card. The card itself contains "Total Available" label, a large balance text (`$4,250.00`), a "View Details ->" link, and a large, soft-pink wallet icon block on the right.
- **Styling:** White background, large `borderRadius` (e.g., 24), subtle drop shadow (`shadowOpacity: 0.05`), padding of 20px.

### 3. `HealthTrackerCard`
- **Purpose:** Quick glance at the partner's cycle phase.
- **Content:** "Health & Cycle Tracker" section title. Inside: A circular blood-drop icon container, the primary text ("Ovulation in 2 days"), subtitle ("Sarah's current phase: Follicular"), and a subtle right-chevron.
- **Styling:** White background, heavily rounded edges, flex-row layout aligning items horizontally centered.

### 4. `NextPlanCard`
- **Purpose:** Highlights the immediate upcoming panorama/trip.
- **Content:** "Our Next Plan" section title with a "See all" link. The card contains a full-bleed hero image (mock mountain getaway), an overlay with the title "Weekend Getaway", date ("Oct 12 - Oct 14"), and a circular action icon (e.g., a car).
- **Styling:** Overflow-hidden container to mask the image corners. Absolute positioning for the text/gradient overlay block at the bottom of the card.
