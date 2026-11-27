---
phase: 7
plan: 1
wave: 3
depends_on: [4.1, 5.1, 6.1]
files_modified:
  - src/components/ContactFooter.jsx
  - src/components/AIChat.jsx
  - src/App.jsx
  - css/style.css
autonomous: true
user_setup: []

must_haves:
  truths:
    - "Contact form inputs have animated focus glow with label float effect"
    - "Contact form ticket card has glassmorphism styling"
    - "Footer has gradient accent top border and animated brand mark"
    - "Footer links have hover color transitions"
    - "Chat widget has spring open/close animation"
    - "Chat messages have entrance animations"
    - "WhatsApp floating button has subtle pulse animation"
    - "All buttons have consistent gradient hover states"
    - "Smooth scroll behavior works correctly with fixed header offset"
    - "Page-wide visual consistency is achieved"
  artifacts:
    - "src/components/ContactFooter.jsx uses scroll reveal and glass styling"
    - "src/components/AIChat.jsx has spring animations"
    - "css/style.css has final polish styles"
    - "No accessibility regressions"
---

# Plan 7.1: Contact, Footer, Chat & Final Polish

<objective>
Polish the remaining sections: premium contact form with focus animations, footer with gradient accents, enhanced chat widget animations, and page-wide micro-interaction consistency. Final visual audit.

Purpose: The last mile of polish that makes the difference between "nice" and "world-class."
Output: Updated ContactFooter.jsx, AIChat.jsx, App.jsx + final CSS polish
</objective>

<context>
Load for context:
- .gsd/SPEC.md
- src/components/ContactFooter.jsx
- src/components/AIChat.jsx
- src/App.jsx (WhatsApp button, overall structure)
- css/style.css (contact, footer, chat, wa-float styles)
- src/hooks/useScrollReveal.js
</context>

<tasks>

<task type="auto">
  <name>Premium contact form and footer styling</name>
  <files>src/components/ContactFooter.jsx, css/style.css</files>
  <action>
    **In ContactFooter.jsx — Contact component:**
    - Use useScrollReveal on the section
    - Form inputs: add `focus-glow` class that triggers accent border + outer glow on focus
    - Booking confirmation: add a success animation (checkmark scale + fade in)
    - Info blocks on the left: add subtle icon accents and glass card backgrounds
    
    **In ContactFooter.jsx — Footer component:**
    - Add a gradient accent line at the top of the footer
    - Brand mark: add a subtle glow animation
    - Footer link hover: transition to accent color
    - Bottom bar: use muted glass styling
    
    **In css/style.css:**
    - Contact form with glass card:
    ```css
    .form-ticket {
      background: var(--glass-bg);
      border: 1px solid var(--border);
      border-radius: var(--radius-2xl);
      backdrop-filter: var(--glass-blur);
      box-shadow: var(--shadow-xl);
    }
    .field input, .field select, .field textarea {
      background: rgba(255,255,255,0.03);
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      color: var(--ink);
      padding: 14px 16px;
      transition: border-color 0.3s, box-shadow 0.3s;
    }
    .field input:focus, .field select:focus, .field textarea:focus {
      border-color: var(--accent-primary);
      box-shadow: 0 0 0 3px var(--accent-glow);
      outline: none;
    }
    .field label {
      color: var(--ink-soft);
      transition: color 0.3s;
    }
    .field input:focus + label,
    .field:focus-within label { color: var(--accent-primary); }
    ```
    - Info blocks with glass card:
    ```css
    .info-block {
      background: var(--glass-bg); border: 1px solid var(--border);
      border-radius: var(--radius-lg); padding: 20px;
      margin-bottom: 16px;
      transition: border-color 0.3s;
    }
    .info-block:hover { border-color: var(--border-hover); }
    ```
    - Footer:
    ```css
    footer {
      background: var(--bg);
      border-top: 2px solid transparent;
      border-image: var(--gradient-accent-wide) 1;
      padding: 60px 0 24px;
      position: relative;
    }
    footer .brand-name {
      background: var(--gradient-accent);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    footer ul a {
      color: var(--ink-muted);
      transition: color 0.2s var(--ease-out);
    }
    footer ul a:hover { color: var(--accent-primary); }
    .foot-bottom {
      border-top: 1px solid var(--border);
      padding-top: 20px;
      color: var(--ink-muted);
    }
    ```
    - Booking success animation:
    ```css
    .confirm.show {
      animation: fadeInScale 0.5s var(--ease-spring);
    }
    ```
    
    AVOID: Making footer too busy — it should be clean and elegant.
    AVOID: Using border-image on elements that also have border-radius — use a pseudo-element with gradient instead if needed.
  </action>
  <verify>Focus on form inputs — accent border + glow appears. Submit form — success animation plays. Footer has gradient top border. Links transition to accent on hover.</verify>
  <done>Contact form has glass card, focus glow inputs, success animation. Footer has gradient top accent, gradient brand name, hover color transitions. Info blocks are glass cards.</done>
</task>

