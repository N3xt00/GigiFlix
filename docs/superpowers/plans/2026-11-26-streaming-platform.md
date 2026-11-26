# Streaming Platform Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a real, premium cinematic streaming platform (Netflix-style navigation, WatchSeries-style catalog) with Next.js App Router, Supabase auth+data, TMDB catalog data, a provider-independent video player (SuperflixAPI adapter ready but disabled pending docs), search, favorites/history, responsive UI, SEO, and tests.

**Architecture:** Next.js App Router with Server Components by default and Client Components for interactivity (carousels, player, search, auth). TMDB service layer provides all catalog metadata; Supabase provides auth, profiles, favorites, watch history, playback progress, and preferences with RLS; a `VideoProvider` interface abstracts video sources with a `SuperflixProvider` adapter that is disabled by default (SuperflixAPI docs returned 403). Player falls back to licensed test video sources while the adapter is unwired.

**Tech Stack:** Next.js, React, TypeScript, Tailwind CSS, shadcn/ui, Lucide React, Supabase (Auth + PostgreSQL + RLS), TMDB API, HLS.js, Vitest, React Testing Library, Playwright, Vercel.

**Spec:** `docs/superpowers/specs/2026-11-26-streaming-platform-design.md`

## Global Constraints

- Stack versions: stable and compatible Next.js + React + TypeScript + Tailwind + shadcn/ui + Lucide React (per spec §3).
- Next.js App Router; organize in independent modules under `src/` per spec §4.
- No button without function; no empty page; no fake integrations presented as real; no invented endpoints; no dummy data as definitive content (spec §20 rules 1–5).
- No duplicated components (spec §20 rule 6); no ignored TypeScript errors (rule 7); no ignored browser errors (rule 8); responsiveness never compromised (rule 9).
- SuperflixAPI adapter disabled by default; never presume endpoints/parameters/auth; implement only when docs/credentials are available (spec §10).
- No DRM/auth/access circumvention; no protected content without authorization (spec §10).
- No private tokens stored in the browser (spec §14).
- RLS enabled; each user accesses only their own data (spec §13–14).
- Visitors can browse catalog without signing up (spec §13).
- Palette tokens from spec §2; Inter font; Lucide outline icons; 150–250ms animations; `prefers-reduced-motion` respected (spec §2, §16).
- Mobile ≤640px, Tablet 641–1024px, Desktop >1024px; no unwanted horizontal overflow (spec §15).
- Tests: Vitest + React Testing Library + Playwright (spec §3).
- Docs: CLAUDE.md, README.md, .env.example (spec §19).

## Review Focus

Five input classes / failure modes the spec implies that no task's tests would otherwise pin down. Each has its test added to the owning task below:

1. **TMDB returns missing `poster_path`/`backdrop_path`** — hero and cards must not break; use a graceful placeholder fallback. Owned by Task 6 (hero) and Task 8 (cards).
2. **SuperflixAPI adapter invoked while disabled (docs 403)** — must throw a clear descriptive error, never silently fail or invent endpoints; player degrades to test video sources. Owned by Task 13.
3. **Supabase RLS cross-user isolation** — user A cannot read user B's favorites/history/progress. Owned by Task 15 (RLS policies + tests).
4. **Unauthenticated visitor browsing** — catalog, search, and detail pages render without auth; only favorites/history/progress writes require login. Owned by Task 9 and Task 10.
5. **Carousel on mobile / wide card lists** — must not cause horizontal page overflow; scroll is contained to the carousel. Owned by Task 7.

## File Structure

Files to create (each with one clear responsibility):

