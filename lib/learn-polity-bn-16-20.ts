import type { BengaliChapterOverlay } from "./learn-polity-bn";

export const POLITY_BN_16_20: Record<string, BengaliChapterOverlay> = {
  "president-and-parliamentary-forums": {
    title: "President & Parliamentary Forums",
    summary:
      "রাষ্ট্রপতির নির্বাচন, impeachment (Art. 61), ক্ষমতা, Ordinance (Art. 123), Pardon (Art. 72), Veto এবং 8টি Parliamentary Forums।",
    contentHtml: `<div class="hand-sheet">
  <div class="hand-row">
    <div>
      <h2 class="hand-sec">1. Election &amp; Electoral College (Art. 54–55)</h2>
      <ul class="hand-list hand-arrow">
        <li>Union Executive = <strong>President + VP + PM + CoM + AGI</strong></li>
        <li>পরোক্ষ নির্বাচন — <mark>proportional representation (STV)</mark> ও গোপন ব্যালট</li>
        <li><strong>ভোট দেন:</strong> নির্বাচিত MP (LS ও RS) + নির্বাচিত রাজ্য MLA + <mark class="hand-blue">Delhi ও Puducherry-র</mark> নির্বাচিত MLA (<em>70th Amd., 1992</em>)</li>
        <li><strong>বাদ পড়েন:</strong> মনোনীত MP/MLA ও সব MLC (Legislative Councils)</li>
      </ul>
    </div>
    <div class="hand-sticky">
      <span class="hand-sticky-title">Vote &amp; Quota Formulas</span>
      <strong>MLA Vote</strong> = (রাজ্যের জনসংখ্যা &divide; নির্বাচিত MLA) &times; 1/1000<br />
      <strong>MP Vote</strong> = মোট MLA মূল্য &divide; নির্বাচিত MP<br />
      <strong>Quota</strong> = [বৈধ ভোট &divide; (পদ + 1)] + 1<br />
      <small>জনসংখ্যা স্থির: <strong>1971 Census</strong></small>
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">2. Qualifications, Oath &amp; Immunities</h2>
      <ul class="hand-list">
        <li><strong>যোগ্যতা (Art. 58):</strong> নাগরিক · বয়স <strong>35+</strong> · <strong>Lok Sabha</strong>-র যোগ্য · লাভজনক পদ নয়</li>
        <li><strong>মনোনয়ন:</strong> <strong>50 proposer + 50 seconder</strong> · জামানত: RBI-তে <strong>₹15,000</strong> (&lt;1/6 ভোট হলে বাজেয়াপ্ত)</li>
        <li><strong>শপথ (Art. 60):</strong> <mark>Chief Justice of India</mark> (বা জ্যেষ্ঠতম SC বিচারপতি)</li>
        <li><strong>দায়মুক্তি (Art. 361):</strong> পদে থাকাকালীন ফৌজদারি মামলা/গ্রেপ্তার নয় · দেওয়ানি মামলায় <strong>2 মাসের নোটিশ</strong></li>
      </ul>
    </div>
    <div class="hand-oval">
      <strong>Vacancy Rule</strong>
      <strong>6 মাসের</strong> মধ্যে নির্বাচন।<br />
      ভারপ্রাপ্ত রাষ্ট্রপতি: <b>VP</b> &rarr; <b>CJI</b> &rarr; জ্যেষ্ঠতম SC বিচারপতি।<br />
      <small>বিরোধের বিচার কেবল SC করে</small>
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">3. Impeachment Procedure (Article 61)</h2>
      <ul class="hand-list hand-check">
        <li><strong>কারণ:</strong> <em>&ldquo;Violation of the Constitution&rdquo;</em> (সংজ্ঞায়িত নয়)</li>
        <li><strong>যেকোনো কক্ষে</strong> শুরু · <strong>1/4 সদস্যের</strong> স্বাক্ষর · <strong>14 দিনের পূর্ব নোটিশ</strong></li>
        <li>প্রস্তাবিত কক্ষে <mark class="hand-pink">মোট সদস্যের 2/3 অংশে</mark> পাস হতে হবে</li>
        <li>অন্য কক্ষে তদন্তের পর <strong>মোট সদস্যের 2/3 অংশে</strong> পাস হলে অপসারণ</li>
      </ul>
    </div>
    <div class="hand-oval-green">
      <strong>Participation Paradox!</strong>
      <b>মনোনীত MP:</b> নির্বাচনে ভোট নেই &middot; Impeachment-এ <strong>আছেন</strong>।<br />
      <b>রাজ্য MLA:</b> নির্বাচনে ভোট আছে &middot; Impeachment-এ <strong>নেই</strong>!
    </div>
  </div>

  <h2 class="hand-sec">4. Key Powers &amp; Functions</h2>
  <table class="hand-table">
    <thead>
      <tr>
        <th>Category</th>
        <th>Signature Powers</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>Executive</strong></td><td>GoI-এর সব কাজ তাঁর নামে; PM, মন্ত্রী, AGI, CAG, CEC, UPSC, Governor, Finance Comm. নিয়োগ করেন</td></tr>
      <tr><td><strong>Legislative</strong></td><td>পার্লামেন্ট আহ্বান/স্থগিত ও LS ভঙ্গ; Joint Sitting; <strong>12 জন RS সদস্য</strong> মনোনয়ন <em>(2 Anglo-Indian বাতিল, 104th Amd., 2019)</em>; Budget ও রিপোর্ট পেশ</td></tr>
      <tr><td><strong>Diplomatic &amp; Military</strong></td><td>আন্তর্জাতিক চুক্তি তাঁর নামে (পার্লামেন্ট অনুমোদন করে); প্রতিরক্ষা বাহিনীর <strong>Supreme Commander</strong></td></tr>
      <tr><td><strong>Financial</strong></td><td>Money Bill ও Demands for Grants-এ পূর্বানুমতি; Contingency Fund; প্রতি 5 বছরে Finance Comm.</td></tr>
      <tr><td><strong>Ordinance (Art. 123)</strong></td><td>পার্লামেন্টের <mark>ছুটির সময় (recess)</mark> জারি; অধিবেশন শুরুর <strong>6 সপ্তাহ পর</strong> বাতিল (অনুমোদিত না হলে)</td></tr>
    </tbody>
  </table>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">5. Five Pardoning Powers (Article 72)</h2>
      <ul class="hand-list">
        <li><em>প্রযোজ্য:</em> court-martial, কেন্দ্রীয় আইন ও <strong>সব মৃত্যুদণ্ড</strong></li>
        <li><strong>Pardon:</strong> শাস্তি ও দোষ সম্পূর্ণ মওকুফ</li>
        <li><strong>Commutation:</strong> হালকা <em>ধরন</em> (মৃত্যুদণ্ড &rarr; যাবজ্জীবন)</li>
        <li><strong>Remission:</strong> কম <em>মেয়াদ</em>, একই ধরন (10 বছর &rarr; 5 বছর)</li>
        <li><strong>Respite:</strong> বিশেষ কারণে কম শাস্তি (গর্ভাবস্থা, অক্ষমতা)</li>
        <li><strong>Reprieve:</strong> মৃত্যুদণ্ড কার্যকরে সাময়িক স্থগিতাদেশ</li>
      </ul>
    </div>
    <table class="hand-table">
      <thead>
        <tr>
          <th>Veto (Art. 111)</th>
          <th>Effect</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>Absolute</strong></td><td>সম্মতি স্থগিত &rarr; বিল বাতিল</td></tr>
        <tr><td><strong>Suspensive</strong></td><td>একবার ফেরত (Money বা Art. 368 বিল নয়)</td></tr>
        <tr><td><strong>Pocket</strong></td><td>অনির্দিষ্টকাল ধরে ঝুলিয়ে রাখা <em>(কোনো সময়সীমা নেই; Post Office Bill, 1986)</em></td></tr>
      </tbody>
    </table>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">6. Parliamentary Forums (8 Total)</h2>
      <ul class="hand-list hand-arrow">
        <li>1ম ফোরাম: <strong>Water Conservation &amp; Management (2005)</strong></li>
        <li>অন্যান্য: Youth, Children, Population &amp; Public Health (2006), Climate Change (2008), Disaster Mgmt (2011), Artisans ও MDGs/SDGs (2013)</li>
        <li><strong>সদস্যসংখ্যা:</strong> সর্বোচ্চ <strong>31 জন</strong> (<strong>21 LS + 10 RS</strong>)</li>
        <li><strong>সভাপতি:</strong> <em>Population &amp; Public Health</em> (<strong>RS Chairman</strong>) ছাড়া বাকি সবগুলোতে <strong>LS Speaker</strong></li>
      </ul>
    </div>
    <div class="hand-oval-blue">
      <strong>No Qualified Veto!</strong>
      USA-র মতো নয় — ভারতের রাষ্ট্রপতির কেবল <strong>3টি veto</strong> (Absolute, Suspensive, Pocket); Art. 368 বিলে কোনো veto নেই!
    </div>
  </div>

  <div class="hand-rev">
    <div class="hand-rev-head">Quick Revision Box</div>
    <div class="hand-rev-body">
      <div>&#x2713; <strong>Age &amp; Deposit:</strong> 35 বছর / ₹15,000</div>
      <div>&#x2713; <strong>Proposers/Seconders:</strong> 50 + 50</div>
      <div>&#x2713; <strong>Impeachment:</strong> 14 দিন, 1/4 স্বাক্ষর, 2/3 মোট</div>
      <div>&#x2713; <strong>Ordinance (123):</strong> পুনর্গঠনের পর 6 সপ্তাহ</div>
      <div>&#x2713; <strong>Pardon (72):</strong> মৃত্যুদণ্ডসহ 5টি ধরন</div>
      <div>&#x2713; <strong>Forums:</strong> 8টি (21 LS + 10 RS)</div>
    </div>
  </div>
</div>

[[visual:polity-executive-chart]]

<div class="hand-sheet">
  <h2 class="hand-sec">7. Assertion–Reason Practice</h2>
  <div class="hand-row">
    <div class="hand-mcq">
      <p><strong>A:</strong> মনোনীত MP-রা রাষ্ট্রপতি নির্বাচনে ভোট না দিলেও তাঁর impeachment-এ অংশ নেন।</p>
      <p><strong>R:</strong> Article 61 অনুযায়ী পার্লামেন্টের উভয় কক্ষের সব সদস্য impeachment-এ অংশ নেন, তবে রাজ্য MLA-রা বাদ পড়েন।</p>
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
      ভারতের <strong>Pocket Veto</strong>-তে USA-র মতো <strong>10 দিনের সময়সীমা নেই</strong> — অনির্দিষ্টকাল বিল আটকে রাখা যায়!
    </div>
  </div>
</div>`,
    keyTakeaways: [
      "রাষ্ট্রপতির electoral college-এ নির্বাচিত MP এবং নির্বাচিত রাজ্য ও Delhi/Puducherry MLA-রা থাকেন; মনোনীত সদস্য ও MLC-রা নন।",
      "Impeachment (Art. 61)-এ মনোনীত MP-রা অংশ নেন, তবে MLA-রা নন; এর জন্য 14 দিনের নোটিশ ও উভয় কক্ষে মোট সদস্যের 2/3 অংশ লাগে।",
      "Ordinance (Art. 123) পার্লামেন্ট বসার 6 সপ্তাহ পর বাতিল হয় যদি না অনুমোদিত হয়।",
      "Article 72 অনুযায়ী রাষ্ট্রপতি মৃত্যুদণ্ড ও court-martial সহ 5 ধরনের ক্ষমা (pardon) দিতে পারেন।",
      "8টি Parliamentary Forums-এর মধ্যে কেবল Population & Public Health-এর সভাপতি RS Chairman; বাকি সব LS Speaker।",
    ],
    quiz: [
      {
        question: "কে রাষ্ট্রপতি নির্বাচনে ভোট না দিলেও তাঁর IMPEACHMENT-এ অংশ নেন?",
        options: [
          "নির্বাচিত রাজ্য MLA",
          "উভয় কক্ষের মনোনীত MP",
          "State Legislative Council-এর সদস্য",
          "Delhi ও Puducherry-র নির্বাচিত MLA",
        ],
        correctIndex: 1,
        explanation:
          "মনোনীত MP-রা impeachment-এ অংশ নেন কিন্তু নির্বাচনে নন; MLA-রা নির্বাচনে ভোট দেন কিন্তু impeachment-এ থাকেন না।",
      },
      {
        question: "Article 123-এর Ordinance পার্লামেন্ট পুনরায় বসার কত দিন পর বাতিল হয়?",
        options: ["14 দিন", "1 মাস", "6 সপ্তাহ", "6 মাস"],
        correctIndex: 2,
        explanation:
          "পার্লামেন্ট আগেই অনুমোদন না করলে পুনরায় বসার তারিখ থেকে 6 সপ্তাহ পর ordinance বাতিল হয়ে যায়।",
      },
      {
        question: "কোন Parliamentary Forum-এর সভাপতিত্ব LS Speaker-এর বদলে Rajya Sabha Chairman করেন?",
        options: [
          "Youth",
          "Disaster Management",
          "Population & Public Health",
          "Global Warming & Climate Change",
        ],
        correctIndex: 2,
        explanation:
          "Population & Public Health ফোরামের সভাপতি RS Chairman; বাকি 7টির সভাপতি LS Speaker।",
      },
    ],
  },

  "vice-president": {
    title: "Vice-President (Articles 63–71)",
    summary:
      "উপরাষ্ট্রপতির নির্বাচন, যোগ্যতা, অপসারণ (Art. 67(b)), Rajya Sabha Chairman হিসেবে ভূমিকা এবং ভারপ্রাপ্ত রাষ্ট্রপতি হিসেবে দায়িত্ব।",
    contentHtml: `<div class="hand-sheet">
  <div class="hand-row">
    <div>
      <h2 class="hand-sec">1. Election &amp; Electoral College (Art. 66)</h2>
      <ul class="hand-list hand-arrow">
        <li>ভারতের ২য় সর্বোচ্চ পদ (<strong>US Vice-President</strong>-এর আদলে)</li>
        <li>পরোক্ষ নির্বাচন — <mark>proportional representation (STV)</mark> ও গোপন ব্যালট</li>
        <li><strong>ভোট দেন:</strong> উভয় কক্ষের <strong>সব MP</strong> (নির্বাচিত + মনোনীত)</li>
        <li><strong>বাদ পড়েন:</strong> সব রাজ্য আইনসভা (MLA ও MLC)</li>
        <li><strong>মনোনয়ন:</strong> <strong>20 proposer + 20 seconder</strong> · জামানত: RBI-তে <strong>₹15,000</strong></li>
        <li><strong>বিরোধ (Art. 71):</strong> কেবল <strong>Supreme Court</strong> চূড়ান্ত সিদ্ধান্ত নেয়</li>
      </ul>
    </div>
    <div class="hand-sticky">
      <span class="hand-sticky-title">VP vs President College</span>
      <strong>President:</strong> নির্বাচিত MP + নির্বাচিত MLA<br />
      <strong>Vice-President:</strong> নির্বাচিত + মনোনীত MP (<em>MLA নয়</em>)<br />
      &#x2713; VP যোগ্য: <strong>Rajya Sabha</strong><br />
      &#x2713; Pres যোগ্য: <strong>Lok Sabha</strong>
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">2. Qualifications, Oath &amp; Term</h2>
      <ul class="hand-list">
        <li>ভারতের নাগরিক · বয়স <strong>35+</strong> · <strong>Rajya Sabha</strong>-র যোগ্য · লাভজনক পদ নয়</li>
        <li><strong>শপথ (Art. 69):</strong> <mark>রাষ্ট্রপতি</mark> (বা তাঁর মনোনীত ব্যক্তি)</li>
        <li>পার্লামেন্ট বা কোনো রাজ্য আইনসভার সদস্য থাকা যাবে না</li>
        <li><strong>মেয়াদ:</strong> <strong>5 বছর</strong> (যতবার খুশি পুনর্নির্বাচিত; উত্তরসূরি না আসা পর্যন্ত বহাল)</li>
        <li><strong>পদত্যাগ:</strong> <strong>রাষ্ট্রপতির</strong> কাছে জমা দেন</li>
      </ul>
    </div>
    <div class="hand-oval">
      <strong>Removal (Art. 67(b))</strong>
      <strong>কোনো কারণ নির্দিষ্ট নেই!</strong><br />
      &#x2713; <b>কেবল Rajya Sabha</b>-তে শুরু<br />
      &#x2713; <strong>14 দিনের</strong> পূর্ব নোটিশ<br />
      &#x2713; <b>Effective majority</b> (RS) + <b>Simple</b> (LS)
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">3. Powers, Functions &amp; Salary</h2>
      <ul class="hand-list hand-check">
        <li><strong>Ex-officio Chairman of Rajya Sabha (Art. 64):</strong> LS Speaker-এর মতোই ক্ষমতা — <em>শুধু</em> Money Bill শংসাপত্র ও Joint Sitting ছাড়া · সমান ভোটে casting vote</li>
        <li><strong>Acts as President (Art. 65):</strong> পদ শূন্য হলে সর্বোচ্চ <strong>6 মাস</strong></li>
        <li><em>নিয়ম:</em> ভারপ্রাপ্ত রাষ্ট্রপতি থাকার সময় RS Chairman-এর কাজ <strong>করেন না</strong> (Deputy Chairman করেন)</li>
        <li><strong>বেতন:</strong> <mark class="hand-blue">VP পদের আলাদা বেতন নেই</mark> — RS Chairman হিসেবে বেতন পান (ভারপ্রাপ্ত হলে রাষ্ট্রপতির বেতন)</li>
      </ul>
    </div>
    <div class="hand-oval-green">
      <strong>5 Vacancy Modes</strong>
      1. 5 বছরের মেয়াদ শেষ<br />
      2. রাষ্ট্রপতির কাছে পদত্যাগ<br />
      3. পার্লামেন্ট কর্তৃক অপসারণ<br />
      4. মৃত্যু<br />
      5. SC কর্তৃক নির্বাচন বাতিল
    </div>
  </div>

  <div class="hand-rev">
    <div class="hand-rev-head">Quick Revision Box</div>
    <div class="hand-rev-body">
      <div>&#x2713; <strong>Age:</strong> 35 বছর (RS যোগ্য)</div>
      <div>&#x2713; <strong>Proposers/Seconders:</strong> 20 + 20</div>
      <div>&#x2713; <strong>Oath by:</strong> রাষ্ট্রপতি</div>
      <div>&#x2713; <strong>Removal starts:</strong> কেবল RS (14 দিন)</div>
      <div>&#x2713; <strong>Acting Pres max:</strong> 6 মাস</div>
      <div>&#x2713; <strong>Own salary:</strong> নেই (RS Chair বেতন)</div>
    </div>
  </div>

  <h2 class="hand-sec">4. Assertion–Reason Practice</h2>
  <div class="hand-row">
    <div class="hand-mcq">
      <p><strong>A:</strong> ভারপ্রাপ্ত রাষ্ট্রপতি হিসেবে দায়িত্ব পালনের সময়ও উপরাষ্ট্রপতি Rajya Sabha-র সভাপতিত্ব করেন।</p>
      <p><strong>R:</strong> রাষ্ট্রপতির পদ শূন্য থাকাকালীন Rajya Sabha-র Deputy Chairman সভাপতির দায়িত্ব পালন করেন।</p>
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
      VP অপসারণে আনুষ্ঠানিক &ldquo;impeachment&rdquo; শব্দ নেই — RS-এ effective majority প্রস্তাব ও LS-এ simple majority সম্মতি লাগে!
    </div>
  </div>
</div>`,
    keyTakeaways: [
      "VP নির্বাচনে উভয় কক্ষের সব MP (নির্বাচিত ও মনোনীত) ভোট দেন; রাজ্য আইনসভা অংশ নেয় না।",
      "Art. 67(b) অনুযায়ী VP অপসারণ কেবল Rajya Sabha-তে 14 দিনের নোটিশে শুরু হয় (RS effective majority + LS simple majority)।",
      "রাষ্ট্রপতির পদ শূন্য হলে VP সর্বোচ্চ 6 মাস ভারপ্রাপ্ত রাষ্ট্রপতি হিসেবে কাজ করেন (তখন RS Chairman-এর দায়িত্ব করেন Deputy Chairman)।",
      "VP পদের জন্য আলাদা বেতন নেই — তিনি RS Chairman হিসেবে বেতন পান।",
    ],
    quiz: [
      {
        question: "ভারতের Vice-President নির্বাচনে কারা ভোট দেন?",
        options: [
          "নির্বাচিত MP ও নির্বাচিত MLA",
          "উভয় কক্ষের সব MP (নির্বাচিত ও মনোনীত)",
          "কেবল Rajya Sabha-র নির্বাচিত সদস্য",
          "সব MP ও সব MLC",
        ],
        correctIndex: 1,
        explanation:
          "নির্বাচিত ও মনোনীত সব MP উপরাষ্ট্রপতি নির্বাচনে ভোট দেন; রাজ্য আইনসভা অংশ নেয় না।",
      },
      {
        question: "Vice-President অপসারণের প্রস্তাব কোথায় শুরু হতে হয়?",
        options: [
          "পার্লামেন্টের যেকোনো কক্ষে",
          "কেবল Lok Sabha-তে",
          "কেবল Rajya Sabha-তে",
          "Joint Sitting-এ",
        ],
        correctIndex: 2,
        explanation:
          "Article 67(b) অনুযায়ী 14 দিনের নোটিশে কেবল Rajya Sabha-তে অপসারণ প্রস্তাব শুরু হয়।",
      },
      {
        question: "রাষ্ট্রপতির পদ শূন্য হলে Vice-President সর্বোচ্চ কতদিন ভারপ্রাপ্ত রাষ্ট্রপতি থাকতে পারেন?",
        options: ["3 মাস", "6 মাস", "1 বছর", "5 বছরের বাকি সময়"],
        correctIndex: 1,
        explanation:
          "6 মাসের মধ্যে নতুন রাষ্ট্রপতি নির্বাচন করতে হয়; এই সময় VP ভারপ্রাপ্ত রাষ্ট্রপতি থাকেন।",
      },
    ],
  },

  "prime-minister": {
    title: "Prime Minister (Articles 74, 75, 77 & 78)",
    summary:
      "প্রধানমন্ত্রীর নিয়োগ, রাষ্ট্রপতির বিচক্ষণতা, ক্ষমতা ও দায়িত্ব এবং Article 78 অনুযায়ী রাষ্ট্রপতিকে তথ্য প্রদানের কর্তব্য।",
    contentHtml: `<div class="hand-sheet">
  <div class="hand-row">
    <div>
      <h2 class="hand-sec">1. Appointment &amp; Presidential Discretion (Art. 75)</h2>
      <ul class="hand-list hand-arrow">
        <li><strong>প্রকৃত (<em>de facto</em>) নির্বাহী</strong> — <em>&ldquo;keystone of the cabinet arch&rdquo;</em> (Lord Morley)</li>
        <li><strong>রাষ্ট্রপতি</strong> নিয়োগ করেন — সাধারণত <strong>Lok Sabha</strong>-র সংখ্যাগরিষ্ঠ দলের নেতা</li>
        <li><strong>2টি বিচক্ষণতার ক্ষেত্র:</strong> (1) <strong>Hung Parliament</strong> (1 মাসে আস্থা ভোট) · (2) উত্তরসূরিহীন <strong>আকস্মিক মৃত্যু</strong></li>
        <li><strong>অ-সদস্য নিয়ম:</strong> সর্বোচ্চ <mark>6 মাস</mark> (এর মধ্যে LS বা RS-এ জিততে হবে)</li>
        <li><strong>যেকোনো কক্ষ:</strong> ভারতের PM <strong>LS বা RS</strong> থেকে হতে পারেন (UK-তে কেবল Commons)</li>
        <li><strong>মেয়াদ:</strong> নির্দিষ্ট নয় — রাষ্ট্রপতির <em>pleasure</em> (LS সংখ্যাগরিষ্ঠতা থাকা পর্যন্ত সরানো যায় না)</li>
      </ul>
    </div>
    <div class="hand-oval">
      <strong>4 Core Articles</strong>
      <b>Art. 74:</b> Aid &amp; advise President<br />
      <b>Art. 75:</b> নিয়োগ ও CoM নিয়ম<br />
      <b>Art. 77:</b> GoI কার্যপরিচালনা<br />
      <b>Art. 78:</b> রাষ্ট্রপতির প্রতি PM-এর কর্তব্য
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">2. Powers &amp; Functions of the PM</h2>
      <ul class="hand-list hand-check">
        <li><strong>Council of Ministers:</strong> মন্ত্রী সুপারিশ · দপ্তর বণ্টন/রদবদল · Cabinet সভাপতিত্ব · পদত্যাগ/বরখাস্তের সুপারিশ</li>
        <li><mark class="hand-pink">PM পদত্যাগ করলে বা মারা গেলে পুরো CoM স্বয়ংক্রিয়ভাবে ভেঙে যায়</mark></li>
        <li><strong>Parliament:</strong> অধিবেশন আহ্বান/স্থগিত ও <strong>LS ভঙ্গের</strong> পরামর্শ · প্রধান নীতি ঘোষণা</li>
        <li><strong>Appointments &amp; Bodies:</strong> AGI, CAG, UPSC, EC, FC নিয়োগে পরামর্শ · <strong>NITI Aayog, Inter-State Council, National Integration Council</strong>-এর সভাপতি</li>
      </ul>
    </div>
    <div class="hand-sticky">
      <span class="hand-sticky-title">Article 78 — 3 Duties</span>
      &#x2713; <strong>78(a):</strong> CoM-এর সব সিদ্ধান্ত রাষ্ট্রপতিকে জানানো<br />
      &#x2713; <strong>78(b):</strong> রাষ্ট্রপতির চাওয়া প্রশাসন/বিল সংক্রান্ত তথ্য দেওয়া<br />
      &#x2713; <strong>78(c):</strong> রাষ্ট্রপতি বললে একক মন্ত্রীর সিদ্ধান্ত পুরো CoM-এ পেশ করা
    </div>
  </div>

  <div class="hand-rev">
    <div class="hand-rev-head">Quick Revision Box</div>
    <div class="hand-rev-body">
      <div>&#x2713; <strong>Appointed by:</strong> রাষ্ট্রপতি (Art. 75)</div>
      <div>&#x2713; <strong>Non-member limit:</strong> 6 মাস</div>
      <div>&#x2713; <strong>House:</strong> LS বা RS</div>
      <div>&#x2713; <strong>Oaths:</strong> পদ ও গোপনীয়তা (রাষ্ট্রপতি)</div>
      <div>&#x2713; <strong>PM death/resign:</strong> CoM বিলুপ্ত</div>
      <div>&#x2713; <strong>Duties Article:</strong> Article 78</div>
    </div>
  </div>

  <h2 class="hand-sec">3. Assertion–Reason Practice</h2>
  <div class="hand-row">
    <div class="hand-mcq">
      <p><strong>A:</strong> একজন প্রধানমন্ত্রী Lok Sabha-র বদলে Rajya Sabha-র সদস্য হতে পারেন।</p>
      <p><strong>R:</strong> সংবিধান অনুযায়ী নিয়োগের 6 মাসের মধ্যে PM-কে যেকোনো একটি কক্ষের সদস্য হতে হয়।</p>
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
      PM-কে রাষ্ট্রপতি নিয়োগ করেন — জনগণ বা পার্লামেন্ট আলাদাভাবে সরাসরি নির্বাচন করে না!
    </div>
  </div>
</div>`,
    keyTakeaways: [
      "Article 75 অনুযায়ী রাষ্ট্রপতি PM নিয়োগ করেন; ভারতের PM Lok Sabha বা Rajya Sabha যেকোনো কক্ষের সদস্য হতে পারেন।",
      "অ-সদস্য হিসেবে PM সর্বোচ্চ 6 মাস পদে থাকতে পারেন।",
      "PM-এর পদত্যাগ বা মৃত্যু হলে পুরো Council of Ministers স্বয়ংক্রিয়ভাবে ভেঙে যায়।",
      "Article 78 রাষ্ট্রপতির প্রতি PM-এর 3টি সাংবিধানিক কর্তব্য নির্ধারণ করে।",
    ],
    quiz: [
      {
        question: "অ-সদস্য হিসেবে নিযুক্ত PM-কে কত দিনের মধ্যে যেকোনো একটি কক্ষের সদস্য হতে হয়?",
        options: ["1 মাস", "3 মাস", "6 মাস", "1 বছর"],
        correctIndex: 2,
        explanation:
          "যেকোনো অ-সদস্য সর্বোচ্চ 6 মাস PM বা মন্ত্রী থাকতে পারেন, এর মধ্যে LS বা RS-এ নির্বাচিত হতে হয়।",
      },
      {
        question: "রাষ্ট্রপতিকে সিদ্ধান্ত জানানোর PM-এর সাংবিধানিক কর্তব্য কোন Article-এ আছে?",
        options: ["Article 74", "Article 75", "Article 77", "Article 78"],
        correctIndex: 3,
        explanation:
          "Article 78-এ CoM সিদ্ধান্ত জানানো, তথ্য প্রদান ও একক মন্ত্রীর সিদ্ধান্ত পুরো CoM-এ পেশ করার কর্তব্য রয়েছে।",
      },
      {
        question: "PM পদত্যাগ করলে বা মারা গেলে Central Council of Ministers-এর কী হয়?",
        options: [
          "জ্যেষ্ঠতম মন্ত্রী স্বয়ংক্রিয়ভাবে PM হন",
          "পরবর্তী নির্বাচন পর্যন্ত বহাল থাকে",
          "পুরো Council of Ministers স্বয়ংক্রিয়ভাবে ভেঙে যায়",
          "রাষ্ট্রপতি সরাসরি Cabinet চালান",
        ],
        correctIndex: 2,
        explanation:
          "PM Cabinet-এর মূল ভিত্তি হওয়ায় তাঁর মৃত্যু বা পদত্যাগে পুরো CoM বিলুপ্ত হয়ে যায়।",
      },
    ],
  },

  "central-com-and-cabinet-committees": {
    title: "Central Council of Ministers & Cabinet Committees",
    summary:
      "Article 74–78, 91st Amendment-এর 15% সীমা, যৌথ ও ব্যক্তিগত দায়বদ্ধতা, CoM বনাম Cabinet এবং Cabinet Committees।",
    contentHtml: `<div class="hand-sheet">
  <h2 class="hand-sec">1. Central Council of Ministers (Art. 74–78)</h2>
  <table class="hand-table">
    <thead>
      <tr>
        <th>Article</th>
        <th>Key Provision</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>Art. 74</strong></td><td>CoM রাষ্ট্রপতিকে পরামর্শ দেয় (<strong>একবার</strong> ফেরত পাঠানো যায় — 44th Amd.) · <strong>পরামর্শ আদালতে প্রশ্ন করা যাবে না</strong></td></tr>
      <tr><td><strong>Art. 75</strong></td><td>PM-এর পরামর্শে মন্ত্রী নিয়োগ · <mark>সর্বোচ্চ আকার = LS-এর 15%</mark> (PM-সহ, <strong>91st Amd., 2003</strong>) · LS-এর প্রতি যৌথ দায়বদ্ধ</td></tr>
      <tr><td><strong>Art. 77</strong></td><td>ভারত সরকারের কার্যপরিচালনা (রাষ্ট্রপতির নামে)</td></tr>
      <tr><td><strong>Art. 78</strong></td><td>রাষ্ট্রপতিকে তথ্য জানানোর PM-এর কর্তব্য</td></tr>
    </tbody>
  </table>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">2. Two Types of Responsibility &amp; 3 Tiers</h2>
      <ul class="hand-list">
        <li><strong>Collective Responsibility (Art. 75(3)):</strong> সব মন্ত্রী <strong>LS</strong>-এর কাছে দায়বদ্ধ — অনাস্থা প্রস্তাব পাস হলে <strong>সব মন্ত্রীকে পদত্যাগ করতে হয় (RS মন্ত্রীসহ!)</strong></li>
        <li><strong>Individual Responsibility (Art. 75(2)):</strong> রাষ্ট্রপতির সন্তুষ্টি (PM পদত্যাগ/বরখাস্ত চাইতে পারেন)</li>
        <li><strong>1. Cabinet Ministers:</strong> প্রধান মন্ত্রণালয়ের দায়িত্ব; Cabinet বৈঠকে যোগ দেন</li>
        <li><strong>2. Ministers of State (MoS):</strong> স্বাধীন দায়িত্ব <em>অথবা</em> Cabinet মন্ত্রীর সহকারী</li>
        <li><strong>3. Deputy Ministers:</strong> কনিষ্ঠ মন্ত্রী; জ্যেষ্ঠদের সহায়তা করেন (স্বাধীন দায়িত্ব নেই)</li>
      </ul>
    </div>
    <div class="hand-oval">
      <strong>CoM vs Cabinet</strong>
      <b>CoM:</b> 60–70 জন মন্ত্রী (3 স্তরই); কদাচিৎ বৈঠক।<br />
      <b>Cabinet:</b> 15–20 জন জ্যেষ্ঠ মন্ত্রী; সাপ্তাহিক বৈঠক।<br />
      <small>&ldquo;Cabinet&rdquo; শব্দ Art. 352-তে 44th Amd.-এ যুক্ত হয়</small>
    </div>
  </div>

  <h2 class="hand-sec">3. Cabinet Committees (Extra-Constitutional)</h2>
  <div class="hand-row">
    <table class="hand-table">
      <thead>
        <tr>
          <th>Committee</th>
          <th>Core Role</th>
          <th>Chaired By</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>Political Affairs</strong></td><td>দেশি ও পররাষ্ট্র নীতি (<em>&ldquo;Super-Cabinet&rdquo;</em>)</td><td><strong>PM</strong></td></tr>
        <tr><td><strong>Economic Affairs</strong></td><td>অর্থনৈতিক নীতি পরিচালনা ও সমন্বয়</td><td><strong>PM</strong></td></tr>
        <tr><td><strong>Appointments</strong></td><td>উচ্চপদস্থ নিয়োগ (Secretariat, PSU, ব্যাংক)</td><td><strong>PM</strong></td></tr>
        <tr><td><strong>Parliamentary Affairs</strong></td><td>পার্লামেন্টে সরকারি কাজের অগ্রগতি</td><td><mark>Home Minister</mark></td></tr>
      </tbody>
    </table>
    <div class="hand-sticky">
      <span class="hand-sticky-title">Quick Committee Rules</span>
      &#x2713; সংবিধানে উল্লেখ <strong>নেই</strong><br />
      &#x2713; Standing বা Ad-hoc<br />
      &#x2713; গঠন করেন <strong>PM</strong><br />
      &#x2713; <strong>3 থেকে 8 সদস্য</strong> (অ-Cabinet মন্ত্রীও থাকতে পারেন)
    </div>
  </div>

  <div class="hand-rev">
    <div class="hand-rev-head">Quick Revision Box</div>
    <div class="hand-rev-body">
      <div>&#x2713; <strong>Max size (91st Amd.):</strong> LS-এর 15%</div>
      <div>&#x2713; <strong>Art. 74:</strong> পরামর্শ আদালতের বাইরে</div>
      <div>&#x2713; <strong>No-confidence:</strong> RS মন্ত্রীদেরও পদত্যাগ!</div>
      <div>&#x2713; <strong>Super-Cabinet:</strong> Political Affairs Comm.</div>
      <div>&#x2713; <strong>Parl. Affairs Chair:</strong> Home Minister</div>
      <div>&#x2713; <strong>Committee size:</strong> 3–8 সদস্য</div>
    </div>
  </div>

  <h2 class="hand-sec">4. Assertion–Reason Practice</h2>
  <div class="hand-row">
    <div class="hand-mcq">
      <p><strong>A:</strong> Lok Sabha-তে অনাস্থা প্রস্তাব পাস হলে Rajya Sabha-র সদস্য মন্ত্রীদেরও পদত্যাগ করতে হয়।</p>
      <p><strong>R:</strong> Article 75(3) অনুযায়ী সমগ্র Council of Ministers সম্মিলিতভাবে Lok Sabha-র প্রতি দায়বদ্ধ।</p>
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
      কেন্দ্রে: <strong>LS-এর সর্বোচ্চ 15%</strong> (ন্যূনতম সীমা নেই)। রাজ্যে: <strong>LA-এর সর্বোচ্চ 15% ও ন্যূনতম 12 জন মন্ত্রী</strong>!
    </div>
  </div>
</div>`,
    keyTakeaways: [
      "91st Amendment (2003) অনুযায়ী কেন্দ্রীয় Council of Ministers-এর সর্বোচ্চ আকার PM-সহ Lok Sabha-র 15%।",
      "Article 74 অনুযায়ী মন্ত্রীদের দেওয়া পরামর্শ সম্পর্কে কোনো আদালত প্রশ্ন করতে পারে না।",
      "Lok Sabha-তে অনাস্থা পাস হলে RS-এর মন্ত্রীসহ পুরো CoM-কে পদত্যাগ করতে হয়।",
      "Cabinet Committees সংবিধান-বহির্ভূত (extra-constitutional), PM গঠন করেন এবং Parliamentary Affairs Committee-র সভাপতি Home Minister।",
    ],
    quiz: [
      {
        question: "91st Constitutional Amendment Act (2003) কেন্দ্রীয় Council of Ministers-এর সর্বোচ্চ সীমা কত করেছে?",
        options: [
          "মোট LS সদস্যের 10%",
          "মোট পার্লামেন্ট সদস্যের 12%",
          "মোট LS সদস্যের 15%",
          "মোট RS + LS সদস্যের 15%",
        ],
        correctIndex: 2,
        explanation:
          "Article 75 অনুযায়ী PM-সহ মোট মন্ত্রীর সংখ্যা Lok Sabha-র মোট আসনের 15%-এর বেশি হতে পারবে না।",
      },
      {
        question: "কোন Cabinet Committee-র সভাপতিত্ব প্রথাগতভাবে PM-এর বদলে Home Minister করেন?",
        options: [
          "Political Affairs Committee",
          "Economic Affairs Committee",
          "Appointments Committee",
          "Parliamentary Affairs Committee",
        ],
        correctIndex: 3,
        explanation:
          "Parliamentary Affairs Committee-র সভাপতি সাধারণত Home Minister; অন্য তিনটি প্রধান কমিটির সভাপতি PM।",
      },
      {
        question: "ভারতে Cabinet Committees হলো:",
        options: [
          "Article 74-এর অধীনে সাংবিধানিক সংস্থা",
          "পার্লামেন্টের তৈরি সংবিধিবদ্ধ সংস্থা",
          "PM গঠিত extra-constitutional সংস্থা",
          "বিচারবিভাগীয় তদারকি কমিটি",
        ],
        correctIndex: 2,
        explanation:
          "সংবিধানে Cabinet Committees-এর উল্লেখ নেই; এগুলি Rules of Business অনুযায়ী PM গঠন করেন।",
      },
    ],
  },

  "supreme-court": {
    title: "Supreme Court (Articles 124–147)",
    summary:
      "সুপ্রিম কোর্টের গঠন, Collegium, অপসারণ পদ্ধতি, স্বাধীনতার 9টি সুরক্ষা, এখতিয়ার (Art. 131, 136, 143) এবং 3 শ্রেণির আইনজীবী।",
    contentHtml: `<div class="hand-sheet">
  <div class="hand-row">
    <div>
      <h2 class="hand-sec">1. Organisation &amp; Collegium (Art. 124–147)</h2>
      <ul class="hand-list hand-arrow">
        <li>উদ্বোধন: <strong>28 Jan 1950</strong> · একক অখণ্ড বিচারব্যবস্থা</li>
        <li>বিচারপতি সংখ্যা: <strong>8</strong> (1950) &rarr; <mark>34 জন (1 CJI + 33)</mark> (<em>2019 Amendment Act</em>)</li>
        <li>SC-এর বিচারপতি সংখ্যা নির্ধারণ করে <strong>পার্লামেন্ট</strong> (রাষ্ট্রপতি নন)</li>
        <li><strong>1st Judges (1981):</strong> নির্বাহী অগ্রাধিকার · <strong>2nd Judges (1993):</strong> CJI + 2 · <strong>3rd Judges (1998):</strong> <mark class="hand-blue">CJI + 4 জ্যেষ্ঠতম SC বিচারপতি</mark></li>
      </ul>
    </div>
    <div class="hand-sticky">
      <span class="hand-sticky-title">Qualifications &amp; Tenure</span>
      ভারতের নাগরিক + <strong>যেকোনো একটি:</strong><br />
      &#x2713; <strong>5 বছর</strong> HC বিচারপতি<br />
      &#x2713; <strong>10 বছর</strong> HC আইনজীবী<br />
      &#x2713; বিশিষ্ট আইনবিদ (distinguished jurist)<br />
      <strong>অবসর:</strong> <strong>65 বছর</strong> (পদত্যাগ রাষ্ট্রপতির কাছে)
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">2. Removal Procedure (Judges Enquiry Act, 1968)</h2>
      <ul class="hand-list hand-check">
        <li><strong>কারণ:</strong> <strong>প্রমাণিত অসদাচরণ (proved misbehaviour)</strong> অথবা <strong>অক্ষমতা (incapacity)</strong></li>
        <li>প্রস্তাবে স্বাক্ষর: <strong>100 LS</strong> অথবা <strong>50 RS</strong> সদস্য &rarr; Speaker/Chairman গ্রহণ বা বাতিল করতে পারেন</li>
        <li>3-সদস্যের তদন্ত কমিটি: <em>(a) CJI/SC বিচারপতি, (b) HC CJ, (c) বিশিষ্ট আইনবিদ</em></li>
        <li>দোষী প্রমাণিত হলে &rarr; <mark class="hand-pink">উভয় কক্ষে Special Majority</mark> &rarr; রাষ্ট্রপতি অপসারণ করেন</li>
      </ul>
    </div>
    <div class="hand-oval">
      <strong>9 Independence Shields</strong>
      নিয়োগ পদ্ধতি · পদের নিরাপত্তা · নির্দিষ্ট শর্ত · CFI-চার্জড বেতন · আচরণ নিয়ে আলোচনা নয় · <b>অবসরের পর প্র্যাকটিস নিষিদ্ধ</b> · অবমাননার শাস্তি · নিজস্ব কর্মী · নির্বাহী বিভাগ থেকে পৃথকীকরণ
    </div>
  </div>

  <h2 class="hand-sec">3. Powers &amp; Jurisdiction of SC</h2>
  <table class="hand-table">
    <thead>
      <tr>
        <th>Jurisdiction</th>
        <th>Article</th>
        <th>Scope</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>Original (Exclusive)</strong></td><td>Art. 131</td><td>Federal বিরোধ: কেন্দ্র বনাম রাজ্য; কেন্দ্র+রাজ্য বনাম রাজ্য; রাজ্য বনাম রাজ্য</td></tr>
      <tr><td><strong>Writ</strong></td><td>Art. 32</td><td><strong>কেবল FR-এর</strong> জন্য 5টি writ (HC-এর সাথে সমান্তরাল)</td></tr>
      <tr><td><strong>Appellate</strong></td><td>Art. 132–136</td><td>সাংবিধানিক, দেওয়ানি, ফৌজদারি ও <strong>Special Leave Petition (Art. 136)</strong></td></tr>
      <tr><td><strong>Advisory</strong></td><td>Art. 143</td><td>(1) জনগুরুত্বপূর্ণ প্রশ্ন: <em>প্রত্যাখ্যান করতে পারে</em> · (2) প্রাক-সাংবিধানিক চুক্তি: <em><strong>উত্তর দিতে বাধ্য</strong></em> (উভয়ই অ-বাধ্যতামূলক)</td></tr>
      <tr><td><strong>Court of Record</strong></td><td>Art. 129</td><td>স্থায়ী নজির + আদালত অবমাননার শাস্তি দেওয়ার ক্ষমতা</td></tr>
      <tr><td><strong>Judicial Review</strong></td><td>Art. 13, 132</td><td>কেন্দ্র ও রাজ্যের আইনের সাংবিধানিকতা যাচাই</td></tr>
    </tbody>
  </table>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">4. Three Categories of SC Advocates</h2>
      <ul class="hand-list">
        <li><strong>Senior Advocates:</strong> <strong>Advocate-on-Record</strong> ছাড়া উপস্থিত হতে পারেন না</li>
        <li><strong>Advocate-on-Record (AoR):</strong> SC-তে <mark>পিটিশন/নথি দাখিলের একমাত্র</mark> অধিকারী শ্রেণি</li>
        <li><strong>Other Advocates:</strong> AoR-এর মাধ্যমে সওয়াল করতে পারেন, তবে <strong>নথি দাখিল করতে পারেন না</strong></li>
      </ul>
    </div>
    <div class="hand-oval-green">
      <strong>Acting CJI (Art. 126)</strong>
      CJI পদ শূন্য থাকলে, সাময়িক অনুপস্থিত থাকলে বা কাজ করতে অক্ষম হলে রাষ্ট্রপতি নিয়োগ করেন।
    </div>
  </div>

  <div class="hand-rev">
    <div class="hand-rev-head">Quick Revision Box</div>
    <div class="hand-rev-body">
      <div>&#x2713; <strong>Strength:</strong> 34 (1 CJI + 33)</div>
      <div>&#x2713; <strong>Retirement age:</strong> 65 বছর</div>
      <div>&#x2713; <strong>Removal signs:</strong> 100 LS / 50 RS</div>
      <div>&#x2713; <strong>Art. 131:</strong> একচেটিয়া federal বিরোধ</div>
      <div>&#x2713; <strong>Art. 143:</strong> পরামর্শমূলক (অ-বাধ্যতামূলক)</div>
      <div>&#x2713; <strong>File in SC:</strong> কেবল AoR</div>
    </div>
  </div>
</div>

[[visual:polity-judiciary-art]]

<div class="hand-sheet">
  <h2 class="hand-sec">5. Assertion–Reason Practice</h2>
  <div class="hand-row">
    <div class="hand-mcq">
      <p><strong>A:</strong> কেবল একজন Advocate-on-Record সরাসরি সুপ্রিম কোর্টে পিটিশন বা নথি দাখিল করতে পারেন।</p>
      <p><strong>R:</strong> Senior Advocates এবং Other Advocates মামলা লড়তে পারেন, তবে ফাইলিংয়ের জন্য AoR-এর মাধ্যমে আসতে হয়।</p>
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
      অবসরপ্রাপ্ত SC বিচারপতিরা <strong>ভারতের কোনো আদালতেই</strong> প্র্যাকটিস করতে পারেন না — HC বিচারপতিরা SC বা অন্য HC-তে পারেন!
    </div>
  </div>
</div>`,
    keyTakeaways: [
      "2019 Amendment Act অনুযায়ী সুপ্রিম কোর্টের বিচারপতি সংখ্যা 34 (1 CJI + 33), যা পার্লামেন্ট আইন করে বাড়ায়।",
      "3rd Judges Case (1998) অনুযায়ী Collegium হলো CJI + 4 জ্যেষ্ঠতম SC বিচারপতি।",
      "বিচারপতি অপসারণের জন্য 100 LS বা 50 RS সদস্যের স্বাক্ষর ও উভয় কক্ষে Special Majority লাগে।",
      "Art. 143-এ প্রাক-সাংবিধানিক চুক্তির বিরোধে SC মতামত দিতে বাধ্য, তবে কোনো মতামতই রাষ্ট্রপতির জন্য বাধ্যতামূলক নয়।",
    ],
    quiz: [
      {
        question: "বর্তমানে ভারতের সুপ্রিম কোর্টের অনুমোদিত বিচারপতি সংখ্যা (CJI-সহ) কত?",
        options: ["26", "31", "34", "37"],
        correctIndex: 2,
        explanation:
          "2019 Amendment Act অনুযায়ী বিচারপতি সংখ্যা 31 থেকে বাড়িয়ে 34 (1 CJI + 33) করা হয়েছে।",
      },
      {
        question: "Article 143 অনুযায়ী রাষ্ট্রপতি প্রাক-সাংবিধানিক চুক্তির বিরোধ পাঠালে সুপ্রিম কোর্ট:",
        options: [
          "মতামত দিতে অস্বীকার করতে পারে",
          "মতামত দিতে বাধ্য (অ-বাধ্যতামূলক)",
          "বাধ্যতামূলক রায় দেয়",
          "হাইকোর্টে পাঠিয়ে দেয়",
        ],
        correctIndex: 1,
        explanation:
          "জনগুরুত্বপূর্ণ প্রশ্নে SC প্রত্যাখ্যান করতে পারে, তবে প্রাক-সাংবিধানিক চুক্তিতে মতামত দিতে বাধ্য (উভয়ই অ-বাধ্যতামূলক)।",
      },
      {
        question: "সুপ্রিম কোর্টে সরাসরি নথি বা পিটিশন দাখিলের একচেটিয়া অধিকার কার?",
        options: [
          "Senior Advocates",
          "Advocates-on-Record (AoR)",
          "Other Advocates",
          "কেবল Attorney General",
        ],
        correctIndex: 1,
        explanation:
          "কেবল Advocate-on-Record (AoR) সুপ্রিম কোর্টে পিটিশন ও নথি দাখিল করতে পারেন।",
      },
    ],
  },
};
