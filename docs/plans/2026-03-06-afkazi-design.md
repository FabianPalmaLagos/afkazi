# Afkazi Design Document

## Purpose
Afkazi is a mobile-first application focused on shared financial management, cycle/wellness tracking, and dynamic leisure organization for partners. This design document establishes the architectural foundation approved during the initial brainstorming phase.

## Architecture
- **Framework:** React Native with Expo (initialized via `npx create-expo-app`).
- **Navigation:** Expo Router for file-based bottom-tab routing.
- **Backend/Database:** Supabase. Chosen for its robust relational PostgreSQL database, real-time subscription capabilities (crucial for syncing partner states instantly), and built-in storage for memories and image validation.

## Data Model (Supabase)
To ensure data is perfectly synced and isolated between defined partners:
1. **Users:** Table storing individual profile data (e.g., Sarah, Alex).
2. **Partnerships:** Table linking two `Users` together in a shared ecosystem.
3. **Finances:** Linked via Foreign Key to a `Partnership`. Tracks overall balances, income, and expenses. Includes a `SavingsGoals` relation.
4. **Cycles:** Linked to a specific `User` (and viewable by the linked partner). Tracks menstrual phases, ovulation, intimacy logs, and mood states.
5. **Panoramas:** Linked to a `Partnership`. Represents the shared to-do lists, completion states, and stores the image URL paths pointing to Supabase Storage blocks.

## UI/UX Approach
- **Theme:** A custom theme object enforcing the pastel color palette (soft pinks, mint greens, pastel blues, warm whites) to match the reference design.
- **Components:** Custom-styled elements focusing on heavy-rounded corners, soft drop shadows, and glassmorphic/pastel floating action buttons.
- **Animations:** `react-native-reanimated` for smooth micro-interactions (e.g., the "Dice Roll" feature).
- **Calendar:** `react-native-calendars` will be customized for the Cycle Tracker view.

## Core Navigation Flow
1. **Home:** High-level dashboard aggregating finances, next upcoming cycle phase, and next shared plan.
2. **Finances:** Detailed breakdown of income/expenses and progress tracking for shared dreams.
3. **Health (Cycle Tracker):** Calendar interface with quick-action logging for wellness.
4. **Plans:** Interactive panorama management, photo-validation system, and the "Roll The Dice" randomizer.
