import type { FaqItem } from "@/components/FaqAccordion";

export type CalculatorSlug =
  | "nps"
  | "epf"
  | "eps"
  | "ppf"
  | "sip"
  | "step-up-sip"
  | "lumpsum"
  | "swp"
  | "fd"
  | "emi";

export type CalculatorCategory =
  | "Retirement & Pension"
  | "Investment"
  | "Fixed Income & Loans";

export interface CalculatorGuide {
  slug: CalculatorSlug;
  category: CalculatorCategory;
  shortLabel: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  icon:
    | "shield"
    | "briefcase"
    | "clock"
    | "trending"
    | "stairs"
    | "coins"
    | "withdraw"
    | "landmark"
    | "calculator";
  intro: string;
  whatIsHeading: string;
  whatIsParagraphs: string[];
  whyHeading: string;
  benefits: string[];
  comparisonHeading: string;
  comparisonIntro: string;
  comparisonPoints: string[];
  howToSteps: string[];
  formulaHeading: string;
  formulaIntro: string;
  formulaDisplay: string;
  formulaVars: Array<{ symbol: string; meaning: string }>;
  exampleTitle: string;
  exampleIntro: string;
  exampleSteps: string[];
  exampleResult: string;
  realityHeading: string;
  realityBody: string;
  taxHeading: string;
  taxPoints: string[];
  faqs: FaqItem[];
}

export const CALCULATOR_CATEGORIES: CalculatorCategory[] = [
  "Retirement & Pension",
  "Investment",
  "Fixed Income & Loans",
];

