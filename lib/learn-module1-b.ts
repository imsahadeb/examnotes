import type { LearningChapter } from "./types";

const MOD_ID = "mod-intro-stock-markets";

export const MODULE_1_CHAPTERS_9_TO_15: LearningChapter[] = [
  {
    id: "ch-m1-09-trading-terminal",
    moduleId: MOD_ID,
    slug: "understanding-the-trading-terminal",
    chapterNumber: 9,
    title: "Understanding the Trading Terminal",
    summary:
      "Take a guided tour of a live trading screen — 2FA login, Marketwatch, CNC vs MIS vs MTF, Market/Limit/SL trigger math, Order Book, and Trade Book.",
    readTimeMinutes: 10,
    status: "published",
    sortOrder: 90,
    contentHtml: `<p>The very first time Aarav opened a live trading terminal at 9:15 AM, it looked like the cockpit of a Boeing 737 — flashing green and red numbers, abbreviations like <em>CNC, MIS, SL, SL-M, LTP, AMO</em>, and a countdown timer ticking every second.</p>

<p>Take a deep breath. You only need to master <strong>six simple buttons</strong> to place calm, mistake-free orders — and avoiding one tiny dropdown mistake (like clicking Market instead of Limit on a thin stock!) can save you thousands of rupees over your investing life.</p>

<h2>9.1 — Your 4-Zone Screen Tour (From Login to Holdings)</h2>

<ol>
  <li><strong>2FA Secure Login:</strong> Under SEBI security mandates, every broker requires two-factor authentication (password/PIN + TOTP/biometric OTP) before granting access. Never share your login OTP with anyone.</li>
  <li><strong>Marketwatch (Watchlist):</strong> Your personal pinned list of favourite stocks, ETFs, and indices — showing live LTP, % change from yesterday's close, and quick <strong>Buy / Sell</strong> shortcuts.</li>
  <li><strong>Orders vs Positions vs Holdings:</strong>
    <ul>
      <li><strong>Order Book:</strong> Shows today's <em>instructions</em> (Open / Pending, Executed, Rejected, Cancelled).</li>
      <li><strong>Trade Book:</strong> Shows actual <em>completed fills</em> (exact price &amp; timestamp — one order of 100 shares can split into 2 partial fills!).</li>
      <li><strong>Positions:</strong> Shows today's open intraday or F&amp;O trades.</li>
      <li><strong>Holdings:</strong> Shows shares sitting safely inside your CDSL/NSDL Demat account for the long term.</li>
    </ul>
  </li>
  <li><strong>Funds / Margin Tab:</strong> Displays cash available for new buys, used margin, and collateral value.</li>
</ol>

<h2>9.2 — Product Types: CNC vs MIS vs MTF</h2>

<p>Think of the <strong>Product Type</strong> toggle as telling your broker: <em>"How long do I plan to hold this share?"</em></p>

<table>
  <thead>
    <tr>
      <th>Code</th>
      <th>Full Name</th>
      <th>Holding Period</th>
      <th>Cash Needed</th>
      <th>Best For</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>CNC</strong></td><td>Cash and Carry</td><td>Days, months, or decades (Demat delivery)</td><td>100% full cash</td><td>Long-term investors (zero leverage risk)</td></tr>
    <tr><td><strong>MIS</strong></td><td>Margin Intraday Square-off</td><td>Same day only (auto-closed ~3:15–3:20 PM)</td><td>Upfront SEBI margin (~20%–100%)</td><td>Intraday traders (zero overnight hold)</td></tr>
    <tr><td><strong>MTF</strong></td><td>Margin Trading Facility</td><td>Multi-day (daily interest charged)</td><td>Partial cash + broker loan</td><td>Experienced traders (magnifies losses too!)</td></tr>
  </tbody>
</table>

<h2>9.3 — Four Core Order Types (With Worked Examples!)</h2>

<p>Suppose <strong>Kora Looms</strong> is trading at <strong>₹500.00</strong> right now. Watch how each order behaves differently:</p>

[[visual:ch9-order-types-flow]]

<h3>Exact Stop-Loss (SL) Trigger Walkthrough — Don't Mix Up Trigger vs Limit!</h3>

<p>This confuses almost every beginner, so let's make it effortless. Suppose Aarav buys <strong>Kora Looms at ₹500</strong> and wants automatic protection if the stock suddenly crashes — he sets a <strong>Stop-Loss Sell (SL)</strong> order:</p>

<ul>
  <li><strong>Trigger Price = ₹480.00</strong> (the alarm bell — wakes up your order!)</li>
  <li><strong>Limit Price = ₹478.00</strong> (the lowest price you're willing to accept once triggered)</li>
  <li>If Kora Looms drops calmly through ₹480 → your order wakes up and immediately sells at the best available buyer between <strong>₹480 and ₹478</strong>.</li>
  <li><strong>Buffer rule:</strong> Always leave a small gap (e.g., ₹2) between Trigger and Limit! If a stock crashes straight past ₹480 to ₹476 in one fast tick and both Trigger &amp; Limit were set to ₹480, your Sell order stays <em>unfilled</em> while the stock keeps falling!</li>
</ul>

<div class="ir-callout">
  <strong>Order Tip — Avoid Market Orders in Thin Stocks:</strong>
  Always prefer <strong>CNC + Limit Order</strong> for delivery investing — especially during the noisy opening 15 minutes (<strong>9:15–9:30 AM IST</strong>) or in small-cap stocks with wide bid–ask gaps. A quick Market Buy during a sudden spike can fill 2%–3% above the last price you saw!
</div>

<h2>9.4 — Going Deeper: Special Validity &amp; After-Market Orders</h2>

<ul>
  <li><strong>DAY Order:</strong> Default setting. If unfilled by 3:30 PM IST, it expires harmlessly at market close.</li>
  <li><strong>IOC (Immediate or Cancel):</strong> Fills whatever shares are available <em>instantly</em> at your price and cancels the remaining unfilled quantity immediately.</li>
  <li><strong>AMO (After Market Order):</strong> Lets busy salaried investors queue buy/sell orders at night or on weekends — sent to NSE/BSE automatically at 9:15 AM on the next trading day.</li>
  <li><strong>5-Depth Market Window (Quick Preview):</strong> Shows the top 5 buyers and sellers stacked under the LTP (we'll decode Level 2 &amp; Level 3 depth fully in Chapter 15!).</li>
</ul>

<p><strong>Coming Up in Chapter 10:</strong> Okay — Aarav clicked <strong>Buy (CNC, Limit ₹500)</strong> and got his green fill tick! Now what happens overnight until the shares legally land in his CDSL/NSDL Demat account — and <em>exactly</em> how much brokerage, STT, stamp duty, and 18% GST appear on his evening bill?</p>`,
    keyTakeaways: [
      "Master four screen zones first: Marketwatch, Order Book (instructions), Trade Book (fills), and Holdings (Demat).",
      "Select CNC for delivery investing (100% cash, no auto-square-off) and MIS strictly for same-day trades.",
      "Limit orders control exact price; Market orders prioritize immediate fill (risking slippage in thin stocks).",
      "Always leave a small buffer between Trigger and Limit prices on Stop-Loss (SL) orders so fast drops don't skip your exit.",
    ],
    quiz: [
      {
        question: "Which product code should you select to buy shares and hold them safely for 5 years?",
        options: ["MIS", "CNC", "NRML Options", "Intraday Short"],
        correctIndex: 1,
        explanation: "CNC (Cash and Carry) delivers shares into your CDSL/NSDL Demat account with zero leverage for long-term holding.",
      },
      {
        question: "You refuse to pay more than ₹495 per share for Kora Looms currently trading at ₹502. Which order should you place?",
        options: ["Market Buy", "Limit Buy at ₹495", "MIS Short", "IOC Sell"],
        correctIndex: 1,
        explanation: "A Limit Buy at ₹495 guarantees your trade executes only at ₹495 or lower.",
      },
      {
        question: "What is the key difference between the Order Book and the Trade Book?",
        options: [
          "Order Book tracks dividends; Trade Book tracks IPOs",
          "Order Book shows all instructions (open/rejected/cancelled); Trade Book shows only completed fills",
          "They are permanently identical",
          "Trade Book only updates once a year",
        ],
        correctIndex: 1,
        explanation: "One order in the Order Book can show as Pending, Rejected, or split across multiple completed executions inside the Trade Book.",
      },
    ],
  },

  {
    id: "ch-m1-10-settlement",
    moduleId: MOD_ID,
    slug: "clearing-settlement-t-plus-1-cycle",
    chapterNumber: 10,
    title: "Clearing, Settlement & T+1 Cycle",
    summary:
      "Trace every step after Buy/Sell under India's T+1 cycle, decode a real ₹1L brokerage & tax Contract Note (STT, 18% GST, Stamp Duty), and understand BTST risk.",
    readTimeMinutes: 10,
    status: "published",
    sortOrder: 100,
    contentHtml: `<p>When Aarav clicks <strong>Buy 200 shares of Kora Looms @ ₹500 (₹1,00,000)</strong> on Tuesday morning, the green tick appears in 0.2 seconds. Yet legally, the shares aren't sitting inside his CDSL Demat locker yet — they are on their way through India's ultra-fast <strong>T+1 Settlement Cycle</strong>.</p>

<p>(If you ever read older finance books written before 2023, they still mention <code>T+2</code> or even <code>T+3</code> settlement. India completed its nationwide upgrade to <strong>T+1</strong> — making us one of the fastest major equity markets on the planet!)</p>

[[visual:t-plus-one]]

<h2>10.1 — Buy Side vs Sell Side (Step by Step)</h2>

<ul>
  <li><strong>On a BUY (Tuesday = T+0):</strong> Your ₹1,00,000 cash is debited immediately from your trading balance → Tuesday night NCL/ICCL calculates net shares owed → <strong>Wednesday afternoon (T+1)</strong>, the 200 shares land safely inside your Demat account under your PAN.</li>
  <li><strong>On a SELL (Tuesday = T+0):</strong> When you sell delivery shares, your broker pulls the 200 shares from your Demat (after your TPIN/DDPI confirmation) → delivers them to NCL on Wednesday → <strong>your sale cash becomes fully withdrawable on Wednesday (T+1)</strong>! *(Note: SEBI's upfront rules let you reuse sale proceeds immediately for fresh trades the same day in most cases.)*</li>
</ul>

<h2>10.2 — Real Sample Bill: What Charges Show Up on ₹1,00,000 Trade?</h2>

<p>Many beginners think "₹0 brokerage" means "zero cost." Not quite! While discount brokers charge ₹0 on delivery brokerage, the <strong>Government of India, Exchanges, and SEBI</strong> still collect tiny statutory taxes and fees on every trade.</p>

<p>Here is an <strong>illustrative 2026 round-trip bill</strong> (Buy ₹1,00,000 + Sell ₹1,00,000 = ₹2,00,000 total turnover) with a typical Indian discount broker:</p>

<table>
  <thead>
    <tr>
      <th>Charge Component</th>
      <th>Delivery · CNC (Buy + Sell)</th>
      <th>Intraday · MIS (Buy + Sell)</th>
      <th>Who Collects It</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>Brokerage</strong></td><td>₹0.00</td><td>₹40.00 (₹20 × 2)</td><td>Your Broker</td></tr>
    <tr><td><strong>STT (Securities Txn Tax)</strong></td><td><strong>₹200.00</strong> (0.1% Buy + 0.1% Sell)</td><td>₹25.00 (0.025% Sell only)</td><td>Central Government</td></tr>
    <tr><td><strong>Exchange Txn Charge (NSE)*</strong></td><td>₹5.94 (~0.00297%)</td><td>₹5.94 (~0.00297%)</td><td>NSE / BSE</td></tr>
    <tr><td><strong>SEBI Turnover Fee</strong></td><td>₹0.20 (₹10 / crore)</td><td>₹0.20 (₹10 / crore)</td><td>SEBI</td></tr>
    <tr><td><strong>Stamp Duty (Buy Only)</strong></td><td>₹15.00 (0.015% Buy)</td><td>₹3.00 (0.003% Buy)</td><td>State Government</td></tr>
    <tr><td><strong>GST (18% on Brok + Txn + SEBI)</strong></td><td>₹1.11</td><td>₹8.31</td><td>Government (GST)</td></tr>
    <tr><td><strong>Total Trade Charges**</strong></td><td><strong>~₹222.25 (~0.22%)</strong></td><td><strong>~₹82.45 (~0.08%)</strong></td><td>—</td></tr>
  </tbody>
</table>

<p><em>*Rates illustrative of standard NSE cash equity schedules in 2026 (BSE varies slightly). **When selling Delivery shares from Demat, brokers also deduct a small flat <strong>DP charge</strong> per stock per day (commonly ₹13–₹16 + 18% GST ≈ ₹15–₹19) directly on your ledger — separate from the Contract Note!</em></p>

<div class="ir-callout">
  <strong>Notice Why STT Changes Everything:</strong>
  For a ₹1L round-trip delivery trade, STT alone (₹200) accounts for roughly <strong>90% of your entire transaction bill</strong>! For intraday trades, STT is 8× smaller — though trading too frequently still bleeds charges rapidly over hundreds of trades.
</div>

<h2>10.3 — Going Deeper: BTST Trades &amp; Short-Delivery Risk</h2>

<p>Suppose Aarav buys 200 shares of Kora Looms on <strong>Tuesday</strong> (CNC), wakes up <strong>Wednesday morning</strong> to see the stock jump +8%, and wants to sell immediately — <em>before</em> the shares even settle into his Demat account that afternoon!</p>

<p>That trade is called <strong>BTST (Buy Today, Sell Tomorrow)</strong>. Brokers allow it — <strong>with one rare catch worth knowing:</strong></p>
<ul>
  <li>If the <em>original seller</em> who sold to Aarav on Tuesday fails to deliver those 200 shares to the clearing corporation (a <strong>short delivery</strong>), the exchange runs an auction market to buy replacement shares.</li>
  <li>If Aarav already sold those unsettled shares on Wednesday morning, <em>his</em> Wednesday sale can also land in short delivery — exposing him to an auction penalty difference! (Thankfully, short deliveries are uncommon in liquid Nifty 500 stocks, but always be extra cautious doing BTST on upper-circuit small-caps.)</li>
</ul>

<h2>10.4 — Three Post-Trade Documents to Always Verify</h2>

<table>
  <thead>
    <tr>
      <th>Record</th>
      <th>When It Arrives</th>
      <th>What to Check</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>Contract Note</strong></td><td>Evening of T+0 (email)</td><td>Legally binding proof of exact fill price, qty, brokerage, STT, GST &amp; stamp duty.</td></tr>
    <tr><td><strong>Demat Holding (CAS)</strong></td><td>T+1 afternoon / monthly</td><td>Confirm purchased shares sit under your 16-digit CDSL/NSDL BO ID.</td></tr>
    <tr><td><strong>Annual Tax P&amp;L</strong></td><td>Financial year-end</td><td>Separates STCG, LTCG, Intraday speculative profit, and dividends for ITR filing.</td></tr>
  </tbody>
</table>

<p><strong>Coming Up in Chapter 11:</strong> Now that Kora Looms' shares are resting safely in Aarav's Demat account, six months pass — and Kora Looms announces a <strong>₹10 dividend, a 1:1 bonus, and a stock split</strong>! Does Aarav just get free money? Let's trace every rupee in Chapter 11.</p>`,
    keyTakeaways: [
      "India settles cash equity trades on T+1 working days (Friday trades settle Monday afternoon).",
      "Even at ₹0 brokerage, statutory fees apply — STT (0.1% each side on delivery) makes up ~90% of delivery charges.",
      "GST (18%) applies to Brokerage + Exchange Transaction Charges + SEBI Fees — NOT on STT or Stamp Duty.",
      "BTST (Buy Today, Sell Tomorrow) carries rare short-delivery auction risk, especially in upper-circuit small-caps.",
      "Always inspect your T+0 evening Contract Note as legal proof of every trade and tax deduction.",
    ],
    quiz: [
      {
        question: "If you buy equity shares on Friday (with no market holiday next week), when do they settle into your Demat account under T+1?",
        options: ["Friday night", "Saturday morning", "Monday afternoon", "Following Friday"],
        correctIndex: 2,
        explanation: "T+1 counts working exchange days after Trade Day — so Friday trades settle on Monday afternoon.",
      },
      {
        question: "On a ₹1,00,000 Delivery Buy + Sell round-trip at a ₹0-brokerage discount broker, which component is typically the largest charge?",
        options: ["SEBI Turnover Fee", "18% GST", "STT (Securities Transaction Tax)", "Exchange Txn Fee"],
        correctIndex: 2,
        explanation: "STT is 0.1% on both Buy and Sell for equity delivery (₹200 on a ₹1L round-trip), far larger than GST, Stamp Duty, or SEBI fees.",
      },
      {
        question: "Which tax component applies on the BUY leg only?",
        options: ["STT on Intraday", "Stamp Duty", "DP Charge", "Brokerage"],
        correctIndex: 1,
        explanation: "Stamp Duty (0.015% delivery / 0.003% intraday) is collected solely on the buy side.",
      },
    ],
  },

  {
    id: "ch-m1-11-corporate-actions",
    moduleId: MOD_ID,
    slug: "corporate-actions-and-price-impact",
    chapterNumber: 11,
    title: "Corporate Actions & Price Impact",
    summary:
      "See how dividends, bonus issues (1:1, 3:1, 5:1), stock splits (1:2, 1:5), rights issues, and buybacks adjust your share count, price, and wealth.",
    readTimeMinutes: 10,
    status: "published",
    sortOrder: 110,
    contentHtml: `<p>Picture Aarav checking his phone one morning and blinking twice: <em>"Yesterday I owned 100 shares of Kora Looms at ₹500. Today I suddenly own 200 shares — wait, why did the price crash to ₹250?!"</em></p>

<p>Don't panic! Kora Looms didn't collapse overnight — its board just executed a <strong>corporate action</strong> (a 1:1 bonus issue!). Companies take these shareholder-facing decisions regularly to share cash profits, make share prices easier for retail savers to afford, raise new equity, or shrink share count.</p>

<h2>11.1 — The 4 Dates You Must Know (Under India's T+1 Rule)</h2>

<p>Every corporate action revolves around eligibility dates. Buying just <strong>one single day too late</strong> means missing the entire dividend or bonus!</p>

[[visual:ch11-dividend-timeline]]

<ul>
  <li><strong>Declaration Date:</strong> The day the Board announces the dividend/bonus/split.</li>
  <li><strong>Ex-Date:</strong> The cutoff day when the stock begins trading <em>without</em> ("ex") the benefit. Under India's T+1 cycle, buying <strong>on or after the Ex-Date</strong> makes you ineligible.</li>
  <li><strong>Record Date:</strong> The day the RTA checks the official CDSL/NSDL shareholder register to decide who gets paid.</li>
  <li><strong>Payout / Credit Date:</strong> When dividend cash hits your bank or bonus/split shares land in your Demat account.</li>
</ul>

<h2>11.2 — 1. Dividends (Interim, Final &amp; Dividend Yield)</h2>

<p>When a profitable company doesn't need all its extra cash for new factories, it can distribute a portion straight to shareholders' bank accounts as a <strong>dividend</strong>:</p>

<ul>
  <li><strong>Interim Dividend:</strong> Paid mid-year by the Board after strong quarterly results (no AGM vote needed).</li>
  <li><strong>Final Dividend:</strong> Recommended at financial year-end and approved by shareholders at the Annual General Meeting (AGM).</li>
  <li><strong>Dividend % Trap:</strong> Companies quote dividends as a % of <strong>Face Value</strong>, NOT market price! A "500% dividend" on a ₹2 face-value stock is only <strong>₹10 per share</strong> — not ₹500! Always calculate <strong>Dividend Yield</strong> = <code>Annual Dividend ÷ Share Price × 100</code>. For example, ₹10 dividend ÷ ₹500 share = <strong>2.0% yield</strong>.</li>
  <li><strong>Tax Note (2026 India):</strong> Dividends received are added to your income and taxed at your applicable income tax slab rate (TDS applies above annual threshold limits).</li>
</ul>

<h2>11.3 — 2. Bonus Issues ("Free" Extra Shares!)</h2>

<p>In a bonus issue, a company converts accumulated cash reserves into extra shares distributed proportionally to existing owners — e.g. <strong>1:1</strong> (1 bonus share for every 1 held), <strong>3:1</strong> (3 bonus for 1 held), or <strong>1:2</strong> (1 bonus for 2 held). Crucially, <strong>total rupee value stays unchanged on the Ex-Date</strong>:</p>

<table>
  <thead>
    <tr>
      <th>Bonus Ratio</th>
      <th>Before (100 sh @ ₹600)</th>
      <th>New Share Count</th>
      <th>Adjusted Ex-Date Price</th>
      <th>Total Value</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>1:1</strong></td><td>₹60,000</td><td>200 shares</td><td>₹300</td><td>₹60,000</td></tr>
    <tr><td><strong>1:2</strong></td><td>₹60,000</td><td>150 shares</td><td>₹400</td><td>₹60,000</td></tr>
    <tr><td><strong>3:1</strong></td><td>₹60,000</td><td>400 shares</td><td>₹150</td><td>₹60,000</td></tr>
    <tr><td><strong>5:1</strong></td><td>₹60,000</td><td>600 shares</td><td>₹100</td><td>₹60,000</td></tr>
  </tbody>
</table>

<h2>11.4 — 3. Stock Splits (Cutting the Same Pizza Into More Slices)</h2>

<p>When a great company's share price rockets to ₹10,000 or ₹25,000, small retail investors struggle to buy even one share. A <strong>stock split</strong> divides each share's <strong>Face Value</strong> (say ₹10 → ₹2 in a 1:5 split), multiplying share count and lowering price proportionally — boosting liquidity while keeping market cap identical:</p>

[[visual:corporate-action-split]]

<p><em>Key difference from a Bonus:</em> A <strong>Bonus</strong> leaves Face Value unchanged (funded from reserves); a <strong>Stock Split</strong> slices Face Value smaller (e.g., ₹10 → ₹5 for 1:2, ₹10 → ₹2 for 1:5, ₹10 → ₹1 for 1:10).</p>

<h2>11.5 — 4. Rights Issue &amp; 5. Share Buyback</h2>

<ul>
  <li><strong>Rights Issue:</strong> Think of it as a <em>"members-only discounted sale"</em> — existing shareholders receive the right to buy extra shares below market price (e.g., 1 new share @ ₹400 for every 4 shares held when trading at ₹500). It raises fresh capital for the company. (We'll walk through RE trading in Chapter 14!)</li>
  <li><strong>Share Buyback:</strong> The exact opposite of raising money — a cash-rich company buys back its own shares (often at a 10%–25% premium!) and cancels them. Fewer shares chasing the same company profit = <strong>higher Earnings Per Share (EPS)</strong> for remaining owners!</li>
</ul>

<div class="ir-callout">
  <strong>Track Live Dates:</strong> Check upcoming dividends, splits, bonus issues, and board announcements on InvestingRadar's <a href="/markets/stocks">Stocks &amp; Corporate Actions page</a>.
</div>

<p><strong>Coming Up in Chapter 12:</strong> Sometimes Kora Looms does everything perfectly — great shirts, loyal buyers, zero debt — and yet its share price still swings ±5% on a random Friday. Why? Because <strong>RBI rates, inflation, oil prices, Union Budgets, and Wall Street expectations</strong> move entire sectors together. Chapter 12 translates macro news into plain English!</p>`,
    keyTakeaways: [
      "Under T+1 settlement, buy at least ONE trading day BEFORE the Ex-Date to qualify for dividends, bonuses, or splits.",
      "Always evaluate dividends via Dividend Yield (Dividend ÷ Share Price), never as a % of Face Value.",
      "Bonus issues keep Face Value unchanged; Stock Splits divide Face Value — neither creates instant free wealth on Ex-Date.",
      "Share buybacks shrink total share count and typically lift EPS for remaining shareholders.",
    ],
    quiz: [
      {
        question: "A ₹600 stock declares a 3:1 bonus issue. Ignoring normal market moves, what happens to your 100 shares on the Ex-Date?",
        options: [
          "100 shares at ₹1,800",
          "400 shares at ₹150",
          "300 shares at ₹200",
          "400 shares at ₹600",
        ],
        correctIndex: 1,
        explanation: "A 3:1 bonus awards 3 free shares per 1 held (100 + 300 = 400 shares). Price adjusts ₹600 ÷ 4 = ₹150; total value remains ₹60,000.",
      },
      {
        question: "Company Z (Face Value ₹2, Share Price ₹400) announces a '500% dividend'. How much cash per share do you receive?",
        options: ["₹2,000", "₹500", "₹10 (2.5% yield)", "₹200"],
        correctIndex: 2,
        explanation: "Dividend % is always quoted on Face Value: 500% × ₹2 = ₹10/share (a 2.5% yield on ₹400).",
      },
      {
        question: "What is the key accounting difference between a Stock Split and a Bonus Issue?",
        options: [
          "A split divides Face Value; a bonus keeps Face Value unchanged",
          "Only splits work on NSE; bonuses work only on BSE",
          "Bonuses double company cash",
          "Splits halve total investment value",
        ],
        correctIndex: 0,
        explanation: "A split slices Face Value (e.g. ₹10 → ₹2), whereas a bonus keeps Face Value intact while capitalising reserves.",
      },
    ],
  },

  {
    id: "ch-m1-12-macro-events",
    moduleId: MOD_ID,
    slug: "macro-events-and-market-impact",
    chapterNumber: 12,
    title: "Macro Events & Market Impact",
    summary:
      "Decode RBI Monetary Policy (Repo, SDF, CRR), CPI/WPI inflation, IIP & PMI (the 50 line), Union Budget, and why earnings beat/miss Street Expectations.",
    readTimeMinutes: 10,
    status: "published",
    sortOrder: 120,
    contentHtml: `<p>Imagine Kora Looms is a sturdy sailboat. Rohan can steer cleanly, stitch awesome shirts, and keep debt zero — yet when a giant ocean tide shifts (higher interest rates, surging cotton/oil prices, or a surprise election/budget tax), <strong>every boat in the harbour rises or dips together</strong>.</p>

<p>In markets, those ocean tides are called <strong>macroeconomic events</strong>. You don't need an economics PhD — just understand five headline releases and how they flow into stock prices.</p>

[[visual:macro-transmission]]

<h2>12.1 — 1. RBI Monetary Policy (The Three Rates That Steer India)</h2>

<p>Every two months, the Reserve Bank of India's <strong>Monetary Policy Committee (MPC)</strong> meets to balance two goals: <em>keep inflation under control (target ~4% ±2%) while supporting economic growth</em>. Three levers dominate headlines:</p>

<ul>
  <li><strong>Repo Rate:</strong> The benchmark interest rate at which commercial banks borrow short-term cash from RBI. <strong>Rate Cut ↓</strong> → cheaper home/car/business loans → tends to lift Banks, Autos, Real Estate &amp; equities. <strong>Rate Hike ↑</strong> → costlier borrowing to cool inflation → weighs on rate-sensitive sectors &amp; valuation multiples.</li>
  <li><strong>SDF (Standing Deposit Facility):</strong> The modern floor rate at which banks park extra overnight cash safely with RBI without collateral (replaced the older everyday Reverse Repo window as the main policy floor).</li>
  <li><strong>CRR (Cash Reserve Ratio):</strong> The slice of customer deposits banks <em>must</em> hold idle as cash with RBI (earning 0%). Cutting CRR instantly releases thousands of crores of fresh lending liquidity into the economy!</li>
</ul>

<h2>12.2 — 2. Inflation (CPI vs WPI), IIP &amp; PMI</h2>

<table>
  <thead>
    <tr>
      <th>Indicator</th>
      <th>Plain-English Meaning</th>
      <th>Quick Reading Rule</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>CPI (Consumer Inflation)</strong></td><td>Cost of groceries, rent, fuel, health &amp; services paid by households</td><td>RBI watches CPI closely; steady ~4% is healthy; &gt;6% sparks hike worries</td></tr>
    <tr><td><strong>WPI (Wholesale Inflation)</strong></td><td>Factory-gate &amp; bulk commodity price changes before retail shelves</td><td>Early signal of raw-material margin pressure for companies</td></tr>
    <tr><td><strong>IIP (Industrial Production)</strong></td><td>Tracks real monthly factory, mining &amp; electricity output growth</td><td>Rising IIP confirms real ground-level manufacturing momentum</td></tr>
    <tr><td><strong>PMI (Purchasing Managers')</strong></td><td>Fast monthly survey of business order books &amp; hiring optimism</td><td><strong>Above 50 = Expansion</strong> · <strong>Below 50 = Contraction</strong></td></tr>
  </tbody>
</table>

<h2>12.3 — 3. Union Budget &amp; Global Cues (Crude Oil + USD/INR)</h2>

<table>
  <thead>
    <tr>
      <th>Driver</th>
      <th>Direction</th>
      <th>Usually Helps</th>
      <th>Usually Hurts</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>Union Budget Capex</strong></td><td>Higher infra spend ↑</td><td>Railways, Defence, Cement, Roads, Capital Goods</td><td>High fiscal deficit concerns (bonds)</td></tr>
    <tr><td><strong>Crude Oil (Brent)</strong></td><td>Falling ↓</td><td>Paints, Tyres, Airlines, OMCs, Chemicals</td><td>Upstream oil &amp; gas producers</td></tr>
    <tr><td><strong>USD / INR Exchange Rate</strong></td><td>Rupee Weaker (₹↓)</td><td>IT Services &amp; Pharma exporters (USD revenue!)</td><td>Heavy importers, Airlines, foreign debt</td></tr>
    <tr><td><strong>GDP Growth</strong></td><td>Strong ↑</td><td>Banks, Industrials, Autos, Consumption</td><td>Defensive cash-heavy utilities</td></tr>
  </tbody>
</table>

<h2>12.4 — 4. Quarterly Earnings &amp; The Mystery of "Street Expectations"</h2>

<p>Every three months, listed Indian companies publish quarterly results (Q1 Apr–Jun, Q2 Jul–Sep, Q3 Oct–Dec, Q4 Jan–Mar). Beginners are shocked when a company announces <strong>+20% profit growth — and its stock immediately drops −7%!</strong></p>

<p>Why? Because stocks never react in a vacuum. Analysts, mutual funds, and global brokers already published forecasts weeks earlier. If the market <em>expected +35%</em>, delivering +20% feels like a disappointment!</p>

[[visual:ch12-street-expectations]]

<div class="ir-callout">
  <strong>Golden Macro Rule:</strong> Never try to predict tomorrow's RBI rate cut or Budget tax line and bet your savings on it. Focus on <em>how</em> macro tides shift business earnings — and stay anchored to quality companies and diversified portfolios over full cycles.
</div>

<p><strong>Coming Up in Chapter 13:</strong> You now understand how Indian stock markets work from end to end! Before diving into deeper modules (Fundamental Analysis, Technical Analysis, Mutual Funds, F&amp;O), Chapter 13 connects all <strong>12 InvestingRadar Modules</strong> into your personal step-by-step investing roadmap.</p>`,
    keyTakeaways: [
      "RBI steers liquidity and borrowing costs using Repo Rate, SDF (floor rate), and CRR.",
      "CPI tracks household inflation (RBI's primary gauge); PMI above 50 signals expansion while below 50 signals contraction.",
      "Falling crude oil generally supports Indian corporate margins; a weaker rupee typically boosts IT & Pharma exporters.",
      "Stock prices react to Actual Earnings vs Street Expectations — even strong +20% growth can drop a stock if +35% was priced in.",
    ],
    quiz: [
      {
        question: "What does a Manufacturing PMI reading of 56.2 tell investors?",
        options: [
          "Manufacturing is shrinking sharply",
          "Manufacturing activity is expanding (above the 50 threshold)",
          "RBI will immediately double interest rates",
          "Stock exchanges are closed",
        ],
        correctIndex: 1,
        explanation: "PMI uses 50 as the dividing line: readings above 50 indicate expansion, while readings below 50 indicate contraction.",
      },
      {
        question: "Which Indian sectors generally benefit from a weaker rupee (higher USD/INR)?",
        options: ["Airlines & Tyre makers", "IT Services & Pharma exporters", "Oil importers", "Foreign-trip budgets"],
        correctIndex: 1,
        explanation: "Export-heavy IT and Pharma companies bill clients in USD and earn more rupees per dollar when INR weakens.",
      },
      {
        question: "A company reports +22% YoY profit growth, yet its stock drops −6% the next morning. What is the most likely reason?",
        options: [
          "Profits are taxed at 100%",
          "Analysts / Street Expectations were already pricing in +35% growth",
          "Stock splits automatically lower profits",
          "Nifty only rises on negative earnings",
        ],
        correctIndex: 1,
        explanation: "Markets are forward-looking and price expectations early; falling short of consensus forecasts often triggers a sell-off even when YoY growth is positive.",
      },
    ],
  },

  {
    id: "ch-m1-13-investing-framework",
    moduleId: MOD_ID,
    slug: "building-your-investing-framework",
    chapterNumber: 13,
    title: "Building Your Investing Framework",
    summary:
      "Connect Module 1 to all 12 InvestingRadar modules — compare Fundamental, Technical & Quantitative analysis, Cash vs F&O, and build a 5-step plan.",
    readTimeMinutes: 9,
    status: "published",
    sortOrder: 130,
    contentHtml: `<p>Congratulations — you've just walked from Aarav's ₹100 bakery note all the way through SEBI, Demat accounts, Kora Looms' IPO, Nifty 50 math, Short Selling, T+1 settlement bills, Dividends, and RBI policy!</p>

<p>Now comes the exact moment where many beginners stumble. They feel excited, open their app on Monday morning, and immediately ask: <em>"Awesome — which stock should I buy today?"</em></p>

<p><strong>Pause right there.</strong> Buying stocks without a clear framework is like stepping onto a cricket pitch wearing pads without knowing whether you're batting, bowling, or keeping wicket. Let's map out the exact roadmap from here — connecting everything you just learned to real investing habits.</p>

<h2>13.1 — Three Research Pillars (Replace Tips With Process)</h2>

<p>Notice one truth shared by virtually every long-term successful investor and trader: <strong>they rely on a repeatable research process, never on WhatsApp rumours or "sure-shot" tips.</strong> In modern markets, serious research falls into three complementary styles:</p>

[[visual:ch13-analysis-pillars]]

<h2>13.2 — Choosing Your Vehicle: Cash Equity vs Futures vs Options</h2>

<p>As a beginner, you will see brokers promoting flashy Futures &amp; Options (F&amp;O) tabs beside regular shares. Know clearly what each instrument does before ever touching leverage:</p>

<table>
  <thead>
    <tr>
      <th>Instrument</th>
      <th>How It Works</th>
      <th>Leverage / Risk</th>
      <th>Right Stage</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>Cash Equity &amp; Index ETFs</strong></td><td>Own real shares/businesses outright with full cash</td><td>No expiry · Loss capped at investment</td><td><strong>Start here!</strong> (Modules 1–7)</td></tr>
    <tr><td><strong>Futures (F&amp;O)</strong></td><td>Agreement to buy/sell a lot at future expiry date</td><td>High leverage — losses can exceed margin</td><td>Experienced only (Module 8)</td></tr>
    <tr><td><strong>Options (F&amp;O)</strong></td><td>Contracts granting the right (or duty) to transact</td><td>Fast time decay &amp; complex Greeks</td><td>Advanced only (Modules 9–10)</td></tr>
  </tbody>
</table>

<h2>13.3 — Your 5-Step Personal Investing Checklist</h2>

<ol>
  <li><strong>Define Goal &amp; Timeline First:</strong> Down payment in 2 years? Stay in FDs / liquid debt. Retirement in 20 years? Build steadily in diversified equity funds and strong businesses.</li>
  <li><strong>Protect Before You Multiply:</strong> Hold 6 months of living expenses in safe liquid cash plus adequate health insurance and pure term life cover before risking money in stocks.</li>
  <li><strong>Anchor With a Core Engine:</strong> Most everyday investors do far better putting <strong>60%–80%</strong> of equity savings into low-cost Nifty 50 / Flexi-Cap Index Funds, using only the remaining slice for direct individual stock picking.</li>
  <li><strong>Write a 3-Line Buy Thesis:</strong> Before clicking Buy on any company, write: <em>(a) How does it make money? (b) Why should profits grow over 5 years? (c) What exact failure proves me wrong?</em></li>
  <li><strong>Review Quarterly, Not Hourly:</strong> Check audited quarterly results and annual reports — ignore 5-minute candle flickers that trigger panic selling.</li>
</ol>

<div class="ir-callout">
  <strong>Position-Sizing Rule for Beginners:</strong> Avoid placing more than <strong>5%–10%</strong> of your equity portfolio into a single individual stock. Even great companies face unexpected disruption — smart sizing turns honest mistakes into small dents rather than permanent disasters.
</div>

<h2>13.4 — Your Roadmap Across All 12 InvestingRadar Modules</h2>

<table>
  <thead>
    <tr>
      <th>Stage</th>
      <th>Modules</th>
      <th>What You'll Master Next</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>Foundation</strong></td><td>Modules 1 – 3</td><td>Markets, Personal Finance &amp; Mutual Funds, Insurance &amp; Wealth Protection</td></tr>
    <tr><td><strong>Stock Picking &amp; Charts</strong></td><td>Modules 4 – 7</td><td>Fundamental Analysis, Technical Analysis, Sector KPIs &amp; Indian Market Taxes</td></tr>
    <tr><td><strong>Advanced Markets</strong></td><td>Modules 8 – 12</td><td>Futures, Options Theory, Strategies, Currency/Commodities/G-Secs &amp; Risk Psychology</td></tr>
  </tbody>
</table>

<p><em>Before wrapping up Module 1, we have two sharp bonus chapters for curious readers:</em> Chapter 14 explains how <strong>already-listed companies</strong> raise fresh cash (Rights Issues, OFS &amp; FPO), and Chapter 15 opens the <strong>Level 2 / Level 3 Order Book</strong> so you can spot liquidity and hidden impact cost like a pro.</p>`,
    keyTakeaways: [
      "Replace random tips with one of three disciplined frameworks: Fundamental, Technical, or Quantitative analysis.",
      "Beginners should build wealth in Cash Equities & Index Funds first — avoid leveraged F&O until mastering risk management.",
      "Emergency savings, insurance, and clear time horizons always come before picking individual stocks.",
      "Limit any single individual stock to 5%–10% of your equity portfolio and write a 3-line buy thesis before entering.",
    ],
    quiz: [
      {
        question: "What should every beginner build BEFORE buying individual mid-cap or small-cap stocks?",
        options: [
          "Ten intraday chart indicators",
          "An emergency fund, health/term insurance, and a clear time horizon",
          "High-leverage F&O margin accounts",
          "Paid WhatsApp stock tip groups",
        ],
        correctIndex: 1,
        explanation: "A financial safety net prevents forced selling of stocks at the worst time during unexpected emergencies.",
      },
      {
        question: "Which research style focuses on P&L, balance sheets, cash flows, ROE, and debt safety for 3–15+ year holds?",
        options: ["Fundamental Analysis", "Intraday Scalping", "Grey Market Rumours", "Options Gamma Trading"],
        correctIndex: 0,
        explanation: "Fundamental Analysis evaluates business health, profitability, and fair valuation for long-term ownership.",
      },
      {
        question: "Why should beginners avoid putting 50% of their savings into one single stock?",
        options: [
          "SEBI bans owning more than 1 share",
          "Unexpected company-specific shocks can cause permanent capital loss without diversification",
          "Single stocks never pay dividends",
          "Brokerage triples above 10%",
        ],
        correctIndex: 1,
        explanation: "Diversification (typically 5%–10% max per single stock) insulates your wealth from unpredictable company failures.",
      },
    ],
  },

  {
    id: "ch-m1-14-rights-ofs-fpo",
    moduleId: MOD_ID,
    slug: "rights-issues-ofs-and-fpo-explained",
    chapterNumber: 14,
    title: "Rights Issues, OFS & FPO Explained",
    summary:
      "See how already-listed companies raise extra money — Rights Issue TERP math & RE trading, FPOs (Fresh vs OFS), and OFS 25% SEBI rules.",
    readTimeMinutes: 9,
    status: "published",
    sortOrder: 140,
    contentHtml: `<p>Two years after Kora Looms' hit IPO, Rohan wants to expand into Europe and open 80 more stores across India. Wait — Kora Looms is <em>already listed</em> on NSE and BSE! It can't launch a "second IPO."</p>

<p>Instead, already-listed Indian companies return to the stock market using <strong>three distinct secondary offering routes</strong>: a <strong>Rights Issue</strong>, an <strong>FPO (Follow-on Public Offer)</strong>, or an <strong>OFS (Offer for Sale)</strong>. Knowing how each one affects your pocket can save you real money — especially when a Rights Issue shows up quietly inside your Demat account!</p>

<h2>14.1 — Comparing All Three Post-Listing Routes</h2>

<table>
  <thead>
    <tr>
      <th>Method</th>
      <th>Who Can Apply</th>
      <th>Who Gets the Cash?</th>
      <th>Typical Reason</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>FPO (Follow-on Public Offer)</strong></td><td>Everyone (public — QIB/NII/Retail)</td><td>Company (Fresh) or existing sellers</td><td>Major expansion, capex, or paying down heavy debt</td></tr>
    <tr><td><strong>Rights Issue</strong></td><td>Existing shareholders only (by ratio)</td><td>Company (fresh equity!)</td><td>Fast discounted capital raise rewarding loyal owners</td></tr>
    <tr><td><strong>OFS (Offer for Sale)</strong></td><td>Institutional &amp; retail via exchange</td><td>Promoters / Government</td><td>Complying with SEBI's <strong>25% minimum public float</strong> rule or stake sale</td></tr>
  </tbody>
</table>

<h2>14.2 — Rights Issue Walkthrough &amp; TERP Math</h2>

<p>Imagine Aarav owns <strong>100 shares of Kora Looms trading at ₹500</strong> (worth ₹50,000). The board announces a <strong>1:4 Rights Issue at ₹400</strong> — meaning every holder can buy <strong>1 new share at ₹400 (a 20% discount!) for every 4 shares already owned</strong>. So Aarav receives <strong>25 Rights Entitlements (REs)</strong> inside his Demat account.</p>

[[visual:ch14-terp-example]]

<p><strong>Look at the three doors standing in front of Aarav once REs appear in his Demat account:</strong></p>

<ol>
  <li><strong>Option 1 — Apply for the Rights (₹400 × 25 = ₹10,000):</strong> Aarav pays ₹10,000 via ASBA/UPI, keeps his exact ownership % intact, and ends up holding <strong>125 shares @ blended ₹480 = ₹60,000</strong>.</li>
  <li><strong>Option 2 — Sell the REs on NSE/BSE:</strong> Don't have ₹10,000 spare cash? Aarav can sell his 25 REs live on the exchange during the short RE trading window (trading near intrinsic value <code>₹480 TERP − ₹400 Issue = ~₹80 per RE</code> → collecting ~₹2,000 cash!) to offset dilution.</li>
  <li><strong>Option 3 — Do Nothing (The Costly Mistake!):</strong> If Aarav ignores the email, his 25 REs <strong>expire completely worthless</strong> after the window closes — losing that ~₹2,000 value permanently while his stock adjusts downward toward ₹480!</li>
</ol>

<div class="ir-callout">
  <strong>Always Act on REs:</strong> Never leave <code>-RE</code> shares sitting untouched inside your Demat account! Either apply for the discounted shares OR sell the RE units before the RE trading window closes (usually a few days before final issue close).
</div>

<h2>14.3 — Going Deeper: OFS Floor Price &amp; Why Promoters Sell</h2>

<p>Under SEBI rules, listed Indian companies must maintain at least <strong>25% minimum public shareholding</strong> (promoters can hold at most 75%). When a promoter or the Government of India needs to trim stake cleanly — without issuing fresh diluting shares — they launch a fast <strong>1-to-2-day Exchange OFS</strong>:</p>

<ul>
  <li><strong>Day 1 (T-Day):</strong> Open exclusively to Non-Retail (institutions/HNIs) above a published <em>Floor Price</em>.</li>
  <li><strong>Day 2 (T+1):</strong> Open to Retail investors (up to ₹2 lakh), often with an extra 5% discount or cut-off option!</li>
  <li><strong>Important check:</strong> An OFS increases public share supply temporarily (often dipping price toward the floor price), yet unlike a Fresh FPO, <strong>zero new shares are created</strong>.</li>
</ul>

<p><strong>Coming Up in Chapter 15 (Module 1 Finale!):</strong> Before moving on to Personal Finance &amp; Mutual Funds (Module 2), let's pull back the curtain on the live <strong>Level 2 &amp; Level 3 Order Book</strong> — calculating exact market-order sweep costs so you never get stung by slippage in thin stocks!</p>`,
    keyTakeaways: [
      "Listed companies raise follow-on capital via FPOs (broad public), Rights Issues (existing owners), or OFS (promoter/gov't stake sales).",
      "In a Rights Issue, TERP blends your existing price with the discounted rights price — total value stays fair.",
      "Never ignore Rights Entitlements (REs): either apply for the discounted shares OR sell REs on the exchange before they expire worthless.",
      "OFS transfers existing shares (zero new dilution) and is frequently used to meet SEBI's 25% minimum public shareholding rule.",
    ],
    quiz: [
      {
        question: "What happens if you ignore Rights Entitlements (REs) sitting in your Demat account past the closing date?",
        options: [
          "They automatically convert to cash in your bank",
          "They expire worthless",
          "Your broker purchases the rights automatically",
          "SEBI doubles them as a bonus",
        ],
        correctIndex: 1,
        explanation: "Unexercised and unsold Rights Entitlements lapse worthless after the closing date, forfeiting their intrinsic value.",
      },
      {
        question: "You own 100 shares at ₹500 and apply for a 1:4 Rights Issue priced at ₹400. What is your Theoretical Ex-Rights Price (TERP)?",
        options: ["₹400", "₹450", "₹480", "₹500"],
        correctIndex: 2,
        explanation: "Total value = (100 × ₹500) + (25 × ₹400) = ₹60,000 across 125 shares. TERP = ₹60,000 ÷ 125 = ₹480.",
      },
      {
        question: "Which offering increases public shareholding WITHOUT creating brand-new diluting shares?",
        options: ["Fresh FPO", "Rights Issue", "OFS (Offer for Sale)", "Bonus Issue"],
        correctIndex: 2,
        explanation: "In an OFS, promoters or existing large shareholders sell part of their already-issued stake via the exchange — total share count stays unchanged.",
      },
    ],
  },

  {
    id: "ch-m1-15-market-depth",
    moduleId: MOD_ID,
    slug: "order-book-and-market-depth-explained",
    chapterNumber: 15,
    title: "Order Book & Market Depth (Level 2 / Level 3)",
    summary:
      "Read multi-level bid/ask queues, walk through exact 500 & 1,500-share sweep math, calculate impact cost, and avoid thin-stock liquidity traps.",
    readTimeMinutes: 8,
    status: "published",
    sortOrder: 150,
    contentHtml: `<p>Most beginners stare only at one giant blinking number: the <strong>Last Traded Price (LTP)</strong>. Experienced investors glance one tab deeper — right into the <strong>Market Depth (Order Book)</strong> — to see the invisible queue of resting buyers and sellers waiting just inches above and below that price.</p>

<p>Think of LTP like the last apartment sold in a building. Market Depth shows you <em>every buyer standing in the lobby waving cash</em> and <em>every seller holding keys right now</em> — plus exactly how many shares are available at each rupee step.</p>

[[visual:market-depth]]

<h2>15.1 — Level 1 vs Level 2 vs Level 3 Market Data</h2>

<table>
  <thead>
    <tr>
      <th>Data Tier</th>
      <th>What You See</th>
      <th>Who Needs It</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>Level 1</strong></td><td>Best single Bid, Best Ask, LTP, OHLC, total Day Volume</td><td>Long-term casual investors &amp; SIP buyers</td></tr>
    <tr><td><strong>Level 2 (5-Depth)</strong></td><td>Top 5 Bid prices &amp; Top 5 Ask prices (with qty &amp; order count)</td><td>Active equity investors &amp; swing traders</td></tr>
    <tr><td><strong>Level 3 (20-Depth)</strong></td><td>Top 20 Bid &amp; 20 Ask price queues updating live</td><td>High-volume / intraday traders sizing large orders</td></tr>
  </tbody>
</table>

<h2>15.2 — Worked Example: Exact Sweep Math &amp; Impact Cost</h2>

<p>Look right at the <strong>Ask (Seller)</strong> side of the Level 2 diagram above (top 3 queues: <strong>310 sh @ ₹1,250.00</strong>, <strong>590 sh @ ₹1,250.10</strong>, <strong>860 sh @ ₹1,250.25</strong>). Watch what happens if you slam a <strong>Market Buy</strong> order:</p>

<ul>
  <li><strong>Scenario A — Buying 500 shares:</strong>
    <ul>
      <li>First 310 shares fill at <strong>₹1,250.00</strong> = ₹3,87,500</li>
      <li>Next 190 shares sweep up to <strong>₹1,250.10</strong> = ₹2,37,519</li>
      <li>Total = ₹6,25,019 → <strong>Average price: ₹1,250.04</strong> (tiny impact cost of <code>~0.003%</code> — super liquid!).</li>
    </ul>
  </li>
  <li><strong>Scenario B — Buying 1,500 shares:</strong>
    <ul>
      <li>310 shares @ ₹1,250.00 = ₹3,87,500</li>
      <li>590 shares @ ₹1,250.10 = ₹7,37,559</li>
      <li>Remaining 600 shares sweep up to <strong>₹1,250.25</strong> = ₹7,50,150</li>
      <li>Total = ₹18,75,209 → <strong>Average price: ₹1,250.14</strong> (slippage cost = <strong>₹209 extra</strong> above best ask!).</li>
    </ul>
  </li>
</ul>

<p>Now imagine doing that exact same Market Buy in a thinly traded small-cap where asks jump ₹1,250 → ₹1,258 → ₹1,275 → ₹1,290. Suddenly your "₹1,250" buy fills at <strong>₹1,274 — losing nearly 2% instantly the millisecond you click Buy!</strong> That hidden cost is <strong>Impact Cost</strong>.</p>

<h2>15.3 — Reading "Total Buy Qty" vs "Total Sell Qty" (And Avoiding Spoofing!)</h2>

<p>Beginners love pointing at the bottom bar of Market Depth: <em>"Whoa! 80,000 total buyers vs only 20,000 sellers — this stock is definitely going up!"</em></p>

<div class="ir-callout">
  <strong>Order-Book Reality Check — Resting Orders Can Vanish:</strong>
  Smart institutions routinely split giant orders using hidden iceberg slices — and manipulative algos sometimes flash huge fake resting orders (<em>spoofing</em>) strictly to bait retail traders before cancelling them in milliseconds! Treat Market Depth as a <strong>liquidity &amp; execution-cost map</strong> (always pair with <strong>Limit Orders</strong>), never as a crystal ball predicting direction.
</div>

<h2>15.4 — Quick Liquidity Checklist Before Buying Any Stock</h2>

<ul>
  <li><strong>Tight Spread:</strong> Bid–Ask gap under ~0.05%–0.15% in large/mid-caps? Green flag. Gap above 1%? Strictly use Limit orders!</li>
  <li><strong>Healthy Daily Volume:</strong> Make sure your order size is a tiny fraction (ideally &lt;1%–2%) of average daily traded volume so you can exit cleanly anytime.</li>
  <li><strong>Watch Circuit Locks:</strong> If the entire Ask side is blank (0 sellers = <strong>Upper Circuit</strong>) or Bid side is blank (0 buyers = <strong>Lower Circuit</strong>), Market orders won't save you — you're stuck waiting in queue.</li>
</ul>

<p><strong>Module 1 Complete!</strong> You now hold a genuine, ground-up mastery of how the Indian stock market works — from inflation and SEBI to IPOs, cap tables, T+1 bills, corporate actions, macro policy, and order-book depth. Ready for the next step? Head to <strong>Module 2: Personal Finance &amp; Mutual Funds</strong> to turn this foundation into a real lifelong wealth plan.</p>`,
    keyTakeaways: [
      "Level 2 displays the top 5 Bid/Ask levels; Level 3 expands visibility to 20 levels for larger order sizing.",
      "Impact cost happens when a Market Order sweeps multiple ask levels — rising sharply in illiquid small-caps.",
      "Always prefer Limit Orders over Market Orders when spreads widen or volumes look thin.",
      "Use Market Depth strictly to check liquidity and execution cost — never blindly trust Buy/Sell queue ratios due to hidden orders and cancellations.",
    ],
    quiz: [
      {
        question: "What causes 'impact cost' when you place a large Market Buy order?",
        options: [
          "Higher GST slabs",
          "Sweeping through progressively higher ask price levels in the order book",
          "Buying shares after 11 AM",
          "Holding CNC delivery overnight",
        ],
        correctIndex: 1,
        explanation: "When your order exceeds the quantity available at the best ask, remaining shares fill at progressively higher asks — raising your average entry price.",
      },
      {
        question: "Why can relying purely on 'Total Buy Qty > Total Sell Qty' in Market Depth mislead traders?",
        options: [
          "SEBI hides real orders until Sunday",
          "Large resting limit orders can be cancelled in milliseconds or hidden via iceberg slices",
          "Sellers never appear on NSE",
          "Total Buy Qty only counts IPOs",
        ],
        correctIndex: 1,
        explanation: "Resting limit orders are non-binding until executed and can disappear instantly, while real institutional demand is often split into small hidden tranches.",
      },
    ],
  },
];
