# HIGHWAY NEST — MASTER CLAUDE BUILD SPECIFICATION

> **Purpose:** This is the master implementation brief for Claude/Codex/Cursor to design and build the Highway Nest digital experience.
>
> **Project target:** A premium, production-quality POC that can reasonably be positioned as a ~₹1,00,000 Indian-market website project.
>
> **Primary stack:** Next.js + Node.js + TypeScript.
>
> **Important:** Do not treat this as a generic restaurant template. Highway Nest is a 24/7 highway-side refresh and social stop beside a highway/toll-plaza environment.

---

# 1. PROJECT OVERVIEW

## Brand

**Highway Nest (Mini)**

Highway Nest is a roadside/highway destination where travelers can stop 24/7 for:

- Coffee
- Tea
- Snacks / quick food
- Outdoor seating
- Relaxing in the evening
- Family breaks
- Highway travel breaks
- Free toilets / traveler facilities
- Children's play area where confirmed
- Parking / easy roadside access where confirmed

The core customer is not simply a "restaurant customer."

The customer is a **traveler who needs a break**.

The digital experience must therefore communicate:

**DRIVE → ARRIVE → REFRESH → SIT → CONTINUE**

---

# 2. CORE BRAND IDEA

## Primary concept

# STOP. SIP. SIT. CONTINUE.

Alternative supporting line:

**Your Journey Deserves a Break.**

Do not use both as competing hero headlines. Use one as the primary hero and the other as supporting messaging.

## Brand personality

- Welcoming
- Reliable
- Traveler-friendly
- Modern
- Relaxed
- Family-friendly
- 24/7
- Practical
- Premium but not pretentious
- Local and authentic

Do NOT make it look like a luxury coffee chain.

Do NOT make it look like a generic Indian restaurant template.

Do NOT make it look like a futuristic technology website.

The website should feel like a **modern travel/hospitality experience built around a real highway stop**.

---

# 3. EXISTING LOGO / BRAND REFERENCE

The supplied logo image is the authoritative visual reference for the Highway Nest identity.

It contains:

- Blue primary background
- White "Highway Nest (Mini)" wordmark
- Highway Nest emblem
- Road / house / nest visual concept
- "NHAI's EN-ROUTE SHELTER FOR TRAVELLERS" wording in the emblem

## Logo rules

1. Preserve the supplied logo identity.
2. Do not redesign the logo.
3. Do not distort the logo.
4. Do not change its proportions.
5. Do not add unnecessary effects.
6. Prepare a clean digital asset from the supplied reference if necessary.
7. Use the logo prominently in the navbar and footer.
8. On dark/photographic backgrounds, use a suitable clean logo treatment without altering the brand mark.
9. If an official transparent/vector logo becomes available, use that instead of the photographed sign.

Recommended asset structure:

```text
/public
  /brand
    highway-nest-logo.png
    highway-nest-logo.svg
    highway-nest-mark.svg
```

If SVG is unavailable, use a high-resolution PNG/WebP.

---

# 4. DESIGN DIRECTION

## Visual principle

The site should feel like:

**60% Highway / Travel**
**25% Coffee / Food**
**15% Evening Lifestyle**

The physical location is the hero.

Use real Highway Nest photography wherever possible.

Do not replace authentic location imagery with generic stock coffee-shop photography unless necessary.

---

# 5. COLOR SYSTEM

Use the supplied logo as the primary color reference.

Suggested design tokens:

```css
--hn-blue: #0B5A8E;
--hn-blue-dark: #073B5C;
--hn-blue-light: #EAF5FB;

--hn-cream: #F7F4ED;
--hn-white: #FFFFFF;

--hn-charcoal: #101820;
--hn-gray: #66727A;

--hn-coffee: #8A5A3B;
--hn-amber: #D99A3D;

--hn-success: #1F9D55;
```

IMPORTANT:

These are starting tokens, not a replacement for color extraction from the supplied logo.

