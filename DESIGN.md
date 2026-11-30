---
name: Engineered Precision
colors:
  surface: '#faf8ff'
  surface-dim: '#d2d9f4'
  surface-bright: '#faf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f3ff'
  surface-container: '#eaedff'
  surface-container-high: '#e2e7ff'
  surface-container-highest: '#dae2fd'
  on-surface: '#131b2e'
  on-surface-variant: '#3e484d'
  inverse-surface: '#283044'
  inverse-on-surface: '#eef0ff'
  outline: '#6e797e'
  outline-variant: '#bdc8ce'
  surface-tint: '#006780'
  primary: '#00647c'
  on-primary: '#ffffff'
  primary-container: '#007f9d'
  on-primary-container: '#fafdff'
  inverse-primary: '#6cd3f7'
  secondary: '#006398'
  on-secondary: '#ffffff'
  secondary-container: '#5bb8fe'
  on-secondary-container: '#00476e'
  tertiary: '#006860'
  on-tertiary: '#ffffff'
  tertiary-container: '#248279'
  on-tertiary-container: '#f3fffc'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#b7eaff'
  primary-fixed-dim: '#6cd3f7'
  on-primary-fixed: '#001f28'
  on-primary-fixed-variant: '#004e61'
  secondary-fixed: '#cce5ff'
  secondary-fixed-dim: '#93ccff'
  on-secondary-fixed: '#001d31'
  on-secondary-fixed-variant: '#004b73'
  tertiary-fixed: '#9cf2e8'
  tertiary-fixed-dim: '#80d5cb'
  on-tertiary-fixed: '#00201d'
  on-tertiary-fixed-variant: '#00504a'
  background: '#faf8ff'
  on-background: '#131b2e'
  surface-variant: '#dae2fd'
typography:
  display:
    fontFamily: Geist
    fontSize: 3.5rem
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.035em
  display-mobile:
    fontFamily: Geist
    fontSize: 2.25rem
    fontWeight: '600'
    lineHeight: '1.15'
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: Geist
    fontSize: 2.25rem
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.025em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 1.75rem
    fontWeight: '600'
    lineHeight: '1.25'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Geist
    fontSize: 1.5rem
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: Geist
    fontSize: 1.125rem
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: -0.015em
  body-lg:
    fontFamily: Geist
    fontSize: 1.125rem
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: -0.01em
  body-md:
    fontFamily: Geist
    fontSize: 0.9375rem
    fontWeight: '400'
    lineHeight: '1.55'
    letterSpacing: -0.005em
  body-sm:
    fontFamily: Geist
    fontSize: 0.8125rem
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: '0'
  code-md:
    fontFamily: JetBrains Mono
    fontSize: 0.875rem
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: -0.01em
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 0.75rem
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.04em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 0.6875rem
    fontWeight: '500'
    lineHeight: '1.3'
    letterSpacing: 0.06em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 2.5rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system expresses the caliber, architectural rigor, and taste of an elite Staff Software Engineer. Designed for engineering executives, founders, and senior peers, the interface communicates technical mastery, intentional constraints, and institutional weight without academic dryness.

The aesthetic philosophy merges **Modern Precision Engineering** with **Minimalist High-Contrast Clarity**. Rather than relying on skeuomorphic novelties or decorative gradients, the interface commands attention through micro-typographic nuance, razor-sharp architectural layout lines, structured data modules, and purposeful, high-contrast cyan-teal accents. Every pixel carries intent: layout borders evoke schematic precision, code tokens exhibit high readability, and whitespace functions as a functional delimiter rather than passive void.

## Colors

The palette leverages an immaculate pure white foundation contrasted with layered slate tones and high-chroma, light-calibrated electric cyan/teal accents.

- **Canvas & Surface Architecture**:
  - Base canvas: `#ffffff` provides clinical contrast.
  - Surface elevation 1 (Subtle Containers): `#f8fafc`.
  - Surface elevation 2 (Muted Insets & Code Wells): `#f1f5f9`.
  - Structural Borders & Grid Dividers: `#e2e8f0` (default) and `#cbd5e1` (active/high-emphasis divider).

- **Typographic Scale & Legibility**:
  - Primary text: `#0f172a` (Slate 900) ensures near-maximum contrast ratio (19:1+) against white.
  - Secondary text: `#334155` (Slate 700) for context, supporting metrics, and subheadings.
  - Tertiary text / Metadata: `#64748b` (Slate 500) for timestamps, tags, and secondary system metadata.

- **Accents & Telemetry**:
  - Primary Accent (`#0891b2` - Cyan 600): Used for key interactive targets, diff highlights, and critical metric highlights. Meets WCAG AA contrast against pure white and elevated slate surfaces.
  - Secondary Accent (`#0284c7` - Sky 600): Used for secondary interactive links, hover transitions, and tech stack tags.
  - Focus Ring: `#0891b2` with a 2px offset for accessible keyboard navigation.

## Typography

The typographic hierarchy establishes clear technical communication. **Geist** provides an austere, proportional grotesque baseline engineered for digital density, while **JetBrains Mono** introduces precision metadata, architectural metrics, systems logs, and code artifacts.

