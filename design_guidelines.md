# Design Guidelines: AI College Admission Recommendation System

## Design Approach
**Design System**: Material Design principles with modern clean aesthetics
**Rationale**: Information-dense educational application requiring clarity, efficiency, and trust. Focus on data organization, scannability, and guided user journey.

## Typography Hierarchy
**Font Families**:
- Primary: Inter (headings, UI elements)
- Secondary: System UI (body text, forms)

**Scale**:
- Page Titles: text-4xl font-bold
- Section Headers: text-2xl font-semibold
- Card Titles: text-xl font-semibold
- Body Text: text-base
- Labels/Metadata: text-sm text-gray-600
- Small Print: text-xs

## Layout System
**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, and 16
- Component padding: p-6 to p-8
- Section gaps: space-y-8 to space-y-12
- Card spacing: gap-6
- Form field spacing: space-y-4

**Container Strategy**:
- Main container: max-w-7xl mx-auto px-4
- Form sections: max-w-3xl
- Recommendation grid: Full width within container

## Core Application Sections

### 1. Hero Section (Compact)
- Height: 40vh minimum
- Clean gradient background (educational blues/purples)
- Centered content with clear value proposition
- Main heading: "Find Your Perfect College Match"
- Subheading explaining AI-powered personalized recommendations
- CTA button: "Start Your Journey" scrolling to form
- Trust indicator: "Analyzing 20+ top institutions across India"

### 2. Student Profile Form (Primary Focus)
**Layout**: Single-column centered form (max-w-3xl)

**Sections with clear visual separation**:
- Academic Performance (Grid: 2 columns on desktop)
  - 12th Grade Percentage
  - EAMCET Score
  - JEE Score
- Preferences (Grid: 2 columns on desktop)
  - Preferred State (Dropdown with all Indian states)
  - Budget Range (Slider or select)
  - Specialization (Multi-select chips)
- Extracurriculars (Textarea)
- Personal Statement (Optional textarea)

**Form Design**:
- Floating labels on inputs
- Clear field grouping with subtle background cards (bg-gray-50)
- Progressive disclosure for optional fields
- Validation feedback inline
- Large "Get Recommendations" button at bottom

### 3. Recommendations Display
**Layout**: Two-column desktop (sidebar + main), single-column mobile

**Sidebar (Filters & Summary)**:
- Sticky positioning
- Applied filters display
- Match statistics
- State filter checkboxes
- Budget range adjustment

**Main Area (College Cards)**:
- Grid layout: grid-cols-1 md:grid-cols-2 gap-6
- Each card contains:
  - College logo placeholder (w-16 h-16)
  - College name (text-xl font-semibold)
  - Location with pin icon
  - Match percentage badge (top-right, colored based on match: 80%+ green, 60-79% yellow, below orange)
  - Key highlights (3-4 bullet points with icons)
  - Fees range
  - Deadline countdown (if upcoming)
  - "View Details" button
  - External link icon indicating redirect

**Card Interaction**:
- Hover: subtle shadow elevation
- Click: Opens college website in new tab
- Border: Colored accent based on match percentage

### 4. Detailed College View (Modal/Slide-over)
When clicking a recommendation card:
- Full-height slide-over panel from right
- Comprehensive information sections:
  - Header with college name, logo, location
  - Eligibility criteria checklist (user's match highlighted)
  - Admission deadlines timeline
  - Specializations offered (chips)
  - Fee structure table
  - Scholarship opportunities (expandable cards)
  - Application requirements checklist
  - Official website link (prominent button)

## Component Library

### Cards
- Border: border border-gray-200
- Radius: rounded-lg
- Padding: p-6
- Shadow: shadow-sm hover:shadow-md transition

### Buttons
- Primary: Solid filled, rounded-lg, px-6 py-3
- Secondary: Outlined, same sizing
- Icon buttons: rounded-full for filters

### Badges
- Rounded-full, px-3 py-1, text-xs font-medium
- Color-coded by context (match %, status, etc.)

### Form Inputs
- Border: border-2 focus:border-blue-500
- Radius: rounded-md
- Height: h-12 for text inputs
- Consistent focus states

### Progress Indicators
- Multi-step form: Horizontal stepper at top
- Loading states: Skeleton cards while AI processes
- Match percentage: Circular progress rings

## Images
**Hero Section**: Abstract education/technology illustration (students with laptops, graduation cap, network nodes) - centered, w-96 to w-1/2, modern flat illustration style

**College Cards**: Use placeholder for college logos (generic institutional icon if not available)

**Empty States**: Illustration when no recommendations match criteria

## State Management Visuals
- Loading: Pulsing skeleton cards
- Empty: Centered illustration with helpful message
- Error: Alert banner at top with retry option
- Success: Smooth fade-in of recommendation cards

## Accessibility
- High contrast text (WCAG AA minimum)
- Form labels always visible
- Clear focus indicators (ring-2 ring-blue-500)
- Keyboard navigation throughout
- Screen reader-friendly badges and status indicators

## Key UX Patterns
- Auto-save form progress (localStorage)
- Real-time validation feedback
- Deadline urgency indicators (color-coded)
- Expandable "Learn More" sections for complex criteria
- Quick filter pills above recommendations
- Persistent header with logo and "Start Over" option