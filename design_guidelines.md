# ReachGen AI Dashboard - Design Guidelines

## Design Approach

**Selected Approach:** Modern Enterprise Design System  
**Primary Inspiration:** Linear (typography, spacing) + Vercel (layout precision) + Stripe (data clarity)  
**Rationale:** Enterprise SaaS dashboard requiring data clarity, professional aesthetics, and sophisticated interaction patterns for AI-powered workflow management.

**Core Design Principles:**
- Data-first hierarchy: Information clarity over decoration
- Precision spacing: Every element purposefully placed
- Progressive disclosure: Complex data revealed contextually
- Enterprise professionalism with modern polish

---

## Typography System

**Font Families:**
- Primary: Inter (via Google Fonts) - UI text, forms, data tables
- Display: Cal Sans or similar geometric sans - page titles, hero headlines
- Monospace: JetBrains Mono - JSON viewers, technical data

**Type Scale:**
- Hero Display: 4xl-6xl (56-72px), font-weight 700
- Page Titles: 3xl-4xl (36-48px), font-weight 600
- Section Headers: xl-2xl (24-32px), font-weight 600
- Card Titles: lg-xl (18-24px), font-weight 500
- Body Text: base (16px), font-weight 400
- Labels: sm (14px), font-weight 500
- Metadata/Captions: xs-sm (12-14px), font-weight 400

**Line Heights:** Generous spacing for readability - 1.6 for body, 1.2 for headlines

---

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16, 24  
**Example Usage:** p-4, gap-6, mb-8, py-12, space-y-16

**Container Strategy:**
- Max-width: max-w-7xl for main content areas
- Page padding: px-6 md:px-12 lg:px-16
- Section vertical spacing: py-16 md:py-24

**Grid Patterns:**
- Landing: Full-width hero, then max-w-6xl centered sections
- Agents: Single column form (max-w-2xl) → Full-width results grid
- Evaluation: Full-width data table within max-w-7xl container

---

## Component Library

### Navigation Bar
- Fixed top position with backdrop blur
- Height: h-16
- Container: Full-width with max-w-7xl inner content
- Layout: Logo/title left, nav links center, action button right
- Typography: Medium weight (500), text-sm
- Spacing: gap-8 between nav items

### Hero Section (Landing Page)
- Height: min-h-screen with flex centering
- Two-column layout on desktop (grid-cols-2), stacked on mobile
- Left: Headline (display font), subtitle (lg), CTA buttons
- Right: Large hero image showing AI/data analytics visualization
- Vertical spacing: space-y-8 for content flow
- **Image:** Abstract visualization of AI analyzing business data - network graphs, glowing nodes, data streams. Professional, tech-forward aesthetic. Position: Right side on desktop, above content on mobile.

### Form Components (Agents Page)
- Card-based form container with subtle border
- Label above input pattern, labels font-medium text-sm
- Input fields: Full-width with h-12, rounded corners (rounded-lg)
- Textarea: min-h-32 for descriptions
- Field spacing: space-y-6 between form groups
- Submit button: Full-width md:w-auto, h-12, rounded-lg
- Loading state: Button with spinner, disabled styling

### Results Display (Priority Companies)
- Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Card structure per company with padding p-6, rounded-xl
- Badge system for priority:
  - High: Bold text, slightly larger size
  - Medium: Regular weight
  - Low: Lighter appearance
- Card header: Company name (font-semibold, text-lg)
- URL: Clickable link with hover underline
- Spacing: gap-6 between cards, mb-24 for section

### Data Table (Evaluation UI)
- Container: Overflow-x-auto with shadow on scroll
- Header row: Sticky top, font-medium, text-sm
- Cell padding: px-4 py-3 for comfortable data density
- Row hover: Subtle background transition
- Alternating row treatment for scannability
- Column widths: 
  - Trace ID: Fixed narrow (w-32)
  - Name/Timestamp: Medium (w-48)
  - Input/Output: Expandable with max-width, collapsible
  - Category/Status: Dropdown inline (w-40)
  - Actions: Fixed right (w-24)

### Collapsible JSON Viewer
- Trigger: "View JSON" button with chevron icon
- Expanded state: Monospace font, max-height with scroll
- Background: Subtle code block treatment
- Padding: p-4, rounded-lg
- Syntax: Plain text with proper whitespace preservation

### Editable Components
- Inline editing pattern for category/status
- Dropdown: Custom styled select with rounded corners
- Save button: Small, positioned adjacent to edited field
- Success indicator: Brief green checkmark animation

### Toast Notifications
- Position: Fixed top-right with stack
- Width: w-96
- Height: Auto-fit content, min-h-16
- Animation: Slide-in from right
- Icons: Success (checkmark), Error (alert), Info (i)
- Duration: 4 seconds auto-dismiss
- Spacing: gap-3 in stack