export const CALCULATORS: CalculatorGuide[] = [
  {
    slug: "nps",
    category: "Retirement & Pension",
    shortLabel: "National Pension Scheme (NPS)",
    title: "NPS calculator",
    metaTitle: "NPS Calculator — National Pension System Corpus & Monthly Pension",
    metaDescription:
      "Calculate your NPS retirement corpus, tax-free lump sum withdrawal (up to 60%), mandatory annuity corpus (40%+), and estimated monthly pension.",
    icon: "shield",
    intro:
      "Estimate your National Pension System retirement corpus, tax-free lump sum payout, and expected monthly pension.",
    whatIsHeading: "What is the National Pension System (NPS)?",
    whatIsParagraphs: [
      "The National Pension System (NPS) is a government-backed, market-linked retirement savings scheme regulated by the Pension Fund Regulatory and Development Authority (PFRDA). Any Indian citizen between 18 and 70 years of age can open a Tier I pension account to build a long-term retirement corpus.",
      "Contributions are invested across equity (E), corporate bonds (C), government securities (G), and alternative assets (A) through either Active Choice or Auto Choice lifecycle funds. Because fund management charges are among the lowest in India, NPS suits long-horizon retirement compounding.",
    ],
    whyHeading: "Why investors use NPS for retirement planning:",
    benefits: [
      "Disciplined long-term compounding locked until age 60, helping prevent premature spending of retirement savings.",
      "Flexible asset allocation with up to 75% equity exposure in Active Choice for younger subscribers.",
      "Very low fund management fees compared with actively managed mutual funds.",
      "Extra ₹50,000 tax deduction under Section 80CCD(1B) under the Old Tax Regime, and employer contribution benefits under Section 80CCD(2) in both regimes.",
    ],
    comparisonHeading: "NPS lump sum vs annuity — how withdrawal works at age 60",
    comparisonIntro:
      "Unlike a pure mutual fund where you can withdraw everything at once, NPS splits your retirement corpus into two portions at maturity:",
    comparisonPoints: [
      "Up to 60% of the total corpus can be withdrawn as a tax-free lump sum (or taken systematically through a Systematic Lump Sum Withdrawal up to age 75).",
      "At least 40% of the corpus must be used to buy an annuity plan from an IRDAI-regulated insurer, which pays out a regular pension.",
      "If your total NPS corpus at retirement is ₹5 lakh or less, PFRDA permits 100% lump sum withdrawal without purchasing an annuity.",
    ],
    howToSteps: [
      "Enter your monthly NPS contribution amount using the text box or slider.",
      "Set your current age — the calculator automatically computes years remaining until age 60.",
      "Choose a realistic expected annual return (historically, balanced NPS portfolios are often modeled around 9%–11% p.a.).",
      "Adjust the annuity allocation percentage (minimum 40%) and expected annuity interest rate (typically 5.5%–7% p.a.) to estimate your monthly pension.",
    ],
    formulaHeading: "How is NPS maturity corpus calculated?",
    formulaIntro:
      "NPS returns compound continuously through market-linked NAV growth. For planning purposes, the standard monthly compounding future value formula is used:",
    formulaDisplay: "FV = P × [((1 + r)ⁿ − 1) ÷ r] × (1 + r)",
    formulaVars: [
      { symbol: "FV", meaning: "Estimated total NPS corpus at age 60" },
      { symbol: "P", meaning: "Monthly NPS contribution" },
      { symbol: "r", meaning: "Monthly rate of return (Annual Return ÷ 12 ÷ 100)" },
      { symbol: "n", meaning: "Total number of monthly contributions (Years to 60 × 12)" },
    ],
    exampleTitle: "Example (NPS Tier I at 10% p.a.)",
    exampleIntro:
      "Suppose a 30-year-old invests ₹10,000 per month into NPS until age 60 (30 years) with an expected return of 10% p.a., choosing 40% annuity at 6% p.a.:",
    exampleSteps: [
      "Total invested over 360 months: ₹10,000 × 360 = ₹36,00,000",
      "Monthly rate r = 10% ÷ 12 = 0.008333",
      "Estimated corpus at age 60 (FV) ≈ ₹2,27,93,253",
      "60% tax-free lump sum: ₹1,36,75,952",
      "40% annuity purchase: ₹91,17,301 → Est. monthly pension at 6% p.a. ≈ ₹45,587",
    ],
    exampleResult: "Estimated Corpus: ₹2,27,93,253 | Est. Monthly Pension: ₹45,587",
    realityHeading: "Why actual NPS returns may differ from projections",
    realityBody:
      "NPS Tier I is a market-linked product without a fixed guaranteed return. Actual returns fluctuate based on your chosen Equity/Bond mix, fund manager performance, market cycles, and annuity rates prevailing at the time you turn 60. This calculator also displays nominal rupees — factor in inflation when planning retirement spending.",
    taxHeading: "NPS taxation & 2026 rules",
    taxPoints: [
      "Old Tax Regime: Contributions qualify up to ₹1.5 lakh under 80CCD(1) (inside the 80C cap) plus an additional ₹50,000 under 80CCD(1B).",
      "New Tax Regime: Individual contributions do not get 80CCD(1B), but employer contributions up to 14% of Basic + DA qualify for deduction under Section 80CCD(2).",
      "Maturity: The 60% lump sum withdrawal is tax-exempt under current rules; the monthly pension received from the annuity is taxed at your applicable income tax slab.",
    ],
    faqs: [
      {
        question: "What is the minimum annual contribution to keep an NPS Tier I account active?",
        answer:
          "You need to contribute at least ₹1,000 per financial year in an NPS Tier I account (minimum ₹500 per transaction) to keep it active and avoid a freeze penalty.",
      },
      {
        question: "Can I withdraw 100% of my NPS corpus at age 60?",
        answer:
          "Normally you can withdraw up to 60% as a lump sum and must invest at least 40% in an annuity. However, if your total corpus is ₹5 lakh or less at retirement, you are allowed to withdraw 100%.",
      },
      {
        question: "What is the difference between NPS Tier I and Tier II?",
        answer:
          "Tier I is the mandatory retirement account with lock-in until 60 and tax benefits. Tier II is a voluntary, flexible account with no lock-in (except for government employees claiming tax benefit) and can be withdrawn anytime.",
      },
      {
        question: "Can I change my NPS pension fund manager or asset allocation?",
        answer:
          "Yes. PFRDA allows subscribers to change their asset allocation multiple times a year and switch their pension fund manager once per financial year.",
      },
      {
        question: "Is the monthly NPS pension tax-free?",
        answer:
          "No. While purchasing the annuity with 40% of the corpus is not taxed at retirement, the regular monthly pension paid by the annuity provider is taxable as income at your slab rate.",
      },
      {
        question: "Does this NPS calculator account for inflation?",
        answer:
          "No. The output is in nominal future rupees. To see approximate real purchasing power, subtract expected long-term inflation (for example, 5%–6%) from your expected annual return rate.",
      },
      {
        question: "Can I partially withdraw money from NPS before age 60?",
        answer:
          "Yes. After completing 3 years in NPS Tier I, you can withdraw up to 25% of your own contributions (not employer share or gains) up to 3 times for specific needs such as children's education, marriage, house purchase, or critical illness.",
      },
      {
        question: "What happens if I want to exit NPS early before turning 60?",
        answer:
          "After 5 years of membership, premature exit requires using at least 80% of the corpus to buy an annuity, leaving only 20% as a lump sum. If total corpus is ₹2.5 lakh or less, 100% lump sum withdrawal is permitted.",
      },
      {
        question: "Which asset allocation choice is better: Active Choice or Auto Choice?",
        answer:
          "Active Choice lets you manually split equity (up to 75%), corporate bonds, and government securities based on your comfort. Auto Choice automatically shifts money from equity into safer bonds as you get older, which suits hands-off investors.",
      },
      {
        question: "Can NRIs invest in NPS?",
        answer:
          "Yes. Non-Resident Indians (NRIs) between 18 and 70 years of age can open and contribute to an NPS Tier I account via NRE or NRO bank accounts, subject to FEMA guidelines. OCIs are also eligible to join NPS.",
      },
    ],
  },
  {
    slug: "epf",
    category: "Retirement & Pension",
    shortLabel: "EPF Calculator",
    title: "EPF calculator",
    metaTitle: "EPF Calculator — PF Balance, Interest & Retirement Corpus",
    metaDescription:
      "Calculate your Employees' Provident Fund (EPF) maturity amount with annual salary hikes, 8.25% interest rate, and automatic EPS-95 employer split.",
    icon: "briefcase",
    intro:
      "Estimate your EPF balance at retirement including annual salary increments, employee contributions, employer EPF share, and compound interest.",
    whatIsHeading: "What is Employees' Provident Fund (EPF)?",
    whatIsParagraphs: [
      "The Employees' Provident Fund (EPF) is India's largest mandatory retirement savings scheme for salaried employees working in establishments with 20 or more workers, managed by the Employees' Provident Fund Organisation (EPFO).",
      "Every month, both you and your employer contribute 12% of your Basic Salary plus Dearness Allowance (DA). Your entire 12% goes directly into your EPF account, while the employer's 12% is split between the Employees' Pension Scheme (EPS-95) and EPF.",
    ],
    whyHeading: "Key advantages of EPF for salaried professionals:",
    benefits: [
      "Sovereign-backed stability with annual interest rates declared by EPFO (8.25% p.a. benchmark used by default, editable anytime).",
      "Automatic payroll deduction encourages steady retirement saving alongside employer matching.",
      "Tax-free interest and tax-exempt withdrawal after 5 years of continuous service (subject to statutory employee contribution thresholds).",
      "Portability through a single Universal Account Number (UAN) when changing jobs.",
    ],
    comparisonHeading: "How the employer's 12% contribution is split",
    comparisonIntro:
      "Many employees assume the full 24% (12% + 12%) goes into their EPF passbook. Under standard EPFO rules, here is how a monthly contribution is divided:",
    comparisonPoints: [
      "Employee contribution (12% of Basic + DA): 100% goes straight to your EPF balance.",
      "Employer EPS share (8.33% capped at ₹15,000 wage ceiling): Up to ₹1,250 per month goes to EPS-95 (the pension pool — does not earn EPF interest).",
      "Employer EPF share (remaining balance): 12% of Basic + DA minus the ₹1,250 EPS contribution goes into your EPF account (e.g., on ₹45,000 Basic, ₹5,400 − ₹1,250 = ₹4,150/month).",
    ],
    howToSteps: [
      "Enter your current monthly Basic salary plus Dearness Allowance (DA).",
      "Set your current age — retirement is calculated at age 58.",
      "Enter your existing EPF balance from your latest EPFO passbook (or leave at ₹0 if starting fresh).",
      "Set your expected annual salary increment percentage and EPF interest rate (default 8.25% p.a.).",
    ],
    formulaHeading: "How is EPF maturity value calculated?",
    formulaIntro:
      "EPFO computes interest monthly on the running balance and credits it annually at the end of each financial year. This calculator models each year using:",
    formulaDisplay: "Closing Balance = (Opening + Employee EPF + Employer EPF) × (1 + R)",
    formulaVars: [
      { symbol: "Employee EPF", meaning: "12% of monthly Basic + DA × 12" },
      { symbol: "Employer EPS", meaning: "min(Basic + DA, ₹15,000) × 8.33% (capped at ₹1,250/mo)" },
      { symbol: "Employer EPF", meaning: "(12% of Basic + DA) − Employer EPS" },
      { symbol: "R", meaning: "Annual EPF interest rate declared by EPFO (e.g., 0.0825)" },
    ],
    exampleTitle: "Example (Year 1 calculation on ₹45,000 Basic + DA)",
    exampleIntro:
      "For an employee earning ₹45,000 Basic + DA with ₹2,50,000 opening balance at 8.25% annual EPF interest:",
    exampleSteps: [
      "Monthly employee contribution: 12% × ₹45,000 = ₹5,400 (₹64,800/year)",
      "Monthly EPS diversion: 8.33% × ₹15,000 = ₹1,250",
      "Monthly employer EPF share: ₹5,400 − ₹1,250 = ₹4,150 (₹49,800/year)",
      "Total yearly addition = ₹64,800 + ₹49,800 = ₹1,14,600",
      "End-of-year compounded balance = (₹2,50,000 + ₹1,14,600) × 1.0825 ≈ ₹3,94,680",
    ],
    exampleResult: "Year 1 Balance: ≈ ₹3,94,680 (grows faster each year with salary hikes)",
    realityHeading: "Why your EPFO passbook may differ slightly",
    realityBody:
      "EPFO actually accrues interest on each month's progressive closing balance and credits it once a year, whereas this model applies annual compounding on the yearly total for clear year-by-year estimation. Future EPF interest rates are also revised annually by the Central Board of Trustees and approved by the Finance Ministry.",
    taxHeading: "EPF taxation & 2026 rules",
    taxPoints: [
      "Annual employee contributions up to ₹2.5 lakh earn tax-free interest (limit is ₹5 lakh where the employer makes no contribution).",
      "Interest earned on employee contributions exceeding ₹2.5 lakh in a financial year is taxed annually as per your income tax slab.",
      "Withdrawals are exempt if you complete 5 years of continuous service; earlier withdrawals may attract TDS (exceptions apply for medical or involuntary layoffs).",
      "Old Tax Regime: Employee EPF contributions up to ₹1.5 lakh qualify under Section 80C.",
    ],
    faqs: [
      {
        question: "Why is my employer's EPF credit lower than my 12% deduction?",
        answer:
          "Because 8.33% of your Basic salary (capped at ₹1,250/month on the ₹15,000 wage ceiling) is diverted to EPS-95 pension fund. Only the remaining amount enters your EPF account.",
      },
      {
        question: "Is the EPS contribution included in my EPF passbook balance?",
        answer:
          "No. EPS appears in a separate 'Pension Contribution' column in your EPFO passbook, earns no interest, and is paid out as a monthly pension after retirement if you complete 10 years of eligible service.",
      },
      {
        question: "What if I joined employment after September 1, 2014 with Basic salary above ₹15,000?",
        answer:
          "New entrants joining on or after September 1, 2014 with monthly Basic + DA above ₹15,000 are not eligible for EPS-95 membership. In such cases, the entire 12% employer contribution goes directly into EPF.",
      },
      {
        question: "Can I contribute more than 12% to EPF?",
        answer:
          "Yes, through Voluntary Provident Fund (VPF). VPF earns the same interest rate as EPF, though combined employee EPF + VPF contributions above ₹2.5 lakh/year have taxable interest.",
      },
      {
        question: "What is the current EPF interest rate used in this calculator?",
        answer:
          "The calculator defaults to 8.25% p.a. and lets you change the rate freely to test conservative or higher-rate scenarios.",
      },
      {
        question: "Does EPF continue earning interest if I leave my job?",
        answer:
          "Yes, EPF accounts continue earning interest until you reach retirement age (58), even without fresh contributions, though interest earned after leaving employment becomes taxable.",
      },
      {
        question: "Can I withdraw my EPF before completing 5 years of service?",
        answer:
          "Partial advances are allowed for specific reasons like medical emergencies, home purchase, marriage, or education. Full withdrawal before 5 years of continuous service attracts TDS (10% with PAN if withdrawal exceeds ₹50,000) and reverses prior 80C tax deductions.",
      },
      {
        question: "How do I transfer my old EPF account when switching jobs?",
        answer:
          "Log in to the EPFO Unified Member Portal using your Universal Account Number (UAN), ensure Aadhaar and bank KYC are approved, and submit an online 'One Member – One EPF Account' transfer request to merge your previous balance seamlessly.",
      },
      {
        question: "Is EPF better than PPF or NPS?",
        answer:
          "EPF offers stable, predictable debt compounding with employer matching and suits conservative retirement savings. PPF works well for non-salaried savers (15-year lock-in, ₹1.5L/year cap), while NPS adds market-linked equity growth for higher long-term upside.",
      },
      {
        question: "What happens if my salary rises above ₹15,000 after joining?",
        answer:
          "If you were already an EPF/EPS member before crossing ₹15,000, your membership continues. Your employer typically continues capping EPS diversion at ₹1,250/month while routing the rest of the 12% employer contribution into EPF.",
      },
    ],
  },
  {
    slug: "eps",
    category: "Retirement & Pension",
    shortLabel: "EPS-95 Pension",
    title: "EPS-95 pension calculator",
    metaTitle: "EPS-95 Pension Calculator — EPFO Monthly Pension Formula",
    metaDescription:
      "Calculate your estimated EPFO EPS-95 monthly pension using the official (Pensionable Salary × Pensionable Service) ÷ 70 formula with early-retirement adjustment.",
    icon: "clock",
    intro:
      "Estimate your monthly EPFO pension under the Employees' Pension Scheme 1995 using the statutory formula.",
    whatIsHeading: "What is EPS-95 (Employees' Pension Scheme)?",
    whatIsParagraphs: [
      "The Employees' Pension Scheme 1995 (EPS-95) is a defined-benefit pension scheme administered by EPFO. It provides a regular monthly pension after retirement to organized-sector employees who complete at least 10 years of eligible service.",
      "Unlike EPF or NPS where your payout depends on accumulated interest or market returns, EPS-95 pays a predictable monthly pension calculated strictly from your average pensionable salary and total years of pensionable service.",
    ],
    whyHeading: "Important rules governing EPS-95 eligibility:",
    benefits: [
      "Minimum 10 years of eligible service (does not have to be with a single employer if UAN is linked and service is transferred).",
      "Standard pension starts at age 58; reduced early pension is available from age 50 to 57.",
      "Maximum pensionable service counted for calculation is 35 years (including 2 bonus years if you have 20+ years of service).",
      "Statutory minimum monthly pension is currently ₹1,000 per month under government guidelines.",
    ],
    comparisonHeading: "Standard ₹15,000 wage ceiling vs higher-wage pension",
    comparisonIntro:
      "The single biggest factor in EPS-95 is whether your pensionable salary is capped at the statutory wage ceiling:",
    comparisonPoints: [
      "Standard EPS-95 (default): Pensionable salary is capped at ₹15,000 per month (average of the last 60 months). Maximum pension at 35 years of service is (₹15,000 × 35) ÷ 70 = ₹7,500/month.",
      "Higher-wage option (Supreme Court eligible cases): Only employees who were EPS members before September 1, 2014 and validly opted with their employer to contribute on actual wages can use actual Basic + DA.",
      "Early retirement (age 50–57): Starting before age 58 permanently reduces your monthly pension by 4% for each year taken early.",
    ],
    howToSteps: [
      "Keep '₹15,000 cap' enabled for standard EPS-95 membership, or switch to 'Higher wage' if eligible for higher pension.",
      "Enter your average monthly pensionable salary (average of the last 60 months of contributory service).",
      "Select your total years of pensionable service (between 10 and 35 years).",
      "Pick your planned pension start age (50 to 60) to see the impact of early-retirement reduction.",
    ],
    formulaHeading: "Official EPS-95 pension formula",
    formulaIntro:
      "EPFO computes your base monthly pension at age 58 using the statutory formula below:",
    formulaDisplay: "Monthly Pension = (Pensionable Salary × Pensionable Service) ÷ 70",
    formulaVars: [
      { symbol: "Pensionable Salary", meaning: "Average monthly salary of last 60 months (capped at ₹15,000 for standard members)" },
      { symbol: "Pensionable Service", meaning: "Completed years of EPS contribution (max 35 yrs; +2 bonus yrs if service ≥ 20 yrs)" },
      { symbol: "Early Reduction", meaning: "4% compounded reduction per year if pension starts before age 58" },
    ],
    exampleTitle: "Example (25 years of service at ₹15,000 cap)",
    exampleIntro:
      "Suppose an employee retires at age 58 with 25 years of EPS service and average salary capped at ₹15,000/month:",
    exampleSteps: [
      "Since service is 20+ years, add 2 bonus years: 25 + 2 = 27 years",
      "Base monthly pension = (₹15,000 × 27) ÷ 70 = ₹5,786 per month",
      "If started early at age 55 (3 years before 58): ₹5,786 × (0.96)³ ≈ ₹5,119 per month",
      "Annual pension at age 58: ₹5,786 × 12 = ₹69,432 per year",
    ],
    exampleResult: "Age 58 Monthly Pension: ₹5,786 | Early (Age 55): ₹5,119",
    realityHeading: "Why actual EPFO pension orders can vary slightly",
    realityBody:
      "EPFO splits service periods before and after September 1, 2014 (when the wage ceiling rose from ₹6,500 to ₹15,000) using pro-rata rules and also rounds service periods of 6 months or more to the next full year. Non-contributory periods (break in service / unpaid leave) are deducted from pensionable service.",
    taxHeading: "EPS-95 taxation & nominee rules",
    taxPoints: [
      "Monthly EPS-95 pension received after retirement is taxable under 'Income from Salaries' at your applicable income tax slab.",
      "Standard deduction available under salary income applies to regular pension payments as per prevailing tax laws.",
      "If a pensioner passes away, eligible family members (spouse and up to two children under age 25) receive reduced widow/children pension benefits under EPS-95.",
    ],
    faqs: [
      {
        question: "What is the maximum monthly pension under standard EPS-95?",
        answer:
          "Under the ₹15,000 wage ceiling and 35-year maximum service cap, the maximum standard monthly pension is (₹15,000 × 35) ÷ 70 = ₹7,500 per month.",
      },
      {
        question: "When do I get the 2 bonus years in EPS-95?",
        answer:
          "Employees who complete 20 years or more of pensionable service receive 2 additional bonus years added to their service count (still capped at 35 total years).",
      },
      {
        question: "What happens if I work for less than 10 years?",
        answer:
          "With less than 10 years of total service, you are not eligible for a monthly pension. Instead, you can withdraw the EPS amount as a lump sum using Form 10C (or retain a Scheme Certificate if you plan to rejoin work later).",
      },
      {
        question: "How is early EPS pension calculated between age 50 and 57?",
        answer:
          "EPFO reduces your computed base pension by 4% for each year below age 58 (applied on a compounding basis for each year early).",
      },
      {
        question: "Can I draw EPS pension while continuing to work?",
        answer:
          "Yes, once you turn 58, you can apply for superannuation EPS pension even if you continue working, though fresh EPS contributions stop after age 58.",
      },
      {
        question: "Is EPS pension adjusted for inflation every year?",
        answer:
          "No. Unlike government employee pensions that receive Dearness Relief (DR), EPS-95 pensions are fixed nominal amounts without automatic annual inflation increases.",
      },
      {
        question: "Who is eligible to receive family pension under EPS-95?",
        answer:
          "Upon the member's death, the spouse receives widow/widower pension, and up to two children receive children's pension (25% of widow pension each) until age 25. Orphaned children receive higher support under scheme rules.",
      },
      {
        question: "Can I defer my EPS pension beyond age 58 for a higher payout?",
        answer:
          "Yes. Deferring EPS pension by 1 or 2 years (up to age 60) increases your eligible pension by 4% per year deferred (4% at age 59, 8.16% at age 60) under EPFO rules.",
      },
      {
        question: "How do I apply for EPS-95 pension after turning 58?",
        answer:
          "Once your exit date is updated and all previous PF accounts are merged under your UAN, submit Form 10D online through the EPFO Unified Member Portal along with bank details and Aadhaar-linked e-sign verification.",
      },
      {
        question: "What is a Scheme Certificate in EPS-95?",
        answer:
          "If you leave a job with less than 10 years of service and plan to work again, taking a Scheme Certificate instead of withdrawing preserves your service years so they count toward your future monthly pension when added to a new employer's service.",
      },
    ],
  },
  {
    slug: "ppf",
    category: "Retirement & Pension",
    shortLabel: "PPF Calculator",
    title: "PPF calculator",
    metaTitle: "PPF Calculator — Public Provident Fund Maturity & Interest",
    metaDescription:
      "Calculate Public Provident Fund (PPF) maturity value, total interest earned, and year-by-year tax-free compounding over 15 to 50 years at 7.1% p.a.",
    icon: "landmark",
    intro:
      "Estimate your Public Provident Fund maturity corpus, annual tax-free interest, and 15+ year compounding schedule.",
    whatIsHeading: "What is the Public Provident Fund (PPF)?",
    whatIsParagraphs: [
      "The Public Provident Fund (PPF) is a sovereign-backed, long-term savings scheme introduced by the Government of India. Any resident Indian citizen can open a PPF account at a post office or authorized bank with a minimum deposit of ₹500 and a maximum of ₹1,50,000 per financial year.",
      "PPF carries a mandatory 15-year maturity tenure (extendable in 5-year blocks indefinitely) and is one of the few traditional savings products that enjoys EEE (Exempt-Exempt-Exempt) tax status under the Old Tax Regime — contributions, annual interest, and maturity proceeds are completely tax-free.",
    ],
    whyHeading: "Why savers keep PPF in their core portfolio:",
    benefits: [
      "Guaranteed, government-backed returns unaffected by stock market volatility (current benchmark rate: 7.1% p.a.).",
      "Interest earned and final maturity payout are 100% tax-free across both Old and New Tax Regimes.",
      "Up to ₹1,50,000 per year qualifies for Section 80C deduction under the Old Tax Regime.",
      "Protected by law from attachment by creditors under court decree, offering exceptional financial safety.",
    ],
    comparisonHeading: "PPF vs EPF vs NPS — how do they compare?",
    comparisonIntro:
      "All three build long-term retirement wealth in India, each serving a distinct role:",
    comparisonPoints: [
      "PPF: Open to everyone (salaried, self-employed, freelancers), capped at ₹1.5 lakh/year, 15-year lock-in, fixed government-set rate (currently 7.1%), completely tax-free interest and maturity.",
      "EPF: Mandatory for eligible salaried employees, higher return benchmark (8.25% default), employer matching, and tax-free interest up to ₹2.5 lakh annual employee contribution.",
      "NPS: Market-linked equity/debt exposure with potentially higher long-term growth, locked until age 60 (minimum 40% goes toward annuity), plus extra ₹50,000 80CCD(1B) deduction under the Old Regime.",
    ],
    howToSteps: [
      "Enter your planned yearly PPF deposit (between ₹500 and ₹1,50,000 per financial year).",
      "Choose your investment period (minimum 15 years; extend in 5-year blocks up to 50 years to see long-term compounding).",
      "Keep the interest rate at 7.1% p.a. or adjust it to test future rate scenarios.",
      "Inspect the donut split, growth chart, and yearly projection table to see how interest overtakes your deposits over time.",
    ],
    formulaHeading: "How is PPF maturity value calculated?",
    formulaIntro:
      "Assuming your annual contribution is deposited at the start of each financial year (on or before April 5) and compounded annually:",
    formulaDisplay: "FV = P × [((1 + i)ⁿ − 1) ÷ i] × (1 + i)",
    formulaVars: [
      { symbol: "FV", meaning: "Estimated PPF maturity value after n years" },
      { symbol: "P", meaning: "Annual PPF installment (₹500 to ₹1,50,000)" },
      { symbol: "i", meaning: "Annual PPF interest rate (Rate ÷ 100, e.g., 0.071)" },
      { symbol: "n", meaning: "Total tenure in years (minimum 15, extendable in blocks of 5)" },
    ],
    exampleTitle: "Example (₹1,50,000/year at 7.1% p.a. for 15 years)",
    exampleIntro:
      "Investing the maximum allowed ₹1.5 lakh at the beginning of each financial year:",
    exampleSteps: [
      "Total invested over 15 years: ₹1,50,000 × 15 = ₹22,50,000",
      "Annual rate (i): 7.1% = 0.071",
      "Total tax-free interest earned: ₹18,18,209",
      "Maturity value at Year 15: ₹40,68,209",
      "If extended by two 5-year blocks (25 years total): ₹37,50,000 invested → ₹1,03,08,015 tax-free corpus!",
    ],
    exampleResult: "15-Year Maturity: ₹40,68,209 | 25-Year Extended: ₹1,03,08,015",
    realityHeading: "Why actual PPF passbook interest may differ slightly",
    realityBody:
      "The Government of India reviews PPF interest rates every quarter. In addition, interest each month is calculated on the lowest balance between the 5th and the last day of that month — depositing before the 5th of each month (or a single lump sum before April 5 each year) maximizes interest earned.",
    taxHeading: "PPF taxation & 2026 rules",
    taxPoints: [
      "Old Tax Regime: Contributions up to ₹1,50,000 per financial year qualify for deduction under Section 80C.",
      "New Tax Regime: Section 80C deduction is not available, yet PPF interest earned and final maturity payout remain 100% tax-free.",
      "Annual deposit cap applies across your own account plus any minor child's PPF account where you are guardian (combined ₹1.5 lakh/year).",
    ],
    faqs: [
      {
        question: "What is the best date to deposit money into PPF?",
        answer:
          "Deposit before the 5th of the month — or invest the full annual sum between April 1 and April 5 each year. Because PPF calculates monthly interest on the lowest balance between the 5th and month-end, deposits after the 5th miss that month's interest.",
      },
      {
        question: "Can I invest more than ₹1,50,000 in PPF in one financial year?",
        answer:
          "No. Any amount deposited above ₹1,50,000 in a financial year does not earn interest and does not qualify for Section 80C tax deduction.",
      },
      {
        question: "Can I withdraw money from PPF before 15 years?",
        answer:
          "Partial withdrawals are allowed from the 7th financial year onward, up to 50% of the balance at the end of the 4th preceding year or the immediately preceding year (whichever is lower). Full premature closure is allowed only after 5 years for specific cases like serious illness or higher education.",
      },
      {
        question: "Can I take a loan against my PPF account?",
        answer:
          "Yes. You can take a loan from the 3rd financial year up to the 6th financial year, capped at 25% of the balance at the end of the 2nd preceding financial year, at a nominal interest rate above the prevailing PPF rate.",
      },
      {
        question: "What happens when my PPF account matures after 15 years?",
        answer:
          "You have three options: (1) close and withdraw the entire tax-free corpus, (2) extend in 5-year blocks without further contributions while continuing to earn interest, or (3) extend in 5-year blocks with fresh contributions by submitting Form H within 1 year of maturity.",
      },
      {
        question: "How is the 15-year maturity period actually counted?",
        answer:
          "PPF maturity is counted as 15 complete financial years starting from the end of the financial year in which the account was opened — so an account opened anytime in FY 2026-27 matures on April 1, 2042.",
      },
      {
        question: "Can I open more than one PPF account?",
        answer:
          "No. An individual can hold only one active PPF account in their own name. However, a parent can open an additional account on behalf of a minor child (the combined deposit limit remains ₹1.5 lakh per financial year).",
      },
      {
        question: "Is PPF interest taxable under the New Tax Regime?",
        answer:
          "No. Interest earned and maturity proceeds remain completely tax-free under both Old and New Tax Regimes. Only the upfront Section 80C deduction is limited to the Old Tax Regime.",
      },
      {
        question: "Can NRIs open a new PPF account?",
        answer:
          "No, NRIs cannot open new PPF accounts. However, if you opened a PPF account while you were a resident Indian and later became an NRI, you can continue contributing to it until its original 15-year maturity (without extending beyond maturity).",
      },
      {
        question: "What happens if I miss the ₹500 minimum annual deposit?",
        answer:
          "The account becomes inactive/discontinued. To revive it, visit your bank or post office and pay ₹500 minimum deposit for each missed financial year plus a ₹50 penalty per missed year.",
      },
    ],
  },
  {
    slug: "sip",
    category: "Investment",
    shortLabel: "SIP",
    title: "SIP calculator",
    metaTitle: "SIP Calculator — Mutual Fund Systematic Investment Returns",
    metaDescription:
      "Calculate mutual fund SIP returns, total invested amount, estimated wealth gain, and yearly compounding breakdown over 1 to 40 years.",
    icon: "trending",
    intro:
      "Estimate how regular monthly mutual fund SIP contributions can compound over time.",
    whatIsHeading: "What is a Systematic Investment Plan (SIP)?",
    whatIsParagraphs: [
      "A Systematic Investment Plan (SIP) lets you invest a fixed amount into a mutual fund scheme at regular intervals — most commonly monthly. You set the amount and date once, and payments run automatically via e-Mandate (e-NACH) or UPI AutoPay.",
      "Instead of trying to time market highs and lows, SIPs encourage consistent saving habits and benefit from both rupee-cost averaging and long-term compounding.",
    ],
    whyHeading: "Why SIPs work well for most investors:",
    benefits: [
      "Allows you to start building wealth with small, manageable monthly contributions (often as low as ₹500).",
      "Rupee-cost averaging automatically buys more fund units when markets dip and fewer units when prices rise.",
      "Helps smooth emotional decision-making during volatile market periods.",
      "Flexible — you can pause, increase, decrease, or stop your SIP anytime without lock-in (except in ELSS tax-saver funds).",
    ],
    comparisonHeading: "SIP, Step up SIP, and Lumpsum — what is the difference?",
    comparisonIntro:
      "Choosing the right mode depends on how your cash flows arrive and whether your income grows each year:",
    comparisonPoints: [
      "Regular SIP: You invest the same fixed amount every month (for example, ₹10,000/month for 10 years). Simple, predictable, and easy to budget.",
      "Step up SIP: You raise your monthly SIP by a fixed percentage every year (for example, 10% yearly in line with salary appraisals), significantly boosting your final corpus.",
      "Lumpsum: You invest a single one-time amount today (for example, a bonus or inheritance) and let the entire capital compound from day one.",
    ],
    howToSteps: [
      "Enter your monthly SIP amount using the input box or slider.",
      "Choose your investment duration in years (equity SIPs generally suit horizons of 5–7+ years).",
      "Enter a realistic expected annual rate of return based on your chosen asset class.",
      "Review the invested amount, estimated returns, total value, and yearly compounding table.",
    ],
    formulaHeading: "How is SIP return calculated?",
    formulaIntro:
      "The standard mathematical formula for the future value of a monthly SIP (assuming investment at the start of each month) is:",
    formulaDisplay: "FV = P × [((1 + r)ⁿ − 1) ÷ r] × (1 + r)",
    formulaVars: [
      { symbol: "FV", meaning: "Estimated future value of your SIP portfolio" },
      { symbol: "P", meaning: "Monthly SIP installment amount" },
      { symbol: "r", meaning: "Monthly rate of return (Annual Return ÷ 12 ÷ 100)" },
      { symbol: "n", meaning: "Total number of monthly installments (Years × 12)" },
    ],
    exampleTitle: "Example (Monthly SIP at 12% p.a.)",
    exampleIntro:
      "Suppose you invest ₹10,000 every month for 15 years at an expected annual return of 12%:",
    exampleSteps: [
      "Monthly installment (P): ₹10,000",
      "Monthly rate (r): 12% ÷ 12 = 0.01 (1% per month)",
      "Total installments (n): 15 × 12 = 180 months",
      "Total invested: ₹10,000 × 180 = ₹18,00,000",
      "FV = 10,000 × [((1.01)¹⁸⁰ − 1) ÷ 0.01] × 1.01 ≈ ₹50,45,760",
    ],
    exampleResult: "Final Corpus: ≈ ₹50,45,760 (Est. Gain: ₹32,45,760)",
    realityHeading: "Why actual SIP results differ from calculator projections",
    realityBody:
      "This calculator assumes a steady constant monthly return, whereas actual mutual fund NAVs fluctuate daily. During prolonged downturns, short-term returns can be flat or negative; during strong bull markets, returns may exceed projections. Treat the result as a planning guide rather than a guaranteed figure.",
    taxHeading: "Mutual fund SIP taxation (2026 rules)",
    taxPoints: [
      "Equity mutual funds: Gains on units held over 12 months are Long-Term Capital Gains (LTCG), taxed at 12.5% above ₹1.25 lakh per financial year.",
      "Units held for 12 months or less attract Short-Term Capital Gains (STCG) tax at 20%.",
      "Each SIP installment is treated as a separate purchase under FIFO (First-In, First-Out) rules when calculating holding period and tax.",
      "Debt mutual funds are taxed at your applicable income tax slab rate regardless of holding period.",
    ],
    faqs: [
      {
        question: "What expected return rate should I enter for an equity SIP?",
        answer:
          "Over 10+ year periods, broad Indian equity funds are commonly modeled around 10%–12% p.a., hybrid funds around 8%–10% p.a., and debt funds around 6%–7.5% p.a. Always note past returns do not guarantee future results.",
      },
      {
        question: "Does this SIP calculator adjust for inflation?",
        answer:
          "No. It shows nominal future value. To view inflation-adjusted purchasing power, reduce your expected annual return by your assumed inflation rate (e.g., 12% − 6% = 6%).",
      },
      {
        question: "Should I stop my SIP when the stock market falls?",
        answer:
          "For long-term goals, continuing SIPs through downturns lets your fixed contribution purchase more units at lower NAVs, accelerating recovery when markets rebound. Only reduce equity exposure when approaching within 1–2 years of your target goal.",
      },
      {
        question: "Is there any penalty if I miss a monthly SIP installment?",
        answer:
          "Mutual fund houses do not charge a penalty for a missed SIP. However, your bank may charge an ECS/auto-debit bounce fee if insufficient balance is maintained on the debit date.",
      },
      {
        question: "What is the difference between Direct and Regular SIP plans?",
        answer:
          "Direct plans exclude distributor commissions, resulting in a lower expense ratio and noticeably higher compounded wealth over long periods compared with Regular plans.",
      },
      {
        question: "Can I withdraw money from my SIP anytime?",
        answer:
          "Yes, for open-ended schemes without lock-in, though exit loads (typically 1% within 1 year for equity funds) may apply. ELSS tax-saving funds have a mandatory 3-year lock-in per installment.",
      },
      {
        question: "Is monthly SIP better than weekly or daily SIP?",
        answer:
          "Long-term return differences between daily, weekly, and monthly SIPs are usually negligible. Monthly SIP aligned right after your salary credit date is the easiest to track and maintain consistently.",
      },
      {
        question: "How much should I invest via SIP for retirement or a ₹1 crore goal?",
        answer:
          "At an assumed 12% annual return, investing roughly ₹10,000/month builds around ₹1 crore in ~20 years, or about ₹20,000/month reaches ₹1 crore in ~15 years. Use the Step up SIP calculator to lower your starting amount by adding yearly increments.",
      },
      {
        question: "Are SIP returns compounded annually or monthly?",
        answer:
          "Mutual fund NAVs fluctuate every trading day. Standard SIP calculators apply monthly compounding using the periodic monthly rate (Annual Return ÷ 12) so regular installment dates are modeled accurately.",
      },
      {
        question: "What is the best date of the month for an SIP?",
        answer:
          "Over multi-year horizons, historical return differences between specific dates of the month are tiny. Picking a date 2–3 days after your salary hits your bank ensures sufficient balance and uninterrupted execution.",
      },
    ],
  },
  {
    slug: "step-up-sip",
    category: "Investment",
    shortLabel: "Step up SIP",
    title: "Step up SIP calculator",
    metaTitle: "Step Up SIP Calculator — Top-Up Mutual Fund Returns",
    metaDescription:
      "Calculate how increasing your monthly SIP by a fixed percentage every year multiplies long-term mutual fund compounding.",
    icon: "stairs",
    intro:
      "See how increasing your monthly SIP by a small percentage each year grows your final corpus.",
    whatIsHeading: "What is a Step up (Top-up) SIP?",
    whatIsParagraphs: [
      "A Step up SIP — also called a Top-up SIP — automatically increases your monthly mutual fund investment by a fixed percentage (such as 5%, 10%, or 15%) every year.",
      "As your salary rises with annual appraisals, keeping your SIP frozen leaves surplus savings idle. Stepping up your SIP aligns your investments with income growth without feeling like a heavy sacrifice on day one.",
    ],
    whyHeading: "Why Step up SIP beats a flat SIP over long horizons:",
    benefits: [
      "Matches rising income naturally so savings rate grows alongside career progression.",
      "Adds extra capital early enough in your timeline for several more years of compounding.",
      "Helps beat lifestyle inflation and makes ambitious retirement goals achievable from a modest starting amount.",
      "Can be automated on most mutual fund platforms without manually placing new orders each year.",
    ],
    comparisonHeading: "Flat SIP vs 10% Step up SIP (real impact)",
    comparisonIntro:
      "Starting with ₹10,000/month for 15 years at 12% p.a. expected return:",
    comparisonPoints: [
      "Flat ₹10,000 SIP: Total invested ₹18.00 lakh → Final corpus ≈ ₹50.46 lakh.",
      "10% Annual Step up SIP: Monthly SIP grows from ₹10,000 in Year 1 to ₹37,975 in Year 15. Total invested ₹38.13 lakh → Final corpus ≈ ₹86.84 lakh.",
      "Even a modest 5% annual step-up meaningfully increases final retirement savings with minimal monthly budget strain.",
    ],
    howToSteps: [
      "Enter your starting monthly SIP installment.",
      "Choose your annual step-up percentage (most salaried investors use 5%–10%).",
      "Select the investment duration in years.",
      "Set an expected annual return rate to inspect the yearly table and final corpus.",
    ],
    formulaHeading: "How is Step up SIP calculated?",
    formulaIntro:
      "Each year's installment increases by the annual step-up percentage and compounds monthly through the remaining duration:",
    formulaDisplay: "Pₜ = P₀ × (1 + g)ᵗ⁻¹  (compounded monthly at r = R ÷ 12)",
    formulaVars: [
      { symbol: "P₀", meaning: "Starting monthly SIP amount in Year 1" },
      { symbol: "g", meaning: "Annual step-up rate (e.g., 10% = 0.10)" },
      { symbol: "t", meaning: "Current investment year (1, 2, …, N)" },
      { symbol: "r", meaning: "Monthly expected rate of return (Annual Return ÷ 12 ÷ 100)" },
    ],
    exampleTitle: "Example (₹10,000 starting SIP with 10% annual step-up)",
    exampleIntro:
      "Investing over 10 years at 12% p.a. expected return with a 10% yearly step-up:",
    exampleSteps: [
      "Year 1 monthly SIP: ₹10,000",
      "Year 2 monthly SIP: ₹11,000",
      "Year 5 monthly SIP: ₹14,641",
      "Year 10 monthly SIP: ₹23,579",
      "Total invested over 10 years: ₹19,12,491 → Final Corpus ≈ ₹33,74,326",
    ],
    exampleResult: "10-Year Corpus: ≈ ₹33.74 lakh (vs ₹23.23 lakh for a flat SIP)",
    realityHeading: "Points to remember before automating a high step-up",
    realityBody:
      "Avoid locking an aggressive 15%–20% step-up unless you are confident your income will consistently outpace it. A comfortable 5%–10% annual step-up is sustainable through economic slowdowns and slower appraisal years.",
    taxHeading: "Taxation of Step up SIPs",
    taxPoints: [
      "Step up SIPs follow the exact same FIFO capital gains taxation as standard mutual fund SIPs.",
      "Equity units held over 12 months qualify for 12.5% LTCG above ₹1.25 lakh per year; units sold within 12 months attract 20% STCG.",
    ],
    faqs: [
      {
        question: "What is the ideal annual step-up percentage?",
        answer:
          "Many investors mirror their expected annual salary hike — typically 5% to 10% per year — so investments scale comfortably with income.",
      },
      {
        question: "Can I pause or lower my Step up SIP if my expenses rise?",
        answer:
          "Yes. You can cancel or modify the step-up instruction anytime before the next trigger date without any penalty.",
      },
      {
        question: "Is Step up SIP better than investing a bonus lumpsum?",
        answer:
          "Both work well together. Step up SIP captures steady salary growth automatically, while deploying annual bonuses as lumpsum investments gives your portfolio extra compounding time.",
      },
      {
        question: "Does Step up SIP work in ELSS tax-saving funds?",
        answer:
          "Yes, though each increased installment carries its own 3-year lock-in period from the date of debit.",
      },
      {
        question: "Are the calculator returns guaranteed?",
        answer:
          "No. Mutual fund returns are market-linked and fluctuate over time. Use realistic rates like 10%–12% for long-term equity planning.",
      },
      {
        question: "Can I do a fixed rupee step-up instead of a percentage?",
        answer:
          "Yes, many fund houses allow either a percentage increase (e.g., 10%/year) or a fixed rupee increment (e.g., +₹1,000 every year). Percentage step-ups naturally keep pace better with inflation over 15–25 years.",
      },
      {
        question: "How much extra corpus can a 10% annual step-up create?",
        answer:
          "Over 15 years at 12% p.a., starting with ₹10,000/month and stepping up 10% each year creates roughly ₹86.8 lakh vs ₹50.5 lakh for a flat SIP — over ₹36 lakh more wealth.",
      },
      {
        question: "What happens if I miss one step-up trigger because of expenses?",
        answer:
          "You can cancel the automatic top-up before the next trigger date and continue with your existing SIP amount, or start a smaller top-up SIP later once cash flow stabilizes.",
      },
      {
        question: "Should I apply step-up to debt funds as well?",
        answer:
          "Yes, stepping up contributions works in both equity and debt/hybrid funds whenever your goal target is long-term or inflation-sensitive (like higher education or home down payments).",
      },
    ],
  },
  {
    slug: "lumpsum",
    category: "Investment",
    shortLabel: "Lumpsum",
    title: "Lumpsum calculator",
    metaTitle: "Lumpsum Calculator — One-Time Mutual Fund Return Estimator",
    metaDescription:
      "Estimate the future value and wealth gain of a one-time lumpsum investment in mutual funds over 1 to 40 years.",
    icon: "coins",
    intro:
      "Calculate how a one-time mutual fund investment compounds over your target holding period.",
    whatIsHeading: "What is a Lumpsum Investment?",
    whatIsParagraphs: [
      "A lumpsum investment is when you deploy a single one-time sum of money — such as an annual bonus, maturity proceeds, property sale, or inheritance — into a mutual fund scheme all at once.",
      "Because 100% of your capital starts compounding from day one, lumpsum investments can generate higher absolute gains than staggered SIPs during steadily rising markets — though they carry higher short-term entry-timing risk.",
    ],
    whyHeading: "When investors consider lumpsum investing:",
    benefits: [
      "Full capital begins compounding immediately from day one.",
      "Simple one-time execution without recurring debit mandates.",
      "Well-suited for debt funds, liquid funds, and long-horizon equity allocations during reasonable valuations.",
    ],
    comparisonHeading: "Lumpsum vs STP (Systematic Transfer Plan)",
    comparisonIntro:
      "If you receive a large sum (for example, ₹10 lakh) and feel unsure about deploying it all into equities on a single day:",
    comparisonPoints: [
      "Direct Lumpsum: Deploy ₹10 lakh immediately into your chosen equity fund. Best if your horizon is 10+ years or valuations are attractive.",
      "STP approach: Park ₹10 lakh in a liquid or ultra-short debt fund and systematically transfer a fixed amount (say ₹1 lakh/month for 10 months) into equity to average your entry cost.",
    ],
    howToSteps: [
      "Enter your one-time investment amount.",
      "Select the number of years you plan to stay invested.",
      "Enter an expected annual CAGR return rate.",
      "Check the year-by-year compounding schedule and wealth breakdown.",
    ],
    formulaHeading: "How is Lumpsum return calculated?",
    formulaIntro:
      "Lumpsum growth uses the standard annual compound interest formula:",
    formulaDisplay: "FV = P × (1 + r)ⁿ",
    formulaVars: [
      { symbol: "FV", meaning: "Estimated maturity value at end of tenure" },
      { symbol: "P", meaning: "Initial one-time investment amount" },
      { symbol: "r", meaning: "Expected annual rate of return (Annual Return ÷ 100)" },
      { symbol: "n", meaning: "Investment duration in years" },
    ],
    exampleTitle: "Example (₹2,00,000 lumpsum for 10 years at 12% p.a.)",
    exampleIntro: "Applying annual compounding to a single ₹2 lakh investment:",
    exampleSteps: [
      "Principal (P): ₹2,00,000",
      "Rate (r): 0.12 (12% p.a.)",
      "Tenure (n): 10 years",
      "FV = 2,00,000 × (1.12)¹⁰ ≈ ₹6,21,170",
    ],
    exampleResult: "Estimated Value: ₹6,21,170 (Wealth Gain: ₹4,21,170)",
    realityHeading: "Market timing and volatility risk",
    realityBody:
      "Unlike SIPs, a lumpsum invests at a single market level. If markets correct sharply soon after entry, recovery may take longer — especially over short 1–3 year windows. Keeping a long horizon (7+ years for equities) reduces this risk significantly.",
    taxHeading: "Lumpsum taxation (2026 rules)",
    taxPoints: [
      "Equity mutual funds: LTCG over 12 months taxed at 12.5% above ₹1.25 lakh/year; STCG within 12 months taxed at 20%.",
      "Debt mutual funds: Gains are added to your income and taxed at your slab rate.",
    ],
    faqs: [
      {
        question: "Is lumpsum better than SIP for long-term wealth creation?",
        answer:
          "Historically, because markets trend upward over long periods, deploying money earlier via lumpsum often gives slightly higher median returns. However, SIP reduces regret and entry-timing risk when markets are volatile or when investing from monthly income.",
      },
      {
        question: "What is the minimum lumpsum investment amount?",
        answer:
          "Most Indian mutual funds accept a lumpsum starting from ₹1,000 to ₹5,000, depending on the scheme.",
      },
      {
        question: "Can I add more money later to a lumpsum folio?",
        answer:
          "Yes. Open-ended mutual fund folios allow additional purchases or a fresh SIP anytime.",
      },
      {
        question: "Does compounding happen yearly or daily in real mutual funds?",
        answer:
          "Mutual fund NAVs move every trading day, so actual growth is expressed as Compound Annual Growth Rate (CAGR), which this formula models accurately.",
      },
      {
        question: "Are gains taxed every year even if I do not sell?",
        answer:
          "No. Mutual fund capital gains are only taxed in the financial year you redeem or switch units.",
      },
      {
        question: "When should I use an STP instead of investing a lumpsum directly?",
        answer:
          "If equity markets are trading near all-time highs or you feel uneasy deploying a large windfall (like a property sale or bonus) at once, parking money in a liquid fund and transferring monthly over 6–12 months reduces short-term timing regret.",
      },
      {
        question: "Which mutual fund categories suit a 1–3 year lumpsum investment?",
        answer:
          "For horizons under 3 years, stick with lower-volatility options such as liquid funds, money market funds, short-duration debt funds, or arbitrage funds rather than pure equity schemes.",
      },
      {
        question: "Can I invest a lumpsum in an ELSS fund for Section 80C?",
        answer:
          "Yes. Under the Old Tax Regime, a lumpsum into an ELSS fund qualifies up to ₹1.5 lakh under Section 80C, with a 3-year lock-in from the allotment date.",
      },
      {
        question: "Does a higher expense ratio reduce my lumpsum CAGR?",
        answer:
          "Yes. Over 10–20 years, even a 0.5%–1% annual expense-ratio gap between Regular and Direct plans compounds into a substantial difference in final corpus value.",
      },
    ],
  },
  {
    slug: "swp",
    category: "Investment",
    shortLabel: "SWP",
    title: "SWP calculator",
    metaTitle: "SWP Calculator — Systematic Withdrawal Plan Income Estimator",
    metaDescription:
      "Plan monthly retirement withdrawals with our SWP calculator. See total amount withdrawn, remaining balance, and portfolio sustainability.",
    icon: "withdraw",
    intro:
      "Plan steady monthly payouts from your investment corpus and check how long your balance lasts.",
    whatIsHeading: "What is a Systematic Withdrawal Plan (SWP)?",
    whatIsParagraphs: [
      "A Systematic Withdrawal Plan (SWP) is the reverse of a SIP. Instead of putting money into a mutual fund every month, you instruct the fund house to redeem a fixed rupee amount at regular intervals and credit it to your bank account.",
      "While you withdraw your monthly income, the remaining balance stays invested and keeps compounding — making SWP a popular tool for retirees and anyone building a steady supplementary cash flow.",
    ],
    whyHeading: "Why retirees prefer SWP over fixed payouts:",
    benefits: [
      "Predictable monthly cash flow chosen by you, independent of dividend announcements.",
      "Tax efficiency: only the capital-gain portion of each redeemed unit is taxed, not the entire withdrawal amount.",
      "Remaining corpus continues compounding inside the fund.",
      "Full liquidity — adjust, pause, or stop withdrawals anytime.",
    ],
    comparisonHeading: "Sustainable withdrawal vs corpus depletion",
    comparisonIntro:
      "The sustainability of an SWP depends on comparing your annual withdrawal rate with your fund's expected return:",
    comparisonPoints: [
      "Conservative (e.g., 4%–6% annual withdrawal): Usually lets the corpus survive or even grow over multi-decade retirements.",
      "Balanced (e.g., 7%–9% annual withdrawal): Corpus holds steady when returns match withdrawals, but shrinks during prolonged market downturns.",
      "Aggressive (10%+ annual withdrawal): High risk of depleting the corpus well before your target end year.",
    ],
    howToSteps: [
      "Enter your starting lump sum investment corpus.",
      "Choose your desired monthly withdrawal amount.",
      "Enter a conservative expected annual return (typically 7%–9% for hybrid/conservative portfolios).",
      "Select the withdrawal duration in years to see your total payouts and remaining balance.",
    ],
    formulaHeading: "How is SWP remaining balance calculated?",
    formulaIntro:
      "Each month, the remaining balance earns one month of return before the fixed withdrawal is deducted:",
    formulaDisplay: "Balanceₜ = Balanceₜ₋₁ × (1 + r) − W",
    formulaVars: [
      { symbol: "Balanceₜ", meaning: "Remaining portfolio value after month t" },
      { symbol: "r", meaning: "Monthly rate of return (Annual Return ÷ 12 ÷ 100)" },
      { symbol: "W", meaning: "Fixed monthly withdrawal amount" },
    ],
    exampleTitle: "Example (₹25,00,000 corpus, ₹20,000/month at 9% p.a.)",
    exampleIntro: "Withdrawing ₹20,000 every month (₹2.4 lakh/year) for 15 years:",
    exampleSteps: [
      "Annual withdrawal rate = ₹2,40,000 ÷ ₹25,00,000 = 9.6% per year",
      "Because withdrawals slightly exceed the 9% return rate, principal is drawn down gradually",
      "Total withdrawn over 15 years: ₹36,00,000",
      "Remaining corpus at Year 15 ≈ ₹20,26,993",
    ],
    exampleResult: "Total Withdrawn: ₹36,00,000 | Ending Balance: ≈ ₹20,26,993",
    realityHeading: "Sequence-of-returns risk in retirement",
    realityBody:
      "Withdrawing a fixed amount during an early bear market forces the fund to sell more units at lower prices, shrinking the portfolio faster than an average-return calculator predicts. Many retirees keep 1–2 years of withdrawals in a liquid or short-duration debt fund as a buffer.",
    taxHeading: "SWP taxation (2026 rules)",
    taxPoints: [
      "Each SWP payout is treated as a partial redemption (principal + capital gain). Only the capital gain portion is taxable.",
      "For equity-oriented funds, gains on units held over 12 months qualify for 12.5% LTCG above ₹1.25 lakh/year.",
      "Keeping annual withdrawals modest helps reduce taxable gains significantly compared with FD interest, where 100% of payout is taxed at slab rate.",
    ],
    faqs: [
      {
        question: "What is a safe monthly withdrawal rate for retirement SWP?",
        answer:
          "Financial planners often start near 4%–6% of the initial corpus per year (adjusted carefully for inflation), so savings can last 25–30+ years comfortably.",
      },
      {
        question: "Is SWP completely tax-free?",
        answer:
          "No, only the principal portion is tax-free. The gain portion of each redeemed unit is taxed based on the fund type (equity/hybrid/debt) and holding period.",
      },
      {
        question: "Does SWP guarantee monthly income like a bank FD?",
        answer:
          "No. SWP payouts depend on remaining units and fund NAV. If market returns fall well below your withdrawal rate, the corpus can eventually run down to zero.",
      },
      {
        question: "Can I pause or change my SWP payout amount?",
        answer:
          "Yes. You can cancel, pause, or reset your monthly withdrawal amount anytime through your mutual fund platform.",
      },
      {
        question: "How is SWP different from mutual fund IDCW (dividend) option?",
        answer:
          "IDCW payouts are discretionary and depend on distributable surplus, whereas SWP lets you choose the exact fixed amount and date every month.",
      },
      {
        question: "Should I set up an SWP in an equity fund or a hybrid/debt fund?",
        answer:
          "For regular monthly income, aggressive pure equity funds carry higher sequence-of-returns risk during crashes. Conservative hybrid, balanced advantage, or short-duration debt funds paired with a 1–2 year cash buffer offer smoother payouts.",
      },
      {
        question: "Can I apply an exit load penalty on SWP withdrawals?",
        answer:
          "Yes. If your SWP redeems units still inside the fund's exit-load window (for example, within 1 year on many equity funds), exit load applies to those redeemed units.",
      },
      {
        question: "Is SWP better than a bank FD for monthly income?",
        answer:
          "FDs give guaranteed payouts with 100% of interest taxed at slab rate. SWP offers market-linked upside and lower tax drag (only the gain portion of redeemed units is taxed), though principal fluctuates with market returns.",
      },
      {
        question: "How do I account for inflation in my retirement SWP?",
        answer:
          "Start conservatively (around 4%–5% of corpus in Year 1) and review your payout annually, increasing it only in line with inflation and actual portfolio health.",
      },
    ],
  },
  {
    slug: "fd",
    category: "Fixed Income & Loans",
    shortLabel: "Fixed Deposit (FD)",
    title: "FD calculator",
    metaTitle: "FD Calculator — Fixed Deposit Maturity & Interest Calculator",
    metaDescription:
      "Calculate Bank Fixed Deposit (FD) maturity value and total interest earned using standard quarterly compounding.",
    icon: "landmark",
    intro:
      "Compute exact maturity value and interest earned on Indian bank Fixed Deposits using quarterly compounding.",
    whatIsHeading: "What is a Fixed Deposit (FD)?",
    whatIsParagraphs: [
      "A Fixed Deposit (FD) is a low-risk savings instrument offered by banks and NBFCs where you deposit a lump sum for a fixed tenure at a locked-in interest rate.",
      "In India, most cumulative bank FDs compound interest every quarter, adding earned interest back into the principal so subsequent quarters earn interest on interest.",
    ],
    whyHeading: "Why FDs remain core to conservative portfolios:",
    benefits: [
      "Guaranteed, predictable return unaffected by equity market swings.",
      "Higher interest rates typically offered to senior citizens (usually 0.25%–0.75% extra).",
      "DICGC deposit insurance covers up to ₹5 lakh (principal + interest) per depositor per bank.",
      "Flexible tenures from 7 days to 10 years, plus instant liquidity with premature withdrawal options.",
    ],
    comparisonHeading: "Cumulative FD vs Non-Cumulative FD",
    comparisonIntro:
      "Indian banks offer two primary payout options depending on whether you need regular income:",
    comparisonPoints: [
      "Cumulative FD: Interest compounds quarterly and is paid out along with principal at maturity. Maximizes final corpus.",
      "Non-Cumulative FD: Interest is paid out monthly, quarterly, or annually to your bank account — helpful for retirees seeking predictable cash flow.",
    ],
    howToSteps: [
      "Enter your total deposit amount.",
      "Set the annual interest rate offered by your bank or NBFC.",
      "Select the deposit tenure in years to compute quarterly compounded maturity value.",
    ],
    formulaHeading: "How is FD maturity calculated?",
    formulaIntro:
      "Standard Indian cumulative Fixed Deposits use quarterly compounding (n = 4):",
    formulaDisplay: "A = P × (1 + r ÷ n)^(n × t)",
    formulaVars: [
      { symbol: "A", meaning: "Final maturity amount (Principal + Interest)" },
      { symbol: "P", meaning: "Initial deposit principal" },
      { symbol: "r", meaning: "Annual nominal interest rate (Rate ÷ 100)" },
      { symbol: "n", meaning: "Compounding frequency per year (4 for quarterly)" },
      { symbol: "t", meaning: "Tenure in years" },
    ],
    exampleTitle: "Example (₹5,00,000 FD at 7.25% p.a. for 5 years)",
    exampleIntro: "Using standard quarterly compounding (n = 4):",
    exampleSteps: [
      "Quarterly rate = 0.0725 ÷ 4 = 0.018125",
      "Total compounding quarters = 4 × 5 = 20",
      "Maturity value A = 5,00,000 × (1.018125)²⁰ ≈ ₹7,16,130",
      "Total interest earned = ₹7,16,130 − ₹5,00,000 = ₹2,16,130",
    ],
    exampleResult: "Maturity Value: ≈ ₹7,16,130 (Interest Earned: ₹2,16,130)",
    realityHeading: "Post-tax returns and TDS note",
    realityBody:
      "This calculator shows pre-tax maturity value. If you fall in the 20% or 30% tax bracket, remember that FD interest is taxed every year on an accrual basis, reducing your effective post-tax yield.",
    taxHeading: "FD taxation & TDS rules",
    taxPoints: [
      "Interest earned on FDs is fully taxable as 'Income from Other Sources' at your income tax slab rate.",
      "Banks deduct 10% TDS (20% without PAN) when annual interest crosses statutory TDS thresholds (higher threshold for senior citizens). Submit Form 15G/15H if your total income is below the taxable limit.",
      "5-year tax-saver FDs qualify for deduction under Section 80C in the Old Tax Regime, though the interest itself remains taxable.",
    ],
    faqs: [
      {
        question: "Do Indian banks compound FD interest quarterly?",
        answer:
          "Yes, cumulative FDs from almost all major Indian commercial banks compound interest quarterly (4 times a year).",
      },
      {
        question: "Are FD returns completely tax-free?",
        answer:
          "No. Even for 5-year tax-saver FDs, the interest earned is taxed every financial year at your applicable income tax slab rate.",
      },
      {
        question: "How safe is money kept in a bank FD?",
        answer:
          "Bank deposits in scheduled banks are insured by DICGC up to ₹5 lakh (principal plus interest) per depositor per bank.",
      },
      {
        question: "What happens if I break my FD before maturity?",
        answer:
          "Most banks recalculate interest at the rate applicable for the period actually held and charge a small premature withdrawal penalty (typically 0.5%–1%).",
      },
      {
        question: "What is FD laddering?",
        answer:
          "Splitting one large deposit across multiple FDs with staggered maturity dates (1, 2, 3, 4, and 5 years) to balance liquidity and interest-rate risk.",
      },
      {
        question: "Do senior citizens get higher FD interest rates?",
        answer:
          "Yes. Most Indian commercial banks offer senior citizens (aged 60+) an additional 0.25% to 0.75% p.a. over regular retail FD rates, plus higher TDS deduction thresholds.",
      },
      {
        question: "Can I take a loan against my Fixed Deposit?",
        answer:
          "Yes. Most banks allow an overdraft or loan of up to 80%–90% of your FD value at roughly 1%–2% above the FD interest rate, letting you raise short-term cash without breaking the deposit.",
      },
      {
        question: "What is the difference between effective yield and nominal FD rate?",
        answer:
          "Because interest compounds quarterly, the effective annual yield is slightly higher than the quoted nominal rate (for example, 7.25% nominal compounded quarterly equals ~7.45% effective annual yield).",
      },
      {
        question: "Is FD interest taxed even if I reinvest it until maturity?",
        answer:
          "Yes. On cumulative FDs, banks report accrued interest every financial year in your AIS / Form 26AS, and it must be declared and taxed annually rather than only at maturity.",
      },
    ],
  },
  {
    slug: "emi",
    category: "Fixed Income & Loans",
    shortLabel: "EMI",
    title: "EMI calculator",
    metaTitle: "EMI Calculator — Home, Car & Personal Loan EMI Schedule",
    metaDescription:
      "Calculate monthly EMI, total interest payable, and year-by-year principal reduction for home loans, car loans, and personal loans.",
    icon: "calculator",
    intro:
      "Calculate monthly loan installments, total interest cost, and year-by-year repayment schedule.",
    whatIsHeading: "What is an EMI (Equated Monthly Installment)?",
    whatIsParagraphs: [
      "An Equated Monthly Installment (EMI) is the fixed amount you pay your lender every month until your loan is completely repaid. Each monthly payment covers both interest due for that month and a portion of the remaining principal.",
      "In the early years of a long loan such as a 20-year home loan, a large share of your EMI goes toward interest. Over time, as the outstanding balance shrinks, progressively more of your EMI repays the actual principal.",
    ],
    whyHeading: "Why checking EMI before borrowing matters:",
    benefits: [
      "Helps keep total monthly EMIs safely below 35%–40% of net monthly take-home income.",
      "Reveals how much total interest a long tenure or small rate difference really costs.",
      "Lets you compare prepayment impact and shorter loan tenures side by side.",
    ],
    comparisonHeading: "Short tenure vs long tenure loans",
    comparisonIntro:
      "Comparing a ₹25 lakh loan at 8.75% p.a. over two different tenures:",
    comparisonPoints: [
      "10-year tenure: Higher monthly EMI (₹31,332), total interest payable ≈ ₹12.60 lakh.",
      "20-year tenure: Lower monthly EMI (₹22,093), total interest payable ≈ ₹28.02 lakh — more than double the interest cost!",
      "Taking a manageable longer tenure and making occasional part-prepayments gives flexibility without excessive lifetime interest.",
    ],
    howToSteps: [
      "Enter your total loan principal amount (after down payment).",
      "Enter the annual reducing-balance interest rate offered by the lender.",
      "Select the repayment tenure in years to inspect monthly EMI, total interest, and yearly balance schedule.",
    ],
    formulaHeading: "How is EMI calculated?",
    formulaIntro:
      "Banks and housing finance companies calculate reducing-balance EMIs using:",
    formulaDisplay: "EMI = P × r × (1 + r)ⁿ ÷ [(1 + r)ⁿ − 1]",
    formulaVars: [
      { symbol: "EMI", meaning: "Fixed monthly installment payable" },
      { symbol: "P", meaning: "Loan principal amount" },
      { symbol: "r", meaning: "Monthly interest rate (Annual Rate ÷ 12 ÷ 100)" },
      { symbol: "n", meaning: "Total number of monthly installments (Years × 12)" },
    ],
    exampleTitle: "Example (₹25,00,000 home loan at 8.75% p.a. for 20 years)",
    exampleIntro: "Applying the standard reducing-balance EMI formula:",
    exampleSteps: [
      "Principal (P): ₹25,00,000",
      "Monthly rate (r): 8.75% ÷ 12 = 0.0072917",
      "Installments (n): 20 × 12 = 240 months",
      "Monthly EMI ≈ ₹22,093",
      "Total repayment over 240 months ≈ ₹53,02,264 (Total Interest ≈ ₹28,02,264)",
    ],
    exampleResult: "Monthly EMI: ₹22,093 | Total Interest: ₹28,02,264",
    realityHeading: "Floating rates and additional loan fees",
    realityBody:
      "This calculator assumes a fixed interest rate throughout the tenure. On floating-rate home loans linked to repo rates, lenders adjust your EMI or tenure whenever benchmark rates move. Remember to also budget separately for processing fees, stamp duty, legal fees, and optional loan insurance.",
    taxHeading: "Home loan tax benefits (Old Tax Regime)",
    taxPoints: [
      "Under the Old Tax Regime, self-occupied home loan interest qualifies for deduction up to ₹2 lakh/year under Section 24(b), and principal repayment up to ₹1.5 lakh under Section 80C.",
      "Under the New Tax Regime, standard deductions under 80C and Section 24(b) for self-occupied property are generally not available.",
      "Car loans and personal loans for personal use do not carry tax deductions.",
    ],
    faqs: [
      {
        question: "What percentage of my income should go toward EMIs?",
        answer:
          "Financial planners typically advise keeping all combined EMIs below 35%–40% of monthly net take-home pay so you can still save and handle emergencies.",
      },
      {
        question: "Why does principal drop so slowly in the first few years?",
        answer:
          "Because interest is calculated on the full outstanding balance each month. Early on, the balance is large, so interest consumes most of the EMI.",
      },
      {
        question: "Are there penalties for prepaying a floating-rate home loan?",
        answer:
          "Under RBI guidelines, banks and HFCs cannot charge prepayment or foreclosure penalties on floating-rate home loans taken by individual borrowers.",
      },
      {
        question: "What is the difference between flat interest rate and reducing balance rate?",
        answer:
          "A flat rate charges interest on the original principal for the entire tenure, making the effective cost nearly double a reducing-balance rate of the same headline percentage. Always compare loans on the reducing-balance APR.",
      },
      {
        question: "Should I prepay my home loan or invest in equity SIPs?",
        answer:
          "If your loan rate is high (9%+) or reducing debt brings peace of mind, partial prepayments save guaranteed interest. Over 10+ year horizons, diversified equity investments aim for higher post-tax compounding.",
      },
      {
        question: "How much interest can just one extra EMI per year save?",
        answer:
          "On a ₹25 lakh, 20-year home loan at 8.75% p.a., paying just one extra EMI every year cuts total loan tenure by roughly 3+ years and saves several lakhs in total interest payable.",
      },
      {
        question: "When you prepay a home loan, should you reduce tenure or EMI?",
        answer:
          "Reducing tenure saves far more total interest than keeping the original end date and lowering your monthly EMI. Choose lower EMI only if you need immediate monthly cash-flow relief.",
      },
      {
        question: "Do floating-rate home loans change EMI when RBI changes the repo rate?",
        answer:
          "Yes. Most lenders first adjust the remaining loan tenure while keeping your EMI constant, though you can request them to reset your EMI instead if the tenure stretches too far.",
      },
      {
        question: "What additional costs should I budget beyond the calculated EMI?",
        answer:
          "Account for loan processing fees (typically 0.25%–1%), legal and valuation charges, stamp duty / MODT registration charges, and property insurance.",
      },
    ],
  },
];

export const CALCULATOR_BY_SLUG: Record<CalculatorSlug, CalculatorGuide> =
  Object.fromEntries(CALCULATORS.map((c) => [c.slug, c])) as Record<
    CalculatorSlug,
    CalculatorGuide
  >;
