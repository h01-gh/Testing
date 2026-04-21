# Design System: Internal & Client Tools Platform

## 1. Design Philosophy
The design language for this platform is **Minimalistic, Confident, and Elegant**. 
- **Minimalistic**: Focus on the data and the task at hand. Remove unnecessary borders, heavy backgrounds, and decorative elements. Rely on whitespace for structure.
- **Confident**: High contrast typography, clear hierarchy, and decisive use of color.
- **Elegant**: Refined proportions, subtle micro-interactions, and premium typography.

---

## 2. Typography
We use a highly legible, modern sans-serif stack to maintain a clean and professional appearance, paired with a monospaced font for financial data.

- **Primary Font (Headings & Body Text)**: **Inter** (or Geist)
  - *Why*: Inter is highly readable, neutral, and looks exceptional on high-density displays.
- **Secondary Font (Numbers, Tables, Code)**: **JetBrains Mono** or **Roboto Mono**
  - *Why*: Tabular numbers are critical for financial tools (invoices, bank statements). A monospace font ensures numbers align perfectly in vertical columns.

### Type Scale
- **H1 (Page Titles)**: 32px, Semi-Bold, Tracking: -0.02em
- **H2 (Section Titles)**: 24px, Semi-Bold, Tracking: -0.01em
- **H3 (Card Titles)**: 18px, Medium
- **Body Large**: 16px, Regular, Line-Height: 1.5
- **Body Regular**: 14px, Regular, Line-Height: 1.5
- **Small/Metadata**: 12px, Medium, Uppercase (for labels)

---

## 3. Color Palette
A restrained color palette that feels premium and trustworthy. We avoid harsh, saturated colors in favor of deep, sophisticated tones.

### Core Colors
- **Background**: `#FAFAFA` (Off-white/Pearl) - Softer on the eyes than pure white.
- **Surface (Cards/Modals)**: `#FFFFFF` (Pure White) - Creates subtle elevation against the background.
- **Primary Text**: `#111827` (Deep Gray/Near Black) - Confident and highly readable.
- **Secondary Text**: `#6B7280` (Muted Slate) - For descriptions and metadata.

### Brand & Interactive
- **Primary Action (Buttons, Links)**: `#0F172A` (Midnight Slate) - A very dark, almost-black blue. Projects authority and elegance.
- **Action Hover**: `#334155` (Lighter Slate)
- **Borders & Dividers**: `#E5E7EB` (Subtle Platinum)

### Semantic Colors (Muted for Elegance)
- **Success (e.g., Extracted, Paid)**: `#059669` (Emerald) / Background: `#D1FAE5`
- **Warning (e.g., Pending Review)**: `#D97706` (Amber) / Background: `#FEF3C7`
- **Error (e.g., Failed, Overdue)**: `#DC2626` (Crimson) / Background: `#FEE2E2`

---

## 4. Layout & Spacing
- **Grid System**: 8-point grid for all padding and margins (8px, 16px, 24px, 32px, etc.)
- **Whitespace**: Be generous. Use 32px or 48px between major sections to let the interface "breathe".
- **Container Max Width**: `1200px` for main dashboards to keep line lengths readable.

---

## 5. UI Components & Geometry
- **Border Radius**: `6px` or `8px` (Subtle curves. Avoid pill-shaped or overly rounded corners which can look playful rather than professional).
- **Borders**: 1px solid `#E5E7EB`. Use borders instead of shadows to separate flat elements.
- **Shadows**: Extremely subtle. Only use for floating elements (dropdowns, modals, popovers).
  - *Example Modal Shadow*: `0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.025)`
- **Buttons**: Flat design, no gradients. Deep slate background with white text for primary actions. Minimal padding (e.g., `px-4 py-2`).

---

## 6. Micro-Interactions (Motion)
Animations should be barely noticeable but present enough to make the app feel responsive.
- **Hover States**: 150ms ease-in-out transitions on button backgrounds and link colors.
- **Modals/Dropdowns**: Fast fade-in and slight slide-up (e.g., 200ms `ease-out`, transform `translateY(4px)` to `0`).

---

## 7. Next Steps for Implementation
When building components (e.g., using Tailwind CSS), map these values to your `tailwind.config.js`:
- Set `sans` font family to Inter.
- Set `mono` font family to JetBrains Mono.
- Override the default `gray` palette with the Slate/Gray values defined above to ensure consistency.