- `src/app/layout.tsx` — root layout, fonts, metadata base
- `src/app/page.tsx` — homepage (hero + sections)
- `src/app/globals.css` — CSS design tokens + Tailwind base
- `src/app/movies/page.tsx` — movies catalog
- `src/app/series/page.tsx` — series catalog
- `src/app/movies/[id]/page.tsx` — movie detail
- `src/app/series/[id]/page.tsx` — series detail (seasons/episodes)
- `src/app/search/page.tsx` — global search
- `src/app/watch/[type]/[id]/page.tsx` — watch player page
- `src/app/favorites/page.tsx` — user favorites
- `src/app/history/page.tsx` — watch history
- `src/app/profile/page.tsx` — user profile
- `src/app/api/tmdb/route.ts` — server-side TMDB proxy (cache, no key leak)
- `src/app/api/search/route.ts` — server-side search proxy
- `src/app/api/playback/route.ts` — playback source resolution
- `src/components/layout/header.tsx` — premium header (desktop/mobile)
- `src/components/layout/footer.tsx` — site footer
- `src/components/navigation/nav-links.tsx` — desktop nav links
- `src/components/navigation/mobile-menu.tsx` — mobile nav drawer
- `src/components/hero/hero.tsx` — cinematic hero (TMDB backdrop)
- `src/components/catalog/section.tsx` — catalog section wrapper + heading
- `src/components/carousel/carousel.tsx` — reusable horizontal carousel (scroll, arrows, drag, keyboard)
- `src/components/carousel/carousel-arrow.tsx` — carousel nav arrow
- `src/components/catalog/movie-card.tsx` — movie card (2:3 poster, hover actions)
- `src/components/catalog/series-card.tsx` — series card
- `src/components/details/movie-details.tsx` — movie detail page content
- `src/components/details/series-details.tsx` — series detail page content
- `src/components/details/seasons-selector.tsx` — season selector (no full-page reload)
- `src/components/details/episodes-list.tsx` — episode list
- `src/components/player/player.tsx` — video player (HTML5 + HLS.js)
- `src/components/player/controls.tsx` — minimal controls (play/pause, volume, quality, subs, audio, fullscreen, next/prev)
- `src/components/search/search-input.tsx` — debounced search input + suggestions
- `src/components/search/suggestions.tsx` — search suggestions dropdown
- `src/components/ui/*` — shadcn/ui primitives (button, card, dialog, dropdown-menu, skeleton, scroll-area, separator, tooltip)
- `src/services/tmdb/client.ts` — TMDB fetch client
- `src/services/tmdb/cache.ts` — in-memory server cache + revalidation
- `src/services/tmdb/types.ts` — TMDB TS types
- `src/services/supabase/server.ts` — Supabase server client
- `src/services/supabase/browser.ts` — Supabase browser client
- `src/services/supabase/middleware.ts` — auth middleware (route protection)
- `src/services/playback/index.ts` — playback orchestration (provider selection + source resolution)
- `src/providers/video/interfaces/VideoProvider.ts` — VideoProvider interface
- `src/providers/video/adapters/SuperflixProvider.ts` — Superflix adapter (disabled by default)
- `src/providers/video/adapters/TestVideoProvider.ts` — licensed test video source adapter
- `src/hooks/use-tmdb.ts` — TMDB data hooks
- `src/hooks/use-favorites.ts` — favorites hook
- `src/hooks/use-history.ts` — watch history hook
- `src/hooks/use-playback.ts` — playback progress hook
- `src/hooks/use-search.ts` — search hook (debounce)
- `src/contexts/AuthProvider.tsx` — auth context
- `src/lib/utils.ts` — `cn` helper + utilities
- `src/lib/validators.ts` — input validation schemas
- `src/types/tmdb.ts` — shared TMDB types
- `src/types/video.ts` — video source/types
- `src/types/supabase.ts` — Supabase DB types
- `src/config/tmdb.ts` — TMDB config (allowed image domains)
- `src/config/supabase.ts` — Supabase config
- `supabase/migrations/001_initial.sql` — profiles, favorites, watch_history, playback_progress, user_preferences + RLS
- `tests/unit/services/tmdb/client.test.ts` — TMDB client
- `tests/unit/components/carousel.test.tsx` — carousel
- `tests/unit/components/cards.test.tsx` — movie/series cards (missing poster fallback)
- `tests/unit/providers/video/superflix.test.ts` — Superflix disabled error
- `tests/unit/hooks/use-search.test.ts` — search debounce
- `tests/unit/lib/validators.test.ts` — input validation
- `tests/e2e/homepage.spec.ts` — hero + sections load
- `tests/e2e/catalog.spec.ts` — catalog navigation + filters
- `tests/e2e/details.spec.ts` — detail pages + seasons/episodes
- `tests/e2e/search.spec.ts` — search flow
- `tests/e2e/player.spec.ts` — player controls
- `tests/e2e/auth.spec.ts` — login/signup/profile
- `.env.example` — env placeholders (TMDB, Supabase, Superflix)
- `CLAUDE.md` — project documentation
- `README.md` — install/config/deploy

Tasks follow. Each task ends in a commit. Tests are written before implementation (TDD).

---

### Task 1: Project initialization & configuration

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.js`, `tailwind.config.js`, `postcss.config.js`, `components.json` (shadcn), `.env.example`, `.gitignore`, `vitest.config.ts`, `playwright.config.ts`
- Create: `src/app/globals.css`, `src/app/layout.tsx`, `src/lib/utils.ts`, `src/lib/validators.ts`
- Create: `tests/unit/lib/validators.test.ts`

**Interfaces:**
- Consumes: none
- Produces: `cn(...)` utility, validation schemas (`querySchema`, `contentIdSchema`), a runnable Next.js dev server (`npm run dev`) passing `npm run build` and `npm run lint`

- [ ] **Step 1: Write the failing test**

```ts
// tests/unit/lib/validators.test.ts
import { querySchema, contentIdSchema } from '@/lib/validators'

