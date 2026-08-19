# Jobzshala — GCC Workforce Landing Page

A responsive, multilingual landing page built with **Next.js (App Router)** and **CSS Modules**, converted from the Jobzshala Figma prototype. All user-facing copy is separated into per-language JSON dictionaries with an in-page language toggle.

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
    Header.jsx            Sticky nav, mobile sheet, EN/HI switcher, amber CTA
    LanguageSwitcher.jsx  Accessible locale dropdown
    Footer.jsx            Link columns, newsletter, social
  sections/
    Hero.jsx              Badge, two-tone headline, dual CTAs, capability chips
    TrustSection.jsx      Industries, GCC countries, 5-up stat bar, compliance
    Challenge.jsx         The four workforce gaps
    Solutions.jsx         Source → Verify → Deploy → Manage
    Features.jsx          Value-proposition grid
    Testimonials.jsx      Client outcomes
    CtaBanner.jsx         Closing conversion band
  cards/
    FeatureCard.jsx  StepCard.jsx  TestimonialCard.jsx
  ui/
    Button.jsx            Single button primitive (variants + sizes)
    Icon.jsx              Inline SVG icon set
    Logo.jsx              Two-tone brand lockup
    SectionHeading.jsx    Shared eyebrow/title/subtitle block

content/
  content.en.json         English copy
  content.hi.json         Hindi copy
  index.js                Dictionary registry + getContent(locale)

context/
  LanguageProvider.jsx    Locale state, persistence, <html lang> sync

scripts/
  check-content.mjs       Translation parity guard
```

Every component pairs with a co-located `*.module.css` file. Sections receive their slice of the dictionary as a `content` prop and never import a content file directly, which keeps them reusable and testable in isolation.

---

## Content separation

There is **no hardcoded user-facing string anywhere in the components.** All copy — headings, buttons, `aria-label`s, input placeholders, country names, stat labels, footer links — lives in `content/content.<locale>.json`.

```
content.en.json ─┐
                 ├─→ content/index.js ─→ LanguageProvider ─→ LandingPage ─→ <Section content={...} />
content.hi.json ─┘
```

`LandingPage` reads the active dictionary once and passes each section only the branch it needs (`content.hero`, `content.trust`, …).

The only strings that stay in code are non-translatable identifiers: icon names, anchor targets, and the hero asset path.

---

## Language toggle approach

**Languages:** English (`en`) and Hindi (`hi`).

- `LanguageProvider` holds the active locale in React state and exposes `{ locale, setLocale, locales, content }` through context.
- Switching locale swaps the entire dictionary object, so **one click re-renders every string on the page** — not a subset.
- The choice is persisted to `localStorage` under `jobzshala.locale` and restored on the next visit.
- `document.documentElement.lang` is updated on every change so screen readers and search engines see the correct language.
- The server always renders the default locale, keeping the prerendered HTML deterministic; a saved preference is applied immediately after hydration.

**Adding a third language** takes two steps and touches no component:

1. Add `content/content.<code>.json` with the same key shape.
2. Register it in the `dictionaries` map in `content/index.js`.

The dropdown, the `<html lang>` handling and the parity check all pick it up automatically. `npm run check:content` exits non-zero if the dictionaries ever drift apart — the failure mode that otherwise ships silently as an `undefined` string.

Note that the logo splits `jobz` / `shala` for its two-tone treatment. That split is a styling concern in `Logo.jsx`, not markup in the content files, so `brand` stays a single translatable string and non-Latin scripts render whole.

---

## Performance

Production build: **~125 kB First Load JS**, page statically prerendered.

- **Zero UI dependencies.** Only `next`, `react`, `react-dom`. No component library, no icon package, no animation library, no CSS framework.
- **CSS Modules, co-located per component.** Only the CSS used by rendered components ships; there is no global utility sheet to purge.
- **Icons are inline SVG** rather than an icon font or package — no extra request, no unused glyphs.
- **The hero image is the only raster asset.** It runs through `next/image` with `priority` (it is the LCP element, so it must not be lazy-loaded), `sizes="100vw"` and `quality={82}`, so Next serves AVIF/WebP at the width the viewport actually needs instead of the full-resolution original.
- **The rest of the hero scene is CSS** — gradient sky, SVG skyline silhouette and lightning as inline data URIs, all zero-request.
- **Self-hosted font.** `next/font` inlines and preloads a single Inter woff2 (latin subset) at build time with `display: swap` — no third-party request, no FOIT.
- **`removeConsole`** strips console output from the production bundle.
- Scroll listeners are registered `{ passive: true }`, and all motion is disabled under `prefers-reduced-motion`.

---

## Responsiveness

Fluid type and spacing via `clamp()` throughout, with breakpoints at **1080px** (nav collapses to a full-screen sheet), **1024px**, **900px**, **560px** and **520px**. Verified from 320px through to large desktop.

Grids reflow rather than shrink: the stat bar goes 5 → 3 → 2 columns, solutions 4 → 2 → 1, challenge and features 4 → 2 → 1. The hero switches from text-beside-artwork to text-over-artwork at 900px, where the veil gradient rotates vertical and the image crop shifts to keep faces in frame.

---

## Accessibility

- Semantic landmarks (`header` / `main` / `footer` / `nav` / `section`), each section labelled via `aria-labelledby`.
- Skip-to-content link as the first focusable element.
- The language dropdown is a proper `listbox` with `aria-expanded` / `aria-selected`, closing on outside click or `Escape`.
- Visible `:focus-visible` rings on every interactive element.
- The hero artwork is decorative (the headline carries the meaning), so it is `aria-hidden` with an empty `alt`.

---

## Assumptions

Where the prototype left something open, I made a call and noted it here:

1. **Sections below the fold are placeholder content.** The prototype was available to me only down to the "Workforce Challenge Across GCC" heading. The Challenge, Solutions, Features, Testimonials and CTA sections are written to fit the product but are **not** transcribed from the design. They live entirely in the content files, so replacing them requires no code change.
2. **The hero artwork is referenced but not committed.** `Hero.jsx` points at `/hero-workforce.png`. Drop the export from Figma at that path and it appears; until then the CSS gradient scene shows through as a fallback. Nothing breaks in its absence.
3. **The logo is reconstructed in CSS, not the original asset.** In the prototype it is a 183×37 raster (`Jobzshala (1).png`). Exporting that at 3x and swapping it into `Logo.jsx` would be closer to the source.
4. **Exact colour and spacing values are approximated** from the prototype rather than read off the Figma inspector. They are centralised as custom properties in `globals.css`, so correcting them is a token edit, not a component rewrite.
5. **Forms are presentational.** The newsletter form has no backend and calls `preventDefault()`.
6. **Single page, anchor navigation.** Nav links and CTAs scroll to sections rather than routing elsewhere, since only the landing page is in scope. *For Employers* carries a caret in the design implying a mega-menu; the caret is rendered but the menu is not built.
7. **Hindi over Arabic.** The brief asked for a language the author is comfortable with, so Hindi. For a GCC product Arabic would be the natural choice, and the CSS uses logical properties throughout (`inset-inline-start`, `margin-inline`, `border-inline-start`) so an RTL locale would largely work already.
8. **Numerals stay Latin in Hindi**, with units translated — the convention on Indian portals.

---

## Tech stack

Next.js 15 (App Router) · React 19 · CSS Modules · no other runtime dependencies.
