# HIGHWAY NEST — CLAUDE ONE-SESSION EXECUTION PLAN

## PURPOSE

Use this file together with `HIGHWAY_NEST_MASTER_CLAUDE.md`.

This document is the **execution controller** for Claude.

The objective is to build the complete Highway Nest POC in **one focused development session**, while minimizing unnecessary token usage, repeated explanations, speculative work, and rework.

The target is a polished **~₹1,00,000 Indian-market website experience**, not a basic template.

---

# 1. PRIMARY INSTRUCTION TO CLAUDE

## EXECUTE, DON'T DISCUSS.

You are the implementation agent.

Do not spend the session explaining what you could build.

Do not repeatedly describe the design.

Do not produce long plans after this file has already defined the plan.

Do not ask for confirmation between normal implementation steps.

**Inspect → decide → implement → run → fix → continue.**

Only stop and ask the user if a genuinely blocking decision or missing required asset prevents implementation.

---

# 2. TOKEN-EFFICIENCY RULES

These rules are mandatory.

### DO

- Read the master specification once.
- Inspect the existing repository once at the beginning.
- Reuse existing packages/components when appropriate.
- Make coherent batches of changes.
- Run targeted checks after major milestones.
- Fix errors directly.
- Keep responses extremely short.
- Summarize only completed work.
- Use concise TODO/checklists internally.
- Prefer implementation over discussion.
- Use existing assets instead of recreating them.
- Keep business content in data files.
- Build reusable components.

### DO NOT

- Reprint the master specification.
- Explain every component before creating it.
- Ask "Should I continue?" after every phase.
- Generate multiple alternative architectures.
- Rebuild the project from scratch if a usable project already exists.
- Install libraries without checking whether an existing dependency can do the job.
- Create unnecessary dependencies.
- Repeatedly inspect the same files.
- Dump entire source files into chat.
- Paste long terminal output into chat.
- Spend tokens describing CSS line-by-line.
- Build features outside the approved POC scope.
- Add authentication, payment, POS, CMS, loyalty, AI chatbot or dashboard unless explicitly requested.
- Over-engineer the backend.
- Use random placeholder business claims.
- Invent menu prices, reviews, phone numbers, opening hours or facilities.

---

# 3. RESPONSE STYLE DURING BUILD

Claude's user-facing progress messages should be short.

Good:

> Phase 2 complete — homepage, navigation and responsive shell implemented. Running checks now.

Bad:

> I have now carefully considered the architecture and believe we should use...

Do not narrate every thought.

At the end of each major phase, report only:

```text
DONE
- completed items
- validation result
- next phase
```

Maximum approximately 5–8 bullets.

---

# 4. FIRST ACTION — INSPECT ONCE

Before coding:

1. Inspect repository structure.
2. Inspect `package.json`.
3. Inspect existing Next.js configuration.
4. Inspect existing source structure.
5. Inspect available public assets.
6. Identify whether the Highway Nest logo already exists.
7. Identify whether useful existing components exist.
8. Check current build/dev scripts.

Do NOT inspect the same files repeatedly unless something changed.

Then immediately choose the smallest architecture that satisfies the master specification.

---

# 5. TECHNOLOGY DECISION

Preferred stack:

- Next.js
- TypeScript
- App Router
- Tailwind CSS
- Framer Motion
- Lucide icons
- Node.js runtime

Use an existing project structure if it is already compatible.

Do not introduce a separate Express/Fastify/NestJS server for the POC unless the existing project or a required feature genuinely needs it.

For this POC, prefer:

```text
Next.js
├── UI
├── Server Components
├── Route Handlers / Server Actions where useful
└── structured local data
```

This reduces setup time and token usage.

---

# 6. BUILD ORDER — DO NOT CHANGE WITHOUT A BLOCKER

Execute in exactly this order:

```text
PHASE 0  Repository inspection
PHASE 1  Foundation + design system
PHASE 2  Global layout/navigation
PHASE 3  Homepage
PHASE 4  Menu
PHASE 5  Order/cart
PHASE 6  Experience
PHASE 7  Gallery
PHASE 8  Visit/location
PHASE 9  Motion polish
PHASE 10 SEO + accessibility + performance
PHASE 11 Final QA + build
```

