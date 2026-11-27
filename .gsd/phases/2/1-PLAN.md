---
phase: 2
plan: 1
wave: 1
depends_on: []
files_modified:
  - c:\Users\hrida\OneDrive\Desktop\FixMistri\css\style.css
  - c:\Users\hrida\OneDrive\Desktop\FixMistri\index.html
autonomous: true

must_haves:
  truths:
    - "The site's primary color palette uses the user-specified hex codes."
    - "The structural layout reflects a softer, cleaner design rather than neon cyberpunk."
  artifacts:
    - "style.css updated with new variables and gradients."
---

# Plan 2.1: Implement Slate-Blue Palette & Redesign Structure

<objective>
Redesign the structural layout and color composition using the provided slate-blue palette (`#6A89A7`, `#BDDDFC`, `#88BDF2`, `#384959`).
Purpose: Transition from a neon dark mode to a premium, softer slate-blue aesthetic with an improved composition.
Output: Updated `style.css` for colors and `index.html` for layout shifts.
</objective>

<context>
Load for context:
- c:\Users\hrida\OneDrive\Desktop\FixMistri\index.html
- c:\Users\hrida\OneDrive\Desktop\FixMistri\css\style.css
</context>

<tasks>

<task type="auto">
  <name>Apply New Color Palette</name>
  <files>c:\Users\hrida\OneDrive\Desktop\FixMistri\css\style.css</files>
  <action>
    Update `:root` CSS variables.
    - Set `--bg` to `#384959` (Dark Slate).
    - Set `--surface` to `rgba(106, 137, 167, 0.4)` (using `#6A89A7`).
    - Use `#88BDF2` and `#BDDDFC` for accents, focus, gradients, and buttons instead of the neon cyan/green.
    - Adjust text colors (`--ink`, `--ink-soft`) to maintain contrast on the new slate background.
    - Soften border lines and glows.
    AVOID: Keeping any old neon colors (like `#00F0FF` or `#00FFA3`).
  </action>
  <verify>Check `style.css` variables to ensure the 4 hex codes are correctly mapped.</verify>
  <done>Color palette completely updated to slate-blue theme.</done>
</task>

<task type="auto">
  <name>Restructure Layout Composition</name>
  <files>c:\Users\hrida\OneDrive\Desktop\FixMistri\index.html, c:\Users\hrida\OneDrive\Desktop\FixMistri\css\style.css</files>
  <action>
    Modify structural composition for a cleaner aesthetic.
    - Adjust the hero section structure (e.g., center alignment or a softer layout) instead of the rigid 2-column grid.
    - Round the corners more generously on cards (e.g., border-radius: 20px) to match the soft colors.
    - Adjust padding and gaps in the service grid and AI diagnoser section to let the elements breathe.
    AVOID: Breaking mobile responsiveness when altering grid structures.
  </action>
  <verify>Check `index.html` for section wrapper changes and `style.css` for grid/border-radius adjustments.</verify>
  <done>Layout feels softer, more rounded, and structurally aligned with the new palette.</done>
</task>

</tasks>

<verification>
After all tasks, verify:
- [ ] CSS variables strictly use the new hex codes.
- [ ] Hero layout is restructured.
- [ ] Cards have softer, larger border radii.
</verification>

<success_criteria>
- [ ] All tasks verified
- [ ] Must-haves confirmed
</success_criteria>
