import { MODULE_1_CHAPTERS_2_TO_8 } from "./learn-module1-a";
import { MODULE_1_CHAPTERS_9_TO_15 } from "./learn-module1-b";
import type { LearningChapter, LearningModule } from "./types";

/**
 * Original InvestingRadar Learn curriculum (12 modules).
 * For the initial test build, Module 1 includes Chapter 1 fully written with
 * graphical diagrams, an interactive compounding calculator, a 20-year cash vs
 * investing table, and a 3-question quiz. Chapters 2–15 appear as planned
 * syllabus entries (draft) ready to be authored or generated via AI.
 */
export const DEFAULT_LEARNING_MODULES: LearningModule[] = [
  {
    id: "mod-intro-stock-markets",
    slug: "introduction-to-stock-markets",
    moduleNumber: 1,
    title: "Introduction to Stock Markets",
    description:
      "Build a rock-solid foundation: why investing beats idle cash, how NSE/BSE and SEBI work, IPO mechanics, order types, indices, T+1 settlement, and market depth.",
    accentColor: "#16a34a",
    level: "Beginner",
    plannedChapterCount: 15,
    sortOrder: 10,
    status: "published",
  },
  {
    id: "mod-personal-finance-mf",
    slug: "personal-finance-mutual-funds",
    moduleNumber: 2,
    title: "Personal Finance & Mutual Funds",
    description:
      "Goal-based financial planning, emergency funds, SIP vs lump sum investing, index funds, ETFs, asset allocation, EPF, PPF, and retirement corpus math.",
    accentColor: "#2563eb",
    level: "Beginner",
    plannedChapterCount: 7,
    sortOrder: 20,
    status: "published",
  },
  {
    id: "mod-insurance",
    slug: "insurance-wealth-protection",
    moduleNumber: 3,
    title: "Insurance & Wealth Protection",
    description:
      "Understand why risk protection comes before wealth creation: term life cover formulas, health insurance clauses, riders, ULIP comparisons, and claim readiness.",
    accentColor: "#ca8a04",
    level: "Beginner",
    plannedChapterCount: 5,
    sortOrder: 30,
    status: "published",
  },
  {
    id: "mod-fundamental-analysis",
    slug: "fundamental-analysis",
    moduleNumber: 4,
    title: "Fundamental Analysis",
    description:
      "Evaluate businesses like a research analyst — read P&L, balance sheets, and cash flows, calculate ROE/ROCE/P/E, spot red flags, and estimate intrinsic value.",
    accentColor: "#b91c1c",
    level: "Intermediate",
    plannedChapterCount: 8,
    sortOrder: 40,
    status: "published",
  },
  {
    id: "mod-technical-analysis",
    slug: "technical-analysis",
    moduleNumber: 5,
    title: "Technical Analysis",
    description:
      "Decode price action using candlesticks, support/resistance, moving averages, RSI, MACD, Bollinger Bands, volume breakouts, and multi-timeframe confirmation.",
    accentColor: "#0284c7",
    level: "Intermediate",
    plannedChapterCount: 9,
    sortOrder: 50,
    status: "published",
  },
  {
    id: "mod-sector-analysis",
    slug: "sector-analysis",
    moduleNumber: 6,
    title: "Sector Analysis",
    description:
      "Learn sector-specific KPIs and business cycles across Banking (NIM, GNPA), IT Services, Pharma, Auto, FMCG, Energy, Infrastructure, and Metals.",
    accentColor: "#0f766e",
    level: "Intermediate",
    plannedChapterCount: 6,
    sortOrder: 60,
    status: "published",
  },
  {
    id: "mod-taxation",
    slug: "markets-and-taxation",
    moduleNumber: 7,
    title: "Markets & Taxation (India)",
    description:
      "Practical guide to STCG and LTCG on equities and mutual funds, intraday vs F&O business income, dividend taxation, turnover calculation, and ITR filing.",
    accentColor: "#4f46e5",
    level: "Intermediate",
    plannedChapterCount: 5,
    sortOrder: 70,
    status: "published",
  },
  {
    id: "mod-futures",
    slug: "futures-trading",
    moduleNumber: 8,
    title: "Futures Trading",
    description:
      "Master equity and index futures: contract specifications, margin and leverage, mark-to-market settlement, cost of carry, Open Interest, and portfolio hedging.",
    accentColor: "#dc2626",
    level: "Advanced",
    plannedChapterCount: 6,
    sortOrder: 80,
    status: "published",
  },
  {
    id: "mod-options-theory",
    slug: "options-theory",
    moduleNumber: 9,
    title: "Options Theory",
    description:
      "Calls, puts, payoff diagrams, moneyness (ITM/ATM/OTM), option chain reading, PCR, and intuitive guides to Delta, Gamma, Theta, Vega, and Implied Volatility.",
    accentColor: "#d97706",
    level: "Advanced",
    plannedChapterCount: 7,
    sortOrder: 90,
    status: "published",
  },
  {
    id: "mod-option-strategies",
    slug: "option-strategies",
    moduleNumber: 10,
    title: "Option Strategies",
    description:
      "Construct multi-leg payoffs tailored to market direction and volatility: vertical spreads, straddles, strangles, iron condors, covered calls, and protective puts.",
    accentColor: "#7c3aed",
    level: "Advanced",
    plannedChapterCount: 6,
    sortOrder: 100,
    status: "published",
  },
  {
    id: "mod-currency-commodities",
    slug: "currency-commodities-gsecs",
    moduleNumber: 11,
    title: "Currency, Commodities & G-Secs",
    description:
      "Explore INR forex dynamics, gold & silver investing (SGBs, ETFs, MCX), crude oil cycles, Government Securities, T-Bills, and interest-rate linkages.",
    accentColor: "#b45309",
    level: "Advanced",
    plannedChapterCount: 6,
    sortOrder: 110,
    status: "published",
  },
  {
    id: "mod-risk-psychology",
    slug: "risk-management-psychology",
    moduleNumber: 12,
    title: "Risk Management & Psychology",
    description:
      "Protect your capital long term with position sizing, the 1–2% risk rule, risk-reward expectancy, drawdown math, bias checks, and structured trade journaling.",
    accentColor: "#1e3a8a",
    level: "Advanced",
    plannedChapterCount: 6,
    sortOrder: 120,
    status: "published",
  },
];