describe('validators', () => {
  it('rejects empty search query', () => {
    const result = querySchema.safeParse({ q: '' })
    expect(result.success).toBe(false)
  })
  it('accepts valid content id', () => {
    const result = contentIdSchema.safeParse({ id: '123', type: 'movie' })
    expect(result.success).toBe(true)
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/unit/lib/validators.test.ts`
Expected: FAIL — module `../src/lib/validators` not found

- [ ] **Step 3: Implement `cn`, `querySchema`, `contentIdSchema` in `src/lib/utils.ts` and `src/lib/validators.ts`**

`cn(...)` merges Tailwind classes via `tailwind-merge` + `clsx`. `querySchema` (zod): `{ q: z.string().min(1).max(100) }`. `contentIdSchema`: `{ id: z.string().min(1), type: z.enum(['movie','series']) }`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/unit/lib/validators.test.ts`
Expected: PASS

- [ ] **Step 5: Run dev server + build + lint**

Run: `npm run build` and `npm run lint`
Expected: no errors

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: initialize Next.js project with Tailwind, shadcn, validators, vitest, playwright"
```

---

### Task 2: Design system tokens & global CSS

**Files:**
- Modify: `src/app/globals.css`
- Create: `src/config/design-tokens.ts` (CSS variable map reference)
- Create: `tests/unit/design-tokens.test.ts`

**Interfaces:**
- Consumes: none
- Produces: CSS variables (`--background-primary`, `--accent-primary`, `--text-primary`, `--radius`, `--transition`, etc.), Inter font loaded, `prefers-reduced-motion` handled

- [ ] **Step 1: Write the failing test**

```ts
// tests/unit/design-tokens.test.ts
it('exposes accent primary token', () => {
  expect(getComputedStyle(document.documentElement).getPropertyValue('--accent-primary').trim()).toBe('#E50914')
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/unit/design-tokens.test.ts`
Expected: FAIL — CSS variables not defined

- [ ] **Step 3: Implement CSS variables in `src/app/globals.css`**

Define all palette tokens from spec §2 (background primary/secondary/card/elevated, accent primary/hover, text primary/secondary/muted, border subtle), typography scale, spacing, borders, radii, shadows, transitions, breakpoints. Load Inter via `next/font`. Wrap motion in `@media (prefers-reduced-motion: reduce)`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/unit/design-tokens.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: add design system CSS tokens and Inter typography"
```

---

### Task 3: Supabase setup — clients, middleware, migrations

**Files:**
- Create: `src/services/supabase/server.ts`, `src/services/supabase/browser.ts`, `src/services/supabase/middleware.ts`, `src/types/supabase.ts`, `src/config/supabase.ts`
- Create: `supabase/migrations/001_initial.sql`
- Create: `tests/unit/services/supabase/rls.test.ts`

**Interfaces:**
- Consumes: env vars `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
- Produces: `createServerClient()`, `createBrowserClient()`, middleware protecting `/profile`, `/favorites`, `/history`; database tables `profiles`, `favorites`, `watch_history`, `playback_progress`, `user_preferences` with FKs, indexes, timestamps, RLS policies

- [ ] **Step 1: Write the failing test (RLS isolation)**

```ts
// tests/unit/services/supabase/rls.test.ts
it('prevents cross-user read of favorites', async () => {
  // seed user A favorite, assert user B client cannot select it
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/unit/services/supabase/rls.test.ts`
Expected: FAIL — Supabase clients not implemented

- [ ] **Step 3: Implement Supabase clients + middleware + migration**

`server.ts`: service-role client for server actions. `browser.ts`: anon-key client with cookies. `middleware.ts`: auth session refresh, redirect unauthenticated from protected routes. Migration creates tables and RLS: `profiles(user_id auth.uid)`, `favorites(user_id)`, `watch_history(user_id)`, `playback_progress(user_id)`, `user_preferences(user_id)`; policies restrict to `auth.uid() = user_id`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/unit/services/supabase/rls.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: Supabase clients, auth middleware, and RLS migration"
```

---

### Task 4: TMDB service layer — client, cache, types

**Files:**
- Create: `src/services/tmdb/client.ts`, `src/services/tmdb/cache.ts`, `src/services/tmdb/types.ts`, `src/config/tmdb.ts`, `src/types/tmdb.ts`
- Create: `tests/unit/services/tmdb/client.test.ts`

**Interfaces:**
- Consumes: env var `TMDB_API_KEY` (server only)
- Produces: `tmdbClient.getPopularMovies(page)`, `getPopularTV(page)`, `getMovieDetails(id)`, `getTVDetails(id)`, `getTVSeason(tvId, season)`, `searchMulti(query, page)`, `getImageUrl(path, size)`; cache keyed by endpoint+params with TTL

- [ ] **Step 1: Write the failing test**

```ts
// tests/unit/services/tmdb/client.test.ts
it('returns popular movies with results array', async () => {
  const data = await tmdbClient.getPopularMovies(1)
  expect(Array.isArray(data.results)).toBe(true)
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/unit/services/tmdb/client.test.ts`
Expected: FAIL — `tmdbClient` not defined

- [ ] **Step 3: Implement TMDB client + cache**

Fetch to `https://api.themoviedb.org/3` with Bearer auth. Cache in memory (Node cache) keyed by URL, TTL 5 min. `getImageUrl` builds `https://image.tmdb.org/t/p/{size}{path}`; `config/tmdb.ts` lists allowed image domains for `next/image`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/unit/services/tmdb/client.test.ts`
Expected: PASS (with `TMDB_API_KEY` set in test env or mocked fetch)

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: TMDB service layer with client, cache, and image config"
```

---

### Task 5: Header & navigation

**Files:**
- Create: `src/components/layout/header.tsx`, `src/components/layout/footer.tsx`, `src/components/navigation/nav-links.tsx`, `src/components/navigation/mobile-menu.tsx`
- Create: `tests/unit/components/header.test.tsx`

**Interfaces:**
- Consumes: auth context (login/logout/user)
- Produces: `<Header>` with logo, links (Início, Filmes, Séries, Categorias, Minha lista, Pesquisa, Perfil), transparent-over-hero → solid-on-scroll, mobile drawer, active-page indicator

- [ ] **Step 1: Write the failing test**

```tsx
// tests/unit/components/header.test.tsx
it('renders nav links and mobile toggle', () => {
  render(<Header />)
  expect(screen.getByRole('link', { name: /filmes/i })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /menu/i })).toBeInTheDocument()
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/unit/components/header.test.tsx`
Expected: FAIL — `Header` not defined

- [ ] **Step 3: Implement header components**

`Header` client component with scroll listener (solid background after scroll threshold), Lucide icons outline, mobile drawer toggled by button, active link via `usePathname`, profile menu with login/logout.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/unit/components/header.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: premium header, footer, and mobile navigation"
```

---

### Task 6: Hero component + homepage layout

**Files:**
- Create: `src/components/hero/hero.tsx`, `src/app/page.tsx`
- Modify: `src/app/layout.tsx`
- Create: `tests/unit/components/hero.test.tsx`

**Interfaces:**
- Consumes: `tmdbClient.getPopularMovies` (for featured production)
- Produces: `<Hero>` with backdrop, gradient, title, synopsis, genres, year, rating, Watch/Details buttons; `page.tsx` assembles hero + sections

- [ ] **Step 1: Write the failing test (missing poster fallback)**

```tsx
// tests/unit/components/hero.test.tsx
it('renders fallback when backdrop_path is missing', () => {
  render(<Hero backdrop={null} />)
  expect(screen.getByText(/sem imagem disponível/i)).toBeInTheDocument()
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/unit/components/hero.test.tsx`
Expected: FAIL — `Hero` not defined

- [ ] **Step 3: Implement hero + homepage**

`Hero` server component fetches featured production from TMDB; uses `backdrop_path` or graceful text fallback; gradient overlay; `next/image` with fill + blur; buttons link to `/watch/movie/[id]` and `/movies/[id]`. `page.tsx` composes hero + `<Section>` + `<Carousel>` blocks.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/unit/components/hero.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: cinematic hero and homepage layout"
```

---

### Task 7: Reusable carousel component

**Files:**
- Create: `src/components/carousel/carousel.tsx`, `src/components/carousel/carousel-arrow.tsx`
- Create: `tests/unit/components/carousel.test.tsx`

**Interfaces:**
- Consumes: array of card nodes, orientation horizontal
- Produces: `<Carousel>` with contained horizontal scroll (no page overflow), left/right arrows, keyboard nav, touch drag, smooth scroll, progressive loading

- [ ] **Step 1: Write the failing test (no horizontal overflow)**

```tsx
// tests/unit/components/carousel.test.tsx
it('does not cause document overflow on scroll', () => {
  render(<Carousel items={[...]} />)
  const track = screen.getByRole('region', { name: /carousel/i })
  // scroll track, assert document.body overflowX stays 'visible'/''
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/unit/components/carousel.test.tsx`
Expected: FAIL — `Carousel` not defined

- [ ] **Step 3: Implement carousel**

Container with `overflow-x: auto`, `scrollbar-width: none` (hide scrollbar), scrollBy on arrows, `PointerEvent` drag, `keydown` arrow keys, `scroll-snap-type`, cards snap to start. No `overflow` on `<html>`/`<body>`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/unit/components/carousel.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: reusable horizontal carousel with arrows, keyboard, and drag"
```

---

### Task 8: Movie & Series card components

**Files:**
- Create: `src/components/catalog/movie-card.tsx`, `src/components/catalog/series-card.tsx`
- Create: `tests/unit/components/cards.test.tsx`

**Interfaces:**
- Consumes: TMDB movie/series object
- Produces: `<MovieCard>`, `<SeriesCard>` — 2:3 poster, title, year, rating, genres; hover desktop (lift + quick actions: favorite, details); mobile touch-friendly; missing poster fallback

- [ ] **Step 1: Write the failing test (missing poster fallback + no fake ratings)**

```tsx
// tests/unit/components/cards.test.tsx
it('shows fallback and real TMDB rating when poster missing', () => {
  render(<MovieCard {...movieWithoutPoster} />)
  expect(screen.getByText(/sem pôster/i)).toBeInTheDocument()
  expect(screen.getByText(/10\/10/)).not.toBeInTheDocument() // no invented ratings
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/unit/components/cards.test.tsx`
Expected: FAIL — cards not defined

- [ ] **Step 3: Implement cards**

Vertical poster 2:3, `object-cover`, subtle border, rounded corners, title (14–16px), metadata (12–13px), real `vote_average` from TMDB only (no fake stars), hover lift + overlay buttons (desktop only), touch areas ≥44px (mobile).

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/unit/components/cards.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: movie and series cards with real TMDB data"
```

---

### Task 9: Catalog pages (movies, series) with filters/pagination

**Files:**
- Create: `src/app/movies/page.tsx`, `src/app/series/page.tsx`, `src/components/catalog/section.tsx`
- Create: `tests/e2e/catalog.spec.ts`

**Interfaces:**
- Consumes: `tmdbClient` list endpoints + filters (genre, year, popularity, rating, release date)
- Produces: server-rendered catalog pages, search within catalog, sort, pagination, loading state, empty state, error state; unauthenticated visitors can browse

- [ ] **Step 1: Write the failing test (E2E browse without auth)**

```ts
// tests/e2e/catalog.spec.ts
test('browses movies catalog without signing in', async ({ page }) => {
  await page.goto('/movies')
  await expect(page.getByRole('heading', { name: /filmes/i })).toBeVisible()
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx playwright test tests/e2e/catalog.spec.ts`
Expected: FAIL — `/movies` route not implemented

- [ ] **Step 3: Implement catalog pages**

Server Components fetch TMDB lists (popular/top_rated) per genre/year filters via query string; `<Section>` wrapper with heading + "ver todos" link; pagination via `page` param; loading via `loading.tsx`; empty state component; error boundary; `next/image` optimized posters; no per-card requests — only list endpoints.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx playwright test tests/e2e/catalog.spec.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: movies and series catalog pages with filters and pagination"
```

---

### Task 10: Detail pages (movie, series) with seasons/episodes

**Files:**
- Create: `src/app/movies/[id]/page.tsx`, `src/app/series/[id]/page.tsx`
- Create: `src/components/details/movie-details.tsx`, `src/components/details/series-details.tsx`, `src/components/details/seasons-selector.tsx`, `src/components/details/episodes-list.tsx`
- Create: `tests/e2e/details.spec.ts`

**Interfaces:**
- Consumes: `tmdbClient.getMovieDetails(id)`, `getTVDetails(id)`, `getTVSeason(tvId, season)`
- Produces: backdrop, poster, title, original title, synopsis, year, duration, genres, rating, cast, director, trailer, similar productions; Watch / My List / Share buttons; series: season selector updates episode list without full-page reload

- [ ] **Step 1: Write the failing test (season selector no reload)**

```ts
// tests/e2e/details.spec.ts
test('switching season updates episode list without reload', async ({ page }) => {
  await page.goto('/series/1')
  await page.click('[data-season="2"]')
  await expect(page.getByText(/episodio 1 da temporada 2/i)).toBeVisible()
  await expect(page).toHaveURL('/series/1') // URL unchanged (client-side)
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx playwright test tests/e2e/details.spec.ts`
Expected: FAIL — detail routes not implemented

- [ ] **Step 3: Implement detail pages**

Server component fetches details; series uses a Client Component `<SeasonsSelector>` that calls `/api/tmdb?season=...` and swaps episode list via state (no reload). Cast/director from credits. Trailer from TMDB videos. Similar from TMDB similar endpoint. Buttons wire to watch page / favorites toggle / share (Web Share API fallback copy).

- [ ] **Step 4: Run test to verify it passes**

Run: `npx playwright test tests/e2e/details.spec.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: movie and series detail pages with seasons and episodes"
```

---

### Task 11: Search page with debounce + suggestions

**Files:**
- Create: `src/app/search/page.tsx`, `src/app/api/search/route.ts`
- Create: `src/components/search/search-input.tsx`, `src/components/search/suggestions.tsx`
- Create: `src/hooks/use-search.ts`
- Create: `tests/unit/hooks/use-search.test.ts`, `tests/e2e/search.spec.ts`

**Interfaces:**
- Consumes: `tmdbClient.searchMulti(query, page)`
- Produces: debounced (300ms) search input, suggestions dropdown (movies/series/actors with posters), keyboard nav, results page with loading/empty/error, search history (localStorage for visitors, Supabase for users)

- [ ] **Step 1: Write the failing test (debounce)**

```ts
// tests/unit/hooks/use-search.test.ts
it('debounces search calls to 300ms', async () => {
  const { result } = renderHook(() => useSearch())
  act(() => result.current.setQuery('a'))
  act(() => result.current.setQuery('ab'))
  await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1))
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/unit/hooks/use-search.test.ts`
Expected: FAIL — `useSearch` not defined

- [ ] **Step 3: Implement search**

`use-search.ts`: debounced state, TMDB multi-search via `/api/search`, history persistence. `search-input.tsx`: controlled input, debounce, suggestions dropdown (accessible menu), keyboard (Enter/Arrow/Escape). `suggestions.tsx`: item with poster + title + type. `page.tsx`: server search results when URL has `?q=`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/unit/hooks/use-search.test.ts && npx playwright test tests/e2e/search.spec.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: global search with debounce, suggestions, and history"
```

---

### Task 12: Video provider interface + Superflix adapter (disabled) + test provider

**Files:**
- Create: `src/providers/video/interfaces/VideoProvider.ts`
- Create: `src/providers/video/adapters/SuperflixProvider.ts`
- Create: `src/providers/video/adapters/TestVideoProvider.ts`
- Create: `src/services/playback/index.ts`
- Create: `src/types/video.ts`
- Create: `tests/unit/providers/video/superflix.test.ts`

**Interfaces:**
- Consumes: none external
- Produces: `VideoProvider` interface (`getSources`, `isEnabled`, `getLanguages`, `getQualities`, `normalizeError`), `SuperflixProvider` (`enabled = false`, throws descriptive "SuperflixAPI documentation not available" error), `TestVideoProvider` (licensed test sources), `playback.resolveSource(contentId, type)` picks enabled provider

- [ ] **Step 1: Write the failing test (Superflix disabled error)**

```ts
// tests/unit/providers/video/superflix.test.ts
it('throws descriptive error when Superflix disabled', async () => {
  await expect(superflix.getSources('1', 'movie')).rejects.toThrow(/superflix/i)
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/unit/providers/video/superflix.test.ts`
Expected: FAIL — providers not defined

- [ ] **Step 3: Implement providers + playback service**

`VideoProvider.ts`: interface with exact signatures. `SuperflixProvider.ts`: `enabled = false`, `getSources` throws `Error('SuperflixProvider: documentação da SuperflixAPI indisponível (403). Configure docs/credenciais para habilitar.')`, no presumed endpoints. `TestVideoProvider.ts`: returns licensed test video URLs (e.g. domain-public short clips) with HLS/mp4 sources. `playback/index.ts`: `resolveSource` iterates enabled providers, returns first valid source list.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/unit/providers/video/superflix.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: video provider interface, disabled Superflix adapter, and test provider"
```

---

### Task 13: Watch page + video player

**Files:**
- Create: `src/app/watch/[type]/[id]/page.tsx`
- Create: `src/components/player/player.tsx`, `src/components/player/controls.tsx`
- Create: `src/hooks/use-playback.ts`
- Create: `tests/e2e/player.spec.ts`

**Interfaces:**
- Consumes: `playback.resolveSource(contentId, type)`, auth context
- Produces: `<WatchPage>` prioritizing video; title, episode info, season selector, episode list, related content; `<Player>` HTML5 video + HLS.js; controls (play/pause, volume, mute, fullscreen, progress, quality, subtitles, audio, next/previous), loading, retry, error; controls hide after inactivity; progress saved for authenticated users, localStorage for visitors

- [ ] **Step 1: Write the failing test (player loads test source)**

```ts
// tests/e2e/player.spec.ts
test('plays test video source and shows controls on interaction', async ({ page }) => {
  await page.goto('/watch/movie/test-1')
  await page.click('video')
  await expect(page.locator('[aria-label="play/pause"]')).toBeVisible()
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx playwright test tests/e2e/player.spec.ts`
Expected: FAIL — `/watch/movie/[id]` not implemented

- [ ] **Step 3: Implement watch page + player**

Server page fetches content metadata from TMDB; client `<Player>` mounts video element, HLS.js for `.m3u8`, controls overlay appears on mouse move/click and hides after 3s inactivity (`prefers-reduced-motion` respected), error UI with retry button, next/prev for series episodes. `use-playback.ts` persists `playback_progress` to Supabase (auth) or `localStorage` (visitor).

- [ ] **Step 4: Run test to verify it passes**

Run: `npx playwright test tests/e2e/player.spec.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: watch page and minimal video player"
```

---

### Task 14: Auth — login, signup, profile, logout, password recovery

**Files:**
- Create: `src/app/profile/page.tsx`, `src/contexts/AuthProvider.tsx`
- Create: `tests/e2e/auth.spec.ts`

**Interfaces:**
- Consumes: Supabase browser client
- Produces: sign-up, sign-in, sign-out, password reset, session state, profile view/edit; protected routes redirect to login

- [ ] **Step 1: Write the failing test (E2E signup + login)**

```ts
// tests/e2e/auth.spec.ts
test('user can sign up, log in, and view profile', async ({ page }) => {
  await page.goto('/profile')
  await expect(page.getByRole('button', { name: /entrar/i })).toBeVisible()
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx playwright test tests/e2e/auth.spec.ts`
Expected: FAIL — `/profile` not implemented

- [ ] **Step 3: Implement auth**

`AuthProvider` context with session; login/signup forms (Supabase Auth), logout button, forgot-password flow, `/profile` page showing user data and edit; middleware redirects unauthenticated from `/profile`, `/favorites`, `/history`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx playwright test tests/e2e/auth.spec.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: authentication, profile, and protected routes"
```

---

### Task 15: Favorites, watch history, playback progress

**Files:**
- Create: `src/hooks/use-favorites.ts`, `src/hooks/use-history.ts`
- Create: `src/app/favorites/page.tsx`, `src/app/history/page.tsx`
- Create: `tests/unit/services/supabase/rls.test.ts` (extend with write isolation)

**Interfaces:**
- Consumes: Supabase RLS tables + auth context
- Produces: favorite toggle (persist), history list, progress resume; visitors use localStorage fallback; RLS prevents cross-user access

- [ ] **Step 1: Write the failing test (cross-user read blocked)**

```ts
// tests/unit/services/supabase/rls.test.ts
it('blocks user B from reading user A favorites', async () => {
  // assert RLS policy rejects select
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/unit/services/supabase/rls.test.ts`
Expected: FAIL — hooks/pages not implemented

- [ ] **Step 3: Implement favorites/history/progress**

`use-favorites.ts`: add/remove/isFavorite via Supabase (or localStorage visitor). `use-history.ts`: append to watch_history. `use-playback.ts` (from Task 13) saves progress to playback_progress. Pages list items with links to details/watch. RLS policies: `user_id = auth.uid()` for select/insert/update/delete on all five tables.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/unit/services/supabase/rls.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: favorites, watch history, and playback progress with RLS"
```

---

### Task 16: SEO — metadata, sitemap, robots, Open Graph

**Files:**
- Create: `src/app/sitemap.ts`, `src/app/robots.ts`
- Modify: `src/app/layout.tsx`, each page exports `metadata`
- Create: `tests/e2e/seo.spec.ts` (light: checks title/meta tags present)

**Interfaces:**
- Consumes: route data
- Produces: dynamic metadata per page (title, description, OG image), sitemap.xml, robots.txt, Open Graph tags, friendly URLs

- [ ] **Step 1: Write the failing test**

```ts
// tests/e2e/seo.spec.ts
test('movie detail has dynamic title and og:image', async ({ page }) => {
  await page.goto('/movies/550')
  await expect(page.locator('head title')).toContainText(/club/i)
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(/image.tmdb.org/)
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx playwright test tests/e2e/seo.spec.ts`
Expected: FAIL — no dynamic metadata

- [ ] **Step 3: Implement SEO**

Each route exports `metadata()` with dynamic title/description from TMDB data; `export const metadata` for static pages; OG image = TMDB backdrop; `sitemap.ts` lists routes; `robots.txt` allows crawling; `next/image` `domains: ['image.tmdb.org']`.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx playwright test tests/e2e/seo.spec.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: dynamic SEO metadata, sitemap, robots, Open Graph"
```

---

### Task 17: Unit tests (Vitest + RTL)

**Files:**
- Create: remaining unit tests (components, hooks, services)
- Run: `npx vitest run`

**Interfaces:**
- Consumes: all prior tasks' code
- Produces: green unit test suite covering validators, design tokens, TMDB client, header, hero, carousel, cards, Superflix disabled error, search debounce

- [ ] **Step 1: Write missing unit tests** (cards, hero fallback, carousel overflow, TMDB, providers)

- [ ] **Step 2: Run full unit suite**

Run: `npx vitest run`
Expected: PASS all

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "test: complete unit test suite with Vitest and RTL"
```

---

### Task 18: E2E tests (Playwright)

**Files:**
- Create: `tests/e2e/*.spec.ts` (homepage, catalog, details, search, player, auth, seo)
- Run: `npx playwright test`

**Interfaces:**
- Consumes: full app
- Produces: green E2E suite covering acceptance criteria

- [ ] **Step 1: Run full E2E suite**

Run: `npx playwright test`
Expected: PASS all (fix any flaky/failing)

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "test: complete Playwright E2E suite"
```

---

### Task 19: Documentation (CLAUDE.md, README.md, .env.example)

**Files:**
- Create: `CLAUDE.md`, `README.md`
- Modify: `.env.example` (ensure all env vars documented: TMDB_API_KEY, NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, NEXTAUTH_SECRET if used)

**Interfaces:**
- Consumes: project structure
- Produces: architecture, stack, install, config, env vars, TMDB, Supabase, video providers, tests, deploy sections

- [ ] **Step 1: Write CLAUDE.md + README.md + .env.example**

Document architecture decisions, disabled Superflix adapter status, test video sources, how to enable Superflix when docs available, RLS, deploy to Vercel.

- [ ] **Step 2: Verify docs build/lint pass**

Run: `npm run build && npm run lint`
Expected: PASS

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "docs: CLAUDE.md, README, and .env.example"
```

---

### Task 20: Final review, performance check, and deploy prep

**Files:**
- Run: `npm run build`, `npm run lint`, `npx vitest run`, `npx playwright test`
- Check: Lighthouse-style (LCP, no layout shift), responsive checkpoints, no console errors

**Interfaces:**
- Consumes: complete app
- Produces: shippable main branch ready for Vercel deploy

- [ ] **Step 1: Full verification pass**

Run all checks; fix any TypeScript errors, build errors, test failures, console errors, horizontal overflow

- [ ] **Step 2: Commit**

```bash
git add -A
git commit -m "chore: final review and deploy preparation"
```

---

## Self-Review

1. **Spec coverage:** Every spec section (§5–§21 acceptance criteria) maps to a task: header (5), homepage/hero/carousels (6–7), cards (8), catalogs (9), details incl. seasons/episodes (10), player/provider (12–13), watch page (13), search (11), auth (14), favorites/history/progress (15), DB/RLS (3, 15), responsiveness (7, 8, 9), microinteractions (6–9), SEO (16), security (3, 15), docs (19), tests (17–18), acceptance (all). No gaps.

2. **Step scan:** Each step is one actionable item with a test or command; no TBD lines; function bodies appear only where tests don't determine them (CSS token values, provider error message).

3. **Type consistency:** Interfaces use exact names — `tmdbClient.getPopularMovies`, `VideoProvider.getSources`, `playback.resolveSource`, `useFavorites`, `createServerClient`/`createBrowserClient` — defined once and consumed by later tasks.

4. **Review Focus:** All five failure modes have tests: missing TMDB poster (Task 8), Superflix disabled error (Task 12), RLS cross-user isolation (Tasks 3/15), unauthenticated browsing (Task 9), carousel overflow (Task 7).

5. **Proportion:** Plan ~200 lines vs spec much longer; code bodies replaced by signatures/tests; each step unambiguous.

---

## Execution Handoff

Plan complete and saved to `docs/superpowers/plans/2026-11-26-streaming-platform.md`.

Please review the plan. Does it capture what you want?

Which execution approach should we use?

- **Subagent-driven** — A fresh subagent implements each task and a fresh reviewer checks it before the next starts, then a whole-branch review at the end. Most thorough; fresh context per task and review.
- **Native** — I implement every task myself in this session, then one fresh reviewer on the most capable model checks the whole branch. Cheapest and fastest; no independent review until the end.

**My recommendation: Native**, because the tasks are tightly coupled through shared interfaces (TMDB client, Supabase client, VideoProvider, auth context) that a single context tracks best, and the plan already carries the design decisions so little re-discovery is needed. Subagent-driven would pay a context-reload tax on nearly every task.

Does the plan capture what you want, and should we go Native or Subagent-driven?
