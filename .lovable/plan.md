
# Monthly Insight Cards Redesign

## Overview
Replace the current "Year with ChatGPT" trophy card with a set of Monthly Insight preview cards that showcase how ChatGPT summarizes a user's evolving focus over time.

## Design Approach

### Layout
- Replace the single trophy card with a **2x2 grid of cards** on desktop
- On mobile, display as a **horizontal scroll** for better touch interaction
- 4 cards visible: September, October, November, December

### Card Design
Each Monthly Insight card will include:
- **Month label** at the top (e.g., "September")
- **Insight title** as the main heading (e.g., "Social & Exploration")
- **Short description** explaining the month's focus theme
- **CTA button** styled softly with "Dive in for insights"

### Visual Style
- Keep the warm pastel gradient aesthetic from the current design
- Each card gets a subtle unique accent color to differentiate months
- Clean white/translucent card backgrounds with soft shadows
- Rounded corners (rounded-2xl) to match existing brand
- Inviting, non-aggressive button styling using outline or ghost variants

---

## Technical Implementation

### File Changes

#### 1. Create New Component: `src/components/landing/MonthlyInsightsCards.tsx`

```text
New component structure:
- monthlyInsights array with 4 months of data
- MonthlyInsightCard sub-component for individual cards
- Responsive grid: 2x2 on lg+, horizontal scroll on mobile
- Each card contains: month label, title, description, CTA button
```

**Card data:**
| Month | Title | Description |
|-------|-------|-------------|
| September | Social & Exploration | You spent time connecting with friends and exploring new ideas together. |
| October | Relationships | Deep conversations about the people who matter most in your life. |
| November | Focus & Priorities | A month of clarity—zeroing in on what truly matters to you. |
| December | Reflection | Looking back, making sense of the year, and preparing for what's next. |

**Styling per card:**
- Soft pastel gradient backgrounds (amber, rose, violet, teal variations)
- Subtle glow effect behind cards
- Gentle hover state with slight scale/shadow increase

#### 2. Update `src/components/landing/HeroSection.tsx`

Changes:
- Update headline copy to focus on ongoing personalized insights
- Update subheadline to mention weekly, monthly, quarterly, yearly insights
- Replace `<YearRecapCard />` import with `<MonthlyInsightsCards />`
- Keep the same layout structure (2-column grid)

**New copy:**
- **Headline**: "What matters most to you? ChatGPT helps you understand your priorities."
- **Subheadline**: "Get personalized insights delivered weekly, monthly, quarterly, or yearly. Upgrade to ChatGPT Pro to turn insights into action—with deeper context, richer tools, and smarter workflows."

#### 3. Optional: Keep or Remove `YearRecapCard.tsx`
- The file can remain for potential future use
- Simply not imported in the updated HeroSection

---

## Visual Reference

```text
Desktop Layout (2x2 Grid):
┌─────────────────┐  ┌─────────────────┐
│   September     │  │    October      │
│ Social &        │  │  Relationships  │
│ Exploration     │  │                 │
│ [Dive in →]     │  │ [Dive in →]     │
└─────────────────┘  └─────────────────┘
┌─────────────────┐  ┌─────────────────┐
│   November      │  │   December      │
│ Focus &         │  │   Reflection    │
│ Priorities      │  │                 │
│ [Dive in →]     │  │ [Dive in →]     │
└─────────────────┘  └─────────────────┘

Mobile Layout (Horizontal Scroll):
[Sept] [Oct] [Nov] [Dec] →
```

---

## Summary of Changes

| File | Action |
|------|--------|
| `src/components/landing/MonthlyInsightsCards.tsx` | Create new component |
| `src/components/landing/HeroSection.tsx` | Update copy and swap card component |
| `src/components/landing/YearRecapCard.tsx` | No changes (keep for reference) |

The design maintains the existing warm, reflective brand aesthetic while shifting focus from yearly recap to ongoing monthly insights—better showcasing the personalization value of ChatGPT Pro.
