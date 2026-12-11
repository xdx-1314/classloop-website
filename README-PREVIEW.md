# ClassLoop Website — Liquid Glass UI Local Preview

This repository branch (`liquid-glass-preview`) contains a **local-only** Vite + React 19 + Tailwind CSS v4 restyle of the ClassLoop official website using the authentic WebGL2 **Liquid Glass UI** components (MIT License, Copyright © 2026 Bilal Abdullah Gürşen).

> **Local preview only — nothing was pushed, merged, or deployed.**
> All original static ClassLoop files (`index.html`, `en/`, `zh-Hant/`, `support/`, `privacy/`, `terms/`, `assets/`, `CNAME`, `home.js`, `language.js`, and CSS stylesheets) remain intact at the repository root, and no remote GitHub Pages / CNAME publishing settings were touched.

## Running Locally

From `/workspace/classloop-website-liquid-glass`:

```bash
# Install dependencies (for preview-app)
pnpm run install:preview

# Start the local Vite dev server (http://127.0.0.1:5173)
pnpm dev

# Typecheck and build production bundle into preview-app/dist
pnpm build

# Preview the production build locally
pnpm preview
```

*(You can also run `pnpm dev`, `pnpm build`, or `npm run dev` directly inside `preview-app/`.)*

## Locales & Routes Preserved

All existing ClassLoop pages, copy, App Store / EULA / mailto links, assets, and `language.js` behaviors are preserved across all three locales:

- **Simplified Chinese (`zh-CN`)**: `/?lang=zh-CN` (or `/` when browser language is `zh-CN`), `/support/?lang=zh-CN`, `/privacy/?lang=zh-CN`, `/terms/?lang=zh-CN`
- **Traditional Chinese (`zh-Hant`)**: `/zh-Hant/`, `/zh-Hant/support/`, `/zh-Hant/privacy/`, `/zh-Hant/terms/`
- **English (`en`)**: `/en/`, `/en/support/`, `/en/privacy/`, `/en/terms/`

*(Just like original `language.js`, visiting `/` in `auto` mode detects `navigator.languages` and `localStorage['classloop-language']`; appending `?lang=zh-CN`, `?lang=zh-Hant`, `?lang=en`, or `?lang=auto` explicitly selects the language mode.)*

## Real WebGL2 Liquid Glass Components & Physics

Copied verbatim from `src/components/liquid-glass/` (MIT) and powered by `@ui-sdk/core` + `@ui-sdk/react` (`0.1.0-beta.13`):

- **Navigation & Footer (`GlassButtonGroup`, `GlassButton`)**: Floating WebGL2 clear and tinted glass pills with bezel refraction, chromatic dispersion, cursor-tracking rim highlights, out-of-phase hover droplet wobble, `~1.08` press scale + spring rebound, white press inner glow (`0.42s` release fade), and hold-and-drag gel pull/stretch rebound.
- **Hero Download CTAs (`GlassButton` tinted + clear)**: Set at `8px` spacing so pressing or pulling one button toward its neighbor triggers **adjacent liquid cohesion/merge** (`COHESION` smooth SDF union).
- **Language Switcher (`GlassDropdownMenu`)**: Menu list grows out of the trigger button and swells on a liquid stretch neck that thins and snaps, closing via the reverse motion.
- **Letter-by-Letter Blur Swaps (`GlassSwap`)**: Switching languages or toggling between Monthly / Annual / Lifetime Pro plans (`GlassTabs` travelling magnifying lens) animates changing button & nav labels letter-by-letter out of blur.
- **Cards & Panels (`GlassCard`)**: Ebbinghaus forgetting-curve card (with the ported `MemoryCurveCanvas`), review workflow showcase, daily study tool cards, Pro comparison table, billing option cards, and Support / Privacy / Terms documents.
- **Accessibility**: Respects `prefers-reduced-motion: reduce` (disables spring oscillations and entrance/scroll-reveal motion) and `prefers-reduced-transparency: reduce` (falls back to high-contrast opaque ClassLoop surfaces).

## Third-Party License Notice

- See [`THIRD_PARTY_LIQUID_GLASS_UI_LICENSE`](./THIRD_PARTY_LIQUID_GLASS_UI_LICENSE) for the full MIT License of **Liquid Glass UI** (`Copyright (c) 2026 Bilal Abdullah Gürşen`), also credited in the site footer alongside `© 2026 课灵 ClassLoop`.