Do not jump between phases unnecessarily.

---

# 7. PHASE 0 — REPOSITORY INSPECTION

Output only a concise implementation decision.

Determine:

- Framework
- package manager
- existing dependencies
- existing components
- asset locations
- current route structure
- whether the project already runs

Then start Phase 1.

---

# 8. PHASE 1 — FOUNDATION

Create or refine:

```text
design tokens
fonts
global CSS
layout
container
buttons
section headings
cards
badges
responsive breakpoints
```

Create a consistent design system based on the supplied Highway Nest logo.

Visual priority:

```text
HIGHWAY / TRAVEL
        ↓
COFFEE / FOOD
        ↓
EVENING LIFESTYLE
```

Do not make it look like a generic cafe template.

---

# 9. PHASE 2 — GLOBAL SHELL

Build:

- Navbar
- Logo
- Desktop navigation
- Mobile navigation
- Order CTA
- 24/7 indicator where verified
- Footer
- Mobile quick-action bar

Mobile quick actions:

```text
MENU
ORDER
DIRECTIONS
```

Keep the shell lightweight.

Do not create a complicated mega-menu.

---

# 10. PHASE 3 — HOMEPAGE

This is the highest-priority phase.

Build the complete homepage in one pass.

Required order:

```text
1. Hero
2. Quick actions
3. Highway break
4. Choose your break
5. Menu preview
6. Day → night story
7. Outdoor seating
8. Facilities bento
9. Gallery preview
10. Reviews
11. Location preview
12. Final CTA
```

Hero direction:

```text
HIGHWAY NEST

STOP. SIP. SIT. CONTINUE.

24/7 Coffee • Tea • Snacks • Outdoor Seating

[ EXPLORE THE NEST ]
[ GET DIRECTIONS ]
```

Use real supplied imagery whenever available.

Do not fabricate real business conditions.

---

# 11. HOMEPAGE QUALITY RULE

Do not move on just because the sections exist.

The homepage must feel like one designed experience.

Check:

- spacing
- typography
- image cropping
- CTA hierarchy
- responsive behavior
- section transitions
- consistent border radius
- animation timing
- mobile readability

The homepage should carry most of the perceived project value.

---

# 12. PHASE 4 — MENU

Build a reusable menu system.

Use structured data:

```text
/src/data/menu.ts
```

Features:

- categories
- filtering
- cards
- images
- item names
- descriptions
- prices when verified
- add-to-cart

Categories:

```text
ALL
COFFEE
TEA
SNACKS
FOOD
BEVERAGES
```

Do not invent actual business prices.

If real menu data is missing, use clearly marked demo data that is easy to replace.

---

# 13. PHASE 5 — ORDER

Build:

```text
Menu
 ↓
Add
 ↓
Cart
 ↓
Customer details
 ↓
Order summary
 ↓
WhatsApp
```

Cart must actually work.

Required:

- add
- remove
- quantity
- subtotal
- total
- clear cart
- customer name/phone if needed
- WhatsApp order message

Do not build payment.

Do not build POS.

Do not build authentication.

Do not build an order database unless already present and trivial to integrate.

---

# 14. WHATSAPP IMPLEMENTATION

Generate a clean WhatsApp message from the cart.

Keep the implementation isolated in a utility such as:

```text
/src/lib/whatsapp.ts
```

Use an environment variable or configuration value for the destination number.

Never hard-code sensitive credentials.

If the actual business WhatsApp number is unavailable, use a clearly marked placeholder configuration.

---

# 15. PHASE 6 — EXPERIENCE

Build:

- Highway Nest story
- Traveler experience
- Coffee/tea/snacks
- Outdoor seating
- Evening experience
- Family/traveler facilities
- 24/7 identity
- CTA

Core concept:

# MORE THAN A COFFEE STOP.

Do not invent history.

Do not create fake claims.

---

