# pullis.io

Personal website and backend orchestration layer.

## Tech Stack

- **Framework**: Next.js 16 (App Router) with React 19
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4 via `@tailwindcss/postcss` + CSS custom properties
- **Package Manager**: pnpm (enforced via `preinstall` script)
- **Deployment**: Fly.io (Docker, `standalone` output mode)
- **Domain**: Cloudflare (DNS/CDN) → Fly.io

## Project Structure

```
app/
  theme/
    fonts.ts          # Press Start 2P pixel font (next/font/google)
    tokens.css        # CSS custom properties (colors, spacing, radii)
  lib/
    faro.ts            # Grafana Faro initialization (client module)
  components/
    faro-provider.tsx  # Mounts Faro instrumentation (client component)
    typewriter.tsx     # Reusable typewriter animation (client component)
    nav.tsx            # Nav bar — pill on desktop, stacked terminal list on mobile (server component)
    policy-layout.tsx  # Reusable layout for policy/legal pages (server component)
    footnote.tsx       # Reusable footnote link (server component)
  crafts/
    page.tsx          # Placeholder ("Coming soon.")
  contact/
    page.tsx          # Contact page (email, LinkedIn, GitHub, support)
  privacy/
    crafts-collector/
      page.tsx        # Crafts Collector privacy policy
  globals.css         # Base styles + component styles, imports tokens.css
  layout.tsx          # Root layout, applies pixel font
  page.tsx            # Home: "Hello." typewriter + nav + footnote
public/               # Static assets (favicon)
```

## Design System

- **Theme**: Minimal retro gaming / cyberpunk — green terminal text on black background
- **Font**: Press Start 2P (pixel/monospace) loaded via `next/font/google`, applied as CSS variable `--font-pixel`
- **Colors**: `--terminal-green: #00ff41`, `--bg: #0a0a0a`, `--nav-bg: #111`, always dark (no light mode)
- **Tokens**: Defined in `app/theme/tokens.css` as CSS custom properties
- **Nav**: Pill-shaped with semi-transparent dark bg, subtle green border + glow, inline in page flow (not fixed/floating). On mobile (≤768px), stacks vertically with `> ` terminal prompts instead of `|` separators, left-aligned.
- **Mobile responsive** (≤768px breakpoint): Nav stacks vertically, hero text shrinks and left-aligns, footnote switches from absolute to static positioning.
- **Policy pages**: Reusable `PolicyLayout` component wraps all legal/policy pages with consistent header, body (max-width 760px), and back-to-home footer. Sections use dark card style (`--section-bg`) with subtle green borders. Includes a nutrition-label component styled to match the terminal theme.
- **Contact page**: Uses `.policy-section` card style for contact cards (personal, support, GitHub). Centered layout with Nav at the bottom.
- **Footnotes**: Small dim text anchored to the bottom of a page, used for secondary links (e.g., privacy policies) that don't belong in the nav. Switches to static flow on mobile.

## Observability (Grafana Faro + OpenTelemetry)

Frontend RUM via Grafana Faro SDK, proxied through a Next.js API route to keep the Grafana Cloud API key server-side.

**Architecture**: Browser (Faro SDK) → Grafana Cloud Faro collector (direct, no proxy).

**Files**:
- `app/lib/faro.ts` — Client-side Faro initialization (web instrumentations + tracing)
- `app/components/faro-provider.tsx` — Client component mounted in root layout, calls `initFaro()` via `useEffect`

**Env vars** (all `NEXT_PUBLIC_`, inlined at build time):
- `NEXT_PUBLIC_FARO_APP_NAME` / `NEXT_PUBLIC_FARO_ENV` — App metadata
- `NEXT_PUBLIC_FARO_COLLECTOR_URL` — Grafana Cloud Faro collector endpoint

## Key Decisions

- **SSR by default**: All pages are server-rendered. Use `"use client"` only when needed (e.g., typewriter animation).
- **Nav placement**: Nav sits directly below the hero content (inline), not fixed to the viewport bottom — keeps layout centered and clean.
- **CSS over Tailwind for components**: Component styles (nav, hero, typewriter cursor) use plain CSS classes in `globals.css` rather than Tailwind utility classes, for readability with the design token system.
- **Accessibility**: `prefers-reduced-motion` disables cursor blink animation. Contrast ratio (~15:1 green on black) exceeds WCAG AAA. Pixel font may be hard to read for some users — consider a font toggle if long-form content is added later.
- **Privacy pages**: Served at `/privacy/<app-name>`. Not in the main nav — linked via a footnote on the home page. Use `PolicyLayout` for all future policy pages.
- **`output: "standalone"`** in `next.config.ts` for Docker/Fly.io deployment.
- **Caching**: `Cache-Control: public, max-age=60` and `CDN-Cache-Control: max-age=60` set on all routes via `next.config.ts` headers. Cloudflare respects `CDN-Cache-Control` for edge caching.
- **No monorepo**: Single package, no workspace config.
- **API routes**: Use `app/api/` directory for backend orchestration endpoints.
- **Region**: `ewr` (US East) on Fly.io, matching `craft-buddy-backend`.

## Deployment

- Docker multi-stage build (`Dockerfile`)
- `fly deploy` from repo root
- Fly.io config in `fly.toml`

## Development

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # Production build
pnpm lint       # ESLint
```

## Related Projects

- `../craft-buddy-backend` — Rust backend also on Fly.io (same region)

## Conventions

- Prefer server components; mark client components explicitly with `"use client"`
- Keep pages thin; extract logic into `lib/` or `components/` as the app grows
- Use `@/*` path alias for imports (configured in `tsconfig.json`)