Before finalizing the UI, sample the actual logo colors and tune the palette so the website feels connected to the physical brand.

Use blue as the recognizable primary brand color.

Use coffee/amber only as an accent.

Avoid turning the entire site brown.

---

# 6. TYPOGRAPHY

Recommended:

### Display / headings

Use a modern geometric/sans-serif font such as:

- Manrope
- Sora
- Plus Jakarta Sans

Choose ONE.

### Body

Use:

- Inter
- DM Sans

Choose ONE.

Do not use too many font families.

Typography should feel:

- Bold
- Clean
- Highly readable
- Modern
- Travel/editorial

Large headlines should have strong hierarchy but must remain readable on mobile.

---

# 7. DESIGN LANGUAGE

The interface should combine:

- Premium travel website
- Modern hospitality website
- Editorial photography
- Subtle glass navigation
- Large typography
- Strong whitespace
- Rounded but not childish cards
- Real photography
- Smooth scroll transitions
- Micro-interactions
- Day-to-night storytelling

Avoid:

- Excessive gradients
- Excessive glassmorphism
- Random 3D objects
- Giant floating coffee cups
- Overly complicated WebGL
- Excessive particles
- Template-looking sections
- Every card having a different animation

The design must feel intentional.

---

# 8. MOTIONSITES.AI INSPIRATION RULE

MotionSites.ai may be used as inspiration for:

- Hero composition
- Scroll storytelling
- Image reveals
- Bento layouts
- Gallery interactions
- Food/menu cards
- Horizontal scroll
- Micro-interactions
- Navigation behavior
- Motion timing

DO NOT copy a MotionSites template directly.

The implementation must be an original Highway Nest design.

Use the reference style to understand interaction patterns, then adapt them to Highway Nest's identity.

Rule:

> Borrow interaction language, not visual identity.

---

# 9. CORE EXPERIENCE

The website should tell one continuous story:

```text
HIGHWAY
   ↓
ARRIVE
   ↓
DISCOVER
   ↓
REFRESH
   ↓
SIT
   ↓
RELAX
   ↓
CONTINUE
```

The homepage should feel like a journey rather than a collection of unrelated website sections.

---

# 10. PAGE ARCHITECTURE

Build exactly these six primary pages for the POC:

```text
/
 /menu
 /order
 /experience
 /gallery
 /visit
```

## Page 1 — HOME

Primary conversion and brand experience.

## Page 2 — MENU

Digital menu.

## Page 3 — ORDER

Interactive cart/order experience.

## Page 4 — EXPERIENCE

The Nest story, facilities, outdoor seating, family/traveler experience and 24/7 identity.

## Page 5 — GALLERY

Immersive photography.

## Page 6 — VISIT

Location, directions, contact and travel information.

---

# 11. GLOBAL NAVIGATION

Desktop:

```text
[HIGHWAY NEST LOGO]

Experience
Menu
Gallery
Visit

[ ORDER NOW ]
```

Do not put too many links in the primary navbar.

The Order CTA should be visually prominent.

## Mobile

Use a clean compact header.

Recommended sticky bottom navigation:

```text
MENU      ORDER      DIRECTIONS
```

The Directions action should be highly accessible because many users will be travelers.

Include an always-visible or easily discoverable:

**OPEN 24/7**

Only display "OPEN 24/7" as a factual business status after confirmation.

---

# 12. HOMEPAGE — DETAILED SPEC

## Section 01 — HERO

Use a real Highway Nest exterior/location image or high-quality approved video.

Headline:

# STOP. SIP. SIT. CONTINUE.

Supporting line:

**24/7 Coffee • Tea • Snacks • Outdoor Seating**

Primary CTA:

**EXPLORE THE NEST**

Secondary CTA:

**GET DIRECTIONS**

Small status:

**OPEN 24/7**

### Hero behavior

- Full viewport or near-full viewport
- Image has subtle cinematic movement
- Text remains stable and readable
- Avoid excessive parallax
- CTA hover should be subtle
- Mobile must prioritize readability and quick actions

