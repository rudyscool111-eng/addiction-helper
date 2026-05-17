# Reset — AI-Powered Addiction Recovery App

Reset is a modern full-stack web app designed to help people overcome addictions and harmful habits through private tracking, compassionate AI support, analytics, and personalized recovery planning.

## Stack

- **Frontend:** Next.js (App Router), React, TailwindCSS, Framer Motion
- **Charts & Analytics:** Recharts
- **Backend:** Next.js Route Handlers (Node runtime)
- **Database:** PostgreSQL schema in `database/schema.sql`
- **Local-first privacy:** IndexedDB (`idb`) with localStorage fallback
- **PWA-ready:** App manifest + service worker scaffold

## Implemented Product Areas

- Secure auth scaffolding (`/auth`, `/api/auth/signup`, `/api/auth/login`, `/api/auth/google`)
- Landing page with hero, feature showcase, testimonials, stats, FAQ
- Personalized onboarding flow (`/onboarding`) with AI-generated starter plan
- Recovery dashboard (`/dashboard`) with streak cards, trends, and AI insights
- AI therapist companion (`/ai-companion`) with mode switching and panic button
- Advanced analytics (`/analytics`) including mood/craving charts and relapse patterns
- Emergency toolkit (`/emergency`)
- Anonymous community overview (`/community`)
- Monthly review recap (`/monthly-review`)
- Local-first storage utilities in `src/lib/local-first.ts`
- API routes for recovery plan and AI insight generation

## Project Structure

```text
src/
  app/
    api/
      auth/{signup,login,google}/route.ts
      insights/route.ts
      recovery-plan/route.ts
    auth/page.tsx
    onboarding/page.tsx
    dashboard/page.tsx
    ai-companion/page.tsx
    analytics/page.tsx
    emergency/page.tsx
    community/page.tsx
    monthly-review/page.tsx
    layout.tsx
    page.tsx
    globals.css
    manifest.ts
  components/
    animated-card.tsx
    charts.tsx
    nav.tsx
    shell.tsx
    sw-register.tsx
    theme-toggle.tsx
  lib/
    local-first.ts
    mock-data.ts
    types.ts
database/
  schema.sql
public/
  icon.svg
  sw.js
```

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build & Lint

```bash
npm run lint
npm run build
```

## PostgreSQL Setup

1. Create a PostgreSQL database.
2. Run schema:
   ```bash
   psql "$DATABASE_URL" -f database/schema.sql
   ```
3. Wire route handlers to DB queries for production persistence.

## Privacy Model

Sensitive logs (journals, emotional check-ins, relapse notes, AI chats) are stored locally by default in IndexedDB via `savePrivateData` / `getPrivateData`.

Optional cloud backup can be added as encrypted sync on top of this local-first base.
