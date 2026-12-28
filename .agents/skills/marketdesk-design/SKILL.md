---
name: marketdesk-design
description: Persistent visual design system and anti-vibe-coded editorial standards for InvestingRadar (investingradar.in). Always apply this when creating or modifying any public UI component, page, learning module, typography, color token, chart, diagram, or generated graphic in this repo.
---

# InvestingRadar Design System (Classic Broadsheet + Anti–Vibe-Coded Standards)

Always make **InvestingRadar** (`investingradar.in`) look like an **authentic, calm, human-edited financial publication** modeled after **Investopedia, Zerodha Varsity, GeeksforGeeks (flat left rail), Investing.com (tabular numbers), and Financial Times**. Never make any page look AI-generated, "vibe coded", or like a generic SaaS landing page.

## 1. Color Palette (White + Navy Blue + Editorial Red)
- **Canvas & Surfaces:** Pure white `#ffffff` for header, nav, body, cards, and main sections. Subtle neutral `#f8fafc` / `#f8f9fa` for ticker strip, flat sidebars, zebra rows, and footer.
- **Avoid Heavy Black:** Do NOT use large black (`#000`, `#0b0d10`, `#0f1318`) hero banners, headers, or dark neon SVG cards. (A subtle dark gradient scrim strictly at the bottom edge of a featured photo for legible white text is fine.)
- **Primary Red (Brand):** Crisp editorial crimson `#b91c1c` (`#be1f24` / hover `#dc2626`, subtle tint `#fef2f2`). Use for brand mark, active nav underlines, key links, and primary CTAs.
- **Secondary Blue (Contrast Accent):** Deep navy `#1e3a8a` (used sparingly for contrast accents, category/module rules, links, and primary chart lines).
- **Positive Market Moves:** Muted editorial green `#047857`.
- **Borders:** Subtle `1px` hairlines `#e5e7eb` between rows, columns, and flat sidebars.

## 2. Typography (Classic Editorial Pairing)
- **Display Masthead (`font-display`):** `Antonio` (700) — tall condensed wordmark.
- **Headlines & Story Titles (`font-serif`):** `Source Serif 4` (400/500/600) — crisp, airy titles.
- **UI, Nav, Metadata & Body (`font-sans`):** `Inter` (400/500/600/700).
- **Market Numbers & Tables (`font-sans tabular-nums`):** Crisp Investing.com-style `tabular-nums` — `font-medium #1f2937` for primary prices, `font-normal #334155` for secondary numbers, muted uppercase `#64748b` headers on `#f8fafc`. Avoid heavy bold black `font-mono` walls.
- **Standard Sizes:**
  - Top nav links: `11.5px–12.5px` semibold uppercase
  - Section headers: `12px–13px` bold uppercase, tracking `0.05em–0.06em`
  - Article / Chapter H1: `32px–40px` semibold serif, leading `1.15`
  - Body prose: `15.5px–16.5px` regular Inter, leading `1.78`
  - Timestamps, captions & metadata: `11.5px–12.5px` muted `#64748b`

## 3. Editorial Layout Rhythm
- **Container Width:** Wide crisp desktop layout (`max-w-[1440px] px-4 sm:px-6 lg:px-8`).
- **Corners:** Sharp / editorial (`rounded-none`, `rounded-[2px]`, or `rounded-[4px]`). Flat design with crisp `1px` hairlines — no puffy SaaS drop shadows or oversized rounded-2xl cards on public content.
- **Tables:** Top rule `2px solid #171725`, clean horizontal row hairlines `#e5e7eb`, zero vertical cell borders, alternating `#f8fafc` rows, right-aligned `tabular-nums` numeric columns.

## 4. Public Visitor Rules (NEVER Expose Internal Tooling)
- NEVER show `Admin Panel` links, AI/automation badges (`Verified Synthesis`, `Automated Engine`, `E-E-A-T Ready`), originality scores (`96% Original`), or quality-gate metrics on public pages. All admin controls live quietly at `/admin`.
- Generated fallback cover images (`lib/cover.ts`) must stay **text-free, light white/slate/navy/red editorial chart graphics**.

## 5. Anti–Vibe-Coded Editorial Rules (MANDATORY)
NEVER introduce these AI-template / "vibe-coded" anti-patterns on ANY public page, CMS page, article, or `/learn` chapter:
- **NO rainbow icon card grids:** Never build 2×2 or 3-column card grids with red/blue/green/amber left borders and solid colored square icon badges. Use **real data charts**, **plain numbered editorial rows (`01`, `02`, `03` with hairline dividers)**, or **flat typographic columns** instead.
- **NO pastel alert/box soup OR colored border stripes on boxes:** Never wrap callouts, Key Takeaways, Pros/Cons, Risk Notes, or diagram step cards in tinted pastel fills (`#f0fdf4`, `#fef2f2`, `#eff6ff`) OR colored top/left border stripes (`border-t-2 border-red-*`, `border-l-4 border-blue-*`). Use **pure white surfaces, neutral `1px solid #e5e7eb` horizontal hairlines, and crisp dark typography (`#111827`)** — just like a real printed textbook or Zerodha Varsity chapter.
- **NO pill/badge soup:** Avoid rounded colored pills (`BEGINNER`, `INTERMEDIATE`, `1 live · 15 planned`, eyebrow labels above every heading, or pill filter bars). Use **clean underline tabs**, plain muted text metadata (`15 chapters · Beginner`), and quiet typography.
- **NO boxed floating sidebars or rainbow dots:** Learning/doc sidebars (GeeksforGeeks style) must be **flat, full-height `#f8f9fa` hairline-ruled rails** with clean text items and a single thin `#b91c1c` left rule on the active item — never rounded floating card boxes or colored dots beside every item.
- **NO heavy chrome in reading headers:** Keep article/chapter metadata rows calm (`7 min read · Updated Dec 28, 2026`). Place secondary interactive actions (like `Mark as Complete`) quietly in the bottom footer alongside `Prev / Next`.
- **NO outer "VISUAL SUMMARY" badge bars around charts:** Render charts/diagrams directly on white with a subtle bottom figure caption, just like Investopedia or The Economist.
- **NO AI marketing / meta copy:** Never write *"featuring interactive calculators, SVG diagrams, real numeric examples"*, *"revolutionized dramatically"*, *"In today's fast-paced world"*, or *"delve into"*. Always use the **current real year** (`2026+`, never stale `2023`/`2024`).
- **NO italic gimmick headings** in main page headers unless directly requested (prefer clean straight editorial headings like `Modules` or `Stock Market Basics`).
