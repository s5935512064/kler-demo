---
name: KLER
description: The Calm Companion — a warm, trustworthy design system for an AI companion for every family.
colors:
  galaxy: "#7661ff"
  galaxy-600: "#5f49f0"
  galaxy-700: "#4c38d6"
  lavender: "#b9a9ff"
  lavender-soft: "#ece7ff"
  mint: "#50e0cb"
  mint-soft: "#d9f8f2"
  navy: "#1f2146"
  navy-soft: "#3a3d63"
  moon: "#f7fafc"
  background: "#ffffff"
  muted: "#6b6f8d"
  border: "#e7e8f1"
  ok: "#2bb673"
  warn: "#f5a524"
  down: "#f04438"
typography:
  display:
    fontFamily: "Sora, Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Sora, Inter, ui-sans-serif, sans-serif"
    fontSize: "clamp(1.5rem, 3vw, 2.25rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Sora, Inter, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "normal"
  body:
    fontFamily: "Sora, Inter, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "normal"
  label:
    fontFamily: "Sora, Inter, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.06em"
  thai:
    fontFamily: "Prompt, Inter, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "normal"
rounded:
  sm: "12px"
  md: "20px"
  lg: "32px"
  hero: "48px"
  pill: "9999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "20px"
  lg: "32px"
  xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.galaxy}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
  button-primary-hover:
    backgroundColor: "{colors.galaxy-600}"
    textColor: "#ffffff"
  button-secondary:
    backgroundColor: "{colors.background}"
    textColor: "{colors.navy}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.navy}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
  card:
    backgroundColor: "{colors.background}"
    textColor: "{colors.navy}"
    rounded: "{rounded.md}"
    padding: "24px"
  input:
    backgroundColor: "{colors.background}"
    textColor: "{colors.navy}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
  eyebrow:
    backgroundColor: "{colors.lavender-soft}"
    textColor: "{colors.galaxy-700}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
---

# Design System: KLER

## 1. Overview

**Creative North Star: "The Calm Companion"**