export const MODULE_1_PLANNED_SYLLABUS: Array<{
  chapterNumber: number;
  title: string;
  summary: string;
}> = [
  {
    chapterNumber: 1,
    title: "Why You Should Invest",
    summary:
      "Discover how inflation quietly erodes idle cash, compare major asset classes by risk and return, and simulate compounding over 20 years.",
  },
  {
    chapterNumber: 2,
    title: "Market Regulators & Their Role",
    summary:
      "Understand how SEBI, RBI, IRDAI, and PFRDA oversee India's capital markets and protect retail investors.",
  },
  {
    chapterNumber: 3,
    title: "Stock Market Intermediaries Explained",
    summary:
      "Map out the roles of brokers, stock exchanges (NSE/BSE), clearing corporations, and depositories (CDSL/NSDL).",
  },
  {
    chapterNumber: 4,
    title: "How Companies Raise Money (Pre-IPO & Funding Stages)",
    summary:
      "Trace a startup's funding journey from bootstrapping and angel rounds to venture capital, private equity, and listing.",
  },
  {
    chapterNumber: 5,
    title: "The IPO Process & Key IPO Terms",
    summary:
      "Learn DRHP, price bands, cut-off bidding, QIB/NII/Retail quotas, allotment, listing gains, and common IPO pitfalls.",
  },
  {
    chapterNumber: 6,
    title: "How Stock Markets Actually Work",
    summary:
      "See how buyers and sellers discover prices every second and learn simple percentage and CAGR return calculations.",
  },
  {
    chapterNumber: 7,
    title: "Stock Market Indices: Nifty 50 & Sensex",
    summary:
      "How headline indices are constructed using free-float market capitalization and why they serve as economic barometers.",
  },
  {
    chapterNumber: 8,
    title: "Essential Stock Market Glossary",
    summary:
      "Quick visual guide to everyday market terms: Bull/Bear, Bid-Ask spread, Liquidity, Market Cap, Circuit Limits, and OHLC.",
  },
  {
    chapterNumber: 9,
    title: "Understanding the Trading Terminal",
    summary:
      "Navigate watchlists, CNC vs MIS product types, Limit/Market/Stop-Loss orders, and order status screens cleanly.",
  },
  {
    chapterNumber: 10,
    title: "Clearing, Settlement & T+1 Cycle",
    summary:
      "Follow what happens behind the scenes after you click Buy or Sell until shares hit your Demat account.",
  },
  {
    chapterNumber: 11,
    title: "Corporate Actions & Price Impact",
    summary:
      "How dividends, stock splits, bonus issues, rights issues, and buybacks adjust share count and market price.",
  },
  {
    chapterNumber: 12,
    title: "Macro Events & Market Impact",
    summary:
      "Connect RBI repo rates, CPI inflation, GDP prints, crude oil, and USD/INR moves to equity sectors.",
  },
  {
    chapterNumber: 13,
    title: "Building Your Investing Framework",
    summary:
      "Define your time horizon, risk tolerance, and checklist before placing your first long-term equity investment.",
  },
  {
    chapterNumber: 14,
    title: "Rights Issues, OFS & FPO Explained",
    summary:
      "Compare how already-listed companies raise additional capital from shareholders and institutional investors.",
  },
  {
    chapterNumber: 15,
    title: "Order Book & Market Depth (Level 2 / Level 3)",
    summary:
      "Read multi-level bid and ask queues to judge liquidity, impact cost, and real-time buying vs selling pressure.",
  },
];

