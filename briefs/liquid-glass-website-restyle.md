# ClassLoop website → Liquid Glass restyle (local preview only)

## Absolute constraints
- Work ONLY under `/workspace/classloop-website-liquid-glass/` (and write preview evidence to `/workspace/classloop-website-liquid-glass-preview/`).
- Do NOT push, merge, deploy, open a PR, or change GitHub Pages / CNAME remote publishing.
- Do NOT modify `/workspace/liquid-glass-ref/`, `/workspace/classloop-review/`, iCloud, or `/workspace/classloop-liquid-glass-prototype/`.
- Keep all existing ClassLoop website content, copy, links, languages (zh-CN root, en/, zh-Hant/), assets, and CNAME file. Visual/motion restyle only.
- Branch is already `liquid-glass-preview` based on commit 38943559a05507be482dae8c8be8a9cbbbd79113.

## Goal
Make the ClassLoop official website look and animate like Liquid Glass UI (https://liquidglass.onemorethink.dev / local ref `/workspace/liquid-glass-ref/repo`). Prefer adapting the real MIT reference implementation (WebGL2 glass) over a weak CSS imitation.

## Recommended approach
Build a Vite + React 19 + Tailwind CSS v4 app in this repo that serves the ClassLoop pages with real Liquid Glass components.

1. Scaffold Vite React-TS (or keep dual: static originals + `preview-app/`). Prefer putting the runnable preview at repo root or `preview-app/` so `npm/pnpm run dev` works.
2. Copy `/workspace/liquid-glass-ref/repo/src/components/liquid-glass/` into the app as `src/components/liquid-glass/` (verbatim; MIT).
3. Install deps the components need: react 19, tailwind v4, `@ui-sdk/core` and `@ui-sdk/react` (0.1.0-beta.13 per reference package.json), plus whatever shadcn/utils the glass files import (`clsx`, `tailwind-merge`, `@/lib/utils`, etc.). Match reference `package.json` / imports.
4. Include MIT copyright notice: copy LICENSE text from `/workspace/liquid-glass-ref/repo/LICENSE` into e.g. `THIRD_PARTY_LIQUID_GLASS_UI_LICENSE` (or NOTICE) and mention Bilal Abdullah Gürşen / Liquid Glass UI in the footer or a credits line without replacing ClassLoop ©.
5. Port pages:
   - Home: zh-CN `index.html` content → React page; also en and zh-Hant equivalents.
   - Support / privacy / terms for all locales.
   - Keep language switcher behavior (see `language.js`).
   - Keep assets under `assets/` or public/.
6. Apply glass to real controls:
   - Nav links / download CTA → GlassButton (asChild for anchors) or GlassButtonGroup
   - Hero download buttons → GlassButton (tinted + clear)
   - Language select → GlassSelect or GlassMenu growing from button
   - Feature cards / billing cards / curve card → GlassCard
   - Plans table area can sit on frosted glass panel
   - Footer nav as glass buttons or links
7. Implement / enable these animations via the real components (do not invent different numbers):
   - Press scale ~1.08 + spring rebound
   - Press white light, fades ~0.42s after release
   - Hold+drag pull/stretch gel rebound
   - Adjacent button cohesion/merge when close
   - Menu grows from button; list swells with stretch neck (GlassMenu / GlassSelect / GlassDropdownMenu)
   - Text swap blur letter-by-letter (GlassSwap on label changes, e.g. language or a demo toggle)
   - Mouse hover: swell, droplet wobble, edge highlight follows mouse
   - Edge refraction, dispersion, edge highlight (WebGL engine)
   - prefers-reduced-motion: stop springs; prefers-reduced-transparency: opaque fallback (engine/CSS already; ensure site respects)
8. Background: liquid glass needs patterned/colored backdrop (pure flat panels look like grey pills). Keep ClassLoop charcoal/warm paper palette but enrich hero/stage gradients so refraction is visible.
9. Preserve `home.js` memory-curve canvas behavior somehow (port to React useEffect).

## Deliverables in-repo
- Runnable local preview (`pnpm dev` or `npm run dev`)
- MIT notice file for Liquid Glass UI
- Short README-PREVIEW.md explaining how to run locally and that nothing was pushed
- Do not commit secrets; node_modules should be gitignored

## After code is done
Leave the app ready to serve. Parent agent will capture screenshots.