- **Headlines & Display**: Tight negative tracking (`-0.02em` to `-0.035em`) with medium-to-semibold weights guarantees authoritative presence without heavy visual bulk.
- **Body & Prose**: Proportional line heights (`1.55` - `1.6`) ensure effortless scanning across technical whitepapers, architectural decision records (ADRs), and case studies.
- **Labels & Monospace**: Rendered uppercase in `JetBrains Mono` with loose tracking (`0.04em` - `0.06em`) to establish visual separation between narrative content and technical specs (e.g., commit hashes, latencies, protocol names).

## Layout & Spacing

The layout model implements an 8pt architectural grid mapped across a responsive 12-column container.

- **Grid Architecture**:
  - **Desktop (1024px+)**: Max content container of `1200px` centered, 12 columns, `1.5rem` gutters, and `2.5rem` outer canvas padding.
  - **Tablet (768px - 1023px)**: 8 columns, `1.25rem` gutters, and `2rem` outer canvas padding.
  - **Mobile (< 768px)**: 4 columns, `1rem` gutters, and `1rem` outer canvas margin. Elements reflow to single-column stacking with sticky sub-headers.

- **Spacing Rules**:
  - Layout lines are explicit: use 1px borders (`#e2e8f0`) to structure major sections instead of arbitrary whitespace voids.
  - Content density remains high yet disciplined. Component interiors use `space-md` (`1rem`) to `space-lg` (`1.5rem`) padding to preserve air around dense data.

## Elevation & Depth

Visual hierarchy does not rely on soft drop-shadows or faux-3D layering. Instead, depth is established via **Tonal Planar Surfaces** and **Crisp Low-Contrast Outlines**.

- **Surface Tiers**:
  - `Surface 0`: `#ffffff` (Base canvas).
  - `Surface 1`: `#f8fafc` with a 1px `#e2e8f0` stroke for content cards, architecture overview blocks, and project containers.
  - `Surface 2`: `#f1f5f9` with a 1px `#e2e8f0` stroke for nested code terminals, metrics cards, and interactive form fields.

- **Borders & Rules**:
  - Primary structural borders use `1px solid #e2e8f0`.
  - Focused or hovered states step up to `1px solid #0891b2` or `1px solid #cbd5e1`.

- **Elevation States**:
  - Card hover uses a zero-blur crisp directional displacement: a subtle `0 1px 3px rgba(15, 23, 42, 0.06)` combined with a border transition to `#cbd5e1`. Elevation remains physical, crisp, and anchored.

## Shapes

The design system enforces a disciplined **Soft Precision** geometry (`roundedness: 1`).

- Base components (buttons, badges, inputs, micro-tags) use `0.25rem` (4px) corner radii.
- Content containers, architectural diagrams, and project cards scale to `rounded-lg` (`0.5rem` / 8px).
- Code blocks and data tables maintain `0.375rem` (6px) to maintain a mechanical, engineered silhouette.
- Circular shapes are strictly reserved for operational status indicators (e.g., live telemetry dots) and avatar masks.

## Components

### Buttons
- **Primary**: Solid `#0891b2` background, `#ffffff` text, 4px border radius. Hover state darkens to `#0e7490`. Active state scales subtly (`0.98`). Font is `Geist` 14px weight 500.
- **Secondary / Outlined**: `#ffffff` background, `1px solid #cbd5e1`, `#0f172a` text. Hover transitions to `#f8fafc` background with a `#0891b2` border.
- **Monospace Action (Terminal Style)**: `#f1f5f9` background, `1px solid #e2e8f0`, `JetBrains Mono` 12px text. Prefixed with a cyan prompt symbol (`>`).

### Chips & Tags
- **Technology Badges**: Rendered in `JetBrains Mono` 11px uppercase (`label-sm`). Background `#f8fafc`, border `1px solid #e2e8f0`, text `#334155`.
- **Active Metric Chips**: Background `rgba(8, 145, 178, 0.08)`, border `1px solid rgba(8, 145, 178, 0.25)`, text `#0891b2`.

### Cards & Project Artifacts
- Base container uses `#ffffff` or `#f8fafc` background with a crisp `1px solid #e2e8f0` border and `8px` corner radius.
- Cards feature an integrated header rule: top status bar housing a monospaced project metadata label (e.g., `LATENCY: -42%`, `SCALE: 100M QPS`) separated by a hairline border.

### Input Fields & Controls
- **Input Fields**: Background `#ffffff`, border `1px solid #cbd5e1`, text `#0f172a`. Focus state triggers a crisp `2px` focus ring in `#0891b2` with zero offset. Placeholder text is `#94a3b8`.
- **Checkboxes & Radios**: 16px square/circle with `1px solid #cbd5e1`. Selected state fills with `#0891b2` displaying a crisp white micro check.

### System Metrics & Telemetry Displays
- Dedicated key-value data displays. Key rendered in `JetBrains Mono` 11px uppercase in `#64748b`; Value rendered in `Geist` 24px semibold in `#0f172a` with an optional cyan trend vector arrow.