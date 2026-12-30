import type { BengaliChapterOverlay } from "./learn-polity-bn";
import { HISTORY_BN_6_10 } from "./learn-history-bn-6-10";
import { HISTORY_BN_11_15 } from "./learn-history-bn-11-15";
import { HISTORY_BN_16_20 } from "./learn-history-bn-16-20";
import { HISTORY_BN_21_24 } from "./learn-history-bn-21-24";

export const HISTORY_BN_CHAPTERS: Record<string, BengaliChapterOverlay> = {
  "carnatic-wars-anglo-french-rivalry": {
    title: "Carnatic Wars & Anglo-French Rivalry (1740–1763)",
    summary:
      "দক্ষিণ ভারতে তিনটি Carnatic War (Adyar, Siege of Arcot, Wandiwash), তিনটি চুক্তি (Aix-la-Chapelle, Pondicherry, Paris) এবং ফরাসিদের পরাজয়ের কারণ।",
    contentHtml: `<div class="hand-sheet">
  <div class="hand-row">
    <div>
      <h2 class="hand-sec">1. Background: Anglo-French Rivalry</h2>
      <ul class="hand-list hand-arrow">
        <li>18 শতকের শুরুতে <mark>ইংরেজ ও ফরাসিরা</mark> বিশ্বব্যাপী বাণিজ্যিক আধিপত্যের জন্য প্রতিযোগিতায় নামে</li>
        <li><strong>মোগল সাম্রাজ্যের পতনের</strong> ফলে উভয় কোম্পানিই ভারতের অভ্যন্তরীণ রাজনীতিতে জড়িয়ে পড়ে</li>
        <li><strong>&ldquo;Carnatic&rdquo;</strong> = ইউরোপীয়দের দেওয়া নাম — <strong>Coromandel Coast</strong> ও তার সংলগ্ন অঞ্চল (Tamil Nadu/Andhra)</li>
        <li>প্রতিদ্বন্দ্বিতা মূলত দুটি অঞ্চলে: <mark class="hand-blue">Carnatic</mark> ও <mark class="hand-green">Bengal</mark></li>
      </ul>
    </div>
    <div class="hand-oval">
      <strong>Memory Trick: A – P – P</strong>
      <b>1st War (1748):</b> Aix-la-Chapelle<br />
      <b>2nd War (1754):</b> Pondicherry<br />
      <b>3rd War (1763):</b> Paris
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">2. First Carnatic War (1740–1748)</h2>
      <ul class="hand-list">
        <li><strong>কারণ:</strong> ইউরোপে <em>Austrian War of Succession</em></li>
        <li><strong>ঘটনা:</strong> ইংরেজরা ফরাসি জাহাজ দখল করলে <mark>Dupleix</mark> <strong>La Bourdonnais</strong> (Mauritius)-এর সহায়তায় Madras দখল করেন</li>
        <li>ইংরেজরা সাহায্য চাইল <strong>Anwaruddin</strong> (Arcot-এর নবাব) · ফরাসিরা <strong>Chanda Sahib</strong>-এর পক্ষে</li>
        <li><mark class="hand-pink">Battle of Adyar (1746):</mark> ছোট ফরাসি বাহিনী (<em>Capt. Paradise</em>) বিশাল নবাব বাহিনীকে (<em>Mahfuz Khan</em>) Adyar নদীর তীরে হারায়</li>
        <li><strong>ফলাফল:</strong> <strong>Treaty of Aix-la-Chapelle (1748)</strong> — Madras ইংরেজদের ফেরত দেওয়া হয়</li>
      </ul>
    </div>
    <div class="hand-sticky">
      <span class="hand-sticky-title">Exam Significance!</span>
      <strong>Battle of Adyar</strong> প্রমাণ করে যে সুশৃঙ্খল ইউরোপীয় সেনা বিশাল দেশীয় বাহিনীকেও হারাতে পারে — বণিকরা শাসক হয়ে ওঠে!
    </div>
  </div>

  <h2 class="hand-sec">3. Second Carnatic War (1749–1754)</h2>
  <div class="hand-row">
    <div>
      <ul class="hand-list hand-check">
        <li><strong>কারণ:</strong> দেশীয় উত্তরাধিকার বিরোধ — <strong>ইউরোপীয় যুদ্ধ নয়!</strong></li>
        <li><strong>1749:</strong> ফরাসি + Chanda Sahib + Muzaffar Jung Anwaruddin-কে হত্যা করে; Nasir Jung খুন হন &rarr; Dupleix ক্ষমতার শীর্ষে</li>
        <li><strong>টার্নিং পয়েন্ট (1751):</strong> <mark>Robert Clive</mark> <strong>Arcot</strong> দখল করে <strong>50 দিন</strong> রক্ষা করেন</li>
        <li>Trichirapally ও Kaveripakkam-এ ফরাসিদের হার; Tanjore-এ Chanda Sahib নিহত &rarr; <strong>Mohd. Ali</strong> Arcot-এর নবাব হন</li>
        <li><strong>ফলাফল:</strong> Dupleix-কে দেশে ফেরানো হয় (1754) &rarr; <strong>Treaty of Pondicherry (1754)</strong></li>
      </ul>
    </div>
    <table class="hand-table">
      <thead>
        <tr>
          <th>State</th>
          <th>French Side</th>
          <th>English Side</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>Governor</strong></td><td><strong>Dupleix</strong></td><td><strong>Robert Clive</strong></td></tr>
        <tr><td><strong>Hyderabad</strong></td><td>Muzaffar Jung</td><td>Nasir Jung</td></tr>
        <tr><td><strong>Arcot</strong></td><td>Chanda Sahib</td><td>Anwaruddin / Mohd. Ali</td></tr>
      </tbody>
    </table>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">4. Third Carnatic War (1758–1763)</h2>
      <ul class="hand-list">
        <li><strong>কারণ:</strong> ইউরোপে <em>Seven Years' War</em> (1756–63) (Silesia দখল নিয়ে)</li>
        <li>ইংরেজরা বাংলার ফরাসি ঘাঁটি দখল করে: <strong>Chandernagore, Kasimbazar, Balasore</strong></li>
        <li><mark class="hand-pink">Battle of Wandiwash (22 Jan 1760):</mark> <strong>Gen. Eyre Coote</strong> (ইংরেজ) <strong>Count de Lally</strong> (ফরাসি)-কে হারান</li>
        <li><strong>ফলাফল:</strong> <strong>Treaty of Paris (1763)</strong> — ফরাসিরা Pondicherry ফিরে পেলেও দুর্গ বা সেনা রাখতে পারবে না</li>
      </ul>
    </div>
    <div class="hand-oval-green">
      <strong>5 Reasons French Lost</strong>
      1. বেসরকারি EIC বনাম সরকারি ফরাসি কোম্পানি<br />
      2. শক্তিশালী ব্রিটিশ <strong>Royal Navy</strong><br />
      3. <b>3টি বন্দর</b> (Cal, Bom, Mad) বনাম কেবল Pondicherry<br />
      4. সমৃদ্ধ বাংলার রাজস্ব ভিত্তি<br />
      5. Dupleix-এর প্রত্যাহার ও অন্তর্দ্বন্দ্ব
    </div>
  </div>
</div>

[[visual:history-carnatic-wars-matrix]]
[[visual:history-map-carnatic-bengal]]

<div class="hand-sheet">
  <h2 class="hand-sec">5. Quick Comparison Table (3 Carnatic Wars)</h2>
  <table class="hand-table">
    <thead>
      <tr>
        <th>War</th>
        <th>Years</th>
        <th>Trigger</th>
        <th>Decisive Battle</th>
        <th>Ending Treaty</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>1st</strong></td><td>1740–48</td><td>Austrian Succession</td><td>Adyar (1746)</td><td>Aix-la-Chapelle (1748)</td></tr>
      <tr><td><strong>2nd</strong></td><td>1749–54</td><td>Hyderabad ও Arcot</td><td>Siege of Arcot (1751)</td><td>Pondicherry (1754)</td></tr>
      <tr><td><strong>3rd</strong></td><td>1758–63</td><td>Seven Years' War</td><td>Wandiwash (1760)</td><td>Paris (1763)</td></tr>
    </tbody>
  </table>

  <div class="hand-rev">
    <div class="hand-rev-head">Quick Revision Box</div>
    <div class="hand-rev-body">
      <div>&#x2713; <strong>Treaty trick:</strong> A – P – P (1748, 1754, 1763)</div>
      <div>&#x2713; <strong>Adyar (1746):</strong> Paradise বনাম Mahfuz Khan</div>
      <div>&#x2713; <strong>Arcot (1751):</strong> Clive 50 দিন রক্ষা করেন</div>
      <div>&#x2713; <strong>Wandiwash:</strong> 22 Jan 1760 (Coote বনাম Lally)</div>
      <div>&#x2713; <strong>2nd War origin:</strong> ভারতীয় বিরোধ (ইউরোপ নয়)</div>
      <div>&#x2713; <strong>Result:</strong> ভারতে ব্রিটিশ আধিপত্য নিশ্চিত</div>
    </div>
  </div>

  <h2 class="hand-sec">6. Assertion–Reason Practice</h2>
  <div class="hand-row">
    <div class="hand-mcq">
      <p><strong>A:</strong> Battle of Wandiwash (1760) ভারতে ফরাসিদের রাজনৈতিক উচ্চাকাঙ্ক্ষা চিরতরে শেষ করে দেয়।</p>
      <p><strong>R:</strong> Treaty of Paris (1763) অনুযায়ী ফরাসি ঘাঁটিগুলোতে দুর্গ বা সেনা রাখা নিষিদ্ধ করা হয়।</p>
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
      কেবল <strong>2nd Carnatic War</strong> শুরু হয়েছিল <em>ভারতীয়</em> উত্তরাধিকার বিরোধে — 1st ও 3rd ছিল <em>ইউরোপীয়</em> যুদ্ধের প্রভাব!
    </div>
  </div>
</div>`,
    keyTakeaways: [
      "ভারতে Anglo-French প্রতিদ্বন্দ্বিতা তিনটি Carnatic War (1740–63)-এর মাধ্যমে Coromandel Coast ও Hyderabad-এ ঘটে।",
      "চুক্তির ক্রম (A–P–P): Aix-la-Chapelle (1748), Pondicherry (1754) ও Paris (1763)।",
      "Battle of Adyar (1746) প্রমাণ করে ছোট সুশৃঙ্খল ইউরোপীয় বাহিনী বিশাল দেশীয় সেনাকে হারাতে পারে।",
      "1751 সালে Robert Clive-এর 50 দিনের Arcot অবরোধ প্রতিরোধ ফরাসি প্রভাব উল্টে দেয়।",
      "Battle of Wandiwash (22 Jan 1760)-এ Eyre Coote Count de Lally-কে হারিয়ে ফরাসি রাজনৈতিক শক্তির ইতি টানেন।",
    ],
    quiz: [
      {
        question: "কোন চুক্তির মাধ্যমে Second Carnatic War (1749–1754) শেষ হয়েছিল?",
        options: [
          "Treaty of Aix-la-Chapelle (1748)",
          "Treaty of Pondicherry (1754)",
          "Treaty of Paris (1763)",
          "Treaty of Madras (1769)",
        ],
        correctIndex: 1,
        explanation:
          "চুক্তির ক্রম (A–P–P): 1st Aix-la-Chapelle (1748), 2nd Pondicherry (1754), 3rd Paris (1763)।",
      },
      {
        question: "Battle of Wandiwash (22 January 1760)-এ বিজয়ী ব্রিটিশ সেনাপতি কে ছিলেন?",
        options: [
          "Robert Clive",
          "Hector Munro",
          "Sir Eyre Coote",
          "Lord Wellesley",
        ],
        correctIndex: 2,
        explanation:
          "General Eyre Coote তামিলনাড়ুর Wandiwash যুদ্ধে ফরাসি সেনাপতি Count de Lally-কে পরাজিত করেন।",
      },
      {
        question: "কোন Carnatic War ইউরোপীয় যুদ্ধের বদলে ভারতের অভ্যন্তরীণ বিরোধের কারণে শুরু হয়েছিল?",
        options: [
          "First Carnatic War",
          "Second Carnatic War",
          "Third Carnatic War",
          "কোনোটিই নয়",
        ],
        correctIndex: 1,
        explanation:
          "1st ও 3rd যুদ্ধ ইউরোপের প্রতিফলন ছিল, কিন্তু 2nd যুদ্ধ শুরু হয়েছিল Hyderabad ও Arcot-এর উত্তরাধিকার বিরোধে।",
      },
    ],
  },

  "company-rule-bengal-plassey-buxar": {
    title: "Company Rule in Bengal: Plassey, Buxar & Dual System (1757–1772)",
    summary:
      "Siraj-ud-Daulah ও Plassey-র যুদ্ধ (1757), Mir Jafar, Mir Qasim ও Munger, Buxar-এর যুদ্ধ (1764), Treaty of Allahabad (1765) এবং Dual System।",
    contentHtml: `<div class="hand-sheet">
  <div class="hand-row">
    <div>
      <h2 class="hand-sec">1. Battle of Plassey (23 June 1757)</h2>
      <ul class="hand-list hand-arrow">
        <li><strong>তাৎক্ষণিক কারণ:</strong> <em>dastak</em> (শুল্কমুক্ত পাস)-এর অপব্যবহার · কলকাতায় Fort William দুর্গীকরণ · <strong>Black Hole tragedy (1756)</strong></li>
        <li>নবাব <strong>Siraj-ud-Daulah</strong> বনাম <mark>Robert Clive</mark> (ভাগীরথী নদীর তীরে)</li>
        <li><strong>ষড়যন্ত্র:</strong> Clive <strong>Mir Jafar</strong> (সেনাপতি), <strong>Jagat Seth</strong> (ব্যাংকার), <strong>Rai Durlabh</strong> ও <strong>Omichand</strong>-কে হাত করেন</li>
        <li>অনুগত সেনাপতি <em>Mir Madan ও Mohan Lal</em> লড়লেও Siraj পরাজিত ও নিহত হন</li>
        <li><strong>ফলাফল:</strong> <mark class="hand-blue">Mir Jafar</mark> পুতুল নবাব · EIC <strong>24 Parganas</strong> জমিদারি ও ₹1.77 Cr পায়</li>
      </ul>
    </div>
    <div class="hand-sticky">
      <span class="hand-sticky-title">Plassey vs Buxar!</span>
      <strong>Plassey (1757):</strong> <em>ষড়যন্ত্রের মাধ্যমে</em> রাজনৈতিক জয়।<br />
      <strong>Buxar (1764):</strong> 3 জন শাসকের বিরুদ্ধে প্রকৃত <em>সামরিক</em> জয়!<br />
      &#x2713; Plassey দরজা খুলেছিল; <strong>Buxar তালা মেরে দেয়!</strong>
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">2. Mir Qasim (1760–1763) — The Reformist Nawab</h2>
      <ul class="hand-list hand-check">
        <li>Mir Jafar-এর জামাতা; <strong>Vansittart</strong>-এর সাথে <strong>1760-এর চুক্তি</strong> করেন</li>
        <li>EIC-কে <mark>Burdwan, Midnapore ও Chittagong</mark> ছেড়ে দেন</li>
        <li>কলকাতা থেকে দূরত্ব বাড়াতে রাজধানী সরান: <strong>Murshidabad &rarr; Munger (Bihar)</strong></li>
        <li>Munger-এ আধুনিক অস্ত্র কারখানা বানান ও সেনা পুনর্গঠন করেন</li>
        <li><strong>সংঘাত:</strong> <em>সব অভ্যন্তরীণ শুল্ক</em> তুলে দেওয়ায় ভারতীয় ও EIC বণিক সমান হয়ে যায় &rarr; 1763-এ যুদ্ধ ও পরাজয়; <strong>Mir Jafar</strong> পুনর্বহাল</li>
      </ul>
    </div>
    <div class="hand-oval">
      <strong>Memory Trick: B – M – C</strong>
      Mir Qasim প্রদত্ত 3 জেলা:<br />
      <b>B</b>urdwan · <b>M</b>idnapore · <b>C</b>hittagong<br />
      <small>(<b>B</b>engal <b>M</b>ade <b>C</b>ompany rich!)</small>
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">3. Battle of Buxar (22 October 1764)</h2>
      <ul class="hand-list">
        <li><strong>ব্রিটিশ সেনাপতি:</strong> <mark class="hand-pink">Major Hector Munro</mark></li>
        <li><strong>পরাজিত ত্রিশক্তি জোট:</strong><br />
          1. <strong>Mir Qasim</strong> (বাংলার ক্ষমতাচ্যুত নবাব)<br />
          2. <strong>Shuja-ud-Daulah</strong> (অযোধ্যার নবাব)<br />
          3. <strong>Shah Alam II</strong> (মোগল সম্রাট)</li>
        <li><strong>ফলাফল:</strong> চূড়ান্ত সামরিক জয় — EIC <strong>পূর্ব ভারতের প্রকৃত শাসক</strong> হয়</li>
      </ul>
    </div>
    <table class="hand-table">
      <thead>
        <tr>
          <th>Treaty of Allahabad (Aug 1765)</th>
          <th>Key Terms</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>Shuja-ud-Daulah</strong><br /><em>(Awadh)</em></td><td><strong>Allahabad ও Kara</strong> হস্তান্তর · ₹50 লক্ষ ক্ষতিপূরণ · প্রতিরক্ষা জোট</td></tr>
        <tr><td><strong>Shah Alam II</strong><br /><em>(Mughal Emperor)</em></td><td><mark>বাংলা, বিহার ও ওড়িশার Diwani</mark> প্রদান · Allahabad-Kara ও বার্ষিক <strong>₹26 লক্ষ পেনশন</strong></td></tr>
      </tbody>
    </table>
  </div>
</div>

[[visual:history-dual-system-flow]]

<div class="hand-sheet">
  <h2 class="hand-sec">4. Dual System of Bengal (1765–1772)</h2>
  <div class="hand-row">
    <div>
      <ul class="hand-list">
        <li><strong>Robert Clive (1765)</strong> Treaty of Allahabad-এর পরপরই চালু করেন</li>
        <li><strong>Diwani (রাজস্ব ও দেওয়ানি বিচার):</strong> <strong>EIC</strong>-এর হাতে (<em>Mohd. Reza Khan</em> ও <em>Raja Shitab Rai</em>-এর মাধ্যমে)</li>
        <li><strong>Nizamat (পুলিশ ও ফৌজদারি বিচার):</strong> <strong>নবাবের</strong> দায়িত্বে (বার্ষিক ₹53 লক্ষ), কিন্তু প্রকৃত নিয়ন্ত্রণ EIC-র হাতে</li>
        <li><strong>ফল:</strong> চরম শোষণে <strong>1770-এর ছিয়াত্তরের মন্বন্তর (Great Bengal Famine)</strong> — বাংলার প্রায় 1/3 মানুষ মারা যায়</li>
        <li><strong>বিলুপ্তি:</strong> <mark class="hand-green">Warren Hastings 1772 সালে</mark> বাতিল করে প্রত্যক্ষ শাসন শুরু করেন</li>
      </ul>
    </div>
    <div class="hand-oval-green">
      <strong>Succession Order Trick</strong>
      <b>S – J – Q – J – N</b><br />
      Siraj (1756–57) &rarr; Mir Jafar (57–60) &rarr; Mir Qasim (60–63) &rarr; Mir Jafar (63–65) &rarr; Najm-ud-Daulah (1765)
    </div>
  </div>

  <div class="hand-rev">
    <div class="hand-rev-head">Quick Revision Box</div>
    <div class="hand-rev-body">
      <div>&#x2713; <strong>Plassey:</strong> 23 Jun 1757 (Clive বনাম Siraj)</div>
      <div>&#x2713; <strong>Mir Qasim capital:</strong> Murshidabad &rarr; Munger</div>
      <div>&#x2713; <strong>Buxar:</strong> 22 Oct 1764 (Hector Munro)</div>
      <div>&#x2713; <strong>Allahabad (1765):</strong> B-B-O Diwani</div>
      <div>&#x2713; <strong>Pension to Emperor:</strong> ₹26 লক্ষ/বছর</div>
      <div>&#x2713; <strong>Dual System ended:</strong> Hastings (1772)</div>
    </div>
  </div>

  <h2 class="hand-sec">5. Assertion–Reason Practice</h2>
  <div class="hand-row">
    <div class="hand-mcq">
      <p><strong>A:</strong> Battle of Buxar (1764) সামরিক দিক থেকে Plassey (1757)-র চেয়ে বেশি নির্ণায়ক ছিল।</p>
      <p><strong>R:</strong> Buxar-এ ইংরেজরা ষড়যন্ত্র নয় বরং সম্মুখযুদ্ধে বাংলা, অযোধ্যা ও মোগল সম্রাটের যৌথ সেনাকে পরাজিত করে।</p>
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
      <strong>Buxar (1764)</strong>-এ ব্রিটিশ সেনাপতি কে ছিলেন? <strong>Hector Munro</strong> — Robert Clive নন! Clive 1765-এ ফিরে এসে Treaty of Allahabad করেন!
    </div>
  </div>
</div>`,
    keyTakeaways: [
      "Battle of Plassey (23 June 1757)-এ Clive ষড়যন্ত্রের (Mir Jafar, Jagat Seth) মাধ্যমে Siraj-ud-Daulah-কে হারিয়ে ব্রিটিশ শাসনের ভিত্তি গড়েন।",
      "Mir Qasim Burdwan, Midnapore ও Chittagong দেন, রাজধানী Munger-এ সরান এবং সব অভ্যন্তরীণ শুল্ক তুলে নেন।",
      "Battle of Buxar (22 Oct 1764)-এ Hector Munro Mir Qasim, Shuja-ud-Daulah ও Shah Alam II-এর জোটকে হারান।",
      "Treaty of Allahabad (1765) অনুযায়ী EIC বাংলা, বিহার ও ওড়িশার Diwani পায় (সম্রাট পান বার্ষিক ₹26 লক্ষ পেনশন)।",
      "Dual System (1765–72) Warren Hastings 1772 সালে বিলুপ্ত করেন।",
    ],
    quiz: [
      {
        question: "Battle of Buxar (1764)-এ ব্রিটিশ বাহিনীর নেতৃত্ব কে দিয়েছিলেন?",
        options: [
          "Robert Clive",
          "Major Hector Munro",
          "Warren Hastings",
          "Eyre Coote",
        ],
        correctIndex: 1,
        explanation:
          "Major Hector Munro Buxar-এর যুদ্ধে নেতৃত্ব দেন; Clive 1765 সালে ফিরে এসে Treaty of Allahabad স্বাক্ষর করেন।",
      },
      {
        question: "কলকাতা থেকে দূরে থাকতে Mir Qasim রাজধানী Murshidabad থেকে কোথায় সরান?",
        options: ["Patna", "Buxar", "Munger", "Chittagong"],
        correctIndex: 2,
        explanation:
          "Mir Qasim রাজধানী বিহারের Munger-এ সরান এবং সেখানে আধুনিক অস্ত্র কারখানা তৈরি করেন।",
      },
      {
        question: "1772 সালে বাংলার Dual System কে বিলুপ্ত করেন?",
        options: [
          "Robert Clive",
          "Warren Hastings",
          "Lord Cornwallis",
          "Vansittart",
        ],
        correctIndex: 1,
        explanation:
          "1765-এ Robert Clive চালু করেন এবং 1772-এ Warren Hastings তা বিলুপ্ত করেন।",
      },
    ],
  },

  "anglo-mysore-and-anglo-maratha-wars": {
    title: "Anglo-Mysore & Anglo-Maratha Wars",
    summary:
      "4টি Anglo-Mysore War (Hyder Ali ও Tipu Sultan), 3টি Anglo-Maratha War (Salbai, Bassein, Pindari War) এবং ভারতীয় শক্তির পতনের কারণ।",
    contentHtml: `<div class="hand-sheet">
  <h2 class="hand-sec">1. Four Anglo-Mysore Wars (1767–1799)</h2>
  <table class="hand-table">
    <thead>
      <tr>
        <th>War</th>
        <th>Years</th>
        <th>Rulers / Governor</th>
        <th>Ending Treaty &amp; Result</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>1st War</strong></td><td>1767–69</td><td>Hyder Ali বনাম EIC + Nizam + Marathas</td><td><mark>Treaty of Madras (1769)</mark> — Hyder Madras পর্যন্ত পৌঁছান; প্রতিরক্ষা চুক্তি</td></tr>
      <tr><td><strong>2nd War</strong></td><td>1780–84</td><td>Hyder Ali (মৃত্যু 1782) ও Tipu বনাম <strong>Warren Hastings</strong></td><td><mark class="hand-blue">Treaty of Mangalore (1784)</mark> — পরস্পর এলাকা ফেরত</td></tr>
      <tr><td><strong>3rd War</strong></td><td>1790–92</td><td>Tipu Sultan বনাম <strong>Lord Cornwallis</strong> + Marathas + Nizam</td><td><mark class="hand-green">Treaty of Seringapatam (1792)</mark> — Tipu <strong>অর্ধেক রাজ্য</strong> ও ₹3 Cr হারান</td></tr>
      <tr><td><strong>4th War</strong></td><td>1799</td><td>Tipu Sultan বনাম <strong>Lord Wellesley</strong></td><td><strong>চুক্তি নেই</strong> — Tipu নিহত (4 May 1799); SA-র অধীনে Wodeyars পুনর্বহাল</td></tr>
    </tbody>
  </table>

  <div class="hand-row">
    <div class="hand-sticky">
      <span class="hand-sticky-title">Tipu Sultan Highlights</span>
      &#x2713; উপাধি: <em>&ldquo;Tiger of Mysore&rdquo;</em><br />
      &#x2713; Seringapatam-এ <strong>Tree of Liberty</strong> রোপণ<br />
      &#x2713; ফ্রান্সের <strong>Jacobin Club</strong>-এর সদস্য<br />
      &#x2713; ফ্রান্স, তুরস্ক ও ইরানে দূত প্রেরণ<br />
      &#x2713; <strong>লোহার রকেট (iron-cased rockets)</strong>-এর পথপ্রদর্শক
    </div>
    <div class="hand-oval">
      <strong>Memory Trick: Mysore Wars</strong>
      <b>M – M – S – Dead</b><br />
      1769: <b>M</b>adras<br />
      1784: <b>M</b>angalore<br />
      1792: <b>S</b>eringapatam<br />
      1799: Tipu নিহত (Wellesley)
    </div>
  </div>

  <h2 class="hand-sec">2. Three Anglo-Maratha Wars (1775–1818)</h2>
  <table class="hand-table">
    <thead>
      <tr>
        <th>War</th>
        <th>Years</th>
        <th>Trigger &amp; Key Events</th>
        <th>Treaty &amp; Impact</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>1st War</strong></td><td>1775–82</td><td>উত্তরাধিকার লড়াই: <em>Raghunath Rao</em> বোম্বের সাথে <strong>Treaty of Surat (1775)</strong> করেন</td><td><strong>Treaty of Salbai (1782)</strong> — <strong>20 বছরের শান্তি</strong>; Madhavrao II পেশোয়া থাকেন</td></tr>
      <tr><td><strong>2nd War</strong></td><td>1803–05</td><td>পেশোয়া <strong>Baji Rao II</strong> <mark>Treaty of Bassein (1802)</mark>-এ Subsidiary Alliance মানেন</td><td>Scindia, Bhonsle ও Holkar পরাজিত — মারাঠা ঐক্য ভেঙে যায়</td></tr>
      <tr><td><strong>3rd War</strong><br /><em>(Pindari War)</em></td><td>1817–18</td><td><strong>Lord Hastings</strong> পিণ্ডারি ও বিদ্রোহী মারাঠাদের দমন করেন</td><td><mark class="hand-pink">Peshwaship বিলুপ্ত!</mark> Baji Rao II-কে <strong>Bithoor</strong>-এ পাঠানো হয়; <strong>Satara</strong> পান Pratap Singh</td></tr>
    </tbody>
  </table>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">3. Why the Marathas Lost (4 Root Causes)</h2>
      <ul class="hand-list hand-arrow">
        <li><strong>দুর্বল অর্থনীতি:</strong> স্থায়ী শিল্পের বদলে <em>chauth</em> ও <em>sardeshmukhi</em>-র ওপর নির্ভরতা</li>
        <li><strong>অন্তর্দ্বন্দ্ব:</strong> Nana Phadnavis-এর মৃত্যুর পর Scindia, Holkar, Bhonsle ও Gaekwad নিজেদের মধ্যে লড়াই করে</li>
        <li><strong>দুর্বল নেতৃত্ব:</strong> Baji Rao II Bassein-এ সার্বভৌমত্ব জলাঞ্জলি দেন</li>
        <li><strong>সামরিক ঘাটতি:</strong> আধুনিক কামানের বদলে গেরিলা যুদ্ধের ওপর অতিরিক্ত নির্ভরতা</li>
      </ul>
    </div>
    <div class="hand-oval-green">
      <strong>Order Trick: S – B – P</strong>
      <b>S</b>albai (1782) &rarr; <b>B</b>assein (1802) &rarr; <b>P</b>eshwa শেষ (1818)<br />
      <small>উল্লেখ্য: Panipat III (1761)-এ Abdali-র কাছে হার আগে থেকেই দুর্বল করেছিল!</small>
    </div>
  </div>
</div>

[[visual:history-map-expansion]]

<div class="hand-sheet">
  <div class="hand-rev">
    <div class="hand-rev-head">Quick Revision Box</div>
    <div class="hand-rev-body">
      <div>&#x2713; <strong>Mysore treaties:</strong> M – M – S – Dead</div>
      <div>&#x2713; <strong>20 yrs peace:</strong> Treaty of Salbai (1782)</div>
      <div>&#x2713; <strong>Bassein (1802):</strong> Baji Rao II + SA</div>
      <div>&#x2713; <strong>Pindari War:</strong> 3rd Maratha (1817–18)</div>
      <div>&#x2713; <strong>Satara given to:</strong> Pratap Singh</div>
      <div>&#x2713; <strong>GG in 1818:</strong> Lord Hastings</div>
    </div>
  </div>

  <h2 class="hand-sec">4. Assertion–Reason Practice</h2>
  <div class="hand-row">
    <div class="hand-mcq">
      <p><strong>A:</strong> Third Anglo-Maratha War (1817–18) Pindari War নামেও পরিচিত।</p>
      <p><strong>R:</strong> এর শেষে Peshwaship বিলুপ্ত হয় এবং শিবাজির বংশধরের জন্য Satara রাজ্য গঠিত হয়।</p>
      <ul class="hand-list">
        <li>(a) A ও R উভয়ই সত্য এবং R হলো A-এর সঠিক ব্যাখ্যা</li>
        <li>(b) উভয়ই সত্য, কিন্তু R ব্যাখ্যা নয়</li>
        <li>(c) A সত্য, R মিথ্যা</li>
        <li>(d) A মিথ্যা, R সত্য</li>
      </ul>
      <span class="hand-ans">Ans: (b)</span>
    </div>
    <div class="hand-oval-blue">
      <strong>Exam Trap Check!</strong>
      <strong>Treaty of Surat (1775)</strong> ও <strong>Treaty of Salbai (1782)</strong> গুলিয়ে ফেলবেন না — Surat 1ম যুদ্ধ <em>শুরু</em> করে, Salbai <em>শেষ</em> করে!
    </div>
  </div>
</div>`,
    keyTakeaways: [
      "4টি Anglo-Mysore War-এর চুক্তির ট্রিক: Madras (1769) → Mangalore (1784) → Seringapatam (1792) → Tipu নিহত (1799)।",
      "Tipu Sultan Seringapatam-এ Tree of Liberty রোপণ করেন, Jacobin Club-এ যোগ দেন এবং লোহার রকেট ব্যবহার করেন।",
      "3টি Anglo-Maratha War: Salbai (1782, 20 বছরের শান্তি), Bassein (1802, Baji Rao II SA মানেন), এবং 3rd War / Pindari War (1817–18, Peshwaship বিলুপ্ত)।",
      "1818 সালে শিবাজির বংশধর Pratap Singh-কে Satara রাজ্য দেওয়া হয়।",
    ],
    quiz: [
      {
        question: "কোন চুক্তির মাধ্যমে Third Anglo-Mysore War (1790–92) শেষ হয় এবং Tipu অর্ধেক রাজ্য হারান?",
        options: [
          "Treaty of Madras",
          "Treaty of Mangalore",
          "Treaty of Seringapatam",
          "Treaty of Salbai",
        ],
        correctIndex: 2,
        explanation:
          "Mysore ট্রিক (M–M–S–Dead): Madras (1769), Mangalore (1784), Seringapatam (1792), Tipu নিহত (1799)।",
      },
      {
        question: "কোন চুক্তি ইংরেজ ও মারাঠাদের মধ্যে 20 বছরের শান্তি নিশ্চিত করেছিল?",
        options: [
          "Treaty of Surat (1775)",
          "Treaty of Salbai (1782)",
          "Treaty of Bassein (1802)",
          "Treaty of Poona (1817)",
        ],
        correctIndex: 1,
        explanation:
          "Treaty of Salbai (1782) First Anglo-Maratha War শেষ করে এবং 20 বছরের শান্তি দেয়।",
      },
      {
        question: "কোন যুদ্ধ 'Pindari War' নামেও পরিচিত এবং এতে Peshwaship বিলুপ্ত হয়?",
        options: [
          "First Anglo-Maratha War",
          "Second Anglo-Maratha War",
          "Third Anglo-Maratha War",
          "Fourth Anglo-Mysore War",
        ],
        correctIndex: 2,
        explanation:
          "Lord Hastings-এর সময়ে Third Anglo-Maratha War (1817–18) পিণ্ডারিদের দমন ও Peshwaship বিলুপ্ত করে।",
      },
    ],
  },

  "constitutional-acts-and-expansion-1773-1856": {
    title: "Constitutional Acts & Expansion (1773–1856)",
    summary:
      "Regulating Act 1773, Pitt's Act 1784, Wellesley-র Subsidiary Alliance, Charter Acts (1813, 1833, 1853), Dalhousie-র Doctrine of Lapse ও Wood's Despatch।",
    contentHtml: `<div class="hand-sheet">
  <h2 class="hand-sec">1. Key Company Acts (1773–1853) — Master Matrix</h2>
  <table class="hand-table">
    <thead>
      <tr>
        <th>Act</th>
        <th>GG / Key Figure</th>
        <th>High-Yield Provisions</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>Regulating Act, 1773</strong></td><td>Warren Hastings</td><td>1ম GG Bengal; কলকাতায় SC (1774, CJ <strong>Elijah Impey</strong> + 3); ব্যক্তিগত ব্যবসা ও ঘুষ নিষিদ্ধ</td></tr>
      <tr><td><strong>Pitt's India Act, 1784</strong></td><td>William Pitt</td><td><strong>Double Govt:</strong> Court of Directors (বাণিজ্যিক) + Board of Control (রাজনৈতিক)</td></tr>
      <tr><td><strong>Charter Act, 1813</strong></td><td>Lord Minto I</td><td>শিক্ষায় <mark>₹1 লক্ষ/বছর</mark>; মিশনারি অনুমোদন; একচেটিয়া বাণিজ্য শেষ <em>(চা ও চীন বাদে)</em></td></tr>
      <tr><td><strong>Charter Act, 1833</strong></td><td>William Bentinck</td><td>1ম GG of India; <strong>সব বাণিজ্য বন্ধ</strong>; 4র্থ <strong>Law Member</strong> (<em>Macaulay</em>); Law Commission</td></tr>
      <tr><td><strong>Charter Act, 1853</strong></td><td>Lord Dalhousie</td><td>Leg. ও Exec. বিভাজন; <strong>6 Leg. Councillor</strong> (4 স্থানীয়); <strong>উন্মুক্ত ICS পরীক্ষা</strong> (Macaulay Comm. 1854)</td></tr>
    </tbody>
  </table>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">2. Lord Wellesley (1798–1805) — &ldquo;Bengal Tiger&rdquo;</h2>
      <ul class="hand-list hand-arrow">
        <li>লক্ষ্য: <em>&ldquo;British Empire in India&rdquo;</em>-কে <strong>&ldquo;British Empire of India&rdquo;</strong> করা</li>
        <li><strong>Subsidiary Alliance:</strong> ব্রিটিশ সেনা রাখা, খরচ দেওয়া, ব্রিটিশ <strong>Resident</strong> রাখা ও পররাষ্ট্রনীতি সমর্পণ</li>
        <li><strong>Order Trick (H–M–T–A–P):</strong> <mark>Hyderabad (1798, 1ম)</mark> &rarr; Mysore (1799) &rarr; Tanjore (1799) &rarr; Awadh (1801) &rarr; Peshwa (1802)</li>
        <li>সিভিল সার্ভেন্টদের প্রশিক্ষণে কলকাতায় <strong>Fort William College (1800)</strong> (1802-এ বন্ধ)</li>
        <li>প্রধান ঘটনা: 4র্থ Mysore যুদ্ধ (1799), 2য় Maratha যুদ্ধ (1803–05), Treaty of Bassein (1802)</li>
      </ul>
    </div>
    <div class="hand-sticky">
      <span class="hand-sticky-title">Note on 1833 Law Member!</span>
      Charter Act 1833 আইন তৈরির জন্য <strong>4র্থ (Law) Member</strong> (<em>Lord Macaulay</em>) যোগ করে।<br />
      Charter Act <strong>1853</strong> তাঁকে <strong>পূর্ণ ভোটাধিকার</strong> দেয়!
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">3. Lord Dalhousie (1848–1856) — &ldquo;Maker of Modern India&rdquo;</h2>
      <ul class="hand-list hand-check">
        <li><strong>সর্বকনিষ্ঠ গভর্নর-জেনারেল</strong> (মাত্র <strong>36 বছর</strong> বয়সে)</li>
        <li><mark class="hand-pink">Doctrine of Lapse:</mark> দত্তক পুত্রকে ব্রিটিশ অনুমতি ছাড়া সিংহাসন নয়<br />
          ক্রম: <strong>Satara (1848, 1ম)</strong> &rarr; Jaitpur ও Sambalpur (1849) &rarr; Baghat (1850) &rarr; Udaipur (1852) &rarr; Jhansi (1853) &rarr; Nagpur (1854)</li>
        <li><strong>Awadh (1856):</strong> <strong>অভিযুক্ত কুশাসনের (misgovernance)</strong> কারণে দখল (Lapse নয়!)</li>
        <li><strong>রেলপথ (1853):</strong> বোম্বে–থানে (34 km) · <strong>টেলিগ্রাফ</strong> (কলকাতা–আগ্রা) · <strong>Post Office Act (1854)</strong> · <strong>PWD</strong></li>
        <li><strong>Widow Remarriage Act (1856)</strong> খসড়া · <strong>2য় Anglo-Sikh যুদ্ধ (1848–49)</strong> পাঞ্জাব দখল</li>
      </ul>
    </div>
    <div class="hand-oval-green">
      <strong>Wood's Despatch (1854)</strong>
      <em>&ldquo;Magna Carta of English Education&rdquo;</em><br />
      &#x2713; মাতৃভাষায় প্রাথমিক বিদ্যালয়<br />
      &#x2713; Anglo-vernacular উচ্চবিদ্যালয়<br />
      &#x2713; বিশ্ববিদ্যালয়: <strong>Cal, Bom, Mad (1857)</strong><br />
      &#x2713; Grants-in-aid ও নারী শিক্ষা
    </div>
  </div>
</div>

[[visual:history-timeline-1740-1856]]

<div class="hand-sheet">
  <div class="hand-rev">
    <div class="hand-rev-head">Quick Revision Box</div>
    <div class="hand-rev-body">
      <div>&#x2713; <strong>1813 Act:</strong> শিক্ষায় ₹1L; চা+চীন বহাল</div>
      <div>&#x2713; <strong>1833 Act:</strong> 1ম Law Member (Macaulay)</div>
      <div>&#x2713; <strong>1st SA state:</strong> Hyderabad (1798)</div>
      <div>&#x2713; <strong>1st Lapse:</strong> Satara (1848)</div>
      <div>&#x2713; <strong>Awadh (1856):</strong> কুশাসন (Misgovernance)</div>
      <div>&#x2713; <strong>Wood's (1854):</strong> Magna Carta of Edu</div>
    </div>
  </div>

  <h2 class="hand-sec">4. Assertion–Reason Practice</h2>
  <div class="hand-row">
    <div class="hand-mcq">
      <p><strong>A:</strong> Lord Dalhousie 1856 সালে Doctrine of Lapse ব্যবহার করে Awadh দখল করেন।</p>
      <p><strong>R:</strong> Dalhousie নবাব Wajid Ali Shah-এর বিরুদ্ধে কুশাসনের অভিযোগ এনে Awadh দখল করেন।</p>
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
      মনে রাখুন: Doctrine of Lapse-এ <strong>1ম রাজ্য Satara (1848)</strong>; কিন্তু <strong>Awadh (1856)</strong> দখল হয় <em>কুশাসনের অভিযোগে</em>, Lapse নয়!
    </div>
  </div>
</div>`,
    keyTakeaways: [
      "Regulating Act 1773 Warren Hastings-কে 1ম GG Bengal করে; Pitt's Act 1784 Double Government চালু করে।",
      "Wellesley ('Bengal Tiger') Subsidiary Alliance চালু করেন — 1ম রাজ্য Hyderabad (1798)।",
      "Charter Act 1813 শিক্ষায় ₹1 লক্ষ দেয় (চা ও চীন বাণিজ্য বহাল); 1833 Act Bentinck-কে 1ম GG India করে ও সব বাণিজ্য বন্ধ করে।",
      "Dalhousie (36 বছর, সর্বকনিষ্ঠ GG) Doctrine of Lapse (Satara 1ম, 1848), রেলপথ (1853) ও Wood's Despatch (1854) আনেন।",
    ],
    quiz: [
      {
        question: "Lord Wellesley-র Subsidiary Alliance (1798) কোন রাজ্য প্রথম গ্রহণ করে?",
        options: ["Mysore", "Awadh", "Hyderabad", "Tanjore"],
        correctIndex: 2,
        explanation:
          "ক্রম (H–M–T–A–P): Hyderabad (1798) প্রথম, তারপর Mysore, Tanjore, Awadh ও Peshwa।",
      },
      {
        question: "1856 সালে কোন সরকারি কারণে Lord Dalhousie Awadh দখল করেন?",
        options: [
          "Doctrine of Lapse",
          "Subsidiary Alliance ভঙ্গ",
          "অভিযুক্ত কুশাসন (Misgovernance)",
          "যুদ্ধে পরাজয়",
        ],
        correctIndex: 2,
        explanation:
          "Satara (1848) ছিল Doctrine of Lapse-এ প্রথম; Awadh (1856) কুশাসনের অভিযোগে দখল হয়।",
      },
      {
        question: "কোন দলিলকে 'Magna Carta of English Education in India' বলা হয়?",
        options: [
          "Charter Act 1813",
          "Macaulay's Minute 1835",
          "Wood's Despatch 1854",
          "Hunter Commission 1882",
        ],
        correctIndex: 2,
        explanation:
          "Wood's Despatch (1854) প্রাথমিক থেকে Calcutta, Bombay ও Madras বিশ্ববিদ্যালয় (1857) পর্যন্ত কাঠামো দেয়।",
      },
    ],
  },

  "british-policies-princely-states-land-revenue": {
    title: "British Policies: Princely States & Land Revenue Systems",
    summary:
      "দেশীয় রাজ্যগুলির প্রতি ব্রিটিশ নীতির 5টি ধাপ (1740–1947) এবং Zamindari (Sunset Law), Ryotwari ও Mahalwari ব্যবস্থার তুলনা।",
    contentHtml: `<div class="hand-sheet">
  <h2 class="hand-sec">1. Five Stages of Policy Toward Princely States</h2>
  <table class="hand-table">
    <thead>
      <tr>
        <th>Stage</th>
        <th>Period</th>
        <th>Key Feature &amp; Architect</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>1. Struggle for Equality</strong></td><td>1740–1765</td><td>EIC ভারতীয় শক্তিগুলোর সমান বাণিজ্যিক প্রতিদ্বন্দ্বী হিসেবে আচরণ করে</td></tr>
      <tr><td><strong>2. Policy of Ring Fence</strong></td><td>1765–1813</td><td><strong>Warren Hastings</strong> নিজ সীমানা রক্ষায় buffer states (অযোধ্যা) তৈরি করেন</td></tr>
      <tr><td><strong>3. Subordinate Isolation</strong></td><td>1813–1857</td><td>Paramountcy প্রতিষ্ঠিত; পররাষ্ট্রনীতি সমর্পণ; <em>Doctrine of Lapse</em> চূড়ান্ত</td></tr>
      <tr><td><strong>4. Subordinate Union</strong></td><td>1857–1935</td><td>রাজ্য দখল বন্ধ; <em>Chamber of Princes (1921)</em>; <em>Butler Comm. (1927)</em></td></tr>
      <tr><td><strong>5. Equal Federation</strong></td><td>1935–1947</td><td><strong>GoI Act 1935</strong>-এর প্রস্তাব (ঐচ্ছিক যুক্তরাষ্ট্র — <em>কখনো বাস্তবায়িত হয়নি</em>)</td></tr>
    </tbody>
  </table>
</div>

[[visual:history-princely-states-stages]]

<div class="hand-sheet">
  <h2 class="hand-sec">2. Quick Comparison Table: 3 Land Revenue Systems</h2>
  <table class="hand-table">
    <thead>
      <tr>
        <th>Feature</th>
        <th>Permanent / Zamindari</th>
        <th>Ryotwari</th>
        <th>Mahalwari</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>Year &amp; Founder</strong></td><td><strong>1793</strong> — Lord Cornwallis (<em>John Shore</em> পরিকল্পক)</td><td><strong>1820</strong> — Thomas Munro ও Capt. Read</td><td><strong>1822 / 1833</strong> — Holt Mackenzie ও Bentinck</td></tr>
      <tr><td><strong>Area Share</strong></td><td><mark class="hand-pink">~19%</mark></td><td><mark class="hand-blue">~51% (সর্বোচ্চ!)</mark></td><td><mark>~30%</mark></td></tr>
      <tr><td><strong>Who Paid Tax?</strong></td><td><strong>Zamindar</strong> (বংশানুক্রমিক মালিক)</td><td><strong>Ryot</strong> (সরাসরি কৃষক)</td><td><strong>Lambardar</strong> (গ্রামপ্রধান)</td></tr>
      <tr><td><strong>Regions</strong></td><td>বাংলা, বিহার, ওড়িশা, বারাণসী, উত্তর কর্নাটিক</td><td>Madras, Bombay, Assam, Coorg, Berar</td><td>গঙ্গা উপত্যকা, NW Provinces, মধ্য ভারত, পাঞ্জাব</td></tr>
      <tr><td><strong>Key Rule / Flaw</strong></td><td><strong>10/11 EIC, 1/11 জমিদার</strong>; <mark>Sunset Law</mark> (সূর্যাস্তের আগে না দিলে নিলাম!)</td><td>20–30 বছর পরপর পুনর্নির্ধারণ; চড়া হারে কৃষক সর্বস্বান্ত</td><td><em>&ldquo;Mahal&rdquo;</em> = গ্রাম/এস্টেট; <strong>যৌথভাবে কর প্রদান</strong></td></tr>
    </tbody>
  </table>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">3. Drawbacks &amp; Economic Impact</h2>
      <ul class="hand-list hand-arrow">
        <li><strong>Zamindari ত্রুটি:</strong> কৃষকের কাছ থেকে জমিদারের আদায়ের <em>সর্বোচ্চ সীমা ছিল না</em> · অনুপস্থিত জমিদারি</li>
        <li><strong>শিল্প ধ্বংস (De-industrialisation):</strong> একতরফা মুক্ত বাণিজ্যে ভারতের তাঁত ও কুটিরশিল্প ধ্বংস</li>
        <li><strong>কৃষির বাণিজ্যিকীকরণ:</strong> নীল, তুলা ও আফিম চাষে বাধ্য &rarr; ঘন ঘন দুর্ভিক্ষ</li>
        <li><strong>Drain of Wealth:</strong> <strong>Dadabhai Naoroji</strong> (<em>Poverty &amp; Un-British Rule in India</em>) ও <strong>R. C. Dutt</strong> তুলে ধরেন</li>
      </ul>
    </div>
    <div class="hand-oval">
      <strong>Memory Trick: Z – R – M</strong>
      এলাকার ভাগ: <b>19% – 51% – 30%</b><br />
      প্রবর্তক:<br />
      <b>C</b>ornwallis (Z) · <b>M</b>unro (R) · <b>H</b>olt (M)<br />
      <small>Ryot = কৃষক · Mahal = গ্রাম</small>
    </div>
  </div>
</div>

[[visual:history-map-land-revenue]]

<div class="hand-sheet">
  <div class="hand-rev">
    <div class="hand-rev-head">Quick Revision Box</div>
    <div class="hand-rev-body">
      <div>&#x2713; <strong>Princely trick:</strong> E – R – SI – SU – EF</div>
      <div>&#x2713; <strong>Zamindari:</strong> 1793, Cornwallis (19%)</div>
      <div>&#x2713; <strong>Sunset Law:</strong> Permanent Settlement</div>
      <div>&#x2713; <strong>Ryotwari:</strong> 1820, Munro (51% সর্বোচ্চ)</div>
      <div>&#x2713; <strong>Mahalwari:</strong> Lambardar (30%)</div>
      <div>&#x2713; <strong>Drain Theory:</strong> Dadabhai Naoroji</div>
    </div>
  </div>

  <h2 class="hand-sec">4. Assertion–Reason Practice</h2>
  <div class="hand-row">
    <div class="hand-mcq">
      <p><strong>A:</strong> Mahalwari ব্যবস্থায় জমির রাজস্ব গোটা গ্রাম থেকে যৌথভাবে আদায় করা হতো।</p>
      <p><strong>R:</strong> গ্রামপ্রধান (Lambardar)-কে পুরো Mahal-এর রাজস্ব সংগ্রহ ও জমা দেওয়ার দায়িত্ব দেওয়া হয়।</p>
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
      কোন ব্যবস্থা ব্রিটিশ ভারতের <strong>সবচেয়ে বেশি এলাকায়</strong> ছিল? <strong>Ryotwari (~51%)</strong> — Zamindari (~19%) নয়!
    </div>
  </div>
</div>`,
    keyTakeaways: [
      "দেশীয় রাজ্য নীতির 5 ধাপ (E–R–SI–SU–EF): Equality, Ring Fence, Subordinate Isolation, Subordinate Union ও Equal Federation।",
      "Permanent Settlement (1793, Cornwallis) ~19% এলাকায় ছিল; EIC 10/11 ভাগ নিত ও Sunset Law চালু ছিল।",
      "Ryotwari (1820, Munro ও Read) ~51% এলাকায় ছিল (সর্বোচ্চ!) — সরাসরি কৃষকের কাছ থেকে কর নেওয়া হতো।",
      "Mahalwari (1822/33, Holt Mackenzie ও Bentinck) ~30% এলাকায় ছিল — Lambardar যৌথভাবে কর দিতেন।",
    ],
    quiz: [
      {
        question: "ব্রিটিশ ভারতের সবচেয়ে বেশি এলাকায় (~51%) কোন ভূমি রাজস্ব ব্যবস্থা প্রচলিত ছিল?",
        options: [
          "Permanent Settlement (Zamindari)",
          "Ryotwari System",
          "Mahalwari System",
          "Izaredari System",
        ],
        correctIndex: 1,
        explanation:
          "ট্রিক (Z–R–M = 19–51–30): Ryotwari সবচেয়ে বেশি (~51%), Mahalwari ~30% ও Zamindari ~19%।",
      },
      {
        question: "'Sunset Law' কোন ভূমি রাজস্ব ব্যবস্থার সাথে জড়িত?",
        options: [
          "Permanent Settlement (1793)",
          "Ryotwari System (1820)",
          "Mahalwari System (1822)",
          "Taluqdari System",
        ],
        correctIndex: 0,
        explanation:
          "Permanent Settlement-এ নির্ধারিত দিনে সূর্যাস্তের আগে কর না দিলে জমিদারি নিলাম করা হতো।",
      },
      {
        question: "Mahalwari ব্যবস্থায় ব্রিটিশদের কর জমা দেওয়ার দায়িত্ব কার ছিল?",
        options: [
          "জমিদার",
          "পৃথক কৃষক (ryot)",
          "Lambardar (গ্রামপ্রধান)",
          "দেওয়ান",
        ],
        correctIndex: 2,
        explanation:
          "Mahalwari ব্যবস্থায় গ্রামপ্রধান (Lambardar) যৌথভাবে পুরো গ্রামের কর সংগ্রহ ও জমা দিতেন।",
      },
    ],
  },
  ...HISTORY_BN_6_10,
  ...HISTORY_BN_11_15,
  ...HISTORY_BN_16_20,
  ...HISTORY_BN_21_24,
};
