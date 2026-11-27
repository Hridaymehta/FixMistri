---
phase: 3
plan: 1
wave: 1
depends_on: []
files_modified:
  - css/style.css
  - src/hooks/useScrollReveal.js
autonomous: true
user_setup: []

must_haves:
  truths:
    - "Premium color palette with HSL-tuned values replaces the current flat slate-blue scheme"
    - "Glassmorphism tokens (blur, border, surface opacity) are defined as CSS variables"
    - "Layered shadow system (--shadow-sm through --shadow-2xl) exists"
    - "Gradient library (mesh, radial, linear) is defined"
    - "Spacing scale follows 4px base"
    - "Intersection Observer-based scroll reveal hook works with staggered delays"
    - "Hardware-accelerated animation classes exist (transform/opacity only)"
    - "prefers-reduced-motion is respected"
  artifacts:
    - "css/style.css has new :root block with 40+ design tokens"
    - "src/hooks/useScrollReveal.js exports a working React hook"
---

# Plan 3.1: Design System & Animation Infrastructure

<objective>
Overhaul the CSS design system with a premium color palette, glassmorphism tokens, layered shadows, gradient library, and spacing scale. Build a reusable React hook for scroll-triggered reveal animations with IntersectionObserver.

Purpose: Every subsequent phase depends on these tokens and the reveal hook. This is the foundation.
Output: Upgraded css/style.css :root variables + new useScrollReveal hook
</objective>

<context>
Load for context:
- .gsd/SPEC.md
- css/style.css (current design tokens in :root)
- src/App.jsx (current component structure)
</context>

<tasks>

