---
phase: 6
plan: 1
wave: 2
depends_on: [3.1]
files_modified:
  - src/components/ProcessPricing.jsx
  - src/components/FAQ.jsx
  - css/style.css
autonomous: true
user_setup: []

must_haves:
  truths:
    - "Process steps have animated connecting line between them"
    - "Step numbers animate in with a counting/reveal effect"
    - "Process cards use glassmorphism with hover glow"
    - "Pricing board has glassmorphic dark panel with shimmer accent line"
    - "Price amounts use accent gradient text"
    - "FAQ accordion has smooth max-height transition with rotation icon"
    - "All three sections use scroll reveal entrance animations"
  artifacts:
    - "src/components/ProcessPricing.jsx uses useScrollReveal"
    - "src/components/FAQ.jsx has smooth accordion with CSS transitions"
    - "css/style.css has updated .process, .board, .faq styles"
---

# Plan 6.1: Process, Pricing & FAQ Sections

<objective>
Upgrade the process timeline with animated connecting lines and glassmorphic step cards. Transform the pricing board into a premium glassmorphic panel. Make the FAQ accordion buttery smooth with proper height transitions.

Purpose: Mid-page sections must maintain the premium feel established by the hero.
Output: Rebuilt ProcessPricing.jsx, FAQ.jsx + updated CSS
</objective>

<context>
Load for context:
- .gsd/SPEC.md
- src/components/ProcessPricing.jsx
- src/components/FAQ.jsx
- src/data/content.js (PROCESS_STEPS, PRICING_BOARD, FAQS)
- css/style.css (process, board, faq styles)
- src/hooks/useScrollReveal.js
</context>

<tasks>

<task type="auto">
  <name>Rebuild Process timeline and Pricing board</name>
  <files>src/components/ProcessPricing.jsx, css/style.css</files>
  <action>
    **In ProcessPricing.jsx — Process component:**
    - Use useScrollRevealAll on the process container
    - Add `scroll-reveal` with stagger delays to each step
    - Add a connecting line element between steps:
      ```jsx
      <div className="process-timeline">
        {PROCESS_STEPS.map((step, i) => (
          <div key={i} className={`process-step scroll-reveal delay-${i + 1}`}>
            <div className="step-number-ring">
              <span className="step-num">{step.num}</span>
            </div>
            {i < PROCESS_STEPS.length - 1 && <div className="step-connector" />}
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
          </div>
        ))}
      </div>
      ```
    - Step number wrapped in a ring element with gradient border
    
    **In ProcessPricing.jsx — Pricing component:**
    - Use useScrollReveal on the board container
    - Add a shimmer line animation across the top of the board
    - Price amounts: wrap in a span with gradient text class
    
    **In css/style.css:**
    - Process timeline layout (horizontal on desktop, vertical on mobile):
    ```css
    .process-timeline {
      display: grid; grid-template-columns: repeat(4, 1fr);
      position: relative; gap: 0;
    }
    .process-step {
      padding: 32px 24px; text-align: center;
      position: relative;
      background: var(--glass-bg);
      border: 1px solid var(--border);
      border-radius: var(--radius-xl);
      transition: all 0.4s var(--ease-out);
    }
    .process-step:hover {
      border-color: var(--border-hover);
      box-shadow: var(--shadow-lg), var(--shadow-glow-sm);
      transform: translateY(-4px);
    }
    ```
    - Step number ring:
    ```css
    .step-number-ring {
      width: 64px; height: 64px; margin: 0 auto 20px;
      border-radius: 50%; display: flex; align-items: center; justify-content: center;
      background: var(--gradient-accent);
      box-shadow: var(--shadow-glow-sm);
      position: relative;
    }
    .step-num {
      font-family: 'Big Shoulders Display'; font-weight: 900;
      font-size: 1.5rem; color: white;
    }
    ```
    - Connector line between steps (animated width on reveal):
    ```css
    .step-connector {
      position: absolute; top: 56px; right: -50%; left: 50%;
      height: 2px; background: var(--gradient-accent);
      z-index: 1; opacity: 0.3;
    }
    ```
    - Pricing board with glass:
    ```css
    .board {
      background: var(--glass-bg);
      border: 1px solid var(--border);
      border-radius: var(--radius-2xl);
      padding: 40px 36px;
      position: relative; overflow: hidden;
    }
    .board::before {
      content: ''; position: absolute; top: 0; left: -100%;
      width: 100%; height: 2px;
      background: var(--gradient-accent-wide);
      animation: shimmer 4s ease-in-out infinite;
    }
    @keyframes shimmer { 0% { left: -100%; } 100% { left: 100%; } }
    ```
    - Price amounts with gradient text:
    ```css
    .price-row .amt {
      background: var(--gradient-accent);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      font-weight: 700;
    }
    ```
    
    AVOID: Using a real connecting SVG line between steps — a simple absolute-positioned div is cleaner and more performant.
    AVOID: Making the shimmer too fast or bright — it should be subtle.
  </action>
  <verify>Scroll to process section — steps reveal with stagger. Number rings have gradient backgrounds. Hover shows glow. Pricing board has shimmer accent. Price amounts use gradient text.</verify>
  <done>Process has number rings, glassmorphic step cards with hover glow, connecting line. Pricing has glass panel, shimmer top line, gradient price text. All animate on scroll.</done>