const CHAPTER_1_HTML = `<p>Ask ten Indian families what makes someone financially smart, and nine of them will give you the exact same answer: <em>"Earn well, don't waste money, and save whatever is left in the bank."</em></p>

<p>That advice is half right — and the missing half quietly costs millions of hard-working people their retirement. <strong>Saving</strong> keeps you from spending your salary today. <strong>Investing</strong> keeps a silent thief called <strong>inflation</strong> from shrinking what that salary buys tomorrow.</p>

[[visual:img-ch1-saving]]

<p>Imagine walking into your neighbourhood bakery in 2016 with a crisp ₹100 note and buying a loaf of bread, four buns, and a packet of butter. Now walk into that same bakery in 2026 with that exact same ₹100 note. The note hasn't torn. The number printed on it still proudly reads <code>100</code>. Yet the shopkeeper shakes his head — today, that ₹100 barely covers the bread and butter alone.</p>

<p>Your rupee didn't lose its label; it lost its <strong>purchasing power</strong>. That is inflation in one sentence: <em>the steady rise in the price of everyday life, which means every rupee parked idle quietly buys less each year.</em></p>

<h2>1.1 — Meet Aarav: A Story of Two Different Futures</h2>

<p>Forget dry finance textbooks for a moment. Meet <strong>Aarav</strong>, a 30-year-old software engineer living in Pune. Aarav is disciplined, responsible, and wants to retire comfortably at <strong>age 50</strong> — giving him exactly <strong>20 working years</strong> to build a nest egg that must pay his bills for the next 30 years after retirement.</p>

<p>Here are Aarav's starting numbers on Day 1 (simple, round, realistic figures):</p>

<ul>
  <li><strong>Starting annual income:</strong> ₹6,00,000 (₹50,000 per month), growing <strong>10% every year</strong> with promotions, bonuses, and job switches.</li>
  <li><strong>Starting annual living expenses:</strong> ₹3,60,000 (₹30,000 per month), rising <strong>8% every year</strong> due to inflation, rent hikes, family responsibilities, education, and healthcare.</li>
  <li><strong>Annual surplus saved:</strong> ₹2,40,000 in Year 1 (₹20,000 per month) — growing slightly each year because his salary rises faster than his bills.</li>
</ul>

<p>Now let's test what happens if Aarav follows his parents' rule literally: <strong>he saves every single surplus rupee faithfully — but keeps it idle at 0% return</strong> inside a locker or zero-interest current account. (We're ignoring income taxes for a moment so the raw math stays crystal clear.)</p>

<h3>Table 1.1 — Aarav's 20-Year Cash-Only Journey (0% Return)</h3>

<table>
  <thead>
    <tr>
      <th>Year</th>
      <th>Age</th>
      <th>Annual Income (₹)</th>
      <th>Annual Expenses (₹)</th>
      <th>Surplus Saved (₹)</th>
      <th>Cumulative Idle Cash (₹)</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>30</td><td>6,00,000</td><td>3,60,000</td><td>2,40,000</td><td>2,40,000</td></tr>
    <tr><td>2</td><td>31</td><td>6,60,000</td><td>3,88,800</td><td>2,71,200</td><td>5,11,200</td></tr>
    <tr><td>3</td><td>32</td><td>7,26,000</td><td>4,19,904</td><td>3,06,096</td><td>8,17,296</td></tr>
    <tr><td>4</td><td>33</td><td>7,98,600</td><td>4,53,496</td><td>3,45,104</td><td>11,62,400</td></tr>
    <tr><td>5</td><td>34</td><td>8,78,460</td><td>4,89,776</td><td>3,88,684</td><td>15,51,084</td></tr>
    <tr><td>6</td><td>35</td><td>9,66,306</td><td>5,28,958</td><td>4,37,348</td><td>19,88,432</td></tr>
    <tr><td>7</td><td>36</td><td>10,62,937</td><td>5,71,275</td><td>4,91,662</td><td>24,80,093</td></tr>
    <tr><td>8</td><td>37</td><td>11,69,230</td><td>6,16,977</td><td>5,52,254</td><td>30,32,347</td></tr>
    <tr><td>9</td><td>38</td><td>12,86,153</td><td>6,66,335</td><td>6,19,818</td><td>36,52,165</td></tr>
    <tr><td>10</td><td>39</td><td>14,14,769</td><td>7,19,642</td><td>6,95,127</td><td>43,47,292</td></tr>
    <tr><td>11</td><td>40</td><td>15,56,245</td><td>7,77,213</td><td>7,79,032</td><td>51,26,325</td></tr>
    <tr><td>12</td><td>41</td><td>17,11,870</td><td>8,39,390</td><td>8,72,480</td><td>59,98,805</td></tr>
    <tr><td>13</td><td>42</td><td>18,83,057</td><td>9,06,541</td><td>9,76,516</td><td>69,75,321</td></tr>
    <tr><td>14</td><td>43</td><td>20,71,363</td><td>9,79,065</td><td>10,92,298</td><td>80,67,619</td></tr>
    <tr><td>15</td><td>44</td><td>22,78,499</td><td>10,57,390</td><td>12,21,109</td><td>92,88,728</td></tr>
    <tr><td>16</td><td>45</td><td>25,06,349</td><td>11,41,981</td><td>13,64,368</td><td>1,06,53,096</td></tr>
    <tr><td>17</td><td>46</td><td>27,56,984</td><td>12,33,339</td><td>15,23,644</td><td>1,21,76,740</td></tr>
    <tr><td>18</td><td>47</td><td>30,32,682</td><td>13,32,006</td><td>17,00,676</td><td>1,38,77,416</td></tr>
    <tr><td>19</td><td>48</td><td>33,35,950</td><td>14,38,567</td><td>18,97,383</td><td>1,57,74,800</td></tr>
    <tr><td>20</td><td>49</td><td>36,69,545</td><td>15,53,652</td><td>21,15,893</td><td><strong>1,78,90,693</strong></td></tr>
    <tr><td><strong>Total</strong></td><td><strong>—</strong></td><td><strong>3,43,65,000</strong></td><td><strong>1,64,74,307</strong></td><td><strong>1,78,90,693</strong></td><td><strong>₹1.79 Cr</strong></td></tr>
  </tbody>
</table>

<p>Pause for five seconds and stare at that final number: <strong>₹1,78,90,693 (roughly ₹1.79 crore)</strong>. Sounds rich, doesn't it? Aarav worked 20 years without missing a single month of saving, and now he holds nearly ₹1.8 crore in cash.</p>

<p><strong>Here is the trap almost nobody notices until it is too late:</strong></p>

<ol>
  <li><strong>Look at his Year 20 annual expenses:</strong> That modest ₹30,000/month lifestyle (₹3.6 lakh/year) quietly multiplied more than 4.3× because of 8% inflation. By age 50, Aarav needs <strong>₹15,53,652 per year — that's ₹1,29,471 every single month</strong> just to maintain the exact same standard of living!</li>
  <li><strong>Now count how long ₹1.79 crore survives:</strong> With zero return and bills still climbing 8% every year, Aarav's entire life savings vanishes in <strong>roughly 9 years</strong>. He retires at 50 — and runs out of money before he turns 60!</li>
</ol>

<div class="ir-callout">
  <strong>Pause &amp; Think — Why Does a Standard Savings Account Fail Too?</strong> Even if Aarav parked his cash in a savings account paying 2.5%–3.0% interest, his <em>real return</em> (interest minus inflation) is roughly <strong>−3% to −5% every year</strong>. His passbook number ticks upward slowly while his actual buying power falls backward.
</div>

[[visual:why-cash-loses-grid]]

<h2>1.2 — The Turning Point: Same Salary, Same Effort, Different Habit</h2>

<p>Now let's rewind the clock to when Aarav was 30. He does <em>not</em> get a richer uncle. He does <em>not</em> switch to a higher-paying job. He doesn't skip a single vacation. The <strong>only</strong> change he makes is putting each year's surplus to work instead of leaving it idle.</p>

<p>Compare three paths side by side — <strong>Idle Cash (0%)</strong>, <strong>Fixed Deposits (~6.5% p.a.)</strong>, and <strong>Diversified Equity Investing (~12% p.a. illustrative, year-end deposits, pre-tax)</strong> — plus what that equity corpus actually equals in <em>today's purchasing power</em> after stripping out 8% inflation:</p>

<h3>Table 1.2 — Aarav's 20-Year Wealth Comparison (Idle Cash vs FD vs Equity)</h3>

<table>
  <thead>
    <tr>
      <th>Year</th>
      <th>Surplus Added (₹)</th>
      <th>Idle Cash · 0% (₹)</th>
      <th>Fixed Income · 6.5% (₹)</th>
      <th>Equity · 12% (₹)</th>
      <th>Equity in Today's ₹ (8% Infl.)</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>2,40,000</td><td>2,40,000</td><td>2,40,000</td><td>2,40,000</td><td>2,22,222</td></tr>
    <tr><td>2</td><td>2,71,200</td><td>5,11,200</td><td>5,26,800</td><td>5,40,000</td><td>4,62,963</td></tr>
    <tr><td>3</td><td>3,06,096</td><td>8,17,296</td><td>8,67,138</td><td>9,10,896</td><td>7,23,099</td></tr>
    <tr><td>4</td><td>3,45,104</td><td>11,62,400</td><td>12,68,606</td><td>13,65,307</td><td>10,03,542</td></tr>
    <tr><td>5</td><td>3,88,684</td><td>15,51,084</td><td>17,39,749</td><td>19,17,828</td><td>13,05,242</td></tr>
    <tr><td>6</td><td>4,37,348</td><td>19,88,432</td><td>22,90,181</td><td>25,85,315</td><td>16,29,187</td></tr>
    <tr><td>7</td><td>4,91,662</td><td>24,80,093</td><td>29,30,704</td><td>33,87,215</td><td>19,76,407</td></tr>
    <tr><td>8</td><td>5,52,254</td><td>30,32,347</td><td>36,73,453</td><td>43,45,934</td><td>23,47,973</td></tr>
    <tr><td>9</td><td>6,19,818</td><td>36,52,165</td><td>45,32,046</td><td>54,87,265</td><td>27,44,999</td></tr>
    <tr><td>10</td><td>6,95,127</td><td>43,47,292</td><td>55,21,756</td><td>68,40,864</td><td>31,68,643</td></tr>
    <tr><td>11</td><td>7,79,032</td><td>51,26,325</td><td>66,59,703</td><td>84,40,800</td><td>36,20,114</td></tr>
    <tr><td>12</td><td>8,72,480</td><td>59,98,805</td><td>79,65,064</td><td>1,03,26,176</td><td>41,00,666</td></tr>
    <tr><td>13</td><td>9,76,516</td><td>69,75,321</td><td>94,59,309</td><td>1,25,41,832</td><td>46,11,606</td></tr>
    <tr><td>14</td><td>10,92,298</td><td>80,67,619</td><td>1,11,66,462</td><td>1,51,39,151</td><td>51,54,291</td></tr>
    <tr><td>15</td><td>12,21,109</td><td>92,88,728</td><td>1,31,13,391</td><td>1,81,76,958</td><td>57,30,135</td></tr>
    <tr><td>16</td><td>13,64,368</td><td>1,06,53,096</td><td>1,53,30,130</td><td>2,17,22,561</td><td>63,40,608</td></tr>
    <tr><td>17</td><td>15,23,644</td><td>1,21,76,740</td><td>1,78,50,232</td><td>2,58,52,913</td><td>69,87,240</td></tr>
    <tr><td>18</td><td>17,00,676</td><td>1,38,77,416</td><td>2,07,11,173</td><td>3,06,55,938</td><td>76,71,619</td></tr>
    <tr><td>19</td><td>18,97,383</td><td>1,57,74,800</td><td>2,39,54,783</td><td>3,62,32,034</td><td>83,95,399</td></tr>
    <tr><td>20</td><td>21,15,893</td><td><strong>1,78,90,693</strong></td><td><strong>2,76,27,737</strong></td><td><strong>4,26,95,771</strong></td><td><strong>91,60,301</strong></td></tr>
  </tbody>
</table>

<p>Look at Years 1 to 5 first — then look at Years 15 to 20. In the first five years, investing barely looks worth the fuss (₹19.2L vs ₹15.5L cash — only ₹3.7L ahead). That's why impatient beginners quit early! Yet notice what happens once <strong>compounding</strong> (returns generating their own returns) kicks in after Year 10:</p>

<ul>
  <li>By <strong>Year 12</strong>, Aarav crosses his first <strong>₹1 crore</strong> — four full years earlier than cash.</li>
  <li>Between <strong>Year 19 and Year 20 alone</strong>, his equity portfolio jumps by <strong>₹64.6 lakh</strong> in a single year — more than triple the ₹21.2 lakh fresh money he added that year!</li>
  <li>At <strong>age 50</strong>, he holds <strong>₹4.27 crore</strong> instead of ₹1.79 crore — an extra <strong>₹2.48 crore</strong> created purely by patience and compounding. Even if he moves it into conservative 8.5% income options at retirement, it funds his inflation-adjusted lifestyle for roughly <strong>30 years</strong> (to age 80!) instead of running dry at age 59.</li>
</ul>

[[visual:inflation-vs-investing]]

<div class="ir-callout">
  <strong>Try the Math Yourself — Nominal vs Real Return:</strong>
  If an investment pays 12% and inflation is 6%, beginners subtract <code>12% − 6% = 6%</code>. For exact finance math (the Fisher formula), real return is <code>((1 + 0.12) ÷ (1 + 0.06)) − 1 = 5.66%</code>. Always judge your savings by <strong>real return after inflation and taxes</strong>.
</div>

<h2>1.3 — Test Your Own Timeline (Interactive Simulator)</h2>

<p>Swap Aarav's numbers for your own. Drag the sliders below to test how much difference even 5 extra years — or starting at age 25 instead of 30 — creates:</p>

[[calc:sip]]

<h2>1.4 — Where Does Invested Money Actually Go? India's Four Core Asset Classes</h2>

<p>Once you decide to invest, you face the natural next question: <em>"Buy what?"</em> Financial assets are grouped into families called <strong>asset classes</strong>. Each behaves differently during booms, recessions, and inflation spikes — just like players in a cricket team have different roles.</p>

[[visual:asset-risk-return]]

<h3>1. Fixed Income (The Steady Defender)</h3>
<p>When you buy a fixed-income instrument, you are effectively <strong>lending money</strong> to a bank, government, or company in exchange for promised interest and repayment of principal on a fixed date. Because cash flows are predictable, short-term ups and downs are minimal — yet returns rarely crush inflation after tax.</p>
<ul>
  <li><strong>Bank Fixed Deposits (FDs):</strong> Safest everyday choice; deposits up to ₹5 lakh per bank per depositor are insured by DICGC. Interest is taxed at your income tax slab rate.</li>
  <li><strong>Government Securities (G-Secs) &amp; Treasury Bills (T-Bills):</strong> Issued by the Government of India via RBI. T-Bills mature in 91, 182, or 364 days; G-Secs run 5–40 years with virtually zero default risk.</li>
  <li><strong>PPF &amp; EPF:</strong> Long-term tax-advantaged retirement accounts backed by the government (subject to statutory lock-ins and annual limits).</li>
  <li><strong>Corporate Bonds &amp; NCDs:</strong> Loans to companies. Higher-rated (AAA) bonds pay modestly above FDs; lower-rated bonds pay more <em>only because the chance of default is higher</em>.</li>
</ul>

<h3>2. Equities / Stocks (The Long-Term Wealth Builder)</h3>
<p>When you buy a share of HDFC Bank, Infosys, or Reliance, you aren't lending money — you are becoming a <strong>part-owner (shareholder)</strong> of a real business. When the business sells more products, raises prices with inflation, and grows profits over decades, the value of your slice rises alongside dividends paid out of cash profits.</p>
<p>Historically across India and globally, diversified equities have outpaced inflation over 7–15+ year windows — but they come with a psychological admission ticket: <strong>temporary drops of 15%–35% happen regularly</strong>. Investors who can sit calmly through those drops capture the long-term compounding; those who panic-sell at lows lock in losses.</p>

<h3>3. Gold &amp; Silver (The Crisis &amp; Inflation Hedge)</h3>
<p>Gold doesn't pay dividends or manufacture cars. Yet for centuries — and especially in Indian households — gold has held purchasing power during currency weakness, wars, and geopolitical shocks. Rather than paying steep jewellery making charges (10%–25%), modern investors typically prefer <strong>Gold ETFs</strong>, <strong>Gold Mutual Funds</strong>, or existing <strong>Sovereign Gold Bonds (SGBs)</strong> trading on exchanges.</p>

<h3>4. Real Estate &amp; REITs (Tangible Cash-Flowing Assets)</h3>
<p>Owning apartments, land, or commercial offices generates two returns: <strong>rental yield</strong> (typically 2%–4% residential, 6%–8% commercial in India) and <strong>capital appreciation</strong>. Drawbacks include massive ticket sizes, stamp duty/registration costs, maintenance, and low liquidity (you can't sell "one bedroom" next Tuesday if you need cash). <strong>REITs (Real Estate Investment Trusts)</strong> solve this by letting everyday investors buy units of Grade-A office parks and malls on NSE/BSE for a few hundred rupees.</p>

<h3>Side-by-Side Comparison (2026 India Reference)</h3>

<table>
  <thead>
    <tr>
      <th>Asset Class</th>
      <th>Typical Return Tendency*</th>
      <th>Risk / Volatility</th>
      <th>Liquidity</th>
      <th>2026 Tax Snapshot (Individuals)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Fixed Income (FD/Bonds)</strong></td>
      <td>6% – 8% p.a.</td>
      <td>Low</td>
      <td>High (FDs/T-Bills) to Low (PPF)</td>
      <td>Interest taxed at income slab rate (PPF exempt-exempt-exempt)</td>
    </tr>
    <tr>
      <td><strong>Listed Equities / Equity MF</strong></td>
      <td>11% – 14% p.a.</td>
      <td>High (short term)</td>
      <td>Very High (T+1 cash settlement)</td>
      <td>STCG (≤1 yr): 20% · LTCG (&gt;1 yr): 12.5% above ₹1.25L/yr exemption</td>
    </tr>
    <tr>
      <td><strong>Gold ETFs / Physical Gold</strong></td>
      <td>8% – 10% p.a.</td>
      <td>Moderate</td>
      <td>High (ETFs)</td>
      <td>Slab rate if short-term; 12.5% LTCG after holding threshold</td>
    </tr>
    <tr>
      <td><strong>Real Estate / REITs</strong></td>
      <td>7% – 10% p.a.</td>
      <td>Moderate – High</td>
      <td>Very Low (physical) / High (REIT)</td>
      <td>Property LTCG (&gt;2 yrs): 12.5% (no indexation on new buys)</td>
    </tr>
  </tbody>
</table>

<p><em>*Historical broad pre-tax ranges — never guaranteed future returns. Confirm exact current tax rules with a CA for your specific filing status.</em></p>

<h2>1.5 — Going Deeper: Mixing Assets by Life Stage (Asset Allocation)</h2>

<p>Smart investing isn't picking <em>one</em> asset class — it's blending them so your portfolio grows in good years without ruining your sleep in bad years. That deliberate mix is called <strong>asset allocation</strong>.</p>

<p>A helpful starter guideline is <strong>"100 minus your age" in equity</strong> (some younger investors with stable jobs stretch slightly higher, while anyone needing money in 1–3 years keeps it strictly in fixed income regardless of age):</p>

[[visual:ch1-allocation-age]]

<p>Think of <strong>risk vs volatility</strong> like driving on an expressway: potholes and speed bumps (<em>volatility</em>) shake the car for a few seconds, which is uncomfortable but normal. Driving off a cliff with no brakes — putting borrowed money into an unregulated tip stock or complex derivative you don't understand — is <em>permanent capital loss</em>.</p>

<h2>1.6 — Three Non-Negotiable Rules Before Your First Stock Purchase</h2>

[[visual:three-rules-grid]]

<div class="ir-callout">
  <strong>Bonus Check — What If You Start 5 Years Late?</strong> Using Aarav's exact salary and expenses, delaying investing from age 30 to age 35 costs him over <strong>₹1.45 crore</strong> by age 50 — even though he only skipped about ₹15.5 lakh of early contributions. Time in the market beats trying to predict perfect entry days.
</div>

<p><strong>Coming Up in Chapter 2:</strong> Now that you know <em>why</em> investing matters, you're probably thinking: <em>"Wait — if I send my hard-earned money into the stock market, who makes sure nobody cheats me or runs away with my shares?"</em> In Chapter 2, we meet India's four financial watchdogs — led by <strong>SEBI</strong> and the <strong>RBI</strong> — through a simple neighbourhood kirana-store story.</p>`;