---

# 13. SECTION 02 — QUICK ACTIONS

Immediately after hero:

```text
☕ MENU
Explore coffee, tea & snacks

🛒 ORDER
Build your quick order

📍 DIRECTIONS
Find Highway Nest
```

These are practical traveler actions.

---

# 14. SECTION 03 — THE HIGHWAY BREAK

Headline:

# YOUR BREAK, RIGHT BESIDE THE HIGHWAY.

Explain that Highway Nest is designed for travelers who want to pause, refresh and continue.

Use a large real location image.

Do not write fake historical claims.

Do not invent business history.

Use placeholder copy where verified business information is unavailable.

---

# 15. SECTION 04 — CHOOSE YOUR BREAK

Three interactive cards:

### QUICK STOP

**Grab → Refresh → Go**

Coffee, tea and snacks.

### COFFEE BREAK

**Sit → Sip → Relax**

A slower break with outdoor seating.

### EVENING BREAK

**Sit outside → Snack → Unwind**

Highlight the evening atmosphere.

Cards can use horizontal motion or subtle hover transitions.

---

# 16. SECTION 05 — MENU PREVIEW

Headline:

# WHAT'S BREWING?

Show a curated selection of real or clearly marked placeholder menu items.

Categories:

- Coffee
- Tea
- Snacks
- Food
- Beverages

Cards should include:

- Image
- Item name
- Short description
- Price
- Add button

Do not invent actual prices for the final production version.

For POC placeholders, clearly separate demo data from verified business data.

CTA:

**VIEW FULL MENU**

---

# 17. SECTION 06 — DAY TO NIGHT EXPERIENCE

This is one of the signature visual interactions.

Create a scroll-driven visual progression:

### MORNING

Start the journey.

### AFTERNOON

Take a quick break.

### EVENING

Sit outside and relax.

### NIGHT

Still open. Still brewing.

Core message:

# THE ROAD NEVER STOPS. NEITHER DO WE.

Use a restrained transition from light/day imagery toward darker evening/night imagery.

Do not make the entire site literally change theme if that damages readability or usability.

---

# 18. SECTION 07 — OUTDOOR SEATING

This is a key differentiator.

Headline:

# SIT A LITTLE LONGER.

Supporting idea:

Coffee tastes different when you are not rushing.

Show authentic outdoor seating imagery.

Highlight:

- Outdoor seating
- Evening atmosphere
- Highway surroundings
- Relaxed stop

Only claim facilities that have been confirmed.

---

# 19. SECTION 08 — FACILITIES BENTO

Headline:

# MADE FOR THE ROAD.

Suggested cards:

```text
Coffee & Tea
Snacks
Outdoor Seating
Free Toilets
Parking
Children's Play Area
```

Only display facilities that are verified for this specific location.

Use real photographs wherever available.

Avoid a generic icon-only layout.

---

# 20. SECTION 09 — GALLERY PREVIEW

Headline:

# A STOP WORTH REMEMBERING.

Use a premium gallery composition:

- One large image
- Several smaller images
- Horizontal movement
- Subtle image zoom
- Fullscreen viewer

CTA:

**VIEW GALLERY**

---

# 21. SECTION 10 — REVIEWS

Use actual Google Business reviews only when authorized and technically appropriate.

Do not fabricate testimonials.

Show:

- Rating
- Review count if verified
- 3–6 selected reviews
- Reviewer first name/initial if permitted

If review data is unavailable, use a placeholder component rather than fake reviews.

---

# 22. SECTION 11 — LOCATION PREVIEW

Headline:

# FIND YOUR NEST.

Show:

- Location
- Map
- Highway/toll-plaza context
- Directions CTA

Visual storytelling:

```text
HIGHWAY
   ↓
TOLL / TRAVEL ROUTE
   ↓
HIGHWAY NEST
   ↓
BREAK
   ↓
BACK ON THE ROAD
```

Do not invent exact distances or route claims.

