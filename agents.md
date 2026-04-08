# HongHaiTech Yoga Studio Website - Project Memory

## 1. Project Summary
- **Project name:** HongHaiTech Yoga Studio Website
- **Product type:** Responsive yoga studio marketing website
- **Source of truth for design:** Figma file
  - [Yoga Studio - Community](https://www.figma.com/design/OLEpSfWT73NE6XHlWuzjL8/Yoga-Studio--Community-?node-id=0-1&p=f&t=MUcc9K5pieoJU2Nn-0)
- **Primary goal:** Convert the Figma design into production-ready code with ReactJS + TailwindCSS while preserving the intended UI/UX.
- **Target audience:** Yoga studio visitors looking for class info, instructors, schedule, pricing, and contact/book actions.
- **Current status:** Design-to-code planning and project documentation stage.
- **Last updated:** 2026-04-08

## 2. Product Direction
This website should feel:
- Calm, welcoming, and premium
- Spacious and easy to scan on mobile
- Visually soft, with natural shapes, rounded cards, and gentle shadows
- Content-led first, with clear calls to action for booking and contact

The UI should avoid generic corporate styling. It should look like a modern wellness brand with strong visual hierarchy, soft motion, and photography-driven sections.

## 3. Expected Information Architecture
The site is expected to include these sections:
1. **Header / Navbar**
   - Brand logo
   - Navigation links
   - Primary CTA such as `Book Class`

2. **Hero**
   - Large visual background or banner image
   - Short headline about joining the yoga community
   - Supporting copy
   - CTA buttons like `Book Class` and `Learn More`

3. **About**
   - Studio story
   - Mission / values
   - Supporting imagery

4. **Classes / Services**
   - Class cards
   - Yoga styles such as Hatha, Vinyasa, Yin, or similar
   - Duration, intensity, and pricing or session details

5. **Schedule / Timetable**
   - Weekly schedule table or card grid
   - Mobile-friendly fallback layout

6. **Instructors**
   - Instructor profile cards
   - Photos, short bios, specialties

7. **Testimonials**
   - Quote cards or carousel
   - Trust-building social proof

8. **Pricing / Packages**
   - Membership or class package tiers
   - Clear highlight of the recommended plan

9. **Contact**
   - Contact form
   - Studio address, phone, email
   - Map embed or location block if available

10. **Footer**
    - Secondary navigation
    - Social links
    - Newsletter or studio info

## 4. Design System Notes
The Figma design should be treated as the visual reference for the final implementation. When building the code, extract and reuse:

- **Color tokens**
  - Primary brand color
  - Secondary accent color
  - Background, surface, border, and text colors
  - Calm wellness palette with greens, blues, off-whites, and neutrals

- **Typography**
  - Clear sans-serif body text
  - Strong, elegant heading scale
  - Large display text for the hero
  - Consistent line-height and spacing across breakpoints

- **Spacing and layout**
  - Airy composition
  - Section spacing large enough to feel premium
  - Mobile-first grid behavior

- **UI components**
  - Buttons
  - Cards
  - Form inputs
  - Badge/pill labels
  - Navigation links
  - Testimonial and pricing blocks

- **Motion**
  - Fade / slide-in transitions
  - Subtle hover states
  - No distracting or excessive animation

## 5. Technical Stack
- **Frontend:** ReactJS
- **Build tool:** Vite
- **Styling:** TailwindCSS
- **Icons:** Heroicons or equivalent
- **Animation:** Framer Motion where motion adds value
- **Routing:** React Router only if the design expands beyond a single landing page

## 6. Implementation Strategy
### Phase 1: Design audit
- Review the Figma file and identify all screens, sections, and reusable patterns.
- Capture the visual language: colors, typography, spacing, button styles, card styles, and imagery treatment.
- Map the Figma structure into a component hierarchy.

### Phase 2: Project scaffolding
- Set up the React/Vite app if it does not already exist.
- Configure Tailwind and base design tokens.
- Add shared layout primitives and reusable UI components.

### Phase 3: Section-by-section build
- Build the homepage in logical blocks:
  - Navbar
  - Hero
  - About
  - Classes
  - Schedule
  - Instructors
  - Testimonials
  - Pricing
  - Contact
  - Footer
- Keep each section responsive and visually consistent.

### Phase 4: Polish
- Refine spacing, typography, and image cropping.
- Add motion carefully.
- Validate hover, focus, and mobile states.

### Phase 5: Verification
- Compare the implementation against the Figma reference.
- Fix layout differences, clipping, text overflow, and inconsistent spacing.
- Check mobile, tablet, and desktop breakpoints.

## 7. Coding Rules
- Build reusable components instead of duplicating markup.
- Keep Tailwind class names readable and grouped logically.
- Prefer semantic HTML and accessible interaction states.
- Avoid hardcoding design values when a token or shared utility can be used.
- Keep the homepage performance-friendly and image-aware.
- Do not overcomplicate the first version with unnecessary backend features.

## 8. Suggested File Structure
If the app is scaffolded from scratch, a practical structure is:
- `src/components/`
- `src/sections/`
- `src/pages/`
- `src/data/`
- `src/styles/`
- `src/assets/`

Suggested split:
- `components` for small reusable UI pieces
- `sections` for homepage blocks
- `data` for class cards, testimonials, instructors, and pricing content

## 9. Content Data To Collect From Figma
Before final implementation, capture:
- Brand name and logo usage
- Exact headline and subheadline copy
- Final CTA labels
- Class names and pricing
- Instructor names and bios
- Testimonial text
- Contact information
- Any custom iconography or photography style

## 10. Quality Checklist
- Responsive on mobile, tablet, and desktop
- Typography matches the Figma hierarchy
- Buttons and cards are visually consistent
- Sections align cleanly with enough breathing room
- Forms are usable and accessible
- No clipped text, broken grids, or awkward image crops
- Motion feels calm and intentional

## 11. Notes For Future Work
- This file is the lightweight project memory for future coding sessions.
- Update this file whenever the Figma scope changes, new sections are added, or the stack changes.
- If a later task requires exact Figma extraction, use this document as the starting context instead of re-discovering the entire project.

