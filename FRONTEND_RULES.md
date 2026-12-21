# Frontend rules

Non-negotiable. Read this before writing code. `AGENTS.md` links here.

---

## 1. Stack (fixed)

| Concern   | Choice                             |
| --------- | ---------------------------------- |
| Framework | React 19                           |
| Language  | TypeScript strict, no `any`        |
| Bundler   | Vite backed by Rolldown            |
| State     | Redux Toolkit + RTK Query (future) |
| Styling   | Tailwind CSS v4                    |
| CN helper | `clsx` + `tailwind-merge` via `cn` |
| Tests     | Vitest + Testing Library           |
| Git hooks | Husky                              |

Don't add a router library, styled-components, CSS modules, MUI, chakra,
or an icon kit without an approved issue. Inline styles are banned —
everything is Tailwind classes composed with `cn`.

---

## 2. Atomic folder structure

Every UI file lives in exactly one of these layers.

```
src/
  atoms/         Smallest building blocks. No app state. Only own props.
                 Examples: Button, Input, Textarea, Select, Pill, Chip,
                 Icon, Divider, Kbd.
  molecules/     Composed of atoms. Still no app state. Only own props
                 and callbacks. Examples: FormField, StatusPill,
                 KpiTile, SearchBox, ToggleGroup.
  organisms/     Feature-scoped composites. May read Redux via a hook.
                 Examples: Sidebar, TopBar, ShortlistRow, CampaignCard,
                 CreatorCard, CampaignChatPanel.
  templates/     Page-level layouts (no data fetching, no Redux).
                 Examples: AgencyShell (sidebar + topbar + slot).
  pages/         One file per route. Composes template + organisms +
                 hooks. Never over 200 lines. Never contains business
                 logic — only wiring.
  hooks/         All custom hooks. One concern per file. Named useXxx.
                 State access, memoised selectors, side effects, event
                 handlers all live here.
  store/         Redux store, slices, RTK Query.
  types/         Pure type declarations. No runtime code.
  utils/         Pure functions. No React imports. Feature-specific
                 utils sit in `utils/<feature>/`; cross-cutting
                 helpers (cn, format, api client, routing) stay at
                 the root.
  data/          Static seed data. Import from types only.
  constants/     Named constants: endpoints, storage keys, enums,
                 tunables. No runtime logic. Feature-specific
                 constants sit in `constants/<feature>/`; shared
                 tunables (base URL, storage keys, toast durations)
                 stay at the root. See §5.
  styles/        globals.css (Tailwind directives + design tokens).
  test/          Vitest setup.
```

Rules of movement:

- An atom can only import other atoms + utils + types.
- A molecule can import atoms + utils + types.
- An organism can import atoms + molecules + hooks + utils + types.
- A page can import templates + organisms + hooks + utils + types.
- Templates are purely presentational — no store access.

**No cross-layer imports upward.** Atoms never import from molecules,
molecules never import from organisms, etc. If you feel the urge,
you're building at the wrong layer — hoist it down.

---

## 3. Component budget

- **200 lines hard cap** per component file, including imports and
  styles. If you're pushing past 180, split.
- One React component per file. Helper subcomponents in the same file
  are OK only if they are trivial (< 30 lines total) and used by
  nothing else.
- Props interface named `<Component>Props` and exported.
- No default exports. Named exports only.
- Order inside a component:
  1. Hooks (custom > react)
  2. Derived values (only if trivial — otherwise memoise in a hook)
  3. Event handlers (only if trivial — otherwise pull from a hook)
  4. `return (...)`.
- Never inline handlers with business logic in the JSX. If you write
  `onClick={() => {...15 lines...}}`, promote it to a hook.

---

## 4. Hooks-first state

**Zero `useState` for anything a slice can hold.** Zero component-level
business logic. Every non-trivial concern is a custom hook:

```
src/hooks/
  useAppRoute.ts        module + campaignIdx + creatorHandle + qsCampaign
  useCampaigns.ts       list, filter, view, new-campaign draft
  useShortlist.ts       items for the current campaign + edit state
  useRoster.ts          filters, sort, saved searches
  useAudit.ts           credits, running audit, results
  useChat.ts            per-campaign messages + draft
  useSpotlight.ts       spotlight open + query + results
  useProfile.ts         profile drawer open
  useCampaignPicker.ts  picker open + target creator
  useDragBoard.ts       pipeline drag state + drop handler
  useCsvExport.ts       reusable client-side CSV download
```

Each hook returns a tuple / object with:

- Values (from `useSelector`)
- Handlers (dispatchers, callbacks)
- Derived values (via `useMemo` / `createSelector`)

Components read from these hooks. Never call `useSelector` /
`useDispatch` in a component — always go through a named hook. This is
what makes the codebase greppable and testable.