---

# 23. SECTION 12 — FINAL CTA

Large closing section:

# YOUR JOURNEY DESERVES A BREAK.

Buttons:

**GET DIRECTIONS**

**EXPLORE MENU**

Support:

**OPEN 24/7** — only if confirmed.

---

# 24. MENU PAGE

The Menu page should feel like a premium digital menu, not a PDF.

Categories:

```text
ALL
COFFEE
TEA
SNACKS
FOOD
BEVERAGES
```

Features:

- Search/filter
- Category switching
- Responsive cards
- Image
- Item name
- Description
- Price
- Add button
- Optional dietary labels if verified

Use local structured data initially.

Example:

```ts
type MenuItem = {
  id: string;
  name: string;
  category: string;
  description?: string;
  price?: number;
  image?: string;
  available: boolean;
};
```

---

# 25. ORDER PAGE

POC ordering flow:

```text
MENU
 ↓
ADD ITEM
 ↓
CART
 ↓
CUSTOMER DETAILS
 ↓
ORDER SUMMARY
 ↓
WHATSAPP
```

Cart example:

```text
YOUR BREAK

Filter Coffee       ×2
Sandwich             ×1
Water                ×2

-------------------------
TOTAL                ₹XXX

[ SEND ORDER ]
```

For POC:

- No payment gateway required.
- No POS integration required.
- No customer account required.
- WhatsApp order generation is sufficient.

Create a clean WhatsApp message from cart data.

Do not expose secrets in frontend code.

---

# 26. EXPERIENCE PAGE

Purpose:

Sell the feeling of Highway Nest.

Sections:

1. Hero — The Nest
2. What Highway Nest is
3. Highway traveler experience
4. Coffee / tea / snacks
5. Outdoor seating
6. Evening atmosphere
7. Family/traveler facilities
8. 24/7 identity
9. Gallery
10. CTA to Visit

Suggested headline:

# MORE THAN A COFFEE STOP.

Do not invent history or claims.

---

# 27. GALLERY PAGE

Use an immersive gallery.

Features:

- Masonry/grid
- Horizontal scroll option
- Fullscreen viewer
- Keyboard navigation on desktop
- Swipe on mobile
- Lazy loading
- Optimized images
- Captions only where useful

Categories can include:

- Exterior
- Coffee
- Food
- Seating
- Evening
- Highway
- Family

Use authentic images.

---

# 28. VISIT PAGE

Primary purpose:

Get travelers to Highway Nest.

Sections:

### FIND YOUR NEST

- Business name
- Address
- Map
- Directions

### CONTACT

- Phone
- WhatsApp
- Social links if verified

### OPENING STATUS

- 24/7 if verified

### FACILITIES

Verified facilities only.

CTA:

# GET DIRECTIONS

Use Google Maps integration or an approved Google Maps URL.

Do not embed API keys directly into source code.

---

# 29. BACKEND / TECH STACK

## Frontend

- Next.js
- TypeScript
- App Router
- Tailwind CSS
- Framer Motion
- Lucide icons

## Backend

- Node.js
- TypeScript
- REST API initially
- Use Express, Fastify or NestJS only after choosing one deliberately
- Do not create unnecessary backend complexity for the POC

Recommended separation:

```text
/apps
  /web
  /api
```

Or, if the POC does not require a separate backend:

```text
Next.js app
  ├── UI
  ├── server actions / route handlers
  └── Node.js-compatible server runtime
```

The architecture must remain easy to expand later.

---

# 30. DATABASE

For production expansion:

**PostgreSQL**

Suggested future entities:

```text
Business
Location
MenuCategory
MenuItem
Order
OrderItem
Customer
Review
GalleryImage
Facility
OpeningHours
Contact
```

For the initial POC, do not build a database unless it materially improves the demo.

Use structured seed/demo data.

---

# 31. FUTURE ADMIN SYSTEM

Do not build this in the POC unless specifically requested.

Future admin should allow:

