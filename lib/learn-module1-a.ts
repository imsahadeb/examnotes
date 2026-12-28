import type { LearningChapter } from "./types";

const MOD_ID = "mod-intro-stock-markets";

export const MODULE_1_CHAPTERS_2_TO_8: LearningChapter[] = [
  {
    id: "ch-m1-02-regulators",
    moduleId: MOD_ID,
    slug: "market-regulators-and-their-role",
    chapterNumber: 2,
    title: "Market Regulators & Their Role",
    summary:
      "Understand why markets need referees, who participates in Indian equities, and how SEBI, RBI, IRDAI, and PFRDA protect everyday investors.",
    readTimeMinutes: 10,
    status: "published",
    sortOrder: 20,
    contentHtml: `<p>Picture Aarav on a Saturday morning buying 5 kg of rice from his neighbourhood kirana store. He knows the shopkeeper by name. He watches the rice get weighed on the scale right in front of him, hands over ₹400, and walks home with the bag. If a stone shows up inside the rice, Aarav simply walks back tomorrow morning and settles it over a cup of chai.</p>

<p>Now compare that with Monday morning at 9:30 AM. Aarav taps a button on his smartphone and buys <strong>₹50,000 worth of shares</strong> in a company headquartered 1,400 km away — sold by a complete stranger whose face he will never see and whose name he will never learn.</p>

<p><em>Wait a second — how is that safe?</em> What stops the seller from pocketing the ₹50,000 and vanishing? What stops a company promoter from faking profits on a glossy PDF? What stops a broker from gambling with your unused cash?</p>

<p>The short answer: <strong>independent market regulators</strong>. Without strong referees writing rules, checking paperwork, and punishing cheaters, modern stock markets would collapse overnight.</p>

[[visual:ch2-kirana-to-exchange]]

<h2>2.1 — Why Unregulated Markets Fail (A Quick Lesson from History)</h2>

<p>You don't have to guess what happens when markets run without a strict watchdog. In the late 1980s and early 1990s — before India's regulator received full legal teeth — markets operated through shouting pits and physical paper certificates. A few well-connected operators manipulated prices using bank funds, delayed settlements for weeks, and left millions of small Indian savers burnt when prices crashed in 1992.</p>

<p>That crisis permanently reshaped India. Parliament granted statutory power to the <strong>Securities and Exchange Board of India (SEBI)</strong> in 1992, launching a three-decade transformation toward screen-based trading, electronic Demat accounts, mandatory audits, automated surveillance, and fast <strong>T+1 settlement</strong>. Today, India runs one of the fastest, most transparent, and tightly regulated equity markets in the world.</p>

<h2>2.2 — Who Actually Plays in This Market? (The 6 Main Participants)</h2>

<p>Before meeting the referees, look at the players on the field. Every rupee traded on NSE and BSE belongs to one of six broad groups:</p>

<table>
  <thead>
    <tr>
      <th>Participant</th>
      <th>Who They Are</th>
      <th>Typical Role &amp; Size</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Retail Investors</strong></td>
      <td>Everyday individuals like Aarav, salaried employees, students, families</td>
      <td>Invest personal savings for goals via stocks, IPOs, or mutual funds</td>
    </tr>
    <tr>
      <td><strong>NRIs</strong></td>
      <td>Non-Resident Indians living abroad investing back in India</td>
      <td>Participate via dedicated NRE/NRO PIS-linked bank &amp; Demat accounts</td>
    </tr>
    <tr>
      <td><strong>DIIs (Domestic Institutions)</strong></td>
      <td>Indian mutual funds, LIC, insurance firms, pension trusts, banks</td>
      <td>Channel lakhs of crores of monthly Indian SIP &amp; premium inflows</td>
    </tr>
    <tr>
      <td><strong>FIIs / FPIs</strong></td>
      <td>Foreign pension funds, sovereign wealth funds, global hedge funds</td>
      <td>Bring deep global capital; sensitive to US rates, dollar &amp; valuations</td>
    </tr>
    <tr>
      <td><strong>AMCs</strong></td>
      <td>Asset Management Companies (e.g., SBI MF, HDFC MF, Parag Parikh)</td>
      <td>Pool money from millions of investors and invest professionally</td>
    </tr>
    <tr>
      <td><strong>Corporate &amp; Prop Desks</strong></td>
      <td>Company treasuries and proprietary trading firms</td>
      <td>Deploy corporate surplus or provide tight bid–ask liquidity on exchanges</td>
    </tr>
  </tbody>
</table>

<p><strong>Why this matters when you read market news:</strong> You will constantly see headlines like <em>"FIIs sold ₹3,200 Cr today, but DIIs bought ₹3,900 Cr."</em> That simply tells you foreign funds reduced Indian exposure while Indian mutual funds and insurers (backed by retail SIPs!) stepped in to buy.</p>

<h2>2.3 — India's Four Financial Regulators</h2>

<p>Instead of giving one mega-agency impossible responsibility over banks, stocks, life insurance, and pensions all at once, India divides supervision neatly across four specialised regulators:</p>

[[visual:regulator-map]]

<ul>
  <li><strong>SEBI (Securities and Exchange Board of India):</strong> The chief referee for equity investors. Governs stock exchanges, brokers, IPOs, mutual funds, depositories, corporate disclosures, and insider-trading enforcement.</li>
  <li><strong>RBI (Reserve Bank of India):</strong> India's central bank. Sets the Repo Rate to control inflation, regulates commercial banks &amp; NBFCs, manages the rupee (forex), issues currency, and oversees Government Securities (G-Secs).</li>
  <li><strong>IRDAI (Insurance Regulatory and Development Authority of India):</strong> Oversees life, health, motor, and general insurance companies — protecting policyholders on policy wording and claim settlements.</li>
  <li><strong>PFRDA (Pension Fund Regulatory and Development Authority):</strong> Supervises long-term pension products, primarily the National Pension System (NPS) and Atal Pension Yojana (APY).</li>
</ul>

<h2>2.4 — Going Deeper: Every Major Entity SEBI Regulates</h2>

<p>Think of SEBI as the Principal of a giant school where every department must carry a valid license and follow the rulebook. Here is a complete reference table of the key market entities regulated directly by SEBI (2026 rules):</p>

<table>
  <thead>
    <tr>
      <th>Entity</th>
      <th>Plain-English Job</th>
      <th>Key Retail Fact / Threshold</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>Stock Exchanges</strong></td><td>Host fair electronic trading (NSE, BSE)</td><td>Enforce listing rules, surveillance &amp; circuit limits</td></tr>
    <tr><td><strong>Depositories</strong></td><td>Store electronic shares safely (CDSL, NSDL)</td><td>Shares sit under your PAN, separate from broker</td></tr>
    <tr><td><strong>Stock Brokers &amp; DPs</strong></td><td>Connect investors to exchanges &amp; Demat</td><td>Must hold SEBI reg. starting with <code>INZ</code></td></tr>
    <tr><td><strong>Merchant Bankers (BRLMs)</strong></td><td>Prepare &amp; price company IPOs, FPOs, rights</td><td>Perform legal &amp; financial due diligence</td></tr>
    <tr><td><strong>RTAs</strong></td><td>Track shareholders, IPO allotments, dividends</td><td>e.g., KFintech, CAMS, MUFG Intime (formerly Link Intime)</td></tr>
    <tr><td><strong>Credit Rating Agencies</strong></td><td>Grade bond default safety (AAA to D)</td><td>CRISIL, ICRA, CARE, India Ratings</td></tr>
    <tr><td><strong>Research Analysts (RA)</strong></td><td>Publish public buy/sell/hold research reports</td><td>Must hold SEBI reg. starting with <code>INH</code></td></tr>
    <tr><td><strong>Investment Advisers (RIA)</strong></td><td>Give personalised fee-only financial advice</td><td>Must hold SEBI reg. starting with <code>INA</code> (fiduciary duty)</td></tr>
    <tr><td><strong>Mutual Funds / AMCs</strong></td><td>Manage pooled equity, debt &amp; hybrid funds</td><td>Mandatory daily NAV disclosure &amp; risk-o-meter</td></tr>
    <tr><td><strong>PMS (Portfolio Mgmt)</strong></td><td>Customised concentrated portfolios for HNIs</td><td><strong>Minimum ₹50 lakh</strong> investment (SEBI mandate)</td></tr>
    <tr><td><strong>AIFs (Alternative Funds)</strong></td><td>Private equity, VC, hedge-style pooled funds</td><td><strong>Minimum ₹1 crore</strong> (for qualified wealthy investors)</td></tr>
    <tr><td><strong>Custodians</strong></td><td>Safekeep mega portfolios for FIIs &amp; mutual funds</td><td>Prevent theft or misplacement of institutional assets</td></tr>
  </tbody>
</table>

<h2>2.5 — Five Everyday Protections You Benefit From Automatically</h2>

<p>Even if you never visit SEBI's website, its rules quietly guard every single rupee you invest:</p>

<ol>
  <li><strong>Segregated Client Funds:</strong> Brokers are legally barred from mixing your unused wallet money with their own office rent, salaries, or proprietary trades.</li>
  <li><strong>Direct Demat Ownership:</strong> The shares you buy live under <em>your</em> PAN at CDSL or NSDL — NOT inside your broker's private bank balance sheet.</li>
  <li><strong>ASBA for IPOs:</strong> When you apply for an IPO, money stays safely blocked in your own bank account (earning interest!) until allotment is confirmed.</li>
  <li><strong>Quarterly Fund Settlement:</strong> Any idle cash sitting unused in your broker trading account is automatically refunded back to your bank account once a quarter (or monthly if you opt in).</li>
  <li><strong>SCORES 2.0 Grievance Portal:</strong> If a broker, mutual fund, or listed company fails to solve a genuine complaint, you can escalate directly to SEBI online via SCORES and Online Dispute Resolution (SMART ODR).</li>
</ol>

<div class="ir-callout">
  <strong>Red-Flag Checklist — Spot Fake Tips Before Losing Money:</strong>
  Nobody can legally guarantee <em>"20% monthly profit"</em> or <em>"sure-shot multibagger"</em> returns in equities. Before paying any Telegram group, YouTube channel, app, or adviser: (1) check their exact registration number on <code>sebi.gov.in</code>, (2) remember genuine PMS starts at ₹50 lakh (never ₹5,000 via UPI!), and (3) never share your Demat OTP, login password, or TPIN with anyone.
</div>

<p><strong>Coming Up in Chapter 3:</strong> Now that you know who sets the rules and protects the players, let's zoom in on what actually happens in the <em>fraction of a second</em> after Aarav taps "Buy" on his phone — following the five regulated institutions working quietly behind his screen.</p>`,
    keyTakeaways: [
      "Independent regulators replace face-to-face trust so crores of strangers can safely trade on NSE and BSE.",
      "Market moves reflect six main participants — Retail, NRIs, DIIs, FIIs/FPIs, AMCs, and corporate/prop desks.",
      "SEBI governs capital markets, RBI governs banks and interest rates, IRDAI governs insurance, and PFRDA governs pensions.",
      "Segregated funds, ASBA, direct Demat storage at CDSL/NSDL, quarterly settlement, and SCORES 2.0 protect retail investors automatically.",
      "Always verify SEBI registration numbers (INZ/INH/INA) and ignore guaranteed-return messaging-app tips.",
    ],
    quiz: [
      {
        question: "Which regulator oversees Indian stock exchanges, brokers, mutual funds, and IPOs?",
        options: ["RBI", "SEBI", "IRDAI", "PFRDA"],
        correctIndex: 1,
        explanation: "SEBI (Securities and Exchange Board of India) is the statutory regulator for India's capital markets.",
      },
      {
        question: "What is the minimum investment required by SEBI to open a Portfolio Management Service (PMS) account in India?",
        options: ["₹50,000", "₹5 lakh", "₹50 lakh", "₹5 crore"],
        correctIndex: 2,
        explanation: "Under current SEBI rules, PMS requires a minimum investment of ₹50 lakh (AIFs start at ₹1 crore).",
      },
      {
        question: "Where are your purchased shares legally stored in India?",
        options: [
          "Inside your broker's private bank account",
          "Directly under your PAN at CDSL or NSDL",
          "On the exchange's public website",
          "Inside your savings bank locker",
        ],
        correctIndex: 1,
        explanation: "Shares are held electronically in your Demat account with CDSL or NSDL, keeping them safe even if a broker exits business.",
      },
      {
        question: "If a headline reads 'FIIs sold ₹3,000 Cr while DIIs bought ₹3,400 Cr', who are DIIs?",
        options: [
          "Foreign pension funds investing in India",
          "Indian mutual funds, insurers, banks, and pension trusts",
          "Unregistered Telegram tip providers",
          "Only government ministries",
        ],
        correctIndex: 1,
        explanation: "DIIs (Domestic Institutional Investors) include Indian mutual funds, insurance companies like LIC, banks, and domestic pension funds.",
      },
    ],
  },

  {
    id: "ch-m1-03-intermediaries",
    moduleId: MOD_ID,
    slug: "stock-market-intermediaries-explained",
    chapterNumber: 3,
    title: "Stock Market Intermediaries Explained",
    summary:
      "Follow a single Buy tap millisecond by millisecond across brokers, NSE/BSE, clearing corporations (NCL/ICCL), and depositories (CDSL/NSDL).",
    readTimeMinutes: 10,
    status: "published",
    sortOrder: 30,
    contentHtml: `<p>Tuesday morning, 10:15:02 AM. Aarav opens his investing app on the metro commute, types <strong>INFY</strong>, enters <strong>10 shares</strong>, and taps <strong>BUY</strong>. Half a second later, a tiny green tick flashes: <em>"Order Complete."</em></p>

<p>It feels as effortless as sending a WhatsApp message. Yet in that single half-second, your instruction just triggered a remarkably coordinated relay race across <strong>half a dozen regulated institutions</strong> — each double-checking your cash, finding a matching seller across India, guaranteeing neither side can default, and updating electronic share ownership registers.</p>

[[visual:img-ch3-intermediaries]]

<p>These behind-the-scenes specialists are called <strong>market intermediaries</strong>. Because every single link in this chain is licensed and audited by SEBI, Aarav in Pune can buy shares safely from a retiree in Kolkata without either person knowing the other exists.</p>

<h2>3.1 — The Complete Ecosystem at a Glance</h2>

[[visual:market-ecosystem]]

<h2>3.2 — First Things First: Your Three Linked Accounts</h2>

<p>When beginners open their first stock market account, they often get confused hearing three separate names: <em>Bank Account, Trading Account, and Demat Account</em>. Think of it just like shopping at a grocery store:</p>

[[visual:ch3-three-in-one]]

<p>You can open all three with a single bank ("3-in-1 account") OR keep your existing savings bank account and link it freely to any modern broker who opens both your <strong>Trading + Demat</strong> account together.</p>

<div class="ir-callout">
  <strong>Modern 2026 Security Rule — DDPI &amp; TPIN:</strong>
  When you <em>buy</em> shares, they flow into your Demat account automatically. When you <em>sell</em> shares, your broker needs your permission to pull them out of CDSL/NSDL. Instead of handing over old blanket Power of Attorney documents, Indian investors today use either a one-time daily <strong>CDSL/NSDL TPIN + OTP</strong> or the narrowly scoped <strong>DDPI (Demat Debit and Pledge Instruction)</strong> strictly limited to trade settlement and pledging.
</div>

<h2>3.3 — The Stock Broker (Your Market Gateway)</h2>

<p>You cannot walk into NSE's Mumbai building or plug your laptop straight into the exchange server. By law, only SEBI-registered <strong>stock brokers</strong> hold direct exchange memberships and act as your gateway.</p>

<p>Here are the <strong>seven practical services</strong> a broker handles for you every day:</p>

<ol>
  <li><strong>Trading Access:</strong> Provides web, mobile, and desktop terminals with live quotes, charts, and order placement.</li>
  <li><strong>Pre-Trade Risk Checks:</strong> Confirms you actually have enough cash (for buys) or shares/margins (for sells) before sending your order onward.</li>
  <li><strong>Back-Office Records:</strong> Emails your legally valid <em>Contract Note</em> every trading evening plus tax-ready Profit &amp; Loss and capital-gain statements for ITR filing.</li>
  <li><strong>Margin &amp; Leverage (Optional):</strong> Offers regulated Margin Trading Facility (MTF) or intraday margin — strictly governed by SEBI upfront-margin rules.</li>
  <li><strong>Research &amp; Market Education:</strong> Ranges from free learning tools (discount brokers) to dedicated analyst coverage and relationship managers (full-service brokers).</li>
  <li><strong>Ancillary Access:</strong> Direct mutual funds, IPO UPI applications, Sovereign Gold Bonds/ETFs, and pledging shares for collateral.</li>
  <li><strong>Customer Support &amp; Dispute Handling:</strong> Resolves failed fund transfers, corporate action questions, and settlement exceptions.</li>
</ol>

<h3>Discount Brokers vs Full-Service Brokers</h3>

<table>
  <thead>
    <tr>
      <th>Feature</th>
      <th>Discount Brokers</th>
      <th>Full-Service Brokers</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>Equity Delivery Fee</strong></td><td>Typically ₹0 (or very small flat fee)</td><td>0.10% – 0.50% of trade value</td></tr>
    <tr><td><strong>Intraday / F&amp;O Fee</strong></td><td>Flat ₹20 (or lower) per executed order</td><td>Percentage or higher slab fee</td></tr>
    <tr><td><strong>Advisory &amp; Stock Calls</strong></td><td>Self-directed (no relationship manager)</td><td>Research desk &amp; dedicated RM</td></tr>
    <tr><td><strong>Office Network</strong></td><td>Online-first / digital support</td><td>Hundreds of nationwide branches</td></tr>
    <tr><td><strong>Best Suited For</strong></td><td>DIY investors &amp; active traders keeping costs tiny</td><td>Investors who prefer guided phone/branch help</td></tr>
    <tr><td><strong>Well-Known Examples</strong></td><td>Zerodha, Groww, Angel One, Upstox, Dhan</td><td>ICICI Direct, HDFC Sec, Kotak Sec, Motilal Oswal</td></tr>
  </tbody>
</table>

<p><em>Tip:</em> You can compare live brokerage fees, AMC, DP charges, and MTF interest rates across India's top brokers on InvestingRadar's <a href="/brokers">Brokers comparison page</a>.</p>

<h2>3.4 — Stock Exchanges (NSE &amp; BSE): The Digital Matching Engine</h2>

<p>Think of a stock exchange as an ultra-fast, completely neutral auction room running from <strong>9:15 AM to 3:30 PM IST</strong> (Monday–Friday, excluding market holidays). Its core job is <strong>price discovery</strong> — matching buyers and sellers strictly using one unbreakable rule: <strong>Price–Time Priority</strong>.</p>

<p><strong>Mini-example of Price–Time Priority:</strong> Suppose three people want to buy 10 shares of Infosys right now:</p>
<ul>
  <li><strong>Buyer A</strong> at 10:15:01 AM bids <strong>₹1,500.00</strong></li>
  <li><strong>Buyer B</strong> at 10:15:02 AM bids <strong>₹1,500.50</strong></li>
  <li><strong>Buyer C</strong> at 10:15:03 AM bids <strong>₹1,500.50</strong></li>
</ul>
<p>If a seller offers 10 shares at ₹1,500.50, <strong>Buyer B wins first</strong> (highest price), then <strong>Buyer C</strong> would be next if more shares arrived (same price, earlier time beat Buyer A's lower ₹1,500 bid!). Zero favouritism, zero backroom deals.</p>

<p>India's two primary equity exchanges are the <strong>National Stock Exchange (NSE)</strong> — dominant in equity volumes and derivatives — and the <strong>Bombay Stock Exchange (BSE)</strong>, Asia's oldest exchange (founded 1875).</p>

<h2>3.5 — Clearing Corporations (NCL &amp; ICCL): Your Default Shield</h2>

<p>Ask yourself a scary question: <em>"Suppose I sell ₹1 lakh of TCS shares today, and the stranger who bought them goes completely bankrupt before paying tomorrow morning. Do I lose my shares AND my money?"</em></p>

<p><strong>Never.</strong> Because the moment your trade matches, the <strong>Clearing Corporation</strong> — <strong>NSE Clearing Limited (NCL)</strong> for NSE and <strong>ICCL</strong> for BSE — steps directly between you and the stranger as the <em>central counterparty</em>. To you, NCL is the buyer. To the buyer, NCL is the seller.</p>

<p>By collecting strict upfront margins, netting exact share/cash obligations across brokers every evening, and maintaining a massive <strong>Settlement Guarantee Fund (SGF)</strong>, clearing corporations guarantee every single exchange trade settles smoothly on <strong>T+1</strong> — even if an individual broker fails.</p>

<h2>3.6 — Depositories (CDSL &amp; NSDL) &amp; What If Your Broker Shuts Down?</h2>

<p>Until the mid-1990s, Indian shareholders kept thick bundles of paper share certificates locked inside Godrej steel almirahs. Fires, floods, termites, courier theft, fake signatures, and painful transfer forms were everyday nightmares.</p>

<p>Today, shares exist purely as secure digital entries — called <strong>Dematerialised (Demat)</strong> securities — inside India's two central depositories:</p>

<ul>
  <li><strong>CDSL</strong> (Central Depository Services Limited)</li>
  <li><strong>NSDL</strong> (National Securities Depository Limited)</li>
</ul>

<p>Just like you open a bank account with SBI or HDFC instead of knocking on RBI's door, you open a Demat account via a <strong>Depository Participant (DP)</strong> — almost always bundled with your stock broker. Every Demat account gets a unique 16-digit ID (like a bank account number). <strong>Best part:</strong> if your broker goes bankrupt tomorrow, your shares sit untouched under your PAN directly at CDSL/NSDL and can be transferred seamlessly to another broker.</p>

<h2>3.7 — Three Quiet Behind-the-Scenes Specialists</h2>

<table>
  <thead>
    <tr>
      <th>Intermediary</th>
      <th>Everyday Job</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>Clearing Bank</strong></td><td>Moves money reliably between your bank account, your broker, and the clearing corporation (e.g., HDFC, ICICI, Axis, SBI clearing arms).</td></tr>
    <tr><td><strong>RTA (Registrar &amp; Transfer Agent)</strong></td><td>Maintains a company's official shareholder list, runs IPO allotment lotteries, sends dividends, and processes bonus/split credits (e.g., KFintech, CAMS, MUFG Intime).</td></tr>
    <tr><td><strong>Custodians</strong></td><td>Act as giant institutional vaults for mutual funds, insurers, and FIIs — safeguarding holdings and handling taxes/corporate actions.</td></tr>
  </tbody>
</table>

<p><strong>Coming Up in Chapter 4:</strong> So far we've seen how <em>already-listed</em> shares trade safely. Now let's rewind even earlier: <strong>How does a tiny private business go from a founder's sketchbook to listing on NSE/BSE in the first place?</strong> Meet <strong>Rohan</strong> and his organic-cotton apparel startup <strong>Kora Looms</strong> in Tiruppur!</p>`,
    keyTakeaways: [
      "Your Bank holds cash, your Trading account routes orders, and your Demat account stores shares digitally.",
      "Stock brokers act as your licensed gateway to NSE/BSE; discount brokers keep fees low for self-directed investors.",
      "Exchanges match orders transparently on Price–Time Priority — best price first, earliest timestamp breaks ties.",
      "Clearing corporations (NCL/ICCL) step between buyer and seller to guarantee settlement and eliminate default risk.",
      "Shares live directly under your PAN at CDSL or NSDL — safe even if your broker goes out of business.",
    ],
    quiz: [
      {
        question: "Two buyers bid ₹1,000 for the same stock: Buyer 1 at 10:00:01 AM and Buyer 2 at 10:00:03 AM. A third buyer bids ₹1,000.50 at 10:00:05 AM. Who gets matched first?",
        options: ["Buyer 1", "Buyer 2", "Buyer 3 (₹1,000.50)", "Picked randomly"],
        correctIndex: 2,
        explanation: "Exchanges use Price–Time Priority: Buyer 3 offered the highest price (₹1,000.50), so price always beats earlier arrival.",
      },
      {
        question: "Which entity guarantees you still get paid if the counterparty defaults on an NSE trade?",
        options: ["Depository Participant", "NSE Clearing Limited (NCL)", "RTA", "News portal"],
        correctIndex: 1,
        explanation: "NCL (for NSE) and ICCL (for BSE) act as central counterparties and guarantee trade settlement using margin deposits and settlement guarantee funds.",
      },
      {
        question: "What happens to your delivered equity shares if your stock broker permanently shuts down?",
        options: [
          "They are permanently wiped out",
          "They remain safely registered under your PAN at CDSL or NSDL",
          "They are auctioned to repay the broker's rent",
          "They convert into bank fixed deposits automatically",
        ],
        correctIndex: 1,
        explanation: "Demat holdings are kept directly at CDSL/NSDL under your PAN, completely ring-fenced from your broker's own business balance sheet.",
      },
    ],
  },

  {
    id: "ch-m1-04-funding-stages",
    moduleId: MOD_ID,
    slug: "how-companies-raise-money-funding-stages",
    chapterNumber: 4,
    title: "How Companies Raise Money (Pre-IPO & Funding Stages)",
    summary:
      "Follow Rohan's fictional startup Kora Looms across all 5 funding scenes — from friends & angels to VC, debt, PE, and a pre-IPO cap table.",
    readTimeMinutes: 13,
    status: "published",
    sortOrder: 40,
    contentHtml: `<p>Before a company like Infosys, DMart, or Zomato ever rang the glamorous opening bell on NSE or BSE, it spent years as a tiny private business trying to pay rent, buy raw material, and convince skeptical customers to buy its first product.</p>

<p>Most beginners hear terms like <em>Seed Round, Angel Investors, Pre-Money Valuation, Dilution, Series A, Venture Capital, Private Equity,</em> and <em>Cap Table</em> — and assume they're complicated Wall Street math. In reality, they're just common-sense milestones in a growing business's life.</p>

<p>To make every single concept stick effortlessly, let's follow one original story from Day 1 to IPO day: <strong>Rohan</strong> and his fictional Tiruppur-based organic cotton apparel brand, <strong>Kora Looms</strong>.</p>

[[visual:img-ch4-funding]]

<h2>4.1 — Why Can't Rohan Just Grow Using Profits Alone?</h2>

<p>Rohan spent three years working in a textile factory in Tiruppur before sketching a simple idea: ultra-soft, durable, ethically dyed organic cotton T-shirts priced fairly for Indian buyers. Working from a rented two-room workshop with four sewing machines, he sells his first 500 shirts locally and makes a healthy small profit.</p>

<p>Then a major Bengaluru retail chain calls: <em>"Customers love your sample! We want 25,000 shirts delivered within 90 days."</em></p>

<p>Suddenly Rohan hits the classic startup dilemma: <strong>opportunity is faster than cash flow</strong>. Waiting three years to save ₹2 crore out of small profits means losing the contract to a bigger competitor tomorrow. To grow fast, a business has only <strong>two ways</strong> to bring in outside money:</p>

<table>
  <thead>
    <tr>
      <th>Feature</th>
      <th>Debt (Bank Loan)</th>
      <th>Equity (Selling Shares)</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>What You Give Up</strong></td><td>Fixed monthly EMI + interest</td><td>A permanent % slice of future ownership &amp; profits</td></tr>
    <tr><td><strong>Repayment Duty</strong></td><td>Mandatory — even if sales fall to zero!</td><td>None — investors share both risk and reward</td></tr>
    <tr><td><strong>Best Stage</strong></td><td>Predictable profits &amp; collateral available</td><td>Early ideas, rapid expansion, uncertain cash flow</td></tr>
    <tr><td><strong>If Business Wins Big</strong></td><td>Bank only earns agreed interest</td><td>Equity investors multiply wealth 5×–50×+</td></tr>
  </tbody>
</table>

<p><em>Remember this rule forever:</em> <strong>Debt is rented money with a fixed deadline. Equity is partner money that rides the rollercoaster with you.</strong></p>

<h2>4.2 — Scene 1: Incorporation, Friends &amp; Angel Investors (Seed Round)</h2>

<p>On <strong>Day 1</strong>, Rohan incorporates <em>Kora Looms Pvt. Ltd.</em> with <strong>10,00,000 founder shares</strong> (face value ₹10 each, nominal starting value <strong>₹1 crore</strong> — representing his ₹25 lakh personal savings, brand IP, and initial stitching setup). At this moment, Rohan owns <strong>100%</strong> of the company.</p>

<p>No bank will lend ₹2 crore to a 6-month-old workshop with zero track record. So Rohan pitches two trusted former college friends who now earn well in Bengaluru tech. They believe in Rohan's grit and the product samples, and together invest <strong>₹2 crore</strong> — NOT as a personal loan, but for shares.</p>

<p>These very first outside believers are called <strong>Angel Investors</strong>, and this first cheque is the <strong>Seed Round</strong> (often called the <em>Friends &amp; Family round</em>).</p>

<div class="ir-callout">
  <strong>Crucial Beginner Check — Where Does That ₹2 Crore Go?</strong>
  Many beginners mistakenly think Rohan pockets ₹2 crore and buys a luxury car. <strong>Wrong!</strong> Because new shares are issued by the company, the ₹2 crore sits strictly inside <em>Kora Looms' company bank account</em> to buy organic yarn, sewing machines, and launch its online store.
</div>

<p><strong>Let's do the exact Seed valuation math:</strong></p>
<ul>
  <li>Both sides agree Kora Looms is worth <strong>₹8 crore before the cheque arrives</strong> (called <strong>Pre-Money Valuation</strong>). Across 10,00,000 existing shares, that equals <strong>₹80 per share</strong> (₹8 Cr ÷ 10,00,000).</li>
  <li>The Angels invest <strong>₹2 crore</strong> at ₹80/share → Kora Looms issues <strong>2,50,000 brand-new shares</strong> (₹2 Cr ÷ ₹80).</li>
  <li><strong>Post-Money Valuation:</strong> Pre-Money + Fresh Cash = ₹8 Cr + ₹2 Cr = <strong>₹10 crore</strong>.</li>
  <li><strong>Total Shares Now:</strong> 10,00,000 + 2,50,000 = <strong>12,50,000 shares</strong>.</li>
  <li><strong>Ownership Split:</strong> Rohan owns <strong>80%</strong> (still 10L shares, now worth <strong>₹8 Cr</strong> on paper); Angels own <strong>20%</strong> (2.5L shares, worth <strong>₹2 Cr</strong>).</li>
</ul>

<h2>4.3 — Scene 2: Series A — Enter Venture Capital (VC)</h2>

<p>Fast-forward <strong>two years</strong>. The Seed money worked wonders: Kora Looms hits <strong>₹18 crore in annual sales</strong> with booming online repeat orders. Now Rohan dreams bigger — flagship stores in Bengaluru, Mumbai, and Delhi, plus a stronger design team. That takes <strong>₹15 crore</strong> — far beyond what friends can write personally.</p>

<p>Enter <strong>Venture Capital (VC) funds</strong>. Unlike individual angels writing cheques from personal savings, VC firms manage giant pools of institutional capital (pension funds, endowments, wealthy families) specifically hunting high-growth startups that have already proven customer demand.</p>

<p>A prominent Mumbai consumer VC fund loves Kora Looms' repeat-purchase numbers and invests <strong>₹15 crore</strong> at a <strong>₹75 crore pre-money valuation</strong>:</p>

<ul>
  <li><strong>Price per share:</strong> ₹75 Cr ÷ 12,50,000 existing shares = <strong>₹600/share</strong>! (Notice the angels who bought at ₹80 just saw their paper value jump <strong>7.5×</strong>!)</li>
  <li><strong>New shares issued:</strong> ₹15 Cr ÷ ₹600 = <strong>2,50,000 new shares</strong>.</li>
  <li><strong>Post-Money Valuation:</strong> ₹75 Cr + ₹15 Cr = <strong>₹90 crore</strong> (total 15,00,000 shares).</li>
  <li><strong>Updated Ownership:</strong> Rohan drops from 80% → <strong>66.67%</strong> (worth <strong>₹60 Cr</strong> on paper!), Angels drop from 20% → <strong>16.67%</strong> (worth <strong>₹15 Cr</strong>), Series A VC gets <strong>16.67%</strong> (worth <strong>₹15 Cr</strong>).</li>
</ul>

<p><em>Feel that magic?</em> Even though Rohan's ownership percentage shrank from 100% → 80% → 66.67%, the <strong>value of his shares exploded from ₹1 Cr → ₹8 Cr → ₹60 Cr</strong>. That is the healthy side of <strong>equity dilution</strong>: owning a smaller slice of a dramatically bigger pie.</p>

<h2>4.4 — Scene 3: Adding Smart Bank Debt + Series B Expansion</h2>

<p>By <strong>Year 4</strong>, Kora Looms runs 12 busy stores, posts ₹65 crore in revenue, and now owns machinery and predictable monthly store receipts. Notice something new: <strong>banks are finally happy to lend!</strong></p>

<p>Rohan takes a manageable working-capital bank line for seasonal festival inventory (remember: interest is a tax-deductible business expense and doesn't dilute ownership at all!). At the same time, to build an automated warehouse and expand to 40 Indian cities, he raises a <strong>₹50 crore Series B round</strong> from a larger growth-stage VC fund at a <strong>₹150 crore pre-money valuation</strong>:</p>

<ul>
  <li><strong>Price per share:</strong> ₹150 Cr ÷ 15,00,000 shares = <strong>₹1,000/share</strong>.</li>
  <li><strong>New shares issued:</strong> <strong>5,00,000 shares</strong> → Total shares: <strong>20,00,000</strong>.</li>
  <li><strong>Post-Money Valuation:</strong> <strong>₹200 crore</strong>.</li>
  <li><strong>Updated Ownership:</strong> Rohan <strong>50.00%</strong> (₹100 Cr), Angels <strong>12.50%</strong> (₹25 Cr), Series A <strong>12.50%</strong> (₹25 Cr), Series B <strong>25.00%</strong> (₹50 Cr).</li>
</ul>

<h2>4.5 — Scene 4: Private Equity (PE) — Late-Stage Governance</h2>

<p>By <strong>Year 6</strong>, Kora Looms isn't a fragile startup anymore. It earns <strong>₹180 crore in annual revenue</strong> and steady operating profits across 55 stores and major e-commerce portals. Risk is much lower — and the company wants ₹150 crore to build its own green dyeing plant, cut debt, and prepare for a public listing within two years.</p>

<p>A <strong>Private Equity (PE)</strong> fund steps in with <strong>₹150 crore</strong> at a <strong>₹600 crore pre-money valuation</strong> (₹3,000/share → 5,00,000 new shares → 25,00,000 total shares → <strong>₹750 crore post-money</strong>). Notice how PE differs from early VC:</p>

<ul>
  <li><strong>Lower risk, larger cheques:</strong> PE funds prefer profitable, proven businesses over risky Day-1 ideas.</li>
  <li><strong>Board discipline:</strong> PE partners appoint independent directors, bring Big-4 auditors, tighten supply-chain margins, and prepare the company for the bright spotlight of public shareholders.</li>
</ul>

<h2>4.6 — Scene 5: Pre-IPO Split &amp; Going Public (Setting Up Chapter 5!)</h2>

<p>Two years later, Kora Looms is thriving. Remember its share price had climbed to ₹3,000–₹5,000/share — too heavy for small retail investors buying in lots! Ahead of listing, the board executes a clean <strong>1:10 Stock Split</strong> (multiplying 25,00,000 shares into <strong>2,50,00,000 shares</strong>, cutting each share's price by 10× with zero change in total value — you'll see split mechanics in full in Chapter 11!).</p>

<p>At its IPO price of <strong>₹500/share</strong> (matching the ₹480–₹500 price band we'll dissect in Chapter 5!), Kora Looms commands a <strong>₹1,250 crore pre-money valuation</strong>. It issues <strong>50,00,000 fresh public shares</strong> to raise <strong>₹250 crore</strong> — lifting total shares to <strong>3,00,00,000</strong> and post-IPO Market Cap to <strong>₹1,500 crore</strong>.</p>

[[visual:funding-stages]]

[[visual:ch4-cap-table-bars]]

<h2>4.7 — Kora Looms' Complete Cap Table Evolution (All 6 Stages)</h2>

<p>A <strong>Cap Table (Capitalisation Table)</strong> is simply the official spreadsheet showing who owns how many shares, at what price, and what percentage. Watch how every single rupee lines up across eight years:</p>

<table>
  <thead>
    <tr>
      <th>Stage</th>
      <th>Issue Price</th>
      <th>Capital Raised</th>
      <th>Post-Money Val.</th>
      <th>Rohan % (Value)</th>
      <th>Angels %</th>
      <th>VC (A+B) %</th>
      <th>PE %</th>
      <th>Public %</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>Incorporation</strong></td><td>₹10</td><td>—</td><td>₹1 Cr</td><td>100.0% (₹1 Cr)</td><td>—</td><td>—</td><td>—</td><td>—</td></tr>
    <tr><td><strong>Seed / Angel</strong></td><td>₹80</td><td>₹2 Cr</td><td>₹10 Cr</td><td>80.0% (₹8 Cr)</td><td>20.0%</td><td>—</td><td>—</td><td>—</td></tr>
    <tr><td><strong>Series A (VC)</strong></td><td>₹600</td><td>₹15 Cr</td><td>₹90 Cr</td><td>66.7% (₹60 Cr)</td><td>16.7%</td><td>16.7%</td><td>—</td><td>—</td></tr>
    <tr><td><strong>Series B (VC)</strong></td><td>₹1,000</td><td>₹50 Cr</td><td>₹200 Cr</td><td>50.0% (₹100 Cr)</td><td>12.5%</td><td>37.5%</td><td>—</td><td>—</td></tr>
    <tr><td><strong>Private Equity</strong></td><td>₹3,000</td><td>₹150 Cr</td><td>₹750 Cr</td><td>40.0% (₹300 Cr)</td><td>10.0%</td><td>30.0%</td><td>20.0%</td><td>—</td></tr>
    <tr><td><strong>IPO (1:10 Split)*</strong></td><td><strong>₹500</strong></td><td><strong>₹250 Cr</strong></td><td><strong>₹1,500 Cr</strong></td><td><strong>33.3% (₹500 Cr)</strong></td><td><strong>8.3%</strong></td><td><strong>25.0%</strong></td><td><strong>16.7%</strong></td><td><strong>16.7%</strong></td></tr>
  </tbody>
</table>

<p><em>*Look at the reward for taking early risk at Kora Looms' ₹500 IPO price (post 1:10 split):</em></p>
<ul>
  <li><strong>Angels</strong> (split-adjusted cost ₹8/share): <strong>₹125 Cr (62.5× return!)</strong> — because they backed Rohan when failure odds were highest.</li>
  <li><strong>Series A VC</strong> (split-adjusted ₹60/share): <strong>₹125 Cr (8.3× return)</strong>.</li>
  <li><strong>Series B VC</strong> (split-adjusted ₹100/share): <strong>₹250 Cr (5.0× return)</strong>.</li>
  <li><strong>PE Fund</strong> (split-adjusted ₹300/share): <strong>₹250 Cr (1.67× return)</strong> — lowest multiple because risk was already low when they joined!</li>
</ul>

<h2>4.8 — Going Deeper: Four Reasons Companies Launch an IPO (and One Key Check)</h2>

<ol>
  <li><strong>Large Growth Capital Without Heavy Debt:</strong> Raise hundreds or thousands of crores with zero monthly interest burden.</li>
  <li><strong>Exit &amp; Liquidity for Early Investors:</strong> Private shares are hard to sell; listing lets early angels, VCs, PE funds, and ESOP-holding employees cash out cleanly on NSE/BSE.</li>
  <li><strong>Brand Prestige &amp; Institutional Trust:</strong> Being listed boosts visibility with customers, suppliers, lenders, and top hiring talent.</li>
  <li><strong>Currency for Acquisitions:</strong> Listed stock can be used to acquire smaller rival businesses instead of burning cash.</li>
</ol>

<div class="ir-callout">
  <strong>Always Check Fresh Issue vs Offer for Sale (OFS):</strong>
  In our table above, all ₹250 Cr was a <strong>Fresh Issue</strong> — brand-new money going into Kora Looms' bank account for factories. In real Indian IPOs, early VCs or PE funds often sell part of their existing shares too — called an <strong>Offer for Sale (OFS)</strong>. Money from an OFS goes directly to those selling investors, <em>not</em> to the company! Check that split before applying.
</div>

<p><strong>Coming Up in Chapter 5:</strong> Kora Looms is ready to invite everyday Indian investors like Aarav to become co-owners at ₹480–₹500 per share! In Chapter 5, we step right inside Kora Looms' live IPO — demystifying Merchant Bankers, DRHP filings, Anchor Investors, QIB/NII/Retail quotas, lottery odds, ASBA/UPI blocking, and Listing Day.</p>`,
    keyTakeaways: [
      "Debt is rented money with mandatory interest repayments; equity is partner money sharing both upside and downside.",
      "Pre-money valuation + new capital raised = post-money valuation.",
      "Healthy equity dilution shrinks ownership % while growing the absolute rupee value of founders' shares dramatically.",
      "Earlier backers (Angels/Seed) earn higher multiples than late-stage PE funds strictly because they took much higher risk.",
      "In every IPO, separate Fresh Issue (cash enters the company) from Offer for Sale / OFS (existing investors cashing out).",
    ],
    quiz: [
      {
        question: "If a startup has a pre-money valuation of ₹80 Cr and raises ₹20 Cr in fresh equity, what is its post-money valuation?",
        options: ["₹60 Cr", "₹80 Cr", "₹100 Cr", "₹160 Cr"],
        correctIndex: 2,
        explanation: "Post-money valuation = Pre-money valuation + Capital raised = ₹80 Cr + ₹20 Cr = ₹100 Cr.",
      },
      {
        question: "When an Angel Investor invests ₹2 Cr into a private company for newly issued shares, where does that ₹2 Cr go?",
        options: [
          "Into the founder's personal savings account",
          "Into the company's bank account for business growth",
          "Directly to SEBI as a listing deposit",
          "Refunded to existing customers",
        ],
        correctIndex: 1,
        explanation: "Fresh equity capital always enters the company's bank account to fund equipment, hiring, marketing, or expansion.",
      },
      {
        question: "Why did Kora Looms' Angels earn 62.5× while the late-stage PE fund earned 1.67× at the IPO price?",
        options: [
          "Angels broke SEBI rules",
          "PE funds are barred from earning profits",
          "Angels entered at the riskiest idea stage, whereas PE entered after profits were proven",
          "Angels received free loans from RBI",
        ],
        correctIndex: 2,
        explanation: "Higher early risk demands higher valuation upside; late-stage PE enters profitable businesses at far lower failure risk and higher entry prices.",
      },
      {
        question: "What happens to the proceeds of an Offer for Sale (OFS) during an IPO?",
        options: [
          "They go to the existing shareholders who sold those shares",
          "They must be spent on building new factories",
          "They are held permanently by the stock exchange",
          "They are refunded to unallotted retail bidders",
        ],
        correctIndex: 0,
        explanation: "In an OFS, promoters or early VC/PE investors sell part of their existing stake, so the proceeds go directly to them rather than the company balance sheet.",
      },
    ],
  },

  {
    id: "ch-m1-05-ipo-process",
    moduleId: MOD_ID,
    slug: "ipo-process-and-key-terms",
    chapterNumber: 5,
    title: "The IPO Process & Key IPO Terms",
    summary:
      "Step inside Kora Looms' ₹480–₹500 IPO — DRHP, BRLMs, Anchor Investors, QIB/NII/Retail quotas, lottery odds, ASBA/UPI, and T+3 listing day.",
    readTimeMinutes: 12,
    status: "published",
    sortOrder: 50,
    contentHtml: `<p>Welcome back to <strong>Kora Looms</strong>! At the end of Chapter 4, Rohan's Tiruppur organic cotton brand completed a 1:10 stock split and stood ready to raise <strong>₹250 crore</strong> via a Fresh Issue of <strong>50,00,000 shares</strong> on NSE and BSE — inviting everyday investors like Aarav to become co-owners.</p>

<p>Now imagine Aarav spots a banner inside his broker app: <em>"Kora Looms IPO Open — Price Band ₹480 to ₹500 · Lot Size 30 Shares."</em> Suddenly five confusing questions pop into his head: Why a price <em>range</em> instead of one price? What happens if 10× more people apply? Does bidding more lots increase his odds? Where does his money sit while waiting?</p>

<p>Let's walk through every single step of a real Indian mainboard IPO so you never feel lost on IPO day again.</p>

[[visual:img-ch5-ipo]]

<h2>5.1 — Behind the Scenes: Before Ordinary Investors Ever See the IPO</h2>

<p>A private company can't just wake up on Monday and announce it is listing on Friday. Going public typically takes <strong>6 to 12 months</strong> of legal, financial, and regulatory scrutiny:</p>

<ol>
  <li><strong>Hiring Merchant Bankers (BRLMs):</strong> Rohan hires SEBI-registered investment banks — called <strong>Book Running Lead Managers (BRLMs)</strong> — to audit finances, check pending court cases, prepare marketing roadshows, and suggest a realistic price band.</li>
  <li><strong>Filing the DRHP (Draft Red Herring Prospectus):</strong> A thick 300–500 page draft rulebook filed publicly with SEBI revealing everything: 3 years of revenue &amp; profits, debt, promoter salaries, supplier risks, and exact plans for the ₹250 Cr raised.</li>
  <li><strong>SEBI Review &amp; RHP:</strong> SEBI asks pointed questions and demands clearer risk disclosures. Once satisfied, Kora Looms files the final <strong>Red Herring Prospectus (RHP)</strong> containing exact opening/closing dates, lot size, and the published price band.</li>
  <li><strong>Anchor Book (Day 0 — 1 Day Before Public):</strong> Marquee institutional investors (domestic mutual funds, sovereign funds, global insurers) can bid a day early at the upper band, agreeing to lock in their shares temporarily (50% for 30 days, 50% for 90 days) — acting as a strong credibility signal.</li>
</ol>

<h2>5.2 — Fixed-Price vs Book-Building IPOs</h2>

<table>
  <thead>
    <tr>
      <th>Feature</th>
      <th>Book-Building Issue (Most Mainboard IPOs)</th>
      <th>Fixed-Price Issue (Common in SME)</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>Price Shown</strong></td><td>A range — e.g., <strong>₹480 – ₹500</strong> (20% max cap width)</td><td>Single fixed price — e.g., ₹120</td></tr>
    <tr><td><strong>How Final Price Is Set</strong></td><td>Driven by real institutional &amp; retail bid demand</td><td>Set beforehand by company &amp; banker</td></tr>
    <tr><td><strong>Retail Cut-Off Option</strong></td><td>Yes — tick <strong>Cut-Off</strong> to match any final price</td><td>Not applicable</td></tr>
    <tr><td><strong>Market Transparency</strong></td><td>Live demand dashboard updates every few minutes</td><td>Final demand visible after close</td></tr>
  </tbody>
</table>

[[visual:ipo-process]]

<h2>5.3 — Investor Categories &amp; Standard Quota Allocation</h2>

<p>To prevent giant mutual funds from gobbling up 100% of every great IPO before everyday savers get a fair shot, SEBI reserves strict quota slices for each investor bucket:</p>

[[visual:ch5-ipo-quotas]]

<table>
  <thead>
    <tr>
      <th>Category</th>
      <th>Who Qualifies</th>
      <th>Typical Quota*</th>
      <th>Key Bidding Rules</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>QIB</strong></td><td>Mutual funds, FIIs, banks, insurers</td><td>50%</td><td>Cannot use Cut-Off; proportionate allotment</td></tr>
    <tr><td><strong>NII / HNI</strong></td><td>Bids above <strong>₹2,00,000</strong></td><td>15%</td><td><strong>sNII</strong> (1/3): ₹2L–₹10L · <strong>bNII</strong> (2/3): ₹10L+</td></tr>
    <tr><td><strong>Retail (RII)</strong></td><td>Individuals bidding up to <strong>₹2,00,000</strong></td><td>35%</td><td>Can select <strong>Cut-Off</strong>; lottery when oversubscribed</td></tr>
  </tbody>
</table>

<p><em>*If a company misses SEBI's 3-year profitability track record rule, it lists under the alternate track: 75% QIB / 15% NII / 10% Retail.</em></p>

<h2>5.4 — Worked Example: Aarav Applies for Kora Looms (Lottery Math!)</h2>

<p>Look at Kora Looms' numbers: <strong>50,00,000 shares</strong> offered, price band <strong>₹480 – ₹500</strong>, lot size <strong>30 shares</strong>.</p>

<ul>
  <li><strong>1 Retail Lot (minimum):</strong> 30 shares × ₹500 (upper band) = <strong>₹15,000</strong>.</li>
  <li><strong>Maximum Retail Application:</strong> 13 lots × ₹15,000 = <strong>₹1,95,000</strong> (bidding 14 lots = ₹2,10,000 pushes you out of Retail straight into sNII!).</li>
  <li><strong>Total Retail Shares Available (35%):</strong> 17,50,000 shares ≈ <strong>58,333 lots</strong>.</li>
  <li>Now imagine Indian savers rush in and apply for <strong>3,50,000 retail lots (6.0× oversubscribed!)</strong>.</li>
</ul>

<div class="ir-callout">
  <strong>Huge Beginner Mistake Avoided — Does Bidding 10 Lots Boost Your Odds?</strong>
  <strong>NO!</strong> In an oversubscribed Indian Retail IPO, SEBI mandates a fair computerized lottery awarding <strong>at most 1 lot (30 shares) per winning PAN</strong>. Applying for ₹1,95,000 (13 lots) gives you the <em>exact same chance</em> as someone applying for ₹15,000 (1 lot). Tip: If your family wants more valid tickets, separate bids are placed under separate PANs (spouse/parents) — never multiple bids from the same PAN, which get rejected!
</div>

<p>In our 6× oversubscribed example, roughly <strong>1 out of every 6 valid retail applicants</strong> wins 1 lot (30 shares) credited directly to their Demat account. What about the other 5 unlucky applicants? Thanks to <strong>ASBA (Application Supported by Blocked Amount)</strong> via UPI, their ₹15,000 never left their savings bank account — the mandate simply unlocks automatically on allotment day!</p>

<h2>5.5 — Going Deeper: Four Pro IPO Concepts</h2>

<ul>
  <li><strong>Green Shoe Option:</strong> A price-stabilisation mechanism allowing merchant bankers to allot up to 15% extra shares during heavy demand, then buy shares back in the open market over the first 30 days if the stock dips below issue price — cushioning wild listing volatility.</li>
  <li><strong>Grey Market Premium (GMP):</strong> An <em>unofficial, unregulated</em> side-bet quote circulating online before listing. Treat GMP like stadium gossip: helpful for gauging hype, dangerous as a reason to buy an overpriced business.</li>
  <li><strong>Cut-Off vs Floor Price:</strong> If Aarav bids strictly at ₹480 (floor price) and final demand sets the issue price at ₹500, his application is <strong>rejected immediately</strong>. Selecting <strong>Cut-Off</strong> guarantees eligibility at whatever final price is discovered inside the band.</li>
  <li><strong>Listing Day Session (T+3):</strong> Under SEBI's fast <strong>T+3</strong> schedule, if an IPO closes Wednesday, shares typically list on Monday morning. Between <strong>9:00–9:45 AM IST</strong>, a Special Pre-Open Session collects bids/asks; <strong>9:45–9:55 AM</strong> matches the single equilibrium listing price; and normal continuous trading kicks off at <strong>10:00 AM sharp</strong>!</li>
</ul>

<h2>5.6 — InvestingRadar's 5-Point Pre-Apply IPO Checklist</h2>

<table>
  <thead>
    <tr>
      <th>Check</th>
      <th>What Good Looks Like</th>
      <th>Red Flag</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>1. Valuation (P/E)</strong></td><td>Fairly priced or at a discount vs listed peers</td><td>2× pricier than established market leaders</td></tr>
    <tr><td><strong>2. Fresh Issue vs OFS</strong></td><td>High Fresh Issue funding expansion or debt cut</td><td>80%–100% OFS with early VCs racing to exit</td></tr>
    <tr><td><strong>3. Profit &amp; Cash Flow</strong></td><td>Consistent 3-year revenue &amp; operating cash growth</td><td>Sudden profit spike strictly in the pre-IPO year</td></tr>
    <tr><td><strong>4. Anchor Book Quality</strong></td><td>Top domestic mutual funds &amp; long-only global funds</td><td>Tiny or obscure overseas anchor names only</td></tr>
    <tr><td><strong>5. Purpose of Cash</strong></td><td>Factories, R&amp;D, debt reduction, clear ROI</td><td>Vague "general corporate purposes" only</td></tr>
  </tbody>
</table>

<p><strong>Coming Up in Chapter 6:</strong> At <strong>10:00 AM IST</strong> on Monday, Kora Looms rings the NSE opening bell — and its price begins ticking every single second! How do buyers and sellers decide whether ₹500 becomes ₹620 or ₹440? And how do you measure returns fairly across 6 months, 2 years, and 6 years? Let's find out in Chapter 6.</p>`,
    keyTakeaways: [
      "Mainboard book-built IPOs typically reserve 50% QIB, 15% NII (sNII + bNII), and 35% Retail.",
      "Always bid at the Cut-Off price in the Retail category (up to ₹2 lakh) to stay eligible at the final discovered price.",
      "In an oversubscribed retail IPO, applying for multiple lots under one PAN does NOT improve lottery odds.",
      "Under SEBI's T+3 timeline, unallotted ASBA/UPI funds unlock automatically and continuous trading starts at 10:00 AM on listing day.",
      "Judge IPOs by P/E vs peers, cash-flow quality, Fresh Issue vs OFS split, and anchor book — never by GMP alone.",
    ],
    quiz: [
      {
        question: "What is the maximum application value allowed inside the Retail Investor (RII) category in an Indian IPO?",
        options: ["₹50,000", "₹1,00,000", "₹2,00,000", "₹10,00,000"],
        correctIndex: 2,
        explanation: "Individual applications up to ₹2,00,000 qualify as Retail (RII). Applying above ₹2 lakh moves you into the NII/HNI category.",
      },
      {
        question: "If Kora Looms' Retail portion is 6× oversubscribed, how does bidding 10 lots under your single PAN affect your allotment odds compared to bidding 1 lot?",
        options: [
          "10× higher odds",
          "Guaranteed 10 lots",
          "Identical odds — each valid PAN competes for 1 lot via lottery",
          "Automatic disqualification",
        ],
        correctIndex: 2,
        explanation: "In an oversubscribed retail IPO, SEBI enforces a one-lot-per-PAN lottery so larger retail bidders cannot crowd out smaller savers.",
      },
      {
        question: "What time does normal continuous trading begin on an Indian mainboard IPO's listing day?",
        options: ["9:00 AM IST", "9:15 AM IST", "10:00 AM IST", "12:00 PM IST"],
        correctIndex: 2,
        explanation: "IPO listing day runs a Special Pre-Open Session from 9:00–9:55 AM to discover the opening price, followed by normal live trading at 10:00 AM IST.",
      },
      {
        question: "Which bid option keeps a retail investor eligible regardless of the final price discovered inside the IPO price band?",
        options: ["Floor price", "Cut-Off price", "GMP quote", "After-market order"],
        correctIndex: 1,
        explanation: "Cut-Off tells the registrar you accept whatever final issue price is discovered at the end of book building.",
      },
    ],
  },

  {
    id: "ch-m1-06-how-markets-work",
    moduleId: MOD_ID,
    slug: "how-stock-markets-actually-work",
    chapterNumber: 6,
    title: "How Stock Markets Actually Work",
    summary:
      "See why stock prices move every second (with and without news), master Absolute vs CAGR math, and compare Traders vs Investors.",
    readTimeMinutes: 10,
    status: "published",
    sortOrder: 60,
    contentHtml: `<p>At 10:00 AM IST on Listing Day, Kora Looms officially leaves the <strong>primary market</strong> (where the company itself sold shares to raise ₹250 Cr) and enters the <strong>secondary market</strong> (NSE and BSE). From this second onward, whenever Aarav buys a share of Kora Looms on his app, <strong>Rohan receives ₹0</strong> — Aarav is buying directly from another investor who wants to sell.</p>

<p>That simple hand-off leads to the most common beginner question in finance: <em>"Why does a stock price flash red and green every single second? Is there a hidden computer setting the price?"</em></p>

<p>Nope. Just like onions at a bustling sabzi mandi or apartments in your neighbourhood, <strong>stock prices are simply the latest agreed price between an eager buyer and a willing seller</strong>.</p>

[[visual:price-discovery]]

<h2>6.1 — A Live Story: How One Piece of News Moves a Price</h2>

<p>Suppose Kora Looms opens calmly at <strong>₹500.00</strong>. Then at <strong>11:10 AM</strong>, the company issues a sudden exchange filing:</p>

<p><em>"Kora Looms wins a ₹400 crore export contract to supply organic apparel to a major European retailer over 3 years."</em></p>

<p>Watch what happens in the order queue inside the very next 30 seconds:</p>
<ul>
  <li><strong>Buyers get excited:</strong> Nobody wants to wait around at ₹499.50 anymore. Buyers aggressively lift their bids to <strong>₹510 → ₹525 → ₹540</strong> to grab shares before others do!</li>
  <li><strong>Sellers become picky:</strong> Existing owners say, <em>"Wait — Kora Looms' profits are about to jump! Why sell at ₹500?"</em> They pull cheap ₹500 sell orders and demand <strong>₹535–₹545</strong> instead.</li>
  <li><strong>New Last Traded Price (LTP):</strong> Within seconds, trades print at <strong>₹540</strong> — even though Kora Looms hasn't sewn a single extra shirt yet! Markets always price <em>future expected profits</em>, not yesterday's headlines.</li>
</ul>

<div class="ir-callout">
  <strong>Why Do Prices Still Move on Quiet "Zero-News" Days?</strong>
  Even when a company releases zero announcements, stocks wiggle constantly throughout the day. Why? Because <strong>millions of people have different cash needs and opinions</strong> — a mutual fund may rebalance cash inflows, a retiree may sell ₹2 lakh for a wedding, a trader may lock in short-term profits, or global cues (US bond yields, crude oil, rupee) may nudge sentiment slightly up or down.
</div>

<h2>6.2 — Short-Term Noise vs Long-Term Truth</h2>

<p>Legendary investor Benjamin Graham summed up the stock market better than anyone else:</p>

<ul>
  <li><strong>In the short run (days to months):</strong> The market behaves like a <em>voting machine</em> — pushed around by headlines, fear, greed, FII selling, and WhatsApp rumours.</li>
  <li><strong>In the long run (5 to 10+ years):</strong> The market behaves like a <em>weighing machine</em> — share prices overwhelmingly track real <strong>revenue growth, profit margins, debt safety, and return on capital</strong>.</li>
</ul>

<h2>6.3 — Measuring Returns Properly: Absolute % vs CAGR</h2>

<p>Now suppose Aarav's cousin boasts over Sunday lunch: <em>"I doubled my money (+100% return) in my mutual fund!"</em> Sounds amazing — until Aarav asks one sharp question: <strong>"In how many years?"</strong></p>

<p>Doubling your money in 3 years is extraordinary. Doubling it in 12 years barely beats a safe bank FD! That is why smart investors use two distinct formulas:</p>

<ul>
  <li><strong>Absolute Return (for periods ≤ 1 year):</strong> <code>(Ending Value − Starting Value) ÷ Starting Value × 100</code></li>
  <li><strong>CAGR — Compound Annual Growth Rate (for multi-year or fair comparisons):</strong> <code>(Ending Value ÷ Starting Value)^(1 ÷ Years) − 1</code></li>
</ul>

[[visual:ch6-cagr-vs-abs]]

<table>
  <thead>
    <tr>
      <th>Investment</th>
      <th>Start → End Value</th>
      <th>Holding Period</th>
      <th>Absolute Return</th>
      <th>Annualized / CAGR</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>Swing A (Short-Term)</strong></td><td>₹1,00,000 → ₹1,12,000</td><td>0.5 yr (6 months)</td><td>+12.0%</td><td><strong>25.4% p.a.*</strong></td></tr>
    <tr><td><strong>Stock B</strong></td><td>₹1,00,000 → ₹1,50,000</td><td>2 years</td><td>+50.0%</td><td><strong>22.5% p.a.</strong></td></tr>
    <tr><td><strong>Fund C</strong></td><td>₹1,00,000 → ₹2,00,000</td><td>6 years</td><td>+100.0%</td><td><strong>12.2% p.a.</strong></td></tr>
  </tbody>
</table>

<p><em>*Careful with sub-1-year annualization!</em> Technically <code>(1.12)^(1/0.5) − 1 = 25.44%</code> p.a. — yet repeating a lucky 6-month swing twice a year for a decade is rarely realistic. For short windows, always quote <strong>both</strong> the raw absolute return and the time period clearly.</p>

<h2>6.4 — Going Deeper: Trader vs Investor (Two Very Different Games)</h2>

<p>Most beginners lose money simply because they enter a trade thinking like an investor, then panic like a trader — or enter a quick trade, watch it drop 20%, and suddenly pretend they are a "long-term investor"! Know clearly which game you're playing before clicking Buy:</p>

<table>
  <thead>
    <tr>
      <th>Dimension</th>
      <th>Investor</th>
      <th>Trader</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>Typical Horizon</strong></td><td>3 to 15+ years</td><td>Minutes, days, or a few weeks</td></tr>
    <tr><td><strong>Core Focus</strong></td><td>Business quality, earnings, valuation, dividends</td><td>Price trends, volume, supply–demand setups</td></tr>
    <tr><td><strong>Main Toolset</strong></td><td>Fundamental Analysis (Module 4)</td><td>Technical Analysis &amp; Risk Rules (Modules 5 &amp; 12)</td></tr>
    <tr><td><strong>Daily Attention</strong></td><td>Low — check quarterly results</td><td>High — active entries, stops &amp; risk sizing</td></tr>
    <tr><td><strong>Key Risk Rule</strong></td><td>Diversify across strong businesses &amp; hold calmly</td><td>Always use strict stop-losses &amp; position sizing</td></tr>
  </tbody>
</table>

<p><strong>Coming Up in Chapter 7:</strong> With over 5,000 companies trading across NSE and BSE, how do news anchors say in two seconds, <em>"The Indian market rose 0.8% today"</em>? In Chapter 7, we walk through a simple <strong>city traffic-junction analogy</strong> and build our own mini stock index from scratch!</p>`,
    keyTakeaways: [
      "Secondary-market trades happen directly between buyers and sellers — the company receives no new cash.",
      "Prices reprice immediately on future profit expectations, and fluctuate on quiet days due to ongoing investor cash needs.",
      "Short-term prices reflect sentiment; long-term prices track real business earnings and cash flows.",
      "Use CAGR to compare multi-year investments fairly — a +100% return over 6 years (12.2% p.a.) is slower than +50% over 2 years (22.5% p.a.).",
      "Decide upfront whether a position is a long-term investment or a short-term trade — never mix the two rules mid-way.",
    ],
    quiz: [
      {
        question: "When you buy 50 shares of Infosys on NSE today, who receives your money?",
        options: [
          "Infosys' company bank account",
          "Another investor who sold those 50 shares",
          "SEBI",
          "The Reserve Bank of India",
        ],
        correctIndex: 1,
        explanation: "Secondary-market trades take place between investors. The company only receives funds during primary offerings like an IPO or Fresh FPO.",
      },
      {
        question: "Investor X doubled ₹1L to ₹2L in 6 years (+100%). Investor Y turned ₹1L into ₹1.5L in 2 years (+50%). Who compounded faster per year?",
        options: ["Investor X (12.2% CAGR)", "Investor Y (22.5% CAGR)", "Both are identical", "Neither earned profit"],
        correctIndex: 1,
        explanation: "Investor Y achieved a 22.5% CAGR versus Investor X's 12.2% CAGR — nearly double the annual compounding pace.",
      },
      {
        question: "Over a 10-year horizon, what force overwhelmingly drives a company's stock price?",
        options: [
          "Daily social media rumours",
          "Sustainable earnings growth and return on capital",
          "Whether the share price is under ₹100",
          "Number of market holidays",
        ],
        correctIndex: 1,
        explanation: "While sentiment drives day-to-day swings, real earnings growth and cash-flow generation anchor long-term stock returns.",
      },
    ],
  },

  {
    id: "ch-m1-07-indices",
    moduleId: MOD_ID,
    slug: "stock-market-indices-nifty-sensex",
    chapterNumber: 7,
    title: "Stock Market Indices: Nifty 50 & Sensex",
    summary:
      "Understand India's benchmark indices via a city traffic analogy, free-float weighting math (worked 4-stock example), and real investor uses.",
    readTimeMinutes: 10,
    status: "published",
    sortOrder: 70,
    contentHtml: `<p>Imagine a friend calls you at 6:00 PM and asks: <em>"Hey, how was city traffic today?"</em></p>

<p>You wouldn't read out a list of 14,000 individual lanes and side-streets! Instead, you'd glance at <strong>two or three major junctions</strong> — say Silk Board in Bengaluru, Dadar TT in Mumbai, or ITO in Delhi — and instantly summarize: <em>"Pretty smooth today"</em> or <em>"Total jam!"</em></p>

<p>Stock market indices work the exact same way. With thousands of companies listed across NSE and BSE, checking every single ticker just to judge India's economic mood would be impossible. So exchanges track a curated basket of flagship companies — turning their combined movement into one instant pulse check: <strong>Nifty 50</strong> and <strong>Sensex</strong>.</p>

<h2>7.1 — India's Most-Watched Stock Indices</h2>

<table>
  <thead>
    <tr>
      <th>Index</th>
      <th>Exchange</th>
      <th>Stocks</th>
      <th>What It Measures</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>Nifty 50</strong></td><td>NSE</td><td>50</td><td>India's flagship benchmark — 50 largest, most liquid companies across ~13–14 sectors</td></tr>
    <tr><td><strong>BSE Sensex</strong></td><td>BSE</td><td>30</td><td>India's oldest equity benchmark (base year 1978–79 = 100)</td></tr>
    <tr><td><strong>Nifty Next 50</strong></td><td>NSE</td><td>50</td><td>The 50 rising large-caps ranked immediately after Nifty 50</td></tr>
    <tr><td><strong>Nifty Midcap 150</strong></td><td>NSE</td><td>150</td><td>Growing mid-sized Indian businesses (ranks 101–250 by market cap)</td></tr>
    <tr><td><strong>Nifty Smallcap 250</strong></td><td>NSE</td><td>250</td><td>Higher-volatility smaller firms (ranks 251–500)</td></tr>
    <tr><td><strong>Bank Nifty</strong></td><td>NSE</td><td>12</td><td>Leading private and public-sector Indian banks</td></tr>
    <tr><td><strong>Nifty IT</strong></td><td>NSE</td><td>10</td><td>Major Indian software &amp; digital services exporters</td></tr>
    <tr><td><strong>Nifty Pharma / FMCG / Auto</strong></td><td>NSE</td><td>15–20</td><td>Sector-specific health checks for healthcare, staples, and vehicles</td></tr>
  </tbody>
</table>

<h2>7.2 — Why Don't All 50 Stocks Count Equally? (Free-Float Weighting)</h2>

<p>Beginners often assume each of the 50 stocks in Nifty 50 carries an exact 2% weight. <strong>Not true!</strong> A giant bank worth ₹12 lakh crore impacts the Indian economy far more than a smaller company worth ₹1 lakh crore.</p>

<p>Yet exchanges add one clever twist: they don't weight companies by <em>total</em> market cap — they weight them by <strong>Free-Float Market Capitalization</strong>. That counts <em>only the shares genuinely available for everyday investors to buy and sell on the exchange</em>, excluding locked-in promoter, government, and strategic stakes.</p>

[[visual:index-weighting]]

<h2>7.3 — Worked Example: Build Your Own 4-Stock Mini Index!</h2>

<p>Watch how free-float math works in real life with four fictional companies forming a brand-new index starting at a base level of <strong>20,000 points</strong>:</p>

<table>
  <thead>
    <tr>
      <th>Company</th>
      <th>Price</th>
      <th>Total Shares (Cr)</th>
      <th>Full Mkt Cap (₹ Cr)</th>
      <th>Public Free-Float</th>
      <th>Free-Float Mkt Cap (₹ Cr)</th>
      <th>Index Weight</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>Atlas Bank</strong></td><td>₹1,000</td><td>500</td><td>5,00,000</td><td>70%</td><td>3,50,000</td><td><strong>40.70%</strong></td></tr>
    <tr><td><strong>Nova Tech</strong></td><td>₹2,000</td><td>200</td><td>4,00,000</td><td>50%</td><td>2,00,000</td><td><strong>23.26%</strong></td></tr>
    <tr><td><strong>Crest Oil</strong></td><td>₹500</td><td>1,000</td><td>5,00,000</td><td>30%</td><td>1,50,000</td><td><strong>17.44%</strong></td></tr>
    <tr><td><strong>Veda Pharma</strong></td><td>₹800</td><td>250</td><td>2,00,000</td><td>80%</td><td>1,60,000</td><td><strong>18.60%</strong></td></tr>
    <tr><td><strong>Total</strong></td><td>—</td><td>—</td><td><strong>16,00,000</strong></td><td>—</td><td><strong>8,60,000</strong></td><td><strong>100.00%</strong></td></tr>
  </tbody>
</table>

<p><strong>Spot the brilliant insight hidden in that table!</strong></p>
<ul>
  <li><strong>Crest Oil</strong> is worth ₹5,00,000 Cr total — <strong>2.5× larger</strong> than Veda Pharma (₹2,00,000 Cr)!</li>
  <li>Yet because 70% of Crest Oil is locked by promoters (only 30% free-float), <strong>Veda Pharma actually carries a BIGGER weight (18.60% vs 17.44%) inside the index!</strong></li>
  <li><strong>Now test a live move:</strong> If <strong>Atlas Bank jumps +10%</strong> tomorrow (adding ₹35,000 Cr to free-float) while the other three stay flat, total free-float rises from ₹8,60,000 Cr → ₹8,95,000 Cr. The index instantly rises: <code>20,000 × (8,95,000 ÷ 8,60,000) = 20,814.0 points</code> (+814 pts, or <strong>+4.07%</strong> — exactly Atlas Bank's 40.70% weight × 10%!).</li>
</ul>

<div class="ir-callout">
  <strong>Self-Healing Property — Rebalancing Twice a Year:</strong>
  Every six months (March &amp; September), Nifty 50 reviews its lineup. Struggling companies that shrink out of eligibility are replaced quietly by stronger, more liquid rising leaders — one huge reason long-term index funds have historically beaten most active pickers!
</div>

<h2>7.4 — Four Practical Ways You'll Actually Use Indices</h2>

<ol>
  <li><strong>Information &amp; Sentiment Gauge:</strong> Instantly see whether India's broad equity mood is upbeat, flat, or under pressure.</li>
  <li><strong>Performance Benchmarking:</strong> If your stock-picking portfolio gained +11% last year while Nifty 50 jumped +18%, picking individual stocks actually cost you 7%!</li>
  <li><strong>Low-Cost Passive Investing:</strong> Nifty 50 <strong>Index Funds</strong> and <strong>ETFs</strong> let beginners own India's top 50 businesses in one click with rock-bottom expense ratios (often 0.05%–0.20%).</li>
  <li><strong>Hedging &amp; Derivatives Trading:</strong> Institutions protect large equity portfolios against sudden crashes using Nifty 50 and Bank Nifty Futures &amp; Options (covered in Modules 8–10).</li>
</ol>

<p><strong>Coming Up in Chapter 8:</strong> We wrap up the market basics with your plain-English jargon decoder — <strong>plus</strong> a fun, crystal-clear story explaining how traders actually profit when a stock <em>falls</em> (<strong>Short Selling!</strong>).</p>`,
    keyTakeaways: [
      "Nifty 50 tracks 50 top liquid NSE stocks; Sensex tracks 30 flagship BSE stocks.",
      "Both use free-float market capitalization — excluding locked promoter, government, and strategic stakes.",
      "Indices rebalance semi-annually, automatically replacing weakening laggards with stronger rising leaders.",
      "Use indices to gauge sentiment, benchmark your returns, invest passively via Index Funds/ETFs, or hedge portfolios.",
    ],
    quiz: [
      {
        question: "Which shares are excluded when calculating a stock's free-float market capitalization?",
        options: [
          "Shares held by everyday retail investors",
          "Promoter, government, and locked-in strategic holdings",
          "Shares held by Indian mutual funds",
          "Shares traded during morning sessions",
        ],
        correctIndex: 1,
        explanation: "Free-float includes only shares readily available for public trading, excluding promoter, government, and locked-in holdings.",
      },
      {
        question: "Company X has a 40% weight in an index. If Company X jumps +10% while all other stocks are flat, how much does the index move?",
        options: ["+10.0%", "+4.0%", "+0.4%", "+40.0%"],
        correctIndex: 1,
        explanation: "Index impact = Weight × Stock move = 40% × 10% = +4.0%.",
      },
      {
        question: "How many constituent stocks make up the BSE Sensex?",
        options: ["12", "30", "50", "100"],
        correctIndex: 1,
        explanation: "The BSE Sensex consists of 30 flagship companies listed on the Bombay Stock Exchange.",
      },
    ],
  },

  {
    id: "ch-m1-08-glossary",
    moduleId: MOD_ID,
    slug: "essential-stock-market-glossary",
    chapterNumber: 8,
    title: "Essential Stock Market Glossary & Short Selling",
    summary:
      "Master Bull/Bear, Long vs Short (with intraday P&L tables!), OHLC, Volume, Liquidity, Circuit Limits, and India's 4 market segments.",
    readTimeMinutes: 10,
    status: "published",
    sortOrder: 80,
    contentHtml: `<p>Read any financial newspaper or open any broker app and you'll bump straight into shorthand: <em>"Bulls pushed Nifty past resistance on strong volume while traders shorted IT stocks intraday ahead of earnings."</em></p>

<p>Don't let jargon slow you down. Every single term below is surprisingly simple once you connect it to a real example — starting with the one concept that puzzles beginners the most: <strong>how can you possibly sell a stock you don't even own?</strong></p>

<h2>8.1 — Story Time: How Short Selling Actually Works!</h2>

<p>Imagine Aarav spots a shiny laptop selling online for <strong>₹50,000</strong> today — and hears from three dealers that a brand-new version launches next week, which will crash the old model's price to <strong>₹42,000</strong>.</p>

<p>Aarav doesn't own the laptop yet. Yet his friend Vikram already owns one sitting unused in a box. Aarav asks: <em>"Bro, lend me your laptop for 24 hours. I'll return an identical boxed laptop tomorrow."</em></p>

<ol>
  <li>Aarav immediately sells the borrowed laptop to a buyer for <strong>₹50,000 cash</strong>.</li>
  <li>The price drops as expected to <strong>₹42,000</strong>.</li>
  <li>Aarav buys back a brand-new identical laptop for <strong>₹42,000</strong> and hands it right back to Vikram.</li>
  <li><strong>Result:</strong> Aarav pockets <strong>₹8,000 profit</strong> — by <em>selling high FIRST, then buying back low SECOND</em>!</li>
</ol>

<p>That exact reversal is called <strong>Short Selling (Going Short)</strong>. You don't even need to call a friend — your broker handles it automatically inside intraday cash trades.</p>

[[visual:ch8-long-vs-short]]

<h3>Exact P&amp;L Walkthrough (100 Shares @ ₹1,000)</h3>

<table>
  <thead>
    <tr>
      <th>Trade Direction</th>
      <th>Entry (First Leg)</th>
      <th>Exit (Square-Off)</th>
      <th>Net P&amp;L (Before Charges)</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>Long (Win)</strong></td><td>Buy 100 @ ₹1,000</td><td>Sell 100 @ ₹1,080</td><td style="color:#047857"><strong>+₹8,000</strong></td></tr>
    <tr><td><strong>Long (Loss)</strong></td><td>Buy 100 @ ₹1,000</td><td>Sell 100 @ ₹950</td><td style="color:#b91c1c"><strong>−₹5,000</strong></td></tr>
    <tr><td><strong>Short (Win)</strong></td><td>Sell 100 @ ₹1,000</td><td>Buy back 100 @ ₹920</td><td style="color:#047857"><strong>+₹8,000</strong></td></tr>
    <tr><td><strong>Short (Loss / Squeeze)</strong></td><td>Sell 100 @ ₹1,000</td><td>Buy back 100 @ ₹1,120</td><td style="color:#b91c1c"><strong>−₹12,000</strong></td></tr>
  </tbody>
</table>

<div class="ir-callout">
  <strong>Critical India Rule (2026) — Shorting Risk &amp; Intraday Deadline:</strong>
  In India's cash equity segment, retail traders can short sell <strong>only intraday (MIS)</strong> — meaning you MUST buy back before ~3:15–3:20 PM IST (or your broker auto-squares off). Failing to close a short sale can trigger a painful <strong>short-delivery auction penalty</strong>! Also notice the math asymmetry: a stock can fall at most to ₹0 (capping Long losses), yet it can theoretically skyrocket wildly (creating steep unlimited Short losses — always use a stop-loss!).
</div>

<h2>8.2 — Your Plain-English Market Glossary</h2>

<table>
  <thead>
    <tr>
      <th>Term</th>
      <th>Plain-English Meaning</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>Bull Market</strong></td><td>Sustained stretch of rising prices and optimistic sentiment (typically +20% or more off lows).</td></tr>
    <tr><td><strong>Bear Market</strong></td><td>Sustained downturn with falling prices and pessimism (typically −20% or more from peaks).</td></tr>
    <tr><td><strong>Trend</strong></td><td>Overall price direction over a period — Uptrend (higher highs), Downtrend (lower lows), or Sideways.</td></tr>
    <tr><td><strong>Square Off</strong></td><td>Closing an open trade by taking the opposite action (selling a Long or buying back a Short).</td></tr>
    <tr><td><strong>Market Cap</strong></td><td>Total company value = Share Price × Total Outstanding Shares. Measures true size, NOT share price!</td></tr>
    <tr><td><strong>OHLC</strong></td><td><strong>Open, High, Low, Close</strong> — the four key price prints recorded during any trading session or candle.</td></tr>
    <tr><td><strong>Volume</strong></td><td>Total shares traded during a period. Heavy volume confirms strong conviction behind a breakout or drop.</td></tr>
    <tr><td><strong>Liquidity</strong></td><td>How effortlessly you can buy or sell near the live price without pushing the price against yourself.</td></tr>
    <tr><td><strong>Bid–Ask Spread</strong></td><td>Gap between highest buyer offer (Bid) and lowest seller demand (Ask). Narrower = cheaper &amp; more liquid.</td></tr>
    <tr><td><strong>Circuit Limit</strong></td><td>Daily exchange price band (e.g., 5%, 10%, 20% on stocks; 10/15/20% on Nifty) to pause extreme panic swings.</td></tr>
    <tr><td><strong>52-Week High / Low</strong></td><td>Highest and lowest traded prices of a stock over the past year (52 weeks).</td></tr>
    <tr><td><strong>Blue-Chip Stock</strong></td><td>Financially rock-solid, market-leading large-cap company with reliable multi-year earnings history.</td></tr>
    <tr><td><strong>Face Value</strong></td><td>Original nominal book value of one share on incorporation (often ₹1, ₹2, ₹5, or ₹10) — used for dividends &amp; splits.</td></tr>
    <tr><td><strong>Volatility</strong></td><td>Speed and size of price swings. High volatility = wider daily jumps up and down.</td></tr>
  </tbody>
</table>

<h2>8.3 — Going Deeper: India's 4 Market Segments &amp; Market-Cap Buckets</h2>

<p>When you open a full broker account, you aren't just looking at one market — there are four distinct segments under regulated Indian exchanges:</p>

<ul>
  <li><strong>Capital Market / Cash Equity (CM):</strong> Everyday buying and selling of listed shares, ETFs, and REITs for long-term delivery or intraday trades.</li>
  <li><strong>Equity Derivatives (F&amp;O):</strong> Futures &amp; Options contracts linked to stocks and indices like Nifty 50 (covered in Modules 8–10).</li>
  <li><strong>Currency Derivatives (CDS):</strong> Contracts tracking exchange rates such as USD/INR, EUR/INR, GBP/INR, and JPY/INR.</li>
  <li><strong>Commodities (MCX / NCDEX):</strong> Futures &amp; options on gold, silver, crude oil, natural gas, copper, and agricultural goods (Module 11).</li>
</ul>

<p><strong>SEBI's Market-Cap Buckets in India:</strong> <strong>Large-Cap</strong> = Ranks 1–100 · <strong>Mid-Cap</strong> = Ranks 101–250 · <strong>Small-Cap</strong> = Rank 251 onward (reviewed every 6 months by AMFI).</p>

<p><strong>Coming Up in Chapter 9:</strong> Theory is great — now let's open the actual screen! In Chapter 9, we walk step by step through a live <strong>Trading Terminal</strong>: Marketwatch, 2FA login, CNC vs MIS, Market/Limit/SL trigger order math, Order Book, Trade Book, and a 5-depth bid/ask view.</p>`,
    keyTakeaways: [
      "Bull/Bear describe broad market direction; Going Long/Short describe individual trade direction.",
      "Short selling reverses trade order (Sell high first, Buy back lower second) and is allowed strictly intraday in India's cash market.",
      "OHLC captures the four key price prints of any session; Volume confirms conviction behind price moves.",
      "Market Cap (Share Price × Total Shares) measures true company size — never judge 'cheapness' by share price alone.",
      "Narrow bid–ask spreads signal healthy liquidity and lower hidden trading costs.",
    ],
    quiz: [
      {
        question: "A trader shorts 100 shares at ₹1,000 intraday and buys them back at ₹920 before market close. What is the gross profit (before charges)?",
        options: ["−₹8,000", "₹0", "+₹8,000", "+₹92,000"],
        correctIndex: 2,
        explanation: "Short selling profits when price falls: Sell ₹1,000 − Buy back ₹920 = ₹80 × 100 = +₹8,000 profit.",
      },
      {
        question: "Stock A trades at ₹500 with 10 crore shares; Stock B trades at ₹5,000 with 50 lakh shares. Which company is bigger by Market Cap?",
        options: [
          "Stock A (₹5,000 Cr vs ₹2,500 Cr)",
          "Stock B (₹5,000 Cr vs ₹2,500 Cr)",
          "Both are equal",
          "Cannot be determined",
        ],
        correctIndex: 0,
        explanation: "Market Cap = Price × Shares. Stock A = ₹500 × 10 Cr = ₹5,000 Cr — double Stock B's ₹2,500 Cr despite a lower share price.",
      },
      {
        question: "In India's cash equity market, what happens if a retail trader forgets to buy back an intraday (MIS) short position before closing?",
        options: [
          "Nothing — it stays open freely forever",
          "The broker auto-squares off before 3:30 PM, or short-delivery auction penalties can apply",
          "It converts into a bank fixed deposit",
          "SEBI doubles the profit automatically",
        ],
        correctIndex: 1,
        explanation: "Overnight shorting in cash equities is not permitted for retail traders; brokers auto-square off intraday shorts ~3:15–3:20 PM IST to avoid auction penalties.",
      },
    ],
  },
];
