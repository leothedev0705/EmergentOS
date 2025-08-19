# Diff Plan for Premium Fintech UI Upgrade

## Batch A: Theme tokens and UI components

### Config files
- `tailwind.config.ts` - Add premium fintech colors, shadows, and font settings
- `app/globals.css` - Update theme tokens, add gradient helpers, glass card styles
- `app/layout.tsx` - Add Plus Jakarta Sans/Manrope for headings

### UI Components
- `components/ui/GlassCard.tsx` - New component
- `components/ui/Button.tsx` - Update with gradient primary, outline secondary
- `components/ui/Section.tsx` - Update with better spacing and motion
- `components/ui/KPI.tsx` - Add count-up animation
- `components/ui/FeatureIcon.tsx` - Update with circular accent ring
- `components/ui/LottiePlayer.tsx` - Add Lottie integration

## Batch B: Navbar/Footer and Data Files

### Components
- `components/Navbar.tsx` - Sticky with blur, gradient button
- `components/Footer.tsx` - Dark surface, 4 columns, risk line

### Data Files
- `data/kpis.json` - Update with realistic finance KPIs
- `data/features.json` - Add CRM, client relations, insights, timeline features
- `data/pricing.json` - Add Starter/Growth/Enterprise tiers
- `data/faqs.json` - Add security, billing, implementation FAQs
- `data/testimonials.json` - Add 4-6 testimonials
- `data/case-studies.json` - Add problem→solution→result case studies
- `data/blog.json` - Add blog/resources posts

## Batch C: Home and Products Pages

### Pages
- `app/page.tsx` - Update home page with all sections
- `app/products/page.tsx` - Update products page with feature tiles and Lottie

## Batch D: Additional Pages

### Pages
- `app/pricing/page.tsx` - Update with 3 tiers, highlight, savings badge
- `app/about/page.tsx` - Add company overview, founders with avatars
- `app/case-studies/page.tsx` - Update list view
- `app/case-studies/[slug]/page.tsx` - Update detail view
- `app/resources/page.tsx` - Add blog cards with tags
- `app/compliance/page.tsx` - Add trust badges