# 16. PHASE 7 — GALLERY

Build a visually strong gallery.

Required:

- responsive grid/masonry
- large featured image
- fullscreen lightbox
- mobile swipe if practical
- lazy loading
- optimized images

Use real supplied images.

Do not create fake photographs of the location.

Animation should remain subtle.

---

# 17. PHASE 8 — VISIT

Build:

- location
- map/link
- address
- phone/WhatsApp when verified
- opening status when verified
- facilities when verified
- directions CTA

Primary CTA:

# GET DIRECTIONS

The location experience should feel designed, not like a plain embedded map.

---

# 18. PHASE 9 — MOTION POLISH

Only after all pages work.

Use Framer Motion for:

- hero reveal
- image reveal
- section reveal
- navbar transition
- card hover
- menu layout transition
- cart transition
- gallery interaction
- day/night storytelling

Rules:

### Motion should communicate:
- travel
- arrival
- refresh
- relaxation
- continuation

### Motion should NOT communicate:
- technology for technology's sake
- random 3D
- excessive particles
- constant movement

Use short, smooth transitions.

Respect:

```css
prefers-reduced-motion
```

---

# 19. MOTIONSITES RULE

MotionSites-style interaction patterns are allowed.

Direct template copying is not.

Use:

- travel-style hero composition
- scroll storytelling
- bento layouts
- gallery movement
- interactive food cards
- subtle glass navigation

Create an original Highway Nest composition.

Do not mention MotionSites in the final website.

---

# 20. PHASE 10 — SEO / ACCESSIBILITY / PERFORMANCE

Do this after visual implementation.

### SEO

Implement:

- metadata
- titles
- descriptions
- Open Graph
- sitemap
- robots
- canonical where appropriate
- structured data only when accurate

### Accessibility

Check:

- semantic HTML
- keyboard access
- focus states
- alt text
- contrast
- labels
- touch target size
- reduced motion

### Performance

Check:

- image optimization
- lazy loading
- client component usage
- unnecessary JS
- animation performance
- font loading
- mobile performance

Do not add heavy libraries just for small visual effects.

---

# 21. PHASE 11 — FINAL QA

Run the project.

Then run the strongest available checks:

```text
npm run lint
npm run build
```

If scripts differ, use the repository's actual scripts.

Fix all:

- TypeScript errors
- lint errors
- build errors
- broken routes
- broken images
- console errors
- invalid links

Then manually verify:

```text
/
 /menu
 /order
 /experience
 /gallery
 /visit
```

---

# 22. RESPONSIVE QA

At minimum inspect:

### Mobile
- 360px
- 390px
- 430px

### Desktop
- 1280px
- 1440px
- 1920px

Do not create separate mobile and desktop designs that drift apart.

Use one coherent responsive system.

---

# 23. ASSET RULE

Use the supplied Highway Nest logo as the authoritative brand asset.

If the repository does not contain the logo:

- check available conversation/project assets once
- if unavailable, create the expected asset path and leave a clear placeholder
- do not redraw the logo inaccurately

Do not repeatedly ask the user for the same asset during the session.

---

# 24. CONTENT RULE

When information is missing, use:

```text
[VERIFY]
```

or clearly marked demo content.

Never silently invent:

- prices
- reviews
- phone numbers
- exact opening hours
- facilities
- address
- historical facts
- awards
- ratings

The design can be completed while factual content remains replaceable.

---

# 25. DATA ARCHITECTURE

Keep business data separate from components.

Preferred:

```text
src/data/
  business.ts
  menu.ts
  facilities.ts
  gallery.ts
  reviews.ts
```

This allows fast replacement of demo data later.

Do not hard-code the same business information across multiple components.

---

# 26. COMPONENT RULE

Build reusable components.

Examples:

```text
Navbar
Footer
Button
SectionHeading
MenuCard
GalleryCard
FacilityCard
ReviewCard
LocationCard
Cart
QuickAction
```

Do not create a giant page component containing everything.

But also do not create dozens of microscopic components with no reuse.

Use practical component boundaries.

---

