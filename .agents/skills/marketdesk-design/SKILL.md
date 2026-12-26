---
name: marketdesk-design
description: Persistent visual design system and editorial standards for MarketDesk. Always apply this when creating or modifying any public UI component, page, typography, color token, or generated cover graphic in this repo.
---

# MarketDesk Design System (Editorial Magazine + White / Blue / Red)

Always make MarketDesk look like a **classic, airy, human-edited broadsheet/magazine publication** (inspired by **News5** typography/layout + **Investopedia** clarity). Never make it look AI-generated or like a dark SaaS dashboard.

## 1. Color Palette (White + Navy Blue + Editorial Red)
- **Canvas & Surfaces:** Pure white `#ffffff` for header, nav, body, cards, and main sections. Subtle tint `#f8fafc` / `#f5f7fa` for ticker strip and footer.
- **Avoid Heavy Black:** Do NOT use large black (`#000`, `#0b0d10`, `#0f1318`) hero banners, headers, footers, or dark neon SVG cards. (A subtle dark gradient scrim strictly at the bottom edge of a featured magazine photo for legible white headline text is fine.)
- **Primary Red (Brand):** Crisp editorial crimson `#b91c1c` (hover `#dc2626`, subtle tint `#fef2f2`). Use for masthead wordmark, logo mark, links, primary buttons, section borders, and hover states.
- **Secondary Blue (Contrast Accent):** Deep navy `#1e3a8a` (used sparingly for subtle underline/accent contrast, category/ticker tags where helpful).
- **Positive Market Moves:** Muted editorial green `#047857`.
- **Borders:** Subtle `1px` hairlines `#e5e7eb` between editorial rows and columns.

## 2. Typography (Classic Editorial Pairing)
- **Display Masthead (`font-display`):** `Antonio` (700) — tall condensed newspaper masthead for **MARKETDESK**.
- **Headlines & Story Titles (`font-serif`):** `Source Serif 4` (400/500/600) — refined, airy regular/medium-weight serif titles (NOT chunky ultra-bold sans-serif cards!).
- **UI, Nav, Metadata & Body (`font-sans`):** `Inter` (400/500/600/700).
- **Numeric Quotes (`font-mono tabular-nums`):** `Geist Mono`.
- **Standard Sizes:**
  - Top nav links: `12px–13px` medium/semibold
  - Section headers (`MARKETS ›`, `HOT NOW`): `12px–13px` bold uppercase, tracking `0.06em`
  - Editorial row headline: `15px` medium serif, leading `1.35`
  - Hot Now strip headline: `14px–15px` medium serif, leading `1.35`
  - Featured overlay headline: `26px–32px` medium/semibold serif, leading `1.2`
  - Article H1 title: `34px–42px` semibold serif, leading `1.15`
  - Article body prose: `16px–17px` regular Inter, leading `1.78`
  - Timestamps & bylines: `11px–12px` muted `#6b7280`

## 3. Editorial Layout Rhythm
- **Container Width:** Wide crisp desktop layout (`max-w-[1440px] px-4 sm:px-6 lg:px-8`).
- **Header:** Single clean pure-white row: custom `BrandLogo` (navy/red candlestick SVG emblem + condensed **MARKETDESK.** wordmark) left, crisp horizontal uppercase nav centered (`NEWS`, `MARKETS`, `STOCKS`, `COMMODITIES`, `CURRENCIES`, `CRYPTO`, `ECONOMY`, `ANALYSIS`), minimal search toggle + navy `MARKETS` button right.
- **Ticker Strip:** Smooth continuous right-to-left marquee (`animate-ticker-marquee`, pauses on hover) beneath the header.
- **Homepage Grid:**
  1. 3-column editorial trio (left stacked text-left/square-thumb-right column, center large featured overlay story, right stacked column).
  2. 5-column `HOT NOW` horizontal strip with clean rectangular images and concise serif titles.
  3. Crisp white/navy/red **Markets Overview** table.
  4. Split editorial band (2 stacked columns left + large featured overlay story right).
- **Corners:** Sharp/editorial (`rounded-none` or `rounded-[2px]`), flat design with crisp `1px` hairlines — no puffy SaaS shadows.

## 4. Public Visitor Rules (NEVER Expose Internal Tooling)
- NEVER show `Admin Panel` links, AI/automation badges (`Verified Synthesis`, `Automated Engine`, `E-E-A-T Ready`), originality scores (`96% Original`), or quality-gate metrics on public pages. All admin controls live quietly at `/admin`.
- Generated fallback cover images (`lib/cover.ts`) must stay **text-free, light white/slate/navy/red editorial chart graphics** so they never overlap headline overlays or clip inside square thumbnails.
