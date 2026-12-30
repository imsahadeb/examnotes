import type { LearnQuizItem } from "./types";
import { POLITY_BN_6_10 } from "./learn-polity-bn-6-10";
import { POLITY_BN_11_15 } from "./learn-polity-bn-11-15";
import { POLITY_BN_16_20 } from "./learn-polity-bn-16-20";
import { POLITY_BN_21_25 } from "./learn-polity-bn-21-25";
import { POLITY_BN_26_30 } from "./learn-polity-bn-26-30";

export interface BengaliChapterOverlay {
  title: string;
  summary: string;
  contentHtml: string;
  keyTakeaways: string[];
  quiz: LearnQuizItem[];
}

export const POLITY_BN_CHAPTERS: Record<string, BengaliChapterOverlay> = {
  "company-rule-1773-1858": {
    title: "Company Rule (1773–1858)",
    summary:
      "Regulating Act 1773, Act of Settlement 1781, Pitt's India Act 1784 এবং Charter Acts (1833 ও 1853) — ব্রিটিশ পার্লামেন্ট কীভাবে ভারতে শাসন নিয়ন্ত্রণ শুরু করল।",
    contentHtml: `<div class="hand-sheet">
  <div class="hand-row">
    <div>
      <h2 class="hand-sec">1. Background &amp; Why Parliament Stepped In</h2>
      <ul class="hand-list hand-arrow">
        <li><mark>পলাশী (1757)</mark> ও <mark>বক্সারের যুদ্ধ (1764)</mark>-এর পর EIC বাংলা, বিহার ও ওড়িশার কর (Diwani) আদায় শুরু করে</li>
        <li>কোম্পানির কর্মচারীরা ধনী হলো, কিন্তু EIC দেউলিয়া হওয়ার পথে &rarr; ব্রিটিশ পার্লামেন্টের কাছে ঋণ চাইল</li>
        <li>পার্লামেন্ট ঋণ দিল, <strong>কিন্তু ভারত শাসনের জন্য আইন তৈরি শুরু করল</strong></li>
      </ul>
    </div>
    <div class="hand-oval">
      <strong>How Power Moved (1773–1858)</strong>
      1773-এর আগে: 3টি আলাদা Presidency<br />
      1773: বাংলা শীর্ষে (GG Bengal)<br />
      1833: সমগ্র ভারতের 1 প্রধান (GG India)<br />
      1858: সরাসরি ব্রিটিশ Crown-এর শাসন
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">2. Regulating Act, 1773</h2>
      <ul class="hand-list">
        <li>ভারতে EIC-কে নিয়ন্ত্রণ করার জন্য ব্রিটিশ পার্লামেন্টের <strong>প্রথম পদক্ষেপ</strong></li>
        <li>বাংলার গভর্নর &rarr; <mark>Governor-General of Bengal</mark> (<strong>1ম: Lord Warren Hastings</strong>)</li>
        <li><strong>বোম্বে ও মাদ্রাজ</strong>-এর গভর্নরদের বাংলার অধীনে আনা হলো</li>
        <li>সহায়তার জন্য <strong>4 সদস্যের Executive Council</strong> গঠিত হলো</li>
        <li><mark>কলকাতায় Supreme Court (1774)</mark>: 1 প্রধান বিচারপতি (<em>Sir Elijah Impey</em>) + 3 জন বিচারপতি</li>
        <li>কর্মচারীদের <strong>ব্যক্তিগত ব্যবসা (private trade)</strong>, উপহার ও ঘুষ নেওয়া নিষিদ্ধ</li>
        <li>Court of Directors-কে বেসামরিক, সামরিক ও রাজস্ব হিসাব ব্রিটিশ সরকারকে জানাতে হবে</li>
      </ul>
    </div>
    <div class="hand-sticky">
      <span class="hand-sticky-title">Amending Act, 1781</span>
      <em>(Act of Settlement — 1773-এর ত্রুটি সংশোধন)</em><br />
      &#x2713; GG ও Council-এর সরকারি কাজ SC-এর বাইরে<br />
      &#x2713; রাজস্ব (Revenue) সংক্রান্ত বিষয় SC-এর আওতামুক্ত
    </div>
  </div>

  <h2 class="hand-sec">3. Pitt's India Act, 1784</h2>
  <div class="hand-row">
    <div>
      <ul class="hand-list">
        <li><mark>বাণিজ্যিক (Commercial)</mark> ও <mark class="hand-blue">রাজনৈতিক (Political)</mark> কাজ আলাদা করা হলো &rarr; <mark class="hand-pink">দ্বৈত শাসন (Double Government)</mark></li>
        <li>প্রথমবার কোম্পানির অঞ্চলকে <strong>&ldquo;British possessions in India&rdquo;</strong> বলা হলো</li>
        <li>কোম্পানির প্রশাসনের ওপর ব্রিটিশ সরকারের <strong>সর্বোচ্চ নিয়ন্ত্রণ</strong> প্রতিষ্ঠিত হলো</li>
      </ul>
    </div>
    <table class="hand-table">
      <thead>
        <tr>
          <th>Court of Directors</th>
          <th>Board of Control</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>বাণিজ্যিক বিষয় (trade &amp; finance)</td>
          <td>রাজনৈতিক বিষয় (6 সদস্য: বেসামরিক, সামরিক, রাজস্ব)</td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">4. Charter Act, 1833</h2>
      <ul class="hand-list">
        <li>GG of Bengal &rarr; <mark>Governor-General of India</mark> (<strong>1ম: Lord William Bentinck</strong>)</li>
        <li>সমস্ত বেসামরিক ও সামরিক ক্ষমতা GG of India-র হাতে কেন্দ্রীভূত</li>
        <li>বোম্বে ও মাদ্রাজ আইন তৈরির ক্ষমতা হারাল &rarr; <strong>একচেটিয়া কেন্দ্রীয় আইন</strong></li>
        <li>পুরোনো &ldquo;Regulations&rdquo;-এর নাম বদলে <mark class="hand-blue">Acts</mark> করা হলো</li>
        <li>EIC-এর ব্যবসা বন্ধ &rarr; <mark class="hand-green">সম্পূর্ণ প্রশাসনিক সংস্থা (purely administrative body)</mark></li>
        <li>উন্মুক্ত Civil Service পরীক্ষার <em>চেষ্টা</em> করা হয় (Court of Directors-এর বিরোধিতায় ব্যর্থ)</li>
      </ul>
    </div>
    <div class="hand-oval-green">
      <strong>Peak Centralisation &#x2713;</strong>
      1833 = ব্রিটিশ ভারতে আইন প্রণয়নের ক্ষমতার পূর্ণ কেন্দ্রীকরণের শেষ ধাপ।
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">5. Charter Act, 1853</h2>
      <ul class="hand-list hand-check">
        <li><strong>20 বছরের নির্দিষ্ট মেয়াদ বাড়ানো হয়নি</strong> &rarr; পার্লামেন্ট যেকোনো সময় EIC শাসন শেষ করতে পারত</li>
        <li>GG-এর Council-এ <mark>আইন প্রণয়ন (Legislative)</mark> ও <mark class="hand-blue">প্রশাসনিক (Executive)</mark> কাজ আলাদা হলো</li>
        <li><strong>6 জন Legislative Councillor</strong> যোগ &rarr; ছোট পার্লামেন্টের (mini-Parliament) শুরু</li>
        <li>প্রথমবার <strong>স্থানীয় প্রতিনিধিত্ব (local representation)</strong>: 6 জনের <strong>4 জন</strong> <mark>Madras, Bombay, Bengal, Agra</mark> থেকে</li>
        <li><mark class="hand-green">উন্মুক্ত Civil Service পরীক্ষা</mark> চালু &rarr; <strong>Macaulay Committee (1854)</strong></li>
      </ul>
    </div>
    <div class="hand-oval">
      <strong>Mnemonic: H &ndash; B</strong>
      <b>H</b>astings &rarr; GG Bengal (1773)<br />
      <b>B</b>entinck &rarr; GG India (1833)<br />
      <small>1853 প্রদেশ: M &ndash; B &ndash; B &ndash; A</small>
    </div>
  </div>

  <h2 class="hand-sec">6. Quick Comparison Table (1773–1853)</h2>
  <table class="hand-table">
    <thead>
      <tr>
        <th>সাল</th>
        <th>আইন / প্রধান পদ</th>
        <th>পরীক্ষার গুরুত্বপূর্ণ তথ্য</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>1773</strong></td><td>Regulating Act<br /><em>(GG Bengal: Hastings)</em></td><td>কলকাতায় SC (1774); 4-সদস্য Council; private trade নিষিদ্ধ</td></tr>
      <tr><td><strong>1781</strong></td><td>Amending Act<br /><em>(Act of Settlement)</em></td><td>রাজস্ব ও Council-এর সরকারি কাজ SC-এর বাইরে</td></tr>
      <tr><td><strong>1784</strong></td><td>Pitt's India Act</td><td>Double Govt (CoD + BoC); &ldquo;British possessions in India&rdquo;</td></tr>
      <tr><td><strong>1833</strong></td><td>Charter Act<br /><em>(GG India: Bentinck)</em></td><td>পূর্ণ কেন্দ্রীকরণ; Acts; EIC সম্পূর্ণ প্রশাসনিক সংস্থা</td></tr>
      <tr><td><strong>1853</strong></td><td>Charter Act</td><td>Leg/Exec বিভাজন; 6 Councillor (4 স্থানীয়); Macaulay Comm. (1854)</td></tr>
    </tbody>
  </table>

  <div class="hand-rev">
    <div class="hand-rev-head">Quick Revision Box</div>
    <div class="hand-rev-body">
      <div>&#x2713; <strong>1773:</strong> Hastings (1ম GG Bengal)</div>
      <div>&#x2713; <strong>1774:</strong> কলকাতায় SC (1 CJ + 3)</div>
      <div>&#x2713; <strong>1781:</strong> Act of Settlement</div>
      <div>&#x2713; <strong>1784:</strong> Double Govt (CoD + BoC)</div>
      <div>&#x2713; <strong>1833:</strong> Bentinck (1ম GG India)</div>
      <div>&#x2713; <strong>1853:</strong> Open ICS (Macaulay, 1854)</div>
    </div>
  </div>
</div>

[[visual:polity-timeline-1773-1950]]

<div class="hand-sheet">
  <h2 class="hand-sec">7. Assertion–Reason Practice</h2>
  <div class="hand-row">
    <div class="hand-mcq">
      <p><strong>A:</strong> Charter Act, 1853 কোম্পানির শাসন 20 বছরের জন্য নির্দিষ্ট করেনি।</p>
      <p><strong>R:</strong> পার্লামেন্ট যেকোনো সময় Company Rule শেষ করার স্বাধীনতা রাখতে চেয়েছিল।</p>
      <ul class="hand-list">
        <li>(a) A ও R দুটোই সত্য এবং R হলো A-এর সঠিক ব্যাখ্যা</li>
        <li>(b) দুটোই সত্য, কিন্তু R সঠিক ব্যাখ্যা নয়</li>
        <li>(c) A সত্য, R মিথ্যা</li>
        <li>(d) A মিথ্যা, R সত্য</li>
      </ul>
      <span class="hand-ans">উত্তর: (a)</span>
    </div>
    <div class="hand-oval-blue">
      <strong>Exam Trap!</strong>
      1833-এ উন্মুক্ত ICS পরীক্ষার <em>চেষ্টা</em> ব্যর্থ হয়।<br />
      1853-এ <em>সফল</em> হয় &rarr; Macaulay Committee (1854)!
    </div>
  </div>
</div>`,
    keyTakeaways: [
      "Regulating Act 1773 পার্লামেন্টের প্রথম নিয়ন্ত্রণ আইন; Lord Warren Hastings প্রথম Governor-General of Bengal হন এবং 1774 সালে কলকাতায় Supreme Court স্থাপিত হয়।",
      "Amending Act 1781 (Act of Settlement) রাজস্ব ও Council-এর সরকারি কাজকে Supreme Court-এর এখতিয়ারের বাইরে রাখে।",
      "Pitt's India Act 1784 দ্বৈত শাসন (Double Government: CoD + BoC) চালু করে এবং প্রথমবার 'British possessions in India' কথাটি ব্যবহার করে।",
      "Charter Act 1833 কেন্দ্রীকরণ সম্পূর্ণ করে: Lord William Bentinck প্রথম Governor-General of India হন এবং EIC কেবল প্রশাসনিক সংস্থায় পরিণত হয়।",
      "Charter Act 1853 Legislative ও Executive কাজ আলাদা করে, 4টি প্রদেশের স্থানীয় প্রতিনিধিত্ব যোগ করে এবং উন্মুক্ত Civil Service (Macaulay Committee, 1854) চালু করে।",
    ],
    quiz: [
      {
        question: "কোন আইনের মাধ্যমে প্রথম Governor-General of India পদটি সৃষ্টি হয়?",
        options: ["Regulating Act, 1773", "Pitt's India Act, 1784", "Charter Act, 1833", "Charter Act, 1853"],
        correctIndex: 2,
        explanation: "Charter Act 1833-এর মাধ্যমে Governor-General of Bengal পদকে Governor-General of India করা হয় (১ম: Lord William Bentinck)।",
      },
      {
        question: "দ্বৈত শাসন বা Double Government (Court of Directors ও Board of Control) কোন আইনে চালু হয়?",
        options: ["Regulating Act, 1773", "Pitt's India Act, 1784", "Charter Act, 1833", "GoI Act, 1858"],
        correctIndex: 1,
        explanation: "Pitt's India Act, 1784 বাণিজ্যিক (CoD) এবং রাজনৈতিক (BoC) কাজ আলাদা করে Double Government প্রতিষ্ঠা করে।",
      },
      {
        question: "কোন আইন প্রথম Governor-General-এর Council-এ Legislative এবং Executive কাজ আলাদা করে?",
        options: ["Charter Act, 1853", "Charter Act, 1833", "Amending Act, 1781", "Regulating Act, 1773"],
        correctIndex: 0,
        explanation: "Charter Act 1853 ছয়জন Legislative Councillor যোগ করে, স্থানীয় প্রতিনিধিত্ব চালু করে ও Macaulay Committee (1854)-এর পথ খোলে।",
      },
    ],
  },

  "crown-rule-1858-1947": {
    title: "The Crown Rule (1858–1947)",
    summary:
      "GoI Act 1858, Indian Councils Acts (1861, 1892, 1909), Montagu–Chelmsford (1919), GoI Act 1935 ও Indian Independence Act 1947।",
    contentHtml: `<div class="hand-sheet">
  <div class="hand-row">
    <div>
      <h2 class="hand-sec">1. Background &amp; Core Trend</h2>
      <ul class="hand-list hand-arrow">
        <li><mark>সিপাহি বিদ্রোহ (1857)</mark>-এর পর ভারতে East India Company-র শাসন শেষ হলো</li>
        <li>সরাসরি ক্ষমতা গেল <mark class="hand-blue">ব্রিটিশ রাজমুকুট (British Crown)</mark>-এর হাতে (1858–1947)</li>
        <li>কঠোর কেন্দ্রীকরণ থেকে ধীরে ধীরে বিকেন্দ্রীকরণ (decentralisation) ও দায়িত্বশীল সরকারের দিকে যাত্রা</li>
      </ul>
    </div>
    <div class="hand-oval">
      <strong>How Power Moved (1858–1947)</strong>
      1858: লন্ডন থেকে Crown-এর সরাসরি শাসন<br />
      1861–1919: প্রদেশগুলিতে ক্ষমতা ফেরত<br />
      1935: প্রাদেশিক স্বায়ত্তশাসন (Autonomy)<br />
      1947: পূর্ণ স্বাধীনতা
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">2. Government of India Act, 1858</h2>
      <ul class="hand-list">
        <li>নাম: <strong>&ldquo;Act for the Good Government of India&rdquo;</strong></li>
        <li>EIC বিলুপ্ত &rarr; ক্ষমতা গেল <strong>British Crown</strong>-এর হাতে</li>
        <li>GG of India &rarr; <mark>Viceroy of India</mark> (<strong>1ম: Lord Canning</strong>)</li>
        <li><strong>Double Government</strong> শেষ (CoD ও BoC বাতিল)</li>
        <li>নতুন পদ <mark class="hand-blue">Secretary of State for India</mark> (লন্ডনে Cabinet মন্ত্রী)</li>
        <li>সহায়তার জন্য <strong>15 সদস্যের Council of India</strong> গঠন</li>
      </ul>
    </div>
    <div class="hand-sticky">
      <span class="hand-sticky-title">Remember</span>
      1858 আইন কেবল <em>লন্ডনের তদারকি</em> বদলেছিল — ভারতীয়দের গণতান্ত্রিক অধিকার দেয়নি।<br />
      &#x2713; ১ম Viceroy = <strong>Lord Canning</strong>
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">3. Indian Councils Act, 1861</h2>
      <ul class="hand-list">
        <li><strong>প্রতিনিধিত্বমূলক প্রতিষ্ঠানের শুরু</strong> — ভারতীয়দের non-official সদস্য মনোনয়ন</li>
        <li><mark class="hand-green">বিকেন্দ্রীকরণ শুরু</mark>: <strong>বোম্বে ও মাদ্রাজে</strong> আইন তৈরির ক্ষমতা ফেরত</li>
        <li>3টি নতুন Council: <strong>বাংলা (1862), NWFP (1866), পাঞ্জাব (1897)</strong></li>
        <li><strong>Portfolio System</strong>-এর আইনি ভিত্তি (Lord Canning)</li>
        <li>জরুরি অবস্থায় Viceroy-এর <mark>Ordinance ক্ষমতা</mark> (মেয়াদ: <strong>6 মাস</strong>)</li>
      </ul>
    </div>
    <div class="hand-oval-green">
      <strong>Indian Councils Act, 1892</strong>
      &#x2713; Council-এর আকার বৃদ্ধি<br />
      &#x2713; <strong>Budget আলোচনা</strong> করার অধিকার (ভোট নয়)<br />
      &#x2713; Executive-কে প্রশ্ন করার ক্ষমতা
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">4. Indian Councils Act, 1909 (Morley–Minto)</h2>
      <ul class="hand-list">
        <li><em>Morley</em> = Secretary of State; <em>Minto</em> = Viceroy</li>
        <li>Executive Council-এ প্রথম ভারতীয়: <mark>Satyendra Prasad Sinha</mark> (Law Member)</li>
        <li>মুসলিমদের জন্য <mark class="hand-pink">পৃথক নির্বাচনমণ্ডলী (Separate Electorate)</mark> চালু</li>
        <li>Budget-এ <strong>supplementary প্রশ্ন</strong> ও <strong>resolution</strong> তোলার অধিকার</li>
      </ul>
    </div>
    <div class="hand-oval">
      <strong>Famous Titles</strong>
      <b>Lord Minto</b> = Father of Communal Electorate<br />
      <small>(সাম্প্রদায়িক নির্বাচনের জনক)</small>
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">5. GoI Act, 1919 (Montagu–Chelmsford)</h2>
      <ul class="hand-list">
        <li><strong>Central</strong> ও <strong>Provincial</strong> বিষয় আলাদা করা হলো</li>
        <li>প্রদেশে <mark>দ্বৈত শাসন (Dyarchy)</mark>: <em>Transferred</em> বনাম <em>Reserved</em></li>
        <li>প্রথমবার: <mark class="hand-blue">Bicameralism</mark> (দ্বিকক্ষ) ও <mark class="hand-blue">Direct Elections</mark></li>
        <li>Viceroy-এর Executive Council-এ 6 জনের <strong>3 জন ভারতীয়</strong> (C-in-C বাদে)</li>
        <li>পৃথক নির্বাচন বাড়ল: <strong>শিখ, ভারতীয় খ্রিস্টান, Anglo-Indian, ইউরোপীয়</strong></li>
        <li>সীমিত ভোটাধিকার; <strong>প্রাদেশিক Budget</strong> কেন্দ্রীয় Budget থেকে আলাদা</li>
        <li><strong>Public Service Commission</strong> &rarr; Central PSC স্থাপিত <mark>1926</mark> সালে</li>
      </ul>
    </div>
    <table class="hand-table">
      <thead>
        <tr>
          <th>Transferred</th>
          <th>Reserved</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>Governor + মন্ত্রী (Council-এর কাছে দায়বদ্ধ)</td><td>Governor + Exec. Council (দায়বদ্ধ নয়)</td></tr>
        <tr><td>শিক্ষা, স্বাস্থ্য, স্থানীয় সরকার</td><td>পুলিশ, বিচার, অর্থ, রাজস্ব</td></tr>
      </tbody>
    </table>
  </div>

  <h2 class="hand-sec">6. Government of India Act, 1935</h2>
  <div class="hand-row">
    <div>
      <ul class="hand-list">
        <li><strong>All-India Federation</strong> প্রস্তাবিত (বাস্তবায়িত হয়নি)</li>
        <li>3টি তালিকা: <mark>Federal (59)</mark> · <mark class="hand-blue">Provincial (54)</mark> · <mark class="hand-green">Concurrent (36)</mark></li>
        <li><strong>প্রাদেশিক Dyarchy বাতিল</strong> &rarr; <mark class="hand-green">Provincial Autonomy</mark></li>
        <li>কেন্দ্রে Dyarchy প্রস্তাবিত (চালু হয়নি); <strong>11টির 6টি প্রদেশে</strong> দ্বিকক্ষ</li>
        <li><strong>SC, নারী ও শ্রমিকদের</strong> পৃথক নির্বাচন; ভোটাধিকার <strong>&gt;10% জনসংখ্যা</strong></li>
        <li>তৈরি হলো: <mark>RBI</mark>, Federal/Provincial/Joint PSC ও <strong>Federal Court (1937)</strong></li>
      </ul>
    </div>
    <div class="hand-sticky">
      <span class="hand-sticky-title">Background to 1935 Act</span>
      &rarr; Simon Commission (1927)<br />
      &rarr; লবণ সত্যাগ্রহ (1930)<br />
      &rarr; 3টি গোলটেবিল বৈঠক (1930–32)<br />
      &rarr; গান্ধী–আরউইন (1931) ও পুনা চুক্তি (1932)
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">7. Indian Independence Act, 1947</h2>
      <ul class="hand-list hand-check">
        <li><mark>15 আগস্ট 1947</mark> ব্রিটিশ শাসন শেষ &rarr; <strong>দুটি সার্বভৌম ডোমিনিয়ন</strong> (ভারত ও পাকিস্তান)</li>
        <li><strong>Secretary of State for India</strong> পদ বিলুপ্ত</li>
        <li>GG ও গভর্নররা হলেন <strong>সাংবিধানিক প্রধান (constitutional heads)</strong></li>
        <li>গণপরিষদ (Constituent Assembly) যেকোনো সংবিধান তৈরি ও ব্রিটিশ আইন বাতিল করতে পারে</li>
        <li>ব্রিটিশ <strong>Crown-এর কর্তৃত্ব</strong> ও দেশীয় রাজ্যে paramountcy শেষ</li>
      </ul>
    </div>
    <div class="hand-oval-blue">
      <strong>Key 1947 Names</strong>
      <b>Mountbatten:</b> শেষ ব্রিটিশ / স্বাধীন ভারতের 1ম GG<br />
      <b>C. Rajagopalachari:</b> 1ম ও একমাত্র ভারতীয় GG
    </div>
  </div>

  <h2 class="hand-sec">8. Quick Comparison Table (1858–1947)</h2>
  <table class="hand-table">
    <thead>
      <tr>
        <th>সাল</th>
        <th>অন্য নাম</th>
        <th>পরীক্ষার মূল তথ্য</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>1858</strong></td><td>Good Govt of India Act</td><td>EIC শেষ; Viceroy (Canning); Sec. of State + 15 Council</td></tr>
      <tr><td><strong>1861</strong></td><td>Indian Councils Act</td><td>বিকেন্দ্রীকরণ শুরু; ভারতীয় মনোনয়ন; 6-মাস ordinance</td></tr>
      <tr><td><strong>1892</strong></td><td>Indian Councils Act</td><td>Budget আলোচনা ও প্রশ্ন (ভোট নয়)</td></tr>
      <tr><td><strong>1909</strong></td><td>Morley–Minto Reforms</td><td>মুসলিম পৃথক নির্বাচন; S. P. Sinha Executive Council-এ</td></tr>
      <tr><td><strong>1919</strong></td><td>Montagu–Chelmsford</td><td>Provincial Dyarchy; দ্বিকক্ষ; PSC (1926); আলাদা Budget</td></tr>
      <tr><td><strong>1935</strong></td><td>GoI Act, 1935</td><td>Provincial Autonomy; 3 তালিকা (59/54/36); RBI; Fed. Court 1937</td></tr>
      <tr><td><strong>1947</strong></td><td>Independence Act</td><td>2 ডোমিনিয়ন; Sec. of State বিলুপ্ত; সার্বভৌম CA</td></tr>
    </tbody>
  </table>

  <div class="hand-rev">
    <div class="hand-rev-head">Quick Revision Box</div>
    <div class="hand-rev-body">
      <div>&#x2713; <strong>1858:</strong> Canning (1ম Viceroy)</div>
      <div>&#x2713; <strong>1861:</strong> Ordinance (6 মাস)</div>
      <div>&#x2713; <strong>1909:</strong> পৃথক নির্বাচন (মুসলিম)</div>
      <div>&#x2713; <strong>1919:</strong> Dyarchy + PSC (1926)</div>
      <div>&#x2713; <strong>1935:</strong> তালিকা 59/54/36 + Fed. Court</div>
      <div>&#x2713; <strong>1947:</strong> 15 Aug &rarr; 2 ডোমিনিয়ন</div>
    </div>
  </div>

  <h2 class="hand-sec">9. Assertion–Reason Practice</h2>
  <div class="hand-row">
    <div class="hand-mcq">
      <p><strong>A:</strong> GoI Act, 1935 ভারতের 1950 সংবিধানের সবচেয়ে বড় কাঠামোগত উৎস।</p>
      <p><strong>R:</strong> এই আইন Provincial Autonomy, 3টি তালিকা, PSC এবং Federal Court চালু করেছিল।</p>
      <ul class="hand-list">
        <li>(a) A ও R দুটোই সত্য এবং R সঠিক ব্যাখ্যা</li>
        <li>(b) দুটোই সত্য, কিন্তু R সঠিক ব্যাখ্যা নয়</li>
        <li>(c) A সত্য, R মিথ্যা</li>
        <li>(d) A মিথ্যা, R সত্য</li>
      </ul>
      <span class="hand-ans">উত্তর: (a)</span>
    </div>
    <div class="hand-oval-blue">
      <strong>Exam Trap!</strong>
      <strong>1892:</strong> কেবল Budget <em>আলোচনা</em>।<br />
      <strong>1909:</strong> Supplementary প্রশ্ন + resolution।<br />
      <strong>1919:</strong> আলাদা প্রাদেশিক Budget!
    </div>
  </div>
</div>`,
    keyTakeaways: [
      "GoI Act 1858 কোম্পানির শাসন শেষ করে, Double Government বাতিল করে এবং Lord Canning-কে প্রথম Viceroy নিযুক্ত করে।",
      "Indian Councils Act 1861 বিকেন্দ্রীকরণ শুরু করে এবং জরুরি অবস্থায় 6 মাসের Ordinance ক্ষমতা চালু করে।",
      "Morley–Minto Reforms (1909) মুসলিমদের পৃথক নির্বাচন দেয় ও Satyendra Prasad Sinha প্রথম ভারতীয় হিসেবে Executive Council-এ যোগ দেন।",
      "Montagu–Chelmsford Reforms (1919) প্রাদেশিক Dyarchy, দ্বিকক্ষ আইনসভা, প্রত্যক্ষ নির্বাচন ও Central PSC (1926) চালু করে।",
      "GoI Act 1935 প্রাদেশিক স্বায়ত্তশাসন, 3টি তালিকা (59/54/36), RBI ও Federal Court (1937) প্রবর্তন করে।",
    ],
    quiz: [
      {
        question: "GoI Act, 1858-এর অধীনে ভারতের প্রথম Viceroy কে হন?",
        options: ["Lord Warren Hastings", "Lord William Bentinck", "Lord Canning", "Lord Mountbatten"],
        correctIndex: 2,
        explanation: "1858 সালে সরাসরি ব্রিটিশ Crown-এর শাসন শুরু হলে Lord Canning প্রথম Viceroy হন।",
      },
      {
        question: "কোন আইন প্রদেশে Dyarchy (দ্বৈত শাসন) ও কেন্দ্রে Bicameralism চালু করে?",
        options: ["Indian Councils Act, 1909", "GoI Act, 1919", "GoI Act, 1935", "Indian Councils Act, 1861"],
        correctIndex: 1,
        explanation: "Montagu–Chelmsford Reforms (GoI Act, 1919) প্রাদেশিক Dyarchy ও দ্বিকক্ষবিশিষ্ট আইনসভা চালু করে।",
      },
      {
        question: "Federal Court (1937) এবং Provincial Autonomy কোন আইনের ফসল?",
        options: ["GoI Act, 1919", "GoI Act, 1935", "Indian Councils Act, 1909", "Independence Act, 1947"],
        correctIndex: 1,
        explanation: "GoI Act, 1935 প্রাদেশিক Dyarchy বাতিল করে Provincial Autonomy এবং Federal Court (1937) চালু করে।",
      },
    ],
  },

  "making-of-the-constitution": {
    title: "Making of the Constitution",
    summary:
      "গণপরিষদের (Constituent Assembly) দাবি, Cabinet Mission-এর 389 আসনের গঠন, প্রধান কমিটি এবং 26 জানুয়ারি 1950 পর্যন্ত মূল মাইলফলক।",
    contentHtml: `<div class="hand-sheet">
  <div class="hand-row">
    <div>
      <h2 class="hand-sec">1. Demand for a Constituent Assembly</h2>
      <ul class="hand-list hand-arrow">
        <li><mark>1934:</mark> প্রথম প্রস্তাব দেন <strong>M. N. Roy</strong></li>
        <li><mark>1935:</mark> <strong>INC</strong> আনুষ্ঠানিকভাবে গণপরিষদের দাবি জানায়</li>
        <li><mark>1940:</mark> <strong>August Offer</strong> — ব্রিটিশরা নীতিগতভাবে মেনে নেয়</li>
        <li><mark>1942:</mark> <strong>Cripps Mission</strong> প্রস্তাব &rarr; Muslim League প্রত্যাখ্যান করে</li>
        <li><mark class="hand-green">1946:</mark> <strong>Cabinet Mission Plan</strong> &rarr; নভেম্বর 1946-এ গণপরিষদ গঠন</li>
      </ul>
    </div>
    <div class="hand-oval">
      <strong>Total Time Taken</strong>
      2 বছর, 11 মাস, 18 দিন<br />
      <small>11টি অধিবেশন · 165 দিন বৈঠক</small>
    </div>
  </div>

  <h2 class="hand-sec">2. Seat Allocation (Cabinet Mission, 1946)</h2>
  <div class="hand-row">
    <table class="hand-table">
      <thead>
        <tr>
          <th>বিভাগ</th>
          <th>আসন</th>
          <th>নির্বাচন পদ্ধতি</th>
        </tr>
      </thead>
      <tbody>
        <tr><td><strong>Governors' Provinces</strong></td><td><strong>292</strong></td><td>প্রাদেশিক আইনসভা থেকে পরোক্ষ নির্বাচন (STV)</td></tr>
        <tr><td><strong>Chief Comm. Provinces</strong></td><td><strong>4</strong></td><td>দিল্লি, আজমির-মেরওয়ারা, কুর্গ, ব্রিটিশ বেলুচিস্তান</td></tr>
        <tr><td><strong>Princely States (দেশীয় রাজ্য)</strong></td><td><strong>93</strong></td><td>দেশীয় রাজাদের দ্বারা মনোনীত</td></tr>
        <tr><td><strong>মোট (বিভাজনের আগে)</strong></td><td><strong>389</strong></td><td><em>বিভাজনের পর কমে <strong>299</strong></em></td></tr>
      </tbody>
    </table>
    <div class="hand-sticky">
      <span class="hand-sticky-title">Ratio &amp; Split (296)</span>
      &#x2713; প্রতি <strong>10 লক্ষে ~1 আসন</strong><br />
      &#x2713; <strong>213</strong> General<br />
      &#x2713; <strong>79</strong> Muslim · <strong>4</strong> Sikh<br />
      <em>বিভাজনের পর: 229 প্রদেশ + 70 রাজ্য</em>
    </div>
  </div>

  <h2 class="hand-sec">3. Key Leaders &amp; Committees</h2>
  <div class="hand-row">
    <table class="hand-table">
      <thead>
        <tr>
          <th>পদ / কমিটি</th>
          <th>নেতা</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>অস্থায়ী সভাপতি (9 Dec 1946)</td><td><strong>Dr. Sachchidanand Sinha</strong></td></tr>
        <tr><td>স্থায়ী সভাপতি (11 Dec 1946)</td><td><strong>Dr. Rajendra Prasad</strong></td></tr>
        <tr><td>সহ-সভাপতি (Vice-President)</td><td><strong>H. C. Mukherjee</strong> <em>(+ V. T. Krishnamachari)</em></td></tr>
        <tr><td>সাংবিধানিক উপদেষ্টা (Advisor)</td><td><mark>Sir B. N. Rau</mark> <em>(সদস্য ছিলেন না)</em></td></tr>
        <tr><td><strong>Drafting Committee</strong> (29 Aug 1947)</td><td><mark class="hand-pink">Dr. B. R. Ambedkar</mark> <em>(7 সদস্য)</em></td></tr>
        <tr><td>Union Powers ও Union Const.</td><td><strong>Jawaharlal Nehru</strong></td></tr>
        <tr><td>Provincial Const. ও FR Committee</td><td><strong>Sardar Vallabhbhai Patel</strong></td></tr>
        <tr><td>Steering ও Rules Committee</td><td><strong>Dr. Rajendra Prasad</strong></td></tr>
      </tbody>
    </table>
    <div class="hand-oval-green">
      <strong>7 Drafting Members</strong>
      1. B. R. Ambedkar (Chair)<br />
      2. N. Gopalaswami Ayyangar<br />
      3. Alladi Krishnaswami Ayyar<br />
      4. Dr. K. M. Munshi<br />
      5. Syed Md. Saadullah<br />
      6. N. Madhava Rau<br />
      7. T. T. Krishnamachari
    </div>
  </div>

  <h2 class="hand-sec">4. Key Dates Timeline (1946–1950)</h2>
  <table class="hand-table">
    <thead>
      <tr>
        <th>তারিখ</th>
        <th>মাইলফলক</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>9 Dec 1946</strong></td><td>1ম বৈঠক (Muslim League বয়কট করে); Dr. Sachchidanand Sinha সভাপতি</td></tr>
      <tr><td><strong>13 Dec 1946</strong></td><td>নেহরু <mark>Objectives Resolution</mark> পেশ করেন (প্রস্তাবনার ভিত্তি)</td></tr>
      <tr><td><strong>26 Jul 1947</strong></td><td>পাকিস্তানের জন্য পৃথক গণপরিষদ ঘোষণা</td></tr>
      <tr><td><strong>14 Aug 1947</strong></td><td>স্বাধীন ভারতের সার্বভৌম গণপরিষদের পুনর্মিলন</td></tr>
      <tr><td><strong>29 Aug 1947</strong></td><td>Dr. Ambedkar-এর নেতৃত্বে Drafting Committee গঠন</td></tr>
      <tr><td><strong>4 Nov 1948</strong></td><td><strong>1st Reading</strong> — চূড়ান্ত খসড়া পেশ</td></tr>
      <tr><td><strong>15 Nov 1948</strong></td><td><strong>2nd Reading</strong> — ধারা ধরে আলোচনা (~7,600 সংশোধনী)</td></tr>
      <tr><td><strong>14 Nov 1949</strong></td><td><strong>3rd Reading</strong> শুরু</td></tr>
      <tr><td><strong>26 Nov 1949</strong></td><td><mark class="hand-green">গৃহীত (Adopted)</mark> — <strong>284 / 299 জন</strong> স্বাক্ষর (395 Art. + 8 Sch.)</td></tr>
      <tr><td><strong>26 Jan 1950</strong></td><td><mark class="hand-blue">কার্যকর (Commenced)</mark> — <strong>Purna Swaraj Day (1930)</strong> স্মরণে</td></tr>
    </tbody>
  </table>

  <div class="hand-rev">
    <div class="hand-rev-head">Quick Revision Box</div>
    <div class="hand-rev-body">
      <div>&#x2713; <strong>1934:</strong> M. N. Roy-এর প্রস্তাব</div>
      <div>&#x2713; <strong>মোট আসন:</strong> 389 &rarr; 299</div>
      <div>&#x2713; <strong>উপদেষ্টা:</strong> Sir B. N. Rau</div>
      <div>&#x2713; <strong>Drafting Chair:</strong> B. R. Ambedkar</div>
      <div>&#x2713; <strong>স্বাক্ষর:</strong> 284 / 299 (26 Nov 1949)</div>
      <div>&#x2713; <strong>মূল সংবিধান:</strong> 395 Art. + 8 Sch.</div>
    </div>
  </div>
</div>

[[visual:polity-assembly-art]]

<div class="hand-sheet">
  <h2 class="hand-sec">5. Assertion–Reason Practice</h2>
  <div class="hand-row">
    <div class="hand-mcq">
      <p><strong>A:</strong> সংবিধান 26 নভেম্বর 1949-এ গৃহীত হলেও 26 জানুয়ারি 1950-এ কার্যকর করা হয়।</p>
      <p><strong>R:</strong> লাহোর অধিবেশন (1929)-এর পর 26 জানুয়ারি 1930-এ প্রথম পূর্ণ স্বরাজ দিবস পালিত হয়েছিল।</p>
      <ul class="hand-list">
        <li>(a) A ও R দুটোই সত্য এবং R সঠিক ব্যাখ্যা</li>
        <li>(b) দুটোই সত্য, কিন্তু R সঠিক ব্যাখ্যা নয়</li>
        <li>(c) A সত্য, R মিথ্যা</li>
        <li>(d) A মিথ্যা, R সত্য</li>
      </ul>
      <span class="hand-ans">উত্তর: (a)</span>
    </div>
    <div class="hand-oval-blue">
      <strong>Exam Trap!</strong>
      Sir <strong>B. N. Rau</strong> ছিলেন <em>Constitutional Advisor</em> — তিনি Drafting Committee-র সদস্য ছিলেন না!
    </div>
  </div>
</div>`,
    keyTakeaways: [
      "1934 সালে M. N. Roy প্রথম গণপরিষদের প্রস্তাব দেন; Cabinet Mission Plan (1946)-এর মাধ্যমে গণপরিষদ গঠিত হয়।",
      "মোট আসন ছিল 389 (বিভাজনের পর 299); ব্রিটিশ ভারতের 296 আসনে প্রতি 10 লক্ষে প্রায় 1 আসন ছিল।",
      "অস্থায়ী সভাপতি Dr. Sachchidanand Sinha, স্থায়ী সভাপতি Dr. Rajendra Prasad ও উপদেষ্টা ছিলেন Sir B. N. Rau।",
      "Dr. B. R. Ambedkar-এর নেতৃত্বে 7 সদস্যের Drafting Committee 3টি পাঠের মাধ্যমে সংবিধান চূড়ান্ত করে।",
      "26 নভেম্বর 1949-এ সংবিধান গৃহীত হয় (284 জন স্বাক্ষর করেন) এবং 26 জানুয়ারি 1950-এ পূর্ণ স্বরাজ দিবস স্মরণে কার্যকর হয়।",
    ],
    quiz: [
      {
        question: "1934 সালে প্রথম গণপরিষদের (Constituent Assembly) ধারণা কে দেন?",
        options: ["Dr. B. R. Ambedkar", "Jawaharlal Nehru", "M. N. Roy", "Dr. Rajendra Prasad"],
        correctIndex: 2,
        explanation: "M. N. Roy 1934 সালে প্রথম প্রস্তাব দেন; INC 1935 সালে আনুষ্ঠানিকভাবে দাবি তোলে।",
      },
      {
        question: "গণপরিষদের সাংবিধানিক উপদেষ্টা (Constitutional Advisor) কে ছিলেন?",
        options: ["H. C. Mukherjee", "Sir B. N. Rau", "Dr. Sachchidanand Sinha", "Alladi Krishnaswami Ayyar"],
        correctIndex: 1,
        explanation: "Sir B. N. Rau ছিলেন সাংবিধানিক উপদেষ্টা; তিনি নির্বাচিত সদস্য ছিলেন না।",
      },
      {
        question: "26 নভেম্বর 1949 সালে কতজন সদস্য সংবিধানে স্বাক্ষর করেন?",
        options: ["284 জন (299-এর মধ্যে)", "299 জন", "207 জন", "296 জন"],
        correctIndex: 0,
        explanation: "উপস্থিত 299 জন সদস্যের মধ্যে 284 জন 26 নভেম্বর 1949-এ স্বাক্ষর করেন।",
      },
    ],
  },

  "salient-features": {
    title: "Salient Features of the Constitution",
    summary:
      "ভারতীয় সংবিধানের 16টি মূল বৈশিষ্ট্য এবং আধুনিক কাঠামো গঠনে প্রধান সংশোধনীসমূহ।",
    contentHtml: `<div class="hand-sheet">
  <div class="hand-row">
    <div>
      <h2 class="hand-sec">1. Five Major Amendments</h2>
      <table class="hand-table">
        <thead>
          <tr>
            <th>সংশোধনী</th>
            <th>সাল</th>
            <th>মূল প্রভাব</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><strong>7th</strong></td><td>1956</td><td>ভাষাভিত্তিক রাজ্য; যৌথ HC ও যৌথ Governor</td></tr>
          <tr><td><strong>42nd</strong></td><td>1976</td><td><mark class="hand-pink">Mini-Constitution</mark>: প্রস্তাবনায় 3 শব্দ, FD, নতুন DPSP</td></tr>
          <tr><td><strong>44th</strong></td><td>1978</td><td>সম্পত্তির অধিকার &rarr; Art. 300A; &ldquo;armed rebellion&rdquo;</td></tr>
          <tr><td><strong>73rd</strong></td><td>1992</td><td><strong>পঞ্চায়েতি রাজ</strong> (Part IX, 11th Sch.)</td></tr>
          <tr><td><strong>74th</strong></td><td>1992</td><td><strong>পৌরসভা</strong> (Part IXA, 12th Sch.)</td></tr>
        </tbody>
      </table>
    </div>
    <div class="hand-oval">
      <strong>Key Fact</strong>
      1950: 395 Art. + 8 Sch.<br />
      বর্তমান: 440+ Art. + <mark>12 Sch.</mark><br />
      <small>61st Amd. (1988): ভোট বয়স 21 &rarr; 18</small>
    </div>
  </div>

  <h2 class="hand-sec">2. Salient Features (1–8)</h2>
  <ul class="hand-list">
    <li><strong>1. দীর্ঘতম লিখিত সংবিধান:</strong> কেন্দ্র ও রাজ্যের জন্য একটাই সংবিধান + বৈচিত্র্য + আইনজ্ঞদের ভূমিকা</li>
    <li><strong>2. বিভিন্ন উৎস থেকে গৃহীত:</strong> কাঠামো <mark>GoI Act 1935</mark> থেকে; অধিকার ও প্রতিষ্ঠান বিশ্ব সংবিধান থেকে</li>
    <li><strong>3. কঠোর ও নমনীয়ের মিশ্রণ (Rigid + Flexible):</strong> সাধারণ সংখ্যাগরিষ্ঠতা + বিশেষ সংখ্যাগরিষ্ঠতা + রাজ্য অনুমোদন</li>
    <li><strong>4. যুক্তরাষ্ট্রীয় কিন্তু একাত্মক প্রবণতা:</strong> <mark class="hand-blue">&ldquo;quasi-federal&rdquo;</mark> (K. C. Wheare)</li>
    <li><strong>5. সংসদীয় সরকার (Parliamentary System):</strong> কেন্দ্র (<strong>Art. 74–75</strong>) ও রাজ্য (<strong>Art. 163–164</strong>)</li>
    <li><strong>6. সংসদীয় সার্বভৌমত্ব ও বিচারিক প্রাধান্যের ভারসাম্য:</strong> UK ও USA মডেলের সমন্বয়</li>
    <li><strong>7. অখণ্ড ও স্বাধীন বিচারব্যবস্থা:</strong> একক ধারা (SC &rarr; HC &rarr; জেলা আদালত)</li>
    <li><strong>8. মৌলিক অধিকার (Fundamental Rights — Part III):</strong> Art. 12–35, আদালতে বলবৎযোগ্য</li>
  </ul>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">3. Salient Features (9–16)</h2>
      <ul class="hand-list hand-check">
        <li><strong>9. মৌলিক কর্তব্য (Fundamental Duties — Part IVA):</strong> Art. 51A (এখন <strong>11টি</strong>)</li>
        <li><strong>10. DPSP (Part IV):</strong> Art. 36–51 &rarr; <mark class="hand-green">কল্যাণকামী রাষ্ট্র (Welfare State)</mark></li>
        <li><strong>11. ধর্মনিরপেক্ষ রাষ্ট্র (Secular):</strong> সব ধর্মকে সমান সম্মান (<mark>positive secularism</mark>)</li>
        <li><strong>12. একক নাগরিকত্ব (Single Citizenship):</strong> সারা ভারতে একটাই নাগরিকত্ব</li>
        <li><strong>13. সার্বজনীন প্রাপ্তবয়স্ক ভোটাধিকার:</strong> বয়স <strong>18+</strong> (<strong>61st Amd., 1988</strong>)</li>
        <li><strong>14. স্বাধীন সাংবিধানিক সংস্থা:</strong> EC, CAG, UPSC, SPSC</li>
        <li><strong>15. জরুরি অবস্থা (Part XVIII):</strong> Art. 352, 356, 360 &rarr; অস্থায়ী একাত্মক ব্যবস্থা</li>
        <li><strong>16. ত্রি-স্তরীয় সরকার (Three-Tier Govt):</strong> কেন্দ্র + রাজ্য + স্থানীয় (<strong>73rd ও 74th Amd.</strong>)</li>
      </ul>
    </div>
    <div class="hand-sticky">
      <span class="hand-sticky-title">Positive vs Negative Secularism</span>
      <strong>পাশ্চাত্য (Negative):</strong> রাষ্ট্র ও ধর্মের কঠোর বিচ্ছেদ।<br />
      <strong>ভারতীয় (Positive):</strong> সব ধর্মকে সমান মর্যাদা ও সংস্কারের সুযোগ (যেমন Art. 17)।
    </div>
  </div>

  <div class="hand-rev">
    <div class="hand-rev-head">Quick Revision Box</div>
    <div class="hand-rev-body">
      <div>&#x2713; <strong>42nd (1976):</strong> Mini-Constitution</div>
      <div>&#x2713; <strong>44th (1978):</strong> জরুরি সুরক্ষা ফিরিয়ে আনে</div>
      <div>&#x2713; <strong>61st (1988):</strong> ভোট বয়স 21 &rarr; 18</div>
      <div>&#x2713; <strong>73rd ও 74th:</strong> 3-স্তরীয় শাসন</div>
      <div>&#x2713; <strong>একক:</strong> নাগরিকত্ব + বিচারব্যবস্থা</div>
      <div>&#x2713; <strong>Part XVIII:</strong> Art. 352, 356, 360</div>
    </div>
  </div>

  <h2 class="hand-sec">4. Assertion–Reason Practice</h2>
  <div class="hand-row">
    <div class="hand-mcq">
      <p><strong>A:</strong> ভারত একটি অনন্য ত্রি-স্তরীয় যুক্তরাষ্ট্রীয় রাষ্ট্র।</p>
      <p><strong>R:</strong> 73rd ও 74th সংশোধনী (1992) পঞ্চায়েত ও পৌরসভাকে সাংবিধানিক মর্যাদা দিয়েছে।</p>
      <ul class="hand-list">
        <li>(a) A ও R দুটোই সত্য এবং R সঠিক ব্যাখ্যা</li>
        <li>(b) দুটোই সত্য, কিন্তু R সঠিক ব্যাখ্যা নয়</li>
        <li>(c) A সত্য, R মিথ্যা</li>
        <li>(d) A মিথ্যা, R সত্য</li>
      </ul>
      <span class="hand-ans">উত্তর: (a)</span>
    </div>
    <div class="hand-oval-blue">
      <strong>Exam Trap!</strong>
      USA-তে <em>দ্বৈত নাগরিকত্ব</em> ও <em>দ্বৈত আদালত</em>।<br />
      ভারতে <strong>একক নাগরিকত্ব</strong> ও <strong>অখণ্ড আদালত</strong>!
    </div>
  </div>
</div>`,
    keyTakeaways: [
      "42nd সংশোধনী (1976)-কে 'Mini-Constitution' বলা হয়; 44th সংশোধনী (1978) গণতান্ত্রিক সুরক্ষা পুনরুদ্ধার করে।",
      "ভারত কাঠামোয় যুক্তরাষ্ট্রীয় হলেও চেতনায় একাত্মক ('quasi-federal')।",
      "61st সংশোধনী (1988) ভোটাধিকারের বয়স 21 থেকে কমিয়ে 18 করে।",
      "একক নাগরিকত্ব, অখণ্ড বিচারব্যবস্থা, স্বাধীন সংস্থা (EC, CAG, UPSC) ও জরুরি বিধান জাতীয় ঐক্য রক্ষা করে।",
      "73rd ও 74th সংশোধনী (1992) ভারতকে দুই স্তর থেকে ত্রি-স্তরীয় যুক্তরাষ্ট্রে পরিণত করে।",
    ],
    quiz: [
      {
        question: "কোন সংবিধান সংশোধনীকে 'Mini-Constitution' বলা হয়?",
        options: ["44th Amendment, 1978", "42nd Amendment, 1976", "73rd Amendment, 1992", "7th Amendment, 1956"],
        correctIndex: 1,
        explanation: "42nd সংশোধনী (1976) প্রস্তাবনা, মৌলিক কর্তব্য, DPSP ও বিচারব্যবস্থায় ব্যাপক পরিবর্তন আনে।",
      },
      {
        question: "কোন সংশোধনীতে ভোটের বয়স 21 থেকে কমিয়ে 18 বছর করা হয়?",
        options: ["42nd", "52nd", "61st", "86th"],
        correctIndex: 2,
        explanation: "61st Constitutional Amendment Act (1988) ভোটের বয়স 21 থেকে 18 বছর করে।",
      },
      {
        question: "ভারতে ত্রি-স্তরীয় সরকার ব্যবস্থা কোন দুটি সংশোধনীর মাধ্যমে সম্পূর্ণ হয়?",
        options: ["42nd ও 44th", "73rd ও 74th", "69th ও 70th", "91st ও 97th"],
        correctIndex: 1,
        explanation: "73rd (পঞ্চায়েত) এবং 74th (পৌরসভা) সংশোধনী স্থানীয় স্বায়ত্তশাসনকে সাংবিধানিক মর্যাদা দেয়।",
      },
    ],
  },

  "sources-of-constitution": {
    title: "Important Sources of Indian Constitution",
    summary:
      "GoI Act 1935, USA, UK, Ireland, Canada, USSR, Australia, Germany ও South Africa থেকে গৃহীত মূল বৈশিষ্ট্যসমূহ।",
    contentHtml: `<div class="hand-sheet">
  <div class="hand-row">
    <div>
      <h2 class="hand-sec">1. Core Borrowing Principle</h2>
      <ul class="hand-list hand-arrow">
        <li>অন্ধ অনুকরণ নয় — প্রতিটি বৈশিষ্ট্য <strong>ভারতের প্রয়োজন অনুযায়ী পরিবর্তন করা হয়েছে</strong></li>
        <li>মূল প্রশাসনিক কাঠামো এসেছে <mark>GoI Act, 1935</mark> থেকে</li>
        <li>অধিকার ও আদর্শ নেওয়া হয়েছে <strong>বিশ্বের 10টি সংবিধান</strong> থেকে</li>
      </ul>
    </div>
    <div class="hand-oval">
      <strong>Key Quote</strong>
      &ldquo;গণতান্ত্রিক সংবিধানের মৌলিক ধারণার ওপর কারও একচেটিয়া পেটেন্ট নেই।&rdquo;<br />
      <small>— Dr. B. R. Ambedkar</small>
    </div>
  </div>

  <h2 class="hand-sec">2. Quick Comparison Table: Borrowed Features</h2>
  <table class="hand-table">
    <thead>
      <tr>
        <th>উৎস</th>
        <th>গৃহীত বৈশিষ্ট্য</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>GoI Act, 1935</strong></td><td>Federal কাঠামো; Governor-এর পদ; বিচারব্যবস্থা; PSC; জরুরি কাঠামো</td></tr>
      <tr><td><strong>UK (ব্রিটেন)</strong></td><td>সংসদীয় সরকার; Rule of Law; <mark>একক নাগরিকত্ব</mark>; Cabinet; <mark class="hand-blue">Writs</mark>; <mark class="hand-pink">Parliamentary privileges</mark></td></tr>
      <tr><td><strong>USA</strong></td><td><mark>মৌলিক অধিকার (FR)</mark>; Judicial Review; স্বাধীন বিচারব্যবস্থা; <strong>President impeachment</strong>; SC/HC বিচারপতি অপসারণ; VP পদ</td></tr>
      <tr><td><strong>Ireland</strong></td><td><mark class="hand-green">DPSP</mark>; RS সদস্য মনোনয়ন; <strong>President নির্বাচনের পদ্ধতি</strong></td></tr>
      <tr><td><strong>Canada</strong></td><td>শক্তিশালী কেন্দ্রসহ Federation; <mark>Residuary powers কেন্দ্রের হাতে</mark>; Governor নিয়োগ; SC-এর advisory এখতিয়ার</td></tr>
      <tr><td><strong>Australia</strong></td><td><mark class="hand-blue">Concurrent List</mark>; <strong>Joint Sitting (Art. 108)</strong>; অবাধ ব্যবসা-বাণিজ্য</td></tr>
      <tr><td><strong>Germany (Weimar)</strong></td><td>জরুরি অবস্থায় মৌলিক অধিকার স্থগিত <em>(Art. 20 ও 21 সুরক্ষিত!)</em></td></tr>
      <tr><td><strong>USSR (সোভিয়েত)</strong></td><td><mark>মৌলিক কর্তব্য (FD)</mark>; প্রস্তাবনার <strong>Social, Economic ও Political Justice</strong></td></tr>
      <tr><td><strong>South Africa</strong></td><td><mark class="hand-green">সংশোধনী পদ্ধতি (Art. 368)</mark>; RS সদস্য নির্বাচন</td></tr>
      <tr><td><strong>France</strong></td><td><strong>Republic</strong>; প্রস্তাবনার <strong>Liberty, Equality ও Fraternity</strong></td></tr>
      <tr><td><strong>Japan</strong></td><td><strong>&ldquo;Procedure established by law&rdquo;</strong> (Art. 21)</td></tr>
    </tbody>
  </table>

  <div class="hand-row">
    <div class="hand-sticky">
      <span class="hand-sticky-title">Memory Hook</span>
      &#x2713; <strong>USA:</strong> Rights + Review + Impeachment<br />
      &#x2713; <strong>Ireland:</strong> DPSP + Presidential election<br />
      &#x2713; <strong>Canada:</strong> শক্তিশালী কেন্দ্র + Residuary<br />
      &#x2713; <strong>Australia:</strong> Concurrent + Joint Sitting<br />
      &#x2713; <strong>Germany:</strong> Emergency FR স্থগিত<br />
      &#x2713; <strong>South Africa:</strong> Amendment পদ্ধতি
    </div>
    <div class="hand-oval-green">
      <strong>UK vs Canada Trap!</strong>
      <b>UK</b> = Parliamentary privileges, Writs, একক নাগরিকত্ব।<br />
      <b>Canada</b> = শক্তিশালী কেন্দ্র, Residuary powers, Governor নিয়োগ!
    </div>
  </div>

  <div class="hand-rev">
    <div class="hand-rev-head">Quick Revision Box</div>
    <div class="hand-rev-body">
      <div>&#x2713; <strong>FR ও Judicial Review:</strong> USA</div>
      <div>&#x2713; <strong>Writs ও Privileges:</strong> UK</div>
      <div>&#x2713; <strong>DPSP:</strong> Ireland</div>
      <div>&#x2713; <strong>Residuary Powers:</strong> Canada</div>
      <div>&#x2713; <strong>Concurrent ও Joint Sit:</strong> Australia</div>
      <div>&#x2713; <strong>Fundamental Duties:</strong> USSR</div>
    </div>
  </div>

  <h2 class="hand-sec">3. Assertion–Reason Practice</h2>
  <div class="hand-row">
    <div class="hand-mcq">
      <p><strong>A:</strong> জাতীয় জরুরি অবস্থায় ভারত মৌলিক অধিকার স্থগিত করতে পারে।</p>
      <p><strong>R:</strong> তবে Article 20 এবং 21 কখনোই স্থগিত করা যায় না।</p>
      <ul class="hand-list">
        <li>(a) A ও R দুটোই সত্য এবং R সঠিক ব্যাখ্যা</li>
        <li>(b) দুটোই সত্য, কিন্তু R সঠিক ব্যাখ্যা নয়</li>
        <li>(c) A সত্য, R মিথ্যা</li>
        <li>(d) A মিথ্যা, R সত্য</li>
      </ul>
      <span class="hand-ans">উত্তর: (b)</span>
    </div>
    <div class="hand-oval-blue">
      <strong>Remember!</strong>
      জরুরি অবস্থায় FR স্থগিতের ধারণা <strong>Germany</strong> থেকে — আর <strong>Art. 20 ও 21</strong> সুরক্ষা যোগ হয় <strong>44th সংশোধনী (1978)</strong>-এ!
    </div>
  </div>
</div>`,
    keyTakeaways: [
      "GoI Act 1935 ভারতের সংবিধানের সবচেয়ে বড় প্রশাসনিক ও কাঠামোগত উৎস।",
      "USA থেকে মৌলিক অধিকার, Judicial Review ও Impeachment; UK থেকে সংসদীয় শাসন, Writs, একক নাগরিকত্ব ও Privileges।",
      "Ireland দিয়েছে DPSP ও রাষ্ট্রপতি নির্বাচনের পদ্ধতি; Canada দিয়েছে শক্তিশালী কেন্দ্র ও Residuary powers।",
      "Australia দিয়েছে Concurrent List ও Joint Sitting; Germany দিয়েছে জরুরি অবস্থায় FR স্থগিত; South Africa দিয়েছে সংশোধনী পদ্ধতি।",
      "মৌলিক কর্তব্য ও ন্যায়ের তিনটি রূপ USSR থেকে; স্বাধীনতা, সাম্য ও ভ্রাতৃত্ব France থেকে এসেছে।",
    ],
    quiz: [
      {
        question: "MP ও MLA-দের Parliamentary privileges কোন দেশ থেকে নেওয়া হয়েছে?",
        options: ["Canada", "USA", "United Kingdom", "Australia"],
        correctIndex: 2,
        explanation: "Parliamentary privileges, writs, cabinet ব্যবস্থা এবং একক নাগরিকত্ব UK সংবিধান থেকে নেওয়া।",
      },
      {
        question: "Directive Principles of State Policy (DPSP) কোন সংবিধান থেকে অনুপ্রাণিত?",
        options: ["Irish Constitution", "US Constitution", "Canadian Constitution", "South African Constitution"],
        correctIndex: 0,
        explanation: "Ireland থেকে DPSP, RS সদস্য মনোনয়ন এবং রাষ্ট্রপতি নির্বাচনের পদ্ধতি নেওয়া হয়েছে।",
      },
      {
        question: "Concurrent List এবং সংসদের Joint Sitting নেওয়া হয়েছে কোন দেশ থেকে?",
        options: ["Germany", "USSR", "Australia", "South Africa"],
        correctIndex: 2,
        explanation: "Australia দিয়েছে Concurrent List, Joint Sitting (Art. 108) ও অবাধ ব্যবসা-বাণিজ্য।",
      },
    ],
  },
  ...POLITY_BN_6_10,
  ...POLITY_BN_11_15,
  ...POLITY_BN_16_20,
  ...POLITY_BN_21_25,
  ...POLITY_BN_26_30,
};