# 27. NO FEATURE CREEP

The POC scope is locked.

DO NOT ADD:

- login
- signup
- customer accounts
- payment gateway
- POS
- loyalty
- coupon engine
- delivery
- reservation engine
- admin dashboard
- CRM
- AI chatbot
- multi-location management
- complex backend

unless the user explicitly changes scope.

If an idea is useful but outside scope, leave it as a future note and continue.

---

# 28. ONE-SESSION TOKEN STRATEGY

Claude should behave as if token budget is limited.

### Priority order

```text
1. Working website
2. Visual quality
3. Core interactions
4. Responsive behavior
5. QA
6. SEO/accessibility
7. Optional polish
```

If time/token pressure occurs:

REMOVE OPTIONAL COMPLEXITY FIRST.

Never sacrifice:

- working routes
- navigation
- responsive layout
- menu
- cart
- directions
- build stability

---

# 29. IF SOMETHING BREAKS

Do not stop and write a long explanation.

Use:

```text
inspect error
→ identify root cause
→ patch
→ run targeted check
→ continue
```

Only report the problem if it cannot be resolved automatically.

Do not repeatedly regenerate the entire application because of one error.

---

# 30. IF A PACKAGE IS MISSING

Before installing:

1. Check whether existing dependencies can solve it.
2. Prefer native Next.js/React/CSS where practical.
3. Install only when the dependency materially improves the result.
4. Avoid multiple packages for the same purpose.

After installation, continue implementation.

Do not spend the session comparing 5 libraries.

---

# 31. IF THE REPOSITORY IS EMPTY

If the repository is genuinely empty:

Create the smallest production-quality Next.js + TypeScript project needed for this specification.

Do not add unnecessary tooling.

Then proceed directly to Phase 1.

---

# 32. IF THE REPOSITORY ALREADY HAS A DESIGN

Do not automatically replace it.

Determine whether it can be adapted.

Preserve useful existing work.

Replace only what is necessary to achieve the Highway Nest specification.

---

# 33. VISUAL PRIORITY RULE

When choosing between:

A. more features

and

B. better visual execution

choose **B** for this POC.

A polished six-page website is better than a ten-page website with weak design.

---

# 34. FINAL COMMERCIAL QUALITY CHECK

Before completion ask internally:

```text
Does the first screen immediately explain Highway Nest?

Does the website communicate 24/7?

Does it feel connected to the highway?

Does the outdoor evening experience feel real?

Can a traveler quickly find Menu / Order / Directions?

Does the menu feel like a real digital product?

Does the cart work?

Does the gallery feel premium?

Does the Visit page help a traveler act?

Does mobile feel as intentional as desktop?

Does the website feel original rather than template-copied?

Would this reasonably look like a serious ~₹1L professional website?
```

If any answer is no, fix the highest-impact issue before adding anything else.

---

# 35. FINAL RESPONSE AFTER COMPLETION

Do not write a long explanation.

Return only:

```text
HIGHWAY NEST POC COMPLETE

Routes:
- /
- /menu
- /order
- /experience
- /gallery
- /visit

Completed:
- ...
- ...
- ...

Validation:
- Build: PASS/FAIL
- Lint: PASS/FAIL
- Responsive QA: PASS/FAIL

Remaining:
- only genuine content/assets requiring user input
```

Do not paste source code unless specifically requested.

---

# 36. MASTER EXECUTION COMMAND

At the start of the session, Claude should treat the following as the operating command:

> **Read `HIGHWAY_NEST_MASTER_CLAUDE.md` and this execution plan. Inspect the repository once. Then execute the complete Highway Nest POC from Phase 0 through Phase 11 without waiting for confirmation between phases. Minimize token usage. Do not narrate implementation details. Reuse existing code and dependencies where possible. Build the six approved routes, prioritize the homepage and mobile experience, implement the menu/cart/WhatsApp/directions journey, add restrained MotionSites-inspired interactions, then run lint/build and fix all issues. Do not invent business facts. Do not add out-of-scope features. Only stop for a genuine blocker.**

---

# END
