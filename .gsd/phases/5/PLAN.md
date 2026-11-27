---
phase: 5
plan: 1
wave: 2
depends_on: [3.1]
files_modified:
  - src/components/Services.jsx
  - src/components/AIDiagnoser.jsx
  - css/style.css
autonomous: true
user_setup: []

must_haves:
  truths:
    - "Service cards have 3D perspective tilt effect on hover"
    - "Service cards have animated gradient border glow on hover"
    - "Service icons have animated background gradient"
    - "Category tab filter transitions are smooth (no layout jump)"
    - "AI Diagnoser has pulsing neural orb animation in idle state"
    - "AI Diagnoser output zone has glowing border and shimmer effect"
    - "AI result text appears with a typing/reveal animation"
    - "Both sections use scroll reveal for entrance animations"
  artifacts:
    - "src/components/Services.jsx uses useScrollReveal hooks"
    - "src/components/AIDiagnoser.jsx has animated orb + enhanced output"
    - "css/style.css has updated .service-card, .ai-diagnoser styles"
---

# Plan 5.1: Services & AI Diagnoser Redesign

<objective>
Upgrade service cards with 3D tilt, glow borders, and smooth filtering. Transform the AI Diagnoser into a visually impressive component with a pulsing neural orb, glowing output zone, and result reveal animation.

Purpose: These are the core value-proposition sections — they must feel cutting-edge.
Output: Rebuilt Services.jsx, AIDiagnoser.jsx + updated CSS
</objective>

<context>
Load for context:
- .gsd/SPEC.md
- src/components/Services.jsx
- src/components/AIDiagnoser.jsx
- src/data/content.js (SERVICES data)
- css/style.css (service-card, ai-diagnoser styles)
- src/hooks/useScrollReveal.js
</context>

<tasks>

