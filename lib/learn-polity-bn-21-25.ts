import type { BengaliChapterOverlay } from "./learn-polity-bn";

export const POLITY_BN_21_25: Record<string, BengaliChapterOverlay> = {
  parliament: {
    title: "Parliament",
    summary:
      "Rajya Sabha ও Lok Sabha গঠন, Presiding Officers, অধিবেশন ও বিল বাতিল, প্রস্তাবসমূহ, 4 ধরনের বিল, Budget (6 ধাপ), 3 Funds ও Privileges।",
    contentHtml: `<div class="hand-sheet">
  <h2 class="hand-sec">1. Composition &amp; Duration (Art. 79)</h2>
  <table class="hand-table">
    <thead>
      <tr>
        <th>Feature</th>
        <th>Rajya Sabha (Upper House)</th>
        <th>Lok Sabha (Lower House)</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>Max Strength</strong></td><td><strong>250</strong> (238 States/UTs + 12 মনোনীত)</td><td><strong>550</strong> (530 States + 20 UTs; <em>2 Anglo-Indian বাতিল, 104th Amd., 2019</em>)</td></tr>
      <tr><td><strong>Present Strength</strong></td><td><strong>245</strong> (225 States + 8 UTs + 12 মনোনীত)</td><td><strong>543</strong> (524 States + 19 UTs)</td></tr>
      <tr><td><strong>Election</strong></td><td>পরোক্ষ — রাজ্য MLA-রা <strong>STV</strong> পদ্ধতিতে</td><td>প্রত্যক্ষ — সর্বজনীন প্রাপ্তবয়স্ক ভোটাধিকার (18+)</td></tr>
      <tr><td><strong>Duration</strong></td><td><strong>স্থায়ী (Permanent)</strong>; প্রতি 2 বছরে 1/3 অবসর (6 বছর মেয়াদ)</td><td><strong>5 বছর</strong>; NE-তে 1 বছর করে বাড়ানো যায় (NE শেষের সর্বোচ্চ 6 মাস)</td></tr>
    </tbody>
  </table>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">2. Qualifications, Disqualifications &amp; Vacation</h2>
      <ul class="hand-list">
        <li><strong>বয়স:</strong> নাগরিক + শপথ + <mark>30 বছর (RS)</mark> | <mark class="hand-blue">25 বছর (LS)</mark> · যেকোনো ভারতীয় ভোটার RS-এ লড়তে পারেন (<em>2003 RPA Amd.</em>)</li>
        <li><strong>সাংবিধানিক অযোগ্যতা (Art. 102):</strong> লাভজনক পদ, অপ্রকৃতিস্থ, দেউলিয়া, অ-নাগরিক</li>
        <li><strong>RPA 1951:</strong> <strong>2+ বছর জেল</strong>, দুর্নীতিমূলক কাজ, সরকারি চুক্তি, &ge;25% সরকারি কোম্পানি, দুর্নীতিতে বরখাস্ত</li>
        <li><strong>Anti-Defection (10th Sch., 52nd Amd.):</strong> দলত্যাগ / whip অমান্য / নির্দল দলে যোগ / মনোনীত <strong>6 মাস</strong> পর দলে যোগ &rarr; Speaker/Chair সিদ্ধান্ত নেন (<em>judicial review প্রযোজ্য, Kihoto Hollohan 1992</em>)</li>
        <li><strong>পদ শূন্য:</strong> উভয় কক্ষ (<strong>10 দিন</strong>, নাহলে RS শূন্য) · পার্লামেন্ট+রাজ্য (<strong>14 দিন</strong>, নাহলে পার্লামেন্ট শূন্য) · <strong>60 দিন</strong> অনুপস্থিত</li>
      </ul>
    </div>
    <div class="hand-sticky">
      <span class="hand-sticky-title">Quorum &amp; Sessions</span>
      &#x2713; <strong>Quorum (Art. 100):</strong> মোটের 1/10<br />
      &nbsp;&nbsp;&rarr; <strong>55 LS</strong> · <strong>25 RS</strong><br />
      &#x2713; <strong>সর্বোচ্চ বিরতি:</strong> 6 মাস<br />
      &#x2713; <strong>3 Sessions:</strong> Budget (Feb–May), Monsoon (Jul–Sep), Winter (Nov–Dec)
    </div>
  </div>

  <h2 class="hand-sec">3. Presiding Officers &amp; Key Offices</h2>
  <table class="hand-table">
    <thead>
      <tr>
        <th>Officer</th>
        <th>Selection &amp; Removal</th>
        <th>Signature Rules</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>LS Speaker</strong></td><td>LS নির্বাচন করে; পদত্যাগ Dy. Speaker-এর কাছে; effective majority-তে অপসারণ (14 দিন)</td><td>LS ভঙ্গ হলেও পদে থাকেন; <strong>Money Bill প্রত্যয়ন (চূড়ান্ত)</strong>; Joint Sitting সভাপতি; casting vote; 10th Sch.</td></tr>
      <tr><td><strong>Dy. Speaker LS</strong></td><td>LS নির্বাচন করে; পদত্যাগ Speaker-এর কাছে</td><td>যে কমিটিতে যোগ দেন স্বয়ংক্রিয়ভাবে সভাপতি হন; Speaker না থাকলে কাজ করেন</td></tr>
      <tr><td><strong>Speaker Pro Tem</strong></td><td>রাষ্ট্রপতি নিয়োগ করেন (জ্যেষ্ঠতম MP)</td><td>নতুন MP-দের শপথ পড়ান; Speaker নির্বাচন পরিচালনা করেন</td></tr>
      <tr><td><strong>RS Chairman</strong></td><td>Ex-officio: <strong>Vice-President</strong></td><td>RS-এর সদস্য নন; casting vote; Money Bill / Joint Sitting-এ ভূমিকা নেই</td></tr>
      <tr><td><strong>LoP &amp; Whip</strong></td><td>LoP: বৃহত্তম বিরোধী দল (&ge;<strong>1/10 আসন</strong>) · Whip: দলীয় প্রথা</td><td>Whip সংবিধানে নেই; উপস্থিতি ও ভোট শৃঙ্খলা বজায় রাখেন</td></tr>
    </tbody>
  </table>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">4. Sessions &amp; Lapsing of Bills on LS Dissolution</h2>
      <ul class="hand-list hand-arrow">
        <li><strong>Adjournment:</strong> বৈঠক মুলতবি (নির্দিষ্ট সময়) — <em>Presiding Officer</em></li>
        <li><strong>Adjournment <em>Sine Die</em>:</strong> বৈঠক শেষ (অনির্দিষ্টকাল) — <em>Presiding Officer</em></li>
        <li><strong>Prorogation:</strong> <strong>অধিবেশন</strong> শেষ — <em>President</em></li>
        <li><strong>Dissolution (কেবল LS):</strong> <strong>কক্ষের মেয়াদ</strong> শেষ — <em>President</em></li>
        <li><strong>Ministers ও AGI (Art. 88):</strong> যেকোনো কক্ষে বলতে পারেন — নিজ কক্ষ ছাড়া <strong>ভোট দিতে পারেন না</strong></li>
      </ul>
    </div>
    <table class="hand-table">
      <thead>
        <tr>
          <th>Bill Status</th>
          <th>Lapses?</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>LS-এ বিচারাধীন / LS পাস, RS-এ বিচারাধীন</td><td><mark class="hand-pink">হ্যাঁ</mark></td></tr>
        <tr><td>RS-এ বিচারাধীন, LS পাস করেনি</td><td><mark class="hand-green">না</mark></td></tr>
        <tr><td>রাষ্ট্রপতির সম্মতির অপেক্ষায় / ফেরত পাঠানো</td><td><mark class="hand-green">না</mark></td></tr>
        <tr><td>ভঙ্গের আগে Joint Sitting ঘোষিত</td><td><mark class="hand-green">না</mark></td></tr>
      </tbody>
    </table>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">5. Parliamentary Proceedings &amp; Motions</h2>
      <ul class="hand-list">
        <li><strong>Question Hour (1ম ঘণ্টা):</strong> <em>Starred</em> (মৌখিক + পরিপূরক) · <em>Unstarred</em> (লিখিত) · <em>Short Notice</em> (&lt;10 দিন, মৌখিক)</li>
        <li><strong>Zero Hour:</strong> Question Hour-এর পর অনানুষ্ঠানিক ভারতীয় প্রথা (পূর্ব নোটিশ লাগে না)</li>
        <li><strong>Closure (4 ধরন):</strong> Simple · Compartments · Kangaroo · <strong>Guillotine</strong></li>
        <li><strong>Adjournment Motion:</strong> জরুরি জনগুরুত্বপূর্ণ বিষয়; <strong>50 MP</strong>; <strong>কেবল LS</strong></li>
        <li><strong>No-Confidence (Art. 75):</strong> <strong>কেবল LS</strong>; <strong>50 MP</strong>; পাস হলে সরকার পদত্যাগ করে</li>
        <li><strong>Calling Attention / Privilege / Motion of Thanks</strong> (LS-এ পরাজয় = সরকারের পতন)</li>
        <li><strong>Half-an-Hour</strong> (সপ্তাহে 3 দিন) · <strong>Short Duration</strong> (2 ঘণ্টা, সপ্তাহে 2 দিন) · <strong>Special Mention</strong> (RS) · <strong>3 Resolutions</strong></li>
      </ul>
    </div>
    <div class="hand-oval">
      <strong>Order of Joint Sitting (Art. 108)</strong>
      1. <b>LS Speaker</b><br />
      2. <b>LS Dy. Speaker</b><br />
      3. <b>RS Dy. Chairman</b><br />
      4. সর্বসম্মত MP<br />
      <small>RS Chairman (VP) কখনো সভাপতিত্ব করেন না!</small>
    </div>
  </div>
</div>

[[visual:polity-parliament-art]]

<div class="hand-sheet">
  <h2 class="hand-sec">6. Four Types of Bills (Legislative Procedure)</h2>
  <table class="hand-table">
    <thead>
      <tr>
        <th>Bill Type</th>
        <th>Origin &amp; Pres. Rec.</th>
        <th>RS Power &amp; Joint Sitting</th>
        <th>President's Assent</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>Ordinary Bill</strong></td><td>যেকোনো কক্ষ; পূর্বানুমতি নয় <em>(Art. 3 বাদে)</em></td><td>সমান; 6-মাস অচলাবস্থায় <strong>Joint Sitting হ্যাঁ</strong></td><td>সম্মতি, স্থগিত বা একবার ফেরত</td></tr>
      <tr><td><strong>Money Bill (Art. 110)</strong></td><td><strong>কেবল LS</strong> + পূর্বানুমতি + <strong>Speaker cert.</strong></td><td>সর্বোচ্চ <strong>14 দিন</strong>; পরামর্শ ঐচ্ছিক; <strong>Joint Sitting না</strong></td><td>সম্মতি বা স্থগিত (<em>ফেরত পাঠানো যায় না</em>)</td></tr>
      <tr><td><strong>Financial I (Art. 117(1))</strong></td><td><strong>কেবল LS</strong> + পূর্বানুমতি</td><td>Ordinary-র মতো পাস; <strong>Joint Sitting হ্যাঁ</strong></td><td>সম্মতি, স্থগিত বা একবার ফেরত</td></tr>
      <tr><td><strong>Financial II (Art. 117(3))</strong></td><td>যেকোনো কক্ষ (CFI ব্যয়); ভোটের আগে সুপারিশ</td><td>Ordinary-র মতো পাস; <strong>Joint Sitting হ্যাঁ</strong></td><td>সম্মতি, স্থগিত বা একবার ফেরত</td></tr>
      <tr><td><strong>Const. Amd. (Art. 368)</strong></td><td>যেকোনো কক্ষ; পূর্বানুমতি নয়</td><td>উভয় কক্ষে Special; <strong>Joint Sitting না</strong></td><td><strong>সম্মতি বাধ্যতামূলক</strong> (24th Amd., 1971)</td></tr>
    </tbody>
  </table>
</div>

[[visual:polity-bill-flow]]

<div class="hand-sheet">
  <div class="hand-row">
    <div>
      <h2 class="hand-sec">7. Budget (Art. 112) — 6 Stages &amp; Cut Motions</h2>
      <ul class="hand-list hand-check">
        <li><strong>1. Presentation:</strong> LS-এ একক Budget <em>(Rail Budget যুক্ত হয় FY 2017–18-এ)</em></li>
        <li><strong>2. General Discussion:</strong> উভয় কক্ষে; ভোট বা cut motion নেই</li>
        <li><strong>3. Scrutiny:</strong> <strong>24টি DRSC</strong> খতিয়ে দেখে (3–4 সপ্তাহ বিরতি)</li>
        <li><strong>4. Voting on Demands (কেবল LS):</strong> 3 Cut Motions &rarr; <mark>Policy (₹1)</mark> · <mark class="hand-blue">Economy (নির্দিষ্ট ₹)</mark> · <mark class="hand-green">Token (₹100)</mark></li>
        <li><strong>5. Appropriation Bill:</strong> CFI থেকে অর্থ তোলার আইনি ক্ষমতা</li>
        <li><strong>6. Finance Bill:</strong> কর প্রস্তাব — <strong>75 দিনের</strong> মধ্যে পাস</li>
      </ul>
    </div>
    <table class="hand-table">
      <thead>
        <tr>
          <th>3 Funds</th>
          <th>Art.</th>
          <th>Approval?</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>Consolidated Fund</strong></td><td>266(1)</td><td>হ্যাঁ (Approp. Act)</td></tr>
        <tr><td><strong>Public Account</strong></td><td>266(2)</td><td>না (নির্বাহী সিদ্ধান্ত)</td></tr>
        <tr><td><strong>Contingency Fund</strong></td><td>267</td><td>পরবর্তীতে (রাষ্ট্রপতি)</td></tr>
      </tbody>
    </table>
  </div>

  <div class="hand-row">
    <table class="hand-table">
      <thead>
        <tr>
          <th>LS Special Powers</th>
          <th>RS Special Powers</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>Money ও Fin-I বিল কেবল LS-এ শুরু</td><td><strong>Art. 249:</strong> State-List আইন (2/3)</td></tr>
        <tr><td>Speaker Money Bill প্রত্যয়ন করেন</td><td><strong>Art. 312:</strong> নতুন All-India Service (2/3)</td></tr>
        <tr><td>অনাস্থা প্রস্তাব (CoM অপসারণ)</td><td><strong>Art. 67(b):</strong> VP অপসারণ শুরু</td></tr>
        <tr><td>National Emergency বাতিল প্রস্তাব</td><td>—</td></tr>
      </tbody>
    </table>
    <div class="hand-sticky">
      <span class="hand-sticky-title">Privileges (Art. 105)</span>
      &#x2713; কক্ষে বাকস্বাধীনতা (SC/HC বিচারপতির আচরণ বাদে)<br />
      &#x2713; <strong>দেওয়ানি গ্রেপ্তার</strong> নয়: অধিবেশন &plusmn; <strong>40 দিন</strong><br />
      &#x2713; অধিবেশনে সাক্ষী/জুরি থেকে অব্যাহতি<br />
      &#x2713; অবমাননার শাস্তি; আদালতের বাইরে
    </div>
  </div>

  <div class="hand-rev">
    <div class="hand-rev-head">Quick Revision Box</div>
    <div class="hand-rev-body">
      <div>&#x2713; <strong>Quorum:</strong> 55 LS / 25 RS</div>
      <div>&#x2713; <strong>Absence limit:</strong> 60 দিন</div>
      <div>&#x2713; <strong>Money Bill RS time:</strong> 14 দিন</div>
      <div>&#x2713; <strong>Token Cut:</strong> ₹100 (Policy: ₹1)</div>
      <div>&#x2713; <strong>Finance Bill:</strong> 75 দিন</div>
      <div>&#x2713; <strong>Civil arrest shield:</strong> &plusmn;40 দিন</div>
    </div>
  </div>

  <h2 class="hand-sec">8. Assertion–Reason Practice</h2>
  <div class="hand-row">
    <div class="hand-mcq">
      <p><strong>A:</strong> Rajya Sabha-তে বিচারাধীন কিন্তু Lok Sabha পাস করেনি এমন বিল LS ভঙ্গ হলে বাতিল হয় না।</p>
      <p><strong>R:</strong> Rajya Sabha একটি স্থায়ী কক্ষ, এটি কখনো ভঙ্গ হয় না।</p>
      <ul class="hand-list">
        <li>(a) A ও R উভয়ই সত্য এবং R হলো A-এর সঠিক ব্যাখ্যা</li>
        <li>(b) উভয়ই সত্য, কিন্তু R ব্যাখ্যা নয়</li>
        <li>(c) A সত্য, R মিথ্যা</li>
        <li>(d) A মিথ্যা, R সত্য</li>
      </ul>
      <span class="hand-ans">Ans: (a)</span>
    </div>
    <div class="hand-oval-blue">
      <strong>Exam Trap Check!</strong>
      গ্রেপ্তার থেকে সুরক্ষা <strong>কেবল দেওয়ানি (civil) মামলায়</strong> — ফৌজদারি বা preventive detention-এ MP-দের গ্রেপ্তার করা যায়!
    </div>
  </div>
</div>`,
    keyTakeaways: [
      "104th Amendment (2019) Anglo-Indian মনোনয়ন বাতিল করায় LS সর্বোচ্চ আসন 550 (বর্তমান 543); RS সর্বোচ্চ 250 (বর্তমান 245)।",
      "Joint Sitting (Art. 108)-এ সভাপতিত্বের ক্রম: LS Speaker → LS Dy. Speaker → RS Dy. Chairman; RS Chairman (VP) কখনো নন।",
      "RS-এ বিচারাধীন ও LS-এ পাস না হওয়া বিল LS ভঙ্গ হলে বাতিল (lapse) হয় না।",
      "Cut Motions (কেবল LS): Policy Cut (₹1), Economy Cut (নির্দিষ্ট অঙ্ক) এবং Token Cut (₹100)।",
      "Privileges (Art. 105) অধিবেশনের ±40 দিন কেবল দেওয়ানি গ্রেপ্তারের বিরুদ্ধে সুরক্ষা দেয়।",
    ],
    quiz: [
      {
        question: "Article 108 অনুযায়ী Joint Sitting-এ কোন কর্মকর্তা কখনোই সভাপতিত্ব করেন না?",
        options: [
          "LS Speaker",
          "LS Deputy Speaker",
          "Rajya Sabha Chairman",
          "Rajya Sabha Deputy Chairman",
        ],
        correctIndex: 2,
        explanation:
          "ক্রম হলো LS Speaker → LS Dy. Speaker → RS Dy. Chairman। RS Chairman (Vice-President) কখনো সভাপতিত্ব করেন না।",
      },
      {
        question: "Lok Sabha ভঙ্গ হলে নিচের কোন বিলটি বাতিল (lapse) হয় না?",
        options: [
          "LS-এ বিচারাধীন বিল",
          "LS-এ পাস ও RS-এ বিচারাধীন বিল",
          "RS-এ বিচারাধীন ও LS-এ পাস না হওয়া বিল",
          "LS-এ মন্ত্রীর আনা বিল",
        ],
        correctIndex: 2,
        explanation:
          "RS-এ উত্থাপিত ও বিচারাধীন যে বিল এখনো LS পাস করেনি তা ভঙ্গের পরও টিকে থাকে।",
      },
      {
        question: "Token Cut Motion-এ Demand for Grant কত টাকা কমানোর প্রস্তাব করা হয়?",
        options: ["₹1", "₹100", "₹1,000", "10%"],
        correctIndex: 1,
        explanation:
          "Policy Cut মানে ₹1, Economy Cut মানে নির্দিষ্ট অঙ্ক, এবং Token Cut মানে ₹100 কমানোর প্রস্তাব।",
      },
    ],
  },

  "parliamentary-committees": {
    title: "Parliamentary Committees",
    summary:
      "Standing বনাম Ad-hoc কমিটি এবং তিনটি প্রধান আর্থিক কমিটির (Estimates, PAC, COPU) দ্রুত তুলনা।",
    contentHtml: `<div class="hand-sheet">
  <div class="hand-row">
    <div>
      <h2 class="hand-sec">1. Standing vs Ad-hoc Committees</h2>
      <ul class="hand-list hand-arrow">
        <li>বিস্তারিত ও নিরপেক্ষ যাচাইয়ের জন্য <strong>&ldquo;miniature Parliament&rdquo;</strong> হিসেবে কাজ করে</li>
        <li><strong>Standing Committees (স্থায়ী):</strong> Estimates, PAC, COPU, 24 DRSCs, SC/ST Welfare, Rules, Privileges, Business Advisory</li>
        <li><strong>Ad-hoc Committees (অস্থায়ী):</strong> কাজ শেষ হলে বিলুপ্ত — যেমন <strong>Joint Parliamentary Committee (JPC)</strong> ও Select Committees</li>
      </ul>
    </div>
    <div class="hand-oval">
      <strong>Common Golden Rule</strong>
      3টি আর্থিক কমিটিরই সাধারণ নিয়ম:<br />
      &#x2717; <strong>কোনো মন্ত্রী</strong> সদস্য হতে পারেন না<br />
      &#x2713; <strong>1 বছরের মেয়াদ</strong> (STV নির্বাচন)
    </div>
  </div>

  <h2 class="hand-sec">2. Quick Comparison Table: 3 Financial Committees</h2>
  <table class="hand-table">
    <thead>
      <tr>
        <th>Feature</th>
        <th>Estimates Committee</th>
        <th>Public Accounts Committee (PAC)</th>
        <th>Public Undertakings (COPU)</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>Started</strong></td><td>1950 (John Mathai)</td><td><mark>1921 (প্রাচীনতম — GoI Act 1919)</mark></td><td>1964 (Krishna Menon)</td></tr>
      <tr><td><strong>Total Members</strong></td><td><strong>30</strong> (<em>বৃহত্তম</em>)</td><td><strong>22</strong></td><td><strong>22</strong></td></tr>
      <tr><td><strong>House Split</strong></td><td><mark class="hand-pink">সব 30 জনই Lok Sabha</mark> (RS নেই)</td><td><strong>15 LS + 7 RS</strong></td><td><strong>15 LS + 7 RS</strong></td></tr>
      <tr><td><strong>Chairman</strong></td><td>Speaker নিয়োগ করেন (শাসক দল)</td><td>Speaker নিয়োগ করেন (LS — <strong>1967 থেকে বিরোধী দল</strong>)</td><td>Speaker নিয়োগ করেন (LS থেকে)</td></tr>
      <tr><td><strong>Core Role</strong></td><td><em>Continuous economy</em>: বাজেট প্রাক্কলনের দক্ষতা ও ব্যয় হ্রাস</td><td>Appropriation/Finance Accounts ও <strong>CAG রিপোর্টের</strong> post-mortem নিরীক্ষা</td><td>PSU রিপোর্ট, হিসাব, CAG নিরীক্ষা, দক্ষতা ও স্বায়ত্তশাসন</td></tr>
    </tbody>
  </table>

  <div class="hand-rev">
    <div class="hand-rev-head">Quick Revision Box</div>
    <div class="hand-rev-body">
      <div>&#x2713; <strong>Estimates:</strong> 30 (কেবল LS)</div>
      <div>&#x2713; <strong>PAC:</strong> 22 (15 LS + 7 RS)</div>
      <div>&#x2713; <strong>COPU:</strong> 22 (15 LS + 7 RS)</div>
      <div>&#x2713; <strong>Oldest:</strong> PAC (1921)</div>
      <div>&#x2713; <strong>PAC Chair:</strong> বিরোধী MP (1967 থেকে)</div>
      <div>&#x2713; <strong>Ministers allowed:</strong> কেউই নন</div>
    </div>
  </div>

  <h2 class="hand-sec">3. Assertion–Reason Practice</h2>
  <div class="hand-row">
    <div class="hand-mcq">
      <p><strong>A:</strong> Estimates Committee-তে Rajya Sabha-র কোনো প্রতিনিধিত্ব নেই।</p>
      <p><strong>R:</strong> Estimates Committee-র সব 30 জন সদস্য কেবল Lok Sabha থেকে নির্বাচিত হন।</p>
      <ul class="hand-list">
        <li>(a) A ও R উভয়ই সত্য এবং R হলো A-এর সঠিক ব্যাখ্যা</li>
        <li>(b) উভয়ই সত্য, কিন্তু R ব্যাখ্যা নয়</li>
        <li>(c) A সত্য, R মিথ্যা</li>
        <li>(d) A মিথ্যা, R সত্য</li>
      </ul>
      <span class="hand-ans">Ans: (a)</span>
    </div>
    <div class="hand-oval-blue">
      <strong>Exam Trap Check!</strong>
      মনে রাখুন <strong>30 – 22 – 22</strong>: Estimates (30 কেবল LS), PAC ও COPU (প্রত্যেকে 15 LS + 7 RS)!
    </div>
  </div>
</div>`,
    keyTakeaways: [
      "তিনটি আর্থিক কমিটির (Estimates, PAC, COPU) কোনোটিতেই মন্ত্রী সদস্য হতে পারেন না এবং সবার মেয়াদ 1 বছর।",
      "Estimates Committee বৃহত্তম (30 জন সদস্য — সবাই Lok Sabha থেকে); Rajya Sabha-র কোনো সদস্য নেই।",
      "PAC (1921, প্রাচীনতম) ও COPU (1964) প্রত্যেকেই 22 সদস্যের (15 LS + 7 RS)।",
      "1967 সাল থেকে প্রথা অনুযায়ী PAC-এর সভাপতি বিরোধী দলের একজন LS সদস্য হন।",
    ],
    quiz: [
      {
        question: "কোনটি বৃহত্তম Parliamentary Committee, যার সব সদস্য কেবল Lok Sabha থেকে আসে?",
        options: [
          "Public Accounts Committee",
          "Estimates Committee",
          "Committee on Public Undertakings",
          "Business Advisory Committee",
        ],
        correctIndex: 1,
        explanation:
          "Estimates Committee-তে 30 জন সদস্য আছেন এবং সবাই কেবল Lok Sabha থেকে নির্বাচিত হন।",
      },
      {
        question: "Public Accounts Committee (PAC)-এর গঠন কী?",
        options: [
          "কেবল 30 LS",
          "15 LS + 7 RS",
          "20 LS + 10 RS",
          "10 LS + 10 RS",
        ],
        correctIndex: 1,
        explanation:
          "PAC এবং COPU উভয়ই 22 সদস্যের: 15 জন Lok Sabha ও 7 জন Rajya Sabha।",
      },
      {
        question: "1967 সাল থেকে প্রথা অনুযায়ী PAC-এর Chairman কাকে নিয়োগ করা হয়?",
        options: [
          "শাসক দল থেকে",
          "বিরোধী দল থেকে",
          "Rajya Sabha থেকে",
          "Union Cabinet থেকে",
        ],
        correctIndex: 1,
        explanation:
          "1967 সাল থেকে LS Speaker বিরোধী দলের একজন LS সদস্যকে PAC Chairman নিয়োগ করেন।",
      },
    ],
  },

  "constitutional-bodies": {
    title: "Constitutional Bodies",
    summary:
      "Election Commission, UPSC/SPSC, Finance Commission, NCSC/NCST/NCBC, Linguistic Minorities, CAG, AGI ও Advocate General-এর তুলনা।",
    contentHtml: `<div class="hand-sheet">
  <h2 class="hand-sec">1. Quick Comparison Table: Constitutional Bodies</h2>
  <table class="hand-table">
    <thead>
      <tr>
        <th>Body</th>
        <th>Article</th>
        <th>Appointed By</th>
        <th>Tenure / Age</th>
        <th>Removal</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>Election Commission</strong></td><td>324</td><td>রাষ্ট্রপতি <em>(2023 প্যানেল)</em></td><td>6 বছর / <strong>65</strong></td><td>CEC: SC বিচারপতির মতো; ECs: CEC সুপারিশে</td></tr>
      <tr><td><strong>UPSC</strong></td><td>315–323</td><td>রাষ্ট্রপতি</td><td>6 বছর / <strong>65</strong></td><td>রাষ্ট্রপতি (SC তদন্ত বাধ্যতামূলক)</td></tr>
      <tr><td><strong>SPSC</strong></td><td>315–323</td><td>Governor</td><td>6 বছর / <strong>62</strong></td><td><strong>কেবল রাষ্ট্রপতি</strong></td></tr>
      <tr><td><strong>Finance Commission</strong></td><td>280</td><td>রাষ্ট্রপতি</td><td>রাষ্ট্রপতি নির্ধারণ করেন</td><td>পুনর্নিয়োগযোগ্য</td></tr>
      <tr><td><strong>NCSC / NCST / NCBC</strong></td><td>338 / 338A / 338B</td><td>রাষ্ট্রপতি</td><td>রাষ্ট্রপতি নির্ধারণ করেন</td><td>102nd Amd. NCBC যোগ করে</td></tr>
      <tr><td><strong>Linguistic Minorities</strong></td><td>350B</td><td>রাষ্ট্রপতি</td><td>—</td><td>HQ: Prayagraj (UP)</td></tr>
      <tr><td><strong>CAG</strong></td><td>148–151</td><td>রাষ্ট্রপতি</td><td>6 বছর / <strong>65</strong></td><td>SC বিচারপতির মতো (পরে সরকারি চাকরি নয়)</td></tr>
      <tr><td><strong>Attorney General</strong></td><td>76</td><td>রাষ্ট্রপতি</td><td>রাষ্ট্রপতির সন্তুষ্টি</td><td>রাষ্ট্রপতি</td></tr>
      <tr><td><strong>Advocate General</strong></td><td>165</td><td>Governor</td><td>Governor-এর সন্তুষ্টি</td><td>Governor</td></tr>
    </tbody>
  </table>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">2. Election Commission (Art. 324)</h2>
      <ul class="hand-list">
        <li>নির্বাচন পরিচালনা: <strong>পার্লামেন্ট, রাজ্য আইনসভা, রাষ্ট্রপতি ও উপরাষ্ট্রপতি</strong> (<em>পঞ্চায়েত/পৌরসভা নয়</em>)</li>
        <li><strong>2023 Act প্যানেল:</strong> <strong>PM + কেন্দ্রীয় Cabinet মন্ত্রী + LoP LS</strong></li>
        <li>কাজ: সীমানা নির্ধারণ, ভোটার তালিকা, সময়সূচি, দলীয় স্বীকৃতি/প্রতীক, Model Code of Conduct, MP/MLA অযোগ্যতার পরামর্শ, Art. 356 &gt;1 বছর প্রত্যয়ন</li>
        <li><em>সীমাবদ্ধতা:</em> অবসরপ্রাপ্ত EC-দের সরকারি চাকরিতে <strong>বাধা নেই</strong></li>
      </ul>
    </div>
    <div class="hand-sticky">
      <span class="hand-sticky-title">UPSC vs SPSC</span>
      &#x2713; উভয়েই <strong>অর্ধেক সদস্যের</strong> <strong>10+ বছর</strong> সরকারি অভিজ্ঞতা চাই<br />
      &#x2713; <strong>UPSC Chair:</strong> পরে সরকারি চাকরি নয়<br />
      &#x2713; <strong>SPSC:</strong> Governor নিয়োগ করেন, <strong>রাষ্ট্রপতি সরান!</strong>
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">3. Finance Comm. (280) &amp; NCSC / NCST / NCBC</h2>
      <ul class="hand-list hand-check">
        <li><strong>Finance Comm. (quasi-judicial):</strong> 1 Chair (<em>জনবিষয়ক অভিজ্ঞ</em>) + 4 বিশেষজ্ঞ (<em>HC বিচারপতি, অর্থ/হিসাব, প্রশাসন, অর্থনীতি</em>) &rarr; কর বণ্টন, অনুদান ও স্থানীয় সংস্থার তহবিল</li>
        <li><strong>NCSC (338) ও NCST (338A):</strong> 2004-এ বিভক্ত (<strong>89th Amd., 2003</strong>) · <strong>NCBC (338B):</strong> <strong>102nd Amd., 2018</strong> · সবই 5-সদস্যের (Chair + VC + 3) ও দেওয়ানি আদালতের ক্ষমতাসম্পন্ন</li>
        <li><strong>NCST বাড়তি:</strong> PESA Act (1996), বনজ সম্পদ মালিকানা, খনিজ/জল অধিকার</li>
        <li><strong>Linguistic Minorities (350B, 1957):</strong> HQ <strong>Prayagraj</strong> · আঞ্চলিক: <strong>Belgaum, Chennai, Kolkata</strong></li>
      </ul>
    </div>
    <div class="hand-oval">
      <strong>CAG Key Facts (148–151)</strong>
      <b>3টি রিপোর্ট</b> &rarr; Pres &rarr; PAC:<br />
      1. Appropriation Accounts<br />
      2. Finance Accounts<br />
      3. Public Undertakings<br />
      <small>প্রধানত <strong>Auditor</strong>, Comptroller নন!</small>
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">4. CAG (Art. 148–151) &amp; Law Officers (Art. 76 / 165)</h2>
      <ul class="hand-list">
        <li><strong>CAG:</strong> CFI, State CF, Contingency, Public Account, PSU নিরীক্ষা · হিসাবের ফর্ম (<strong>Art. 150</strong>) · নিট কর প্রত্যয়ন (<strong>Art. 279, চূড়ান্ত</strong>) · <strong>অবসরের পর কোনো সরকারি চাকরি নয়</strong></li>
        <li><strong>Attorney General (Art. 76):</strong> SC বিচারপতির যোগ্য · <strong>সব ভারতীয় আদালতে</strong> শুনানির অধিকার · পার্লামেন্টে বলতে পারেন (<strong>ভোট নেই</strong>) · GoI অনুমতি ছাড়া ফৌজদারি আসামির পক্ষে দাঁড়াতে পারেন না · <strong>Private practice বৈধ</strong></li>
        <li><strong>Advocate General (Art. 165):</strong> HC বিচারপতির যোগ্য · <strong>রাজ্য</strong> স্তরে একই ভূমিকা ও সীমা</li>
      </ul>
    </div>
    <div class="hand-oval-green">
      <strong>No Minister Represents CAG</strong>
      CAG <strong>কেবল পার্লামেন্টের</strong> কাছে দায়বদ্ধ — কোনো মন্ত্রী CAG-এর পক্ষ নিতে পারেন না!
    </div>
  </div>

  <div class="hand-rev">
    <div class="hand-rev-head">Quick Revision Box</div>
    <div class="hand-rev-body">
      <div>&#x2713; <strong>EC excludes:</strong> স্থানীয় নির্বাচন</div>
      <div>&#x2713; <strong>SPSC age:</strong> 62 বছর (UPSC: 65)</div>
      <div>&#x2713; <strong>NCBC Article:</strong> 338B (102nd Amd.)</div>
      <div>&#x2713; <strong>CAG Art. 279:</strong> চূড়ান্ত কর শংসাপত্র</div>
      <div>&#x2713; <strong>AGI / AG:</strong> সন্তুষ্টি মেয়াদ, ভোট নেই</div>
      <div>&#x2713; <strong>350B HQ:</strong> Prayagraj (UP)</div>
    </div>
  </div>
</div>

[[visual:polity-bodies-map]]

<div class="hand-sheet">
  <h2 class="hand-sec">5. Assertion–Reason Practice</h2>
  <div class="hand-row">
    <div class="hand-mcq">
      <p><strong>A:</strong> ভারতের CAG Consolidated Fund থেকে টাকা ছাড়ার প্রক্রিয়া নিয়ন্ত্রণ করেন না।</p>
      <p><strong>R:</strong> বিভাগগুলি CAG-এর পূর্বানুমতি ছাড়াই চেক ইস্যু করতে পারে; ভারতে তাঁর ভূমিকা মূলত একজন নিরীক্ষকের (auditor)।</p>
      <ul class="hand-list">
        <li>(a) A ও R উভয়ই সত্য এবং R হলো A-এর সঠিক ব্যাখ্যা</li>
        <li>(b) উভয়ই সত্য, কিন্তু R ব্যাখ্যা নয়</li>
        <li>(c) A সত্য, R মিথ্যা</li>
        <li>(d) A মিথ্যা, R সত্য</li>
      </ul>
      <span class="hand-ans">Ans: (a)</span>
    </div>
    <div class="hand-oval-blue">
      <strong>Exam Trap Check!</strong>
      Attorney General-এর <strong>private legal practice নিষিদ্ধ নয়</strong> — কেবল GoI-এর বিরুদ্ধে লড়তে পারেন না!
    </div>
  </div>
</div>`,
    keyTakeaways: [
      "Election Commission পঞ্চায়েত/পৌরসভা নির্বাচন করে না; 2023 Act অনুযায়ী নির্বাচন প্যানেল: PM + Cabinet মন্ত্রী + LoP LS।",
      "SPSC সদস্যদের Governor নিয়োগ করেন, কিন্তু অপসারণ কেবল রাষ্ট্রপতিই করতে পারেন (বয়সসীমা 62; UPSC-তে 65)।",
      "89th Amendment (2003) NCSC ও NCST আলাদা করে এবং 102nd Amendment (2018) NCBC (Art. 338B) যুক্ত করে।",
      "CAG (Art. 148–151) PAC-এর 'guide, friend & philosopher'; তাঁর তিনটি রিপোর্ট রাষ্ট্রপতি পার্লামেন্টে পেশ করেন।",
    ],
    quiz: [
      {
        question: "State Public Service Commission (SPSC)-এর সদস্যদের Governor নিয়োগ করেন, কিন্তু কে অপসারণ করেন?",
        options: [
          "Governor",
          "হাইকোর্টের প্রধান বিচারপতি",
          "রাষ্ট্রপতি",
          "রাজ্য বিধানসভা",
        ],
        correctIndex: 2,
        explanation:
          "SHRC-র মতোই SPSC-র সদস্যদের Governor নিয়োগ করেন, কিন্তু কেবল রাষ্ট্রপতি অপসারণ করতে পারেন।",
      },
      {
        question: "কোন সংশোধনী দ্বারা NCBC-কে সাংবিধানিক মর্যাদা (Article 338B) দেওয়া হয়?",
        options: [
          "89th Amendment, 2003",
          "97th Amendment, 2011",
          "101st Amendment, 2016",
          "102nd Amendment, 2018",
        ],
        correctIndex: 3,
        explanation:
          "89th Amendment (2003) NCSC ও NCST আলাদা করে; 102nd Amendment (2018) Article 338B (NCBC) যুক্ত করে।",
      },
      {
        question: "কোন কর্মকর্তা PAC-এর 'guide, friend, and philosopher' হিসেবে পরিচিত?",
        options: [
          "Attorney General of India",
          "Comptroller & Auditor General (CAG)",
          "Finance Commission Chairman",
          "Cabinet Secretary",
        ],
        correctIndex: 1,
        explanation:
          "CAG-এর তিনটি নিরীক্ষা রিপোর্ট রাষ্ট্রপতির মাধ্যমে পার্লামেন্টে পেশ হয় এবং PAC সেগুলি পরীক্ষা করে।",
      },
    ],
  },

  "non-constitutional-bodies": {
    title: "Non-Constitutional Bodies",
    summary:
      "Planning Commission, NITI Aayog, NDC, NHRC/SHRC (2019 সংশোধনী), CIC/SIC (RTI 2019), CVC ও CBI-এর তুলনা।",
    contentHtml: `<div class="hand-sheet">
  <h2 class="hand-sec">1. Quick Comparison Table: Non-Constitutional Bodies</h2>
  <table class="hand-table">
    <thead>
      <tr>
        <th>Body</th>
        <th>Status &amp; Origin</th>
        <th>Selection Panel</th>
        <th>Tenure / Age</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>Planning Comm. &rarr; NITI Aayog</strong></td><td>নির্বাহী প্রস্তাব (1950 &rarr; <strong>1 Jan 2015</strong>)</td><td>PM (Chair)</td><td>—</td></tr>
      <tr><td><strong>NDC</strong></td><td>নির্বাহী প্রস্তাব (Aug 1952)</td><td>PM + Union Cabinet + সব CM</td><td>2015-এর পর নিষ্ক্রিয়</td></tr>
      <tr><td><strong>NHRC</strong></td><td>Statutory (1993 Act, amd. 2019)</td><td><strong>6-সদস্য</strong> (PM, LS Spkr, RS Dy Ch, HM, দুই LoP)</td><td><mark>3 বছর / 70</mark> (পুনর্নিয়োগ বৈধ)</td></tr>
      <tr><td><strong>SHRC</strong></td><td>Statutory (1993 Act, amd. 2019)</td><td>Governor নিয়োগ; <strong>রাষ্ট্রপতি অপসারণ</strong></td><td><strong>3 বছর / 70</strong></td></tr>
      <tr><td><strong>CIC / SIC</strong></td><td>Statutory (RTI Act, 2005; amd. 2019)</td><td>3-সদস্য (PM/CM, LoP, 1 মন্ত্রী)</td><td>CG ঠিক করে (<strong>3 বছর / 65</strong>)</td></tr>
      <tr><td><strong>CVC</strong></td><td>1964; Statutory (<strong>2003 Act</strong>)</td><td>PM + Home Minister + LoP LS</td><td><strong>4 বছর / 65</strong></td></tr>
      <tr><td><strong>CBI</strong></td><td><strong>Non-statutory</strong> (DSPE Act, 1946)</td><td>Director: <strong>PM + LoP LS + CJI</strong></td><td>ন্যূনতম <strong>2 বছর</strong></td></tr>
    </tbody>
  </table>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">2. Planning Commission, NITI Aayog &amp; NDC</h2>
      <ul class="hand-list">
        <li><strong>Planning Commission (Mar 1950):</strong> সাংবিধানিক বা সংবিধিবদ্ধ নয় · PM (Chair) + Dy. Chair &rarr; স্থলাভিষিক্ত <mark class="hand-green">NITI Aayog (1 Jan 2015)</mark></li>
        <li><strong>NITI Aayog:</strong> Bottom-up নীতি থিঙ্ক ট্যাঙ্ক · <strong>Governing Council</strong> = PM + সব রাজ্য/UT CM + Lt. Governors</li>
        <li><strong>NDC (Aug 1952):</strong> ঐতিহাসিকভাবে সর্বোচ্চ পরিকল্পনা সংস্থা; PC সচিব NDC সচিব হিসেবে কাজ করতেন</li>
      </ul>
    </div>
    <div class="hand-sticky">
      <span class="hand-sticky-title">NHRC 2019 Changes!</span>
      &#x2713; Chair: অবসরপ্রাপ্ত CJI <strong>অথবা SC বিচারপতি</strong><br />
      &#x2713; বিশেষজ্ঞ সদস্য: 2 &rarr; <strong>3</strong> (কমপক্ষে 1 নারী)<br />
      &#x2713; Ex-officio: 4 &rarr; <strong>7</strong> (যোগ: NCBC, NCPCR, CCPD)<br />
      &#x2713; মেয়াদ: 5 বছর &rarr; <strong>3 বছর / 70</strong>
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">3. NHRC &amp; SHRC (1993 Act)</h2>
      <ul class="hand-list hand-check">
        <li><strong>NHRC:</strong> দেওয়ানি আদালতের ক্ষমতা · ঘটনার <strong>1 বছরের মধ্যে</strong> অভিযোগ · সুপারিশমূলক (<em>বাধ্যতামূলক নয়</em>) · কারাগার পরিদর্শন</li>
        <li><strong>SHRC:</strong> এখতিয়ার = <strong>কেবল State ও Concurrent List</strong> · Chair (অবসরপ্রাপ্ত HC CJ বা বিচারপতি) + 2 সদস্য</li>
        <li><strong>মূল ফাঁদ:</strong> SHRC <strong>Governor নিয়োগ করেন, কেবল রাষ্ট্রপতি অপসারণ করেন!</strong></li>
      </ul>
    </div>
    <div class="hand-oval">
      <strong>RTI 2019 Update</strong>
      স্থির 5 বছরের মেয়াদ বাতিল।<br />
      <b>কেন্দ্রীয় সরকার</b> এখন CIC, IC, SIC ও State IC-দের মেয়াদ ও বেতন নির্ধারণ করে!<br />
      <small>বিধি: 3 বছর / 65 বছর</small>
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">4. CIC/SIC, CVC &amp; CBI</h2>
      <ul class="hand-list">
        <li><strong>CIC / SIC:</strong> প্রধান + <strong>সর্বোচ্চ 10 জন IC</strong> · দেওয়ানি আদালতের ক্ষমতা · <em>suo-motu</em> তদন্ত · সব সরকারি নথি দেখার ক্ষমতা</li>
        <li><strong>CVC (Santhanam Comm., 1964; Act 2003):</strong> 1 CVC + <strong>সর্বোচ্চ 2 জন VC</strong> · 3টি শাখা: <em>Secretariat, CTE, Departmental Inquiries</em> · HQ দিল্লি</li>
        <li><strong>CBI (DSPE Act, 1946):</strong> Statutory নয় · <strong>2 বছরের মেয়াদ</strong> · কেন্দ্রীয় দুর্নীতি, অর্থনৈতিক অপরাধ ও রাজ্যের সম্মতি/আদালতের নির্দেশে তদন্ত</li>
      </ul>
    </div>
    <div class="hand-oval-green">
      <strong>CBI Selection Split</strong>
      <b>Director:</b> PM + LoP LS + CJI (Lokpal Act, 2013)<br />
      <b>SP ও তদূর্ধ্ব:</b> CVC-নেতৃত্বাধীন প্যানেল
    </div>
  </div>

  <div class="hand-rev">
    <div class="hand-rev-head">Quick Revision Box</div>
    <div class="hand-rev-body">
      <div>&#x2713; <strong>NITI Aayog:</strong> 1 Jan 2015</div>
      <div>&#x2713; <strong>NHRC/SHRC:</strong> 3 বছর / 70 (1-বছর সীমা)</div>
      <div>&#x2713; <strong>SHRC removal:</strong> কেবল রাষ্ট্রপতি</div>
      <div>&#x2713; <strong>CIC max:</strong> Chief + 10 ICs</div>
      <div>&#x2713; <strong>CVC:</strong> 4 বছর / 65 (Act 2003)</div>
      <div>&#x2713; <strong>CBI power:</strong> DSPE Act, 1946</div>
    </div>
  </div>

  <h2 class="hand-sec">5. Assertion–Reason Practice</h2>
  <div class="hand-row">
    <div class="hand-mcq">
      <p><strong>A:</strong> CBI হলো CVC Act, 2003 দ্বারা সৃষ্ট একটি statutory সংস্থা।</p>
      <p><strong>R:</strong> CBI তার তদন্ত ক্ষমতা Delhi Special Police Establishment Act, 1946 থেকে পায়।</p>
      <ul class="hand-list">
        <li>(a) A ও R উভয়ই সত্য এবং R হলো A-এর সঠিক ব্যাখ্যা</li>
        <li>(b) উভয়ই সত্য, কিন্তু R ব্যাখ্যা নয়</li>
        <li>(c) A সত্য, R মিথ্যা</li>
        <li>(d) A মিথ্যা, R সত্য</li>
      </ul>
      <span class="hand-ans">Ans: (d)</span>
    </div>
    <div class="hand-oval-blue">
      <strong>Exam Trap Check!</strong>
      <strong>SHRC</strong> ও <strong>SPSC</strong> উভয়েরই একই নিয়ম: <em>Governor নিয়োগ করেন, রাষ্ট্রপতি অপসারণ করেন!</em>
    </div>
  </div>
</div>`,
    keyTakeaways: [
      "1 January 2015 তারিখে কেন্দ্রীয় মন্ত্রিসভার প্রস্তাবে Planning Commission-এর জায়গায় NITI Aayog গঠিত হয়।",
      "2019 Amendment অনুযায়ী NHRC ও SHRC-এর মেয়াদ 3 বছর বা 70 বছর বয়স এবং পুনর্নিয়োগ বৈধ।",
      "RTI Amendment 2019 অনুযায়ী CIC ও SIC-দের মেয়াদ ও বেতন এখন কেন্দ্রীয় সরকার নির্ধারণ করে (3 বছর / 65)।",
      "CBI নিজস্ব আইনে সৃষ্ট statutory সংস্থা নয়; এর ক্ষমতা DSPE Act, 1946 থেকে আসে এবং Director বাছাই করেন PM + LoP LS + CJI।",
    ],
    quiz: [
      {
        question: "1 January 2015-এ Planning Commission-এর জায়গায় কোন সংস্থা গঠিত হয়?",
        options: [
          "National Development Council",
          "NITI Aayog",
          "Finance Commission",
          "Inter-State Council",
        ],
        correctIndex: 1,
        explanation:
          "1 January 2015 তারিখে কেন্দ্রীয় মন্ত্রিসভার প্রস্তাবে NITI Aayog গঠিত হয়।",
      },
      {
        question: "Protection of Human Rights (Amendment) Act, 2019 অনুযায়ী NHRC সদস্যদের মেয়াদ কত?",
        options: [
          "3 বছর বা 70 বছর বয়স",
          "4 বছর বা 65 বছর বয়স",
          "5 বছর বা 70 বছর বয়স",
          "6 বছর বা 65 বছর বয়স",
        ],
        correctIndex: 0,
        explanation:
          "2019 সংশোধনী NHRC ও SHRC-এর মেয়াদ 5 বছর থেকে কমিয়ে 3 বছর (বা 70 বছর) করেছে।",
      },
      {
        question: "CBI তার তদন্ত ক্ষমতা কোন আইন থেকে পায়?",
        options: [
          "CVC Act, 2003",
          "Delhi Special Police Establishment (DSPE) Act, 1946",
          "RTI Act, 2005",
          "Constitution Article 312",
        ],
        correctIndex: 1,
        explanation:
          "CBI সরাসরি নিজস্ব আইনে তৈরি statutory সংস্থা নয়; এর আইনি ভিত্তি DSPE Act, 1946।",
      },
    ],
  },

  governor: {
    title: "Governor",
    summary:
      "Governor-এর দ্বৈত ভূমিকা, নিয়োগ ও শপথ (Art. 153–159), 4 ধরনের ক্ষমতা, Art. 200 বিল বিকল্প এবং Art. 161 ক্ষমার সীমা।",
    contentHtml: `<div class="hand-sheet">
  <div class="hand-row">
    <div>
      <h2 class="hand-sec">1. Dual Role, Appointment &amp; Term (Art. 153–159)</h2>
      <ul class="hand-list hand-arrow">
        <li><strong>দ্বৈত ভূমিকা:</strong> রাজ্যের নামমাত্র প্রধান <strong>এবং</strong> কেন্দ্রের প্রতিনিধি (<em>Canadian মডেল — নিযুক্ত, নির্বাচিত নন</em>)</li>
        <li><strong>Common Governor:</strong> 1 ব্যক্তি 2+ রাজ্যের Governor হতে পারেন (<strong>7th Amd., 1956</strong>)</li>
        <li><strong>রাষ্ট্রপতি</strong> নিয়োগ করেন; প্রথা অনুযায়ী CM-এর সাথে পরামর্শ করা হয়</li>
        <li><strong>মাত্র 2টি যোগ্যতা (Art. 157):</strong> ভারতের নাগরিক + বয়স <strong>35+</strong></li>
        <li><strong>শপথ (Art. 159):</strong> <mark>সংশ্লিষ্ট রাজ্যের HC প্রধান বিচারপতি</mark></li>
        <li><strong>মেয়াদ (Art. 156):</strong> 5 বছর — <mark class="hand-pink">রাষ্ট্রপতির সন্তুষ্টি সাপেক্ষে</mark> (নির্দিষ্ট নিরাপত্তা নেই, বদলি ও পুনর্নিয়োগযোগ্য)</li>
      </ul>
    </div>
    <div class="hand-oval">
      <strong>Independent Office</strong>
      SC রায় (1979): Governor কেন্দ্রীয় সরকারের <strong>অধীনস্থ নন</strong>।<br />
      <em>B. P. Singhal (2010):</em> খেয়ালখুশিমতো সরানো যাবে না!
    </div>
  </div>

  <h2 class="hand-sec">2. Four Major Powers of the Governor</h2>
  <table class="hand-table">
    <thead>
      <tr>
        <th>Power</th>
        <th>Core Scope</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>Executive</strong></td><td>রাজ্যের সব কাজ তাঁর নামে; CM, মন্ত্রী, AG, SEC, SPSC নিয়োগ (অপসারণ করতে পারেন না); <strong>রাজ্য বিশ্ববিদ্যালয়ের Chancellor</strong>; <strong>Art. 356</strong> সুপারিশ</td></tr>
      <tr><td><strong>Legislative</strong></td><td>অধিবেশন আহ্বান/স্থগিত ও বিধানসভা ভঙ্গ; <strong>1/6 MLC</strong> মনোনয়ন <em>(Anglo-Indian বাতিল, 104th Amd.)</em>; <strong>Ordinance (Art. 213)</strong>; <strong>বিলে 4টি বিকল্প (Art. 200)</strong></td></tr>
      <tr><td><strong>Financial</strong></td><td>রাজ্য বাজেট; Money Bill ও অনুদানে পূর্বানুমতি; State Contingency Fund; প্রতি 5 বছরে <strong>State Finance Commission</strong></td></tr>
      <tr><td><strong>Judicial (Art. 161)</strong></td><td><strong>রাজ্য আইনে</strong> ক্ষমা/মওকুফ/লঘুকরণ; HC বিচারপতি নিয়োগে পরামর্শ; HC-এর সাথে পরামর্শে <strong>District Judges</strong> নিয়োগ</td></tr>
    </tbody>
  </table>

  <div class="hand-row">
    <div class="hand-sticky">
      <span class="hand-sticky-title">4 Options on State Bills (Art. 200)</span>
      &#x2713; সম্মতি দেওয়া<br />
      &#x2713; সম্মতি স্থগিত রাখা<br />
      &#x2713; একবার ফেরত পাঠানো (<em>Money Bill নয়</em>)<br />
      &#x2713; <strong>রাষ্ট্রপতির বিবেচনার জন্য সংরক্ষণ</strong>
    </div>
    <div class="hand-oval-green">
      <strong>2 Limits vs President!</strong>
      1. <strong>মৃত্যুদণ্ড ক্ষমা করতে পারেন না</strong> (স্থগিত/লঘু করতে পারেন)<br />
      2. <strong>Court-martial</strong>-এ কোনো ক্ষমতা নেই
    </div>
  </div>

  <div class="hand-rev">
    <div class="hand-rev-head">Quick Revision Box</div>
    <div class="hand-rev-body">
      <div>&#x2713; <strong>Qualifications:</strong> নাগরিক + 35 বছর</div>
      <div>&#x2713; <strong>Oath by:</strong> রাজ্য HC প্রধান বিচারপতি</div>
      <div>&#x2713; <strong>Tenure:</strong> 5 বছর (Pres. সন্তুষ্টি)</div>
      <div>&#x2713; <strong>Ordinance:</strong> Art. 213</div>
      <div>&#x2713; <strong>Pardon:</strong> Art. 161 (মৃত্যুদণ্ড ক্ষমা নয়)</div>
      <div>&#x2713; <strong>LC nomination:</strong> 1/6 সদস্য</div>
    </div>
  </div>

  <h2 class="hand-sec">3. Assertion–Reason Practice</h2>
  <div class="hand-row">
    <div class="hand-mcq">
      <p><strong>A:</strong> একজন রাজ্যপাল রাজ্য আইনের অধীনে দেওয়া মৃত্যুদণ্ড ক্ষমা (pardon) করতে পারেন না।</p>
      <p><strong>R:</strong> কেবল ভারতের রাষ্ট্রপতিই মৃত্যুদণ্ড ও court-martial দণ্ড ক্ষমা করার ক্ষমতা রাখেন।</p>
      <ul class="hand-list">
        <li>(a) A ও R উভয়ই সত্য এবং R হলো A-এর সঠিক ব্যাখ্যা</li>
        <li>(b) উভয়ই সত্য, কিন্তু R ব্যাখ্যা নয়</li>
        <li>(c) A সত্য, R মিথ্যা</li>
        <li>(d) A মিথ্যা, R সত্য</li>
      </ul>
      <span class="hand-ans">Ans: (a)</span>
    </div>
    <div class="hand-oval-blue">
      <strong>Exam Trap Check!</strong>
      Governor-এর <strong>শপথ</strong> পড়ান <strong>HC প্রধান বিচারপতি</strong> — রাষ্ট্রপতি নন (যদিও রাষ্ট্রপতি নিয়োগ করেন)!
    </div>
  </div>
</div>`,
    keyTakeaways: [
      "7th Amendment (1956) অনুযায়ী একই ব্যক্তি একাধিক রাজ্যের Governor হতে পারেন; যোগ্যতা মাত্র 2টি: নাগরিক + 35 বছর।",
      "Governor-কে নিয়োগ করেন রাষ্ট্রপতি, তবে শপথ পড়ান সংশ্লিষ্ট রাজ্যের High Court প্রধান বিচারপতি (Art. 159)।",
      "Art. 200 অনুযায়ী রাজ্য বিলে Governor-এর 4টি বিকল্প রয়েছে, যার মধ্যে রাষ্ট্রপতির জন্য সংরক্ষণ অন্যতম।",
      "Art. 161 অনুযায়ী Governor মৃত্যুদণ্ড ক্ষমা করতে পারেন না এবং court-martial-এ তাঁর কোনো ক্ষমতা নেই।",
    ],
    quiz: [
      {
        question: "একজন State Governor-কে পদের শপথ কে পাঠ করান?",
        options: [
          "ভারতের রাষ্ট্রপতি",
          "Chief Justice of India",
          "সংশ্লিষ্ট রাজ্যের High Court প্রধান বিচারপতি",
          "রাজ্য বিধানসভার Speaker",
        ],
        correctIndex: 2,
        explanation:
          "Article 159 অনুযায়ী সংশ্লিষ্ট রাজ্যের High Court প্রধান বিচারপতি শপথ পাঠ করান।",
      },
      {
        question: "Article 161 অনুযায়ী কোন ক্ষমার ক্ষমতা Governor-এর নেই?",
        options: [
          "রাজ্য আইনের দণ্ডের remission",
          "রাজ্য আইনের দণ্ডের commutation",
          "মৃত্যুদণ্ড বা court-martial দণ্ড ক্ষমা করা",
          "Reprieve দেওয়া",
        ],
        correctIndex: 2,
        explanation:
          "Governor মৃত্যুদণ্ড ক্ষমা করতে পারেন না এবং court-martial দণ্ডে কোনো ক্ষমতা রাখেন না।",
      },
      {
        question: "কোন সংশোধনী একই ব্যক্তিকে দুই বা ততোধিক রাজ্যের Governor হওয়ার অনুমতি দেয়?",
        options: [
          "1st Amendment, 1951",
          "7th Amendment, 1956",
          "42nd Amendment, 1976",
          "91st Amendment, 2003",
        ],
        correctIndex: 1,
        explanation:
          "7th Amendment Act, 1956 একাধিক রাজ্যের জন্য common Governor ও common High Court অনুমোদন করে।",
      },
    ],
  },
};