<task type="auto">
  <name>Enhanced chat widget, WhatsApp pulse, and final polish</name>
  <files>src/components/AIChat.jsx, src/App.jsx, css/style.css</files>
  <action>
    **In AIChat.jsx:**
    - Chat toggle button: add gradient background matching accent
    - Chat widget open/close: enhance with spring cubic-bezier
    - Chat messages: add `chat-msg-enter` class with staggered fadeInUp
    - AI typing indicator: use orb-like dots with gradient color
    - Chat header: add gradient bottom border
    
    **In App.jsx:**
    - WhatsApp button: add a CSS class `wa-pulse` for subtle ring pulse animation
    - Ensure smooth scroll accounts for fixed header height (scroll-margin-top on sections)
    - Add `scroll-margin-top: 80px` via CSS to all sections with IDs
    
    **In css/style.css:**
    - Chat widget:
    ```css
    .chat-widget {
      background: var(--bg-elevated);
      border: 1px solid var(--border);
      border-radius: var(--radius-2xl);
      box-shadow: var(--shadow-2xl);
      transition: all 0.4s var(--ease-spring);
    }
    .chat-widget.open {
      transform: translateY(0) scale(1);
      opacity: 1;
    }
    .chat-header {
      border-bottom: 2px solid transparent;
      border-image: var(--gradient-accent) 1;
    }
    .chat-msg.ai {
      background: var(--glass-bg);
      border: 1px solid var(--border);
    }
    .chat-msg.user {
      background: var(--gradient-accent);
    }
    .chat-foot input {
      background: var(--glass-bg);
      border: 1px solid var(--border);
    }
    .chat-foot input:focus {
      border-color: var(--accent-primary);
      box-shadow: 0 0 0 2px var(--accent-glow);
    }
    .chat-foot button {
      background: var(--gradient-accent);
      color: white;
    }
    ```
    - Chat toggle with gradient:
    ```css
    .chat-toggle {
      background: var(--gradient-accent);
      box-shadow: var(--shadow-glow);
      transition: transform 0.3s var(--ease-spring), box-shadow 0.3s;
    }
    .chat-toggle:hover {
      transform: scale(1.1);
      box-shadow: var(--shadow-glow), var(--shadow-xl);
    }
    ```
    - WhatsApp pulse:
    ```css
    .wa-float {
      animation: wa-pulse 2s ease-in-out infinite;
    }
    @keyframes wa-pulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(37,211,102,0.4); }
      50% { box-shadow: 0 0 0 12px rgba(37,211,102,0); }
    }
    ```
    - Scroll offset for fixed header:
    ```css
    section[id] { scroll-margin-top: 80px; }
    ```
    - Final global consistency:
      - Ensure all section backgrounds alternate subtly (every other section gets a very slight bg-elevated)
      - Add section dividers using gradient lines instead of hard borders
      - Button hover states: consistent transform scale(1.02) + shadow-glow on all `.btn-solid`
    
    AVOID: Making the WhatsApp pulse too aggressive — it should be barely noticeable.
    AVOID: Forgetting to update the mobile responsive breakpoints for new styles.
    AVOID: Breaking existing functionality — chat, form submission, pincode checker must all still work.
  </action>
  <verify>Open/close chat — spring animation is smooth. Send a message — it fades in. WhatsApp button has subtle pulse. Click nav links — scroll lands at correct position with header offset. All interactive features still work. `npm run build` succeeds.</verify>
  <done>Chat widget has spring animation, gradient styling, message entrance effects. WhatsApp has subtle pulse. Scroll offset correct for fixed header. All buttons consistent. All features working. Build succeeds.</done>
</task>

<task type="checkpoint:human-verify">
  <name>Visual QA — full page walkthrough</name>
  <files>All files</files>
  <action>
    Run `npm run dev` and do a complete visual walkthrough:
    1. Page loads — hero gradient animates, text staggers in, shapes float
    2. Scroll down — sections reveal with stagger animations
    3. Service cards — 3D tilt on hover, glow borders
    4. AI Diagnoser — orb pulses, analyze something, result reveals
    5. Process — number rings, connecting lines, hover glow
    6. Pricing — glass panel, shimmer line, gradient prices
    7. FAQ — smooth accordion, rotating icon
    8. Contact — focus glow, submit, success animation
    9. Footer — gradient top, link hovers
    10. Chat — spring open, send message, close
    11. Header — scrolls from transparent to glass
    12. Mobile — resize viewport, check all responsive breakpoints
  </action>
  <verify>User confirms all 12 checkpoints pass visual inspection.</verify>
  <done>Full page visual QA passed. All animations smooth, all interactions working, responsive on mobile.</done>
</task>

</tasks>

<verification>
After all tasks, verify:
- [ ] Contact form inputs glow on focus
- [ ] Booking confirmation has scale animation
- [ ] Footer has gradient top border and link hover transitions
- [ ] Chat widget springs open/closed smoothly
- [ ] Chat messages fade in
- [ ] WhatsApp button has subtle pulse
- [ ] All nav links scroll to correct position with header offset
- [ ] All buttons have consistent hover states
- [ ] Mobile responsive layouts work at 560px, 880px, 980px breakpoints
- [ ] No accessibility regressions (focus-visible, aria, reduced motion)
- [ ] `npm run build` succeeds with no warnings
</verification>

<success_criteria>
- [ ] All tasks verified
- [ ] Must-haves confirmed
- [ ] The entire page feels world-class and premium
- [ ] User approves visual QA
</success_criteria>