### Filter Bar (Evaluation UI)
- Horizontal layout: flex gap-4
- Positioned above table with mb-6
- Filter chips for categories (rounded-full, small padding)
- Search input: w-64, h-10, with search icon
- Clear filters button: Text button, right-aligned

### Cards (General)
- Border: Subtle, 1px
- Border radius: rounded-xl (12px)
- Padding: p-6 for standard cards, p-8 for feature cards
- Shadow: Minimal elevation, increases on hover
- Spacing between cards: gap-6 in grids

### Buttons
**Primary:** 
- Height: h-12
- Padding: px-6
- Border radius: rounded-lg
- Font: font-medium text-base
- Full-width on mobile, auto-width on desktop

**Secondary:**
- Similar dimensions to primary
- Border: 2px solid
- Transparent background

**Text/Ghost:**
- No background, no border
- Padding: px-4 py-2
- Underline on hover

**Buttons over images:** Background blur (backdrop-blur-md), semi-transparent background

### Loading States
- Spinner: Size-appropriate for context (h-5 for buttons, h-12 for page)
- Skeleton screens: For table rows during fetch
- Pulse animation on loading cards
- Disabled button state: Reduced opacity (opacity-50)

---

## Page-Specific Layouts

### Landing Page
**Structure:**
1. Hero Section (full viewport)
   - Two-column: Content left, hero image right
   - Headline: "ReachGen — AI-Powered Prospect Intelligence"
   - Subheadline: 2-3 sentence value proposition
   - CTA buttons: "Start Demo" (primary), "Learn More" (secondary)
   
2. Features Overview (py-24)
   - Three-column grid on desktop
   - Icon + title + description pattern
   - Features: Automated Research, LLM Agents, Smart Prioritization

3. How It Works (py-24)
   - Numbered steps in horizontal layout
   - Step cards with large numbers, titles, descriptions

4. CTA Section (py-16)
   - Centered content, max-w-3xl
   - Headline, supporting text, primary button

### Agents Page (Marketer Graph)
**Structure:**
1. Page header with title and description (mb-12)
2. Form card (max-w-2xl, centered, mb-16)
   - Product name input
   - Description textarea
   - Features input (with helper text)
   - Competitors input
   - Submit button with loading state

3. Results section (conditional visibility)
   - Section title: "Prioritized Companies"
   - Filter/sort controls
   - Company cards grid (3 columns desktop)
   - Each card: Priority badge, name, URL, summary preview

4. Footer CTA: "View All Traces" button linking to Evaluation

### Evaluation UI Page
**Structure:**
1. Page header with actions (mb-8)
   - Title: "Trace Evaluator"
   - Button group: "Fetch All", "Fetch by Category"

2. Filter bar (mb-6)
   - Category filter dropdown
   - Status filter dropdown  
   - Search input
   - "Clear Filters" text button

3. Data table (full-width)
   - Sticky header
   - Rows with inline editing
   - Collapsible JSON viewers
   - Save buttons per row
   - Pagination at bottom (if needed)

4. Empty state: Centered message when no traces

---

## Responsive Behavior

**Breakpoints:**
- Mobile: Base (< 768px) - Single column, stacked layout
- Tablet: md (768px+) - Two columns where appropriate
- Desktop: lg (1024px+) - Full grid layouts, three columns
- Wide: xl (1280px+) - Maximum content width enforced

**Mobile Adaptations:**
- Navigation: Hamburger menu
- Forms: Full-width inputs
- Tables: Horizontal scroll with sticky first column
- Cards: Single column stack
- Buttons: Full-width on mobile

---

## Interactive States

**Hover:** Subtle elevation increase on cards, underline on links, slight scale on buttons
**Active:** Reduced scale (0.98), deeper shadow
**Focus:** Visible outline for keyboard navigation (2px offset)
**Disabled:** opacity-50, cursor-not-allowed
**Loading:** Opacity reduction, spinner or skeleton

---

## Animations

**Minimal, purposeful motion:**
- Page transitions: None (instant navigation)
- Collapsible sections: 200ms ease-out height transition
- Toast notifications: 300ms slide-in
- Hover effects: 150ms ease transitions
- Loading spinners: Continuous rotation

**No scroll-triggered animations** - maintain performance for data-heavy pages

---

## Images

**Hero Image (Landing):**
- Description: High-quality, modern 3D rendered visualization showing AI/ML concepts - interconnected nodes, data streams flowing, abstract business intelligence graphics. Professional tech aesthetic with depth and dimensionality.
- Placement: Right side of hero section (50% width desktop), full-width above content on mobile
- Treatment: Sharp, full-resolution, no filters

**No other images required** - Focus on data visualization through the application's actual results