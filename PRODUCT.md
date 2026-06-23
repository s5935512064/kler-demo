# Product

## Register

brand

> **Dual-surface system.** KLER ships two first-class surfaces that share one
> design system: a **brand** marketing site (`app/[lang]/(marketing)` — home,
> features, pricing, about, contact) where design _is_ the product, and a
> **product** console (`app/[lang]/(platform)` — dashboard, devices, billing,
> settings, and the admin monitoring section) where design _serves_ the task.
> The default register is `brand` (the homepage), but console work should be
> treated as `product`: clarity, density, and workflow over persuasion.

## Users

- **Families** — the core audience. Parents and adult children setting up a
  trusted companion for the whole household. Context: at home, on a phone,
  often acting on behalf of someone they care for.
- **Older adults & people who need daily support** — the care recipients.
  Context: real-world moments (navigation, medication, vision, emergencies),
  frequently via KLER Smart Glasses rather than a screen. Low tolerance for
  complexity or anxiety.
- **Caregivers** — staying informed and connected to the family network.
- **Healthcare & community partners** — evaluating KLER for the people they serve.
- **Platform operators / admins** (console) — monitoring subscribers, revenue,
  and system health; managing accounts. Context: focused, data-dense work.

## Product Purpose

KLER is an **AI Companion for every family** — "KLER sees the world with you."
Not an assistant, not a chatbot: a companion that travels alongside people
through daily life across the app and KLER Smart Glasses, guiding, learning,
seeing, and caring. Success looks like **more family connection, more
confidence, and more independence** — never more dependence on AI.

The marketing surface earns trust and converts families; the console lets
subscribers manage their companion and lets operators keep the platform healthy.

## Brand Personality

- **Archetypes:** Caregiver (primary), Sage (secondary), Explorer (supporting).
- **Three words:** Caring, Trustworthy, Understanding.
- **Traits:** Friendly (warm, approachable, never intimidating), Empathetic
  (understands before advising), Adaptable (learns each individual), Empowering
  (helps people decide for themselves).
- **Lead emotion to evoke:** **calm trust / reassurance.** Quiet, steady,
  dependable. "Technology should disappear; confidence should appear." Calm
  before exciting; reassuring before impressive.
- **Voice:** plain, gentle, human. Speaks _with_ people, not at them. Bilingual
  EN/TH — Thai is a first-class language, not an afterthought.

## Anti-references

What KLER must **NOT** look or feel like (each is an active trap to design against):

1. **Cold / clinical health-tech** — no hospital blue, medical dashboards,
   insurance-portal coldness, diagnostic interfaces. KLER supports care; it is
   not a hospital. Users should feel _supported, not examined_.
2. **Generic SaaS startup** — no hero-KPI counters, endless identical feature
   cards, purple startup gradients, stock SaaS illustrations, or B2B
   dashboard-first framing. KLER is a companion, not a CRM.
3. **Childish / toy-like** — no preschool aesthetics, rainbow palettes, cartoon
   game UI, or sticker-pack language. Families trust KLER with important
   moments; the mascot is _comforting, not childish_.
4. **Dark terminal / hacker** — no neon cyberpunk, black terminal UI, fintech
   darkness, Matrix themes. Default state is **Moon White**; calm and approachable.
5. **AI pet app** — no Tamagotchi/virtual-pet mechanics or reward loops. The
   mascot is a _guide, not the destination_. Relationship is Human → KLER →
   Better Life, never Human → Cute Dog.
6. **Children's education app** — no Duolingo-clone aesthetics, XP bars, or
   gamification overload. Learning is one capability, not the whole brand.
7. **Futuristic sci-fi AI** — no floating holograms, humanoid robots, AGI/space
   imagery. KLER lives inside everyday home, family, and community life.
8. **Surveillance tech** — no camera-eye motifs, tracking/monitoring framing,
   facial-recognition or Big-Brother symbolism. KLER _understands_, it does not
   _watch_. (Note: the admin "monitoring" console is operational telemetry, kept
   visually calm and human — not surveillance theater.)
9. **Corporate enterprise software** — no consulting visuals, workflow diagrams,
   org charts, KPI-heavy storytelling, or government-software feel. KLER serves
   humans, not organizations.
10. **Emotionally manipulative AI** — no artificial dependency, lonely-user
    narratives, "you only need KLER," or human-replacement messaging. KLER
    _strengthens_ human connection; it never replaces it.

Cross-register slop bans still apply: gradient text as decoration, side-stripe
accent borders, glassmorphism-by-default, identical card grids, and a tracked
uppercase eyebrow above every section.

## Design Principles

1. **Understand first, then guide gently.** Reduce anxiety on every surface;
   lead with reassurance, reveal complexity only when asked. Calm > clever.
2. **Technology disappears, confidence appears.** The interface should feel
   effortless and human; the user's capability is the hero, not the product's.
3. **Warmth carried by craft, not decoration.** Soft 3D illustration, generous
   radii, layered-soft shadows, and the mascot convey care — not gradients,
   glass, or cute gimmicks. Premium and human, Pixar × Apple.
4. **Trust through restraint and honesty.** No manipulation, no dark patterns,
   no surveillance framing. Privacy and clarity are felt, not claimed.
5. **Accessible by default is non-negotiable.** Every person — older adults,
   caregivers, screen-reader and reduced-motion users — gets a first-class
   experience, in English or Thai.

## Accessibility & Inclusion

- **WCAG 2.1 AA minimum** across both surfaces (body text ≥ 4.5:1; large text ≥ 3:1).
- **Color-blind safe**; never rely on color alone to convey status.
- **Large-text support** and clear hit targets for older users.
- **Voice navigation** and **screen-reader compatibility** are core, not add-ons.
- **Reduced motion** honored everywhere (`prefers-reduced-motion`): entrance
  reveals and micro-interactions degrade to crossfade/instant.
- **Bilingual EN/TH** with locale-prefixed routes and `lang` set per request.
