---
phase: 4
plan: 1
wave: 2
depends_on: [3.1]
files_modified:
  - src/App.jsx
  - css/style.css
autonomous: true
user_setup: []

must_haves:
  truths:
    - "Hero has an animated mesh gradient background with subtle ambient motion"
    - "Hero text uses staggered reveal animation on load"
    - "Floating geometric shapes animate behind hero content"
    - "Stat counters animate from 0 to target value on scroll"
    - "Header uses glass effect with scroll-aware background opacity"
    - "Nav links have animated underline on hover"
    - "Pincode checker is styled with the new design system"
  artifacts:
    - "Hero section in src/App.jsx uses useScrollReveal and useCountUp hooks"
    - "Header uses onScroll listener for opacity transition"
    - "css/style.css has updated .hero, header, .nav-row, .stat styles"
---

# Plan 4.1: Hero & Navigation Transformation

<objective>
Rebuild the Hero and Header sections into visually stunning, animated components. The hero should feel alive with an animated gradient background, floating geometric shapes, and staggered text reveals. The header should be a premium glass navbar that reacts to scroll position.

Purpose: Hero is the first impression — it must wow instantly.
Output: Transformed Hero and Header in App.jsx + updated CSS styles
</objective>

<context>
Load for context:
- .gsd/SPEC.md
- src/App.jsx (Header and Hero components, lines 37-133)
- css/style.css (header and hero styles, lines 69-128)
- src/hooks/useScrollReveal.js
</context>

<tasks>

<task type="auto">
  <name>Rebuild Header with glass effect and scroll awareness</name>
  <files>src/App.jsx, css/style.css</files>
  <action>
    **In App.jsx — Header component:**
    - Add a `scrolled` state using useState + useEffect with scroll listener
    - When scrollY > 20, add class `header-scrolled` to the header element
    - Update brand-mark to use the new accent gradient background
    - Nav links: add `nav-link` class with animated underline pseudo-element
    - Theme toggle: style with glass background
    - CTA button: use gradient accent with glow shadow on hover
    
    **In css/style.css — Header styles:**
    ```css
    header {
      position: fixed; top: 0; left: 0; right: 0; z-index: 100;
      background: transparent;
      backdrop-filter: var(--glass-blur);
      -webkit-backdrop-filter: var(--glass-blur);
      border-bottom: 1px solid transparent;
      transition: background var(--duration-normal) var(--ease-out),
                  border-color var(--duration-normal) var(--ease-out),
                  box-shadow var(--duration-normal) var(--ease-out);
    }
    header.header-scrolled {
      background: var(--glass-bg);
      border-bottom: 1px solid var(--border);
      box-shadow: var(--shadow-lg);
    }
    ```
    - Nav links with animated underline:
    ```css
    .nav-link { position: relative; }
    .nav-link::after {
      content: ''; position: absolute; bottom: -2px; left: 0;
      width: 0; height: 2px;
      background: var(--gradient-accent);
      transition: width var(--duration-normal) var(--ease-out);
    }
    .nav-link:hover::after { width: 100%; }
    ```
    - Brand mark with gradient border and subtle glow
    - CTA with gradient background, glow on hover, scale transform

    AVOID: Using `position: sticky` — use `position: fixed` with body padding-top to prevent content jump.
    AVOID: Adding scroll listener without cleanup in useEffect return.
  </action>
  <verify>Scroll the page — header transitions from transparent to glass. Nav links show animated underline on hover. CTA glows on hover.</verify>
  <done>Header is fixed, glass-effect, scroll-aware with smooth transitions. Nav links have animated underlines. CTA has gradient glow.</done>
</task>