<task type="auto">
  <name>Overhaul CSS design tokens and base styles</name>
  <files>css/style.css</files>
  <action>
    Replace the existing :root block with a premium design system:
    
    **Color Palette (light mode):**
    - --bg: #0A0A0F (near-black base for dramatic contrast)
    - --bg-elevated: #12121A
    - --bg-card: rgba(255, 255, 255, 0.03)
    - --surface: rgba(255, 255, 255, 0.06)
    - --surface-hover: rgba(255, 255, 255, 0.1)
    - --ink: #F0F0F5
    - --ink-soft: #8B8B9E
    - --ink-muted: #55556A
    - --accent-primary: #6366F1 (indigo)
    - --accent-secondary: #8B5CF6 (violet)
    - --accent-tertiary: #EC4899 (pink)
    - --accent-glow: rgba(99, 102, 241, 0.4)
    - --green: #10B981
    - --red: #EF4444
    - --amber: #F59E0B
    - --border: rgba(255, 255, 255, 0.08)
    - --border-hover: rgba(255, 255, 255, 0.15)
    
    **Glassmorphism tokens:**
    - --glass-bg: rgba(255, 255, 255, 0.05)
    - --glass-border: rgba(255, 255, 255, 0.1)
    - --glass-blur: blur(20px)
    - --glass-blur-heavy: blur(40px)
    
    **Shadow system (layered for depth):**
    - --shadow-sm: 0 1px 2px rgba(0,0,0,0.3)
    - --shadow-md: 0 4px 12px rgba(0,0,0,0.4)
    - --shadow-lg: 0 8px 24px rgba(0,0,0,0.5)
    - --shadow-xl: 0 16px 48px rgba(0,0,0,0.6)
    - --shadow-2xl: 0 24px 64px rgba(0,0,0,0.7)
    - --shadow-glow: 0 0 40px var(--accent-glow)
    - --shadow-glow-sm: 0 0 20px var(--accent-glow)
    
    **Gradient library:**
    - --gradient-hero: radial-gradient(ellipse 80% 50% at 50% -20%, rgba(99,102,241,0.3) 0%, transparent 70%)
    - --gradient-accent: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))
    - --gradient-accent-wide: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary), var(--accent-tertiary))
    - --gradient-text: linear-gradient(135deg, #F0F0F5 0%, #8B8B9E 100%)
    - --gradient-card: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.02) 100%)
    - --gradient-border: linear-gradient(135deg, rgba(255,255,255,0.15), rgba(255,255,255,0.05))
    
    **Spacing scale (4px base):**
    - --space-1: 4px through --space-16: 64px
    
    **Border radius scale:**
    - --radius-sm: 6px, --radius-md: 12px, --radius-lg: 16px, --radius-xl: 24px, --radius-2xl: 32px, --radius-full: 9999px
    
    **Transitions:**
    - --ease-out: cubic-bezier(0.16, 1, 0.3, 1)
    - --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1)
    - --duration-fast: 150ms
    - --duration-normal: 300ms
    - --duration-slow: 500ms
    
    **Update dark theme** ([data-theme='dark']) to be the DEFAULT (since we're going dark-first). Create [data-theme='light'] as the alternate with appropriate inverted values.
    
    **Update base styles:**
    - body: use new --bg, add subtle noise texture via repeating SVG data URI, set default to dark theme
    - Update .ticket class to use glassmorphism tokens
    - Update .btn classes to use new accent gradients with glow on hover
    - Add animation keyframes: fadeInUp, fadeInScale, shimmer, float, pulse-glow
    
    **Add scroll reveal CSS classes:**
    ```css
    .scroll-reveal { opacity: 0; transform: translateY(40px); transition: opacity var(--duration-slow) var(--ease-out), transform var(--duration-slow) var(--ease-out); }
    .scroll-reveal.visible { opacity: 1; transform: translateY(0); }
    .scroll-reveal-scale { opacity: 0; transform: scale(0.95); transition: opacity var(--duration-slow) var(--ease-out), transform var(--duration-slow) var(--ease-out); }
    .scroll-reveal-scale.visible { opacity: 1; transform: scale(1); }
    ```
    Add stagger delay classes: .delay-1 through .delay-8 (each 80ms increment).
    
    AVOID: Using `animation` for scroll reveals — use CSS transitions triggered by class toggle for better performance.
    AVOID: Removing existing component-specific styles (service-grid, ai-diagnoser, etc.) — only update the design tokens and base utilities. Component styles will be updated in later phases.
  </action>
  <verify>Run `npm run build` — no CSS errors. Visually inspect that the app loads with new dark theme and tokens are applied to base elements.</verify>
  <done>:root has 40+ new design tokens. Dark theme is default. Glass, shadow, gradient, spacing, radius, and transition tokens all defined. Scroll reveal CSS classes present. All animation keyframes defined. Build succeeds.</done>
</task>

<task type="auto">
  <name>Create useScrollReveal React hook</name>
  <files>src/hooks/useScrollReveal.js</files>
  <action>
    Create a new file `src/hooks/useScrollReveal.js` that exports a custom React hook:
    
    ```js
    import { useEffect, useRef } from 'react';
    
    export function useScrollReveal(options = {}) {
      const ref = useRef(null);
      
      useEffect(() => {
        const el = ref.current;
        if (!el) return;
        
        // Respect prefers-reduced-motion
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) {
          el.classList.add('visible');
          return;
        }
        
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach(entry => {
              if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: options.threshold || 0.15, rootMargin: options.rootMargin || '0px 0px -50px 0px' }
        );
        
        observer.observe(el);
        return () => observer.disconnect();
      }, []);
      
      return ref;
    }
    
    // Batch version for multiple elements in a container
    export function useScrollRevealAll(selector = '.scroll-reveal', options = {}) {
      const containerRef = useRef(null);
      
      useEffect(() => {
        const container = containerRef.current;
        if (!container) return;
        
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const elements = container.querySelectorAll(selector);
        
        if (prefersReducedMotion) {
          elements.forEach(el => el.classList.add('visible'));
          return;
        }
        
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach(entry => {
              if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: options.threshold || 0.1, rootMargin: options.rootMargin || '0px 0px -30px 0px' }
        );
        
        elements.forEach(el => observer.observe(el));
        return () => observer.disconnect();
      }, []);
      
      return containerRef;
    }
    ```
    
    Also export a `useCountUp` hook for animating numbers:
    ```js
    export function useCountUp(target, duration = 2000) {
      const ref = useRef(null);
      const hasAnimated = useRef(false);
      
      useEffect(() => {
        const el = ref.current;
        if (!el) return;
        
        const observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated.current) {
              hasAnimated.current = true;
              const start = performance.now();
              const animate = (now) => {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
                const current = Math.floor(eased * target);
                el.textContent = current.toLocaleString('en-IN');
                if (progress < 1) requestAnimationFrame(animate);
                else el.textContent = target.toLocaleString('en-IN');
              };
              requestAnimationFrame(animate);
              observer.unobserve(el);
            }
          });
        }, { threshold: 0.5 });
        
        observer.observe(el);
        return () => observer.disconnect();
      }, [target, duration]);
      
      return ref;
    }
    ```
    
    AVOID: Using state updates inside the observer callback — direct DOM manipulation via classList is intentional for performance (no re-renders).
    AVOID: Not cleaning up observers in the useEffect return.
  </action>
  <verify>Import the hook in a component and verify it compiles. `npm run build` succeeds.</verify>
  <done>useScrollReveal, useScrollRevealAll, and useCountUp hooks are exported and usable. All respect prefers-reduced-motion. All clean up observers on unmount.</done>
</task>

</tasks>

<verification>
After all tasks, verify:
- [ ] css/style.css :root has 40+ new design tokens
- [ ] Dark theme is the default
- [ ] Glassmorphism, shadow, gradient, spacing, radius, transition tokens present
- [ ] Scroll reveal CSS classes and stagger delays defined
- [ ] Animation keyframes (fadeInUp, fadeInScale, shimmer, float, pulse-glow) defined
- [ ] src/hooks/useScrollReveal.js exports useScrollReveal, useScrollRevealAll, useCountUp
- [ ] All hooks respect prefers-reduced-motion
- [ ] `npm run build` succeeds
</verification>

<success_criteria>
- [ ] All tasks verified
- [ ] Must-haves confirmed
- [ ] Foundation is ready for Phases 2-4 to build on
</success_criteria>