</task>

<task type="auto">
  <name>Smooth FAQ accordion with premium styling</name>
  <files>src/components/FAQ.jsx, css/style.css</files>
  <action>
    **In FAQ.jsx:**
    - Use useScrollReveal on the section
    - Add `scroll-reveal` with delays to each FAQ item
    - Use useRef + state to manage smooth height transitions:
      ```jsx
      const [openIndex, setOpenIndex] = useState(null);
      const answerRefs = useRef([]);
      
      const toggle = (i) => {
        setOpenIndex(prev => prev === i ? null : i);
      };
      ```
    - For each answer div, set `maxHeight` via inline style based on scrollHeight when open
    - Plus icon rotates 45° to become X when open
    - Add a gradient left border accent on the open item
    
    **In css/style.css:**
    ```css
    .faq-item {
      border-bottom: 1px solid var(--border);
      transition: all 0.3s var(--ease-out);
    }
    .faq-item.open {
      background: var(--glass-bg);
      border-radius: var(--radius-lg);
      border-bottom-color: transparent;
      margin-bottom: 8px;
      border-left: 3px solid var(--accent-primary);
      padding-left: 16px;
    }
    .faq-q {
      padding: 24px 4px; font-weight: 700; font-size: 1.05rem;
      color: var(--ink); background: none; border: none;
      width: 100%; text-align: left; display: flex;
      justify-content: space-between; align-items: center;
      cursor: pointer; transition: color 0.2s;
    }
    .faq-q:hover { color: var(--accent-primary); }
    .faq-q .plus {
      transition: transform 0.3s var(--ease-spring), color 0.3s;
      color: var(--accent-primary);
    }
    .faq-item.open .faq-q .plus { transform: rotate(45deg); }
    .faq-a {
      max-height: 0; overflow: hidden;
      transition: max-height 0.4s var(--ease-out), opacity 0.3s;
      opacity: 0;
    }
    .faq-a.open { opacity: 1; }
    ```
    
    AVOID: Using CSS `auto` for max-height transitions — it doesn't work. Must use scrollHeight value.
    AVOID: Not adding will-change: max-height during transition.
  </action>
  <verify>Click FAQ questions — answers expand smoothly with height animation. Plus rotates to X. Open item has gradient left border. Section reveals on scroll.</verify>
  <done>FAQ has smooth max-height transitions using scrollHeight, rotating plus icon, gradient left accent on open items, scroll reveal entrance.</done>
</task>

</tasks>

<verification>
After all tasks, verify:
- [ ] Process steps have gradient number rings
- [ ] Process cards are glassmorphic with hover glow
- [ ] Steps reveal with stagger on scroll
- [ ] Pricing board has glass styling with shimmer accent
- [ ] Price amounts use gradient text
- [ ] FAQ accordion transitions are smooth (no jump)
- [ ] Open FAQ item has gradient left border
- [ ] Plus icon rotates to X on open
- [ ] `npm run build` succeeds
</verification>

<success_criteria>
- [ ] All tasks verified
- [ ] Must-haves confirmed
- [ ] Mid-page sections maintain premium visual consistency
</success_criteria>