export const DEFAULT_LEARNING_CHAPTERS: LearningChapter[] = [
  {
    id: "ch-m1-01-why-invest",
    moduleId: "mod-intro-stock-markets",
    slug: "why-you-should-invest",
    chapterNumber: 1,
    title: "Why You Should Invest",
    summary:
      "See why idle cash loses purchasing power to inflation, compare India's four core asset classes visually, and test compounding yourself.",
    contentHtml: CHAPTER_1_HTML,
    readTimeMinutes: 12,
    keyTakeaways: [
      "Saving protects cash from being spent today; investing protects purchasing power from inflation tomorrow.",
      "Over 20 years, 8% annual inflation lifts living expenses more than 4.3× — turning ₹30,000/month into ₹1.29 lakh/month.",
      "In Aarav's exact example, moving the same surplus from 0% cash to 12% compounding adds ₹2.48 crore over 20 years.",
      "Match asset classes to time horizon: fixed income for 0–3 year needs, diversified equities for 5+ year wealth creation, and gold as a hedge.",
    ],
    quiz: [
      {
        question: "Why does holding all your long-term savings in cash hurt wealth?",
        options: [
          "Banks delete cash balances after 10 years",
          "Inflation steadily reduces what each rupee can buy",
          "Cash is illegal to hold in large amounts",
          "Cash always rises faster than stocks",
        ],
        correctIndex: 1,
        explanation:
          "Inflation increases the cost of goods and services every year. If your money earns 0% (or less than inflation), your real purchasing power shrinks continuously.",
      },
      {
        question: "Which asset class is generally best suited for a 1-year emergency fund?",
        options: [
          "Small-cap stocks",
          "Options trading",
          "Fixed income / liquid savings instruments",
          "Cryptocurrency",
        ],
        correctIndex: 2,
        explanation:
          "Money needed within 1–3 years should prioritize capital safety and liquidity — making bank FDs, liquid funds, or savings accounts far more suitable than volatile equities.",
      },
      {
        question: "What makes compounding especially powerful for young investors?",
        options: [
          "Higher brokerage fees",
          "Returns earning additional returns over a longer time horizon",
          "Guaranteed zero volatility every single month",
          "Avoiding all forms of diversification",
        ],
        correctIndex: 1,
        explanation:
          "Compounding accelerates exponentially with time because each year's investment gains generate their own returns in subsequent years.",
      },
    ],
    status: "published",
    sortOrder: 10,
  },
  ...MODULE_1_CHAPTERS_2_TO_8,
  ...MODULE_1_CHAPTERS_9_TO_15,
];