### Latest React APIs

Use them when they fit:

- **`useOptimistic`**: for actions that hit a server later. Wrap
  Redux updates that would otherwise wait for RTK Query to resolve.
- **`useTransition`**: for expensive re-renders (roster sort, big
  filter changes). Wrap the dispatch in `startTransition`.
- **`useDeferredValue`**: for search inputs feeding heavy filters
  (roster query, spotlight).
- **`useId`**: for every ARIA `htmlFor` binding.
- **`useSyncExternalStore`**: for anything reading `window.location`,
  media queries, or resize events (we already use pushState — keep it
  behind a hook).
- **`use`**: only after RTK Query lands. Not now.
- **Actions & `useActionState`**: for form submits once we have real
  endpoints. For now, dispatch straight to slices.

Never use `useEffect` for derived state — derive it in `useMemo` or a
selector.

---

## 5. Types + utils + constants separated

- **All types in `src/types/`**. No local `interface Foo` in an atom
  or organism unless it's the `<Component>Props` right above the
  component. Domain types (Campaign, Creator, Brand, AuditResult, ...)
  live in `src/types/domain.ts`. UI types (Module, RouteState, ...)
  live in `src/types/ui.ts`.
- **All utils in `src/utils/`** — pure functions, zero React imports.
  Feature-specific utils live in `utils/<feature>/` (e.g.
  `utils/auth/tokenStore.ts`, `utils/influencers/index.ts`);
  cross-cutting helpers (`cn.ts`, `format.ts`, `routing.ts`, `api.ts`,
  `csv.ts`) stay at the `utils/` root.
- Test every util. Snapshot tests are banned — write behaviour tests.

### 5.1 Constants — no magic strings, no magic numbers

**Every hardcoded literal that has meaning beyond the call-site lives
in `src/constants/`.** Feature-specific constants live in
`constants/<feature>/` — `constants/auth/` (login endpoints,
LOGOUT_REASONS, roles), `constants/brands/` (BRAND_ENDPOINTS,
BRAND_INDUSTRIES), `constants/influencers/`, etc. Cross-cutting
tunables (`api.ts` for `API_BASE_URL`, `storage.ts` for
localStorage keys, `toast.ts` for durations) stay at the `constants/`
root. Split endpoints and enums into separate files per feature
(`endpoints.ts`, `index.ts`) so a domain can grow without a single
file swelling.

Rules:

- Export named `SCREAMING_SNAKE_CASE` groups as `as const` objects, not
  loose top-level constants. Groups are greppable and extensible.
  ```ts
  export const AUTH_ENDPOINTS = {
    login: "/api/agency/auth/login",
    refresh: "/api/agency/auth/refresh",
    me: "/api/agency/auth/me",
  } as const;
  ```
- Derive types from constants (`typeof X[keyof typeof X]`) so callers
  stay in sync.
- Constants files are pure: no React, no side effects, no dispatch.
  Only literals + `import.meta.env` reads.
- Read `import.meta.env.VITE_*` **only** inside `src/constants/`. No
  other layer touches `import.meta.env` directly.
- Ban list — never hardcoded outside `src/constants/`:
  - HTTP paths / URLs (endpoints, doc links, CDN roots).
  - `localStorage` / `sessionStorage` keys.
  - Fixed pagination sizes, timeouts, debounce/throttle ms, retry counts.
  - Role/permission strings, feature-flag keys.
  - Currency codes, country codes, locale strings.
- OK to inline: one-off UI copy, Tailwind class strings, single-use
  regexes with no reuse elsewhere.
- Test constants only when derived (e.g. a mapper that reads them).
  Don't snapshot the objects.

---

## 6. Styling

- Tailwind CSS v4 with the `@theme` block for design tokens (matches
  Claude Design source of truth).
- Compose classes with `cn(...)` from `src/utils/cn.ts` (thin wrapper
  over `clsx` + `tailwind-merge`).
- Use design-token classes: `bg-ink`, `text-ink`, `bg-accent`,
  `border-ink`, `bg-surface`, etc. Never hardcode hex.
- Border is `border-2 border-ink` almost everywhere. Radius is `0`.
- Never use `style={{...}}`. Only allowed exceptions:
  - `style={{ animationDelay: ... }}` for staggered animations.
  - Dynamic backgrounds computed at runtime (creator tone). Even then
    prefer a CSS custom property fed by inline `style`.

```ts
// utils/cn.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...values: ClassValue[]) => twMerge(clsx(values));
```

---

## 7. State layer

- Redux Toolkit only. Slices under `src/store/slices/`.
- Every action has an explicit `PayloadAction<T>` — no inferred `any`.
- Memoised selectors via `createSelector` in
  `src/store/selectors/<domain>Selectors.ts`.
