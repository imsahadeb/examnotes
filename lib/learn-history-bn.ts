import type { BengaliChapterOverlay } from "./learn-polity-bn";
import { HISTORY_BN_6_10 } from "./learn-history-bn-6-10";
import { HISTORY_BN_11_15 } from "./learn-history-bn-11-15";
import { HISTORY_BN_16_20 } from "./learn-history-bn-16-20";
import { HISTORY_BN_21_24 } from "./learn-history-bn-21-24";

export const HISTORY_BN_CHAPTERS: Record<string, BengaliChapterOverlay> = {
  "advent-of-europeans-in-india": {
    title: "Advent of Europeans in India (1498–1740)",
    summary:
      "Vasco da Gama ও পর্তুগিজদের আগমন, ইউরোপীয়দের আসার সঠিক ক্রম (Portuguese, Dutch, English, Danes, French), কে প্রথম এল ও কে শেষ গেল, প্রথম ও প্রধান কারখানা, গুরুত্বপূর্ণ ব্যক্তিত্ব এবং Battle of Colachel।",
    contentHtml: `<div class="hand-sheet">
  <div class="hand-row">
    <div>
      <h2 class="hand-sec">1. Why Europeans Came &amp; Vasco da Gama (1498)</h2>
  <div class="hand-gallery">
    <div class="hand-gallery-title">গুরুত্বপূর্ণ ব্যক্তিত্ব</div>
  <div class="hand-gallery-row">
    <div class="hand-portrait-item"><img class="hand-portrait-img" src="/learn/history-leaders/vasco-da-gama.jpg" alt="Vasco da Gama" loading="lazy" /><div class="hand-portrait-cap">Vasco da Gama<span class="hand-portrait-sub">Calicut, 1498</span></div></div>
  </div>
  </div>

      <ul class="hand-list hand-arrow">
        <li><strong>কারণ:</strong> <strong>1453</strong> সালে অটোমান তুর্কিদের <strong>Constantinople</strong> দখলের ফলে স্থলপথের মসলা বাণিজ্য বন্ধ হয়ে যায়</li>
        <li><strong>1487–88:</strong> পর্তুগিজ নাবিক <strong>Bartolomeu Dias</strong> আফ্রিকার দক্ষিণ প্রান্ত (<em>Cape of Good Hope</em>) ঘুরে পৌঁছান</li>
        <li><mark>Vasco da Gama (May 1498):</mark> Cape of Good Hope ঘুরে গুজরাটি নাবিক <strong>Abdul Majid</strong>-এর সহায়তায় ভারতে পৌঁছান</li>
        <li>কেরালার <strong>Calicut (Kozhikode)</strong> বন্দরে নামেন — হিন্দু শাসক <strong>Zamorin (Samudri)</strong> তাঁকে স্বাগত জানান</li>
        <li>কালোমরিচ ও মসলা নিয়ে পর্তুগালে ফিরে যাত্রা খরচের প্রায় <strong>60 গুণ</strong> লাভ করেন!</li>
        <li><strong>পরবর্তী যাত্রা:</strong> 2য় যাত্রা (1502) · 3য় যাত্রা (1524, ভাইসরয় হয়ে আসেন; <strong>Cochin-এ মৃত্যু</strong>)</li>
      </ul>
    </div>
    <div class="hand-oval">
      <strong>Arrival Order: P – D – E – Dan – Fren</strong>
      <b>1. P</b>ortuguese (1498)<br />
      <b>2. D</b>utch (1605)<br />
      <b>3. E</b>nglish (1608 / 1611 / 1613)<br />
      <b>4. Dan</b>es (1620)<br />
      <b>5. Fren</b>ch (1668)
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">2. Company Formation vs. Arrival in India (Exam Trap!)</h2>
      <table class="hand-table">
        <thead>
          <tr>
            <th>Power</th>
            <th>Company Formed</th>
            <th>Arrived / 1st Factory</th>
            <th>Left India</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><strong>Portuguese</strong></td><td>Estado da India (1505)</td><td><strong>1498</strong> (Calicut আগমন)</td><td><strong>1961</strong> (Goa — <em>সর্বশেষ!</em>)</td></tr>
          <tr><td><strong>Dutch</strong></td><td>VOC (<strong>1602</strong>)</td><td><strong>1605</strong> (Masulipatnam)</td><td>1759 পরাজয় / <strong>1825</strong> চুক্তি</td></tr>
          <tr><td><strong>English</strong></td><td>EIC (<strong>1600</strong>)</td><td>1608 / <strong>1611</strong> (T) / <strong>1613</strong> (P)</td><td><strong>15 Aug 1947</strong></td></tr>
          <tr><td><strong>Danes</strong></td><td>Danish EIC (1616)</td><td><strong>1620</strong> (Tranquebar, TN)</td><td><strong>1845</strong> (ব্রিটিশদের কাছে <em>বিক্রি</em>)</td></tr>
          <tr><td><strong>French</strong></td><td>French EIC (1664)</td><td><strong>1668</strong> (Surat)</td><td><strong>1954</strong> (de facto) / 1962 (de jure)</td></tr>
        </tbody>
      </table>
    </div>
    <div class="hand-sticky">
      <span class="hand-sticky-title">First In, Last Out!</span>
      <strong>প্রথম আগমন:</strong> Portuguese (<strong>1498</strong>)<br />
      <strong>সর্বশেষ প্রস্থান:</strong> Portuguese (<strong>19 Dec 1961</strong>, <em>Operation Vijay</em>-এর মাধ্যমে Goa, Daman ও Diu মুক্ত — প্রায় 463 বছর!)<br />
      <small><strong>Trap:</strong> ইংরেজ EIC (1600) ডাচ VOC (1602)-এর আগে গঠিত হলেও ভারতে <strong>ডাচরা আগে কারখানা খোলে</strong> (1605)!</small>
    </div>
  </div>
</div>

[[visual:history-european-chronology]]
[[visual:history-map-european-factories]]

<div class="hand-sheet">
  <h2 class="hand-sec">3. The Portuguese (1498–1961) — Key Viceroys &amp; Contributions</h2>
  <div class="hand-row">
    <div>
      <ul class="hand-list">
        <li><strong>প্রথম কারখানা ও দুর্গ:</strong> <strong>Calicut (1500)</strong> (<em>Pedro Álvares Cabral</em>) &rarr; <mark>1st স্থায়ী: Cochin (1503)</mark> (<em>Fort Emmanuel</em>) &rarr; <mark class="hand-blue">2nd: Cannanore (1505)</mark></li>
        <li><strong>Francisco de Almeida (1505–09):</strong> ভারতের <strong>প্রথম পর্তুগিজ ভাইসরয়</strong> · চালু করেন <strong>Blue Water Policy</strong> ও <strong>Cartaz System</strong> (নৌ-অনুমতিপত্র)</li>
        <li><strong>Alfonso de Albuquerque (1509–15):</strong> ভারতে পর্তুগিজ শক্তির <strong>প্রকৃত প্রতিষ্ঠাতা</strong> · <mark class="hand-pink">Goa দখল (1510)</mark> (<em>Yusuf Adil Shah</em>-এর কাছ থেকে) · গোয়ায় <strong>সতীদাহ নিষিদ্ধ</strong> করেন</li>
        <li><strong>Nino da Cunha (1529–38):</strong> রাজধানী <strong>Cochin &rarr; Goa (1530)</strong>-এ স্থানান্তর; <strong>Bassein ও Diu</strong> দখল</li>
        <li><strong>অন্যান্য ঘাঁটি:</strong> Daman (1559), Salsette, Bombay (1661 সালে যৌতুক), <strong>Hooghly</strong> (1632 সালে Shah Jahan বিতাড়িত করেন)</li>
      </ul>
    </div>
    <div class="hand-oval-green">
      <strong>Portuguese Contributions</strong>
      &#x2713; গোয়ায় প্রথম <strong>Printing Press</strong> (1556)<br />
      &#x2713; ফসল: <strong>তামাক, আলু, টমেটো, লঙ্কা, কাজু, পেঁপে, আনারস, ভুট্টা</strong><br />
      &#x2713; জাহাজ নির্মাণ ও Gothic স্থাপত্য<br />
      &#x2713; <strong>প্রস্থান:</strong> Operation Vijay (19 Dec 1961)
    </div>
  </div>

  <h2 class="hand-sec">4. Dutch, English, Danes &amp; French — Where They Settled &amp; Key People</h2>
  <div class="hand-row">
    <div>
      <h3 class="hand-sec" style="font-size:15px;margin-top:4px;">Dutch (VOC, 1602)</h3>
      <ul class="hand-list">
        <li><strong>1st কারখানা:</strong> <mark>Masulipatnam (1605)</mark> (<em>Van der Hagen</em>)</li>
        <li><strong>অন্যান্য ঘাঁটি:</strong> Pulicat (1610, <em>Fort Geldria</em>), Surat (1616), Chinsurah/Bengal (1653), Nagapattinam (1658 — 1690 থেকে সদর দপ্তর), Cochin (1663)</li>
        <li><strong>গুরুত্বপূর্ণ ব্যক্তিত্ব:</strong> <em>Cornelis de Houtman</em> (1596), <em>Pieter Both</em></li>
        <li><mark class="hand-pink">Battle of Colachel (1741):</mark> ত্রিবাঙ্কুরের রাজা <strong>Marthanda Varma</strong> ডাচদের শোচনীয়ভাবে পরাজিত করেন!</li>
        <li><strong>Battle of Bedara (1759):</strong> ইংরেজদের কাছে পরাজয়ের পর ডাচরা ইন্দোনেশিয়ায় মনোযোগ দেয় (1825-এ সম্পূর্ণ প্রস্থান)</li>
      </ul>
    </div>
    <div>
      <h3 class="hand-sec" style="font-size:15px;margin-top:4px;">Danes (Danish EIC, 1616)</h3>
      <ul class="hand-list">
        <li><strong>1st কারখানা:</strong> <mark class="hand-blue">Tranquebar / Tharangambadi (Tamil Nadu, 1620)</mark> — <em>Ove Gjedde</em></li>
        <li><strong>বাংলার ঘাঁটি:</strong> <strong>Serampore (1755)</strong> — <em>William Carey</em>-এর মিশন প্রেসের জন্য বিখ্যাত</li>
        <li><strong>প্রস্থান (Sell):</strong> <strong>1845</strong> সালে ভারতের সমস্ত ঘাঁটি <strong>ব্রিটিশদের কাছে বিক্রি</strong> করে দেয়</li>
      </ul>
      <div class="hand-oval-blue" style="margin-top:10px;">
        <strong>Dutch Downfall Twin Battles</strong>
        <b>1741 — Colachel:</b> বনাম Marthanda Varma<br />
        <b>1759 — Bedara:</b> বনাম British EIC
      </div>
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h3 class="hand-sec" style="font-size:15px;margin-top:4px;">English (EIC, 31 Dec 1600)</h3>
      <ul class="hand-list hand-check">
        <li><strong>স্থলপথে প্রথম:</strong> <em>John Mildenhall</em> (1599, আকবরের দরবার)</li>
        <li><strong>1608:</strong> <strong>Capt. William Hawkins</strong> (জাহাজ <em>Hector</em>) জাহাঙ্গীরের দরবারে যান (<em>English Khan</em> উপাধি), কিন্তু পর্তুগিজ বাধায় Surat অনুমতি পাননি</li>
        <li><strong>কারখানা:</strong> <mark>Temporary (T) — Machilipatnam (1611)</mark> · <strong>Battle of Swally (1612)</strong> &rarr; <mark class="hand-green">Permanent (Perm) — Surat (1613)</mark></li>
        <li><strong>1615–19:</strong> <strong>Sir Thomas Roe</strong> জাহাঙ্গীরের কাছ থেকে সারা মোগল সাম্রাজ্যে ব্যবসার ফরমান পান</li>
        <li><strong>3টি Presidency:</strong> <strong>Madras (1639)</strong> — <em>Francis Day</em> · <strong>Bombay (1668)</strong> — <em>Gerald Aungier</em> · <strong>Calcutta (1690)</strong> — <em>Job Charnock</em> (<em>Fort William</em>)</li>
        <li><strong>1717 Farman:</strong> <em>Farrukhsiyar's Farman</em> (<em>John Surman</em>, দোভাষী <em>Khwaja Sarhad</em> ও চিকিৎসক <em>Dr. William Hamilton</em>) — <em>&ldquo;Magna Carta of EIC&rdquo;</em>; বাংলায় বার্ষিক <strong>₹3,000</strong>-এর বিনিময়ে <strong><em>dastak</em></strong> (শুল্কমুক্ত পাস), Surat (₹10,000/yr), Hyderabad শুল্কমুক্ত ও Bombay মুদ্রা সারা মোগল ভারতে বৈধ &rarr; বিস্তারিত <strong>Ch. 3</strong>!</li>
      </ul>
    </div>
    <div>
      <h3 class="hand-sec" style="font-size:15px;margin-top:4px;">French (French EIC, 1664)</h3>
      <ul class="hand-list">
        <li><strong>প্রতিষ্ঠাতা:</strong> <strong>Jean-Baptiste Colbert</strong> (সম্রাট Louis XIV-এর অর্থমন্ত্রী)</li>
        <li><strong>1st কারখানা:</strong> <mark>Surat (1668)</mark> — <strong>Francois Caron</strong></li>
        <li><strong>2nd কারখানা:</strong> <strong>Masulipatnam (1669)</strong> — <em>Marcara</em></li>
        <li><strong>সদর দপ্তর:</strong> <strong>Pondicherry (1673–74)</strong> — <strong>Francois Martin</strong></li>
        <li><strong>অন্যান্য ঘাঁটি:</strong> <strong>Chandernagore</strong>, Mahe (1725), Yanam, Karaikal (1739)</li>
        <li><strong>প্রস্থান:</strong> Chandernagore (1949/52); Pondicherry ইত্যাদি — de facto <strong>1 Nov 1954</strong>, de jure <strong>1962</strong></li>
      </ul>
    </div>
  </div>

  <div class="hand-rev">
    <div class="hand-rev-head">Quick Revision Box</div>
    <div class="hand-rev-body">
      <div>&#x2713; <strong>আগমন ক্রম:</strong> P – D – E – Dan – Fren</div>
      <div>&#x2713; <strong>প্রথম আগমন ও শেষ প্রস্থান:</strong> Portuguese (1498–1961)</div>
      <div>&#x2713; <strong>Blue Water / Cartaz:</strong> Almeida</div>
      <div>&#x2713; <strong>প্রকৃত প্রতিষ্ঠাতা / Goa 1510:</strong> Albuquerque</div>
      <div>&#x2713; <strong>Colachel (1741):</strong> Marthanda Varma ডাচদের হারান</div>
      <div>&#x2713; <strong>Danes প্রস্থান:</strong> 1845 সালে ব্রিটিশদের কাছে বিক্রি</div>
    </div>
  </div>

  <h2 class="hand-sec">5. Assertion–Reason Practice</h2>
  <div class="hand-row">
    <div class="hand-mcq">
      <p><strong>A:</strong> ইংরেজ East India Company ডাচ VOC-এর আগে গঠিত হলেও ডাচরা ভারতে ইংরেজদের আগে কারখানা স্থাপন করেছিল।</p>
      <p><strong>R:</strong> ডাচ VOC (1602) 1605 সালে Masulipatnam-এ প্রথম কারখানা খোলে, যেখানে ইংরেজ EIC (1600) 1611 সালে Machilipatnam (অস্থায়ী) ও 1613 সালে Surat (স্থায়ী) কারখানা খোলে।</p>
      <ul class="hand-list">
        <li>(a) A ও R উভয়ই সত্য এবং R হলো A-এর সঠিক ব্যাখ্যা</li>
        <li>(b) উভয়ই সত্য, কিন্তু R ব্যাখ্যা নয়</li>
        <li>(c) A সত্য, R মিথ্যা</li>
        <li>(d) A মিথ্যা, R সত্য</li>
      </ul>
      <span class="hand-ans">Ans: (a)</span>
    </div>
    <div class="hand-oval">
      <strong>Exam Trap Check!</strong>
      পর্তুগিজদের <strong>প্রথম অবতরণ</strong> = Calicut (1498), কিন্তু <strong>প্রথম স্থায়ী কারখানা/দুর্গ</strong> = <strong>Cochin (1503)</strong> এবং <strong>দ্বিতীয়</strong> = <strong>Cannanore (1505)</strong>!
    </div>
  </div>

  
</div>`,
    keyTakeaways: [
      "আগমন ক্রম (P–D–E–Dan–Fren): Portuguese (1498) → Dutch (1605) → English (1608/1611/1613) → Danes (1620) → French (1668)।",
      "পর্তুগিজরাই ভারতে প্রথম আসে (1498) এবং সবার শেষে যায় (19 Dec 1961, Operation Vijay)।",
      "Vasco da Gama Abdul Majid-এর সহায়তায় Calicut-এ নামেন; Zamorin তাঁকে স্বাগত জানান। পর্তুগিজ 1st স্থায়ী ঘাঁটি Cochin (1503) ও 2nd Cannanore (1505)।",
      "Francisco de Almeida চালু করেন Blue Water Policy ও Cartaz System; Alfonso de Albuquerque 1510 সালে Goa দখল করেন।",
      "Battle of Colachel (1741)-এ ত্রিবাঙ্কুরের রাজা Marthanda Varma ডাচদের পরাজিত করেন।",
      "ইংরেজদের অস্থায়ী কারখানা Machilipatnam (1611) ও স্থায়ী Surat (1613); Danes 1845-এ ঘাঁটি বিক্রি করে; French সদর দপ্তর ছিল Pondicherry।",
    ],
    quiz: [],
  },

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
        <li><mark class="hand-pink">Battle of Ambur (3 Aug 1749):</mark> ফরাসি + Chanda Sahib + Muzaffar Jung Anwaruddin-কে হত্যা করে; Nasir Jung খুন হন &rarr; Dupleix ক্ষমতার শীর্ষে</li>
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
      <tr><td><strong>2nd</strong></td><td>1749–54</td><td>Hyderabad ও Arcot</td><td>Ambur (1749) ও Arcot (1751)</td><td>Pondicherry (1754)</td></tr>
      <tr><td><strong>3rd</strong></td><td>1758–63</td><td>Seven Years' War</td><td>Wandiwash (1760)</td><td>Paris (1763)</td></tr>
    </tbody>
  </table>

  <div class="hand-rev">
    <div class="hand-rev-head">Quick Revision Box</div>
    <div class="hand-rev-body">
      <div>&#x2713; <strong>Treaty trick:</strong> A – P – P (1748, 1754, 1763)</div>
      <div>&#x2713; <strong>Adyar (1746):</strong> Paradise বনাম Mahfuz Khan</div>
      <div>&#x2713; <strong>Ambur (1749):</strong> Anwaruddin নিহত</div>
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
      "Second Carnatic War-এ Battle of Ambur (3 Aug 1749)-এ নবাব Anwaruddin নিহত হন; পরে 1751 সালে Robert Clive-এর 50 দিনের Arcot অবরোধ প্রতিরোধ ফরাসি প্রভাব উল্টে দেয়।",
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
      "Farrukhsiyar's Farman (1717), Murshid Quli Khan, Alivardi Khan, Fort William পরিখা ও Black Hole Tragedy (1756), Plassey-র যুদ্ধ (1757), Mir Qasim, Buxar (1764), Treaty of Allahabad (1765) ও Dual System।",
    contentHtml: `<div class="hand-sheet">
  <div class="hand-row">
    <div>
      <h2 class="hand-sec">1. Background: Farrukhsiyar's Farman (1717), Bengal Nawabs &amp; Black Hole Tragedy</h2>
      <ul class="hand-list hand-arrow">
        <li><mark>Farrukhsiyar's Farman (1717):</mark> <em>John Surman</em> ও চিকিৎসক <em>Dr. William Hamilton</em> (সম্রাটকে সুস্থ করার পুরস্কার) আদায় করেন — <em>&ldquo;Magna Carta of EIC&rdquo;</em></li>
        <li><strong>বাংলার শর্ত:</strong> বার্ষিক <strong>₹3,000</strong>-এর বিনিময়ে শুল্কমুক্ত ব্যবসা, <strong><em>dastak</em> (ফ্রি ট্রেড পাস)</strong> ও কলকাতার 38টি গ্রাম। এতে EIC বিপুল ধনী হয় (Surat-এ ₹10,000/yr; Bombay মুদ্রা সারা ভারতে বৈধ)</li>
        <li><strong><em>dastak</em> ও দুর্গ নির্মাণের বিরোধিতা করা 3 নবাব:</strong><br />
          1. <strong>Murshid Quli Khan (1717–27):</strong> স্বাধীন বাংলা নবাবির প্রতিষ্ঠাতা; রাজধানী <strong>Dhaka &rarr; Murshidabad</strong>; <em>dastak</em> অপব্যবহার রোধ করেন<br />
          2. <strong>Alivardi Khan (1740–56):</strong> ইংরেজ ও ফরাসিদের দুর্গ নির্মাণে কঠোর নিষেধাজ্ঞা <em>(ইউরোপীয়দের &ldquo;মৌমাছি&rdquo;-র সাথে তুলনা করেন!)</em><br />
          3. <strong>Siraj-ud-Daulah (1756–57):</strong> Alivardi-র নাতি; <strong>Fort William-এর অবৈধ দুর্গ ও পরিখা (moat / Maratha Ditch)</strong> এবং <em>Krishna Das</em>-কে আশ্রয় দেওয়ার বিরোধিতা করেন</li>
      </ul>
    </div>
    <div class="hand-sticky">
      <span class="hand-sticky-title">Black Hole Tragedy (20 Jun 1756)</span>
      EIC পরিখা ও দুর্গ নির্মাণ না থামানোয় <strong>Siraj-ud-Daulah</strong> কলকাতা দখল করেন।<br />
      কথিত আছে, ছোট্ট ঘরে <strong>146 জন ব্রিটিশ বন্দিকে</strong> রাখলে শ্বাসরুদ্ধ হয়ে <mark class="hand-pink">123 জন মারা যান</mark> (<strong>23 জন বেঁচে যান</strong>; বর্ণনাকারী <strong>J. Z. Holwell</strong>)।<br />
      <small>Robert Clive এটিকেই Plassey-র প্রচারণায় কাজে লাগান!</small>
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">2. Battle of Plassey (23 June 1757)</h2>
  <div class="hand-gallery">
    <div class="hand-gallery-title">পলাশীর যুদ্ধ (1757) — ব্যক্তিত্ব ও ঐতিহাসিক স্থান</div>
  <div class="hand-gallery-row">
    <div class="hand-portrait-item"><img class="hand-portrait-img" src="/learn/history-leaders/siraj-ud-daulah.jpg" alt="Siraj-ud-Daulah" loading="lazy" /><div class="hand-portrait-cap">Siraj-ud-Daulah<span class="hand-portrait-sub">Nawab of Bengal</span></div></div>
    <div class="hand-portrait-item"><img class="hand-portrait-img" src="/learn/history-leaders/robert-clive.jpg" alt="Robert Clive" loading="lazy" /><div class="hand-portrait-cap">Robert Clive<span class="hand-portrait-sub">East India Company</span></div></div>
  </div>
  <div class="hand-place-row">
    <figure class="hand-place-card"><img class="hand-place-img" src="/learn/history-places/battle-of-plassey.jpg" alt="Battle of Plassey (1757)" loading="lazy" /><figcaption class="hand-place-cap">Battle of Plassey (1757) <span class="hand-place-sub">&mdash; Robert Clive & Mir Jafar — painting</span></figcaption></figure>
    <figure class="hand-place-card"><img class="hand-place-img" src="/learn/history-places/fort-william-kolkata.jpg" alt="Fort William, Calcutta" loading="lazy" /><figcaption class="hand-place-cap">Fort William, Calcutta <span class="hand-place-sub">&mdash; 19th-century view</span></figcaption></figure>
  </div>
  </div>

      <ul class="hand-list hand-arrow">
        <li><strong>তাৎক্ষণিক কারণ:</strong> <em>dastak</em> (শুল্কমুক্ত পাস)-এর অপব্যবহার · কলকাতায় <strong>Fort William পরিখা (moat)</strong> ও দুর্গীকরণ · <strong>Black Hole tragedy (20 June 1756)</strong></li>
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
      <h2 class="hand-sec">3. Mir Qasim (1760–1763) — The Reformist Nawab</h2>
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
      <h2 class="hand-sec">4. Battle of Buxar (22 October 1764)</h2>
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
  <h2 class="hand-sec">5. Dual System of Bengal (1765–1772)</h2>
  <div class="hand-row">
    <div>
      <ul class="hand-list">
        <li><strong>Robert Clive (1765)</strong> Treaty of Allahabad-এর পরপরই চালু করেন</li>
        <li><strong>Diwani (রাজস্ব ও দেওয়ানি বিচার):</strong> <strong>EIC</strong>-এর হাতে (<em>Mohd. Reza Khan</em> ও <em>Raja Shitab Rai</em>-এর মাধ্যমে)</li>
        <li><strong>Nizamat (পুলিশ ও ফৌজদারি বিচার):</strong> <strong>নবাবের</strong> দায়িত্বে (বার্ষিক ₹53 লক্ষ), কিন্তু প্রকৃত নিয়ন্ত্রণ EIC-র হাতে</li>
        <li><strong>ফল:</strong> চরম শোষণে <strong>1770-এর ছিয়াত্তরের মন্বন্তর (Great Bengal Famine)</strong> — বাংলার প্রায় 1/3 মানুষ মারা যায়</li>
        <li><strong>বিলুপ্তি:</strong> <mark class="hand-green">Warren Hastings 1772 সালে</mark> বাতিল করে প্রত্যক্ষ শাসন শুরু করেন (বিস্তারিত <strong>Ch. 5</strong>)</li>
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
      <div>&#x2713; <strong>1717 Farman:</strong> Dastaks (বাংলা ₹3,000/yr)</div>
      <div>&#x2713; <strong>Black Hole (1756):</strong> 123 / 146 মৃত (Holwell)</div>
      <div>&#x2713; <strong>Plassey:</strong> 23 Jun 1757 (Clive বনাম Siraj)</div>
      <div>&#x2713; <strong>Mir Qasim capital:</strong> Murshidabad &rarr; Munger</div>
      <div>&#x2713; <strong>Buxar:</strong> 22 Oct 1764 (Hector Munro)</div>
      <div>&#x2713; <strong>Allahabad (1765):</strong> B-B-O Diwani</div>
      <div>&#x2713; <strong>Pension to Emperor:</strong> ₹26 লক্ষ/বছর</div>
      <div>&#x2713; <strong>Dual System ended:</strong> Hastings (1772)</div>
    </div>
  </div>

  <h2 class="hand-sec">6. Assertion–Reason Practice</h2>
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
      "Farrukhsiyar's Farman (1717, 'Magna Carta of EIC') বাংলায় বার্ষিক ₹3,000-এর বিনিময়ে dastak সুবিধা দেয়; এর অপব্যবহারের বিরোধিতা করেন Murshid Quli Khan, Alivardi Khan ও Siraj-ud-Daulah।",
      "Black Hole Tragedy (20 June 1756): Fort William-এর পরিখা (moat) ও দুর্গ নির্মাণ ঘিরে সংঘাতে 146 জন ব্রিটিশ বন্দির মধ্যে 123 জনের মৃত্যু হয় (বর্ণনাকারী J. Z. Holwell)।",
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
    title: "Anglo-Mysore, Maratha, Burmese, Afghan & Sikh Wars (1767–1919)",
    summary:
      "কালানুক্রমে ব্রিটিশদের 5টি প্রধান আঞ্চলিক যুদ্ধ — Mysore (1767–99), Maratha (1775–1818), Burmese (1824–85), Afghan (1839–1919) ও Sikh (1845–49) — Company বনাম Crown শাসন, জোট, চুক্তি, মানচিত্র ও ফলাফল।",
    contentHtml: `<div class="hand-sheet">
  <h2 class="hand-sec">Master Chronology — All 15 Regional Wars (Company vs. Crown Rule)</h2>
  <p style="font-size:13px;margin:0 0 8px;color:#334155;"><em>প্রসঙ্গ:</em> অধ্যায় 3-এ বাংলা (Plassey 1757, Buxar 1764, Dual System 1765–72) ও অধ্যায় 5-এ Company Acts (1773–1853) আছে। <strong>1858</strong> সালে <strong>Company Rule (1757–1858)</strong> শেষ হয়ে <strong>Crown Rule (1858–1947)</strong> শুরু হয়।</p>
  <table class="hand-table">
    <thead>
      <tr>
        <th>Years</th>
        <th>War</th>
        <th>GG / Viceroy</th>
        <th>Treaty / Ending Result</th>
        <th>Rule Era</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>1767–69</strong></td><td>1st Anglo-Mysore</td><td>Verelst (Madras)</td><td>Treaty of Madras (1769)</td><td>Company</td></tr>
      <tr><td><strong>1775–82</strong></td><td>1st Anglo-Maratha</td><td>Warren Hastings</td><td>Treaty of Salbai (1782)</td><td>Company</td></tr>
      <tr><td><strong>1780–84</strong></td><td>2nd Anglo-Mysore</td><td>Warren Hastings</td><td>Treaty of Mangalore (1784)</td><td>Company</td></tr>
      <tr><td><strong>1790–92</strong></td><td>3rd Anglo-Mysore</td><td>Lord Cornwallis</td><td>Treaty of Seringapatam (1792)</td><td>Company</td></tr>
      <tr><td><strong>1799</strong></td><td>4th Anglo-Mysore</td><td>Lord Wellesley</td><td>Tipu নিহত; Wodeyar (SA)</td><td>Company</td></tr>
      <tr><td><strong>1803–05</strong></td><td>2nd Anglo-Maratha</td><td>Lord Wellesley</td><td>Bassein, Deogaon, Surji-Anjangaon, Rajpurghat</td><td>Company</td></tr>
      <tr><td><strong>1817–18</strong></td><td>3rd Anglo-Maratha</td><td>Lord Hastings</td><td>Peshwaship বিলুপ্ত; Satara গঠিত</td><td>Company</td></tr>
      <tr><td><strong>1824–26</strong></td><td>1st Anglo-Burmese</td><td>Lord Amherst</td><td>Treaty of Yandabo (1826)</td><td>Company</td></tr>
      <tr><td><strong>1839–42</strong></td><td>1st Anglo-Afghan</td><td>Lord Auckland</td><td>Kabul বিপর্যয়; Dost Mohammad পুনর্বহাল</td><td>Company</td></tr>
      <tr><td><strong>1845–46</strong></td><td>1st Anglo-Sikh</td><td>Lord Hardinge I</td><td>Lahore ও Bhairowal চুক্তি (1846)</td><td>Company</td></tr>
      <tr><td><strong>1848–49</strong></td><td>2nd Anglo-Sikh</td><td>Lord Dalhousie</td><td>পাঞ্জাব দখল (1849)</td><td>Company</td></tr>
      <tr><td><strong>1852–53</strong></td><td>2nd Anglo-Burmese</td><td>Lord Dalhousie</td><td>Lower Burma (Pegu) দখল</td><td>Company</td></tr>
      <tr><td colspan="5" style="text-align:center;font-weight:700;color:#b91c1c;background:#fef2f2;">1857–58 সন্ধিক্ষণ: সিপাহী বিদ্রোহ &rarr; GoI Act 1858 (Company শাসন শেষ, Crown শাসন শুরু)</td></tr>
      <tr><td><strong>1878–80</strong></td><td>2nd Anglo-Afghan</td><td>Lord Lytton (Viceroy)</td><td>Treaty of Gandamak (1879)</td><td><strong>Crown</strong></td></tr>
      <tr><td><strong>1885</strong></td><td>3rd Anglo-Burmese</td><td>Lord Dufferin (Viceroy)</td><td>Upper Burma দখল (1 Jan 1886)</td><td><strong>Crown</strong></td></tr>
      <tr><td><strong>1919</strong></td><td>3rd Anglo-Afghan</td><td>Lord Chelmsford (Viceroy)</td><td>Treaty of Rawalpindi (1919)</td><td><strong>Crown</strong></td></tr>
    </tbody>
  </table>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">1. Anglo-Mysore Wars (1767–1799) — Empire Background</h2>
  <div class="hand-gallery">
    <div class="hand-gallery-title">মহীশূরের শাসকবৃন্দ</div>
  <div class="hand-gallery-row">
    <div class="hand-portrait-item"><img class="hand-portrait-img" src="/learn/history-leaders/hyder-ali.jpg" alt="Hyder Ali" loading="lazy" /><div class="hand-portrait-cap">Hyder Ali<span class="hand-portrait-sub">Mysore</span></div></div>
    <div class="hand-portrait-item"><img class="hand-portrait-img" src="/learn/history-leaders/tipu-sultan.jpg" alt="Tipu Sultan" loading="lazy" /><div class="hand-portrait-cap">Tipu Sultan<span class="hand-portrait-sub">Tiger of Mysore</span></div></div>
  </div>
  </div>

      <ul class="hand-list hand-arrow">
        <li>হিন্দু <strong>Wodeyar রাজবংশের</strong> শাসন · রাজধানী: <strong>Seringapatam (Srirangapatna)</strong></li>
        <li><strong>Hyder Ali (1761–1782):</strong> সাধারণ সৈনিক থেকে <strong>1761</strong> সালে প্রকৃত শাসক হন; ফরাসিদের সহায়তায় <strong>Dindigul (TN)</strong>-এ আধুনিক অস্ত্র কারখানা গড়েন</li>
        <li><strong>Tipu Sultan (1782–1799):</strong> <em>&ldquo;Tiger of Mysore&rdquo;</em>; মালাবার বাণিজ্য, নৌবাহিনী ও রকেট শক্তি বাড়ান; Subsidiary Alliance প্রত্যাখ্যান করেন</li>
      </ul>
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

  <h3 class="hand-sec" style="font-size:15px;margin-top:4px;">Four Anglo-Mysore Wars (1767–1799) — Alliances, Treaties &amp; Results</h3>
  <table class="hand-table">
    <thead>
      <tr>
        <th>War &amp; Years</th>
        <th>Alliance / Sides</th>
        <th>Trigger &amp; Key Battles</th>
        <th>Treaty, Terms &amp; Result</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>1st War</strong><br /><em>(1767–69)</em></td>
        <td><strong>Hyder Ali</strong> বনাম EIC (+ Nizam ও Marathas) &rarr; <em>Hyder কৌশলে Nizam ও Marathas-কে নিজের দিকে টানেন!</em></td>
        <td>Hyder-এর উত্থানে ইংরেজদের ভয়; Hyder <strong>Madras</strong>-এর দোরগোড়ায় পৌঁছান</td>
        <td><mark>Treaty of Madras (1769)</mark> — বন্দি ও এলাকা বিনিময় + <strong>প্রতিরক্ষা চুক্তি</strong></td>
      </tr>
      <tr>
        <td><strong>2nd War</strong><br /><em>(1780–84)</em></td>
        <td><strong>ত্রিশক্তি জোট:</strong> Hyder (মৃত্যু 1782) ও Tipu + <strong>Nizam + Marathas</strong> বনাম <strong>Warren Hastings (EIC)</strong></td>
        <td>ফরাসি বন্দর <strong>Mahe</strong> দখল · <strong>Pollilur (1780)</strong> ও <strong>Porto Novo (1781, Eyre Coote)</strong></td>
        <td><mark class="hand-blue">Treaty of Mangalore (1784)</mark> — পরস্পর এলাকা ফেরত (<em>ইংরেজদের সাথে সমান মর্যাদায় শেষ চুক্তি!</em>)</td>
      </tr>
      <tr>
        <td><strong>3rd War</strong><br /><em>(1790–92)</em></td>
        <td><strong>Tipu Sultan</strong> বনাম <strong>Lord Cornwallis (EIC)</strong> + <strong>Marathas + Nizam</strong></td>
        <td>ব্রিটিশ মিত্র <strong>Travancore</strong>-এ Tipu-র আক্রমণ</td>
        <td><mark class="hand-green">Treaty of Seringapatam (1792)</mark> — <strong>অর্ধেক রাজ্য</strong> + <strong>₹3 Cr ক্ষতিপূরণ</strong> + <strong>2 পুত্র জিম্মি</strong></td>
      </tr>
      <tr>
        <td><strong>4th War</strong><br /><em>(1799)</em></td>
        <td><strong>Tipu Sultan</strong> বনাম <strong>Lord Wellesley (EIC)</strong> + <strong>Nizam</strong> <em>(মারাঠারা নিরপেক্ষ)</em></td>
        <td>ফ্রান্স/নেপোলিয়নের সাথে যোগাযোগ ও Subsidiary Alliance প্রত্যাখ্যান</td>
        <td><strong>চুক্তি নেই</strong> — Tipu নিহত (<strong>4 May 1799</strong>); <strong>রাজ্য ভাগ</strong> (ইংরেজ ও নিজাম)। অবশিষ্ট অংশ <strong>Wodeyar (Krishnaraja III)</strong>-কে Subsidiary Alliance-এ দেওয়া হয়</td>
      </tr>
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
    <div class="hand-oval-blue">
      <strong>Alliance Flip Trap!</strong>
      <b>2nd War (1780–84):</b> নিজাম ও মারাঠা <em>Mysore-এর পক্ষে</em> ছিল।<br />
      <b>3rd War (1790–92):</b> নিজাম ও মারাঠা <em>ইংরেজদের পক্ষে</em> Tipu-র বিরুদ্ধে লড়ে!<br />
      <b>4th War (1799):</b> কেবল নিজাম ইংরেজদের পক্ষে (মারাঠা নিরপেক্ষ)।
    </div>
  </div>
</div>

[[visual:history-map-anglo-mysore]]

<div class="hand-sheet">
  <div class="hand-row">
    <div>
      <h2 class="hand-sec">2. Anglo-Maratha Wars (1775–1818) — Confederacy &amp; Background</h2>
      <ul class="hand-list hand-arrow">
        <li>শিবাজির পর আসল ক্ষমতা ছিল <strong>Peshwa (Pune)</strong>-দের হাতে — <strong>5 শক্তির Confederacy</strong></li>
        <li><strong>5টি কেন্দ্র:</strong> <strong>Peshwa</strong> (Pune) · <strong>Scindia</strong> (Gwalior) · <strong>Holkar</strong> (Indore) · <strong>Bhonsle</strong> (Nagpur) · <strong>Gaekwad</strong> (Baroda)</li>
        <li><strong>আগাম ধাক্কা:</strong> <em>Panipat-এর 3য় যুদ্ধ (1761)</em> মারাঠা ঐক্য দুর্বল করেছিল</li>
      </ul>
    </div>
    <div class="hand-oval-green">
      <strong>Order Trick: S – B – P</strong>
      <b>S</b>albai (1782) &rarr; <b>B</b>assein (1802) &rarr; <b>P</b>eshwa শেষ (1818)<br />
      <small>Surat (1775) 1ম যুদ্ধ <em>শুরু</em> করে, Salbai <em>শেষ</em> করে!</small>
    </div>
  </div>

  <table class="hand-table">
    <thead>
      <tr>
        <th>War &amp; Years</th>
        <th>Alliance / Sides</th>
        <th>Trigger &amp; Key Battles</th>
        <th>Treaty, Terms &amp; Result</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>1st War</strong><br /><em>(1775–82)</em></td>
        <td><strong>Raghunath Rao + বোম্বে EIC</strong> বনাম <strong>Nana Phadnavis ও Confederacy</strong></td>
        <td><strong>Treaty of Surat (1775)</strong> &rarr; Purandar (1776) &rarr; <strong>Wadgaon (1779, ইংরেজদের হার!)</strong></td>
        <td><mark>Treaty of Salbai (1782)</mark> — <strong>20 বছরের শান্তি</strong>; Madhavrao II পেশোয়া থাকেন; ইংরেজরা <strong>Salsette</strong> পায়</td>
      </tr>
      <tr>
        <td><strong>2nd War</strong><br /><em>(1803–05)</em></td>
        <td><strong>Baji Rao II + Wellesley (EIC)</strong> বনাম <strong>Scindia, Bhonsle ও Holkar</strong> <em>(বিভক্ত!)</em></td>
        <td><mark class="hand-blue">Treaty of Bassein (31 Dec 1802)</mark> (SA) · <strong>Battle of Assaye (1803)</strong></td>
        <td><strong>3টি পৃথক চুক্তি:</strong> <em>Deogaon (Bhonsle)</em>, <em>Surji-Anjangaon (Scindia)</em>, <em>Rajpurghat (Holkar)</em> — দিল্লি, আগ্রা ও ওড়িশা উপকূল ইংরেজদের হাতে</td>
      </tr>
      <tr>
        <td><strong>3rd War</strong><br /><em>(Pindari War, 1817–18)</em></td>
        <td><strong>Lord Hastings (EIC)</strong> বনাম <strong>পিণ্ডারি</strong> + Baji Rao II, Bhonsle ও Holkar</td>
        <td>পিণ্ডারি দমনকে ঘিরে শেষ বিদ্রোহ (Khadki, Sitabuldi, Mahidpur)</td>
        <td><strong>Poona, Gwalior, Mandasor চুক্তি</strong> &rarr; <mark class="hand-pink">Peshwaship বিলুপ্ত!</mark> Baji Rao II <strong>Bithoor</strong>-এ; <strong>Satara</strong> পান <strong>Pratap Singh</strong></td>
      </tr>
    </tbody>
  </table>

  <div class="hand-row">
    <div>
      <h3 class="hand-sec" style="font-size:15px;margin-top:4px;">মারাঠাদের পতনের 4টি মূল কারণ</h3>
      <ul class="hand-list">
        <li><strong>দুর্বল অর্থনীতি:</strong> স্থায়ী শিল্পের বদলে <em>chauth</em> ও <em>sardeshmukhi</em>-র ওপর নির্ভরতা</li>
        <li><strong>অন্তর্দ্বন্দ্ব:</strong> Nana Phadnavis-এর মৃত্যুর পর নিজেদের মধ্যে লড়াই</li>
        <li><strong>দুর্বল নেতৃত্ব:</strong> Baji Rao II Bassein-এ সার্বভৌমত্ব হারান</li>
        <li><strong>সামরিক ঘাটতি:</strong> আধুনিক কামানের বদলে গেরিলা যুদ্ধের ওপর নির্ভরতা</li>
      </ul>
    </div>
    <div class="hand-oval-blue">
      <strong>2nd War পৃথক চুক্তি</strong>
      <b>Deogaon (1803):</b> Bhonsle (Nagpur)<br />
      <b>Surji-Anjangaon (1803):</b> Scindia (Gwalior)<br />
      <b>Rajpurghat (1805):</b> Holkar (Indore)
    </div>
  </div>
</div>

[[visual:history-map-anglo-maratha]]

<div class="hand-sheet">
  <h2 class="hand-sec">3. Anglo-Burmese Wars (1824–1885) — North-East Frontier</h2>
  <p style="font-size:13px;margin:0 0 8px;color:#334155;"><strong>সাম্রাজ্য প্রসঙ্গ:</strong> বার্মার <strong>Konbaung রাজবংশ</strong> (রাজধানী: <strong>Ava &rarr; Mandalay</strong>) <strong>Arakan, Manipur, Assam ও Cachar</strong>-এ বিস্তার ঘটালে ব্রিটিশ বাংলার সাথে সংঘাত বাধে।</p>
  <table class="hand-table">
    <thead>
      <tr>
        <th>War &amp; Rule</th>
        <th>GG / Viceroy &amp; Sides</th>
        <th>Trigger &amp; Key Events</th>
        <th>Treaty, Terms &amp; Result</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>1st War</strong><br /><em>(1824–26 · Company)</em></td>
        <td><strong>Lord Amherst</strong> বনাম <strong>King Bagyidaw</strong> (<em>Maha Bandula</em>)</td>
        <td><strong>Shahpuri দ্বীপ (Chittagong)</strong> ও আসাম/মণিপুরে বার্মার আগ্রাসন</td>
        <td><mark>Treaty of Yandabo (24 Feb 1826)</mark> — <strong>Arakan ও Tenasserim</strong> হস্তান্তর, <strong>Assam, Cachar ও Jaintia</strong> ত্যাগ, <strong>₹1 Cr ক্ষতিপূরণ</strong> ও Ava-তে Resident</td>
      </tr>
      <tr>
        <td><strong>2nd War</strong><br /><em>(1852–53 · Company)</em></td>
        <td><strong>Lord Dalhousie</strong> বনাম <strong>King Pagan Min</strong></td>
        <td><strong>Rangoon</strong>-এ বাণিজ্য বিরোধ (<em>Commodore Lambert</em>)</td>
        <td><strong>কোনো চুক্তি নেই</strong> — <strong>Lower Burma (Pegu, Rangoon)</strong> সরাসরি দখল</td>
      </tr>
      <tr>
        <td><strong>3rd War</strong><br /><em>(1885 · <strong>Crown</strong>)</em></td>
        <td><strong>Lord Dufferin</strong> বনাম <strong>King Thibaw Min</strong></td>
        <td>Thibaw-এর <strong>ফরাসি যোগাযোগ</strong> ও <em>Bombay-Burmah Co.</em>-র ওপর জরিমানা</td>
        <td><strong>কোনো চুক্তি নেই</strong> — Thibaw <strong>Ratnagiri</strong>-তে নির্বাসিত; <mark class="hand-pink">Upper Burma (Mandalay) দখল (1 Jan 1886)</mark>। পরে <strong>1937 সালে ভারত থেকে পৃথক</strong> (GoI Act 1935)</td>
      </tr>
    </tbody>
  </table>
  <div class="hand-sticky" style="margin-top:8px;">
    <span class="hand-sticky-title">Burma GG Trick: A – D – D</span>
    <strong>1824: A</strong>mherst (Yandabo 1826) · <strong>1852: D</strong>alhousie (Lower Burma) · <strong>1885: D</strong>ufferin (Upper Burma)
  </div>
</div>

[[visual:history-map-anglo-burma]]

<div class="hand-sheet">
  <h2 class="hand-sec">4. Anglo-Afghan Wars (1839–1919) — The Great Game vs. Russia</h2>
  <p style="font-size:13px;margin:0 0 8px;color:#334155;"><strong>প্রসঙ্গ:</strong> মধ্য এশিয়ায় রাশিয়ার অগ্রগতি ঠেকাতে আফগানিস্তানকে (<strong>Kabul</strong>) বাফার রাষ্ট্র বানাতে চাওয়াই ছিল <strong>&ldquo;Great Game&rdquo;</strong>।</p>
  <table class="hand-table">
    <thead>
      <tr>
        <th>War &amp; Rule</th>
        <th>GG / Viceroy &amp; Sides</th>
        <th>Trigger &amp; Key Events</th>
        <th>Treaty, Terms &amp; Result</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>1st War</strong><br /><em>(1839–42 · Company)</em></td>
        <td><strong>Lord Auckland</strong> + <em>Ranjit Singh + Shah Shuja</em> (<strong>Tripartite 1838</strong>) বনাম <strong>Dost Mohammad</strong></td>
        <td>Kabul-এ রুশ দূত; Auckland-এর <em>Forward Policy</em></td>
        <td><strong>1842 Kabul বিপর্যয়</strong> — ব্রিটিশ বাহিনীর শোচনীয় পশ্চাদপসরণ; Dost Mohammad ক্ষমতায় ফেরেন</td>
      </tr>
      <tr>
        <td><strong>2nd War</strong><br /><em>(1878–80 · <strong>Crown</strong>)</em></td>
        <td><strong>Lord Lytton</strong> বনাম <strong>Sher Ali</strong> (পরে <em>Yakub ও Ayub Khan</em>)</td>
        <td>রুশ দূত গ্রহণ কিন্তু ব্রিটিশ দূত প্রত্যাখ্যান · <strong>Maiwand (1880)</strong></td>
        <td><mark class="hand-blue">Treaty of Gandamak (1879)</mark> — পররাষ্ট্রনীতি ইংরেজদের হাতে, Quetta/Khyber/Pishin দখল। <strong>1893 সালে Durand Line</strong> (<em>Lord Lansdowne</em>)</td>
      </tr>
      <tr>
        <td><strong>3rd War</strong><br /><em>(1919 · <strong>Crown</strong>)</em></td>
        <td><strong>Lord Chelmsford</strong> বনাম <strong>Amanullah Khan</strong></td>
        <td>পূর্ণ সার্বভৌমত্বের দাবিতে সীমান্ত আক্রমণ</td>
        <td><mark class="hand-green">Treaty of Rawalpindi (1919)</mark> — আফগানিস্তান <strong>পূর্ণ পররাষ্ট্র স্বাধীনতা</strong> লাভ করে</td>
      </tr>
    </tbody>
  </table>

  <h2 class="hand-sec">5. Anglo-Sikh Wars (1845–1849) — Fall of Punjab</h2>
  <div class="hand-gallery">
    <div class="hand-gallery-title">শিখ সাম্রাজ্য</div>
  <div class="hand-gallery-row">
    <div class="hand-portrait-item"><img class="hand-portrait-img" src="/learn/history-leaders/ranjit-singh.jpg" alt="Maharaja Ranjit Singh" loading="lazy" /><div class="hand-portrait-cap">Maharaja Ranjit Singh<span class="hand-portrait-sub">Sher-e-Punjab</span></div></div>
  </div>
  </div>

  <p style="font-size:13px;margin:0 0 8px;color:#334155;"><strong>প্রসঙ্গ:</strong> <strong>মহারাজা Ranjit Singh</strong> (<em>Sukerchakia Misl</em>) 12টি মিসল ঐক্যবদ্ধ করেন, রাজধানী <strong>Lahore</strong> (ধর্মীয়: <strong>Amritsar</strong>) এবং <strong>Treaty of Amritsar (1809)</strong> অনুযায়ী <strong>Sutlej নদী</strong> সীমা নির্ধারণ করেন। 1839-এ তাঁর মৃত্যুর পর নাবালক <strong>Duleep Singh</strong> ও <strong>Rani Jindan</strong>-কে ঘিরে বিশৃঙ্খলা বাধে।</p>
  <table class="hand-table">
    <thead>
      <tr>
        <th>War &amp; Rule</th>
        <th>GG &amp; Commanders</th>
        <th>Trigger &amp; Key Battles</th>
        <th>Treaty, Terms &amp; Result</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>1st War</strong><br /><em>(1845–46 · Company)</em></td>
        <td><strong>Lord Hardinge I</strong> বনাম খালসা সেনা (<em>Lal Singh, Tej Singh</em>)</td>
        <td>Sutlej অতিক্রম · যুদ্ধ (<strong>M–F–A–S</strong>): <strong>Mudki, Ferozeshah, Aliwal, Sobraon (1846)</strong></td>
        <td><mark>Treaty of Lahore (1846)</mark> — <strong>Jalandhar Doab</strong> হস্তান্তর, ₹1.5 Cr ক্ষতিপূরণ (<strong>কাশ্মীর Gulab Singh-কে বিক্রি</strong>), <strong>Bhairowal চুক্তি (1846)</strong></td>
      </tr>
      <tr>
        <td><strong>2nd War</strong><br /><em>(1848–49 · Company)</em></td>
        <td><strong>Lord Dalhousie</strong> বনাম <strong>Mulraj (Multan)</strong> ও <strong>Sher Singh</strong></td>
        <td>মুলতান বিদ্রোহ · <strong>Ramnagar</strong>, <strong>Chillianwala</strong>, <strong>Gujrat (1849, &ldquo;Battle of Guns&rdquo;)</strong></td>
        <td><strong>কোনো চুক্তি নেই</strong> — <mark class="hand-pink">পাঞ্জাব দখল (1849)</mark>; Duleep Singh বিলেতে নির্বাসিত (<strong>Koh-i-Noor</strong> হস্তান্তর)</td>
      </tr>
    </tbody>
  </table>
  <div class="hand-row">
    <div class="hand-oval">
      <strong>Afghan GG Trick: A – L – C</strong>
      <b>1839: A</b>uckland (Kabul বিপর্যয়)<br />
      <b>1878: L</b>ytton (Gandamak 1879)<br />
      <b>1919: C</b>helmsford (Rawalpindi 1919)
    </div>
    <div class="hand-oval-green">
      <strong>Sikh Tricks: H–D &amp; M–F–A–S</strong>
      <b>GG: H</b>ardinge I (1845) &rarr; <b>D</b>alhousie (1848)<br />
      <b>1st War: M</b>udki &rarr; <b>F</b>erozeshah &rarr; <b>A</b>liwal &rarr; <b>S</b>obraon
    </div>
  </div>
</div>

[[visual:history-map-afghan-sikh]]
[[visual:history-map-expansion]]

<div class="hand-sheet">
  <div class="hand-rev">
    <div class="hand-rev-head">Quick Revision Box</div>
    <div class="hand-rev-body">
      <div>&#x2713; <strong>ক্রম:</strong> Mysore &rarr; Maratha &rarr; Burma &rarr; Afghan &rarr; Sikh</div>
      <div>&#x2713; <strong>Mysore:</strong> M – M – S – Dead (1769–99)</div>
      <div>&#x2713; <strong>Maratha:</strong> S – B – P (1782, 1802, 1818)</div>
      <div>&#x2713; <strong>Burma (A–D–D):</strong> Yandabo 1826, Pegu 1852, Mandalay 1886</div>
      <div>&#x2713; <strong>Afghan (A–L–C):</strong> Kabul 1842, Gandamak 1879, Rawalpindi 1919</div>
      <div>&#x2713; <strong>Sikh (H–D):</strong> Lahore 1846, Gujrat / দখল 1849</div>
    </div>
  </div>

  <h2 class="hand-sec">6. Assertion–Reason Practice</h2>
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
      15টি যুদ্ধের মধ্যে কেবল <strong>3টি</strong> হয়েছিল <strong>Crown Rule (1858-পরবর্তী)</strong>-এ: <em>2nd Afghan (1878–80), 3rd Burmese (1885) ও 3rd Afghan (1919)</em>!
    </div>
  </div>

  
</div>`,
    keyTakeaways: [
      "কালানুক্রম (শুরুর বছর): Mysore (1767–99) → Maratha (1775–1818) → Burmese (1824–85) → Afghan (1839–1919) → Sikh (1845–49)। 1858-এ Company শাসন শেষ হয়ে Crown শাসন শুরু হয়।",
      "Mysore (M–M–S–Dead): Madras (1769), Mangalore (1784), Seringapatam (1792, অর্ধেক রাজ্য + ₹3 Cr + 2 পুত্র জিম্মি), 1799 Tipu নিহত ও Wodeyar পুনর্বহাল।",
      "Maratha (S–B–P): 5 কেন্দ্র (Pune, Gwalior, Indore, Nagpur, Baroda); Salbai (1782), Bassein (1802, SA), এবং 3rd/Pindari War (1817–18, Satara পান Pratap Singh)।",
      "Burma (A–D–D): Yandabo (1826, Arakan/Tenasserim/Assam), Pegu দখল (1852), Mandalay দখল (1 Jan 1886; 1937 সালে ভারত থেকে পৃথক)।",
      "Afghan (A–L–C): Kabul বিপর্যয় (1842), Gandamak (1879; Durand Line 1893), Rawalpindi (1919 — পূর্ণ স্বাধীনতা)।",
      "Sikh (H–D): Ranjit Singh (Amritsar 1809); Lahore (1846, কাশ্মীর বিক্রি) ও 2nd War (Gujrat 1849, পাঞ্জাব দখল ও Koh-i-Noor হস্তান্তর)।",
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
      "1772 থেকে 1856 সাল পর্যন্ত ধারাবাহিক গাইড — Warren Hastings, Regulating Act 1773, Pitt's Act 1784, Cornwallis, John Shore, Wellesley, Barlow, Minto I (Charter Act 1813), Francis Hastings, Amherst, Bentinck (Charter Act 1833), Metcalfe, Auckland, Ellenborough, Hardinge I ও Dalhousie।",
    contentHtml: `<div class="hand-sheet">
  <div class="hand-row">
    <div>
      <h2 class="hand-sec">1. Warren Hastings (1772–1785) — 10 Key Reforms</h2>
      <ul class="hand-list hand-arrow">
        <li><strong>1. Dual Govt বিলুপ্তি (1772):</strong> <em>Robert Clive</em>-এর ব্যবস্থা বাতিল করেন (<strong>Ch. 3</strong> থেকে ধারাবাহিক!)</li>
        <li><strong>2. <em>Dastak</em> বিলুপ্তি (1773):</strong> শুল্কমুক্ত পাসের অপব্যবহার বন্ধ</li>
        <li><strong>3. দৃঢ় ভিত্তি:</strong> <em>Diwani ও Faujdari Adalat</em> চালু করে প্রশাসনিক ভিত্তি গড়েন</li>
        <li><strong>4. কোষাগার কলকাতায় (1772):</strong> <strong>Murshidabad &rarr; Calcutta</strong></li>
        <li><strong>5. Ijaradari প্রথা (1772):</strong> 5 বছরের জন্য সর্বোচ্চ ডাককারীকে জমির ইজারা (<strong>Auction</strong>)</li>
        <li><strong>6. Board of Revenue (1772):</strong> রাজস্ব তদারকির জন্য কলকাতায় গঠন</li>
        <li><strong>7. Asiatic Society (1784):</strong> <strong>Sir William Jones</strong> কলকাতায় প্রতিষ্ঠা করেন</li>
        <li><strong>8. Charles Wilkins (1785):</strong> প্রথম <strong>ইংরেজিতে <em>Bhagavad Gita</em> অনুবাদ</strong></li>
        <li><strong>9. প্রথম শিক্ষাপ্রতিষ্ঠান:</strong> <strong>Calcutta Madrasa (1781)</strong></li>
        <li><strong>10. যুদ্ধ:</strong> <strong>1st Anglo-Maratha (1775–82)</strong> ও <strong>2nd Anglo-Mysore (1780–84)</strong></li>
      </ul>
    </div>
    <div class="hand-sticky">
      <span class="hand-sticky-title">Impeachment (1788–1795)!</span>
      ব্রিটিশ পার্লামেন্টে <strong>Edmund Burke</strong>-এর নেতৃত্বে 3 অভিযোগে অভিযুক্ত (<em>পরে বেকসুর খালাস</em>):<br />
      &#x2713; <strong>Rohilla War (1774)</strong><br />
      &#x2713; <strong>Nandakumar মামলা (1775)</strong><br />
      &#x2713; <em>Chait Singh</em> ও <em>অযোধ্যার বেগমদের</em> ওপর চাপ/জোরপূর্বক আদায়
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">2. Regulating Act (1773) — Hastings-এর আমলে</h2>
      <ul class="hand-list hand-arrow">
        <li><strong>কারণ:</strong> <strong>Dual Govt</strong>-এর ব্যর্থতা ও দুর্নীতি (<strong>Lord North Committee</strong>-র পর্যালোচনা)</li>
        <li><strong>1. পদবি পরিবর্তন:</strong> Gov. of Bengal &rarr; <mark>Governor-General of Bengal</mark> (<em>Warren Hastings</em>)</li>
        <li><strong>2. Supreme Court (কলকাতা, 1774):</strong> <strong>1 CJ + 3 Judges</strong> — CJ <strong>Sir Elijah Impey</strong></li>
        <li><strong>3. ব্যক্তিগত ব্যবসা:</strong> কর্মচারীদের ব্যক্তিগত ব্যবসা ও উপঢৌকন নিষিদ্ধ</li>
        <li><strong>4. Court of Directors:</strong> মেয়াদ <strong>1 বছর &rarr; 4 বছর</strong></li>
        <li><strong>5. Presidencies:</strong> <strong>Bombay ও Madras</strong>-কে বাংলার অধীন করা হয়</li>
      </ul>
    </div>
    <div>
      <h2 class="hand-sec">3. Pitt's India Act (1784) — Double Govt</h2>
      <ul class="hand-list hand-check">
        <li><strong>উদ্যোক্তা:</strong> ব্রিটিশ প্রধানমন্ত্রী <strong>William Pitt the Younger</strong></li>
        <li><strong>1. Double Govt:</strong> বাণিজ্যিক &rarr; <strong>COD/BOD</strong> · রাজনৈতিক &rarr; <strong>Board of Control (BOC)</strong></li>
        <li><strong>2. যুদ্ধ ও শান্তি:</strong> যুদ্ধ ঘোষণা ও চুক্তিতে বাংলার GG-র সর্বোচ্চ ক্ষমতা</li>
        <li><strong>3. GG-র কাউন্সিল:</strong> সদস্য সংখ্যা <strong>4 &rarr; 3</strong> করা হয়</li>
        <li><strong>4. Board of Control:</strong> <strong>British Crown</strong> নিযুক্ত <strong>6 সদস্য</strong></li>
      </ul>
      <div class="hand-oval" style="margin-top:8px;">
        <strong>Year Trap! 1784 বনাম 1786</strong>
        Pitt's India Act = <strong>1784</strong> (Double Govt)।<br />
        <strong>Act of 1786</strong> = পৃথক আইন, যা <em>Cornwallis</em>-কে ভেটো ক্ষমতা ও সেনাপতির পদ দেয়!
      </div>
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">4. Lord Cornwallis (1786–1793) — 10 Key Reforms</h2>
      <ul class="hand-list hand-check">
        <li><strong>1. চিরস্থায়ী বন্দোবস্ত (1793):</strong> Permanent Settlement — <em>Ijaradari</em>-র বদলে (বিস্তারিত Ch. 6!)</li>
        <li><strong>2. Father of Civil Services in India</strong></li>
        <li><strong>3. বিচার সংস্কার:</strong> <em>Cornwallis Code (1793)</em> — রাজস্ব ও বিচার পৃথকীকরণ</li>
        <li><strong>4. পুলিশ সংস্কার:</strong> জমিদারদের পুলিশি ক্ষমতা তুলে নিয়ে <em>থানা</em> গঠন</li>
        <li><strong>5. Sanskrit College (1791, বেনারস):</strong> <strong>Jonathan Duncan</strong> প্রতিষ্ঠা করেন</li>
        <li><strong>6. দারোগা প্রথা (1792):</strong> প্রতিটি থানায় <strong>Daroga</strong> নিয়োগ</li>
        <li><strong>7. 3rd Anglo-Mysore যুদ্ধ (1790–92):</strong> <em>Treaty of Seringapatam</em></li>
        <li><strong>8. 4টি সার্কিট কোর্ট:</strong> <strong>Calcutta, Patna, Dhaka ও Murshidabad</strong></li>
        <li><strong>9. District Judge:</strong> জেলা বিচারকের পদ সৃষ্টি</li>
        <li><strong>10. বেতন বৃদ্ধি:</strong> দুর্নীতি বন্ধে কর্মচারীদের বেতন বৃদ্ধি</li>
      </ul>
    </div>
    <div class="hand-oval-green">
      <strong>Hastings &rarr; Cornwallis</strong>
      <b>জমি:</b> Ijaradari (1772) &rarr; <strong>Permanent Settlement (1793)</strong><br />
      <b>শিক্ষা:</b> Calcutta Madrasa (1781) &rarr; <strong>Sanskrit College (1791)</strong><br />
      <b>পুলিশ:</b> জমিদার &rarr; <strong>Daroga প্রথা (1792)</strong>
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">5. Sir John Shore (1793–1798) &amp; Lord Wellesley (1798–1805)</h2>
      <p style="font-size:13px;margin:0 0 8px;color:#334155;"><strong>ধারাবাহিক সেতু — Sir John Shore (1793–1798):</strong> <em>হস্তক্ষেপ না করার নীতি</em>; <strong>Charter Act of 1793</strong> (একচেটিয়া বাণিজ্য আরও 20 বছর)।</p>
      <h3 class="hand-sec" style="font-size:15px;margin-top:4px;">Lord Wellesley (1798–1805) — &ldquo;Bengal Tiger / Lion of Bengal&rdquo;</h3>
      <ul class="hand-list hand-arrow">
        <li><strong>Forward Policy:</strong> <em>&ldquo;British Empire in India&rdquo;</em>-কে <strong>&ldquo;British Empire of India&rdquo;</strong> করা</li>
        <li><strong>Subsidiary Alliance:</strong> বহিরাগত আক্রমণ থেকে রক্ষার প্রতিশ্রুতি — কিন্তু <strong>বাস্তবে</strong> ব্রিটিশ অনুমতি ছাড়া <strong>বিদেশি নিয়োগ</strong>, স্বতন্ত্র সেনা বা <strong>কূটনৈতিক সম্পর্ক</strong> রাখা নিষিদ্ধ (ব্রিটিশ <strong>Resident</strong> রাখা বাধ্যতামূলক)</li>
        <li><strong>Order Trick (H–M–T–A–P):</strong> <mark>Hyderabad (1798, 1ম — Nizam)</mark> &rarr; Mysore (1799) &rarr; Tanjore (1799) &rarr; Awadh (1801) &rarr; Peshwa (1802)</li>
        <li>সিভিল সার্ভেন্টদের প্রশিক্ষণে কলকাতায় <strong>Fort William College (1800)</strong> (1802-এ বন্ধ)</li>
        <li><strong>Madras Presidency গঠন (1801)</strong> · 4র্থ Mysore যুদ্ধ (1799), 2য় Maratha যুদ্ধ (1803–05), Treaty of Bassein (1802)</li>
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
      <h2 class="hand-sec">6. Sir George Barlow (1805–1807) &amp; Lord Minto I (1807–1813)</h2>
      <ul class="hand-list hand-check">
        <li><strong>Sir George Barlow (1805–1807):</strong> হস্তক্ষেপহীন নীতি; <em>Rajpurghat চুক্তি (1805)</em>; <mark class="hand-pink">Vellore Mutiny (10 July 1806)</mark> — প্রথম বড় সিপাহী বিদ্রোহ</li>
        <li><strong>Lord Minto I (1807–1813):</strong> <strong>মহারাজা Ranjit Singh</strong>-এর সাথে <mark>Treaty of Amritsar (1809)</mark> (<strong>Sutlej নদী</strong> সীমা)</li>
        <li><strong>Charter Act of 1813:</strong> ভারতের <strong>একচেটিয়া বাণিজ্য শেষ</strong> <em>(<strong>চা ও চীন বাদে</strong>!)</em> · শিক্ষায় <strong>₹1 লক্ষ/বছর</strong> · <strong>খ্রিস্টান মিশনারি</strong> অনুমোদন</li>
      </ul>
    </div>
    <div class="hand-oval">
      <strong>Exam Trap! Minto I &ne; Minto II</strong>
      <b>Lord Minto I (1807–13):</b> Treaty of Amritsar (1809) ও <strong>Charter Act 1813</strong>।<br />
      <b>Lord Minto II (1905–10):</b> <strong>Morley–Minto Reforms (1909)</strong> — পৃথক নির্বাচন (<em>দেখুন Ch. 12!</em>)।
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">7. Lord Francis Hastings (1813–1823) &amp; Lord Amherst (1823–1828)</h2>
      <ul class="hand-list hand-arrow">
        <li><strong>Gorkha / নেপাল যুদ্ধ (1814–16):</strong> <mark>Treaty of Sugauli (1816)</mark> — কুমাওন, গাড়োয়াল, সিমলা ও দার্জিলিং অঞ্চল ব্রিটিশদের হাতে</li>
        <li><strong>পিণ্ডারি দমন ও 3য় মারাঠা যুদ্ধ (1817–18):</strong> পেশোয়া পদ বিলুপ্ত ও <em>Policy of Paramountcy</em></li>
        <li><strong>Ryotwari প্রথা (1820):</strong> <strong>Madras Presidency</strong>-তে <strong>Sir Thomas Munro</strong> চালু করেন (দেখুন Ch. 6!)</li>
        <li><strong>Hindu College, কলকাতা (1817):</strong> <strong>Raja Ram Mohan Roy ও David Hare</strong> প্রতিষ্ঠা করেন</li>
        <li><strong>Lord Amherst (1823–1828):</strong> <strong>1st Anglo-Burmese যুদ্ধ (1824–26)</strong> &rarr; <strong>Treaty of Yandabo (1826)</strong>; ব্যারাকপুর বিদ্রোহ (1824)</li>
      </ul>
    </div>
    <div class="hand-oval-green">
      <strong>1813–28 মূল মাইলফলক</strong>
      &#x2713; <strong>1816:</strong> Treaty of Sugauli (গোর্খা)<br />
      &#x2713; <strong>1817:</strong> Hindu College (কলকাতা)<br />
      &#x2713; <strong>1820:</strong> Ryotwari প্রথা (Munro)<br />
      &#x2713; <strong>1826:</strong> Treaty of Yandabo (বার্মা)
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">8. Lord William Bentinck (1828–1835) &amp; Charter Act of 1833</h2>
      <ul class="hand-list hand-check">
        <li><strong>পদবির মাইলফলক:</strong> <mark>বাংলার শেষ GG</mark> &rarr; <mark class="hand-blue">ভারতের প্রথম GG</mark> (<strong>Charter Act of 1833</strong>)</li>
        <li><strong>Charter Act of 1833:</strong> <strong>সব EIC বাণিজ্য বন্ধ</strong> (চা ও চীনসহ) · <strong>4র্থ Law Member (Lord Macaulay)</strong> ও Law Commission</li>
        <li><strong>সতীদাহ নিষিদ্ধ (1829):</strong> Regulation XVII (<strong>Raja Ram Mohan Roy</strong>-এর সহায়তায়) · <strong>ঠগি দমন</strong> (<em>Sleeman</em>), কন্যাশিশু হত্যা ও <strong>নরবলি রোধের</strong> সূচনা</li>
        <li><strong>শিক্ষা ও চিকিৎসা:</strong> <strong>Macaulay Committee / Minute (1835)</strong> · <mark class="hand-green">প্রথম মেডিকেল কলেজ (কলকাতা, 1835)</mark></li>
        <li><strong>অর্থনীতি ও সেনা:</strong> <strong>EIC কর্মচারীদের বেতন হ্রাস</strong> ও ডাবল <strong><em>bhatta</em></strong> বাতিল · <strong>Mahalwari প্রথা (1833)</strong> পুনর্গঠন (<em>R. M. Bird</em>; মূল <em>Holt Mackenzie 1822</em> — Ch. 6!)</li>
      </ul>
    </div>
    <div class="hand-oval-blue">
      <strong>Title Evolution Master Note!</strong>
      <b>1ম বাংলা গভর্নর:</b> Robert Clive (1757/65)<br />
      <b>শেষ গভর্নর / 1ম GG বাংলা:</b> Warren Hastings (1772/73)<br />
      <b>শেষ GG বাংলা / 1ম GG ভারত:</b> William Bentinck (1828/33)<br />
      <b>শেষ GG ভারত / 1ম ভাইসরয়:</b> Lord Canning (1856/58)<br />
      <b>শেষ ভাইসরয় / স্বাধীন ভারতের 1ম GG:</b> Mountbatten (1947)<br />
      <b>প্রথম ও শেষ ভারতীয় GG:</b> C. Rajagopalachari (1948–50)
    </div>
  </div>

  <h2 class="hand-sec">9. Governor-Generals (1835–1848)</h2>
  <table class="hand-table">
    <thead>
      <tr>
        <th>Years</th>
        <th>Governor-General</th>
        <th>High-Yield Exam Events</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>1835–1836</strong></td><td><strong>Sir Charles Metcalfe</strong></td><td><strong>&ldquo;ভারতীয় সংবাদপত্রের মুক্তিদাতা&rdquo;</strong> — <em>Press Act of 1835</em></td></tr>
      <tr><td><strong>1836–1842</strong></td><td><strong>Lord Auckland</strong></td><td><strong>1st Anglo-Afghan যুদ্ধ (1839–42)</strong> · Tripartite (1838) · Kabul বিপর্যয় (1842)</td></tr>
      <tr><td><strong>1842–1844</strong></td><td><strong>Lord Ellenborough</strong></td><td><strong>সিন্ধু দখল (1843)</strong> (<em>Charles Napier</em>) · <strong>দাসপ্রথা নিষিদ্ধ (Act V, 1843)</strong></td></tr>
      <tr><td><strong>1844–1848</strong></td><td><strong>Lord Hardinge I</strong></td><td><strong>1st Anglo-Sikh যুদ্ধ (1845–46)</strong> · <strong>খোন্দদের <em>Meriah</em> নরবলি সম্পূর্ণ বন্ধ</strong></td></tr>
    </tbody>
  </table>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">10. Lord Dalhousie (1848–1856) — &ldquo;Maker of Modern India&rdquo;</h2>
      <ul class="hand-list hand-check">
        <li><strong>সর্বকনিষ্ঠ গভর্নর-জেনারেল</strong> (মাত্র <strong>36 বছর</strong> বয়সে)</li>
        <li><mark class="hand-pink">Doctrine of Lapse:</mark> দত্তক পুত্রকে ব্রিটিশ অনুমতি ছাড়া সিংহাসন নয় — ক্রম: <strong>Satara (1848, 1ম)</strong> &rarr; Jaitpur ও Sambalpur (1849) &rarr; Baghat (1850) &rarr; Udaipur (1852) &rarr; Jhansi (1853) &rarr; Nagpur (1854)</li>
        <li><strong>যুদ্ধ ও দখল:</strong> <strong>2য় Anglo-Sikh যুদ্ধ (1848–49)</strong> পাঞ্জাব দখল (<em>Koh-i-Noor</em> হস্তান্তর) · <strong>2য় Anglo-Burmese যুদ্ধ (1852–53)</strong> <strong>Lower Burma (Pegu)</strong> দখল</li>
        <li><strong>কুশাসন ও বকেয়া:</strong> <strong>Awadh (1856)</strong> <em>Wajid Ali Shah</em>-এর কাছ থেকে কুশাসনের অভিযোগে দখল (<strong>Lapse নয়!</strong>) · <strong>Berar (1853)</strong> নিজামের বকেয়ার কারণে দখল</li>
        <li><strong>রেলপথ (&ldquo;Father of Indian Railways&rdquo;):</strong> <strong>1ম (16 Apr 1853):</strong> Bombay (Bori Bunder) &rarr; Thane (34 km, GIPR) · <strong>2য় (15 Aug 1854):</strong> Howrah (Calcutta) &rarr; Hooghly (~39 km, EIR; পূর্ব ভারতে 1ম) · <em>Railway Minute (1853)</em></li>
        <li><strong>টেলিগ্রাফ (1853–54):</strong> <strong>Calcutta &rarr; Agra</strong> (<em>O'Shaughnessy</em>)</li>
        <li><strong>ডাক ও PWD (1854):</strong> <strong>Post Office Act (1854)</strong> (অভিন্ন <strong>&frac12;-আনা ডাকটিকিট</strong>) · পৃথক <strong>Public Works Department (PWD)</strong>, <strong>GT Road</strong>, <strong>Ganges Canal (1854)</strong> ও <strong>Thomason College of Civil Engineering, Roorkee</strong>-র উন্নয়ন (স্থাপিত 1847 — বর্তমান <em>IIT Roorkee</em>, ভারতের প্রাচীনতম ইঞ্জিনিয়ারিং কলেজ)</li>
        <li><strong>সমাজ সংস্কার:</strong> <strong>Widow Remarriage Act (1856)</strong>-এর খসড়া (<strong>ঈশ্বরচন্দ্র বিদ্যাসাগর</strong>; কার্যকর করেন <em>Lord Canning</em>)</li>
        <li><strong>প্রশাসন ও সামরিক:</strong> <strong>সিমলা</strong> গ্রীষ্মকালীন রাজধানী ও Army HQ · <strong>গোর্খা রেজিমেন্ট</strong> · <em>Charter Act 1853</em> · <strong>সাঁওতাল বিদ্রোহ (1855–56)</strong> (<em>সিধু ও কানু</em>)</li>
      </ul>
    </div>
    <div class="hand-oval-green">
      <strong>&ldquo;Father of ...&rdquo; উপাধি (Dalhousie)</strong>
      &#x2713; <mark>ভারতীয় রেলপথের জনক</mark> (1853)<br />
      &#x2713; <mark class="hand-blue">ভারতীয় টেলিগ্রাফের জনক</mark> (1853–54)<br />
      &#x2713; <mark class="hand-green">ভারতীয় ডাক ব্যবস্থার জনক</mark> (1854)<br />
      &#x2713; ভারতের <b>PWD-র জনক</b> (1854)
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h3 class="hand-sec" style="font-size:15px;margin-top:6px;">Doctrine of Lapse (1848–1856) — নিয়ম, তালিকা ও ট্র্যাপ</h3>
      <ul class="hand-list">
        <li><strong>মূল নিয়ম:</strong> আশ্রিত/অধীনস্থ রাজ্যের শাসকের <strong>নিজস্ব পুত্র না থাকলে</strong> রাজ্য EIC-র অধীনে যাবে; দত্তক পুত্র কেবল <em>ব্যক্তিগত সম্পত্তি</em> পাবে, ব্রিটিশ অনুমতি ছাড়া সিংহাসন নয়</li>
        <li><strong>3 ধরনের রাজ্য:</strong> <em>ব্রিটিশ সৃষ্ট</em> (দত্তক নিষিদ্ধ) · <em>অধীনস্থ</em> (অনুমতি আবশ্যক) · <em>স্বাধীন</em> (দত্তকে মুক্ত)</li>
        <li><strong>Exam Trap:</strong> <strong>Karauli (1852)</strong>-র প্রস্তাব <strong>COD বাতিল করে</strong> · <strong>Awadh (1856, Wajid Ali Shah)</strong> = <em>কুশাসন</em>, <strong>Lapse নয়!</strong></li>
        <li><strong>বিলুপ্তি:</strong> <strong>Lord Canning</strong> (<em>মহারানি ভিক্টোরিয়ার ঘোষণা, 1858</em>) · <strong>1857 বিদ্রোহের</strong> প্রত্যক্ষ রাজনৈতিক কারণ</li>
      </ul>
    </div>
    <table class="hand-table">
      <thead>
        <tr>
          <th>Year</th>
          <th>State (S–J/S–B–U–J–N)</th>
          <th>Note</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>1848</strong></td><td><strong>Satara</strong></td><td><strong>প্রথম</strong> দখল</td></tr>
        <tr><td><strong>1849</strong></td><td>Jaitpur ও Sambalpur</td><td>বুন্দেলখণ্ড ও ওড়িশা</td></tr>
        <tr><td><strong>1850</strong></td><td>Baghat</td><td>হিমাচল (পরে ফেরত)</td></tr>
        <tr><td><strong>1852</strong></td><td>Udaipur</td><td>ছত্তিশগড় (মেওয়ার <em>নয়</em>)</td></tr>
        <tr><td><strong>1853</strong></td><td><strong>Jhansi</strong></td><td>রানি লক্ষ্মীবাঈ</td></tr>
        <tr><td><strong>1854</strong></td><td><strong>Nagpur</strong></td><td>ভোঁসলে রাজ্য</td></tr>
      </tbody>
    </table>
  </div>

  <div class="hand-row">
    <div>
      <h3 class="hand-sec" style="font-size:15px;margin-top:6px;">Wood's Despatch (1854) — Sir Charles Wood</h3>
      <ul class="hand-list hand-check">
        <li><strong>প্রণেতা:</strong> <strong>Sir Charles Wood</strong> (President, <strong>Board of Control</strong>) — Lord Dalhousie-কে <em>প্রেরিত</em> (July 1854); Dalhousie লেখেননি!</li>
        <li><strong>উপাধি:</strong> <em>&ldquo;Magna Carta of English Education in India&rdquo;</em> — Macaulay-র <em>Downward Filtration Theory</em> বাতিল</li>
        <li><strong>3-স্তরীয় শিক্ষা:</strong> <strong>মাতৃভাষা</strong> (প্রাথমিক) &rarr; <strong>Anglo-Vernacular</strong> (উচ্চবিদ্যালয়) &rarr; <strong>ইংরেজি</strong> (কলেজ ও বিশ্ববিদ্যালয়)</li>
        <li><strong>বিশ্ববিদ্যালয় (1857):</strong> লন্ডন বিশ্ববিদ্যালয়ের আদলে <strong>Calcutta, Bombay ও Madras</strong> (চালু হয় <strong>Lord Canning</strong>-এর আমলে)</li>
        <li><strong>অন্যান্য স্তম্ভ:</strong> প্রাদেশিক <strong>DPI</strong>, <strong>Grants-in-aid</strong>, শিক্ষক প্রশিক্ষণ, বৃত্তিমূলক ও <strong>নারী শিক্ষা</strong>, ধর্মনিরপেক্ষ শিক্ষা (<em>বিস্তারিত Ch. 7</em>)</li>
      </ul>
    </div>
    <div class="hand-oval-blue">
      <strong>Exam Trap!</strong>
      <b>প্রণেতা (1854):</b> Sir Charles Wood (BOC)<br />
      <b>জারির সময় GG (1854):</b> Lord Dalhousie<br />
      <b>বিশ্ববিদ্যালয় চালুর GG (1857):</b> Lord Canning
    </div>
  </div>

  <h2 class="hand-sec">11. Detailed Notes: All 4 Charter Acts (1793, 1813, 1833 &amp; 1853)</h2>
  <div class="hand-row">
    <div>
      <h3 class="hand-sec" style="font-size:15px;margin-top:4px;">Charter Act of 1793 (Sir John Shore)</h3>
      <ul class="hand-list">
        <li>ভারতে EIC-এর একচেটিয়া বাণিজ্য আরও <strong>20 বছর</strong> বৃদ্ধি</li>
        <li><strong>Board of Control (BOC)</strong> সদস্যদের বেতন <strong>ভারতের রাজস্ব থেকে</strong> দেওয়ার নিয়ম (1919 পর্যন্ত চলে)</li>
        <li>GG-র <strong>overriding ক্ষমতা</strong> (1786 সালে Cornwallis-কে দেওয়া) ভবিষ্যতের সব GG ও গভর্নরের জন্য বহাল</li>
        <li>বিনা অনুমতিতে পদস্থ কর্মকর্তাদের ভারত ত্যাগ নিষিদ্ধ (ইস্তফা হিসেবে গণ্য)</li>
      </ul>
    </div>
    <div>
      <h3 class="hand-sec" style="font-size:15px;margin-top:4px;">Charter Act of 1813 (Lord Minto I)</h3>
      <ul class="hand-list">
        <li>ভারতে <strong>EIC-এর একচেটিয়া বাণিজ্য শেষ</strong> — <strong>কেবল চা ও চীন বাণিজ্য বাদে</strong></li>
        <li>ভারতের ব্রিটিশ অঞ্চলে <strong>British Crown-এর সার্বভৌমত্ব</strong> ঘোষণা</li>
        <li>শিক্ষা বিস্তারে <mark>₹1 লক্ষ/বছর</mark> বরাদ্দ</li>
        <li><strong>খ্রিস্টান মিশনারিদের</strong> ভারতে ধর্মপ্রচারের অনুমতি</li>
        <li>স্থানীয় সরকারকে কর আরোপ ও শাস্তির ক্ষমতা প্রদান</li>
      </ul>
    </div>
  </div>
  <div class="hand-row">
    <div>
      <h3 class="hand-sec" style="font-size:15px;margin-top:4px;">Charter Act of 1833 (Lord William Bentinck)</h3>
      <ul class="hand-list hand-check">
        <li><strong>কেন্দ্রীকরণের শীর্ষ:</strong> <strong>GG of Bengal &rarr; Governor-General of India</strong> (<em>Bentinck</em>, 1ম)</li>
        <li><strong>Bombay ও Madras</strong>-এর আইন প্রণয়ন ক্ষমতা কেড়ে নেওয়া হয়</li>
        <li><strong>সব EIC বাণিজ্য বন্ধ</strong> (চা ও চীনসহ) — সম্পূর্ণ <strong>প্রশাসনিক সংস্থায়</strong> পরিণত</li>
        <li><strong>4র্থ (Law) Member</strong> (<strong>Lord Macaulay</strong>) যুক্ত · আইন সংকলনে <strong>Law Commission (1834)</strong></li>
        <li><strong>Section 87:</strong> ধর্ম, জন্মস্থান বা বর্ণভেদে চাকরিতে বৈষম্য নিষিদ্ধ করার চেষ্টা (COD বাধা দেয়)</li>
        <li><strong>দাসপ্রথা বিলুপ্তির</strong> নির্দেশ (1843 সালে Ellenborough সম্পন্ন করেন)</li>
      </ul>
    </div>
    <div>
      <h3 class="hand-sec" style="font-size:15px;margin-top:4px;">Charter Act of 1853 (Lord Dalhousie — শেষ Charter Act!)</h3>
      <ul class="hand-list hand-arrow">
        <li><strong>কোনো 20 বছরের নবায়ন নয়:</strong> ব্রিটিশ পার্লামেন্ট যেকোনো সময় কোম্পানির শাসন শেষ করতে পারবে</li>
        <li>GG-র কাউন্সিলে প্রথমবার <strong>আইন প্রণয়ন ও নির্বাহী</strong> কাজ পৃথক</li>
        <li>পৃথক <strong>Central Legislative Council</strong> — <strong>6 জন নতুন সদস্য</strong> (<strong>4 জন স্থানীয়</strong>: <em>Madras, Bombay, Bengal ও Agra</em>)</li>
        <li><mark class="hand-green">ICS-এ উন্মুক্ত প্রতিযোগিতামূলক পরীক্ষা</mark> চালু — <strong>Macaulay Committee (1854)</strong></li>
        <li><strong>Court of Directors</strong> সদস্য <strong>24 &rarr; 18</strong> (6 জন Crown মনোনীত)</li>
        <li><strong>4র্থ (Law) Member</strong>-কে <strong>পূর্ণ ভোটাধিকার</strong> দেওয়া হয়</li>
      </ul>
    </div>
  </div>

  <h2 class="hand-sec">12. Summary Matrix: Key Company Acts (1773–1853)</h2>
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
      <tr><td><strong>Charter Act, 1793</strong></td><td>Sir John Shore</td><td>একচেটিয়া 20 বছর বৃদ্ধি; <strong>BOC বেতন ভারতের রাজস্ব থেকে</strong>; overriding ক্ষমতা বহাল</td></tr>
      <tr><td><strong>Charter Act, 1813</strong></td><td>Lord Minto I</td><td>শিক্ষায় <mark>₹1 লক্ষ/বছর</mark>; মিশনারি অনুমোদন; একচেটিয়া বাণিজ্য শেষ <em>(চা ও চীন বাদে)</em></td></tr>
      <tr><td><strong>Charter Act, 1833</strong></td><td>William Bentinck</td><td>1ম GG of India; <strong>সব বাণিজ্য বন্ধ</strong>; 4র্থ <strong>Law Member</strong> (<em>Macaulay</em>); Law Commission</td></tr>
      <tr><td><strong>Charter Act, 1853</strong></td><td>Lord Dalhousie</td><td>Leg. ও Exec. বিভাজন; <strong>6 Leg. Councillor</strong> (4 স্থানীয়); <strong>উন্মুক্ত ICS পরীক্ষা</strong> (Macaulay Comm. 1854); COD 24&rarr;18</td></tr>
    </tbody>
  </table>
</div>

[[visual:history-timeline-1740-1856]]

<div class="hand-sheet">
  <div class="hand-rev">
    <div class="hand-rev-head">Quick Revision Box</div>
    <div class="hand-rev-body">
      <div>&#x2713; <strong>1773 / 1784 Acts:</strong> SC কলকাতা / Double Govt</div>
      <div>&#x2713; <strong>Hastings &rarr; Cornwallis:</strong> Ijaradari &rarr; Perm. Settl.</div>
      <div>&#x2713; <strong>1813 Act:</strong> শিক্ষায় ₹1L; চা+চীন বহাল; Minto I</div>
      <div>&#x2713; <strong>1816 / 1817 / 1820:</strong> Sugauli / Hindu Coll. / Ryotwari</div>
      <div>&#x2713; <strong>Bentinck (1833):</strong> 1ম GG ভারত; সতীদাহ; মেডিকেল কলেজ</div>
      <div>&#x2713; <strong>1835–48:</strong> Metcalfe, Auckland, Ellenborough, Hardinge I</div>
    </div>
  </div>

  <h2 class="hand-sec">13. Assertion–Reason Practice</h2>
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
      "Regulating Act 1773 Warren Hastings-কে 1ম GG Bengal করে ও SC কলকাতা (1 CJ + 3) স্থাপন করে; Pitt's Act 1784 (1786 নয়) Double Govt চালু করে।",
      "Cornwallis (1786–93) চিরস্থায়ী বন্দোবস্ত (1793), Civil Services, Daroga (1792), 4টি সার্কিট কোর্ট ও Sanskrit College (1791) আনেন।",
      "Wellesley (1798–1805) Subsidiary Alliance ও Fort William College (1800) আনেন; Barlow (1805–07) আমলে Vellore বিদ্রোহ (1806) ঘটে।",
      "Minto I (1807–13) Amritsar চুক্তি (1809) ও Charter Act 1813 (চা ও চীন বাদে একচেটিয়া শেষ, ₹1L শিক্ষা, মিশনারি — Morley–Minto 1909 নয়!) করেন।",
      "Francis Hastings (1813–23) Sugauli চুক্তি (1816), পিণ্ডারি দমন, Ryotwari (1820) ও Hindu College (1817) দেখেন; Amherst (1823–28) Yandabo চুক্তি (1826) করেন।",
      "William Bentinck (1828–35) বাংলার শেষ GG ও ভারতের 1ম GG (Charter Act 1833 — সব বাণিজ্য শেষ, Macaulay); সতীদাহ (1829), মেডিকেল কলেজ (1835), Mahalwari (1833), বেতন ও ডাবল bhatta ছাঁটাই।",
      "1835–48: Metcalfe (সংবাদপত্র মুক্তি), Auckland (1st Afghan), Ellenborough (সিন্ধু ও দাসপ্রথা 1843), Hardinge I (1st Sikh ও নরবলি বন্ধ); এরপর Dalhousie (1848–56)।",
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
      "দেশীয় রাজ্যগুলির প্রতি ব্রিটিশ নীতির 5টি ধাপ (1740–1947), 6টি প্রধান বন্দোবস্ত ও নীতি (Subsidiary Alliance, Doctrine of Lapse, Ijaradari, Permanent, Ryotwari, Mahalwari) এবং অর্থনৈতিক প্রভাব।",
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
  <h2 class="hand-sec">2. Important Settlements &amp; Policies — Detailed Guide</h2>
  <table class="hand-table">
    <thead>
      <tr>
        <th>#</th>
        <th>Settlement / Policy</th>
        <th>Architect / GG</th>
        <th>Year &amp; First / Area</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>1</strong></td><td><strong>Subsidiary Alliance</strong></td><td>Lord Richard Wellesley</td><td><strong>1798</strong> — 1ম: <strong>নিজাম (Hyderabad)</strong></td></tr>
      <tr><td><strong>2</strong></td><td><strong>Doctrine of Lapse</strong></td><td>Lord Dalhousie</td><td><strong>1848</strong> — 1ম: <strong>Satara</strong></td></tr>
      <tr><td><strong>3</strong></td><td><strong>Ijaradari System</strong></td><td>Warren Hastings</td><td><strong>1772</strong> — জমি নিলাম (বাংলা)</td></tr>
      <tr><td><strong>4</strong></td><td><strong>Permanent Settlement</strong></td><td>Lord Cornwallis</td><td><strong>1793</strong> — ~19% (বাংলা, বিহার, ওড়িশা)</td></tr>
      <tr><td><strong>5</strong></td><td><strong>Ryotwari System</strong></td><td>Lord Francis Hastings (<em>Munro</em>)</td><td><strong>1820</strong> — ~51% (মাদ্রাজ, বোম্বে)</td></tr>
      <tr><td><strong>6</strong></td><td><strong>Mahalwari System</strong></td><td>Holt Mackenzie ও Bentinck</td><td><strong>1822 / 1833</strong> — ~30% (NW, পাঞ্জাব)</td></tr>
    </tbody>
  </table>

  <div class="hand-row">
    <div>
      <h3 class="hand-sec" style="font-size:15px;margin-top:6px;">2.1 Subsidiary Alliance (1798) — Lord Richard Wellesley</h3>
      <ul class="hand-list hand-check">
        <li>বহিঃআক্রমণ থেকে রক্ষার প্রতিশ্রুতি; বাস্তবে দেশীয় রাজারা স্বতন্ত্র সেনা রাখতেন না, ব্রিটিশ <strong>Resident</strong> রাখতেন ও সেনার খরচ দিতেন</li>
        <li>ব্রিটিশ অনুমতি ছাড়া বিদেশি নিয়োগ বা কূটনৈতিক সম্পর্ক রাখা নিষিদ্ধ ছিল</li>
        <li><strong>ক্রম (H–M–T–A–P):</strong> <mark>Hyderabad (1798, 1ম — নিজাম)</mark> &rarr; Mysore (1799) &rarr; Tanjore (1799) &rarr; Awadh (1801) &rarr; Peshwa (1802)</li>
      </ul>
    </div>
    <div>
      <h3 class="hand-sec" style="font-size:15px;margin-top:6px;">2.2 Doctrine of Lapse (1848–1856) — Lord Dalhousie</h3>
      <ul class="hand-list hand-arrow">
        <li>আশ্রিত রাজ্যের শাসকের <strong>নিজস্ব পুত্র না থাকলে</strong> রাজ্য EIC-র অধীনে যাবে; দত্তক পুত্র অনুমতি ছাড়া সিংহাসন পেত না</li>
        <li><strong>ক্রম (S–J/S–B–U–J–N):</strong> <strong>Satara (1848, 1ম)</strong> &rarr; Jaitpur ও Sambalpur (1849) &rarr; Baghat (1850) &rarr; Udaipur (1852) &rarr; Jhansi (1853) &rarr; Nagpur (1854)</li>
        <li><strong>ট্র্যাপ:</strong> <em>Karauli (1852)</em> COD বাতিল করে · <em>Awadh (1856)</em> = কুশাসন (Lapse নয়) · বাতিল করেন <strong>Lord Canning (1858)</strong></li>
      </ul>
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h3 class="hand-sec" style="font-size:15px;margin-top:6px;">2.3 Ijaradari System (1772) — Warren Hastings</h3>
      <ul class="hand-list">
        <li><strong>পদ্ধতি:</strong> সর্বোচ্চ ডাককারীকে (<em>ইজারাদার</em>) <strong>5 বছরের জন্য</strong> জমি নিলাম করা হতো (<strong>1777</strong> থেকে বার্ষিক)</li>
        <li><strong>ব্যর্থতার কারণ:</strong> স্বল্পমেয়াদি নিলামে কৃষকদের ওপর চরম শোষণ &rarr; <strong>চিরস্থায়ী বন্দোবস্ত (1793)</strong> দ্বারা প্রতিস্থাপিত</li>
      </ul>
    </div>
    <div>
      <h3 class="hand-sec" style="font-size:15px;margin-top:6px;">2.4 Permanent Settlement / Zamindari / Jagirdari (1793) — Lord Cornwallis</h3>
      <ul class="hand-list">
        <li><strong>পরিকল্পক:</strong> <strong>Sir John Shore</strong> · এলাকা: <mark class="hand-pink">~19%</mark> (বাংলা, বিহার, ওড়িশা, UP/বারাণসী)</li>
        <li><strong>শর্ত:</strong> জমিদাররা বংশানুক্রমিক মালিক; <strong>10/11 (&asymp;89%) EIC, 1/11 (&asymp;11%) জমিদার</strong>; <mark>Sunset Law</mark> (সূর্যাস্তের আগে কর না দিলে জমি নিলাম)</li>
        <li><strong>ত্রুটি:</strong> কৃষকদের খাজনার সর্বোচ্চ সীমা ছিল না; অনুপস্থিত জমিদারি প্রথা বেড়ে ওঠে</li>
      </ul>
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h3 class="hand-sec" style="font-size:15px;margin-top:6px;">2.5 Ryotwari System (1820) — Lord Francis Hastings</h3>
      <ul class="hand-list">
        <li><strong>প্রবর্তক:</strong> <strong>Sir Thomas Munro</strong> ও <em>Capt. Alexander Read</em> · এলাকা: <mark class="hand-blue">~51% (সর্বোচ্চ!)</mark> (মাদ্রাজ, বোম্বে, আসাম, কুর্গ)</li>
        <li><strong>শর্ত:</strong> কোনো জমিদার ছাড়াই সরাসরি <strong>রায়ত (কৃষক)</strong> কর দিত; <strong>20–30 বছর</strong> পরপর পুনর্নির্ধারণ</li>
        <li><strong>ত্রুটি:</strong> চড়া করের চাপে কৃষকরা মহাজনদের ঋণে জড়িয়ে পড়ে</li>
      </ul>
    </div>
    <div>
      <h3 class="hand-sec" style="font-size:15px;margin-top:6px;">2.6 Mahalwari System (1822 / 1833) — Mackenzie ও Bentinck</h3>
      <ul class="hand-list">
        <li><strong>প্রবর্তক:</strong> <strong>Holt Mackenzie (1822)</strong>; পুনর্গঠন করেন <strong>Lord William Bentinck (1833)</strong> ও <em>R. M. Bird</em> · এলাকা: <mark>~30%</mark></li>
        <li><strong>অঞ্চল:</strong> গঙ্গা উপত্যকা, উত্তর-পশ্চিম প্রদেশ, মধ্য ভারত ও পাঞ্জাব</li>
        <li><strong>শর্ত:</strong> <em>&ldquo;Mahal&rdquo;</em> = গ্রাম/এস্টেট; গ্রামপ্রধান (<strong>Lambardar / Sarpanch</strong>) <strong>যৌথভাবে</strong> কর জমা দিতেন</li>
      </ul>
    </div>
  </div>
</div>

[[visual:history-settlement-pyramids]]

<div class="hand-sheet">
  <h2 class="hand-sec">3. Quick Comparison Table: 3 Land Revenue Systems</h2>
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
      <h2 class="hand-sec">4. Drawbacks &amp; Economic Impact</h2>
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
      <div>&#x2713; <strong>Subsidiary Alliance:</strong> Wellesley (1798, নিজাম)</div>
      <div>&#x2713; <strong>Doctrine of Lapse:</strong> Dalhousie (1848, Satara)</div>
      <div>&#x2713; <strong>Ijaradari (1772):</strong> Hastings (জমি নিলাম)</div>
      <div>&#x2713; <strong>Zamindari (1793):</strong> Cornwallis (19%, Sunset Law)</div>
      <div>&#x2713; <strong>Ryotwari (1820):</strong> Munro / F. Hastings (51% সর্বোচ্চ)</div>
      <div>&#x2713; <strong>Mahalwari (1822/33):</strong> Mackenzie / Bentinck (30%)</div>
      <div>&#x2713; <strong>Drain Theory:</strong> দাদাভাই নওরোজি ও R. C. Dutt</div>
    </div>
  </div>

  <h2 class="hand-sec">5. Assertion–Reason Practice</h2>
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
