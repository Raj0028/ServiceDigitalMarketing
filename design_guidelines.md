# Design Guidelines: Service Digital Marketing Website

## Design Approach
**Reference-Based Approach** - Drawing inspiration from high-performing B2B marketing platforms like HubSpot, Semrush, and Unbounce, combined with the data-driven aesthetic of performance marketing dashboards (Google Ads, Meta Business Suite).

## Core Design Philosophy
Create a bold, performance-driven design that communicates expertise in paid advertising through confident typography, strategic use of data visualization elements, and a polished, professional aesthetic that appeals to businesses seeking measurable results.

## Color Palette

**Primary Colors:**
- Deep Navy Blue: 220 85% 12% (authority, trust, professionalism)
- Electric Blue: 210 100% 55% (energy, digital focus, CTAs)

**Accent Colors:**
- Vibrant Coral: 12 85% 60% (highlights, secondary CTAs)
- Success Green: 145 65% 45% (positive metrics, testimonials)

**Neutrals:**
- Pure White: 0 0% 100%
- Light Gray: 220 15% 96% (backgrounds)
- Medium Gray: 220 10% 65% (secondary text)
- Charcoal: 220 20% 20% (primary text)

**Platform-Specific Accent Colors** (for each platform page hero):
- Facebook: 221 44% 41%
- Instagram: 340 75% 55%
- LinkedIn: 201 100% 35%
- YouTube: 0 100% 50%
- TikTok: 348 100% 59%
- Google: 217 89% 61%
- Reddit: 16 100% 50%
- Snapchat: 51 100% 50%

## Typography

**Primary Font:** Inter (Google Fonts) - Modern, professional, excellent readability
- Hero Headlines: 700 weight, 56-72px (desktop), 36-48px (mobile)
- Section Headlines: 700 weight, 40-48px (desktop), 32px (mobile)
- Subheadings: 600 weight, 24-28px
- Body Text: 400 weight, 16-18px, 1.6 line-height
- Small Text/Labels: 500 weight, 14px

**Secondary Font:** Poppins (Google Fonts) - For statistics and impact numbers
- Stat Numbers: 700 weight, 48-64px

## Layout System
**Spacing Units:** Tailwind units of 4, 6, 8, 12, 16, 20, 24, 32
- Section padding: py-20 (desktop), py-12 (mobile)
- Component spacing: gap-8 to gap-12
- Container max-width: max-w-7xl with px-6

## Component Library

### Navigation
- Fixed top navigation with white background, subtle shadow
- SDM logo (left), platform links dropdown (center), "Get Started" CTA button (right)
- Mobile: Hamburger menu with full-screen overlay

### Homepage Layout

**Hero Section (100vh):**
- Full-width background with abstract data visualization patterns (gradient mesh, subtle grid lines)
- SDM logo integrated prominently
- Powerful headline: "Performance-Driven Paid Advertising That Delivers Results"
- Subheadline emphasizing ROI focus
- Dual CTAs: Primary "Start Your Campaign" (Electric Blue) + Secondary "View Our Work" (outline)
- Floating platform icons/badges (Facebook, Google, LinkedIn, etc.) with subtle animation
- Trust indicators: "8+ Years Experience | 500+ Campaigns | $50M+ Ad Spend Managed"

**Platform Showcase Section:**
- 8-column grid (4 columns desktop, 2 tablet, 1 mobile)
- Each platform card with:
  - Platform icon/logo at top
  - Platform name in bold
  - Brief value proposition (2-3 lines)
  - "Learn More" link
  - Hover effect: lift + electric blue border glow

**Metrics/Social Proof Section:**
- Dark navy background with white text
- 4-column stat display (stacked on mobile)
- Large numbers in Poppins with animated count-up
- Stats: "8+ Years", "500+ Campaigns", "$50M+ Ad Spend", "95% Client Retention"

**About Us Section:**
- Two-column layout (text left, image/graphic right)
- Founding year badge: "Est. 2017"
- Market expertise badges: US, Australia, APAC, EMEA flags/icons
- Campaign type icons: Lead Gen, Sales, Branding, App Install
- Team photo or office environment image

**Services Grid:**
- 3-column layout showcasing core competencies
- Icons for Strategy, Execution, Optimization
- Brief descriptions with results focus

**CTA Section:**
- Full-width with gradient background (navy to electric blue)
- Centered content with large headline
- Single primary CTA button
- Supporting text about consultation

### Platform-Specific Pages

**Hero Section:**
- Platform-branded color overlay on background image
- Platform logo + headline combination
- Specific value proposition for that platform
- Statistics relevant to platform (e.g., "2.9B Facebook Users")
- Primary CTA to inquiry form (smooth scroll anchor)

**Platform Benefits Section:**
- 3-column grid of key advantages
- Icon + headline + description format
- Real-world use case examples

**Inquiry Form Section:**
- Prominent, two-column layout (form left, context right)
- Right column: "What to Expect" timeline, response time, expert photo
- Form fields with floating labels:
  - Name (full width)
  - Email | Phone (side-by-side)
  - Country (dropdown with flags)
  - Message (textarea with prompt text)
- Large submit button with loading state
- Form validation with inline error messages
- All fields required

### Thank You Pages
- Centered content with success checkmark icon
- Platform-specific headline: "Your [Platform] Advertising Inquiry Received"
- Next steps timeline
- Expected response time
- Secondary CTA: "Explore Other Platforms"
- Subtle confetti animation on load

## Images

**Hero Section Images:**
- Homepage: Abstract digital marketing visualization (data flowing, network connections, ad dashboard elements) - wide, impactful
- Platform Pages: Each platform's interface/dashboard mockup with blurred background for privacy

**About Us:**
- Professional team collaboration photo or modern office space

**Style:** Modern, clean photography with slight blue color grade overlay for brand consistency

## Interactive Elements
- Smooth scroll behavior for anchor links
- Subtle hover effects on cards (scale: 1.02, shadow increase)
- Form field focus: electric blue border
- Button hover: brightness increase + subtle scale
- Platform cards: gentle lift on hover with glow effect

## Mobile Optimization
- Hamburger navigation
- Single-column layouts
- Touch-friendly button sizes (min 44px height)
- Simplified hero with reduced text
- Stacked form fields
- Optimized image sizes

## Accessibility
- WCAG AA compliant contrast ratios
- Focus indicators on all interactive elements
- Semantic HTML structure
- Alt text for all images
- Keyboard navigation support