- Menu management
- Price management
- Availability
- Gallery uploads
- Opening hours
- Facility management
- Order management
- Contact information
- Reviews
- Analytics

The frontend architecture should not prevent this later.

---

# 32. PERFORMANCE REQUIREMENTS

The website must not sacrifice performance for animations.

Requirements:

- Next/Image
- WebP/AVIF where appropriate
- Lazy load below-fold images
- Avoid huge unoptimized videos
- Avoid excessive client components
- Keep animations GPU-friendly
- Respect reduced-motion preferences
- Minimize JavaScript where possible
- Avoid unnecessary libraries
- Mobile performance is a priority

Target:

- Fast first render
- Strong Core Web Vitals
- Smooth 60fps interactions where possible
- No long blank loading screen

---

# 33. ACCESSIBILITY

Implement:

- Semantic HTML
- Keyboard navigation
- Visible focus states
- Alt text
- Good contrast
- ARIA only when necessary
- Form labels
- Accessible buttons
- Reduced motion support
- Touch-friendly mobile targets

Do not make the website beautiful but inaccessible.

---

# 34. SEO

Set up:

- Page titles
- Meta descriptions
- Open Graph metadata
- Twitter/X metadata where appropriate
- Canonical URLs
- Sitemap
- Robots
- LocalBusiness / Restaurant / Cafe structured data only when accurate
- Location-specific SEO structure
- Proper heading hierarchy

Do not keyword-stuff.

Suggested positioning:

**Highway Nest — 24/7 Coffee, Tea & Snacks by the Highway**

Only use exact location/address details after verification.

---

# 35. SECURITY

Never commit:

- API keys
- Google private credentials
- WhatsApp secrets
- Database passwords
- Environment secrets

Use:

```text
.env.local
```

and environment variables.

Add:

```text
.env.example
```

with placeholder names only.

Validate all user-submitted data.

Sanitize generated messages.

---

# 36. RESPONSIVE DESIGN

Design mobile first.

Breakpoints should support:

- Small phones
- Large phones
- Tablets
- Laptops
- Large desktop screens

The mobile experience is especially important because travelers may discover the website from a phone.

The first mobile screen should make these actions obvious:

**MENU**

**ORDER**

**DIRECTIONS**

---

# 37. ANIMATION SYSTEM

Use Framer Motion consistently.

Recommended animation principles:

### Page load
Short fade/slide.

### Hero
Subtle image scale from 1.03 → 1.0.

### Scroll reveal
Opacity + translate, restrained.

### Cards
Small lift/scale on hover.

### Gallery
Smooth horizontal movement.

### Menu filtering
Layout animation.

### Cart
Slide/fade.

### Navigation
Transparent → solid/glass on scroll.

### Day/night
Slow visual transition.

Do NOT animate every element independently.

---

# 38. 3D RULE

3D is optional.

Use 3D only if it genuinely improves the experience.

Priority:

```text
Real photography
     ↓
Typography
     ↓
Motion
     ↓
Micro-interaction
     ↓
Optional 3D
```

Never build a heavy WebGL scene just to make the website look expensive.

---

# 39. IMAGE RULES

The real Highway Nest location should be the visual source of truth.

Preferred:

1. Owner-provided photos
2. Approved Google Business imagery where permitted
3. Approved original photography
4. Licensed stock only when needed
5. AI-generated imagery only for clearly conceptual/non-factual visuals

Do not use AI to fabricate actual facilities, food, staff or business conditions and present them as real.

---

# 40. CONTENT RULE

Never invent:

- Prices
- Phone numbers
- Reviews
- Opening hours
- Menu items
- Facilities
- Historical claims
- Exact distance from toll plaza
- Awards
- Certifications
- Social metrics

Use:

```text
[VERIFY MENU]
[VERIFY PRICE]
[VERIFY PHONE]
[VERIFY HOURS]
```

during development when information is missing.

---

# 41. POC DATA STRATEGY

Create:

