# Wire Desk — Personalized Content Dashboard

A personalized content dashboard built with Next.js 14, TypeScript, Redux Toolkit and Tailwind CSS. Users configure category and source preferences, browse a unified feed of news, recommendations and social dispatches, mark favorites, reorder cards by drag-and-drop, search with debouncing, and switch between light and dark mode.

## Stack

- Next.js 14 (App Router) + TypeScript
- Redux Toolkit + Redux Persist for state management and local persistence
- Tailwind CSS for styling, custom design tokens for the "wire desk" theme
- Framer Motion for transitions, `@dnd-kit` for drag-and-drop reordering
- Groq API for generating personalized content (with an automatic offline fallback)
- Jest + React Testing Library for unit/integration tests
- Cypress for end-to-end tests

## Content source

Rather than requiring separate paid keys for NewsAPI, TMDB and a social API, this project uses a single **Groq API** call to generate realistic personalized news, recommendation and social content server-side, based on the user's selected categories and sources. If no Groq key is configured, or the call fails for any reason, the app automatically falls back to a deterministic local content generator, so the dashboard always works out of the box.

## Setup

```bash
npm install
cp .env.local.example .env.local
```

Add your Groq API key to `.env.local`:

```
GROQ_API_KEY=your_groq_api_key_here
```

Get a free key at [console.groq.com](https://console.groq.com). If you skip this step, the app still runs fully using mock content.

Run the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Run the production build |
| `npm run lint` | Lint the codebase |
| `npm run test` | Run Jest unit/integration tests |
| `npm run test:watch` | Run Jest in watch mode |
| `npm run cypress:open` | Open the Cypress test runner (dev server must be running) |
| `npm run cypress:run` | Run Cypress E2E tests headlessly |

## Project structure

```
src/
  app/
    api/content/route.ts     API route calling Groq (with mock fallback)
    layout.tsx, page.tsx     Root layout and entry page
  components/                UI components (Sidebar, Header, Feed, cards, etc.)
  store/                     Redux Toolkit slices and store config
  lib/                       Groq client, mock content generator, API helper
  hooks/                     useDebounce
  types/                     Shared TypeScript types
__tests__/                   Jest unit and integration tests
cypress/e2e/                 Cypress end-to-end specs
```

## Features

**Personalized feed** — Configure favorite categories and content sources from the Preferences panel; selections persist across reloads via Redux Persist.

**Interactive cards** — Each card shows a category tag, title, description, byline, timestamp and CTA, with a favorite toggle and drag handle.

**Infinite scroll** — The feed loads additional pages automatically as you scroll, using an `IntersectionObserver` sentinel.

**Drag-and-drop reordering** — Cards in the feed can be reordered via `@dnd-kit`, with the new order reflected immediately in state.

**Debounced search** — Typing in the search bar waits 400ms after the last keystroke before re-querying, avoiding redundant requests.

**Trending & Favorites sections** — Trending surfaces the highest-scoring items already loaded into the feed; Favorites lists everything you've starred.

**Dark mode** — Toggled from the header, persisted, and applied via a `dark` class and CSS custom properties.

**Empty, loading and error states** — Every section handles the no-content, in-flight and failed-request cases explicitly.

## Testing

Unit and integration tests cover the Redux slices (preferences, content — including favoriting, reordering, pagination dedupe, and error handling), the debounce hook, and component behavior (card rendering and favoriting, feed empty/error states):

```bash
npm run test
```

Cypress specs cover three critical flows — debounced search, drag-and-drop reordering, and the favorites flow — against a running dev server:

```bash
npm run dev
npm run cypress:run
```

## Notes on scope

This implementation covers the core requirements (personalized feed, dashboard layout, search, drag-and-drop, dark mode, animations, Redux state management with async thunks, local persistence, and testing) in full. The optional bonus features — authentication, real-time WebSocket updates, and multi-language support — were left out of scope to keep the 48-hour deliverable focused and thoroughly tested, but the architecture (Redux slices, API route pattern) is set up to accommodate them.
