# Architecture

A static single-page app built with Vite. There is no backend: content, rates and card data are constants in the repository, taken from bancobai.ao on 18-12-2026.

## Layers

```
pages/        route components: compose sections, no logic of their own
  └─ components/   presentational UI, grouped by area
       └─ viewmodels/  state and behaviour for a page or widget (React hooks)
            └─ services/   pure functions: formatting, conversion, preloading
                 └─ constants/  data and copy (pt / en)
types/        shared types and interfaces (type and interface in separate files)
scene/        three.js code, only reached through a lazy import
```

- **Copy.** All interface text lives in `constants/copy/pt.ts`, and `en.ts` follows the same shape. The `Copy` type is derived from the Portuguese file, so a missing English key is a type error.
- **Locale.** `LocaleContext` provides the copy, `path()` for locale-aware links and `switchPath()` for the language switch. English routes live under `/en`.
- **Device tier.** `services/deviceTier.ts` decides `full` or `lite` from `saveData`, connection type, memory, cores, WebGL support, `?lite` and a footer toggle. Lite never imports three.js.

## Rendering the card

`scene/cardPainter.ts` paints the card face and back on a 2D canvas: gradient, motif, chip, contactless mark, number, labels. Three things use that canvas:

1. `CardScene` (React Three Fiber) as the texture of a rounded box. The material is per finish (gloss, matte, metallic, pearl) and the reflections come from Environment light formers that rotate with the pointer.
2. `CssCard` for lite mode: the same canvas as an image, with CSS 3D transforms.
3. `CardThumb`: cached data URLs for lists, the picker and header previews.

`CardScene` sits in a separate chunk, preloaded by `services/scenePreload.ts` while the opening sequence runs.

## Motion

- **Smooth scroll:** Lenis, driven by the GSAP ticker so ScrollTrigger stays in sync. It is disabled in lite mode and under reduced motion.
- **Reveals:** `RevealText` (SplitText lines) and `RevealGroup` use `fromTo` with `overwrite` so React StrictMode re-runs never freeze a half-finished tween.
- **Hero entrance:** it waits for `services/introGate.ts`. The timeline is built after the intro, outside the GSAP context, so it is given element references, not selector strings.
- **Pinned sections:** the cards showcase and the BAI Directo flow write scroll progress to a ref that the scene or the screens read without re-rendering React.
- **Page changes:** View Transitions through `Link viewTransition`.
- **Illustrations:** each scene builds a looping GSAP timeline that only plays while it is on screen. Under reduced motion it shows its final state.

## Page shell

`AppLayout` holds the concept strip, the header, the opening sequence, `<main>` and the footer. It stays mounted across route changes, so the opening plays on full loads only. Concept notices use a native `<dialog>`.

## Deployment

The `dist/` output is served by Vercel. `vercel.json` rewrites every route to `index.html` (static files are served first) and adds `X-Robots-Tag: noindex, nofollow` to every response. `index.html` also has `<meta name="robots" content="noindex, nofollow">` and `public/robots.txt` disallows everything.