```text
/src/data/
  menu.ts
  facilities.ts
  gallery.ts
  business.ts
  reviews.ts
```

Keep content separate from UI components.

This will make future CMS/backend integration easier.

---

# 42. COMPONENT ARCHITECTURE

Suggested structure:

```text
src/
  app/
    page.tsx
    menu/
      page.tsx
    order/
      page.tsx
    experience/
      page.tsx
    gallery/
      page.tsx
    visit/
      page.tsx

  components/
    layout/
      Navbar.tsx
      Footer.tsx
      MobileQuickBar.tsx

    hero/
      Hero.tsx

    home/
      QuickActions.tsx
      HighwayBreak.tsx
      ChooseYourBreak.tsx
      MenuPreview.tsx
      DayNightStory.tsx
      OutdoorSeating.tsx
      FacilitiesBento.tsx
      GalleryPreview.tsx
      Reviews.tsx
      LocationPreview.tsx
      FinalCTA.tsx

    menu/
      MenuCard.tsx
      MenuFilters.tsx
      CartButton.tsx

    order/
      Cart.tsx
      OrderSummary.tsx
      CustomerForm.tsx

    gallery/
      GalleryGrid.tsx
      Lightbox.tsx

    location/
      MapSection.tsx
      DirectionsButton.tsx

    ui/
      Button.tsx
      Container.tsx
      SectionHeading.tsx
      Badge.tsx
```

Adjust structure if a better architecture is justified.

---

# 43. CODE QUALITY

Claude must:

- Use TypeScript strictly.
- Avoid `any` unless genuinely unavoidable.
- Create reusable components.
- Avoid duplicated markup.
- Keep business data separate from presentation.
- Keep client components to a minimum.
- Comment only where reasoning is non-obvious.
- Use clear naming.
- Keep files reasonably sized.
- Avoid giant monolithic components.

---

# 44. DO NOT OVERENGINEER THE POC

Do NOT add:

- Authentication
- Customer accounts
- Payment gateway
- POS
- Complex CMS
- AI chatbot
- Loyalty program
- Delivery platform
- Reservation system
- Complex analytics dashboard

unless explicitly requested.

The POC should demonstrate the experience, not become a full SaaS product.

---

# 45. TARGET COMMERCIAL POSITIONING

The design target is approximately:

**₹1,00,000 Indian-market website quality.**

This is achieved through:

- Original visual direction
- High-quality responsive design
- Strong homepage storytelling
- Real brand integration
- Digital menu
- Interactive cart
- WhatsApp ordering
- Location UX
- Premium gallery
- Motion system
- Day/night storytelling
- SEO foundation
- Performance
- Accessibility
- Mobile-first UX

Do not add random pages simply to justify the price.

---

# 46. FUTURE PRODUCTION TIERS

## POC

Approximate positioning:

**₹80,000–₹1,25,000**

Includes the six-page experience and interactive POC features.

## Production V1

Approximate positioning:

**₹1,50,000–₹2,50,000**

Potential additions:

- CMS
- Real menu management
- Analytics
- Better SEO implementation
- Production content
- Contact integrations
- Real order management

## Full digital ordering platform

Approximate positioning:

**₹2,50,000–₹4,00,000+**

Potential additions:

- Payment
- POS
- Kitchen/order dashboard
- Order tracking
- Admin panel
- Customer history
- Offers
- Loyalty
- Multi-location support

These are commercial planning estimates, not fixed quotes.

---

# 47. DEVELOPMENT PHASES

## PHASE 1 — FOUNDATION

- Initialize project
- Configure Next.js
- Configure TypeScript
- Configure Tailwind
- Configure fonts
- Configure design tokens
- Add logo
- Create layout
- Create navigation
- Create footer
- Create responsive system

## PHASE 2 — HOMEPAGE

Build all homepage sections.

Do not move on until the homepage looks production quality.

## PHASE 3 — MENU

Build categories, cards and responsive filtering.

## PHASE 4 — ORDER

Build cart and WhatsApp order generation.

