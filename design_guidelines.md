# Design Guidelines: Cocktail Recipe Discovery App

## Design Approach: Reference-Based (Visual Discovery)

**Primary References**: Pinterest (visual discovery), Instagram (food photography aesthetic), Tasty (recipe presentation)

**Justification**: This is an experience-focused app where visual appeal drives engagement. Users are discovering recipes through appealing imagery, making aesthetic excellence crucial to the product's success.

## Core Design Principles

1. **Visual-First Discovery**: Every cocktail should look irresistible
2. **Effortless Ingredient Selection**: Make adding ingredients fun and intuitive
3. **Instant Gratification**: Show results immediately as ingredients are selected
4. **Aspiration & Accessibility**: Balance sophisticated cocktails with approachable recipes

## Color Palette

**Light Mode:**
- Primary: 340 75% 55% (Vibrant coral-red, energetic and appetizing)
- Secondary: 25 85% 60% (Warm amber, evoking spirits and warmth)
- Accent: 160 60% 45% (Fresh mint green for garnishes/actions)
- Background: 30 15% 97% (Warm off-white)
- Surface: 0 0% 100% (Pure white for cards)
- Text Primary: 25 25% 15% (Deep warm brown)
- Text Secondary: 25 15% 40% (Muted brown)

**Dark Mode:**
- Primary: 340 70% 60% (Slightly brighter coral)
- Secondary: 25 80% 65% (Luminous amber)
- Accent: 160 55% 50% (Bright mint)
- Background: 25 15% 10% (Rich dark brown, like dark wood bar)
- Surface: 25 12% 14% (Elevated surface, warm undertone)
- Text Primary: 30 10% 95% (Warm white)
- Text Secondary: 30 8% 70% (Soft gray)

## Typography

**Font Stack:**
- Display/Headings: "Playfair Display" (serif, elegant, cocktail bar aesthetic) via Google Fonts
- Body/UI: "Inter" (sans-serif, modern, readable) via Google Fonts

**Scale:**
- Hero Headline: text-5xl lg:text-7xl, font-bold
- Section Headers: text-3xl lg:text-4xl, font-semibold
- Card Titles: text-xl lg:text-2xl, font-semibold
- Body: text-base, font-normal
- Captions: text-sm, text-secondary

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24 (p-2, m-4, gap-6, py-8, etc.)

**Container Strategy:**
- Max-width: max-w-7xl for main content
- Padding: px-4 md:px-6 lg:px-8
- Full-bleed sections for hero and featured content

**Grid Systems:**
- Ingredient pills: Flexbox with flex-wrap, gap-2
- Recipe cards: grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3, gap-6
- Recipe detail: Two-column layout (image + details) on desktop, stacked on mobile

## Component Library

**Hero Section:**
- Full-width background with overlay showing vibrant cocktail photography
- Centered headline: "Mix Magic from Your Kitchen"
- Subheading explaining the concept
- Primary CTA: "Start Creating" leading to ingredient selector
- Quick stats or trust indicators: "12,000+ recipes • 500+ ingredients"
- Height: min-h-[600px] lg:min-h-[700px]

**Ingredient Selector (Primary Interface):**
- Sticky/fixed position component at top after scrolling past hero
- Visual categories with icons: Spirits, Mixers, Fresh Ingredients, Garnishes
- Multi-select pills with checkboxes, vibrant colors when selected
- Search functionality with autocomplete
- "Clear All" and ingredient count display
- Smooth animations on selection (scale, color transition)

**Recipe Cards:**
- Large cocktail image (16:9 aspect ratio, rounded-lg)
- Drink name overlay on image with semi-transparent background
- Quick info badges: difficulty level, preparation time
- Ingredient match indicator: "5/6 ingredients" with visual progress
- Heart icon for favorites, share icon
- Hover effect: slight scale and shadow elevation

**Recipe Detail View:**
- Hero image: Large, beautiful cocktail photo (full-width or 2/3 width on desktop)
- Recipe name, description, difficulty, time
- Ingredients list with checkboxes (ingredients you have highlighted)
- Step-by-step instructions with clear numbering
- Substitution suggestions for missing ingredients
- Similar drinks recommendation section
- Share and save functionality

**Navigation:**
- Fixed header with logo, search, and user menu
- Transparent on hero, solid background on scroll
- Mobile: Hamburger menu with slide-out drawer

**Empty States:**
- Illustration or photo of cocktail ingredients
- Encouraging message: "Select ingredients above to discover recipes"
- Suggested popular ingredients to get started

**Category Filters:**
- Horizontal scrolling pill buttons below ingredient selector
- Categories: All, Classics, Fruity, Strong, Light, Tropical, Winter, Summer
- Active state with primary color background

## Images

**Where to Use Images:**
1. **Hero Section**: Full-width lifestyle shot showing beautiful cocktails and fresh ingredients (citrus, herbs, colorful drinks) - aspirational and inviting
2. **Recipe Cards**: Every recipe card needs a high-quality cocktail photo (16:9 ratio)
3. **Recipe Detail Pages**: Large hero image of the finished cocktail (2:1 ratio for impact)
4. **Category Headers**: Subtle background images for category sections (if implemented)
5. **Empty States**: Illustration or photography to guide users

**Image Treatment:**
- Vibrant, well-lit photography with sharp focus
- Consistent styling: bright, colorful, appetizing
- Overlays: Subtle gradients on hero for text readability
- Border radius: rounded-lg for cards, rounded-xl for featured images

## Interactions & Micro-animations

**Use Sparingly:**
- Ingredient selection: Subtle scale (1.02) and color transition (200ms)
- Card hover: Translate up 4px, add shadow-lg (300ms ease)
- Recipe match percentage: Animated progress fill when cards appear
- Page transitions: Simple fade (150ms)

**No Animation:**
- Scrolling effects
- Parallax
- Complex hover states on buttons

## Accessibility

- High contrast ratios for all text
- Focus states on all interactive elements with visible ring
- Form inputs maintain consistent dark mode styling
- Alt text for all cocktail images
- Keyboard navigation for ingredient selection
- Screen reader-friendly labels for icon-only buttons

## Unique Features

**Smart Matching Algorithm Display:**
- Visual indicator showing how many ingredients match (circular progress or fraction)
- "Almost there!" prompts for recipes missing just 1-2 ingredients

**Ingredient Substitutions:**
- Inline suggestions: "Don't have lime juice? Use lemon juice"
- Alternative recipe variations based on available ingredients

**Progressive Discovery:**
- As users select more ingredients, show more complex recipes
- Encourage exploration with "With one more ingredient, you could make..." suggestions

This design creates an inviting, visual-first experience that makes cocktail creation feel accessible and exciting, emphasizing discovery through beautiful imagery and intuitive ingredient matching.