# Typography

- Both heading and body font stacks prioritize locally installed Century Gothic, with Jost as the web fallback; do not label the fallback as Century Gothic.
- Jost is self-hosted from public/fonts with its full layout features, and the body enables ss01, because the brand requires a single-storey "a" and Google Fonts strips that alternate.
- Keep font weights centralized in Tailwind: light body text (300), normal controls (400), semibold headings (600), and bold prominent figures (700), so emphasis is consistent across pages.
- Use shared page-hero top spacing and page-hero-label height with the same gap before public-page H1s, so navigation never shifts the title's starting position.

# Home visual trials

- Keep homepage visual experiments scoped to its section components, so shared navigation and other pages retain their approved design.
- Scope scroll connections to `.home-flow` in Inicio, using one cleaned-up IntersectionObserver and reduced-motion CSS; keep content visible and native scrolling intact.