## PHASE 5 — EXPERIENCE / GALLERY / VISIT

Complete remaining pages.

## PHASE 6 — MOTION POLISH

Add:

- Scroll reveals
- Image transitions
- Hover interactions
- Navigation transitions
- Gallery motion
- Day/night storytelling

## PHASE 7 — QUALITY

Run:

- Responsive testing
- Accessibility testing
- Performance testing
- SEO checks
- Link checks
- Form checks
- Console error checks

## PHASE 8 — FINAL DEMO

Test the complete customer journey:

```text
LAND
 ↓
UNDERSTAND HIGHWAY NEST
 ↓
VIEW MENU
 ↓
ADD ITEM
 ↓
OPEN CART
 ↓
GENERATE WHATSAPP ORDER
 ↓
VIEW LOCATION
 ↓
GET DIRECTIONS
```

---

# 48. ACCEPTANCE CRITERIA

The POC is not finished until:

### Brand
- Logo is correctly used.
- Brand colors feel connected to physical signage.
- No accidental logo distortion.

### UX
- User understands what Highway Nest is within 5 seconds.
- 24/7 positioning is obvious once verified.
- Menu is easy to find.
- Directions are easy to find.
- Mobile quick actions work.

### Design
- No generic template feeling.
- No inconsistent components.
- Typography is consistent.
- Spacing is consistent.
- Images are high quality.
- Animations are restrained.

### Functionality
- Navigation works.
- Menu filters work.
- Add-to-cart works.
- Cart updates correctly.
- WhatsApp order generation works.
- Gallery works.
- Directions link works.
- All buttons have real destinations/actions.

### Technical
- No TypeScript errors.
- No console errors.
- No broken images.
- No broken links.
- Responsive on major screen sizes.
- Good loading performance.

---

# 49. IMPORTANT CLAUDE WORKING RULES

When working on this project:

1. **Do not immediately start coding if the architecture is unclear.**
2. Inspect the repository before changing files.
3. Reuse existing components where appropriate.
4. Do not overwrite working code unnecessarily.
5. Make changes in logical phases.
6. After each major phase, run the project and inspect the result.
7. Fix errors before continuing.
8. Do not use placeholder assets when a supplied real asset is available.
9. Do not invent business facts.
10. Do not copy MotionSites templates.
11. Keep the design original to Highway Nest.
12. Prioritize mobile experience.
13. Prioritize performance.
14. Keep animations purposeful.
15. Do not add features simply because they are technically possible.

---

# 50. FINAL DESIGN TEST

Before calling the POC complete, ask:

> If the Highway Nest owner sees this website without being told how much it cost, does it visually and functionally feel like a serious ₹1 lakh professional website?

If the answer is no:

**Do not add random features.**

Instead improve:

- Art direction
- Typography
- Photography
- Spacing
- Interaction quality
- Mobile UX
- Content hierarchy
- Animation timing
- Conversion flow
- Performance

---

# 51. FINAL PRODUCT STATEMENT

The finished experience should communicate:

> **Highway Nest is where the journey pauses — not where the experience ends.**

A traveler should be able to:

**Discover Highway Nest → See what is available → Explore the menu → Order → Relax → Find the location → Continue the journey.**

The website should feel like a digital extension of the real place:

**24/7 • Highway • Coffee • Tea • Snacks • Outdoor Seating • Travel • Refresh • Relax**

---

# MASTER BUILD COMMAND

When implementation begins, use this order:

```text
1. Inspect repository
2. Establish architecture
3. Establish design tokens
4. Prepare Highway Nest logo/assets
5. Build global layout
6. Build homepage
7. Build menu
8. Build order flow
9. Build experience
10. Build gallery
11. Build visit/location
12. Add motion
13. Add SEO
14. Optimize performance
15. Test mobile
16. Test desktop
17. Fix all errors
18. Final visual polish
19. Final production check
```

**Do not declare the project complete until the complete customer journey works end-to-end.**
