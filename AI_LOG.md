# AI_LOG.md

## Tools Used

- **Claude (Anthropic)** — Primary coding assistant. Used for scaffolding Next.js architecture, generating TypeScript types, writing component logic, and drafting this README and log.
- **TMDB API Docs** — Referenced directly at developers.themoviedb.org to understand endpoint structure, pagination mechanics, and image URL formats.

---

## Best Prompts

### 1. Architecture first, then code
> "Before writing any code, define the file structure, data flow (TMDB → lib/tmdb.ts → page components → hooks), and state management strategy for a Next.js 15 App Router movie app with browse, search, modal details, and localStorage favorites."

**Why it worked:** Asking for architecture before implementation forced a coherent plan. The AI produced a clean separation of concerns (lib layer, hooks, components) before touching any component code, which meant far less refactoring later.

### 2. Exact-12 pagination with TMDB's 20-per-page API
> "TMDB returns 20 results per page but I need exactly 12 per page. Write the mapping logic to determine which TMDB page to fetch and which slice of results to show for any given local page number N."

**Why it worked:** Being specific about the mismatch (20 vs 12) made the AI derive the correct math (`tmdbPage = ceil((page * 12) / 20)`, `offset = ((page - 1) * 12) % 20`) rather than defaulting to a naive 1:1 page mapping that would have produced wrong results.

### 3. Design fidelity from reference HTML
> "Replicate this dark cinema aesthetic (charcoal #131313 background, #e50914 red accent, #fabd00 gold rating badges, JetBrains Mono for labels, Sora for headings) as Tailwind CSS custom properties. No generic 'dark mode' — this specific palette."

**Why it worked:** Providing exact hex values and type roles eliminated AI defaulting to generic dark themes. The output used the exact palette as CSS custom properties, which kept the design consistent across every component without needing to repeat color decisions.

---

## What I Fixed Manually

### 1. Pagination math edge case at page boundaries

The AI initially wrote the TMDB page calculation using `Math.floor` instead of `Math.ceil`, which caused page 1 to fetch TMDB page 0 (invalid). I changed `Math.floor((page * 12) / 20)` to `Math.ceil((page * 12) / 20)` and verified the slice offset calculation manually with a few test values (e.g., local page 2 should yield TMDB page 2, offset 4).

### 2. `overflow: hidden` missing on modal close

The modal set `document.body.style.overflow = 'hidden'` on open but the cleanup in the `useEffect` return only ran if the component was unmounted cleanly. If the user navigated away mid-modal, body overflow stayed locked. I added `document.body.style.overflow = ''` inside the cleanup function (the `return () => {...}` of the useEffect) and tested it manually by navigating to `/favorites` while a modal was open.

### 3. Total pages capped at TMDB's real limit

The AI computed `totalPages` purely from `total_results / 12`, which could produce numbers like page 4,200 for "Action". TMDB silently caps results at page 500 of their 20-per-page format, which translates to page ~833 in our 12-per-page system. I clamped to `Math.min(computedPages, 500)` to prevent fetching invalid high pages that return empty results.
