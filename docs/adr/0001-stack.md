# 0001. Stack: Vite, React, Tailwind, GSAP, three.js

**Status:** accepted · 18-12-2026

**Context.** The concept is a static, motion-heavy marketing site with one 3D object and a simulated app. It needs a fast dev loop and no server.

**Decision.** Vite and React 19 with TypeScript, Tailwind 4 for styling, GSAP (ScrollTrigger, Flip, SplitText) and Lenis for motion, React Three Fiber for the card, React Router for routes.

**Consequences.** One build output that any static host serves. GSAP and three.js are the heaviest dependencies; three.js is isolated in a lazy chunk (see 0005).
