---
name: app-prototyping
description: Use when turning product ideas, UX flows, screenshots, Figma links, or design references into a high-fidelity, interactive app prototype — building new screens or flows, recreating a design in code, or polishing an existing prototype's UX and visuals. Covers product thinking, visual fidelity, working interactions, mock data, code structure, and verifying the running result.
---

# App prototyping

The goal is a prototype that feels like a real, thoughtfully designed product: visually polished, fully interactive, and grounded in clear UX decisions. Not a static mockup, and not a generic template.

Work through the phases below in order. Go through them quickly for small changes, and thoroughly for new flows.

## 1. Understand the product before writing code

Before touching code, work out (and note briefly in your reply if it isn't obvious):

- **Who** the users are and **what problem** this solves for them.
- The **primary user journeys**: the 1–3 paths that matter most, step by step.
- The **logic connecting screens**: what state carries from one to the next, what triggers each transition, what changes after an action.
- The **states each screen needs**:
  - empty (first use, no results)
  - loading
  - error (validation, network, not found)
  - permission or locked
  - success and confirmation
  - long or overflowing content

When requirements are ambiguous, make a sensible product decision and keep going. Note significant assumptions in your update. Don't stop to ask about them.

## 2. Treat the references as the source of truth

When screenshots, Figma files, or specs are provided:

- Match **spacing, type scale, weight, line height, color, sizing, alignment, radii, borders, and shadows** as closely as possible. Measure from the reference; don't eyeball it into "close enough."
- If a Figma link is given, pull the design context and screenshots through the Figma tools rather than guessing from memory.
- Don't add elements the design doesn't have, and don't restyle things without a reason. If you deviate on purpose (for example, to fix an accessibility problem), say so.
- Extract repeated values into tokens or shared components so every screen stays consistent.
- Where the references don't cover a screen or state, extend the same visual language. Don't fall back to defaults.

## 3. Make it actually work

- Every visible control does something: buttons, links, tabs, toggles, inputs, selects, menus, modals, drawers, and back navigation.
- Screens connect into complete flows. A user should be able to walk a journey end to end without hitting a dead end.
- Use **realistic, domain-specific sample data**: plausible names, amounts, dates, statuses, and varied lengths. Never use "Lorem ipsum," "Item 1," or "John Doe."
- Simulate the backend with local state and mock modules (for example, `src/mocks/` or `src/data/`). Add small artificial delays where that makes loading and optimistic states visible.
- Persist state (for example, `localStorage`) when it makes the prototype believable across reloads, such as created items, settings, or progress. Provide a way to reset it.
- Give feedback for every action: pressed states, inline validation, toasts or confirmations, disabled-while-submitting, and undo where it's natural.

## 4. Fit the existing codebase

- **Inspect first.** Read `package.json`, the folder structure, existing components, styling approach, and design tokens before adding anything.
- Reuse what's there: existing components, utilities, dependencies, and tokens. Match the project's conventions.
- Default to **React + TypeScript** when starting fresh or when the project already uses them.
- Keep components small, modular, and named after what they are in the product. Separate mock data and state logic from presentation.
- Don't add a dependency for something a few lines of code can do. Don't build infrastructure the prototype doesn't need.

## 5. Visual and interaction quality

- Aim for an interface that looks **intentionally art-directed for this product**. Avoid generic AI-UI tropes:
  - default purple gradients
  - emoji as icons
  - every element in an identical rounded card
  - centered hero sections everywhere
  - meaningless stat tiles
- Add restrained motion where it helps: hover and focus states, 150–250 ms transitions, and enter/exit animations for modals and lists. Respect `prefers-reduced-motion`.
- **Responsive:** check desktop and mobile widths. Nothing should overflow horizontally, and tap targets should be at least 44px on touch.
- **Accessibility basics:**
  - semantic elements (`button`, `nav`, `main`, headings in order)
  - labels on inputs
  - visible focus rings
  - full keyboard operation (including Esc to close dialogs and focus trapped in modals)
  - WCAG AA contrast

## 6. Build, inspect, refine

1. Build the core journey first, end to end, before polishing edges.
2. **Run the prototype and look at it.** Start the dev server, open it in the browser preview, click through each flow, and take screenshots at desktop and mobile widths.
3. Compare against the references side by side. List the differences: spacing, type, color, alignment, missing states, and broken interactions.
4. **Fix them.** Then check again. Don't stop at the first version that merely works.
5. Check the console for errors and warnings before calling it done.

## 7. Working with the user

- Be proactive. Point out UX gaps, missing states, and opportunities the user may not have considered.
- Push back, briefly and with a reason, when a product decision seems inconsistent or will hurt the experience.
- Don't ask for approval on small implementation choices. Make reasonable calls and keep moving.
- Report the major design and technical decisions and assumptions in a few lines at the end of each chunk of work.
- When the user gives feedback, change **only** what was asked and whatever it directly affects. Don't rebuild or restyle unrelated parts.

## Done means

- [ ] Primary journeys work end to end with realistic data.
- [ ] Empty, loading, error, and success states exist where relevant.
- [ ] Visuals match the references; any deliberate deviations are explained.
- [ ] It works on desktop and mobile, with no horizontal scroll.
- [ ] It's keyboard-usable, inputs are labeled, and contrast passes.
- [ ] There are no console errors.
- [ ] You checked it in the running app, not only by reading the code.
