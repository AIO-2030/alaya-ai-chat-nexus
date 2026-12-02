# Univoice Design System V3.0

This document is the canonical visual baseline for Univoice AI, UCUP and Orb software surfaces. It supersedes the previous black-and-white and cyan/purple themes.

## Brand principle

Univoice is a relationship-centered AI presence. The interface should feel bright, calm, human, intelligent and present—closer to premium consumer electronics than an enterprise dashboard.

`#59A3C2` is the signature brand anchor. It is not the default color for every button, background or text element. Accessible deep aqua shades carry actions and text; signature aqua is used for recognition, icons, indicators and restrained accents.

UCUP Aqua Blue and Pure White are hardware CMF variants. They do not select or imply the software light/dark theme.

## Source of truth

- Foundation, semantic and component tokens: `src/styles/theme.css`
- shadcn/Tailwind mapping: `src/styles/theme.css` and `tailwind.config.ts`
- Global CSS entry: `src/index.css`
- Software theme state: `next-themes` in `src/App.tsx`
- Contrast validation: `npm run check:contrast`

Ordinary components must not introduce raw brand HEX values. Use semantic variables or shadcn theme utilities.

## Foundation palette

| Ramp | Values |
|---|---|
| Aqua | `#D9F0F6`, `#B8E3EF`, `#6CB5D0`, `#59A3C2`, `#478DAE`, `#286786`, `#245B75`, `#1C455D`, `#16394C` |
| Warm companion | `#FFFAF6`, `#F8EFE7`, `#F3E5D8`, `#EAD4C2` |
| Neutral canvas | `#FFFFFF`, `#F7FBFC`, `#E8F5F9`, `#D5E8F0`, `#607D8B`, `#16394C` |

Deprecated brand foundations `#788D9E` and `#648CAD` must not be reintroduced.

## Semantic color use

### Light mode

The supplied Aqua Blue `#59A3C2` is the app canvas. Milk Apricot White `#F3E5D8` and warm white derivatives define controls and cards. Light aqua separates functional sections. Coral, mint and sunshine hues are text, icon and wordmark accents; readable deeper derivatives are used on light surfaces. First visits default to light mode; an existing explicit theme choice is preserved. Auxiliary colors do not replace semantic status colors.

- Canvas: `--color-bg-primary` / Aqua Blue `#59A3C2`
- Main surface: `--color-surface-primary` / Milk Apricot White `#F3E5D8`
- Secondary surface: `--color-surface-secondary` / light aqua
- Warm relationship surface: `--color-surface-warm` / `#F3E5D8`
- Primary text: `--color-text-primary` / deep aqua
- Primary action: `--color-action-primary` / `#F3E5D8` with deep `#102F42` text

### Dark mode

- Canvas and surfaces use the deep aqua ramp, never generic black/gray.
- Primary actions use light aqua with deep text.
- AI messages retain a warm cream surface with deep text to preserve the relationship-centered tone.

### Hardware CMF

Use `--color-hardware-aqua` and `--color-hardware-white` only when presenting an existing hardware color choice. Never connect these values to theme state.

## Typography and geometry

- Use the multilingual system sans-serif stack in `--font-primary`.
- Avoid weights below 400 for ordinary text.
- Use responsive hierarchy and comfortable line height; do not force uppercase body or button copy.
- Controls use restrained 10–18px radii. Fully round only avatars, badges and icon controls.
- Shadows communicate elevation gently; avoid glow and glass-heavy decoration.

## Components

### Buttons

- Primary: Milk Apricot White plus deep readable text in light mode; warm white hover.
- Secondary: Milk Apricot White plus deep text.
- Tertiary: transparent or surface-colored with visible hover/focus.
- Danger: semantic red; never recolor as brand blue.

### Inputs

Inputs use the primary surface, subtle border and visible focus ring. Labels cannot be replaced by placeholders. Disabled and error states must remain distinguishable without relying only on color.

### Navigation

Header, sidebar and mobile navigation use semantic navigation tokens. Signature aqua is reserved for active indicators and brand accents; inactive items remain readable.

### Chat

- AI bubble: `--chat-message-ai-bg` (`#F3E5D8`) with deep aqua text.
- User bubble: `--chat-message-user-bg` with an accessible foreground.
- Composer: calm surface, clear placeholder, distinct send/microphone/attachment controls.
- Streaming and presence motion must remain subtle and respect reduced motion.

### UCUP devices

Device list and send screens use a light Aqua functional panel on the signature canvas. Empty states use a warm card and a mint icon tile. Titles and essential icons use opaque high-contrast colors; gradient text and reduced-opacity text/icons are unsuitable for essential device information. Device status badges have their own opaque surface.

Device cards use white/aqua surfaces and warm internal control panels. Preserve Bluetooth, Wi-Fi, MQTT, firmware and LED data behavior. Do not invent hardware variants or convert monochrome protocols to RGB.

### Logo

Preserve official geometry and artwork. Valid theme-compatible treatments are signature aqua, pure white on sufficiently dark surfaces, and deep aqua on light surfaces. Character/avatar artwork is not a logo variant.

## Validated contrast pairs

Run `npm run check:contrast` whenever palette or semantic mappings change.

| Foreground | Background | Use | Ratio |
|---|---|---|---:|
| `#16394C` | `#F7FBFC` | Light primary text | validated by script |
| `#245B75` | `#F7FBFC` | Light secondary text | validated by script |
| `#102F42` | `#59A3C2` | Bright primary action | validated by script |
| `#16394C` | `#F3E5D8` | Warm AI/panel surface | validated by script |
| `#FFFFFF` | `#102F42` | Dark primary text | validated by script |
| `#D9F0F6` | `#102F42` | Dark secondary text | validated by script |
| `#16394C` | `#B8E3EF` | Dark primary action | validated by script |

Never use normal-size white text on signature aqua `#59A3C2`.

## Responsive and accessibility acceptance

- Review 375, 390, 430, 768, 1024, 1440 and 1920px widths.
- Preserve iOS safe areas and `dvh` behavior for immersive screens.
- Maintain at least 44px touch targets for primary controls.
- Verify keyboard navigation, focus visibility, text scaling and reduced motion.
- Preserve responsive chat scrolling, creation canvas behavior and device flows.

## Working rule for future changes

Inspect the affected route and shared primitive first. Extend an existing semantic or component token when the concept is reusable. Page-specific layout belongs in CSS Modules; shared states belong in shadcn/CVA primitives. Do not repair visual inconsistencies with a new global override layer or a new parallel palette.