KLER is an AI companion for every family, and its interface should feel like the
companion itself: warm, steady, and quietly capable. The system rests on a
**Moon White** canvas (#f7fafc), carries information on generously rounded
surfaces with soft layered shadows, and moves with slow, calm easing. Color is
optimistic but never loud — a **Galaxy Purple → Aurora Mint** gradient that
means "knowledge resolving into clarity," used as punctuation, not wallpaper.
The lead emotion is **reassurance**: technology should disappear so confidence
can appear.

This system is deliberately **not** a clinical health-tech product, a generic
purple-gradient SaaS startup, a childish toy, or a dark hacker terminal. Warmth
is carried by craft — soft-3D mascot illustration, large radii, gentle
motion — not by decoration like gradient text or glassmorphism. The result is
premium and human: Pixar warmth with Apple restraint, trustworthy enough that
families rely on it for real moments of care.

It is a **dual-surface system**. The marketing site may be more expressive
(full-bleed gradient heroes, mascot imagery); the product console is calmer and
denser (flat surfaces, restrained accent). Both draw from the same tokens.

**Key Characteristics:**

- Moon White canvas; ink is Midnight Navy, never pure black.
- One purple voice + one mint counter-voice; everything else is neutral.
- Generous radii (12 → 48px) and soft, layered shadows — never harsh.
- Calm, exponential ease-out motion; reduced-motion always honored.
- Bilingual EN/TH as a first-class concern (Sora + Prompt).

## 2. Colors

A warm-cool companion palette: an optimistic purple primary and a fresh mint
counterpoint, resolved over a clean Moon White canvas and Midnight Navy ink.

### Primary

- **Galaxy Purple** (#7661ff): The brand's single voice. Primary buttons, active
  nav, links, focus rings, gradient origin. Hover deepens to **Galaxy 600**
  (#5f49f0); pressed to **Galaxy 700** (#4c38d6), which also carries
  purple-on-tint text (e.g. eyebrows, "Plus" emphasis).
- **Lavender** (#b9a9ff) and **Lavender Soft** (#ece7ff): the purple at low
  intensity — tinted chips, eyebrows, avatar/icon tiles, soft hero glows.

### Secondary

- **Aurora Mint** (#50e0cb): The counter-voice. Gradient terminus
  (knowledge → clarity), positive/"healthy" accents, check marks on dark
  surfaces, secondary progress. **Mint Soft** (#d9f8f2) backs success messages.

### Neutral

- **Midnight Navy** (#1f2146): Primary ink and the dark-section background.
  Never use pure black. **Navy Soft** (#3a3d63) for secondary ink.
- **Moon White** (#f7fafc): The signature app/section canvas.
- **Background** (#ffffff): cards and raised surfaces against Moon White.
- **Muted** (#6b6f8d): secondary text and labels (meets ≥4.5:1 on white/Moon).
- **Border** (#e7e8f1): hairline dividers and card edges.

### Tertiary (status only)

- **OK** (#2bb673), **Warn** (#f5a524), **Down** (#f04438): operational status
  in the console (uptime, battery, billing, system health). Always paired with a
  text label or icon — never color alone.

### Named Rules

**The One Voice Rule.** Galaxy Purple is the only brand accent that carries
meaning. If a screen has two competing accent colors fighting for attention,
one of them is wrong — demote it to neutral or mint-as-support.

**The No-Black Rule.** Ink is Midnight Navy (#1f2146), borders are #e7e8f1,
dark sections are navy. Pure #000 never appears; it reads cold and clinical,
which is exactly what KLER is not.

**The Gradient-Is-Punctuation Rule.** The purple→mint gradient appears on hero
CTAs, the mascot halo, icon badges, and at most one feature surface per page.
It is never the body background and never `background-clip: text`.

## 3. Typography

**Display / Body Font:** Sora (with Inter, then system-ui fallback)
**Secondary / Thai Font:** Prompt (with Inter fallback)

**Character:** One warm geometric sans (Sora) carries the whole Latin system
from hero to label — friendly, rounded terminals, never corporate. Prompt joins
only for Thai copy and the bilingual brand promise, keeping Thai a first-class
citizen rather than a fallback. The contrast is weight and size, not a second
competing Latin family.

### Hierarchy

- **Display** (700, clamp 2.25–3.75rem, 1.1, -0.02em): hero and page H1.
  `text-wrap: balance`. Clamp max stays ≤ 3.75rem — calm, not shouting.
- **Headline** (700, clamp 1.5–2.25rem, 1.2): section H2.
- **Title** (600, 1.125rem, 1.4): card and panel headings.
- **Body** (400, 1rem, 1.65): prose and UI text. Cap measure at 65–75ch.
- **Label** (600, 0.75rem, 0.06em): the eyebrow/kicker and uppercase meta.

### Named Rules

**The One-Eyebrow Rule.** The lavender pill eyebrow is a deliberate brand
device, not section scaffolding. Use it to open a major section, never above
every heading, and never as tracked bare uppercase text floating on its own.

**The Thai-Parity Rule.** Any Thai string renders in Prompt with line-height
1.7; never let Thai inherit a tight Latin line-height or a Latin-only stack.

## 4. Elevation

A **soft, layered** system — depth is conveyed by diffuse low-contrast shadows
and tonal layering (Moon White canvas → white cards), never by hard lines or
dark drop-shadows. Surfaces are calm at rest and lift gently on hover.

### Shadow Vocabulary

- **Soft** (`box-shadow: 0 1px 2px rgb(31 33 70 / 0.04), 0 8px 24px rgb(31 33 70 / 0.06)`):
  the resting shadow for cards, panels, pills, and the sticky header.
- **Lift** (`box-shadow: 0 2px 4px rgb(31 33 70 / 0.05), 0 18px 48px rgb(31 33 70 / 0.12)`):
  hover/active elevation for interactive cards and the featured pricing plan.

### Named Rules

**The Soft-Only Rule.** Shadows tint with the navy hue at very low alpha and
always blur wide. A tight, dark, gray shadow reads "2014 Material card" — if it
looks like that, the blur is too small and the alpha too high.

## 5. Components

### Buttons

- **Shape:** fully pill (`border-radius: 9999px`); 10px × 20px padding; 600 weight.
- **Primary:** Galaxy Purple fill, white text, Soft shadow. Hover → Galaxy 600,
  active → Galaxy 700. Optional trailing arrow icon.
- **Secondary:** white fill, navy text, hairline ring (#e7e8f1); hover tints the
  ring toward galaxy and text to Galaxy 700.
- **Ghost:** transparent; hover is a 5% navy wash. For tertiary/in-context actions.
- **Motion:** color transitions on the calm ease (cubic-bezier(0.22,1,0.36,1));
  optional `scale(1.02)` hover / `scale(0.97)` tap, suppressed under reduced motion.

### Cards / Panels

- **Corner Style:** 20px (`rounded-md`); hero/CTA surfaces go to 32–48px.
- **Background:** white on the Moon White canvas; navy on dark feature sections.
- **Shadow Strategy:** Soft at rest, Lift on hover (see Elevation).
- **Border:** 1px #e7e8f1 hairline. **Internal padding:** 24px.
- **Never nest cards.** A card inside a card is always the wrong structure here.

### Inputs / Fields

- **Style:** white fill, 1px #e7e8f1 border, 20px radius, 12–16px padding,
  muted placeholder at ≥4.5:1.
- **Focus:** border shifts to Galaxy Purple with a 2px galaxy focus-ring at 2px
  offset (the global `:focus-visible` treatment).
- **Status messages:** success on Mint Soft (#d9f8f2) + ok text; error on a 10%
  Down wash + down text, each with a leading icon.

### Navigation

- **Marketing header:** sticky, white at 80% with backdrop blur, hairline base.
  Active link = lavender-soft pill + Galaxy 700 text; rest are navy-soft → galaxy
  on hover. Mobile collapses to a disclosure drawer.
- **Console sidebar:** fixed 256px rail; active item = solid Galaxy fill + white
  text + Soft shadow; inactive = navy-soft with a 5% navy hover. Menu items are
  permission-gated (subscribers never see the Admin group).

### Status Pill (signature)

A small navy-5% pill with a colored dot + label (Operational / Degraded /
Outage / Idle), tinted by OK/Warn/Down. The console's core status atom — calm,
labelled, never a bare red light.

### Icon Badge (signature)

A 44px rounded-2xl tile with the purple→mint gradient and a 2px-stroke,
rounded-cap icon. Marks features and companion modes; the gradient lives here,
not in text.

## 6. Do's and Don'ts

### Do:

- **Do** keep Moon White (#f7fafc) as the calm default canvas and Midnight Navy
  (#1f2146) as ink. Carry warmth through craft, mascot, and type — not bg tints.
- **Do** keep Galaxy Purple as the single brand voice (One Voice Rule); let mint
  support and everything else stay neutral.
- **Do** use generous radii (12 → 48px) and the Soft/Lift shadows only; surfaces
  calm at rest, lifting gently on hover.
- **Do** label every status with text or icon, never color alone (WCAG AA,
  color-blind safe). Body text must clear ≥4.5:1.
- **Do** render Thai in Prompt at line-height 1.7 and honor `prefers-reduced-motion`
  on every reveal and micro-interaction.

### Don't:

- **Don't** drift toward **cold/clinical health-tech** — no hospital blue, no
  grid of gray metric cards, no "patient portal" coldness. Supported, not examined.
- **Don't** ship the **generic SaaS startup** look — no hero-KPI counter template,
  no endless identical icon-card grids, no purple startup-gradient wallpaper.
- **Don't** go **childish/toy-like** — no rainbow palettes, cartoon/gamified UI,
  XP bars, or sticker language. The mascot comforts; it is not the product.
- **Don't** use a **dark terminal / neon** theme — KLER's default state is Moon
  White, calm and approachable, never a hacker console.
- **Don't** use **gradient text** (`background-clip: text`), **side-stripe accent
  borders** (`border-left` > 1px), or **glassmorphism by default**. The gradient
  is punctuation (badges, hero CTA), never decoration.
- **Don't** put a tracked uppercase eyebrow above _every_ section, or use pure
  black, or nest cards. If a shadow looks tight and dark, it's wrong — widen it.