- Never call `useSelector` inside a component. Wrap it in a hook. This
  is enforced by convention + code review.

---

## 8. Tests

- Vitest + `@testing-library/react`.
- Cover every slice reducer, selector, hook (with `renderHook`), util.
- One page-level smoke test per critical page (Dashboard, Campaign
  detail, Influencers) — render + assert visible key text.
- Snapshot tests are banned.

---

## 9. Accessibility

- All interactive elements are `<button>` or `<a>`. No clickable divs.
- `htmlFor` binds every `<label>` via `useId()`.
- `aria-current="page"` on the active nav item.
- Focus rings are Tailwind `focus-visible:ring-2 focus-visible:ring-accent`.

---

## 10. Non-negotiables

- No `useState` for anything a slice can hold.
- No `useSelector` / `useDispatch` in a component — always via a hook.
- No inline styles (except the two carve-outs above).
- No component over 200 lines.
- No `any`. No `@ts-ignore`. No `// eslint-disable`.
- No files outside their layer.
- No default exports.
- No hex colours in components. Only design-token classes.
- No hardcoded endpoints / storage keys / magic numbers outside
  `src/constants/` (§5.1).

---

## 11. Performance (React + Vite)

Adapted from Elanchezhiyan P — _Performance Optimizations in React with Vite.js_ (Medium, 2025-10-18). Applies to every page/organism we ship.

### 11.1 Vite build config

Vite uses Rollup for production. Tune it — smaller bundles, faster loads.

**Code-split via dynamic imports.** Every page-level component is `React.lazy`. No route ships in the initial bundle.

```ts
const About = React.lazy(() => import("./pages/About"));
```

**Vendor chunk splitting.** Isolate heavy libs so the app shell stays cacheable across releases.

```ts
// vite.config.ts
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom"],
          redux: ["@reduxjs/toolkit", "react-redux"],
        },
      },
    },
  },
});
```

### 11.2 Image & asset optimization

- `vite-plugin-image-optimizer` for raster compression.
- `vite-plugin-svgr` — SVG as React component (no `<img>` roundtrip).
- Prefer **WebP/AVIF** over PNG/JPEG.
- `loading="lazy"` on every below-the-fold `<img>` and `<iframe>` (Recent Work embeds already qualify).

### 11.3 Tree-shaking / dead-code elimination

Rollup tree-shakes automatically. Keep it working:

- Import named exports only.
  ```ts
  import { debounce } from "lodash-es"; // ✅
  // import _ from "lodash";              // ❌
  ```
- Prefer ESM libs (`lodash-es`, `date-fns`) over CJS. Do not add `moment`.

### 11.4 Reduce React re-renders

- `React.memo` for pure presentational atoms/molecules that take stable props.
- `useCallback` / `useMemo` for handlers and objects passed into memoized children.
- Stable keys on lists — never `key={idx}` when order can shift.
- Memoized selectors (`createSelector`) — already mandated in §7.

```tsx
const Button = React.memo(({ onClick, label }: ButtonProps) => (
  <button onClick={onClick}>{label}</button>
));
```

### 11.5 CSS & styling

- Tailwind v4 JIT is on by default via `@tailwindcss/vite` — no extra config.
- `build.cssCodeSplit: true` (Vite default) — keep it on.
- No hand-rolled CSS files outside `src/styles/globals.css`.

### 11.6 Prefetch / preload

Preload critical routes with `import.meta.glob`:

```ts
const modules = import.meta.glob("./pages/*.tsx", { eager: false });
```

Use for high-intent routes (`CampaignDetail`, `Shortlist`) — warm the chunk before the user clicks.

### 11.7 Caching & deployment

- `Cache-Control: max-age=31536000, immutable` on hashed assets.
- Ship via CDN (Vercel/Cloudflare) — no custom static host.
- PWA / Service Worker: only when offline is a product requirement, not for perf theatre.

### 11.8 Bundle analysis (required before every release)

```ts
import { visualizer } from "rollup-plugin-visualizer";

export default defineConfig({
  plugins: [react(), visualizer({ open: true })],
});
```

Run `npm run build` before shipping. Any chunk > 250 KB gzipped needs justification.

### 11.9 React 19 features

- **Concurrent rendering** — on by default (`createRoot`). Do not opt out.
- **`useTransition`** — for expensive dispatches (roster sort, big filter changes). Mandated in §4.
- **`useDeferredValue`** — search/filter inputs feeding heavy lists.
- **Server Components** — not now (SPA build). Revisit if we move to Next/Remix.

### Measure before optimizing

Lighthouse or WebPageTest against the deployed preview. Optimize the top offender only — no speculative refactors.
