# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- *(inferred)* Everyday Indian and global retail investors, beginners learning investing concepts, and market observers checking daily prices, mutual funds, IPOs, brokers, and financial news in one calm place.
- *(inferred)* Internal site owner/editor managing automated news ingestion, editorial review, CMS pages, learning modules, navigation, and site settings from `/admin`.

## Product Purpose
InvestingRadar (`investingradar.in`) brings together live Indian and global market benchmarks (Nifty 50, Sensex, indices, stocks, forex, commodities, crypto, IPOs), mutual fund research, broker comparisons, structured personal finance learning guides (`/learn`), and original market news briefings. Success means trustworthy, readable, monetizable content that helps visitors understand markets without clutter or noise.

## Positioning
*(inferred)* Combines multi-source market news briefings, live market data/charts, mutual fund and broker lookups, and textbook-style learning modules in a single calm, uncluttered financial publication tailored to Indian retail investors alongside global benchmarks.

## Operating Context
- Public web publication accessed on desktop and mobile browsers (`https://investingradar.in`).
- Monetization & Google ecosystem focus: designed for AdSense / Google Reader Revenue Manager readiness, NewsArticle structured data, `sitemap.xml`, `news-sitemap.xml`, and `ads.txt`.
- Backed by Next.js 16 (App Router, Cache Components), PostgreSQL (`pg`), Vercel Analytics & Speed Insights, scheduled ingestion cron (`/api/cron/run`), and a TOTP-protected `/admin` panel.

## Capabilities and Constraints
- Public sections: Latest news & category pages (`/category/[category]`, `/article/[category]/[slug]`), Markets (`/markets`, `/markets/stocks`, `/markets/indices`, `/markets/forex`, `/markets/crypto`, `/markets/ipo`, `/markets/[symbol]`), Mutual Funds (`/mutual-funds`), Personal Finance (`/personal-finance`), Brokers (`/brokers`), Learn (`/learn`), Authors (`/authors`), and trust/CMS pages (`/about`, `/editorial-policy`, `/disclaimer`, `/privacy-policy`, `/terms`, `/contact`, `/pages/[slug]`).
- **Hard content & privacy rules:**
  - Never expose `/admin` links, automation/AI badges, originality scores, or quality-gate metrics on public visitor pages.
  - Ethical multi-source fact synthesis with source attribution and non-financial-advice disclaimers; no single-article paraphrasing or copied third-party news photos.
  - Market prices and interactive charts are powered by live/dedicated market feeds (`lightweight-charts`, NSE/Yahoo/Binance), separate from article prose.
- **Open/undecided:** Exact final Google Reader Revenue Manager / AdSense rollout scope (e.g., whether `swg-basic.js` runs on all public pages or only article pages).

## Brand Commitments
- **Name & domain:** InvestingRadar (`investingradar.in`).
- **Assets on hand:** `public/logo-investingradar.png`, `public/og-share.jpg`, `app/icon.svg`, `app/apple-icon.png`.
- **Voice:** Calm, factual, journalistic, objective — never hype, clickbait, or personalized investment advice.
- **Binding design constraint (volunteered prior to init):** White canvas with editorial crimson red primary and deep navy blue secondary accents, no heavy dark/black SaaS aesthetic, and authentic classic publication feel (full details maintained in `.agents/skills/marketdesk-design/SKILL.md`).

## Evidence on Hand
- Real live app routes under `app/`, components under `components/`, PostgreSQL-backed store and ingestion pipeline under `lib/`.
- Live market data modules (`lib/nse-live.ts`, `lib/nifty50-live.ts`, `lib/chart-data.ts`, `lib/markets.ts`, `lib/mutual-fund-analytics.ts`).
- Do not fabricate testimonials, user counts, press quotes, or guaranteed financial claims.

## Product Principles
1. **Clarity over noise:** Present dense market data and financial guides cleanly without hype, clutter, or fake urgency.
2. **Trust and transparency:** Cite sources cleanly, disclose informational-only status, and keep internal tooling invisible to readers.
3. **Ethical automation:** Automate research clustering and drafting while enforcing originality, factual accuracy, and human-configurable publishing modes in `/admin`.
4. **Reader-first monetization:** Structure every page to support sustainable ad and Google News/Reader Revenue monetization without degrading reading quality.

## Accessibility & Inclusion
- *(undecided / inferred)* Standard legible sans-serif body text, strong color contrast on white surfaces, responsive mobile reading layouts, and keyboard-accessible navigation.
