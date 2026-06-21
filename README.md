# Cinephilia — Movie Discovery App

A Next.js movie discovery app powered by the TMDB API. Browse popular films, search by title, view full details, and save favorites that persist across sessions.

## Data Source

**TMDB (The Movie Database)** — `themoviedb.org`  
Free public API with comprehensive movie metadata, posters, and backdrops.

## Features

- **Browse** — responsive 6-column grid (2 on mobile), exactly 12 movies per page
- **Search** — live search by title with 400ms debounce
- **Details** — modal with backdrop image, poster, genres, runtime, tagline, and overview
- **Favorites** — heart-toggle on any card; persists via `localStorage`; dedicated `/favorites` page
- **States** — loading spinner, error with retry, no-results with clear prompt, empty favorites state
- **Pagination** — manual Prev/Next + numbered page buttons (R1 compliant, no infinite scroll)

## Running Locally

### 1. Get a TMDB API key
Sign up at [themoviedb.org](https://www.themoviedb.org/signup) → Settings → API → Request a key (free).

### 2. Clone and install

```bash
git clone https://github.com/[your-username]/movie-finder-[yourname].git
cd movie-finder-[yourname]
npm install
```

### 3. Set environment variable

```bash
cp .env.local.example .env.local
# Edit .env.local and add your TMDB key
```

`.env.local`:
```
NEXT_PUBLIC_TMDB_API_KEY=your_key_here
```

### 4. Run

```bash
npm run dev
# Open http://localhost:3000
```

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Lucide React** (icons)
- **TMDB API v3**

## Project Structure

```
app/
  layout.tsx        — Root layout with Header + Footer
  page.tsx          — Browse + Search page
  globals.css       — Global styles & CSS custom properties
  favorites/
    page.tsx        — Saved favorites page
components/
  Header.tsx        — Fixed nav with active states + favorites count badge
  MovieCard.tsx     — Poster card with rating badge, hover overlay, heart toggle
  MovieModal.tsx    — Detail modal with backdrop, genres, overview
  Pagination.tsx    — Prev/Next + numbered pages (max 12 results per page)
hooks/
  useFavorites.ts   — localStorage-backed favorites state
lib/
  tmdb.ts           — TMDB API client (fetch wrappers, image URL helpers)
```

## Deployment

Deployed on Vercel. Set `NEXT_PUBLIC_TMDB_API_KEY` as an environment variable in Vercel project settings.