<task type="auto">
  <name>Transform Hero with animated gradient, floating shapes, and staggered reveals</name>
  <files>src/App.jsx, css/style.css</files>
  <action>
    **In App.jsx — Hero component:**
    - Add a `<div className="hero-bg">` behind the hero content with:
      - `<div className="hero-gradient" />` — animated mesh gradient
      - `<div className="hero-shapes">` containing 5-6 `<div className="floating-shape shape-N" />` elements (geometric shapes: circles, rounded squares, hexagons via CSS)
      - `<div className="hero-grid-pattern" />` — subtle dot grid pattern
    - Wrap hero text elements in staggered reveal:
      - `.job-tag` gets class `hero-reveal delay-1`
      - `h1` gets class `hero-reveal delay-2`
      - `.hero-sub` gets class `hero-reveal delay-3`
      - `.hero-cta` gets class `hero-reveal delay-4`
      - `.pin-check` gets class `hero-reveal delay-5`
    - Use useCountUp hook for stat numbers (48000, 75, 6)
    - Add a subtle gradient divider at the bottom of the hero instead of a hard border

    **In css/style.css — Hero styles:**
    ```css
    .hero {
      position: relative; overflow: hidden;
      padding: 140px 0 100px; /* extra top for fixed header */
      min-height: 100vh;
      display: flex; align-items: center;
    }
    .hero-bg {
      position: absolute; inset: 0; z-index: 0;
      overflow: hidden;
    }
    .hero-gradient {
      position: absolute; inset: 0;
      background: radial-gradient(ellipse 80% 50% at 50% -20%, rgba(99,102,241,0.15) 0%, transparent 50%),
                  radial-gradient(ellipse 60% 40% at 80% 50%, rgba(139,92,246,0.1) 0%, transparent 50%),
                  radial-gradient(ellipse 50% 50% at 20% 80%, rgba(236,72,153,0.08) 0%, transparent 50%);
      animation: hero-gradient-shift 8s ease-in-out infinite alternate;
    }
    @keyframes hero-gradient-shift {
      0% { opacity: 0.7; transform: scale(1) rotate(0deg); }
      100% { opacity: 1; transform: scale(1.1) rotate(2deg); }
    }
    ```
    - Floating shapes: position absolute, use border-radius + gradient fills, animate with `float` keyframe at different durations/delays
    - Grid pattern: repeating dot pattern using radial-gradient, very low opacity (0.03-0.05)
    - Hero text reveal animation:
    ```css
    .hero-reveal {
      opacity: 0; transform: translateY(30px);
      animation: fadeInUp 0.8s var(--ease-out) forwards;
    }
    .delay-1 { animation-delay: 0.1s; }
    .delay-2 { animation-delay: 0.25s; }
    /* ...etc */
    ```
    - Stats: use gradient text for numbers, subtle separator lines with gradient
    - Pincode checker: glass background, accent border on focus, glow effect
    - Bottom gradient divider replacing hard border-bottom

    AVOID: Using large PNGs or SVGs for background effects — use pure CSS gradients and shapes for performance.
    AVOID: More than 6 floating shapes — too many will hurt mobile performance.
  </action>
  <verify>Page loads with staggered text reveals. Gradient background subtly animates. Floating shapes drift. Stats counter animate on scroll. Pincode checker has premium styling. No layout shift on load.</verify>
  <done>Hero has animated mesh gradient, 5-6 floating shapes, staggered text reveals, counter animations for stats, glass pincode checker, gradient bottom divider. No CLS.</done>
</task>

</tasks>

<verification>
After all tasks, verify:
- [ ] Header is fixed with glass effect, transitions on scroll
- [ ] Nav links have animated underline hover effect
- [ ] Hero background has animated gradient + floating shapes + dot grid
- [ ] Hero text animates in with staggered delays on page load
- [ ] Stat counters animate from 0 to target values
- [ ] Pincode checker uses glass styling with accent focus
- [ ] No layout shift, no jank on scroll
- [ ] `npm run build` succeeds
</verification>

<success_criteria>
- [ ] All tasks verified
- [ ] Must-haves confirmed
- [ ] Hero creates a strong first impression with premium feel
</success_criteria>