<task type="auto">
  <name>Upgrade service cards with 3D tilt and glow effects</name>
  <files>src/components/Services.jsx, css/style.css</files>
  <action>
    **In Services.jsx:**
    - Use useScrollRevealAll hook on the service grid container
    - Add `scroll-reveal` class with stagger delays to each service card
    - Add onMouseMove/onMouseLeave handlers for 3D tilt effect:
      ```jsx
      const handleTilt = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        e.currentTarget.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(10px)`;
      };
      const handleTiltReset = (e) => {
        e.currentTarget.style.transform = '';
      };
      ```
    - Tab buttons: update to pill style with gradient active state
    - Add smooth opacity/transform transition when filtering categories (wrap filtered items in a CSS transition group)
    
    **In css/style.css:**
    - Service card with glassmorphism:
    ```css
    .service-card {
      background: var(--glass-bg);
      border: 1px solid var(--border);
      border-radius: var(--radius-xl);
      padding: 28px 24px;
      transition: transform 0.4s var(--ease-out), box-shadow 0.4s var(--ease-out), border-color 0.4s var(--ease-out);
      will-change: transform;
      position: relative;
      overflow: hidden;
    }
    .service-card::before {
      content: ''; position: absolute; inset: 0;
      background: var(--gradient-card);
      opacity: 0; transition: opacity 0.4s var(--ease-out);
      border-radius: inherit;
    }
    .service-card:hover::before { opacity: 1; }
    .service-card:hover {
      border-color: var(--border-hover);
      box-shadow: var(--shadow-xl), var(--shadow-glow-sm);
    }
    ```
    - Service icon with animated gradient:
    ```css
    .service-icon {
      width: 52px; height: 52px;
      background: var(--gradient-accent);
      border-radius: var(--radius-md);
      display: flex; align-items: center; justify-content: center;
      box-shadow: var(--shadow-glow-sm);
      transition: transform 0.3s var(--ease-spring);
    }
    .service-card:hover .service-icon { transform: scale(1.1) rotate(-5deg); }
    .service-icon svg { color: white; }
    ```
    - Tab buttons:
    ```css
    .tab-btn {
      background: var(--glass-bg); border: 1px solid var(--border);
      border-radius: var(--radius-full); padding: 10px 20px;
      color: var(--ink-soft); transition: all 0.3s var(--ease-out);
    }
    .tab-btn[aria-pressed="true"] {
      background: var(--gradient-accent); border-color: transparent;
      color: white; box-shadow: var(--shadow-glow-sm);
    }
    ```
    - Service tag with accent color
    
    AVOID: Using JavaScript animation libraries — pure CSS + inline style for tilt is sufficient.
    AVOID: Applying tilt on touch devices — add a media query check `@media (hover: hover)` or check for touch support.
  </action>
  <verify>Hover over cards — 3D tilt follows cursor, glow border appears. Switch tabs — smooth transition. Cards animate in on scroll. Icons scale/rotate on hover.</verify>
  <done>Service cards have 3D perspective tilt, gradient glow on hover, animated icons, glass styling. Tabs use pill gradient active state. Scroll reveal works with stagger.</done>
</task>

<task type="auto">
  <name>Transform AI Diagnoser with neural orb and enhanced output</name>
  <files>src/components/AIDiagnoser.jsx, css/style.css</files>
  <action>
    **In AIDiagnoser.jsx:**
    - Use useScrollReveal hook on the section
    - Replace the idle state Bot icon with an animated neural orb:
      ```jsx
      <div className="neural-orb">
        <div className="orb-ring ring-1" />
        <div className="orb-ring ring-2" />
        <div className="orb-ring ring-3" />
        <div className="orb-core" />
      </div>
      ```
    - When status is 'thinking', add `orb-active` class to speed up orb animation
    - For the result, add a simple staggered reveal: pill fades in, then price, then description, then metadata
    - Style the textarea with glass bg and accent focus border
    - The "Run AI Diagnostics" button should pulse subtly with a glow when enabled
    
    **In css/style.css:**
    - AI Diagnoser container with glass + gradient border:
    ```css
    .ai-diagnoser {
      background: var(--glass-bg);
      border: 1px solid var(--border);
      border-radius: var(--radius-2xl);
      box-shadow: var(--shadow-xl);
      position: relative;
      overflow: hidden;
    }
    .ai-diagnoser::before {
      content: ''; position: absolute; inset: -1px;
      background: var(--gradient-border);
      border-radius: inherit; z-index: -1;
      mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
      mask-composite: exclude; -webkit-mask-composite: xor;
      padding: 1px;
    }
    ```
    - Neural orb:
    ```css
    .neural-orb {
      width: 120px; height: 120px;
      position: relative; margin: 0 auto;
    }
    .orb-core {
      position: absolute; inset: 30%;
      background: var(--gradient-accent);
      border-radius: 50%;
      box-shadow: var(--shadow-glow);
      animation: pulse-glow 3s ease-in-out infinite;
    }
    .orb-ring {
      position: absolute; inset: 0;
      border: 1px solid var(--accent-primary);
      border-radius: 50%; opacity: 0.3;
    }
    .ring-1 { animation: orb-spin 8s linear infinite; }
    .ring-2 { inset: 10%; animation: orb-spin 12s linear infinite reverse; border-color: var(--accent-secondary); }
    .ring-3 { inset: 20%; animation: orb-spin 6s linear infinite; border-color: var(--accent-tertiary); }
    @keyframes orb-spin { to { transform: rotate(360deg); } }
    .orb-active .orb-core { animation-duration: 0.8s; }
    .orb-active .ring-1 { animation-duration: 2s; }
    .orb-active .ring-2 { animation-duration: 3s; }
    .orb-active .ring-3 { animation-duration: 1.5s; }
    ```
    - Output zone with glowing left border:
    ```css
    .ai-output-zone {
      border-left: 2px solid transparent;
      background-image: linear-gradient(var(--bg-elevated), var(--bg-elevated)), var(--gradient-accent);
      background-origin: padding-box, border-box;
      background-clip: padding-box, border-box;
    }
    ```
    - Result items with stagger animation via animation-delay
    - Textarea with glass background, accent glow on focus
    
    AVOID: Overcomplicating the orb — 3 rings + core is enough. More will be distracting.
    AVOID: Blocking the main thread with animations — all animations use CSS only.
  </action>
  <verify>Load the AI Diagnoser section — neural orb pulses in idle state. Type and click analyze — orb speeds up during thinking. Result appears with staggered reveal. Textarea has premium focus styling.</verify>
  <done>AI Diagnoser has pulsing neural orb (3 rings + glowing core), glass container with gradient border, textarea with accent focus, orb accelerates during analysis, results appear with staggered animation.</done>
</task>

</tasks>

<verification>
After all tasks, verify:
- [ ] Service cards tilt in 3D on hover (desktop only)
- [ ] Service cards have gradient glow border on hover
- [ ] Service icons animate on card hover
- [ ] Tab filter is smooth with gradient active state
- [ ] AI Diagnoser has rotating neural orb in idle
- [ ] Orb accelerates during 'thinking' state
- [ ] Results reveal with staggered animation
- [ ] Both sections animate in on scroll
- [ ] `npm run build` succeeds
</verification>

<success_criteria>
- [ ] All tasks verified
- [ ] Must-haves confirmed
- [ ] Services and AI Diagnoser feel cutting-edge and premium
</success_criteria>
