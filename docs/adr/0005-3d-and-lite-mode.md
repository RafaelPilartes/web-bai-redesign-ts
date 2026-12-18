# 0005. 3D as progressive enhancement

**Status:** accepted · 18-12-2026

**Context.** Many visitors use mid-range phones on mobile data. The current site already ships about 4.7 MB of JavaScript per page.

**Decision.** The WebGL card lives in a lazy chunk, loaded only on the `full` tier and preloaded during the opening. The `lite` tier (`saveData`, 2G, low memory or cores, no WebGL, `?lite`, or the footer toggle) uses a CSS 3D card painted from the same canvas. Reduced motion removes smooth scroll, pins and spins.

**Consequences.** Two card renderers to keep in step, both fed by the same painter.
