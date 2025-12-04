# Schröder Direkt Design Guidelines

## Design Approach
**Reference-Based**: Agricultural/Regional marketplace aesthetic inspired by Airbnb's approachable card-based layouts combined with clean data presentation for the farmer dashboard (Linear-inspired clarity for utility sections).

## Core Design Principles
1. **Trust & Transparency**: Regional authenticity through clean layouts, real product imagery, and clear farm attribution
2. **Dual Experience**: Consumer marketplace (warm, inviting) + Farmer dashboard (functional, efficient)
3. **German Market Focus**: Professional yet approachable, emphasizing quality and tradition

## Typography
- **Primary Font**: System fonts via Tailwind defaults
- **Hierarchy**:
  - H1: `text-3xl md:text-4xl font-bold tracking-tight`
  - H2: `text-xl md:text-2xl font-semibold`
  - H3: `text-sm font-semibold`
  - Body: `text-sm text-slate-700`
  - Labels: `text-xs text-slate-500`
  - Micro: `text-[11px]`

## Layout System
- **Container**: `max-w-6xl mx-auto px-4`
- **Spacing**: Use Tailwind units 1, 2, 3, 4, 5, 6, 8, 10, 12 for consistency
- **Section Padding**: `py-10 md:py-12` for major sections
- **Card Padding**: `p-4 md:p-5` for content cards

## Color Palette
- **Primary Action**: emerald-600, emerald-700 (hover)
- **Backgrounds**: slate-50 (page), white (cards), slate-900 (sidebar/footer)
- **Success/Status**: emerald-50/emerald-800 (badges)
- **Warning**: amber-50/amber-800
- **Text**: slate-900 (primary), slate-700 (body), slate-600 (secondary), slate-500 (labels)
- **Borders**: slate-100, slate-200

## Component Library

### Navigation Header
- Sticky `top-0 z-20`, white background with `shadow-sm`
- Logo + brand name (h-8), horizontal nav links (hidden on mobile)
- Right-aligned CTAs: outlined Login + solid primary button

### Hero Section
- Two-column grid on desktop (`md:grid-cols-2`)
- Left: Bold headline with emerald accent line, descriptive text, dual CTAs (primary + outlined)
- Right: Large product/farm image in `rounded-3xl` container with floating stats card positioned absolutely

### Product Cards
- `rounded-2xl shadow-sm border border-slate-100`
- Image: `h-36 w-full object-cover`
- Content: `p-4` with title, meta info, price, CTA
- Grid: `grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5`
- Hover: `hover:shadow-md transition-shadow`

### Farm Cards
- `bg-slate-50 rounded-2xl p-4 border border-slate-100`
- Small uppercase label, farm name, offerings, location badge
- Badge: `text-[11px] text-emerald-800 bg-emerald-50 px-2 py-1 rounded-full`

### Farmer Dashboard
- Sidebar: `w-60 bg-slate-900 text-slate-100` with logo, nav sections, user info
- Content: KPI cards in 4-column grid, data table, order list
- Status badges: emerald (active), amber (processing), slate (paused)

### Forms & Inputs
- `rounded-xl border border-slate-200 px-3 py-2 text-sm`
- Focus: `focus:ring-2 focus:ring-emerald-500`
- Buttons: `rounded-full` with `px-4 py-2`
- Primary: `bg-emerald-600 text-white hover:bg-emerald-700`
- Secondary: `border border-slate-300 hover:border-emerald-600`

### Information Cards
- White background, `rounded-2xl md:rounded-3xl border border-slate-100 p-4 md:p-6`
- Details/Accordion: `<details>` with similar styling

### Footer
- `bg-slate-900 text-slate-200 text-xs`
- Single row with copyright + links on desktop, stacked on mobile

## Images
- **Hero**: Large lifestyle image showing fresh produce/farm scenes (Pexels source)
- **Product Cards**: Square crop product photos showing items clearly
- **Farm Profiles**: Wide landscape shots of farms, fields, livestock
- **Placement**: Hero section, product grids, farm showcases, individual product pages
- All images use `object-cover` for consistent aspect ratios

## Interactions
- **Hover States**: Subtle shadow increases, border color changes to emerald-600, text underlines
- **Buttons**: Background darkens (emerald-700), border shifts to emerald on secondary
- **Cards**: Shadow elevation on hover for clickable items
- **No animations**: Keep interface snappy and static

## Accessibility
- Semantic HTML throughout
- Proper form labels with `for` attributes  
- Focus states via Tailwind ring utilities
- ARIA where appropriate (minimal use, rely on semantic HTML)

## Mobile Responsiveness
- Single column layouts below `md:` breakpoint
- Hamburger menu pattern (nav hidden on mobile)
- Generous touch targets (min 44px for buttons)
- Readable text sizes (never below 11px)
- Stack grid items vertically on mobile