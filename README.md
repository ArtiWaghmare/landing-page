# Jobzshala — Landing Page

A responsive, multilingual landing page built with **Next.js (App Router)** and **CSS Modules**, with all user-facing copy separated into per-language JSON dictionaries.

**Live demo:** _add your Vercel URL here_

---

## Running the project

```bash
npm install
npm run dev          # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint via `next lint` |
| `npm run check:content` | Verify every language file has the same key shape |

Requires Node 18.17+.

---

## Folder structure

```
app/
  layout.js               Root layout: font, metadata, LanguageProvider
  page.js                 Route entry — renders <LandingPage />
  globals.css             Design tokens + reset + shared layout primitives

components/
  LandingPage.jsx         Page composition; hands each section its content slice
  layout/
    Header.jsx            Sticky nav, mobile sheet, auth CTAs
    LanguageSwitcher.jsx  Accessible locale dropdown
    Footer.jsx            Link columns, newsletter, social
  sections/
    Hero.jsx              Headline, search bar, stat strip
    LogoStrip.jsx         "Trusted by" row
    Categories.jsx        Category grid
    FeaturedJobs.jsx      Job listing grid
    HowItWorks.jsx        3-step flow
    Features.jsx          Value-proposition grid
    Testimonials.jsx      Success stories
    CtaBanner.jsx         Closing conversion band
  cards/
    CategoryCard.jsx  JobCard.jsx  StepCard.jsx
    FeatureCard.jsx   TestimonialCard.jsx
  ui/
    Button.jsx            Single button primitive (variants + sizes)
    Icon.jsx              Inline SVG icon set
    Logo.jsx              Brand mark
    SectionHeading.jsx    Shared eyebrow/title/subtitle block

content/
  content.en.json         English copy
  content.hi.json         Hindi copy
  index.js                Dictionary registry + getContent(locale)

context/
  LanguageProvider.jsx    Locale state, persistence, <html lang> sync

scripts/
  check-content.mjs       Translation parity guard

public/logos/             Six optimised SVG company marks
```

Every component pairs with a co-located `*.module.css` file. Nothing renders copy it owns — sections receive their slice of the dictionary as a `content` prop, which keeps them reusable and testable in isolation.

---

## Content separation

There is **no hardcoded user-facing string anywhere in the components.** All copy — headings, buttons, `aria-label`s, input placeholders, job listings, footer links — lives in `content/content.<locale>.json`.

Data flow:

```
content.en.json ─┐
                 ├─→ content/index.js ─→ LanguageProvider ─→ LandingPage ─→ <Section content={...} />
content.hi.json ─┘
```

`LandingPage` reads the active dictionary once and passes each section only the branch it needs (`content.hero`, `content.jobs`, …). A section never imports a content file directly.

The only strings that stay in code are non-translatable identifiers: icon names, anchor targets, and the SVG asset filenames in `LogoStrip`.

---

## Language toggle approach

**Languages:** English (`en`) and Hindi (`hi`).

- `LanguageProvider` (`context/LanguageProvider.jsx`) holds the active locale in React state and exposes `{ locale, setLocale, locales, content }` through context.
- Switching locale swaps the entire dictionary object, so **one click re-renders every string on the page** — headings, buttons, labels, listings and all — not a subset.
- The choice is persisted to `localStorage` under `jobzshala.locale` and restored on the next visit.
- `document.documentElement.lang` is updated on every change so screen readers and search engines see the correct language.
- The server always renders the default locale, keeping the prerendered HTML deterministic; a saved preference is applied immediately after hydration.

**Adding a third language** takes two steps and touches no component:

1. Add `content/content.<code>.json` with the same key shape.
2. Register it in the `dictionaries` map in `content/index.js`.

The locale list in the dropdown, the `<html lang>` handling and the parity check all pick it up automatically. Run `npm run check:content` to confirm the new file has no missing or extra keys — it exits non-zero if the dictionaries drift apart.

---

## Performance

Production build: **~121 kB First Load JS**, page statically prerendered.

- **Zero UI dependencies.** Only `next`, `react`, `react-dom`. No component library, no icon package, no animation library, no CSS framework.
- **CSS Modules, co-located per component.** Only the CSS actually used by rendered components ships — there is no global utility sheet to purge.
- **No raster images.** Icons, the brand mark, the hero preview card and the company logos are all inline SVG or CSS. The LCP element is text, so there is no blocking image on the critical path and CLS is zero by construction.
- **The six company marks** are hand-written SVGs (~150 bytes each), served with `loading="lazy"`, `decoding="async"` and explicit `width`/`height`. They use a plain `<img>` rather than `next/image` deliberately: the optimiser cannot shrink an already-minimal SVG, so the wrapper would add work without saving bytes. `next.config.mjs` is configured with AVIF/WebP output for when real photography is added.
- **Self-hosted font.** `next/font` inlines and preloads a single Inter woff2 (latin subset) at build time with `display: swap` — no third-party request, no FOIT.
- **`removeConsole`** strips console output from the production bundle.
- Scroll and resize listeners are registered `{ passive: true }`, and all motion is disabled under `prefers-reduced-motion`.

---

## Responsiveness

Fluid type and spacing via `clamp()` throughout, with breakpoints at **1024px**, **980px** (nav collapses to a full-screen sheet), **860px**, **760px**, **680px**, **560px** and **400px**. Verified from 320px through to large desktop.

Grids reflow rather than shrink: categories go 4 → 3 → 2 → 1 columns, jobs 3 → 2 → 1, features 4 → 2 → 1. The hero switches to a centred single-column layout and drops its decorative panel below 768px, where it would otherwise crowd the search bar.

---

## Accessibility

- Semantic landmarks (`header` / `main` / `footer` / `nav` / `section`), with each section labelled via `aria-labelledby`.
- Skip-to-content link as the first focusable element.
- The language dropdown is a proper `listbox` with `aria-expanded` / `aria-selected`, and closes on outside click or `Escape`.
- Visible `:focus-visible` rings on every interactive element; icons are `aria-hidden` with text alternatives on icon-only buttons.
- Decorative hero panel is `aria-hidden` so it is not announced.

---

## Assumptions

Where the prototype left something open, I made a call and noted it here:

1. **Copy and listings are placeholder content.** Company names, job titles, salary bands and testimonials are invented sample data. They live entirely in the content files, so replacing them with real copy requires no code change.
2. **Forms are presentational.** The hero search and the newsletter form have no backend; both call `preventDefault()`. Wiring them up is a matter of adding a submit handler.
3. **Single page, anchor navigation.** Nav links and CTAs scroll to sections on this page rather than routing elsewhere, since only the landing page is in scope.
4. **Hindi numerals stay Latin.** `45 हज़ार+`, `₹18–26 लाख सालाना` — digits are kept in Latin script and units translated, which is the convention on Indian job portals.
5. **Locale is client-side, not routed.** No `/en` `/hi` URL segments, since the brief asked for a simple toggle. Moving to routed locales later would mean adding `app/[locale]/` and reading the segment in the provider — the dictionaries themselves would not change.
6. **Interaction detail** not specified in a static prototype — hover states, the sticky-header shadow, focus rings, the mobile menu — was designed to match the visual language of the rest of the page.

---

## Tech stack

Next.js 15 (App Router) · React 19 · CSS Modules · no other runtime dependencies.
