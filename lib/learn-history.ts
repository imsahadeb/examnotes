import type { LearningChapter } from "./types";

type SeedChapter = Omit<LearningChapter, "createdAt" | "updatedAt">;

export const HISTORY_CHAPTERS: SeedChapter[] = [
  {
    "id": "ch-history-01",
    "moduleId": "mod-modern-history",
    "slug": "carnatic-wars-anglo-french-rivalry",
    "chapterNumber": 1,
    "title": "Carnatic Wars & Anglo-French Rivalry (1740–1763)",
    "summary": "How Britain and France clashed across South India in three Carnatic Wars — Adyar, Siege of Arcot, Wandiwash, treaties (Aix-la-Chapelle, Pondicherry, Paris), and why the French lost.",
    "readTimeMinutes": 7,
    "sortOrder": 10,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">1. Background: Anglo-French Rivalry</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li>Early 18th century: <mark>English &amp; French</mark> fought for global commercial supremacy</li>\n        <li>Decline of the <strong>Mughal Empire</strong> dragged both companies into Indian internal politics</li>\n        <li><strong>&ldquo;Carnatic&rdquo;</strong> = European name for the <strong>Coromandel Coast</strong> &amp; its hinterland (Tamil Nadu/Andhra)</li>\n        <li>Rivalry played out mainly in two regions: <mark class=\"hand-blue\">Carnatic</mark> &amp; <mark class=\"hand-green\">Bengal</mark></li>\n      </ul>\n    </div>\n    <div class=\"hand-oval\">\n      <strong>Memory Trick: A – P – P</strong>\n      <b>1st War (1748):</b> Aix-la-Chapelle<br />\n      <b>2nd War (1754):</b> Pondicherry<br />\n      <b>3rd War (1763):</b> Paris\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">2. First Carnatic War (1740–1748)</h2>\n      <ul class=\"hand-list\">\n        <li><strong>Cause:</strong> <em>Austrian War of Succession</em> in Europe</li>\n        <li><strong>Events:</strong> English seized French ships &rarr; <mark>Dupleix</mark> captured Madras with help of <strong>La Bourdonnais</strong> (Mauritius governor)</li>\n        <li>English sought help from <strong>Anwaruddin</strong> (Nawab of Arcot) · French backed <strong>Chanda Sahib</strong></li>\n        <li><mark class=\"hand-pink\">Battle of Adyar (1746):</mark> Small French force (<em>Capt. Paradise</em>) crushed huge Nawab army (<em>Mahfuz Khan</em>) on River Adyar (TN)</li>\n        <li><strong>Result:</strong> <strong>Treaty of Aix-la-Chapelle (1748)</strong> — Madras handed back to the English</li>\n      </ul>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">Exam Significance!</span>\n      <strong>Battle of Adyar</strong> taught Europeans that disciplined firepower beats massive feudal cavalry — turning traders into kingmakers!\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">3. Second Carnatic War (1749–1754)</h2>\n  <div class=\"hand-row\">\n    <div>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Cause:</strong> Local succession disputes — <strong>NOT</strong> a European war!</li>\n        <li><strong>1749:</strong> French + Chanda Sahib + Muzaffar Jung defeated &amp; killed Anwaruddin; Nasir Jung murdered &rarr; Dupleix at peak power</li>\n        <li><strong>Turning Point (1751):</strong> <mark>Robert Clive</mark> captured <strong>Arcot</strong> &amp; defended it for <strong>50 days</strong></li>\n        <li>French lost at Trichirapally &amp; Kaveripakkam; Chanda Sahib killed at Tanjore &rarr; <strong>Mohd. Ali</strong> became Nawab of Arcot</li>\n        <li><strong>Result:</strong> Dupleix recalled (1754) &rarr; <strong>Treaty of Pondicherry (1754)</strong></li>\n      </ul>\n    </div>\n    <table class=\"hand-table\">\n      <thead>\n        <tr>\n          <th>State</th>\n          <th>French Side</th>\n          <th>English Side</th>\n        </tr>\n      </thead>\n      <tbody>\n        <tr><td><strong>Governor</strong></td><td><strong>Dupleix</strong></td><td><strong>Robert Clive</strong></td></tr>\n        <tr><td><strong>Hyderabad</strong></td><td>Muzaffar Jung</td><td>Nasir Jung</td></tr>\n        <tr><td><strong>Arcot</strong></td><td>Chanda Sahib</td><td>Anwaruddin / Mohd. Ali</td></tr>\n      </tbody>\n    </table>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">4. Third Carnatic War (1758–1763)</h2>\n      <ul class=\"hand-list\">\n        <li><strong>Cause:</strong> <em>Seven Years' War</em> (1756–63) in Europe (Austria wanted Silesia back)</li>\n        <li>English expelled French from Bengal bases: <strong>Chandernagore, Kasimbazar, Balasore</strong></li>\n        <li><mark class=\"hand-pink\">Battle of Wandiwash (22 Jan 1760):</mark> <strong>Gen. Eyre Coote</strong> (English) defeated <strong>Count de Lally</strong> (French) in Tamil Nadu</li>\n        <li><strong>Result:</strong> <strong>Treaty of Paris (1763)</strong> — French kept trading factories (Pondicherry) <em>without</em> fortifications or armies</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval-green\">\n      <strong>5 Reasons French Lost</strong>\n      1. Private EIC vs state-controlled French Co.<br />\n      2. Superior British <strong>Royal Navy</strong><br />\n      3. <b>3 ports</b> (Cal, Bom, Mad) vs only Pondicherry<br />\n      4. Rich Bengal revenue base<br />\n      5. Recall of Dupleix &amp; infighting\n    </div>\n  </div>\n</div>\n\n[[visual:history-carnatic-wars-matrix]]\n[[visual:history-map-carnatic-bengal]]\n\n<div class=\"hand-sheet\">\n  <h2 class=\"hand-sec\">5. Quick Comparison Table (3 Carnatic Wars)</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>War</th>\n        <th>Years</th>\n        <th>Trigger</th>\n        <th>Decisive Battle</th>\n        <th>Ending Treaty</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>1st</strong></td><td>1740–48</td><td>Austrian Succession</td><td>Adyar (1746)</td><td>Aix-la-Chapelle (1748)</td></tr>\n      <tr><td><strong>2nd</strong></td><td>1749–54</td><td>Hyderabad &amp; Arcot</td><td>Siege of Arcot (1751)</td><td>Pondicherry (1754)</td></tr>\n      <tr><td><strong>3rd</strong></td><td>1758–63</td><td>Seven Years' War</td><td>Wandiwash (1760)</td><td>Paris (1763)</td></tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>Treaty trick:</strong> A – P – P (1748, 1754, 1763)</div>\n      <div>&#x2713; <strong>Adyar (1746):</strong> Paradise vs Mahfuz Khan</div>\n      <div>&#x2713; <strong>Arcot (1751):</strong> Clive defended 50 days</div>\n      <div>&#x2713; <strong>Wandiwash:</strong> 22 Jan 1760 (Coote vs Lally)</div>\n      <div>&#x2713; <strong>2nd War origin:</strong> Indian (not Europe)</div>\n      <div>&#x2713; <strong>Result:</strong> Britain supreme trader-power</div>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">6. Assertion–Reason Practice</h2>\n  <div class=\"hand-row\">\n    <div class=\"hand-mcq\">\n      <p><strong>A:</strong> The Battle of Wandiwash (1760) decisively ended French political ambitions in India.</p>\n      <p><strong>R:</strong> Following the Treaty of Paris (1763), French settlements in India were forbidden from keeping fortifications or troops.</p>\n      <ul class=\"hand-list\">\n        <li>(a) Both A &amp; R true and R explains A</li>\n        <li>(b) Both true, R does not explain A</li>\n        <li>(c) A true, R false</li>\n        <li>(d) A false, R true</li>\n      </ul>\n      <span class=\"hand-ans\">Ans: (a)</span>\n    </div>\n    <div class=\"hand-oval-blue\">\n      <strong>Exam Trap Check!</strong>\n      Only the <strong>2nd Carnatic War</strong> started over <em>Indian</em> succession disputes — the 1st and 3rd were echoes of <em>European</em> wars!\n    </div>\n  </div>\n</div>",
    "keyTakeaways": [
      "The Anglo-French rivalry in India unfolded in three Carnatic Wars (1740–63) along the Coromandel Coast and Hyderabad.",
      "Treaty order trick (A–P–P): Aix-la-Chapelle (1748) ended the 1st War, Pondicherry (1754) ended the 2nd, and Paris (1763) ended the 3rd.",
      "Battle of Adyar (1746) proved a small disciplined European army could defeat a much larger Indian force.",
      "Robert Clive's daring 50-day Siege of Arcot (1751) reversed French dominance and led to Dupleix's recall (1754).",
      "Battle of Wandiwash (22 Jan 1760) — Sir Eyre Coote defeated Count de Lally — permanently ended French political ambitions in India."
    ],
    "quiz": [
      {
        "question": "Which treaty ended the Second Carnatic War (1749–1754)?",
        "options": [
          "Treaty of Aix-la-Chapelle (1748)",
          "Treaty of Pondicherry (1754)",
          "Treaty of Paris (1763)",
          "Treaty of Madras (1769)"
        ],
        "correctIndex": 1,
        "explanation": "Treaty sequence trick (A–P–P): Aix-la-Chapelle (1748) ended 1st, Pondicherry (1754) ended 2nd, and Paris (1763) ended 3rd Carnatic War.",
        "examTag": "KEA VAO (2024)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/with-reference-to-the-carnatic-wars-consider-the--6a842f03ab06e38098d75519"
      },
      {
        "question": "In the Battle of Wandiwash (22 January 1760), who commanded the victorious British army?",
        "options": [
          "Robert Clive",
          "Hector Munro",
          "Sir Eyre Coote",
          "Lord Wellesley"
        ],
        "correctIndex": 2,
        "explanation": "General Eyre Coote led the British force that defeated Count de Lally (French) at Wandiwash in Tamil Nadu.",
        "examTag": "BPSC 66th",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/the-famous-battle-of-wandiwash-in-1760-was-fought--601b89adec3c92a54d455dd6"
      },
      {
        "question": "Which Carnatic War began over succession disputes INSIDE India rather than a war in Europe?",
        "options": [
          "First Carnatic War",
          "Second Carnatic War",
          "Third Carnatic War",
          "None of the above"
        ],
        "correctIndex": 1,
        "explanation": "The 1st (Austrian Succession) and 3rd (Seven Years' War) echoed European conflicts, whereas the 2nd started over succession in Hyderabad and Arcot.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "The First Carnatic War (1740–48) was the Indian extension of which European conflict?",
        "options": [
          "Seven Years' War",
          "Austrian War of Succession",
          "Crimean War",
          "Napoleonic Wars"
        ],
        "correctIndex": 1,
        "explanation": "The First Carnatic War broke out as an extension of the Austrian War of Succession in Europe and ended with the Treaty of Aix-la-Chapelle (1748).",
        "examTag": "BSSC Steno (2025)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/which-treaty-brought-an-end-to-the-first-carnatic--6b23db72f53ebf4355e20f0d"
      },
      {
        "question": "Who led the French army to victory in the Battle of Adyar / St. Thome (1746)?",
        "options": [
          "Count de Lally",
          "Captain Paradise",
          "La Bourdonnais",
          "Marquis de Bussy"
        ],
        "correctIndex": 1,
        "explanation": "A small disciplined French force under Captain Paradise defeated Anwaruddin's large army led by Mahfuz Khan on the banks of River Adyar.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who was the French Governor who captured Madras in 1746 with naval help from La Bourdonnais?",
        "options": [
          "Joseph François Dupleix",
          "Count de Lally",
          "Francois Martin",
          "Bussy"
        ],
        "correctIndex": 0,
        "explanation": "Dupleix was the French Governor-General at Pondicherry who captured Madras during the First Carnatic War before being recalled in 1754.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who carried out the daring capture and 50-day defence of Arcot in 1751?",
        "options": [
          "Stringer Lawrence",
          "Robert Clive",
          "Eyre Coote",
          "Warren Hastings"
        ],
        "correctIndex": 1,
        "explanation": "Robert Clive captured Arcot in 1751 and defended it for 50 days, breaking French dominance in the Second Carnatic War.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which European war triggered the Third Carnatic War (1758–63)?",
        "options": [
          "War of Spanish Succession",
          "Seven Years' War",
          "Franco-Prussian War",
          "Crimean War"
        ],
        "correctIndex": 1,
        "explanation": "When Britain and France clashed in Europe during the Seven Years' War (1756–63), the Third Carnatic War began in India.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Under the Treaty of Paris (1763), what restriction was placed on French factories in India?",
        "options": [
          "Total ban on Indian trade",
          "Forced expulsion from Pondicherry",
          "Returned as trading posts without fortifications or armies",
          "Merged with English factories"
        ],
        "correctIndex": 2,
        "explanation": "Pondicherry and Chandernagore were returned to France solely as unfortified trading settlements with no military power.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Whom did the French back for the Nawabship of Arcot during the Second Carnatic War?",
        "options": [
          "Muhammad Ali",
          "Anwaruddin",
          "Chanda Sahib",
          "Nasir Jung"
        ],
        "correctIndex": 2,
        "explanation": "French (Dupleix) backed Muzaffar Jung (Hyderabad) and Chanda Sahib (Arcot), while the English backed Nasir Jung and Anwaruddin/Muhammad Ali.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Arrange the following treaties in correct chronological order: 1. Paris  2. Aix-la-Chapelle  3. Pondicherry",
        "options": [
          "2 – 3 – 1",
          "1 – 2 – 3",
          "3 – 2 – 1",
          "2 – 1 – 3"
        ],
        "correctIndex": 0,
        "explanation": "Aix-la-Chapelle (1748) → Pondicherry (1754) → Paris (1763). Memory trick: A–P–P.",
        "examTag": "UPPSC PCS (2016)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/match-list-i-with-list-ii-and-select-the-correct--607a7699ca2102cd420221ee"
      },
      {
        "question": "Which was the main French headquarters on the Coromandel Coast of India?",
        "options": [
          "Madras",
          "Pondicherry",
          "Surat",
          "Calcutta"
        ],
        "correctIndex": 1,
        "explanation": "Pondicherry served as the chief French headquarters, whereas the British held three major ports — Calcutta, Bombay, and Madras.",
        "examTag": "Practice MCQ",
        "isPyq": false
      }
    ]
  },
  {
    "id": "ch-history-02",
    "moduleId": "mod-modern-history",
    "slug": "company-rule-bengal-plassey-buxar",
    "chapterNumber": 2,
    "title": "Company Rule in Bengal: Plassey, Buxar & Dual System (1757–1772)",
    "summary": "Siraj-ud-Daulah and the Battle of Plassey (1757), Mir Jafar, Mir Qasim's reforms at Munger, Battle of Buxar (1764), Treaty of Allahabad (1765), and Dual System of Bengal.",
    "readTimeMinutes": 7,
    "sortOrder": 20,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">1. Battle of Plassey (23 June 1757)</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>Immediate Causes:</strong> Misuse of duty-free passes (<em>dastaks</em>) by EIC servants · Fortification of Calcutta (Fort William) · <strong>Black Hole tragedy (1756)</strong></li>\n        <li>Nawab <strong>Siraj-ud-Daulah</strong> vs <mark>Robert Clive</mark> (River Bhagirathi, near Murshidabad)</li>\n        <li><strong>Conspiracy:</strong> Clive bribed <strong>Mir Jafar</strong> (Commander-in-Chief), <strong>Jagat Seth</strong> (banker), <strong>Rai Durlabh</strong> &amp; <strong>Omichand</strong></li>\n        <li>Loyal commanders <em>Mir Madan &amp; Mohan Lal</em> fought bravely &rarr; Siraj fled &amp; was killed</li>\n        <li><strong>Result:</strong> <mark class=\"hand-blue\">Mir Jafar</mark> became puppet Nawab · EIC got zamindari of <strong>24 Parganas</strong> &amp; ₹1.77 Cr</li>\n      </ul>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">Plassey vs Buxar!</span>\n      <strong>Plassey (1757):</strong> Political win via <em>conspiracy</em> (vs Siraj).<br />\n      <strong>Buxar (1764):</strong> True <em>military</em> win (vs 3 Indian rulers!).<br />\n      &#x2713; Plassey opened the door; <strong>Buxar locked it!</strong>\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">2. Mir Qasim (1760–1763) — The Reformist Nawab</h2>\n      <ul class=\"hand-list hand-check\">\n        <li>Son-in-law of Mir Jafar; signed <strong>Treaty of 1760</strong> with <strong>Vansittart</strong> (Gov. of Bengal)</li>\n        <li>Ceded <mark>Burdwan, Midnapore &amp; Chittagong</mark> to the East India Company</li>\n        <li>Shifted capital: <strong>Murshidabad &rarr; Munger (Bihar)</strong> to keep distance from Calcutta</li>\n        <li>Built modern gun/arms factory at Munger &amp; reorganised army</li>\n        <li><strong>Flashpoint:</strong> Abolished <em>all internal duties</em>, putting Indian traders on par with tax-exempt EIC &rarr; war in 1763; fled to Awadh &rarr; <strong>Mir Jafar</strong> restored</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval\">\n      <strong>Memory Trick: B – M – C</strong>\n      Districts ceded by Mir Qasim:<br />\n      <b>B</b>urdwan · <b>M</b>idnapore · <b>C</b>hittagong<br />\n      <small>(Remember: <b>B</b>engal <b>M</b>ade <b>C</b>ompany rich!)</small>\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">3. Battle of Buxar (22 October 1764)</h2>\n      <ul class=\"hand-list\">\n        <li><strong>British Commander:</strong> <mark class=\"hand-pink\">Major Hector Munro</mark></li>\n        <li><strong>Triple Alliance (defeated):</strong><br />\n          1. <strong>Mir Qasim</strong> (ousted Nawab of Bengal)<br />\n          2. <strong>Shuja-ud-Daulah</strong> (Nawab of Awadh)<br />\n          3. <strong>Shah Alam II</strong> (Mughal Emperor)</li>\n        <li><strong>Outcome:</strong> Decisive military victory — established EIC as the <strong>de facto master of Eastern India</strong></li>\n      </ul>\n    </div>\n    <table class=\"hand-table\">\n      <thead>\n        <tr>\n          <th>Treaty of Allahabad (Aug 1765)</th>\n          <th>Key Terms</th>\n        </tr>\n      </thead>\n      <tbody>\n        <tr><td><strong>With Shuja-ud-Daulah</strong><br /><em>(Awadh)</em></td><td>Surrendered <strong>Allahabad &amp; Kara</strong> · Paid ₹50 lakh war indemnity · Defensive alliance</td></tr>\n        <tr><td><strong>With Shah Alam II</strong><br /><em>(Mughal Emperor)</em></td><td>Granted <mark>Diwani of Bengal, Bihar &amp; Odisha</mark> · Got Allahabad &amp; Kara + <strong>₹26 lakh/yr pension</strong></td></tr>\n      </tbody>\n    </table>\n  </div>\n</div>\n\n[[visual:history-dual-system-flow]]\n\n<div class=\"hand-sheet\">\n  <h2 class=\"hand-sec\">4. Dual System of Bengal (1765–1772)</h2>\n  <div class=\"hand-row\">\n    <div>\n      <ul class=\"hand-list\">\n        <li>Started by <strong>Robert Clive (1765)</strong> right after the Treaty of Allahabad</li>\n        <li><strong>Diwani (Revenue &amp; civil justice):</strong> Controlled by <strong>EIC</strong> (via Indian Deputy Diwans — <em>Mohd. Reza Khan</em> in Bengal, <em>Raja Shitab Rai</em> in Bihar)</li>\n        <li><strong>Nizamat (Police &amp; criminal justice):</strong> Left to the <strong>Nawab</strong> (for ₹53 lakh/yr), but real control stayed with EIC</li>\n        <li><strong>Consequence:</strong> Terrible exploitation &rarr; <strong>Great Bengal Famine (1770)</strong> killed ~1/3 of Bengal's population</li>\n        <li><strong>Abolished:</strong> By <mark class=\"hand-green\">Warren Hastings in 1772</mark> (direct Company rule began)</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval-green\">\n      <strong>Succession Order Trick</strong>\n      <b>S – J – Q – J – N</b><br />\n      Siraj (1756–57) &rarr; Mir Jafar (57–60) &rarr; Mir Qasim (60–63) &rarr; Mir Jafar (63–65) &rarr; Najm-ud-Daulah (1765)\n    </div>\n  </div>\n\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>Plassey:</strong> 23 Jun 1757 (Clive vs Siraj)</div>\n      <div>&#x2713; <strong>Mir Qasim capital:</strong> Murshidabad &rarr; Munger</div>\n      <div>&#x2713; <strong>Buxar:</strong> 22 Oct 1764 (Hector Munro)</div>\n      <div>&#x2713; <strong>Allahabad (1765):</strong> Diwani of B-B-O</div>\n      <div>&#x2713; <strong>Pension to Emperor:</strong> ₹26 lakh/yr</div>\n      <div>&#x2713; <strong>Dual System ended:</strong> Hastings (1772)</div>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">5. Assertion–Reason Practice</h2>\n  <div class=\"hand-row\">\n    <div class=\"hand-mcq\">\n      <p><strong>A:</strong> The Battle of Buxar (1764) was militarily more decisive than the Battle of Plassey (1757).</p>\n      <p><strong>R:</strong> At Buxar, the British defeated the combined armies of Bengal, Awadh, and the Mughal Emperor in open combat rather than by conspiracy.</p>\n      <ul class=\"hand-list\">\n        <li>(a) Both A &amp; R true and R explains A</li>\n        <li>(b) Both true, R does not explain A</li>\n        <li>(c) A true, R false</li>\n        <li>(d) A false, R true</li>\n      </ul>\n      <span class=\"hand-ans\">Ans: (a)</span>\n    </div>\n    <div class=\"hand-oval-blue\">\n      <strong>Exam Trap Check!</strong>\n      Who led the British at <strong>Buxar (1764)</strong>? <strong>Hector Munro</strong> — NOT Robert Clive! Clive returned later in 1765 to sign the Treaty of Allahabad!\n    </div>\n  </div>\n</div>",
    "keyTakeaways": [
      "Battle of Plassey (23 June 1757) was won by Robert Clive via conspiracy with Mir Jafar, Jagat Seth, and Rai Durlabh — establishing British political foothold.",
      "Mir Qasim (1760–63) ceded Burdwan, Midnapore & Chittagong, shifted his capital to Munger, and abolished internal duties to put Indian traders on par with the EIC.",
      "Battle of Buxar (22 October 1764) — Hector Munro defeated the triple alliance of Mir Qasim, Shuja-ud-Daulah (Awadh), and Shah Alam II (Mughal Emperor).",
      "Treaty of Allahabad (1765) granted the EIC Diwani (revenue rights) of Bengal, Bihar & Odisha in return for ₹26 lakh annual pension to Shah Alam II.",
      "Robert Clive's Dual System (1765–72) gave the EIC 'power without responsibility' and the Nawab 'responsibility without power'; abolished by Warren Hastings in 1772."
    ],
    "quiz": [
      {
        "question": "Who commanded the British forces in the decisive Battle of Buxar (1764)?",
        "options": [
          "Robert Clive",
          "Major Hector Munro",
          "Warren Hastings",
          "Eyre Coote"
        ],
        "correctIndex": 1,
        "explanation": "Major Hector Munro led the British victory at Buxar (22 Oct 1764). Robert Clive returned later in 1765 to sign the Treaty of Allahabad.",
        "examTag": "Bihar STET (2025)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/in-battle-of-buxar-english-army-was-led-by--6ab112c384679883529cc5cf"
      },
      {
        "question": "On which date was the Battle of Plassey fought between Siraj-ud-Daulah and Robert Clive?",
        "options": [
          "23 June 1757",
          "22 October 1764",
          "22 January 1760",
          "12 August 1765"
        ],
        "correctIndex": 0,
        "explanation": "The Battle of Plassey took place on 23 June 1757 on the banks of River Bhagirathi in Bengal.",
        "examTag": "SSC MTS (2019)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/battle-of-plassey-was-fought-between-________--5e0dd66c2289fa0cfe73af88"
      },
      {
        "question": "To which city did Mir Qasim shift his capital from Murshidabad to stay away from Calcutta?",
        "options": [
          "Patna",
          "Buxar",
          "Munger",
          "Chittagong"
        ],
        "correctIndex": 2,
        "explanation": "Mir Qasim shifted his capital from Murshidabad to Munger (Bihar) and set up a modern arms factory there.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who abolished the Dual System of Bengal in 1772?",
        "options": [
          "Robert Clive",
          "Warren Hastings",
          "Lord Cornwallis",
          "Vansittart"
        ],
        "correctIndex": 1,
        "explanation": "Introduced by Robert Clive in 1765 after the Treaty of Allahabad, the Dual System was abolished by Warren Hastings in 1772.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Under the Treaty of Allahabad (1765), the Mughal Emperor Shah Alam II granted Diwani rights of which provinces to the EIC?",
        "options": [
          "Bengal, Assam & Bihar",
          "Bengal, Bihar & Odisha",
          "Awadh, Bengal & Delhi",
          "Madras, Bengal & Bombay"
        ],
        "correctIndex": 1,
        "explanation": "Shah Alam II granted the Diwani (revenue rights) of Bengal, Bihar, and Odisha in exchange for Allahabad, Kara, and ₹26 lakh annual pension.",
        "examTag": "CDS-II (2026)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/consider-the-following-statements-about-the-treaty--6aab9293d10b627c1ce08c7a"
      },
      {
        "question": "Which trio of Indian rulers fought against the British in the Battle of Buxar (1764)?",
        "options": [
          "Siraj-ud-Daulah, Mir Jafar & Tipu",
          "Mir Qasim, Shuja-ud-Daulah & Shah Alam II",
          "Mir Jafar, Nana Phadnavis & Hyder Ali",
          "Alivardi Khan, Siraj & Shuja"
        ],
        "correctIndex": 1,
        "explanation": "Buxar pitted Hector Munro against the triple alliance of Mir Qasim (Bengal), Shuja-ud-Daulah (Awadh), and Shah Alam II (Mughal Emperor).",
        "examTag": "SSC CPO (2022)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/the-battle-of-buxar-was-fought-between-the-forces--6376bd5acd2462edfe8a8115"
      },
      {
        "question": "Which Commander-in-Chief betrayed Nawab Siraj-ud-Daulah during the Battle of Plassey (1757)?",
        "options": [
          "Mir Qasim",
          "Mir Jafar",
          "Mir Madan",
          "Mohan Lal"
        ],
        "correctIndex": 1,
        "explanation": "Mir Jafar stayed inactive during the battle after striking a secret deal with Robert Clive and became puppet Nawab of Bengal afterward.",
        "examTag": "SSC CPO (2020)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/one-of-the-main-reasons-for-the-defeat-of-nawab-si--5fe6ce6e2500bdaafa737ef2"
      },
      {
        "question": "Which three districts did Mir Qasim cede to the East India Company under the Treaty of 1760?",
        "options": [
          "Burdwan, Midnapore & Chittagong",
          "Dhaka, Sylhet & Patna",
          "Hooghly, Nadia & Malda",
          "24 Parganas, Howrah & Gaya"
        ],
        "correctIndex": 0,
        "explanation": "Trick (B–M–C): Burdwan, Midnapore, and Chittagong were ceded by Mir Qasim to Governor Vansittart in 1760.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "How much annual pension did the EIC agree to pay Mughal Emperor Shah Alam II under the Treaty of Allahabad (1765)?",
        "options": [
          "₹10 lakh",
          "₹26 lakh",
          "₹50 lakh",
          "₹53 lakh"
        ],
        "correctIndex": 1,
        "explanation": "Shah Alam II received ₹26 lakh annually for Diwani rights; Shuja-ud-Daulah of Awadh paid ₹50 lakh as war indemnity.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which devastating disaster struck Bengal in 1770 during the Dual System of Government?",
        "options": [
          "Calcutta Cyclone",
          "Great Bengal Famine",
          "Santhal Rebellion",
          "Sannyasi Revolt"
        ],
        "correctIndex": 1,
        "explanation": "Severe revenue extraction under Clive's Dual System aggravated the Great Bengal Famine of 1770, killing roughly one-third of Bengal's population.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "What does 'Diwani' mean in the Dual System of Bengal (1765–72)?",
        "options": [
          "Criminal justice & police",
          "Military defence",
          "Revenue collection & civil justice",
          "Foreign affairs"
        ],
        "correctIndex": 2,
        "explanation": "Diwani meant revenue collection & civil justice (held by EIC); Nizamat meant police & criminal justice (left nominally to the Nawab).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Arrange the following in chronological order: 1. Treaty of Allahabad  2. Battle of Plassey  3. Battle of Buxar",
        "options": [
          "2 – 3 – 1",
          "1 – 2 – 3",
          "3 – 2 – 1",
          "2 – 1 – 3"
        ],
        "correctIndex": 0,
        "explanation": "Plassey (1757) → Buxar (1764) → Treaty of Allahabad (1765).",
        "examTag": "RRB NTPC CBT-I (2026)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/which-battle-is-regarded-as-the-turning-point-that--69d4d2fd72e8d65848e55e46"
      }
    ]
  },
  {
    "id": "ch-history-03",
    "moduleId": "mod-modern-history",
    "slug": "anglo-mysore-and-anglo-maratha-wars",
    "chapterNumber": 3,
    "title": "Anglo-Mysore & Anglo-Maratha Wars",
    "summary": "All 4 Anglo-Mysore Wars (Hyder Ali & Tipu Sultan), all 3 Anglo-Maratha Wars (Salbai, Bassein, Pindari War), treaties, and why Indian powers fell.",
    "readTimeMinutes": 7,
    "sortOrder": 30,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <h2 class=\"hand-sec\">1. Four Anglo-Mysore Wars (1767–1799)</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>War</th>\n        <th>Years</th>\n        <th>Rulers / Governor</th>\n        <th>Ending Treaty &amp; Result</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>1st War</strong></td><td>1767–69</td><td>Hyder Ali vs EIC + Nizam + Marathas</td><td><mark>Treaty of Madras (1769)</mark> — Hyder reached Madras; defensive alliance</td></tr>\n      <tr><td><strong>2nd War</strong></td><td>1780–84</td><td>Hyder Ali (died 1782) &amp; Tipu vs <strong>Warren Hastings</strong></td><td><mark class=\"hand-blue\">Treaty of Mangalore (1784)</mark> — mutual restitution of territories</td></tr>\n      <tr><td><strong>3rd War</strong></td><td>1790–92</td><td>Tipu Sultan vs <strong>Lord Cornwallis</strong> + Marathas + Nizam</td><td><mark class=\"hand-green\">Treaty of Seringapatam (1792)</mark> — Tipu lost <strong>half his kingdom</strong> + ₹3 Cr</td></tr>\n      <tr><td><strong>4th War</strong></td><td>1799</td><td>Tipu Sultan vs <strong>Lord Wellesley</strong></td><td><strong>No treaty</strong> — Tipu killed (4 May 1799); Wodeyars restored under SA</td></tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-row\">\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">Tipu Sultan Highlights</span>\n      &#x2713; Called <em>&ldquo;Tiger of Mysore&rdquo;</em><br />\n      &#x2713; Planted <strong>Tree of Liberty</strong> at Seringapatam<br />\n      &#x2713; Member of <strong>Jacobin Club</strong> (France)<br />\n      &#x2713; Embassies to France, Turkey, Iran<br />\n      &#x2713; Pioneered <strong>iron-cased rockets</strong>\n    </div>\n    <div class=\"hand-oval\">\n      <strong>Memory Trick: Mysore Wars</strong>\n      <b>M – M – S – Dead</b><br />\n      1769: <b>M</b>adras<br />\n      1784: <b>M</b>angalore<br />\n      1792: <b>S</b>eringapatam<br />\n      1799: Tipu killed (Wellesley)\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">2. Three Anglo-Maratha Wars (1775–1818)</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>War</th>\n        <th>Years</th>\n        <th>Trigger &amp; Key Events</th>\n        <th>Treaty &amp; Impact</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>1st War</strong></td><td>1775–82</td><td>Succession fight: <em>Raghunath Rao</em> signed <strong>Treaty of Surat (1775)</strong> with Bombay</td><td><strong>Treaty of Salbai (1782)</strong> — <strong>20 years of peace</strong>; Madhavrao II kept Peshwa</td></tr>\n      <tr><td><strong>2nd War</strong></td><td>1803–05</td><td>Peshwa <strong>Baji Rao II</strong> signed <mark>Treaty of Bassein (1802)</mark> accepting Subsidiary Alliance (<em>Wellesley</em>)</td><td>Defeated Scindia, Bhonsle &amp; Holkar — separate treaties broke Confederacy unity</td></tr>\n      <tr><td><strong>3rd War</strong><br /><em>(Pindari War)</em></td><td>1817–18</td><td><strong>Lord Hastings</strong> crushed Pindaris &amp; rebellious Maratha chiefs</td><td><mark class=\"hand-pink\">Peshwaship abolished!</mark> Baji Rao II sent to <strong>Bithoor</strong>; <strong>Satara</strong> given to Pratap Singh</td></tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">3. Why the Marathas Lost (4 Root Causes)</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>Weak economic base:</strong> Over-reliance on <em>chauth</em>, <em>sardeshmukhi</em> &amp; raids instead of stable industry</li>\n        <li><strong>Internal infighting:</strong> Scindia, Holkar, Bhonsle &amp; Gaekwad fought each other after Nana Phadnavis's death</li>\n        <li><strong>Poor leadership:</strong> Peshwa Baji Rao II lacked vision &amp; signed away sovereignty at Bassein</li>\n        <li><strong>Military gap:</strong> Clung to guerrilla tactics instead of modern artillery &amp; disciplined infantry</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval-green\">\n      <strong>Order Trick: S – B – P</strong>\n      <b>S</b>albai (1782) &rarr; <b>B</b>assein (1802) &rarr; <b>P</b>eshwa ended (1818)<br />\n      <small>Note: Panipat III (1761) vs Ahmad Shah Abdali weakened them earlier!</small>\n    </div>\n  </div>\n</div>\n\n[[visual:history-map-expansion]]\n\n<div class=\"hand-sheet\">\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>Mysore treaties:</strong> M – M – S – Dead</div>\n      <div>&#x2713; <strong>20 yrs peace:</strong> Treaty of Salbai (1782)</div>\n      <div>&#x2713; <strong>Bassein (1802):</strong> Baji Rao II + SA</div>\n      <div>&#x2713; <strong>Pindari War:</strong> 3rd Maratha (1817–18)</div>\n      <div>&#x2713; <strong>Satara given to:</strong> Pratap Singh</div>\n      <div>&#x2713; <strong>GG in 1818:</strong> Lord Hastings</div>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">4. Assertion–Reason Practice</h2>\n  <div class=\"hand-row\">\n    <div class=\"hand-mcq\">\n      <p><strong>A:</strong> The Third Anglo-Maratha War (1817–18) is also known as the Pindari War.</p>\n      <p><strong>R:</strong> It ended with the abolition of the Peshwaship and creation of the Kingdom of Satara for a descendant of Shivaji.</p>\n      <ul class=\"hand-list\">\n        <li>(a) Both A &amp; R true and R explains A</li>\n        <li>(b) Both true, R does not explain A</li>\n        <li>(c) A true, R false</li>\n        <li>(d) A false, R true</li>\n      </ul>\n      <span class=\"hand-ans\">Ans: (b)</span>\n    </div>\n    <div class=\"hand-oval-blue\">\n      <strong>Exam Trap Check!</strong>\n      Don't confuse <strong>Treaty of Surat (1775)</strong> with <strong>Treaty of Salbai (1782)</strong> — Surat <em>started</em> the 1st War, Salbai <em>ended</em> it!\n    </div>\n  </div>\n</div>",
    "keyTakeaways": [
      "Four Anglo-Mysore Wars (1767–99) treaty trick: Madras (1769) → Mangalore (1784) → Seringapatam (1792) → Tipu killed at Seringapatam (1799).",
      "Tipu Sultan planted the 'Tree of Liberty' at Seringapatam, joined the Jacobin Club, and pioneered iron-cased Mysorean rockets.",
      "Three Anglo-Maratha Wars (1775–1818): Salbai (1782) gave 20 years of peace; Bassein (1802) placed Peshwa Baji Rao II under Subsidiary Alliance; 3rd War (1817–18, Pindari War) abolished Peshwaship.",
      "After the 3rd Maratha War (1818), the Kingdom of Satara was carved out for Pratap Singh (descendant of Chhatrapati Shivaji)."
    ],
    "quiz": [
      {
        "question": "Which treaty ended the Third Anglo-Mysore War (1790–92) and forced Tipu Sultan to cede half his kingdom?",
        "options": [
          "Treaty of Madras",
          "Treaty of Mangalore",
          "Treaty of Seringapatam",
          "Treaty of Salbai"
        ],
        "correctIndex": 2,
        "explanation": "Mysore treaty trick (M–M–S–Dead): Madras (1769), Mangalore (1784), Seringapatam (1792), Tipu killed (1799).",
        "examTag": "Karnataka Police (2020)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/treaty-of-seringapatamwas-signed-at-the-end--60bdc40faa802b1679e81bbe"
      },
      {
        "question": "Which treaty gave the British 20 years of peace with the Marathas after the First Anglo-Maratha War?",
        "options": [
          "Treaty of Surat (1775)",
          "Treaty of Salbai (1782)",
          "Treaty of Bassein (1802)",
          "Treaty of Poona (1817)"
        ],
        "correctIndex": 1,
        "explanation": "The Treaty of Salbai (1782) ended the First Anglo-Maratha War and secured 20 years of peace between the EIC and the Marathas.",
        "examTag": "SSC MTS (2025)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/in-which-year-was-the-treaty-of-salbai-signed-betw--6afc36cf6e0469ab26da39ec"
      },
      {
        "question": "Which war is also known as the 'Pindari War' and resulted in abolishing the Peshwaship?",
        "options": [
          "First Anglo-Maratha War",
          "Second Anglo-Maratha War",
          "Third Anglo-Maratha War",
          "Fourth Anglo-Mysore War"
        ],
        "correctIndex": 2,
        "explanation": "The Third Anglo-Maratha War (1817–18) under Lord Hastings crushed the Pindaris, abolished Peshwaship, and carved out Satara for Pratap Singh.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which treaty ended the Second Anglo-Mysore War (1780–84) on equal terms?",
        "options": [
          "Treaty of Madras (1769)",
          "Treaty of Mangalore (1784)",
          "Treaty of Seringapatam (1792)",
          "Treaty of Bassein (1802)"
        ],
        "correctIndex": 1,
        "explanation": "After Hyder Ali's death (1782), Tipu Sultan concluded the Treaty of Mangalore (1784) with mutual restitution of territories.",
        "examTag": "SSC CGL (2019)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/tipu-sultan-and-british-east-india-company-signed--5d4eb885fdb8bb5073d6b8a4"
      },
      {
        "question": "Who was the British Governor-General during the Fourth Anglo-Mysore War (1799) in which Tipu Sultan died?",
        "options": [
          "Warren Hastings",
          "Lord Cornwallis",
          "Lord Wellesley",
          "Lord Hastings"
        ],
        "correctIndex": 2,
        "explanation": "Lord Wellesley defeated Tipu Sultan on 4 May 1799 at Seringapatam and restored the Wodeyar dynasty under Subsidiary Alliance.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which Maratha Peshwa signed the Treaty of Bassein (1802) accepting the Subsidiary Alliance?",
        "options": [
          "Madhavrao I",
          "Madhavrao II",
          "Baji Rao II",
          "Nana Saheb"
        ],
        "correctIndex": 2,
        "explanation": "Peshwa Baji Rao II signed the Treaty of Bassein (31 Dec 1802) with Lord Wellesley, triggering the Second Anglo-Maratha War.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which Mysore ruler planted the 'Tree of Liberty' at Seringapatam and became a member of the Jacobin Club?",
        "options": [
          "Hyder Ali",
          "Tipu Sultan",
          "Krishnaraja Wodeyar",
          "Nizam Ali"
        ],
        "correctIndex": 1,
        "explanation": "Tipu Sultan embraced French Revolutionary ideals, planted the Tree of Liberty, and pioneered iron-cased Mysorean rockets.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "The First Anglo-Mysore War (1767–69) concluded with which treaty?",
        "options": [
          "Treaty of Madras (1769)",
          "Treaty of Mangalore (1784)",
          "Treaty of Surat (1775)",
          "Treaty of Aix-la-Chapelle (1748)"
        ],
        "correctIndex": 0,
        "explanation": "Hyder Ali reached the gates of Madras, forcing the British to sign the defensive Treaty of Madras in April 1769.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who negotiated the Treaty of Salbai (1782) on behalf of the Marathas?",
        "options": [
          "Baji Rao II",
          "Mahadji Scindia",
          "Raghunath Rao",
          "Malhar Rao Holkar"
        ],
        "correctIndex": 1,
        "explanation": "Mahadji Scindia mediated the Treaty of Salbai (1782) between the Maratha Empire and Warren Hastings.",
        "examTag": "UPSSSC VDO (2023)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/the-treaty-of-seringpatam-was-signed-between-tipu--65f983e4eaf4d46cf0c39130"
      },
      {
        "question": "Where was Peshwa Baji Rao II pensioned off after the Third Anglo-Maratha War (1818)?",
        "options": [
          "Satara",
          "Bithoor (near Kanpur)",
          "Nagpur",
          "Jhansi"
        ],
        "correctIndex": 1,
        "explanation": "After abolishing Peshwaship in 1818, the British sent Baji Rao II to Bithoor on an annual pension.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "After 1818, the small Kingdom of Satara was carved out for which descendant of Chhatrapati Shivaji?",
        "options": [
          "Shahu II",
          "Pratap Singh",
          "Madhavrao II",
          "Nana Phadnavis"
        ],
        "correctIndex": 1,
        "explanation": "The British carved out Satara from the Peshwa's lands and handed it to Pratap Singh, a descendant of Shivaji.",
        "examTag": "Delhi Police HC (2022)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/the-treaty-of-srirangapatnam-was-signed-in-1792-be--63663f1c4165102d523d8f58"
      },
      {
        "question": "Which treaty started the First Anglo-Maratha War in 1775?",
        "options": [
          "Treaty of Salbai",
          "Treaty of Surat",
          "Treaty of Bassein",
          "Treaty of Deogaon"
        ],
        "correctIndex": 1,
        "explanation": "Raghunath Rao signed the Treaty of Surat (1775) with the Bombay Council, sparking the First Anglo-Maratha War; Salbai (1782) ended it.",
        "examTag": "Practice MCQ",
        "isPyq": false
      }
    ]
  },
  {
    "id": "ch-history-04",
    "moduleId": "mod-modern-history",
    "slug": "constitutional-acts-and-expansion-1773-1856",
    "chapterNumber": 4,
    "title": "Constitutional Acts & Expansion (1773–1856)",
    "summary": "Regulating Act 1773, Pitt's India Act 1784, Wellesley's Subsidiary Alliance, Charter Acts (1813, 1833, 1853), Lord Dalhousie's Doctrine of Lapse & reforms, and Wood's Despatch (1854).",
    "readTimeMinutes": 8,
    "sortOrder": 40,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <h2 class=\"hand-sec\">1. Key Company Acts (1773–1853) — Master Matrix</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Act</th>\n        <th>GG / Key Figure</th>\n        <th>High-Yield Provisions</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Regulating Act, 1773</strong></td><td>Warren Hastings</td><td>1st GG Bengal; SC at Calcutta (1774, CJ <strong>Elijah Impey</strong> + 3); banned private trade &amp; gifts</td></tr>\n      <tr><td><strong>Pitt's India Act, 1784</strong></td><td>William Pitt</td><td><strong>Double Govt:</strong> Court of Directors (commercial) + Board of Control (political); &ldquo;British possessions&rdquo;</td></tr>\n      <tr><td><strong>Charter Act, 1813</strong></td><td>Lord Minto I</td><td><mark>₹1 lakh/yr</mark> education; Christian missionaries allowed; monopoly ended <em>(except tea &amp; China trade)</em></td></tr>\n      <tr><td><strong>Charter Act, 1833</strong></td><td>William Bentinck</td><td>1st GG of India; <strong>all trade ended</strong>; 4th <strong>Law Member</strong> (<em>Macaulay</em>); Law Commission; centralisation peak</td></tr>\n      <tr><td><strong>Charter Act, 1853</strong></td><td>Lord Dalhousie</td><td>Leg. &amp; Exec. split; <strong>6 Leg. Councillors</strong> (4 local); <strong>open ICS exam</strong> (Macaulay Comm. 1854); no 20-yr renewal</td></tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">2. Lord Wellesley (1798–1805) — &ldquo;Bengal Tiger&rdquo;</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li>Goal: Turn <em>&ldquo;British Empire in India&rdquo;</em> into <strong>&ldquo;British Empire of India&rdquo;</strong></li>\n        <li><strong>Subsidiary Alliance:</strong> Indian ruler accepted British troops, paid subsidy (or ceded territory), hosted British <strong>Resident</strong>, &amp; gave up foreign policy</li>\n        <li><strong>Order Trick (H–M–T–A–P):</strong> <mark>Hyderabad (1798, 1st)</mark> &rarr; Mysore (1799) &rarr; Tanjore (1799) &rarr; Awadh (1801) &rarr; Peshwa (1802)</li>\n        <li>Opened <strong>Fort William College (1800)</strong> at Calcutta to train civil servants (closed 1802)</li>\n        <li>Major events: 4th Mysore War (1799), 2nd Maratha War (1803–05), Treaty of Bassein (1802)</li>\n      </ul>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">Note on 1833 Law Member!</span>\n      Charter Act 1833 added the <strong>4th (Law) Member</strong> (<em>Lord Macaulay</em>) for legislative work.<br />\n      Charter Act <strong>1853</strong> gave him <strong>full voting rights</strong> on the Council!\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">3. Lord Dalhousie (1848–1856) — &ldquo;Maker of Modern India&rdquo;</h2>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Youngest Governor-General</strong> ever (assumed office at age <strong>36</strong>)</li>\n        <li><mark class=\"hand-pink\">Doctrine of Lapse:</mark> Adopted heirs barred from throne without British approval<br />\n          Order: <strong>Satara (1848, 1st)</strong> &rarr; Jaitpur &amp; Sambalpur (1849) &rarr; Baghat (1850) &rarr; Udaipur (1852) &rarr; Jhansi (1853) &rarr; Nagpur (1854)</li>\n        <li><strong>Awadh (1856):</strong> Annexed on ground of <strong>alleged misgovernance</strong> (NOT Lapse!)</li>\n        <li><strong>Railways (1853):</strong> Bombay to Thane (34 km) · <strong>Telegraph</strong> (Calcutta–Agra) · <strong>Post Office Act (1854)</strong> · <strong>PWD</strong></li>\n        <li><strong>Widow Remarriage Act (1856)</strong> drafted · <strong>2nd Anglo-Sikh War (1848–49)</strong> annexed Punjab</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval-green\">\n      <strong>Wood's Despatch (1854)</strong>\n      <em>&ldquo;Magna Carta of English Education&rdquo;</em><br />\n      &#x2713; Vernacular primary schools<br />\n      &#x2713; Anglo-vernacular high schools<br />\n      &#x2713; Universities: <strong>Cal, Bom, Mad (1857)</strong><br />\n      &#x2713; Grants-in-aid &amp; female education\n    </div>\n  </div>\n</div>\n\n[[visual:history-timeline-1740-1856]]\n\n<div class=\"hand-sheet\">\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>1813 Act:</strong> ₹1L edu; tea+China kept</div>\n      <div>&#x2713; <strong>1833 Act:</strong> 1st Law Member (Macaulay)</div>\n      <div>&#x2713; <strong>1st SA state:</strong> Hyderabad (1798)</div>\n      <div>&#x2713; <strong>1st Lapse:</strong> Satara (1848)</div>\n      <div>&#x2713; <strong>Awadh (1856):</strong> Misgovernance</div>\n      <div>&#x2713; <strong>Wood's (1854):</strong> Magna Carta of Edu</div>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">4. Assertion–Reason Practice</h2>\n  <div class=\"hand-row\">\n    <div class=\"hand-mcq\">\n      <p><strong>A:</strong> Awadh was annexed by Lord Dalhousie in 1856 under the Doctrine of Lapse.</p>\n      <p><strong>R:</strong> Dalhousie annexed Awadh alleging chronic misgovernance by Nawab Wajid Ali Shah.</p>\n      <ul class=\"hand-list\">\n        <li>(a) Both A &amp; R true and R explains A</li>\n        <li>(b) Both true, R does not explain A</li>\n        <li>(c) A true, R false</li>\n        <li>(d) A false, R true</li>\n      </ul>\n      <span class=\"hand-ans\">Ans: (d)</span>\n    </div>\n    <div class=\"hand-oval-blue\">\n      <strong>Exam Trap Check!</strong>\n      Remember: <strong>Satara (1848)</strong> was <em>first</em> under Lapse; <strong>Awadh (1856)</strong> was annexed for <em>misgovernance</em>, NOT Lapse!\n    </div>\n  </div>\n</div>",
    "keyTakeaways": [
      "Regulating Act 1773 made Warren Hastings the 1st GG of Bengal and set up SC at Calcutta (1774, CJ Sir Elijah Impey); Pitt's Act 1784 created Double Government.",
      "Lord Wellesley (1798–1805, 'Bengal Tiger') introduced Subsidiary Alliance (1st state: Hyderabad, 1798) and founded Fort William College (1800).",
      "Charter Act 1813 gave ₹1 lakh/yr for education, allowed Christian missionaries, and ended EIC monopoly except tea & China trade; Charter Act 1833 made Bentinck 1st GG of India and ended all EIC trade.",
      "Charter Act 1853 separated legislative/executive functions, added 6 Legislative Councillors (4 local), and opened ICS to competitive exams.",
      "Lord Dalhousie (1848–56, youngest GG at 36) brought Doctrine of Lapse (Satara 1st, 1848; Awadh 1856 on misgovernance), Railways (1853), Telegraph, Postal system, and Wood's Despatch (1854)."
    ],
    "quiz": [
      {
        "question": "Which Indian state was the FIRST to accept Lord Wellesley's Subsidiary Alliance (1798)?",
        "options": [
          "Mysore",
          "Awadh",
          "Hyderabad",
          "Tanjore"
        ],
        "correctIndex": 2,
        "explanation": "Subsidiary Alliance order (H–M–T–A–P): Hyderabad (1798) was first, followed by Mysore (1799), Tanjore (1799), Awadh (1801), and Peshwa (1802).",
        "examTag": "DSSSB Asst. Supt. (2026)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/the-subsidiary-alliance-was-introduced-by--6a7c71017b7e9580287ecd01"
      },
      {
        "question": "Awadh (1856) was annexed by Lord Dalhousie on what official ground?",
        "options": [
          "Doctrine of Lapse",
          "Subsidiary Alliance breach",
          "Alleged misgovernance",
          "War defeat"
        ],
        "correctIndex": 2,
        "explanation": "Satara (1848) was first under Doctrine of Lapse, whereas Awadh (1856) was annexed citing alleged misgovernance.",
        "examTag": "P&H HC Clerk (2026)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/what-was-the-principal-objective-of-the-doctrine-o--6aa8fdc490cb8dc534f2f374"
      },
      {
        "question": "Which document is known as the 'Magna Carta of English Education in India'?",
        "options": [
          "Charter Act 1813",
          "Macaulay's Minute 1835",
          "Wood's Despatch 1854",
          "Hunter Commission 1882"
        ],
        "correctIndex": 2,
        "explanation": "Wood's Despatch (1854) outlined the complete education hierarchy from vernacular primary schools to universities at Calcutta, Bombay & Madras (1857).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which princely state was the FIRST to be annexed under Lord Dalhousie's Doctrine of Lapse (1848)?",
        "options": [
          "Jhansi",
          "Satara",
          "Nagpur",
          "Sambalpur"
        ],
        "correctIndex": 1,
        "explanation": "Doctrine of Lapse order: Satara (1848, 1st) → Jaitpur & Sambalpur (1849) → Baghat (1850) → Udaipur (1852) → Jhansi (1853) → Nagpur (1854).",
        "examTag": "DSSSB PGT (2025)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/the-doctrine-of-lapse-leading-to-the-e--68d27b85854229a7c7a8e4e5"
      },
      {
        "question": "Which Charter Act ended the East India Company's trade monopoly in India EXCEPT for tea and trade with China?",
        "options": [
          "Charter Act 1793",
          "Charter Act 1813",
          "Charter Act 1833",
          "Charter Act 1853"
        ],
        "correctIndex": 1,
        "explanation": "Charter Act 1813 ended monopoly except tea & China trade, allowed Christian missionaries, and allocated ₹1 lakh annually for education.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who became the first Governor-General of India under the Charter Act of 1833?",
        "options": [
          "Warren Hastings",
          "Lord Cornwallis",
          "Lord William Bentinck",
          "Lord Dalhousie"
        ],
        "correctIndex": 2,
        "explanation": "Charter Act 1833 converted the Governor-General of Bengal into the Governor-General of India — Lord William Bentinck was the first.",
        "examTag": "UPSC Prelims (2023)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/by-which-one-of-the-following-acts-was-the-governo--647309384d164ca5e2edd254"
      },
      {
        "question": "Which Act introduced open competitive examination for the Indian Civil Service (ICS)?",
        "options": [
          "Charter Act 1813",
          "Charter Act 1833",
          "Charter Act 1853",
          "Government of India Act 1858"
        ],
        "correctIndex": 2,
        "explanation": "Charter Act 1853 opened ICS recruitment to competitive exams, leading to the Macaulay Committee (1854).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who was the first Chief Justice of the Supreme Court established at Calcutta in 1774?",
        "options": [
          "Sir Elijah Impey",
          "Lord Macaulay",
          "John Shore",
          "William Jones"
        ],
        "correctIndex": 0,
        "explanation": "Under the Regulating Act 1773, the Supreme Court was set up at Calcutta (1774) with Sir Elijah Impey as Chief Justice plus 3 judges.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "In 1853, India's first passenger railway line ran between which two stations?",
        "options": [
          "Calcutta and Raniganj",
          "Bombay and Thane",
          "Madras and Arakkonam",
          "Delhi and Agra"
        ],
        "correctIndex": 1,
        "explanation": "Under Lord Dalhousie, India's first passenger train ran 34 km from Bombay (Bori Bunder) to Thane on 16 April 1853.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which Governor-General called himself the 'Bengal Tiger' and founded Fort William College (1800)?",
        "options": [
          "Lord Cornwallis",
          "Lord Wellesley",
          "Lord Dalhousie",
          "Lord Hastings"
        ],
        "correctIndex": 1,
        "explanation": "Lord Wellesley (1798–1805) championed the Subsidiary Alliance and opened Fort William College at Calcutta in 1800.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which Act established the 'Double Government' of Court of Directors and Board of Control?",
        "options": [
          "Regulating Act 1773",
          "Pitt's India Act 1784",
          "Charter Act 1813",
          "Charter Act 1853"
        ],
        "correctIndex": 1,
        "explanation": "Pitt's India Act 1784 separated commercial (Court of Directors) and political (Board of Control) affairs.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who was the first Law Member added to the Governor-General's Executive Council under the Charter Act of 1833?",
        "options": [
          "Lord Macaulay",
          "Charles Wood",
          "Sir Elijah Impey",
          "Thomas Munro"
        ],
        "correctIndex": 0,
        "explanation": "Lord Macaulay became the 4th (Law) Member in 1833 and headed the first Law Commission.",
        "examTag": "Practice MCQ",
        "isPyq": false
      }
    ]
  },
  {
    "id": "ch-history-05",
    "moduleId": "mod-modern-history",
    "slug": "british-policies-princely-states-land-revenue",
    "chapterNumber": 5,
    "title": "British Policies: Princely States & Land Revenue Systems",
    "summary": "The 5 stages of British policy toward Princely States (1740–1947) and a complete comparison of Zamindari (Permanent Settlement / Sunset Law), Ryotwari, and Mahalwari systems.",
    "readTimeMinutes": 7,
    "sortOrder": 50,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <h2 class=\"hand-sec\">1. Five Stages of Policy Toward Princely States</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Stage</th>\n        <th>Period</th>\n        <th>Key Feature &amp; Architect</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>1. Struggle for Equality</strong></td><td>1740–1765</td><td>EIC behaved as an equal rival trading company alongside Indian powers</td></tr>\n      <tr><td><strong>2. Policy of Ring Fence</strong></td><td>1765–1813</td><td><strong>Warren Hastings</strong> created buffer states (Awadh) to defend EIC borders</td></tr>\n      <tr><td><strong>3. Subordinate Isolation</strong></td><td>1813–1857</td><td>Paramountcy asserted; external affairs surrendered; <em>Doctrine of Lapse</em> peak</td></tr>\n      <tr><td><strong>4. Subordinate Union</strong></td><td>1857–1935</td><td>Crown rewarded loyal princes (no more annexations); <em>Chamber of Princes (1921)</em>; <em>Butler Comm. (1927)</em></td></tr>\n      <tr><td><strong>5. Equal Federation</strong></td><td>1935–1947</td><td>Proposed by <strong>GoI Act 1935</strong> (optional federation — <em>never implemented</em>)</td></tr>\n    </tbody>\n  </table>\n</div>\n\n[[visual:history-princely-states-stages]]\n\n<div class=\"hand-sheet\">\n  <h2 class=\"hand-sec\">2. Quick Comparison Table: 3 Land Revenue Systems</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Feature</th>\n        <th>Permanent / Zamindari</th>\n        <th>Ryotwari</th>\n        <th>Mahalwari</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Year &amp; Founder</strong></td><td><strong>1793</strong> — Lord Cornwallis (<em>John Shore</em> planned)</td><td><strong>1820</strong> — Thomas Munro &amp; Capt. Read</td><td><strong>1822 / 1833</strong> — Holt Mackenzie &amp; Bentinck</td></tr>\n      <tr><td><strong>Area Share</strong></td><td><mark class=\"hand-pink\">~19%</mark></td><td><mark class=\"hand-blue\">~51% (Largest!)</mark></td><td><mark>~30%</mark></td></tr>\n      <tr><td><strong>Who Paid Tax?</strong></td><td><strong>Zamindar</strong> (hereditary owner)</td><td><strong>Ryot</strong> (peasant directly)</td><td><strong>Lambardar</strong> (village headman)</td></tr>\n      <tr><td><strong>Regions</strong></td><td>Bengal, Bihar, Odisha, Varanasi, N. Carnatic</td><td>Madras, Bombay, Assam, Coorg, Berar</td><td>Gangetic Valley, NW Provinces, Central India, Punjab</td></tr>\n      <tr><td><strong>Key Rule / Flaw</strong></td><td><strong>10/11 EIC, 1/11 Zamindar</strong>; <mark>Sunset Law</mark> (auction if unpaid by sunset!)</td><td>Reassessed periodically (20–30 yrs); very high rates crushed peasants</td><td><em>&ldquo;Mahal&rdquo;</em> = estate/village; individual farming, <strong>collective payment</strong></td></tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">3. Drawbacks &amp; Economic Impact</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>Zamindari flaws:</strong> Zamindar's demand from peasants was <em>never capped</em> · Absentee landlordism · Tax higher than in England!</li>\n        <li><strong>De-industrialisation:</strong> One-way free trade ruined Indian handlooms &amp; handicrafts</li>\n        <li><strong>Commercialisation:</strong> Forced shift to cash crops (indigo, cotton, opium) &rarr; frequent famines</li>\n        <li><strong>Drain of Wealth:</strong> Exposed by <strong>Dadabhai Naoroji</strong> (<em>Poverty &amp; Un-British Rule in India</em>) &amp; <strong>R. C. Dutt</strong> (<em>Economic History of India</em>)</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval\">\n      <strong>Memory Trick: Z – R – M</strong>\n      Area share: <b>19% – 51% – 30%</b><br />\n      Founders:<br />\n      <b>C</b>ornwallis (Z) · <b>M</b>unro (R) · <b>H</b>olt (M)<br />\n      <small>Ryot = Peasant · Mahal = Village</small>\n    </div>\n  </div>\n</div>\n\n[[visual:history-map-land-revenue]]\n\n<div class=\"hand-sheet\">\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>Princely trick:</strong> E – R – SI – SU – EF</div>\n      <div>&#x2713; <strong>Zamindari:</strong> 1793, Cornwallis (19%)</div>\n      <div>&#x2713; <strong>Sunset Law:</strong> Permanent Settlement</div>\n      <div>&#x2713; <strong>Ryotwari:</strong> 1820, Munro (51% max)</div>\n      <div>&#x2713; <strong>Mahalwari:</strong> Lambardar (30%)</div>\n      <div>&#x2713; <strong>Drain Theory:</strong> Dadabhai Naoroji</div>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">4. Assertion–Reason Practice</h2>\n  <div class=\"hand-row\">\n    <div class=\"hand-mcq\">\n      <p><strong>A:</strong> In the Mahalwari System, land revenue was collected from the village community collectively.</p>\n      <p><strong>R:</strong> The village headman (Lambardar) was made responsible for collecting and paying the assessed revenue for the whole Mahal.</p>\n      <ul class=\"hand-list\">\n        <li>(a) Both A &amp; R true and R explains A</li>\n        <li>(b) Both true, R does not explain A</li>\n        <li>(c) A true, R false</li>\n        <li>(d) A false, R true</li>\n      </ul>\n      <span class=\"hand-ans\">Ans: (a)</span>\n    </div>\n    <div class=\"hand-oval-blue\">\n      <strong>Exam Trap Check!</strong>\n      Which system covered the <strong>LARGEST area</strong> of British India? <strong>Ryotwari (~51%)</strong> — NOT Zamindari (~19%)!\n    </div>\n  </div>\n</div>",
    "keyTakeaways": [
      "Five stages of Princely States policy (E–R–SI–SU–EF): Equality (1740–65), Ring Fence (1765–1813), Subordinate Isolation (1813–57), Subordinate Union (1857–1935), and Equal Federation (1935–47).",
      "Permanent Settlement / Zamindari (1793, Cornwallis) covered ~19% of British India; EIC took 10/11 share and enforced the harsh Sunset Law.",
      "Ryotwari System (1820, Thomas Munro & Capt. Alexander Read) covered ~51% (largest share!) — direct tax collection from the ryot (peasant) in Madras, Bombay, Assam & Coorg.",
      "Mahalwari System (1822 / 1833, Holt Mackenzie & Bentinck) covered ~30% — village headman (Lambardar) collected revenue collectively in Gangetic Valley, NW Provinces & Punjab.",
      "Economic drain ('Drain of Wealth') was exposed by Dadabhai Naoroji in 'Poverty and Un-British Rule in India' (1901)."
    ],
    "quiz": [
      {
        "question": "Which British land revenue system covered the LARGEST share (~51%) of British India's area?",
        "options": [
          "Permanent Settlement (Zamindari)",
          "Ryotwari System",
          "Mahalwari System",
          "Izaredari System"
        ],
        "correctIndex": 1,
        "explanation": "Area share trick (Z–R–M = 19–51–30): Ryotwari covered ~51% (largest), Mahalwari ~30%, and Permanent Settlement ~19%.",
        "examTag": "SSC JE (2025)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/the-nature-of-land-revenue-settlements-introduced--6946bb3d43d82270c0cdfe1e"
      },
      {
        "question": "The term 'Sunset Law' is famously associated with which land revenue system?",
        "options": [
          "Permanent Settlement (1793)",
          "Ryotwari System (1820)",
          "Mahalwari System (1822)",
          "Taluqdari System"
        ],
        "correctIndex": 0,
        "explanation": "Under the Permanent Settlement's Sunset Law, if a zamindar failed to deposit revenue before sunset on the due date, his estate was auctioned.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "In the Mahalwari System, who was responsible for collecting and paying revenue to the British?",
        "options": [
          "Zamindar",
          "Individual ryot",
          "Lambardar (village headman)",
          "Diwan"
        ],
        "correctIndex": 2,
        "explanation": "Introduced by Holt Mackenzie and reformed under Bentinck (1833), the Mahalwari system used the village headman (Lambardar) for collective payment.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who introduced the Permanent Settlement (Zamindari System) in Bengal and Bihar in 1793?",
        "options": [
          "Warren Hastings",
          "Lord Cornwallis",
          "Thomas Munro",
          "Holt Mackenzie"
        ],
        "correctIndex": 1,
        "explanation": "Lord Cornwallis introduced Permanent Settlement in 1793 based on John Shore's planning.",
        "examTag": "OSSSC CRE (2025)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/what-was-the-effect-of-the-permanent-settlement-in--6a4e0cc41a51bfc80ecef484"
      },
      {
        "question": "Who devised the Ryotwari System implemented across Madras and Bombay Presidencies?",
        "options": [
          "Lord Cornwallis & John Shore",
          "Thomas Munro & Capt. Alexander Read",
          "Holt Mackenzie & Bentinck",
          "Robert Clive & Hastings"
        ],
        "correctIndex": 1,
        "explanation": "Captain Alexander Read first tried Ryotwari in Baramahal and Sir Thomas Munro formally implemented it across Madras Presidency (1820).",
        "examTag": "UPSC Prelims (2012)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/with-reference-to-ryotwari-settlement-consider-th--601c40f0284a3aafc44fe5fc"
      },
      {
        "question": "Who authored 'Poverty and Un-British Rule in India' expounding the Drain of Wealth theory?",
        "options": [
          "R. C. Dutt",
          "Dadabhai Naoroji",
          "M. G. Ranade",
          "G. K. Gokhale"
        ],
        "correctIndex": 1,
        "explanation": "Dadabhai Naoroji ('Grand Old Man of India') formulated the Drain of Wealth theory in 'Poverty and Un-British Rule in India' (1901).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "What share of collected land revenue went to the East India Company under Permanent Settlement (1793)?",
        "options": [
          "50%",
          "10/11th (approx. 91%)",
          "2/3rd",
          "1/11th"
        ],
        "correctIndex": 1,
        "explanation": "Under Permanent Settlement, zamindars deposited 10/11th of collected revenue to the EIC and retained 1/11th.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which Governor-General introduced the 'Policy of Ring Fence' (buffer states) toward Indian states?",
        "options": [
          "Warren Hastings",
          "Lord Wellesley",
          "Lord Dalhousie",
          "Lord Curzon"
        ],
        "correctIndex": 0,
        "explanation": "Warren Hastings (1765–1813 phase) pioneered the Policy of Ring Fence, defending Company borders by protecting neighbouring states like Awadh.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "The Mahalwari System was primarily introduced in which region of British India?",
        "options": [
          "Bengal, Bihar & Odisha",
          "Madras & Bombay",
          "Gangetic Valley, NW Provinces & Punjab",
          "Assam & Coorg"
        ],
        "correctIndex": 2,
        "explanation": "Mahalwari operated across the Gangetic Valley, North-Western Provinces, parts of Central India, and Punjab.",
        "examTag": "Punjab Police (2026)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/which-system-of-revenue-was-introduced-in-the-nort--6a7450d13357de107bdcfb16"
      },
      {
        "question": "Which committee (1927) examined the relationship between the British Crown and Indian Princely States?",
        "options": [
          "Simon Commission",
          "Butler Committee",
          "Hunter Commission",
          "Muddiman Committee"
        ],
        "correctIndex": 1,
        "explanation": "During the Subordinate Union phase (1857–1935), the Butler Committee (1927) reviewed Crown paramountcy over Princely States.",
        "examTag": "Allahabad HC APS (2021)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/the-direct-settlement-between-the-government-and-t--6af185074aec114159161a36"
      },
      {
        "question": "Who authored 'The Economic History of India' critiquing British land revenue policies?",
        "options": [
          "Dadabhai Naoroji",
          "Romesh Chunder Dutt",
          "B. G. Tilak",
          "Gopal Hari Deshmukh"
        ],
        "correctIndex": 1,
        "explanation": "R. C. Dutt authored 'The Economic History of India', complementing Dadabhai Naoroji's Drain Theory.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which stage of British policy toward Princely States was proposed by the Government of India Act, 1935?",
        "options": [
          "Ring Fence",
          "Subordinate Isolation",
          "Subordinate Union",
          "Equal Federation"
        ],
        "correctIndex": 3,
        "explanation": "Stages trick (E–R–SI–SU–EF): Equal Federation (1935–47) was proposed by the GoI Act 1935, though never implemented.",
        "examTag": "Practice MCQ",
        "isPyq": false
      }
    ]
  },
  {
    "id": "ch-history-06",
    "moduleId": "mod-modern-history",
    "slug": "education-and-press-under-british-rule",
    "chapterNumber": 6,
    "title": "Development of Education & Press under British Rule",
    "summary": "From Calcutta Madrasa (1781) and Wood's Despatch (1854) to Wardha Scheme (1937) & Sargent Plan (1944), plus the Press Acts from Hickey's Bengal Gazette to the Vernacular Press Act (1878).",
    "readTimeMinutes": 8,
    "sortOrder": 60,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <h2 class=\"hand-sec\">1. Early Education Milestones (1781–1854)</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Year</th>\n        <th>Institution / Milestone</th>\n        <th>Founder / Key Fact</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>1781</strong></td><td><strong>Calcutta Madrasa</strong></td><td><strong>Warren Hastings</strong> — 1st EIC educational body (Arabic, Persian, Islamic law)</td></tr>\n      <tr><td><strong>1791</strong></td><td><strong>Sanskrit College, Banaras</strong></td><td><strong>Jonathan Duncan</strong> — Hindu law &amp; philosophy</td></tr>\n      <tr><td><strong>1800</strong></td><td><strong>Fort William College</strong></td><td><strong>Lord Wellesley</strong> — train civil servants (closed 1802)</td></tr>\n      <tr><td><strong>1813</strong></td><td><strong>Charter Act 1813</strong></td><td><mark>₹1 lakh/yr</mark> allocated for modern education</td></tr>\n      <tr><td><strong>1817</strong></td><td><strong>Hindu College, Calcutta</strong></td><td><strong>Raja Ram Mohan Roy, David Hare &amp; Sir Edward Hyde East</strong></td></tr>\n      <tr><td><strong>1835</strong></td><td><strong>Macaulay's Minute</strong></td><td>English medium under <strong>Bentinck</strong>; <em>Downward Filtration Theory</em></td></tr>\n      <tr><td><strong>1854</strong></td><td><strong>Wood's Despatch</strong></td><td><mark class=\"hand-green\">Magna Carta of English Education</mark> — Cal, Bom, Mad Univ. (1857)</td></tr>\n    </tbody>\n  </table>\n\n  <h2 class=\"hand-sec\">2. Later Education Commissions (1882–1944)</h2>\n  <div class=\"hand-row\">\n    <table class=\"hand-table\">\n      <thead>\n        <tr>\n          <th>Year</th>\n          <th>Commission / Plan</th>\n          <th>Key Focus</th>\n        </tr>\n      </thead>\n      <tbody>\n        <tr><td><strong>1882</strong></td><td><strong>Hunter Commission</strong></td><td>Primary &amp; secondary education (Lord Ripon)</td></tr>\n        <tr><td><strong>1902–04</strong></td><td><strong>Raleigh / Univ. Act</strong></td><td>University reforms (Lord Curzon)</td></tr>\n        <tr><td><strong>1917</strong></td><td><strong>Saddler Commission</strong></td><td>Calcutta Univ.; 12-yr schooling before degree</td></tr>\n        <tr><td><strong>1929</strong></td><td><strong>Hartog Committee</strong></td><td>Quality over quantity; primary wastage</td></tr>\n        <tr><td><strong>1937</strong></td><td><strong>Wardha Scheme (<em>Nai Talim</em>)</strong></td><td>Gandhi's <em>Harijan</em> plan; <mark>Dr. Zakir Hussain</mark> comm.; craft-based, mother tongue (7–14 yrs)</td></tr>\n        <tr><td><strong>1944</strong></td><td><strong>Sargent Report</strong></td><td>Post-war plan: <strong>universal free education (6–14 yrs)</strong>; pre-primary (3–6 yrs)</td></tr>\n      </tbody>\n    </table>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">Memory Trick: W – H – S – W – S</span>\n      <b>1854</b> Wood's<br />\n      <b>1882</b> Hunter<br />\n      <b>1917</b> Saddler<br />\n      <b>1937</b> Wardha (<em>Nai Talim</em>)<br />\n      <b>1944</b> Sargent Plan\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">3. Development of Press &amp; Press Acts</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>Bengal Gazette (1780):</strong> India's 1st newspaper by <em>James Augustus Hicky</em></li>\n        <li><strong>Censorship of Press Act (1799):</strong> <em>Lord Wellesley</em> (wartime French fear)</li>\n        <li><strong>Licensing Regulations (1823):</strong> <em>John Adams</em> — targeted Raja Ram Mohan Roy's <em>Mirat-ul-Akhbar</em></li>\n        <li><strong>Metcalfe Act (1835):</strong> <mark class=\"hand-green\">Charles Metcalfe = &ldquo;Liberator of the Indian Press&rdquo;</mark></li>\n        <li><mark class=\"hand-pink\">Vernacular Press Act (1878):</mark> <strong>Lord Lytton</strong> (<em>&ldquo;Gagging Act&rdquo;</em>) — security bond + seize press; biased vs Indian-language papers · <em>Amrita Bazar Patrika</em> turned English overnight! · <strong>Repealed by Lord Ripon (1882)</strong></li>\n        <li><strong>Indian Press Act (1910) &amp; Press Act (1931):</strong> Heavy security deposits (₹500–₹10,000) to suppress nationalism</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval\">\n      <strong>Fact-Check Note!</strong>\n      <b>VPA (1878)</b> was passed by <strong>Lytton</strong> and repealed by <strong>Ripon in 1882</strong> (NOT 1883!).\n    </div>\n  </div>\n\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>1st EIC college:</strong> Calcutta Madrasa (1781)</div>\n      <div>&#x2713; <strong>1st newspaper:</strong> Bengal Gazette (1780)</div>\n      <div>&#x2713; <strong>Liberator of Press:</strong> Charles Metcalfe</div>\n      <div>&#x2713; <strong>Gagging Act:</strong> VPA 1878 (Lytton)</div>\n      <div>&#x2713; <strong>Wardha (1937):</strong> Dr. Zakir Hussain</div>\n      <div>&#x2713; <strong>Sargent (1944):</strong> 6–14 universal edu.</div>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">4. Assertion–Reason Practice</h2>\n  <div class=\"hand-row\">\n    <div class=\"hand-mcq\">\n      <p><strong>A:</strong> The Vernacular Press Act of 1878 was nicknamed the &ldquo;Gagging Act&rdquo;.</p>\n      <p><strong>R:</strong> It placed strict bonds and seizure powers only on Indian-language newspapers while sparing English-language newspapers.</p>\n      <ul class=\"hand-list\">\n        <li>(a) Both A &amp; R true and R explains A</li>\n        <li>(b) Both true, R does not explain A</li>\n        <li>(c) A true, R false</li>\n        <li>(d) A false, R true</li>\n      </ul>\n      <span class=\"hand-ans\">Ans: (a)</span>\n    </div>\n    <div class=\"hand-oval-blue\">\n      <strong>Exam Trap Check!</strong>\n      Which paper famously switched from Bengali to <strong>English overnight</strong> to escape VPA 1878? <strong>Amrita Bazar Patrika!</strong>\n    </div>\n  </div>\n</div>",
    "keyTakeaways": [
      "Early EIC institutions: Calcutta Madrasa (1781, Warren Hastings), Sanskrit College Banaras (1791, Jonathan Duncan), Fort William College (1800, Wellesley), Hindu College Calcutta (1817, Raja Ram Mohan Roy & David Hare).",
      "Wood's Despatch (1854) is the 'Magna Carta of English Education'; Wardha Scheme (1937, Nai Talim, Dr. Zakir Hussain Comm.) proposed craft-based free education; Sargent Plan (1944) planned universal education for ages 6–14.",
      "Vernacular Press Act (1878, 'Gagging Act') was passed by Lord Lytton targeting Indian-language papers (Amrita Bazar Patrika switched overnight to English) and repealed by Lord Ripon in 1882.",
      "Charles Metcalfe (1835) is remembered as the 'Liberator of the Indian Press'."
    ],
    "quiz": [
      {
        "question": "Who enacted the Vernacular Press Act of 1878, often called the 'Gagging Act'?",
        "options": [
          "Lord Ripon",
          "Lord Lytton",
          "Lord Curzon",
          "Lord Dalhousie"
        ],
        "correctIndex": 1,
        "explanation": "Lord Lytton passed the Vernacular Press Act in 1878 to curb Indian-language press; Lord Ripon repealed it in 1882.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who repealed the Vernacular Press Act in 1882?",
        "options": [
          "Lord Dufferin",
          "Lord Ripon",
          "Lord Lansdowne",
          "Lord Mayo"
        ],
        "correctIndex": 1,
        "explanation": "Lord Ripon repealed the Vernacular Press Act in 1882 (along with launching Local Self-Government and the Hunter Commission).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who is remembered as the 'Liberator of the Indian Press' for repealing harsh 1823 licensing restrictions?",
        "options": [
          "Lord Wellesley",
          "Charles Metcalfe",
          "Warren Hastings",
          "John Adams"
        ],
        "correctIndex": 1,
        "explanation": "Charles Metcalfe (Acting GG, 1835–36) passed the Press Act of 1835 freeing Indian press from licensing burdens.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which Bengali newspaper famously switched to English overnight to escape the Vernacular Press Act (1878)?",
        "options": [
          "Kesari",
          "Amrita Bazar Patrika",
          "Rast Goftar",
          "Swadesamitran"
        ],
        "correctIndex": 1,
        "explanation": "Amrita Bazar Patrika converted overnight from Bengali to English so the Vernacular Press Act would not apply to it.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who established the Calcutta Madrasa (1781), the first educational institution set up by the EIC in India?",
        "options": [
          "Jonathan Duncan",
          "Warren Hastings",
          "Lord Wellesley",
          "Lord Macaulay"
        ],
        "correctIndex": 1,
        "explanation": "Warren Hastings founded the Calcutta Madrasa (1780–81) for Arabic, Persian, and Islamic law studies.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "The Wardha Scheme of Basic Education (1937, 'Nai Talim') committee was chaired by:",
        "options": [
          "Mahatma Gandhi",
          "Dr. Zakir Hussain",
          "Jawaharlal Nehru",
          "Sir John Sargent"
        ],
        "correctIndex": 1,
        "explanation": "Proposed by Mahatma Gandhi in Harijan (1937), the detailed Wardha syllabus was drafted by a committee chaired by Dr. Zakir Hussain.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "The Sargent Report (1944) was related to which field?",
        "options": [
          "Railways",
          "Post-war Educational Development",
          "Police Reforms",
          "Land Revenue"
        ],
        "correctIndex": 1,
        "explanation": "Sir John Sargent's 1944 blueprint proposed universal free elementary education (ages 6–14) and pre-primary schools (ages 3–6).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who founded the Sanskrit College at Banaras in 1791?",
        "options": [
          "William Jones",
          "Jonathan Duncan",
          "David Hare",
          "Charles Wood"
        ],
        "correctIndex": 1,
        "explanation": "Jonathan Duncan established Sanskrit College at Banaras in 1791 to study Hindu law and philosophy.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "India's first newspaper, 'Bengal Gazette' (1780), was started by:",
        "options": [
          "Raja Ram Mohan Roy",
          "James Augustus Hicky",
          "G. Subramania Iyer",
          "Dadabhai Naoroji"
        ],
        "correctIndex": 1,
        "explanation": "James Augustus Hicky launched the Bengal Gazette (Calcutta General Advertiser) in 1780.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which Commission (1882) was appointed by Lord Ripon to review primary and secondary education?",
        "options": [
          "Raleigh Commission",
          "Hunter Commission",
          "Saddler Commission",
          "Hartog Committee"
        ],
        "correctIndex": 1,
        "explanation": "The Hunter Commission (1882) focused on primary and secondary schooling; Raleigh (1902) covered universities.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who partnered with Raja Ram Mohan Roy to establish Hindu College, Calcutta in 1817?",
        "options": [
          "David Hare",
          "Henry Derozio",
          "Charles Wilkins",
          "Jonathan Duncan"
        ],
        "correctIndex": 0,
        "explanation": "Hindu College (1817) was founded through the efforts of Raja Ram Mohan Roy, David Hare, and Sir Edward Hyde East.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which 1917 commission studied Calcutta University and recommended a 12-year school course before degree?",
        "options": [
          "Hunter Commission",
          "Saddler Commission",
          "Hartog Committee",
          "Wood's Despatch"
        ],
        "correctIndex": 1,
        "explanation": "The Saddler Commission (1917) examined Calcutta University and shaped modern 10+2 schooling.",
        "examTag": "Practice MCQ",
        "isPyq": false
      }
    ]
  },
  {
    "id": "ch-history-07",
    "moduleId": "mod-modern-history",
    "slug": "socio-religious-reform-movements",
    "chapterNumber": 7,
    "title": "Socio-Religious Reform Movements",
    "summary": "Brahmo Samaj, Arya Samaj, Prarthana Samaj, Satyashodhak Samaj, Young Bengal, Theosophical Society & Annie Besant, Parsi Reforms (Rast Goftar), Wahabi Movement, and Justice Party.",
    "readTimeMinutes": 8,
    "sortOrder": 70,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <h2 class=\"hand-sec\">1. Key Reform Organisations — Quick Comparison Table</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Organisation / Movement</th>\n        <th>Year &amp; Place</th>\n        <th>Founder(s)</th>\n        <th>Key Slogan / Work / Goal</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Brahmo Samaj</strong></td><td>1828, Calcutta</td><td><strong>Raja Ram Mohan Roy</strong></td><td>Monotheism; anti-Sati (1829); <em>Vedanta College (1825)</em></td></tr>\n      <tr><td><strong>Young Bengal</strong></td><td>1820s, Calcutta</td><td><strong>Henry Vivian Derozio</strong></td><td>Rationalism &amp; free thought (Hindu College)</td></tr>\n      <tr><td><strong>Prarthana Samaj</strong></td><td>1867, Bombay</td><td><strong>Atmaram Pandurang</strong></td><td>M. G. Ranade joined; social &amp; widow reform</td></tr>\n      <tr><td><strong>Satyashodhak Samaj</strong></td><td>1873, Pune</td><td><strong>Jyotirao Phule</strong></td><td>Anti-caste; <em>Gulamgiri (1873)</em>; priestless weddings</td></tr>\n      <tr><td><strong>Arya Samaj</strong></td><td>1875, Bombay</td><td><strong>Swami Dayanand Saraswati</strong></td><td><mark>&ldquo;Go Back to the Vedas&rdquo;</mark>; <em>Satyarth Prakash</em> (Hindi)</td></tr>\n      <tr><td><strong>Theosophical Society</strong></td><td>1875 NY / 1882 Adyar</td><td>Blavatsky &amp; Olcott (<strong>Annie Besant</strong>)</td><td>Central Hindu College (1898 &rarr; <strong>BHU 1916</strong>)</td></tr>\n      <tr><td><strong>Ramakrishna Mission</strong></td><td>1897, Belur</td><td><strong>Swami Vivekananda</strong></td><td>Service to humanity; Chicago speech (1893)</td></tr>\n      <tr><td><strong>Rahnumai Mazdayasnan</strong></td><td>1851, Bombay</td><td><strong>Dadabhai Naoroji</strong>, S. S. Bengalee, K. R. Cama</td><td>Parsi reform; weekly <mark class=\"hand-blue\">Rast Goftar</mark> (<em>Voice of Truth</em>)</td></tr>\n      <tr><td><strong>Wahabi Movement</strong></td><td>1820s, North India</td><td><strong>Syed Ahmad Barelvi</strong></td><td>Convert <em>Dar-ul-Harb</em> &rarr; <em>Dar-ul-Islam</em>; vs Sikhs &amp; British</td></tr>\n      <tr><td><strong>Justice Party (SILF)</strong></td><td>1916–17, Madras</td><td><strong>T. M. Nair &amp; P. Theagaraya Chetty</strong></td><td>Non-Brahmin rights; opposed NCM; became <em>Dravidar Kazhagam (1944)</em></td></tr>\n    </tbody>\n  </table>\n</div>\n\n[[visual:history-reforms-matrix]]\n\n<div class=\"hand-sheet\">\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">2. Raja Ram Mohan Roy vs Dayanand Saraswati</h2>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Raja Ram Mohan Roy:</strong> <em>Father of Indian Renaissance</em> · Fusion of East &amp; West · Founded <strong>Atmiya Sabha (1815)</strong>, <strong>Hindu College (1817)</strong>, <strong>Vedanta College (1825)</strong>, <strong>Brahmo Samaj (1828)</strong> · Campaigned for Sati abolition (<strong>1829</strong>)</li>\n        <li><strong>Dayanand Saraswati:</strong> Rejected Western reform ideas &amp; idolatry · Accepted Vedas as supreme authority · Books: <strong>Satyarth Prakash (Hindi)</strong>, <strong>Ved Bhashya Bhumika</strong> &amp; <strong>Ved Bhashya (Sanskrit)</strong></li>\n      </ul>\n    </div>\n    <div class=\"hand-oval\">\n      <strong>Bhagavad Gita Fact!</strong>\n      Who <strong>FIRST</strong> translated the Bhagavad Gita into English (1785)?<br />\n      <mark class=\"hand-green\">Charles Wilkins</mark> (not Annie Besant!).\n    </div>\n  </div>\n\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>Brahmo (1828):</strong> Raja Ram Mohan Roy</div>\n      <div>&#x2713; <strong>Satyashodhak (1873):</strong> Phule (Gulamgiri)</div>\n      <div>&#x2713; <strong>Arya (1875):</strong> Dayanand (Back to Vedas)</div>\n      <div>&#x2713; <strong>Rast Goftar:</strong> Parsi reform (Naoroji)</div>\n      <div>&#x2713; <strong>Justice Party:</strong> T. M. Nair &amp; Chetty</div>\n      <div>&#x2713; <strong>CHC 1898 &rarr; BHU:</strong> Annie Besant</div>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">3. Assertion–Reason Practice</h2>\n  <div class=\"hand-row\">\n    <div class=\"hand-mcq\">\n      <p><strong>A:</strong> Annie Besant became President of the Theosophical Society in 1907 after Col. Olcott's death.</p>\n      <p><strong>R:</strong> She founded the Central Hindu College in Banaras (1898), which later became the nucleus of Banaras Hindu University (1916).</p>\n      <ul class=\"hand-list\">\n        <li>(a) Both A &amp; R true and R explains A</li>\n        <li>(b) Both true, R does not explain A</li>\n        <li>(c) A true, R false</li>\n        <li>(d) A false, R true</li>\n      </ul>\n      <span class=\"hand-ans\">Ans: (b)</span>\n    </div>\n    <div class=\"hand-oval-blue\">\n      <strong>Exam Trap Check!</strong>\n      <strong>Brahmo Samaj</strong> looked West + Upanishads; <strong>Arya Samaj</strong> rejected Western model and said <em>&ldquo;Go Back to the Vedas&rdquo;</em>!\n    </div>\n  </div>\n</div>",
    "keyTakeaways": [
      "Brahmo Samaj (1828, Raja Ram Mohan Roy) preached monotheism, opposed Sati (banned 1829 under Bentinck), and founded Vedanta College (1825).",
      "Arya Samaj (1875, Bombay, Swami Dayanand Saraswati) gave the call 'Go Back to the Vedas' and authored Satyarth Prakash (Hindi).",
      "Satyashodhak Samaj (1873, Pune, Jyotirao Phule) fought caste oppression; Phule authored Gulamgiri (1873). Justice Party (1916–17, T. M. Nair & P. Theagaraya Chetty) championed non-Brahmin rights in Madras.",
      "Rahnumai Mazdayasnan Sabha (1851, Dadabhai Naoroji et al.) reformed Parsi society through its newspaper Rast Goftar ('Voice of Truth').",
      "Annie Besant set up Central Hindu College at Banaras (1898 — nucleus of BHU 1916); Charles Wilkins first translated the Bhagavad Gita into English (1785)."
    ],
    "quiz": [
      {
        "question": "Match Brahmo Samaj, Arya Samaj, Satyashodhak Samaj, and Ramakrishna Mission with their founders — who founded Brahmo Samaj (1828)?",
        "options": [
          "Swami Dayanand Saraswati",
          "Raja Ram Mohan Roy",
          "Jyotirao Phule",
          "Swami Vivekananda"
        ],
        "correctIndex": 1,
        "explanation": "Raja Ram Mohan Roy founded Brahmo Samaj (1828), Dayanand founded Arya Samaj (1875), Phule founded Satyashodhak (1873), Vivekananda founded Ramakrishna Mission (1897).",
        "examTag": "UPSSSC PET (2021)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/match-the-following-a-brahmo-sama--612635b2d8faf32bf43198e3"
      },
      {
        "question": "Who founded the Arya Samaj in Bombay in 1875 with the slogan 'Go Back to the Vedas'?",
        "options": [
          "Raja Ram Mohan Roy",
          "Swami Dayanand Saraswati",
          "Atmaram Pandurang",
          "M. G. Ranade"
        ],
        "correctIndex": 1,
        "explanation": "Swami Dayanand Saraswati founded Arya Samaj (1875) and authored Satyarth Prakash (Hindi).",
        "examTag": "DSSSB AE (2024)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/which-of-the-following-social-reform-societies-was--69f2f088135f2651ef406631"
      },
      {
        "question": "Who established the Satyashodhak Samaj (1873) in Pune to fight Brahmanical caste dominance?",
        "options": [
          "B. R. Ambedkar",
          "Jyotirao Phule",
          "E. V. Ramasamy Periyar",
          "Sri Narayana Guru"
        ],
        "correctIndex": 1,
        "explanation": "Jyotirao Phule founded Satyashodhak Samaj (1873) and wrote Gulamgiri (1873) to uplift Shudras & Ati-Shudras.",
        "examTag": "MP Police SI (2026)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/which-of-the-following-social-reform-organisations--6af6b147a6814aeda8836272"
      },
      {
        "question": "The newspaper 'Rast Goftar' (Voice of Truth) propagated socio-religious reforms among which community?",
        "options": [
          "Sikhs",
          "Parsis",
          "Muslims",
          "Jains"
        ],
        "correctIndex": 1,
        "explanation": "Rast Goftar served as the weekly organ of the Rahnumai Mazdayasnan Sabha (1851), led by Dadabhai Naoroji for Parsi reforms.",
        "examTag": "SSC CHSL (2023)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/rast-goftar-a-newspaper-propagated-the-messages--64e963f43da0e6af11ff361e"
      },
      {
        "question": "Which political association launched in Madras Presidency became popularly known as the 'Justice Party'?",
        "options": [
          "Madras Mahajana Sabha",
          "South Indian Liberal Federation",
          "Self-Respect Movement",
          "Home Rule League"
        ],
        "correctIndex": 1,
        "explanation": "Founded by T. M. Nair, P. Theagaraya Chetty & C. Natesa Mudaliar (1916–17), SILF became known as the Justice Party after its English daily 'Justice'.",
        "examTag": "TNPSC Group 1 (2021)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/which-political-association-became-known-as-the-ju--60c0a026a4a6f7b2f328923e"
      },
      {
        "question": "Who FIRST translated the Bhagavad Gita into English (1785)?",
        "options": [
          "Annie Besant",
          "Max Müller",
          "Charles Wilkins",
          "William Jones"
        ],
        "correctIndex": 2,
        "explanation": "Charles Wilkins (of the Asiatic Society) first translated the Bhagavad Gita into English in 1785 — Annie Besant translated it much later.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "The Central Hindu College at Banaras (1898), which evolved into Banaras Hindu University (1916), was founded by:",
        "options": [
          "Madan Mohan Malaviya",
          "Annie Besant",
          "Raja Ram Mohan Roy",
          "G. K. Gokhale"
        ],
        "correctIndex": 1,
        "explanation": "Annie Besant laid the foundation of Central Hindu College (1898), later expanded into BHU by Madan Mohan Malaviya in 1916.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "In which language was Swami Dayanand Saraswati's famous book 'Satyarth Prakash' written?",
        "options": [
          "Sanskrit",
          "Hindi",
          "Gujarati",
          "English"
        ],
        "correctIndex": 1,
        "explanation": "Satyarth Prakash was written in Hindi; Ved Bhashya Bhumika and Ved Bhashya were written in Sanskrit.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who led the Young Bengal Movement at Hindu College, Calcutta in the 1820s?",
        "options": [
          "David Hare",
          "Henry Vivian Derozio",
          "Ishwar Chandra Vidyasagar",
          "Debendranath Tagore"
        ],
        "correctIndex": 1,
        "explanation": "Henry Vivian Derozio inspired radical rationalist students known as the Derozians / Young Bengal.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who founded the Prarthana Samaj in Bombay in 1867?",
        "options": [
          "Atmaram Pandurang",
          "Dayanand Saraswati",
          "Jyotirao Phule",
          "Keshab Chandra Sen"
        ],
        "correctIndex": 0,
        "explanation": "Atmaram Pandurang founded Prarthana Samaj (1867); M. G. Ranade later became its driving force.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "The Wahabi Movement aimed to convert India from 'Dar-ul-Harb' into:",
        "options": [
          "Dar-ul-Salam",
          "Dar-ul-Islam",
          "Dar-ul-Aman",
          "Khilafat"
        ],
        "correctIndex": 1,
        "explanation": "Led by Syed Ahmad Barelvi, the Wahabi Movement sought to turn 'Dar-ul-Harb' (land of non-believers) into 'Dar-ul-Islam' (land of Islam).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Under which Governor-General was Sati abolished in 1829 following Raja Ram Mohan Roy's campaign?",
        "options": [
          "Lord Cornwallis",
          "Lord William Bentinck",
          "Lord Dalhousie",
          "Lord Hastings"
        ],
        "correctIndex": 1,
        "explanation": "Lord William Bentinck passed Bengal Sati Regulation XVII in December 1829.",
        "examTag": "Practice MCQ",
        "isPyq": false
      }
    ]
  },
  {
    "id": "ch-history-08",
    "moduleId": "mod-modern-history",
    "slug": "revolt-of-1857-councils-acts-ilbert-bill",
    "chapterNumber": 8,
    "title": "Revolt of 1857, Councils Acts & Ilbert Bill (1857–1892)",
    "summary": "Causes, centres, leaders & impact of the 1857 Revolt, GoI Act 1858, Indian Councils Acts 1861 & 1892, Lord Lytton (Arms Act, 2nd Afghan War), Lord Ripon, and Ilbert Bill Controversy (1883–84).",
    "readTimeMinutes": 8,
    "sortOrder": 80,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">1. Revolt of 1857 — Key Facts &amp; Causes</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>Immediate Spark:</strong> Greased cartridges of <strong>Enfield rifle</strong> (Mangal Pandey, Barrackpore, 29 Mar 1857)</li>\n        <li><strong>Outbreak:</strong> <mark>10 May 1857 at Meerut</mark> &rarr; sepoys marched to Delhi (11 May)</li>\n        <li><strong>Other Causes:</strong> Doctrine of Lapse, Awadh annexation (1856), harsh land revenue, missionary fear, pay bias</li>\n        <li><strong>Impact (GoI Act 1858):</strong> EIC ended &rarr; direct <strong>Crown rule</strong> · <strong>Lord Canning</strong> = 1st Viceroy · <strong>Sec. of State + 15-member Council</strong> · Army shifted to <em>&ldquo;divide &amp; counterpoise&rdquo;</em></li>\n      </ul>\n    </div>\n    <div class=\"hand-oval\">\n      <strong>Memory Trick: 1857 Impact</strong>\n      <b>P – C – V – S</b><br />\n      <b>P</b>eel Comm. (army ratio)<br />\n      <b>C</b>rown takes over<br />\n      <b>V</b>iceroy (Canning)<br />\n      <b>S</b>ec. of State (London)\n    </div>\n  </div>\n</div>\n\n[[visual:history-map-1857-revolt]]\n\n<div class=\"hand-sheet\">\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">2. Indian Councils Acts (1861 &amp; 1892)</h2>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>1861 Act (Lord Canning):</strong> Introduced <strong>portfolio system</strong> · 6–12 additional legislative members (2-yr term) · <strong>6-month Viceroy ordinance</strong> power · Started legislative decentralisation</li>\n        <li><strong>1st 3 Indians nominated (1862):</strong> <mark>Maharaja Narendra Singh (Patiala)</mark>, <strong>Raja Sir Deo Narayan Singh (Benares)</strong>, &amp; <strong>Sir Dinkar Rao</strong></li>\n        <li><strong>1892 Act (Lord Lansdowne):</strong> Added <strong>indirect election</strong> (word not used!) · Council could <strong>discuss Budget</strong> &amp; ask questions (<em>NO vote / supplementary Qs</em>)</li>\n      </ul>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">Lord Lytton (1876–80)</span>\n      &#x2713; <strong>VPA (1878)</strong> — Gagging Act<br />\n      &#x2713; <strong>Arms Act (1878)</strong> — Indians barred from arms without licence<br />\n      &#x2713; <strong>2nd Afghan War (1878–80)</strong> &rarr; Treaty of Gandamak (1879)<br />\n      <small>Note: <strong>Durand Line</strong> drawn in <strong>1893</strong> (Lansdowne), NOT 1873!</small>\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">3. Lord Ripon &amp; Ilbert Bill Controversy (1883–84)</h2>\n      <ul class=\"hand-list\">\n        <li><strong>C. P. Ilbert</strong> (Law Member) introduced the bill in <strong>1883</strong> under <mark class=\"hand-green\">Lord Ripon</mark></li>\n        <li><strong>Aim:</strong> Abolish racial bar — allow <strong>Indian magistrates/judges to try Europeans</strong></li>\n        <li>Europeans violently opposed it, raised ₹1.5 lakh &amp; formed the <strong>Defence Association</strong></li>\n        <li><strong>Outcome:</strong> Bill amended/diluted (Europeans got 50% European jury right) — showed Indians the power of organised agitation &rarr; directly catalysed <strong>INC (1885)</strong>!</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval-green\">\n      <strong>Ripon = &ldquo;Good Viceroy&rdquo;</strong>\n      &#x2713; Repealed VPA (<strong>1882</strong>)<br />\n      &#x2713; 1st Factory Act (<strong>1881</strong>)<br />\n      &#x2713; Local Self-Govt (<strong>1882</strong>)<br />\n      &#x2713; Hunter Comm. (<strong>1882</strong>)\n    </div>\n  </div>\n\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>Bihar 1857 leader:</strong> Kunwar Singh (Arrah)</div>\n      <div>&#x2713; <strong>1862 Indians (3):</strong> Patiala, Benares, Dinkar Rao</div>\n      <div>&#x2713; <strong>Arms Act:</strong> 1878 (Lytton)</div>\n      <div>&#x2713; <strong>Durand Line:</strong> 1893 (Lansdowne)</div>\n      <div>&#x2713; <strong>Ilbert Bill:</strong> 1883–84 (Ripon)</div>\n      <div>&#x2713; <strong>1892 Act:</strong> Budget discussion (no vote)</div>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">4. Assertion–Reason Practice</h2>\n  <div class=\"hand-row\">\n    <div class=\"hand-mcq\">\n      <p><strong>A:</strong> The Ilbert Bill Controversy (1883–84) played a major role in inspiring the birth of the Indian National Congress (1885).</p>\n      <p><strong>R:</strong> It taught Indians that organised nationwide agitation could influence British policy.</p>\n      <ul class=\"hand-list\">\n        <li>(a) Both A &amp; R true and R explains A</li>\n        <li>(b) Both true, R does not explain A</li>\n        <li>(c) A true, R false</li>\n        <li>(d) A false, R true</li>\n      </ul>\n      <span class=\"hand-ans\">Ans: (a)</span>\n    </div>\n    <div class=\"hand-oval-blue\">\n      <strong>Exam Trap Check!</strong>\n      The <strong>Arms Act (1878)</strong> &amp; <strong>VPA (1878)</strong> were both passed by <strong>Lord Lytton</strong> — whereas <strong>Local Self-Govt &amp; Ilbert Bill</strong> belong to <strong>Lord Ripon</strong>!\n    </div>\n  </div>\n</div>",
    "keyTakeaways": [
      "Revolt of 1857 began at Meerut on 10 May 1857 (spark: Enfield rifle greased cartridges); leaders: Bahadur Shah II (Delhi), Nana Saheb (Kanpur), Begum Hazrat Mahal (Lucknow), Rani Lakshmibai (Jhansi), Kunwar Singh (Arrah/Jagdishpur, Bihar).",
      "Indian Councils Act 1861 launched the portfolio system and Viceroy's 6-month ordinance power; first 3 Indians nominated (1862): Maharaja of Patiala, Raja of Benares, and Sir Dinkar Rao.",
      "Lord Lytton (1876–80) passed the Vernacular Press Act (1878), Arms Act (1878), and fought the 2nd Afghan War (Treaty of Gandamak 1879). Durand Line was drawn in 1893 (Lansdowne).",
      "Ilbert Bill Controversy (1883–84) under Lord Ripon sought to let Indian judges try Europeans; European backlash helped spark the formation of INC (1885)."
    ],
    "quiz": [
      {
        "question": "Kunwar Singh led the Revolt of 1857 from which region?",
        "options": [
          "Kanpur",
          "Lucknow",
          "Bihar (Arrah / Jagdishpur)",
          "Bareilly"
        ],
        "correctIndex": 2,
        "explanation": "80-year-old zamindar Babu Kunwar Singh led the 1857 resistance in Bihar (Arrah / Jagdishpur).",
        "examTag": "45th BPSC Prelims (2002)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/kunwar-singh-held-the-revolt-of-1857-in--639593383437d0183843088b"
      },
      {
        "question": "The Ilbert Bill Controversy (1883–84) under Lord Ripon was related to:",
        "options": [
          "Banning Indian-language press",
          "Disarming Indian citizens",
          "Removing racial bar so Indian judges could try Europeans",
          "Lowering ICS exam age"
        ],
        "correctIndex": 2,
        "explanation": "Drafted by Law Member C. P. Ilbert, the bill sought judicial equality by allowing Indian magistrates to try European subjects.",
        "examTag": "UPSC Prelims (2013)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/the-ilbert-bill-controversy-was-related-to-the--60290531902b213b7ea6100d"
      },
      {
        "question": "Which Viceroy faced the fierce European backlash known as the Ilbert Bill Controversy?",
        "options": [
          "Lord Lytton",
          "Lord Ripon",
          "Lord Dufferin",
          "Lord Curzon"
        ],
        "correctIndex": 1,
        "explanation": "Lord Ripon introduced the Ilbert Bill (1883); intense European opposition forced its dilution and sparked Indian nationalism.",
        "examTag": "Delhi Police Constable (2026)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/what-was-the-ilbert-bill-controversy--69ef94e9c3599dd1867f2ed7"
      },
      {
        "question": "Under the Indian Councils Act 1861, how many additional members could the Viceroy nominate for legislative purposes?",
        "options": [
          "4 to 8",
          "6 to 12",
          "10 to 16",
          "12 to 24"
        ],
        "correctIndex": 1,
        "explanation": "The 1861 Act allowed 6 to 12 additional members (2-year term), at least half non-officials, and introduced the portfolio system.",
        "examTag": "SSC Grad. Level (2022)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/according-to-the-indian-councils-act-1861-for-pur--6308f8967fad062554bc5976"
      },
      {
        "question": "Which Act introduced the portfolio system and gave the Viceroy 6-month emergency ordinance power?",
        "options": [
          "GoI Act 1858",
          "Indian Councils Act 1861",
          "Indian Councils Act 1892",
          "Morley–Minto Act 1909"
        ],
        "correctIndex": 1,
        "explanation": "Indian Councils Act 1861 formalised Lord Canning's portfolio system and granted 6-month ordinance powers.",
        "examTag": "UGC NET History (2025)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/which-of-the-following-is-correct-about-indian-cou--686ce5c2bba458462dc5c6d1"
      },
      {
        "question": "On which date did the Revolt of 1857 break out at Meerut?",
        "options": [
          "29 March 1857",
          "10 May 1857",
          "15 August 1857",
          "1 November 1858"
        ],
        "correctIndex": 1,
        "explanation": "On 10 May 1857, sepoys revolted at Meerut and marched to Delhi the next day.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who suppressed the Revolt of 1857 at Jhansi and described Rani Lakshmibai as 'the only man among the rebels'?",
        "options": [
          "John Nicholson",
          "Colin Campbell",
          "Sir Hugh Rose",
          "Colonel Neill"
        ],
        "correctIndex": 2,
        "explanation": "Sir Hugh Rose defeated Rani Lakshmibai at Jhansi/Gwalior; Colin Campbell recaptured Kanpur, Lucknow & Bareilly.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who became the first Viceroy of India under the Government of India Act, 1858?",
        "options": [
          "Lord Dalhousie",
          "Lord Canning",
          "Lord Elgin I",
          "Lord Mayo"
        ],
        "correctIndex": 1,
        "explanation": "Lord Canning was the last Governor-General of India (under EIC) and the first Viceroy (under the Crown).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who were the first three Indians nominated to the Viceroy's Legislative Council in 1862?",
        "options": [
          "Naoroji, Gokhale & Tilak",
          "Maharaja of Patiala, Raja of Benares & Sir Dinkar Rao",
          "Bonnerjee, Tyabji & Mehta",
          "Syed Ahmad Khan, Badruddin & Ranade"
        ],
        "correctIndex": 1,
        "explanation": "Lord Canning nominated the Maharaja of Patiala, Raja Sir Deo Narayan Singh of Benares, and Sir Dinkar Rao in 1862.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "In which year was the Durand Line drawn demarcating British India (now Pakistan) and Afghanistan?",
        "options": [
          "1873",
          "1879",
          "1893",
          "1905"
        ],
        "correctIndex": 2,
        "explanation": "The Durand Commission drew the Durand Line in 1893 during Lord Lansdowne's viceroyalty (NOT 1873).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which Viceroy passed the Indian Arms Act (1878) prohibiting Indians from carrying arms without a licence?",
        "options": [
          "Lord Ripon",
          "Lord Lytton",
          "Lord Mayo",
          "Lord Curzon"
        ],
        "correctIndex": 1,
        "explanation": "Lord Lytton passed both the Vernacular Press Act and the Arms Act in 1878.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "What new right did the Indian Councils Act 1892 grant to legislative council members?",
        "options": [
          "Voting on the entire Budget",
          "Discussing the Budget & asking questions (no vote)",
          "Moving No-Confidence motions",
          "Passing Constitutional Amendments"
        ],
        "correctIndex": 1,
        "explanation": "The 1892 Act permitted Budget discussion and asking questions (without voting or supplementary questions).",
        "examTag": "Practice MCQ",
        "isPyq": false
      }
    ]
  },
  {
    "id": "ch-history-09",
    "moduleId": "mod-modern-history",
    "slug": "formation-of-inc-and-moderate-phase",
    "chapterNumber": 9,
    "title": "Formation of INC & Moderate Phase (1885–1905)",
    "summary": "Formation of the Indian National Congress (1885), A. O. Hume, W. C. Bonnerjee, key Moderate leaders (Dadabhai Naoroji, G. Subramania Iyer), and the 1st & 2nd Factory Acts (1881, 1891).",
    "readTimeMinutes": 7,
    "sortOrder": 90,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">1. Birth of Indian National Congress (1885)</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>Date &amp; Venue:</strong> <mark>28 December 1885</mark>, Gokuldas Tejpal Sanskrit College, <strong>Bombay</strong> (shifted from Poona due to cholera)</li>\n        <li><strong>Delegates:</strong> <strong>72 delegates</strong> attended the inaugural session</li>\n        <li><strong>Founder / Gen. Sec.:</strong> <strong>A. O. Hume</strong> (retired ICS; <em>&ldquo;Father of Indian Ornithology&rdquo;</em>; book: <em>The Nests and Eggs of Indian Birds</em>)</li>\n        <li><strong>1st President:</strong> <mark class=\"hand-blue\">W. C. Bonnerjee</mark> · <strong>Viceroy:</strong> <strong>Lord Dufferin</strong></li>\n        <li><strong>Safety Valve Theory:</strong> Lala Lajpat Rai claimed Hume formed INC to vent unrest safely (debated by historians)</li>\n      </ul>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">1st 4 INC Presidents!</span>\n      Trick: <b>B – N – T – Y</b><br />\n      1885 <b>B</b>onnerjee (Bombay)<br />\n      1886 <b>N</b>aoroji (Calcutta — 1st Parsi)<br />\n      1887 <b>T</b>yabji (Madras — 1st Muslim)<br />\n      1888 <b>Y</b>ule (Allahabad — 1st English)\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">2. Aims &amp; Key Moderate Leaders (1885–1905)</h2>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Aims:</strong> Democratic nationalist movement · Politically educate Indians · Anti-colonial ideology · Build pan-India leadership &amp; common economic programme</li>\n        <li><strong>Dadabhai Naoroji:</strong> <em>Grand Old Man of India</em> · 1st Indian MP in British Parliament · Drain Theory (<em>Poverty &amp; Un-British Rule</em>)</li>\n        <li><strong>G. Subramania Iyer:</strong> <em>Grand Old Man of South India</em> · Founded <strong>The Hindu</strong> (English), <strong>Swadesamitran</strong> (Tamil) &amp; <strong>Madras Mahajana Sabha</strong></li>\n        <li><strong>Others:</strong> Pherozeshah Mehta, Surendranath Banerjee, Gopal Krishna Gokhale, Dinshaw Wacha, R. C. Dutt</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval\">\n      <strong>Moderate Method: 3 Ps</strong>\n      <b>P</b>rayer · <b>P</b>etition · <b>P</b>rotest<br />\n      (Constitutional, peaceful — no mass boycott yet!)\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">3. Factory Acts Comparison (1881 vs 1891)</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Feature</th>\n        <th>1st Factory Act (1881)</th>\n        <th>2nd Factory Act (1891)</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Viceroy</strong></td><td><strong>Lord Ripon</strong></td><td><strong>Lord Lansdowne</strong></td></tr>\n      <tr><td><strong>Min. Child Age</strong></td><td><strong>7 years</strong> (7–12 yrs = max 9 hrs)</td><td><strong>9 years</strong> (9–14 yrs = max 7 hrs)</td></tr>\n      <tr><td><strong>Women's Hours</strong></td><td>Not fixed</td><td>Max <strong>11 hrs/day</strong> (+ 1.5 hr break)</td></tr>\n      <tr><td><strong>Rest / Leave</strong></td><td>4 holidays/month; fence machinery</td><td><strong>Weekly holiday for ALL</strong>; 0.5 hr break</td></tr>\n      <tr><td><strong>Exclusion Trap!</strong></td><td>Applied to 100+ workers</td><td><mark class=\"hand-pink\">Did NOT apply to tea &amp; coffee plantations</mark></td></tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>INC 1885:</strong> 72 delegates, Bombay</div>\n      <div>&#x2713; <strong>1st 4 Presidents:</strong> B – N – T – Y</div>\n      <div>&#x2713; <strong>Viceroy (1885):</strong> Lord Dufferin</div>\n      <div>&#x2713; <strong>The Hindu founder:</strong> G. Subramania Iyer</div>\n      <div>&#x2713; <strong>1st Factory (1881):</strong> Ripon (age 7)</div>\n      <div>&#x2713; <strong>2nd Factory (1891):</strong> Lansdowne (age 9)</div>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">4. Assertion–Reason Practice</h2>\n  <div class=\"hand-row\">\n    <div class=\"hand-mcq\">\n      <p><strong>A:</strong> A. O. Hume was the first President of the Indian National Congress in 1885.</p>\n      <p><strong>R:</strong> W. C. Bonnerjee presided over the inaugural Bombay session while Hume served as General Secretary.</p>\n      <ul class=\"hand-list\">\n        <li>(a) Both A &amp; R true and R explains A</li>\n        <li>(b) Both true, R does not explain A</li>\n        <li>(c) A true, R false</li>\n        <li>(d) A false, R true</li>\n      </ul>\n      <span class=\"hand-ans\">Ans: (d)</span>\n    </div>\n    <div class=\"hand-oval-blue\">\n      <strong>Exam Trap Check!</strong>\n      A. O. Hume was <strong>founder &amp; General Secretary</strong> — he was <strong>NEVER</strong> President of the INC!\n    </div>\n  </div>\n</div>",
    "keyTakeaways": [
      "INC was founded on 28 December 1885 at Gokuldas Tejpal Sanskrit College, Bombay (72 delegates) during Viceroy Lord Dufferin's tenure.",
      "A. O. Hume (retired ICS officer, 'Father of Indian Ornithology') was the founder & first General Secretary; W. C. Bonnerjee was the first President.",
      "Moderate methods ('3 Ps'): Prayer, Petition, Protest — exposed economic drain (Dadabhai Naoroji) & founded newspapers like The Hindu and Swadesamitran (G. Subramania Iyer).",
      "Factory Acts: 1st Act (1881, Ripon — child age 7–12, 9 hrs); 2nd Act (1891, Lansdowne — child age 9–14, women 11 hrs, weekly holiday; excluded tea & coffee plantations)."
    ],
    "quiz": [
      {
        "question": "Who was the first President of the Indian National Congress (1885)?",
        "options": [
          "A. O. Hume",
          "W. C. Bonnerjee",
          "Dadabhai Naoroji",
          "Badruddin Tyabji"
        ],
        "correctIndex": 1,
        "explanation": "W. C. Bonnerjee presided over the inaugural session (1885, Bombay); A. O. Hume was founder & General Secretary.",
        "examTag": "Gujarat PSI (2017)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/who-was-the-first-president-of-the-indian-national--693029ff0ac3e11680bdb819"
      },
      {
        "question": "In which year did Womesh Chunder Bonnerjee preside over the first session of the Indian National Congress?",
        "options": [
          "1883",
          "1885",
          "1886",
          "1887"
        ],
        "correctIndex": 1,
        "explanation": "The inaugural INC session met on 28 December 1885 at Gokuldas Tejpal Sanskrit College, Bombay (72 delegates).",
        "examTag": "DSSSB TGT (2025)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/in-which-year-did-womesh-chandra-bonnerjee-preside--69a58ade6f05d74f7035f575"
      },
      {
        "question": "Where was the first session of the Indian National Congress held in 1885?",
        "options": [
          "Calcutta",
          "Poona",
          "Bombay",
          "Madras"
        ],
        "correctIndex": 2,
        "explanation": "Originally planned at Poona, the venue shifted to Bombay due to a cholera outbreak.",
        "examTag": "WBCS Prelims (2019)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/the-first-session-of-the-indian-national-congress--5f743b5dc0c9d04fbcf369e2"
      },
      {
        "question": "During whose tenure was the First Factory Act (1881) passed to improve labour conditions?",
        "options": [
          "Lord Lytton",
          "Lord Ripon",
          "Lord Lansdowne",
          "Lord Curzon"
        ],
        "correctIndex": 1,
        "explanation": "Lord Ripon passed the First Factory Act (1881) barring child labour under age 7 and limiting 7–12 yr olds to 9 hrs/day.",
        "examTag": "KSP Civil SI (2020)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/the-first-factory-act-in-india-to-improve-labor-co--60797c9894ff53a9bd7f92f6"
      },
      {
        "question": "Who was the Viceroy of India when the Indian National Congress was founded in 1885?",
        "options": [
          "Lord Ripon",
          "Lord Dufferin",
          "Lord Lytton",
          "Lord Lansdowne"
        ],
        "correctIndex": 1,
        "explanation": "Lord Dufferin was Viceroy (1884–88) during the founding of INC in December 1885.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who was the first Muslim President of the Indian National Congress (Madras, 1887)?",
        "options": [
          "Rahimtulla Sayani",
          "Badruddin Tyabji",
          "Maulana Azad",
          "M. A. Ansari"
        ],
        "correctIndex": 1,
        "explanation": "First 4 Presidents trick (B–N–T–Y): Bonnerjee (1885), Naoroji (1886), Tyabji (1887), George Yule (1888).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who was the first English / non-Indian President of the INC (Allahabad, 1888)?",
        "options": [
          "A. O. Hume",
          "William Wedderburn",
          "George Yule",
          "Henry Cotton"
        ],
        "correctIndex": 2,
        "explanation": "George Yule presided over the 1888 Allahabad session; A. O. Hume never served as INC President.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which Moderate leader, known as the 'Grand Old Man of South India', founded 'The Hindu' and 'Swadesamitran'?",
        "options": [
          "Dadabhai Naoroji",
          "G. Subramania Iyer",
          "P. Ananda Charlu",
          "Surendranath Banerjee"
        ],
        "correctIndex": 1,
        "explanation": "G. Subramania Iyer founded The Hindu (English), Swadesamitran (Tamil), and the Madras Mahajana Sabha.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "A. O. Hume is also remembered in science as the 'Father of Indian ______'?",
        "options": [
          "Botany",
          "Ornithology",
          "Geology",
          "Archaeology"
        ],
        "correctIndex": 1,
        "explanation": "A. O. Hume authored 'The Nests and Eggs of Indian Birds' and is called the Father of Indian Ornithology.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "The Second Factory Act (1891), passed under Lord Lansdowne, raised the minimum age of child labour from 7 to:",
        "options": [
          "8 years",
          "9 years",
          "12 years",
          "14 years"
        ],
        "correctIndex": 1,
        "explanation": "The 1891 Act set minimum child age at 9 (max 7 hrs for 9–14), women at 11 hrs, and added a weekly holiday.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which sector was explicitly EXCLUDED from the Second Factory Act of 1891?",
        "options": [
          "Cotton mills",
          "Jute mills",
          "Tea & coffee plantations",
          "Railways"
        ],
        "correctIndex": 2,
        "explanation": "The Second Factory Act (1891) did NOT apply to tea and coffee plantations.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "How many delegates attended the inaugural session of the Indian National Congress in 1885?",
        "options": [
          "52",
          "72",
          "96",
          "108"
        ],
        "correctIndex": 1,
        "explanation": "72 delegates from across India attended the first INC session in Bombay in December 1885.",
        "examTag": "Practice MCQ",
        "isPyq": false
      }
    ]
  },
  {
    "id": "ch-history-10",
    "moduleId": "mod-modern-history",
    "slug": "curzon-partition-of-bengal-swadeshi",
    "chapterNumber": 10,
    "title": "Lord Curzon, Partition of Bengal & Swadeshi (1899–1909)",
    "summary": "Lord Curzon's Acts (Ancient Monuments & Official Secrets 1904), Partition of Bengal (1905), Swadeshi & Boycott, Lal-Bal-Pal & Aurobindo, Muslim League (1906), and Surat Split (1907).",
    "readTimeMinutes": 8,
    "sortOrder": 100,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">1. Lord Curzon's Key Acts (1899–1905)</h2>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Indian Universities Act (1904):</strong> Tightened govt control over universities (<em>Raleigh Comm. 1902</em>)</li>\n        <li><strong>Official Secrets Act (1904):</strong> Restricted Indian press from leaking govt procedures</li>\n        <li><mark class=\"hand-green\">Ancient Monuments Preservation Act (1904):</mark> Obligated govt &amp; local bodies to protect historical monuments &amp; archaeological sites</li>\n        <li><strong>Partition of Bengal (16 Oct 1905):</strong> Official reason = administrative ease (78M people); real motive = <mark class=\"hand-pink\">Divide &amp; Rule</mark></li>\n      </ul>\n    </div>\n    <div class=\"hand-oval\">\n      <strong>Partition Split (1905)</strong>\n      <b>West Bengal:</b> Hindu majority (incl. Bihar &amp; Odisha)<br />\n      <b>East Bengal &amp; Assam:</b> Muslim majority (HQ: Dhaka)\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">2. Swadeshi Movement &amp; Extremist Leaders</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>Boycott &amp; Swadeshi:</strong> Bonfires of foreign cloth · Indigenous mills, banks &amp; national schools · <strong>Raksha Bandhan</strong> (<em>Rabindranath Tagore</em>)</li>\n        <li><strong>Lal–Bal–Pal + Aurobindo:</strong> Lala Lajpat Rai (Punjab) · Bal Gangadhar Tilak (Maharashtra) · Bipin Chandra Pal (<em>The Soul of India</em>) · <strong>Aurobindo Ghosh</strong> (later retired to <strong>Pondicherry</strong>)</li>\n        <li><strong>British Repression:</strong> Banned cry of <em>Vande Mataram</em>; students expelled; Lal-Bal-Pal &amp; Aurobindo jailed/deported</li>\n        <li><strong>Limitations:</strong> Mostly upper/middle-class &amp; urban; weak peasant reach; difficult to sustain at peak</li>\n      </ul>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">Muslim Participation!</span>\n      Key Muslim Swadeshi leaders:<br />\n      &#x2713; Barrister <strong>Abdul Rasul</strong><br />\n      &#x2713; <strong>Liaqat Hussain</strong><br />\n      &#x2713; <strong>Guznavi</strong> &amp; <strong>Maulana Azad</strong><br />\n      <small>Majority upper-class stayed aloof under Nawab Salimullah (Dhaka)</small>\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">3. Muslim League (1906) &amp; Surat Split (1907)</h2>\n      <ul class=\"hand-list\">\n        <li><strong>Simla Deputation (1 Oct 1906):</strong> Led by <strong>Aga Khan</strong> met Viceroy Minto &rarr; demanded <strong>separate electorates</strong></li>\n        <li><strong>All-India Muslim League (30 Dec 1906, Dhaka):</strong> Founded by <strong>Nawab Salimullah</strong>, <strong>Aga Khan III</strong> &amp; <strong>Mohsin-ul-Mulk</strong></li>\n        <li><mark class=\"hand-pink\">Surat Split (Dec 1907, River Tapti):</mark> 23rd INC Session; President <strong>Dr. Rash Behari Ghosh</strong> &rarr; INC split into <strong>Moderates</strong> (<em>Gokhale, Pherozeshah Mehta</em>) vs <strong>Extremists</strong> (<em>Tilak, Lal-Bal-Pal</em>) over extending Swadeshi nationwide</li>\n        <li>Reunited only at the <strong>Lucknow Pact (1916)</strong>!</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval-green\">\n      <strong>Memory Trick: 1904–1907</strong>\n      <b>04</b> Monuments/Secrets<br />\n      <b>05</b> Partition (16 Oct)<br />\n      <b>06</b> League (Dhaka, 30 Dec)<br />\n      <b>07</b> Surat Split (R. B. Ghosh)\n    </div>\n  </div>\n</div>\n\n[[visual:history-timeline-1857-1909]]\n\n<div class=\"hand-sheet\">\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>Monuments Act:</strong> 1904 (Curzon)</div>\n      <div>&#x2713; <strong>Partition date:</strong> 16 Oct 1905</div>\n      <div>&#x2713; <strong>Muslim League:</strong> 30 Dec 1906 (Dhaka)</div>\n      <div>&#x2713; <strong>Surat Split:</strong> Dec 1907 (R. B. Ghosh)</div>\n      <div>&#x2713; <strong>Book:</strong> The Soul of India (B. C. Pal)</div>\n      <div>&#x2713; <strong>Reunited:</strong> Lucknow Pact (1916)</div>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">4. Assertion–Reason Practice</h2>\n  <div class=\"hand-row\">\n    <div class=\"hand-mcq\">\n      <p><strong>A:</strong> The Indian National Congress split into Moderates and Extremists at the Surat Session of 1907.</p>\n      <p><strong>R:</strong> Extremists wanted Swadeshi and Boycott expanded across all of India, whereas Moderates favoured keeping it confined to Bengal via constitutional means.</p>\n      <ul class=\"hand-list\">\n        <li>(a) Both A &amp; R true and R explains A</li>\n        <li>(b) Both true, R does not explain A</li>\n        <li>(c) A true, R false</li>\n        <li>(d) A false, R true</li>\n      </ul>\n      <span class=\"hand-ans\">Ans: (a)</span>\n    </div>\n    <div class=\"hand-oval-blue\">\n      <strong>Exam Trap Check!</strong>\n      Don't confuse <strong>Rash Behari <u>Ghosh</u></strong> (President at Surat Split 1907) with <strong>Rash Behari <u>Bose</u></strong> (revolutionary, INA/Azad Hind)!\n    </div>\n  </div>\n</div>",
    "keyTakeaways": [
      "Lord Curzon (1899–1905) passed the Indian Universities Act (1904), Official Secrets Act (1904), and Ancient Monuments Preservation Act (1904).",
      "Partition of Bengal took effect on 16 October 1905 (divided into Hindu-majority West Bengal & Muslim-majority East Bengal & Assam); annulled in 1911.",
      "Swadeshi & Boycott erupted under Extremists (Lal–Bal–Pal + Aurobindo Ghosh); Tagore observed Raksha Bandhan for unity.",
      "All-India Muslim League formed on 30 December 1906 at Dhaka (Nawab Salimullah, Aga Khan III, Mohsin-ul-Mulk); Surat Split (1907) divided INC into Moderates & Extremists under Rash Behari Ghosh."
    ],
    "quiz": [
      {
        "question": "In which year was Bengal partitioned by Lord Curzon?",
        "options": [
          "1903",
          "1905",
          "1906",
          "1911"
        ],
        "correctIndex": 1,
        "explanation": "Lord Curzon enforced the Partition of Bengal on 16 October 1905, sparking the Swadeshi & Boycott movements.",
        "examTag": "Telangana HC (2025)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/when-was-bengal-partitioned--69851d2727307c1760e331f5"
      },
      {
        "question": "Arrange in chronological order: 1. Partition of Bengal  2. Muslim League formed  3. Surat Split",
        "options": [
          "1 – 2 – 3",
          "2 – 1 – 3",
          "1 – 3 – 2",
          "3 – 2 – 1"
        ],
        "correctIndex": 0,
        "explanation": "Partition of Bengal (16 Oct 1905) → Muslim League at Dhaka (30 Dec 1906) → Surat Split (Dec 1907).",
        "examTag": "TGPSC AEE (2023)",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/what-is-the-correct-chronological-order-first-to--6a27ebe59f43b9e90222abe2"
      },
      {
        "question": "Who presided over the historic Surat Split session of the INC in December 1907?",
        "options": [
          "Dadabhai Naoroji",
          "Dr. Rash Behari Ghosh",
          "B. G. Tilak",
          "G. K. Gokhale"
        ],
        "correctIndex": 1,
        "explanation": "Dr. Rash Behari Ghosh presided over the 1907 Surat session on the banks of River Tapti (not Rash Behari Bose).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Where was the All-India Muslim League founded on 30 December 1906?",
        "options": [
          "Aligarh",
          "Simla",
          "Dhaka (Dacca)",
          "Lucknow"
        ],
        "correctIndex": 2,
        "explanation": "Nawab Salimullah of Dhaka, Aga Khan III, and Mohsin-ul-Mulk founded the Muslim League in Dhaka on 30 Dec 1906.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which Viceroy passed the Ancient Monuments Preservation Act (1904) and Official Secrets Act (1904)?",
        "options": [
          "Lord Minto II",
          "Lord Curzon",
          "Lord Hardinge II",
          "Lord Ripon"
        ],
        "correctIndex": 1,
        "explanation": "Lord Curzon passed the Indian Universities Act, Official Secrets Act, and Ancient Monuments Preservation Act all in 1904.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who called for observing 'Raksha Bandhan' as a symbol of Hindu–Muslim unity during the Partition of Bengal (1905)?",
        "options": [
          "Aurobindo Ghosh",
          "Rabindranath Tagore",
          "Bipin Chandra Pal",
          "Surendranath Banerjee"
        ],
        "correctIndex": 1,
        "explanation": "Rabindranath Tagore urged Hindus and Muslims to tie rakhis on 16 October 1905 to demonstrate unity against partition.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who authored the nationalist book 'The Soul of India'?",
        "options": [
          "Lala Lajpat Rai",
          "Bipin Chandra Pal",
          "Aurobindo Ghosh",
          "Dadabhai Naoroji"
        ],
        "correctIndex": 1,
        "explanation": "Moderate-turned-Extremist leader Bipin Chandra Pal authored 'The Soul of India'.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "After his imprisonment during Swadeshi, Aurobindo Ghosh retired to which French territory for spiritual pursuits?",
        "options": [
          "Chandernagore",
          "Pondicherry",
          "Mahe",
          "Goa"
        ],
        "correctIndex": 1,
        "explanation": "Aurobindo Ghosh moved to French-held Pondicherry and focused on philosophy and yoga.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which delegation met Viceroy Lord Minto on 1 October 1906 demanding separate electorates for Muslims?",
        "options": [
          "Dhaka Deputation",
          "Simla Deputation",
          "Lucknow Pact",
          "Aligarh Mission"
        ],
        "correctIndex": 1,
        "explanation": "Led by Aga Khan, the Simla Deputation demanded separate electorates, later granted under Morley–Minto Reforms (1909).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "At which session did the Moderates and Extremists finally reunite after the 1907 Surat Split?",
        "options": [
          "Calcutta (1911)",
          "Lucknow (1916)",
          "Nagpur (1920)",
          "Lahore (1929)"
        ],
        "correctIndex": 1,
        "explanation": "After nine years of split, Moderates and Extremists reunited at the Lucknow Session (1916) alongside the Lucknow Pact.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "In which year was the Partition of Bengal officially annulled?",
        "options": [
          "1909",
          "1911",
          "1916",
          "1919"
        ],
        "correctIndex": 1,
        "explanation": "King George V announced the annulment of the Partition of Bengal and shift of capital to Delhi at the Delhi Durbar (1911).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which of the following Muslim leaders actively participated in the Swadeshi Movement?",
        "options": [
          "Abdul Rasul & Liaqat Hussain",
          "Nawab Salimullah",
          "Lord Minto",
          "None of the above"
        ],
        "correctIndex": 0,
        "explanation": "Barrister Abdul Rasul, Liaqat Hussain, Guznavi, and Maulana Azad supported Swadeshi despite upper-class abstention.",
        "examTag": "Practice MCQ",
        "isPyq": false
      }
    ]
  }
];
