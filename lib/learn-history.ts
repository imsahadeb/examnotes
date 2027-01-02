import type { LearningChapter } from "./types";

type SeedChapter = Omit<LearningChapter, "createdAt" | "updatedAt">;

export const HISTORY_CHAPTERS: SeedChapter[] = [
  {
    "id": "ch-history-00",
    "moduleId": "mod-modern-history",
    "slug": "advent-of-europeans-in-india",
    "chapterNumber": 1,
    "title": "Advent of Europeans in India (1498–1740)",
    "summary": "How Vasco da Gama and the Portuguese reached India, exact arrival order (Portuguese, Dutch, English, Danes, French), first to come and last to leave, first and major factories, key leaders, and the Battle of Colachel.",
    "readTimeMinutes": 8,
    "sortOrder": 10,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">1. Why Europeans Came &amp; Vasco da Gama (1498)</h2>\n      <figure class=\"hand-float-fig\"><img src=\"/learn/history-leaders/vasco-da-gama.jpg\" alt=\"Vasco da Gama\" loading=\"lazy\" /><figcaption>Vasco da Gama<span>Calicut, 1498</span></figcaption></figure>\n  \n\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>Trigger:</strong> Fall of <strong>Constantinople (1453)</strong> to Ottoman Turks blocked old land spice routes to Europe</li>\n        <li><strong>1487–88:</strong> Portuguese sailor <strong>Bartolomeu Dias</strong> rounded the southern tip of Africa (<em>Cape of Good Hope</em>)</li>\n        <li><mark>Vasco da Gama (May 1498):</mark> Sailed around Cape of Good Hope, guided across the Indian Ocean by Gujarati pilot <strong>Abdul Majid</strong> (from Malindi, East Africa)</li>\n        <li>Landed at <strong>Calicut (Kozhikode, Kerala)</strong> — welcomed by Hindu ruler <strong>Zamorin (Samudri)</strong></li>\n        <li>Carried black pepper &amp; spices back to Portugal — earned ~<strong>60 times</strong> the cost of his voyage!</li>\n        <li><strong>Later voyages:</strong> 2nd voyage (1502) &middot; 3rd voyage (1524, appointed Viceroy; <strong>died at Cochin</strong>, Dec 1524)</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval\">\n      <strong>Arrival Order: P – D – E – Dan – Fren</strong>\n      <b>1. P</b>ortuguese (1498)<br />\n      <b>2. D</b>utch (1605)<br />\n      <b>3. E</b>nglish (1608 / 1611 / 1613)<br />\n      <b>4. Dan</b>es (1620)<br />\n      <b>5. Fren</b>ch (1668)\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">2. Company Formation vs. Arrival in India (Exam Trap!)</h2>\n      <table class=\"hand-table\">\n        <thead>\n          <tr>\n            <th>Power</th>\n            <th>Company Formed</th>\n            <th>Arrived / 1st Factory</th>\n            <th>Left India</th>\n          </tr>\n        </thead>\n        <tbody>\n          <tr><td><strong>Portuguese</strong></td><td>Estado da India (1505)</td><td><strong>1498</strong> (Calicut landing)</td><td><strong>1961</strong> (Goa — <em>LAST!</em>)</td></tr>\n          <tr><td><strong>Dutch</strong></td><td>VOC (<strong>1602</strong>)</td><td><strong>1605</strong> (Masulipatnam)</td><td>1759 defeat / <strong>1825</strong> treaty</td></tr>\n          <tr><td><strong>English</strong></td><td>EIC (<strong>1600</strong>)</td><td>1608 / <strong>1611</strong> (T) / <strong>1613</strong> (P)</td><td><strong>15 Aug 1947</strong></td></tr>\n          <tr><td><strong>Danes</strong></td><td>Danish EIC (1616)</td><td><strong>1620</strong> (Tranquebar, TN)</td><td><strong>1845</strong> (<em>sold</em> to British)</td></tr>\n          <tr><td><strong>French</strong></td><td>French EIC (1664)</td><td><strong>1668</strong> (Surat)</td><td><strong>1954</strong> (de facto) / 1962 (de jure)</td></tr>\n        </tbody>\n      </table>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">First In, Last Out!</span>\n      <strong>First to come:</strong> Portuguese (<strong>1498</strong>)<br />\n      <strong>Last to leave:</strong> Portuguese (<strong>19 Dec 1961</strong>, <em>Operation Vijay</em> liberated Goa, Daman &amp; Diu — ~463 yrs!)<br />\n      <small><strong>Trap:</strong> EIC formed in 1600 (before Dutch VOC in 1602), yet the <strong>Dutch came to India first</strong> (1605)!</small>\n    </div>\n  </div>\n</div>\n\n[[visual:history-european-chronology]]\n[[visual:history-map-european-factories]]\n\n<div class=\"hand-sheet\">\n  <h2 class=\"hand-sec\">3. The Portuguese (1498–1961) — Key Viceroys &amp; Contributions</h2>\n  <div class=\"hand-row\">\n    <div>\n      <ul class=\"hand-list\">\n        <li><strong>Early Factories &amp; Forts:</strong> Initial post at <strong>Calicut (1500)</strong> by <em>Pedro Álvares Cabral</em> &rarr; <mark>1st permanent: Cochin (1503)</mark> (<em>Fort Emmanuel</em>) &rarr; <mark class=\"hand-blue\">2nd: Cannanore (1505)</mark></li>\n        <li><strong>Francisco de Almeida (1505–09):</strong> <strong>1st Portuguese Viceroy of India</strong> &middot; introduced <strong>Blue Water Policy</strong> (naval supremacy over land forts) &amp; <strong>Cartaz System</strong> (sea-trade permit/pass)</li>\n        <li><strong>Alfonso de Albuquerque (1509–15):</strong> <strong>Real founder</strong> of Portuguese power &middot; <mark class=\"hand-pink\">Captured Goa (1510)</mark> from <em>Yusuf Adil Shah</em> of Bijapur &middot; abolished <strong>Sati</strong> in Goa &middot; encouraged mixed marriages</li>\n        <li><strong>Nino da Cunha (1529–38):</strong> Shifted capital from <strong>Cochin &rarr; Goa (1530)</strong>; acquired <strong>Bassein &amp; Diu</strong></li>\n        <li><strong>Other bases:</strong> Daman (1559), Salsette, Bombay (gifted as dowry 1661), <strong>Hooghly</strong> (expelled by Shah Jahan, 1632)</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval-green\">\n      <strong>Portuguese Contributions</strong>\n      &#x2713; 1st <strong>Printing Press</strong> in Goa (1556)<br />\n      &#x2713; Crops: <strong>Tobacco, Potato, Tomato, Chilli, Cashew, Papaya, Pineapple, Maize</strong><br />\n      &#x2713; Ship-building &amp; Gothic architecture<br />\n      &#x2713; <strong>Exit:</strong> Operation Vijay (19 Dec 1961)\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">4. Dutch, English, Danes &amp; French — Where They Settled &amp; Key People</h2>\n  <div class=\"hand-row\">\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:4px;\">Dutch (VOC, 1602)</h3>\n      <ul class=\"hand-list\">\n        <li><strong>1st Factory:</strong> <mark>Masulipatnam (1605)</mark> in Andhra (by <em>Van der Hagen</em>)</li>\n        <li><strong>Other Settlements:</strong> Pulicat (1610, <em>Fort Geldria</em> — early HQ), Surat (1616), Chinsurah/Bengal (1653, <em>Fort Gustavus</em>), Nagapattinam (1658 — HQ from 1690), Cochin (1663)</li>\n        <li><strong>Key People:</strong> <em>Cornelis de Houtman</em> (1st Dutchman to reach East Indies, 1596), <em>Pieter Both</em> (1st Gov.-Gen.)</li>\n        <li><mark class=\"hand-pink\">Battle of Colachel (1741):</mark> Dutch decisively defeated by <strong>Marthanda Varma</strong> (Kingdom of Travancore) — shattered Dutch dream in South India!</li>\n        <li><strong>Battle of Bedara / Chinsurah (1759):</strong> Defeated by British EIC &rarr; shifted focus to Indonesia (remaining Indian posts exchanged by 1825)</li>\n      </ul>\n    </div>\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:4px;\">Danes (Danish EIC, 1616)</h3>\n      <ul class=\"hand-list\">\n        <li><strong>1st Factory:</strong> <mark class=\"hand-blue\">Tranquebar / Tharangambadi (Tamil Nadu, 1620)</mark> — obtained by <em>Ove Gjedde</em> from Raghunatha Nayak of Tanjore</li>\n        <li><strong>Bengal Base:</strong> <strong>Serampore / Frederiknagore (1755)</strong> — became HQ &amp; famous for <em>William Carey's</em> Serampore Mission press</li>\n        <li><strong>Exit (Sell):</strong> <strong>Sold</strong> all Indian settlements (Tranquebar, Serampore, Nicobar) to the <strong>British in 1845</strong></li>\n      </ul>\n      <div class=\"hand-oval-blue\" style=\"margin-top:10px;\">\n        <strong>Dutch Downfall Twin Battles</strong>\n        <b>1741 — Colachel:</b> vs Marthanda Varma<br />\n        <b>1759 — Bedara:</b> vs British EIC\n      </div>\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:4px;\">English (EIC, 31 Dec 1600 — Charter of Queen Elizabeth I)</h3>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>1st Overland Traveller:</strong> <em>John Mildenhall</em> (1599, Akbar's court)</li>\n        <li><strong>1608:</strong> <strong>Capt. William Hawkins</strong> (ship <em>Hector</em>) visited Jahangir (called him <em>English Khan</em>) — Portuguese blocked Surat permission</li>\n        <li><strong>Factories:</strong> <mark>Temporary (T) — Machilipatnam (1611)</mark> &middot; <strong>Battle of Swally (1612)</strong> (<em>Thomas Best</em> beat Portuguese) &rarr; <mark class=\"hand-green\">Permanent (Perm) — Surat (1613)</mark> (<em>Thomas Aldworth</em>)</li>\n        <li><strong>1615–19:</strong> <strong>Sir Thomas Roe</strong> (ambassador of King James I) won royal farmans from Jahangir for trade across Mughal India</li>\n        <li><strong>3 Presidencies:</strong> <strong>Madras (1639)</strong> — <em>Francis Day</em> (<em>Fort St. George</em>) &middot; <strong>Bombay (1668)</strong> — leased from Charles II for £10/yr (<em>Gerald Aungier</em>) &middot; <strong>Calcutta (1690)</strong> — <em>Job Charnock</em> (Sutanuti, Gobindapur, Kalikata; <em>Fort William</em>)</li>\n        <li><strong>1717 Farman:</strong> <em>Farrukhsiyar's Farman</em> (via <em>John Surman</em>, translator <em>Khwaja Sarhad</em> &amp; surgeon <em>Dr. William Hamilton</em>, who cured the Emperor) — called <em>&ldquo;Magna Carta of EIC&rdquo;</em> (Robert Orme). Granted duty-free trade in <strong>Bengal</strong> (₹3,000/yr + <strong><em>dastaks</em></strong> + 38 Calcutta villages), <strong>Surat</strong> (₹10,000/yr), <strong>Hyderabad</strong> (nominal dues confirmed) &amp; <strong>Bombay mint coins</strong> valid across Mughal India &rarr; see <strong>Ch. 3</strong> for <em>dastak</em> misuse &amp; Bengal Nawabs!</li>\n      </ul>\n    </div>\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:4px;\">French (French EIC, 1664 — last major rival)</h3>\n      <ul class=\"hand-list\">\n        <li><strong>Founded by:</strong> <strong>Jean-Baptiste Colbert</strong> (finance minister of King Louis XIV) — state-controlled company</li>\n        <li><strong>1st Factory:</strong> <mark>Surat (1668)</mark> — set up by <strong>Francois Caron</strong></li>\n        <li><strong>2nd Factory:</strong> <strong>Masulipatnam (1669)</strong> — by <em>Marcara</em></li>\n        <li><strong>Headquarters:</strong> <strong>Pondicherry (1673–74)</strong> — founded by <strong>Francois Martin</strong> (<em>Fort Louis</em>)</li>\n        <li><strong>Other bases:</strong> <strong>Chandernagore</strong> (Bengal, 1673/90), Mahe (1725), Yanam (1723/31), Karaikal (1739)</li>\n        <li><strong>Bridge to Ch. 2:</strong> Under <strong>Dupleix</strong> (1742), French turned commercial rivalry into the 3 Carnatic Wars</li>\n        <li><strong>Exit:</strong> Chandernagore (1949/52); Pondicherry, Karaikal, Mahe, Yanam — de facto <strong>1 Nov 1954</strong>, de jure <strong>1962</strong></li>\n      </ul>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">5. Master Comparison Table — All 5 European Powers</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Power (Order)</th>\n        <th>First / Key Factories</th>\n        <th>Main HQ</th>\n        <th>Important People</th>\n        <th>End / Departure</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>1. Portuguese</strong><br /><em>(1498)</em></td><td>1st Cochin (1503), 2nd Cannanore (1505), Goa, Diu, Daman, Hooghly</td><td>Cochin &rarr; <strong>Goa (1530)</strong></td><td>Vasco da Gama, Cabral, <strong>Almeida</strong>, <strong>Albuquerque</strong>, Nino da Cunha</td><td><strong>1961</strong> (Operation Vijay — <em>LAST</em>)</td></tr>\n      <tr><td><strong>2. Dutch</strong><br /><em>(1605)</em></td><td><strong>Masulipatnam (1605)</strong>, Pulicat, Surat, Chinsurah, Nagapattinam</td><td>Pulicat &rarr; Nagapattinam (1690)</td><td>Cornelis de Houtman, Van der Hagen, Pieter Both</td><td>Lost <strong>Colachel (1741)</strong> &amp; Bedara (1759); left 1825</td></tr>\n      <tr><td><strong>3. English</strong><br /><em>(1608/11/13)</em></td><td><strong>Temp:</strong> Machilipatnam (1611)<br /><strong>Perm:</strong> Surat (1613)</td><td>Madras, Bombay, <strong>Calcutta</strong></td><td>Hawkins, Thomas Best, <strong>Thomas Roe</strong>, Francis Day, Job Charnock</td><td><strong>15 Aug 1947</strong> (Independence)</td></tr>\n      <tr><td><strong>4. Danes</strong><br /><em>(1620)</em></td><td><strong>Tranquebar, TN (1620)</strong>, Serampore, Bengal (1755)</td><td>Tranquebar &rarr; Serampore</td><td>Ove Gjedde, William Carey (mission press)</td><td><strong>1845</strong> (<em>Sold</em> to British)</td></tr>\n      <tr><td><strong>5. French</strong><br /><em>(1668)</em></td><td><strong>Surat (1668)</strong>, Masulipatnam (1669), Chandernagore, Mahe, Karaikal</td><td><strong>Pondicherry (1673–74)</strong></td><td>Colbert, Francois Caron, <strong>Francois Martin</strong>, Dupleix</td><td><strong>1954</strong> de facto / 1962 de jure</td></tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>Arrival:</strong> P – D – E – Dan – Fren</div>\n      <div>&#x2713; <strong>First in &amp; last out:</strong> Portuguese (1498–1961)</div>\n      <div>&#x2713; <strong>Blue Water / Cartaz:</strong> Almeida</div>\n      <div>&#x2713; <strong>Real founder / Goa 1510:</strong> Albuquerque</div>\n      <div>&#x2713; <strong>Colachel (1741):</strong> Marthanda Varma beat Dutch</div>\n      <div>&#x2713; <strong>Danes exit:</strong> Sold Tranquebar &amp; Serampore (1845)</div>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">6. Assertion–Reason Practice</h2>\n  <div class=\"hand-row\">\n    <div class=\"hand-mcq\">\n      <p><strong>A:</strong> Even though the English East India Company was formed before the Dutch East India Company (VOC), the Dutch established a factory in India earlier than the English.</p>\n      <p><strong>R:</strong> The Dutch VOC (1602) opened its first factory at Masulipatnam in 1605, whereas the English EIC (1600) opened its first temporary factory at Machilipatnam in 1611 and permanent factory at Surat in 1613.</p>\n      <ul class=\"hand-list\">\n        <li>(a) Both A &amp; R true and R explains A</li>\n        <li>(b) Both true, R does not explain A</li>\n        <li>(c) A true, R false</li>\n        <li>(d) A false, R true</li>\n      </ul>\n      <span class=\"hand-ans\">Ans: (a)</span>\n    </div>\n    <div class=\"hand-oval\">\n      <strong>Exam Trap Check!</strong>\n      Portuguese <strong>1st landing</strong> = Calicut (1498, Vasco da Gama), but <strong>1st permanent factory/fort</strong> = <strong>Cochin (1503)</strong> and <strong>2nd</strong> = <strong>Cannanore (1505)</strong>!\n    </div>\n  </div>\n\n  \n</div>",
    "keyTakeaways": [
      "Arrival order trick (P–D–E–Dan–Fren): Portuguese (1498) → Dutch (1605) → English (1608/1611/1613) → Danes (1620) → French (1668). Note the trap: English EIC formed in 1600 (before Dutch VOC in 1602), yet the Dutch arrived and opened a factory first.",
      "Portuguese were both the FIRST to come (1498) and the LAST to leave India (1961 — Goa, Daman & Diu liberated by Operation Vijay on 19 Dec 1961, ending ~463 years of presence).",
      "Vasco da Gama landed at Calicut (Kerala) in May 1498 guided by Gujarati pilot Abdul Majid and was welcomed by ruler Zamorin (Samudri). Portuguese 1st permanent factory/fort was at Cochin (1503) and 2nd at Cannanore (1505).",
      "Francisco de Almeida (1st Portuguese Viceroy, 1505–09) introduced the Blue Water Policy and Cartaz (naval pass) system; Alfonso de Albuquerque (real founder, 1509–15) captured Goa in 1510 and abolished Sati there.",
      "Dutch 1st factory was Masulipatnam (1605); they were decisively defeated by Marthanda Varma (Travancore) in the Battle of Colachel (1741) and by the British at Bedara (1759).",
      "English opened a temporary factory at Machilipatnam (1611) and permanent factory at Surat (1613); Danes settled at Tranquebar, TN (1620) and sold all Indian posts to Britain in 1845; French opened Surat (1668) and made Pondicherry their HQ (1673–74)."
    ],
    "quiz": [
      {
        "question": "Which is the correct chronological order of the arrival of European powers in India?",
        "options": [
          "Portuguese – English – Dutch – Danes – French",
          "Portuguese – Dutch – English – Danes – French",
          "Dutch – Portuguese – English – French – Danes",
          "Portuguese – Dutch – Danes – English – French"
        ],
        "correctIndex": 1,
        "explanation": "Arrival order (P–D–E–Dan–Fren): Portuguese (1498), Dutch (1605), English (1608/1611/1613), Danes (1620), and French (1668).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which European power was BOTH the first to arrive in India and the last to leave?",
        "options": [
          "Dutch",
          "French",
          "Portuguese",
          "Danish"
        ],
        "correctIndex": 2,
        "explanation": "The Portuguese arrived in 1498 (Vasco da Gama at Calicut) and left last on 19 December 1961 when Goa, Daman & Diu were liberated via Operation Vijay.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "At which port did Vasco da Gama land in May 1498, and which Hindu ruler welcomed him?",
        "options": [
          "Cochin — Krishnadevaraya",
          "Calicut — Zamorin (Samudri)",
          "Goa — Yusuf Adil Shah",
          "Surat — Jahangir"
        ],
        "correctIndex": 1,
        "explanation": "Guided by Gujarati pilot Abdul Majid from Malindi, Vasco da Gama landed at Calicut (Kozhikode, Kerala) and was welcomed by the Zamorin.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who introduced the 'Blue Water Policy' and the Cartaz (naval pass) system in India?",
        "options": [
          "Alfonso de Albuquerque",
          "Francisco de Almeida",
          "Nino da Cunha",
          "Pedro Álvares Cabral"
        ],
        "correctIndex": 1,
        "explanation": "Francisco de Almeida (first Portuguese Viceroy of India, 1505–09) introduced the Blue Water Policy to control the Indian Ocean via naval power and Cartaz passes.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who is regarded as the 'real founder' of Portuguese power in India and captured Goa in 1510?",
        "options": [
          "Vasco da Gama",
          "Francisco de Almeida",
          "Alfonso de Albuquerque",
          "Nino da Cunha"
        ],
        "correctIndex": 2,
        "explanation": "Alfonso de Albuquerque (1509–15) captured Goa from Yusuf Adil Shah of Bijapur in 1510 and also abolished Sati in Goa.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Where were the Portuguese first and second permanent factories/forts established in India?",
        "options": [
          "1st Goa, 2nd Surat",
          "1st Cochin (1503), 2nd Cannanore (1505)",
          "1st Masulipatnam, 2nd Pulicat",
          "1st Calicut, 2nd Pondicherry"
        ],
        "correctIndex": 1,
        "explanation": "While Vasco da Gama landed at Calicut (1498), the first permanent Portuguese fort/factory was at Cochin (1503, Fort Emmanuel) and the second at Cannanore (1505). HQ shifted to Goa in 1530 under Nino da Cunha.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "In the Battle of Colachel (1741), which Indian ruler decisively defeated the Dutch East India Company?",
        "options": [
          "Hyder Ali of Mysore",
          "Marthanda Varma of Travancore",
          "Chhatrapati Shivaji",
          "Tipu Sultan"
        ],
        "correctIndex": 1,
        "explanation": "King Marthanda Varma of Travancore defeated the Dutch at Colachel in 1741, permanently checking Dutch political expansion in South India.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which statement correctly describes the English East India Company's first temporary and permanent factories?",
        "options": [
          "Temporary at Surat (1611), permanent at Madras (1639)",
          "Temporary at Machilipatnam (1611), permanent at Surat (1613)",
          "Temporary at Calcutta (1611), permanent at Bombay (1668)",
          "Temporary at Pulicat (1605), permanent at Surat (1608)"
        ],
        "correctIndex": 1,
        "explanation": "The English set up a temporary factory at Machilipatnam (Masulipatnam) in 1611 and their first permanent factory at Surat in 1613 after the Battle of Swally (1612).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which British ambassador obtained royal farmans from Mughal Emperor Jahangir (1615–19) to trade across the empire?",
        "options": [
          "Captain William Hawkins",
          "Sir Thomas Roe",
          "John Mildenhall",
          "Job Charnock"
        ],
        "correctIndex": 1,
        "explanation": "Sir Thomas Roe came as King James I's ambassador to Jahangir's court (1615–19) and succeeded in securing trade farmans after Hawkins had failed earlier in 1608.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Where did the Danish East India Company set up its first factory in India (1620), and how did Danish rule end?",
        "options": [
          "Pondicherry — defeated in Battle of Wandiwash",
          "Masulipatnam — defeated in Battle of Colachel",
          "Tranquebar (Tamil Nadu) — sold all settlements to the British in 1845",
          "Surat — expelled by Shah Jahan in 1632"
        ],
        "correctIndex": 2,
        "explanation": "The Danes established their first factory at Tranquebar (Tamil Nadu) in 1620 and later Serampore (Bengal, 1755); they sold all Indian settlements to the British in 1845.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who founded the French East India Company (1664) and who set up its first Indian factory at Surat (1668)?",
        "options": [
          "Dupleix; Count de Lally",
          "Jean-Baptiste Colbert; Francois Caron",
          "Francois Martin; La Bourdonnais",
          "Louis XIV; Marcara"
        ],
        "correctIndex": 1,
        "explanation": "Jean-Baptiste Colbert founded the French East India Company in 1664. Francois Caron established the first French factory at Surat (1668), and Francois Martin later founded Pondicherry (1673–74).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which European company's formation year is earlier than the Dutch VOC (1602), even though the Dutch opened a factory in India earlier?",
        "options": [
          "French East India Company (1664)",
          "Danish East India Company (1616)",
          "English East India Company (1600)",
          "Swedish East India Company (1731)"
        ],
        "correctIndex": 2,
        "explanation": "The English EIC was chartered on 31 December 1600 — two years before the Dutch VOC (1602) — yet the Dutch set up their first factory at Masulipatnam (1605) before the English.",
        "examTag": "Practice MCQ",
        "isPyq": false
      }
    ]
  },
  {
    "id": "ch-history-01",
    "moduleId": "mod-modern-history",
    "slug": "carnatic-wars-anglo-french-rivalry",
    "chapterNumber": 2,
    "title": "Carnatic Wars & Anglo-French Rivalry (1740–1763)",
    "summary": "How Britain and France clashed across South India in three Carnatic Wars — Adyar, Siege of Arcot, Wandiwash, treaties (Aix-la-Chapelle, Pondicherry, Paris), and why the French lost.",
    "readTimeMinutes": 7,
    "sortOrder": 20,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">1. Background: Anglo-French Rivalry</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li>Early 18th century: <mark>English &amp; French</mark> fought for global commercial supremacy</li>\n        <li>Decline of the <strong>Mughal Empire</strong> dragged both companies into Indian internal politics</li>\n        <li><strong>&ldquo;Carnatic&rdquo;</strong> = European name for the <strong>Coromandel Coast</strong> &amp; its hinterland (Tamil Nadu/Andhra)</li>\n        <li>Rivalry played out mainly in two regions: <mark class=\"hand-blue\">Carnatic</mark> &amp; <mark class=\"hand-green\">Bengal</mark></li>\n      </ul>\n    </div>\n    <div class=\"hand-oval\">\n      <strong>Memory Trick: A – P – P</strong>\n      <b>1st War (1748):</b> Aix-la-Chapelle<br />\n      <b>2nd War (1754):</b> Pondicherry<br />\n      <b>3rd War (1763):</b> Paris\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">2. First Carnatic War (1740–1748)</h2>\n      <ul class=\"hand-list\">\n        <li><strong>Cause:</strong> <em>Austrian War of Succession</em> in Europe</li>\n        <li><strong>Events:</strong> English seized French ships &rarr; <mark>Dupleix</mark> captured Madras with help of <strong>La Bourdonnais</strong> (Mauritius governor)</li>\n        <li>English sought help from <strong>Anwaruddin</strong> (Nawab of Arcot) · French backed <strong>Chanda Sahib</strong></li>\n        <li><mark class=\"hand-pink\">Battle of Adyar (1746):</mark> Small French force (<em>Capt. Paradise</em>) crushed huge Nawab army (<em>Mahfuz Khan</em>) on River Adyar (TN)</li>\n        <li><strong>Result:</strong> <strong>Treaty of Aix-la-Chapelle (1748)</strong> — Madras handed back to the English</li>\n      </ul>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">Exam Significance!</span>\n      <strong>Battle of Adyar</strong> taught Europeans that disciplined firepower beats massive feudal cavalry — turning traders into kingmakers!\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">3. Second Carnatic War (1749–1754)</h2>\n  <div class=\"hand-row\">\n    <div>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Cause:</strong> Local succession disputes — <strong>NOT</strong> a European war!</li>\n        <li><mark class=\"hand-pink\">Battle of Ambur (3 Aug 1749):</mark> French + Chanda Sahib + Muzaffar Jung defeated &amp; killed Anwaruddin; Nasir Jung murdered &rarr; Dupleix at peak power</li>\n        <li><strong>Turning Point (1751):</strong> <mark>Robert Clive</mark> captured <strong>Arcot</strong> &amp; defended it for <strong>50 days</strong></li>\n        <li>French lost at Trichirapally &amp; Kaveripakkam; Chanda Sahib killed at Tanjore &rarr; <strong>Mohd. Ali</strong> became Nawab of Arcot</li>\n        <li><strong>Result:</strong> Dupleix recalled (1754) &rarr; <strong>Treaty of Pondicherry (1754)</strong></li>\n      </ul>\n    </div>\n    <table class=\"hand-table\">\n      <thead>\n        <tr>\n          <th>State</th>\n          <th>French Side</th>\n          <th>English Side</th>\n        </tr>\n      </thead>\n      <tbody>\n        <tr><td><strong>Governor</strong></td><td><strong>Dupleix</strong></td><td><strong>Robert Clive</strong></td></tr>\n        <tr><td><strong>Hyderabad</strong></td><td>Muzaffar Jung</td><td>Nasir Jung</td></tr>\n        <tr><td><strong>Arcot</strong></td><td>Chanda Sahib</td><td>Anwaruddin / Mohd. Ali</td></tr>\n      </tbody>\n    </table>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">4. Third Carnatic War (1758–1763)</h2>\n      <ul class=\"hand-list\">\n        <li><strong>Cause:</strong> <em>Seven Years' War</em> (1756–63) in Europe (Austria wanted Silesia back)</li>\n        <li>English expelled French from Bengal bases: <strong>Chandernagore, Kasimbazar, Balasore</strong></li>\n        <li><mark class=\"hand-pink\">Battle of Wandiwash (22 Jan 1760):</mark> <strong>Gen. Eyre Coote</strong> (English) defeated <strong>Count de Lally</strong> (French) in Tamil Nadu</li>\n        <li><strong>Result:</strong> <strong>Treaty of Paris (1763)</strong> — French kept trading factories (Pondicherry) <em>without</em> fortifications or armies</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval-green\">\n      <strong>5 Reasons French Lost</strong>\n      1. Private EIC vs state-controlled French Co.<br />\n      2. Superior British <strong>Royal Navy</strong><br />\n      3. <b>3 ports</b> (Cal, Bom, Mad) vs only Pondicherry<br />\n      4. Rich Bengal revenue base<br />\n      5. Recall of Dupleix &amp; infighting\n    </div>\n  </div>\n</div>\n\n[[visual:history-carnatic-wars-matrix]]\n[[visual:history-map-carnatic-bengal]]\n\n<div class=\"hand-sheet\">\n  <h2 class=\"hand-sec\">5. Quick Comparison Table (3 Carnatic Wars)</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>War</th>\n        <th>Years</th>\n        <th>Trigger</th>\n        <th>Decisive Battle</th>\n        <th>Ending Treaty</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>1st</strong></td><td>1740–48</td><td>Austrian Succession</td><td>Adyar (1746)</td><td>Aix-la-Chapelle (1748)</td></tr>\n      <tr><td><strong>2nd</strong></td><td>1749–54</td><td>Hyderabad &amp; Arcot</td><td>Ambur (1749) &amp; Arcot (1751)</td><td>Pondicherry (1754)</td></tr>\n      <tr><td><strong>3rd</strong></td><td>1758–63</td><td>Seven Years' War</td><td>Wandiwash (1760)</td><td>Paris (1763)</td></tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>Treaty trick:</strong> A – P – P (1748, 1754, 1763)</div>\n      <div>&#x2713; <strong>Adyar (1746):</strong> Paradise vs Mahfuz Khan</div>\n      <div>&#x2713; <strong>Ambur (1749):</strong> Anwaruddin killed</div>\n      <div>&#x2713; <strong>Arcot (1751):</strong> Clive defended 50 days</div>\n      <div>&#x2713; <strong>Wandiwash:</strong> 22 Jan 1760 (Coote vs Lally)</div>\n      <div>&#x2713; <strong>2nd War origin:</strong> Indian (not Europe)</div>\n      <div>&#x2713; <strong>Result:</strong> Britain supreme trader-power</div>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">6. Assertion–Reason Practice</h2>\n  <div class=\"hand-row\">\n    <div class=\"hand-mcq\">\n      <p><strong>A:</strong> The Battle of Wandiwash (1760) decisively ended French political ambitions in India.</p>\n      <p><strong>R:</strong> Following the Treaty of Paris (1763), French settlements in India were forbidden from keeping fortifications or troops.</p>\n      <ul class=\"hand-list\">\n        <li>(a) Both A &amp; R true and R explains A</li>\n        <li>(b) Both true, R does not explain A</li>\n        <li>(c) A true, R false</li>\n        <li>(d) A false, R true</li>\n      </ul>\n      <span class=\"hand-ans\">Ans: (a)</span>\n    </div>\n    <div class=\"hand-oval-blue\">\n      <strong>Exam Trap Check!</strong>\n      Only the <strong>2nd Carnatic War</strong> started over <em>Indian</em> succession disputes — the 1st and 3rd were echoes of <em>European</em> wars!\n    </div>\n  </div>\n</div>",
    "keyTakeaways": [
      "The Anglo-French rivalry in India unfolded in three Carnatic Wars (1740–63) along the Coromandel Coast and Hyderabad.",
      "Treaty order trick (A–P–P): Aix-la-Chapelle (1748) ended the 1st War, Pondicherry (1754) ended the 2nd, and Paris (1763) ended the 3rd.",
      "Battle of Adyar (1746) proved a small disciplined European army could defeat a much larger Indian force.",
      "In the Second Carnatic War, the Battle of Ambur (3 Aug 1749) killed Nawab Anwaruddin, before Robert Clive's 50-day Siege of Arcot (1751) reversed French dominance and led to Dupleix's recall (1754).",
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
    "chapterNumber": 3,
    "title": "Company Rule in Bengal: Plassey, Buxar & Dual System (1757–1772)",
    "summary": "Farrukhsiyar's Farman (1717), Murshid Quli Khan, Alivardi Khan, Fort William moat & Black Hole Tragedy (1756), Battle of Plassey (1757), Mir Qasim, Battle of Buxar (1764), Treaty of Allahabad (1765), and Dual System of Bengal.",
    "readTimeMinutes": 8,
    "sortOrder": 30,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">1. Background: Farrukhsiyar's Farman (1717), Bengal Nawabs &amp; Black Hole Tragedy</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li><mark>Farrukhsiyar's Farman (1717):</mark> Obtained by <em>John Surman</em> &amp; surgeon <em>Dr. William Hamilton</em> (who cured the Emperor) — <em>&ldquo;Magna Carta of EIC&rdquo;</em></li>\n        <li><strong>Bengal term:</strong> Duty-free trade for <strong>₹3,000/yr</strong> + right to issue <strong><em>dastaks</em> (free trade passes)</strong> + 38 villages near Calcutta. Made EIC enormously wealthy (also <strong>Surat</strong> ₹10,000/yr; <strong>Bombay coins</strong> valid Mughal-wide)</li>\n        <li><strong>3 Bengal Nawabs who opposed <em>dastak</em> misuse &amp; forts:</strong><br />\n          1. <strong>Murshid Quli Khan (1717–27):</strong> Founder of independent Bengal Nawabdom; shifted capital <strong>Dhaka &rarr; Murshidabad</strong>; checked EIC misuse of passes<br />\n          2. <strong>Alivardi Khan (1740–56):</strong> Forbade British &amp; French from fortifying Calcutta/Chandernagore <em>(compared Europeans to &ldquo;bees&rdquo; — give honey if left alone, sting to death if disturbed!)</em><br />\n          3. <strong>Siraj-ud-Daulah (1756–57):</strong> Grandson of Alivardi; objected to EIC's unauthorized <strong>Fort William fortification &amp; defensive moat (Maratha Ditch)</strong> + shelter given to <em>Krishna Das</em></li>\n      </ul>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">Black Hole Tragedy (20 Jun 1756)</span>\n      When the EIC refused to halt Fort William's moat &amp; ramparts, <strong>Siraj-ud-Daulah</strong> captured Calcutta.<br />\n      Reportedly <strong>146 British prisoners</strong> were crammed into a tiny guardroom — <mark class=\"hand-pink\">123 died of suffocation</mark> (<strong>23 survived</strong>, including <strong>J. Z. Holwell</strong>, who wrote the account).<br />\n      <small>Used by Robert Clive as the rallying pretext for Plassey!</small>\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">2. Battle of Plassey (23 June 1757)</h2>\n      <div class=\"hand-float-pair\"><div class=\"hand-mini-fig\"><img src=\"/learn/history-leaders/siraj-ud-daulah.jpg\" alt=\"Siraj-ud-Daulah\" loading=\"lazy\" /><div class=\"hand-mini-cap\">Siraj-ud-Daulah</div></div><div class=\"hand-mini-fig\"><img src=\"/learn/history-leaders/robert-clive.jpg\" alt=\"Robert Clive\" loading=\"lazy\" /><div class=\"hand-mini-cap\">Robert Clive</div></div></div><figure class=\"hand-float-place\"><img src=\"/learn/history-places/battle-of-plassey.jpg\" alt=\"Battle of Plassey (1757)\" loading=\"lazy\" /><figcaption>Battle of Plassey (1757) <span>&mdash; Painting</span></figcaption></figure>\n  \n\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>Immediate Causes:</strong> Misuse of duty-free passes (<em>dastaks</em>) by EIC servants · Unauthorized <strong>Fort William moat/fortification</strong> · <strong>Black Hole tragedy (20 June 1756)</strong></li>\n        <li>Nawab <strong>Siraj-ud-Daulah</strong> vs <mark>Robert Clive</mark> (River Bhagirathi, near Murshidabad)</li>\n        <li><strong>Conspiracy:</strong> Clive bribed <strong>Mir Jafar</strong> (Commander-in-Chief), <strong>Jagat Seth</strong> (banker), <strong>Rai Durlabh</strong> &amp; <strong>Omichand</strong></li>\n        <li>Loyal commanders <em>Mir Madan &amp; Mohan Lal</em> fought bravely &rarr; Siraj fled &amp; was killed</li>\n        <li><strong>Result:</strong> <mark class=\"hand-blue\">Mir Jafar</mark> became puppet Nawab · EIC got zamindari of <strong>24 Parganas</strong> &amp; ₹1.77 Cr</li>\n      </ul>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">Plassey vs Buxar!</span>\n      <strong>Plassey (1757):</strong> Political win via <em>conspiracy</em> (vs Siraj).<br />\n      <strong>Buxar (1764):</strong> True <em>military</em> win (vs 3 Indian rulers!).<br />\n      &#x2713; Plassey opened the door; <strong>Buxar locked it!</strong>\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">3. Mir Qasim (1760–1763) — The Reformist Nawab</h2>\n      <ul class=\"hand-list hand-check\">\n        <li>Son-in-law of Mir Jafar; signed <strong>Treaty of 1760</strong> with <strong>Vansittart</strong> (Gov. of Bengal)</li>\n        <li>Ceded <mark>Burdwan, Midnapore &amp; Chittagong</mark> to the East India Company</li>\n        <li>Shifted capital: <strong>Murshidabad &rarr; Munger (Bihar)</strong> to keep distance from Calcutta</li>\n        <li>Built modern gun/arms factory at Munger &amp; reorganised army</li>\n        <li><strong>Flashpoint:</strong> Abolished <em>all internal duties</em>, putting Indian traders on par with tax-exempt EIC &rarr; war in 1763; fled to Awadh &rarr; <strong>Mir Jafar</strong> restored</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval\">\n      <strong>Memory Trick: B – M – C</strong>\n      Districts ceded by Mir Qasim:<br />\n      <b>B</b>urdwan · <b>M</b>idnapore · <b>C</b>hittagong<br />\n      <small>(Remember: <b>B</b>engal <b>M</b>ade <b>C</b>ompany rich!)</small>\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">4. Battle of Buxar (22 October 1764)</h2>\n      <ul class=\"hand-list\">\n        <li><strong>British Commander:</strong> <mark class=\"hand-pink\">Major Hector Munro</mark></li>\n        <li><strong>Triple Alliance (defeated):</strong><br />\n          1. <strong>Mir Qasim</strong> (ousted Nawab of Bengal)<br />\n          2. <strong>Shuja-ud-Daulah</strong> (Nawab of Awadh)<br />\n          3. <strong>Shah Alam II</strong> (Mughal Emperor)</li>\n        <li><strong>Outcome:</strong> Decisive military victory — established EIC as the <strong>de facto master of Eastern India</strong></li>\n      </ul>\n    </div>\n    <table class=\"hand-table\">\n      <thead>\n        <tr>\n          <th>Treaty of Allahabad (Aug 1765)</th>\n          <th>Key Terms</th>\n        </tr>\n      </thead>\n      <tbody>\n        <tr><td><strong>With Shuja-ud-Daulah</strong><br /><em>(Awadh)</em></td><td>Surrendered <strong>Allahabad &amp; Kara</strong> · Paid ₹50 lakh war indemnity · Defensive alliance</td></tr>\n        <tr><td><strong>With Shah Alam II</strong><br /><em>(Mughal Emperor)</em></td><td>Granted <mark>Diwani of Bengal, Bihar &amp; Odisha</mark> · Got Allahabad &amp; Kara + <strong>₹26 lakh/yr pension</strong></td></tr>\n      </tbody>\n    </table>\n  </div>\n</div>\n\n[[visual:history-dual-system-flow]]\n\n<div class=\"hand-sheet\">\n  <h2 class=\"hand-sec\">5. Dual System of Bengal (1765–1772)</h2>\n  <div class=\"hand-row\">\n    <div>\n      <ul class=\"hand-list\">\n        <li>Started by <strong>Robert Clive (1765)</strong> right after the Treaty of Allahabad</li>\n        <li><strong>Diwani (Revenue &amp; civil justice):</strong> Controlled by <strong>EIC</strong> (via Indian Deputy Diwans — <em>Mohd. Reza Khan</em> in Bengal, <em>Raja Shitab Rai</em> in Bihar)</li>\n        <li><strong>Nizamat (Police &amp; criminal justice):</strong> Left to the <strong>Nawab</strong> (for ₹53 lakh/yr), but real control stayed with EIC</li>\n        <li><strong>Consequence:</strong> Terrible exploitation &rarr; <strong>Great Bengal Famine (1770)</strong> killed ~1/3 of Bengal's population</li>\n        <li><strong>Abolished:</strong> By <mark class=\"hand-green\">Warren Hastings in 1772</mark> (direct Company rule began — see <strong>Ch. 5</strong> for his full reforms)</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval-green\">\n      <strong>Succession Order Trick</strong>\n      <b>S – J – Q – J – N</b><br />\n      Siraj (1756–57) &rarr; Mir Jafar (57–60) &rarr; Mir Qasim (60–63) &rarr; Mir Jafar (63–65) &rarr; Najm-ud-Daulah (1765)\n    </div>\n  </div>\n\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>1717 Farman:</strong> Dastaks (₹3,000/yr Bengal)</div>\n      <div>&#x2713; <strong>Black Hole (1756):</strong> 123 / 146 died (Holwell)</div>\n      <div>&#x2713; <strong>Plassey:</strong> 23 Jun 1757 (Clive vs Siraj)</div>\n      <div>&#x2713; <strong>Mir Qasim capital:</strong> Murshidabad &rarr; Munger</div>\n      <div>&#x2713; <strong>Buxar:</strong> 22 Oct 1764 (Hector Munro)</div>\n      <div>&#x2713; <strong>Allahabad (1765):</strong> Diwani of B-B-O</div>\n      <div>&#x2713; <strong>Pension to Emperor:</strong> ₹26 lakh/yr</div>\n      <div>&#x2713; <strong>Dual System ended:</strong> Hastings (1772)</div>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">6. Assertion–Reason Practice</h2>\n  <div class=\"hand-row\">\n    <div class=\"hand-mcq\">\n      <p><strong>A:</strong> The Battle of Buxar (1764) was militarily more decisive than the Battle of Plassey (1757).</p>\n      <p><strong>R:</strong> At Buxar, the British defeated the combined armies of Bengal, Awadh, and the Mughal Emperor in open combat rather than by conspiracy.</p>\n      <ul class=\"hand-list\">\n        <li>(a) Both A &amp; R true and R explains A</li>\n        <li>(b) Both true, R does not explain A</li>\n        <li>(c) A true, R false</li>\n        <li>(d) A false, R true</li>\n      </ul>\n      <span class=\"hand-ans\">Ans: (a)</span>\n    </div>\n    <div class=\"hand-oval-blue\">\n      <strong>Exam Trap Check!</strong>\n      Who led the British at <strong>Buxar (1764)</strong>? <strong>Hector Munro</strong> — NOT Robert Clive! Clive returned later in 1765 to sign the Treaty of Allahabad!\n    </div>\n  </div>\n\n  \n</div>",
    "keyTakeaways": [
      "Farrukhsiyar's Farman (1717, 'Magna Carta of EIC') gave the EIC duty-free trade in Bengal (₹3,000/yr) via dastaks; misuse of dastaks for private trade angered Murshid Quli Khan, Alivardi Khan, and Siraj-ud-Daulah.",
      "In the Black Hole Tragedy (20 June 1756), after Siraj captured Fort William (over unauthorized fortification & defensive moat), reportedly 123 of 146 British prisoners died of suffocation (recounted by J. Z. Holwell).",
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
    "chapterNumber": 4,
    "title": "Anglo-Mysore, Maratha, Burmese, Afghan & Sikh Wars (1767–1919)",
    "summary": "All 5 major British regional wars in strict chronological order — Mysore (1767–99), Maratha (1775–1818), Burmese (1824–85), Afghan (1839–1919) & Sikh (1845–49) — with Company vs. Crown Rule split, alliances, treaties, maps, and results.",
    "readTimeMinutes": 12,
    "sortOrder": 40,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <h2 class=\"hand-sec\">Master Chronology — All 15 Regional Wars (Company vs. Crown Rule)</h2>\n  <p style=\"font-size:13px;margin:0 0 8px;color:#334155;\"><em>Context:</em> Chapter 3 covers Bengal (Plassey 1757, Buxar 1764, Dual System 1765–72). Chapter 5 covers Company Acts (1773–1853) &amp; Dalhousie. Notice the sharp divider at <strong>1858</strong> when <strong>Company Rule (1757–1858)</strong> turned into <strong>Crown Rule (1858–1947)</strong>.</p>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Years</th>\n        <th>War</th>\n        <th>GG / Viceroy</th>\n        <th>Treaty / Ending Result</th>\n        <th>Rule Era</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>1767–69</strong></td><td>1st Anglo-Mysore</td><td>Verelst (Madras Council)</td><td>Treaty of Madras (1769)</td><td>Company</td></tr>\n      <tr><td><strong>1775–82</strong></td><td>1st Anglo-Maratha</td><td>Warren Hastings</td><td>Treaty of Salbai (1782)</td><td>Company</td></tr>\n      <tr><td><strong>1780–84</strong></td><td>2nd Anglo-Mysore</td><td>Warren Hastings</td><td>Treaty of Mangalore (1784)</td><td>Company</td></tr>\n      <tr><td><strong>1790–92</strong></td><td>3rd Anglo-Mysore</td><td>Lord Cornwallis</td><td>Treaty of Seringapatam (1792)</td><td>Company</td></tr>\n      <tr><td><strong>1799</strong></td><td>4th Anglo-Mysore</td><td>Lord Wellesley</td><td>Tipu killed; Wodeyar restored (SA)</td><td>Company</td></tr>\n      <tr><td><strong>1803–05</strong></td><td>2nd Anglo-Maratha</td><td>Lord Wellesley</td><td>Bassein, Deogaon, Surji-Anjangaon, Rajpurghat</td><td>Company</td></tr>\n      <tr><td><strong>1817–18</strong></td><td>3rd Anglo-Maratha</td><td>Lord Hastings</td><td>Peshwaship abolished; Satara created</td><td>Company</td></tr>\n      <tr><td><strong>1824–26</strong></td><td>1st Anglo-Burmese</td><td>Lord Amherst</td><td>Treaty of Yandabo (1826)</td><td>Company</td></tr>\n      <tr><td><strong>1839–42</strong></td><td>1st Anglo-Afghan</td><td>Lord Auckland</td><td>Kabul retreat; Dost Mohammad restored</td><td>Company</td></tr>\n      <tr><td><strong>1845–46</strong></td><td>1st Anglo-Sikh</td><td>Lord Hardinge I</td><td>Treaty of Lahore &amp; Bhairowal (1846)</td><td>Company</td></tr>\n      <tr><td><strong>1848–49</strong></td><td>2nd Anglo-Sikh</td><td>Lord Dalhousie</td><td>Punjab annexed (1849)</td><td>Company</td></tr>\n      <tr><td><strong>1852–53</strong></td><td>2nd Anglo-Burmese</td><td>Lord Dalhousie</td><td>Lower Burma (Pegu) annexed</td><td>Company</td></tr>\n      <tr><td colspan=\"5\" style=\"text-align:center;font-weight:700;color:#b91c1c;background:#fef2f2;\">1857–58 Turning Point: Revolt of 1857 &rarr; GoI Act 1858 ended Company Rule (Crown Rule began)</td></tr>\n      <tr><td><strong>1878–80</strong></td><td>2nd Anglo-Afghan</td><td>Lord Lytton (Viceroy)</td><td>Treaty of Gandamak (1879)</td><td><strong>Crown</strong></td></tr>\n      <tr><td><strong>1885</strong></td><td>3rd Anglo-Burmese</td><td>Lord Dufferin (Viceroy)</td><td>Upper Burma annexed (1 Jan 1886)</td><td><strong>Crown</strong></td></tr>\n      <tr><td><strong>1919</strong></td><td>3rd Anglo-Afghan</td><td>Lord Chelmsford (Viceroy)</td><td>Treaty of Rawalpindi (1919)</td><td><strong>Crown</strong></td></tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">1. Anglo-Mysore Wars (1767–1799) — Empire Background</h2>\n      <div class=\"hand-float-pair\"><div class=\"hand-mini-fig\"><img src=\"/learn/history-leaders/hyder-ali.jpg\" alt=\"Hyder Ali\" loading=\"lazy\" /><div class=\"hand-mini-cap\">Hyder Ali</div></div><div class=\"hand-mini-fig\"><img src=\"/learn/history-leaders/tipu-sultan.jpg\" alt=\"Tipu Sultan\" loading=\"lazy\" /><div class=\"hand-mini-cap\">Tipu Sultan</div></div></div>\n  \n\n      <ul class=\"hand-list hand-arrow\">\n        <li>Ruled by the Hindu <strong>Wodeyar dynasty</strong> (after Vijayanagara declined) &middot; capital: <strong>Seringapatam (Srirangapatna)</strong></li>\n        <li><strong>Hyder Ali (1761–1782):</strong> Started as a soldier, became <em>de facto</em> ruler in <strong>1761</strong>; built a modern arms factory at <strong>Dindigul (TN)</strong> with <strong>French</strong> help</li>\n        <li><strong>Tipu Sultan (1782–1799):</strong> <em>&ldquo;Tiger of Mysore&rdquo;</em>; strengthened Malabar trade, navy &amp; rocket artillery; refused Subsidiary Alliance</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval\">\n      <strong>Memory Trick: Mysore Wars</strong>\n      <b>M – M – S – Dead</b><br />\n      1769: <b>M</b>adras<br />\n      1784: <b>M</b>angalore<br />\n      1792: <b>S</b>eringapatam<br />\n      1799: Tipu killed (Wellesley)\n    </div>\n  </div>\n\n  <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:4px;\">Four Anglo-Mysore Wars (1767–1799) — Alliances, Treaties &amp; Results</h3>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>War &amp; Years</th>\n        <th>Alliance / Sides</th>\n        <th>Trigger &amp; Key Battles</th>\n        <th>Treaty, Terms &amp; Result</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr>\n        <td><strong>1st War</strong><br /><em>(1767–69)</em></td>\n        <td><strong>Hyder Ali</strong> vs EIC (initially + Nizam &amp; Marathas) &rarr; <em>Hyder won over Marathas &amp; Nizam!</em></td>\n        <td>Fear of Hyder's rising power; Hyder marched up to the gates of <strong>Madras</strong></td>\n        <td><mark>Treaty of Madras (1769)</mark> — Exchange of prisoners &amp; conquests + <strong>defensive alliance</strong> (mutual help if attacked)</td>\n      </tr>\n      <tr>\n        <td><strong>2nd War</strong><br /><em>(1780–84)</em></td>\n        <td><strong>Triple Alliance:</strong> Hyder Ali (died 1782) &amp; Tipu + <strong>Nizam + Marathas</strong> vs <strong>Warren Hastings (EIC)</strong></td>\n        <td>British attacked French port <strong>Mahe</strong> (under Hyder's protection) · Battles of <strong>Pollilur (1780)</strong> &amp; <strong>Porto Novo (1781, Eyre Coote)</strong></td>\n        <td><mark class=\"hand-blue\">Treaty of Mangalore (1784)</mark> — Mutual restitution (status quo); <em>last time an Indian ruler dictated peace on equal terms!</em></td>\n      </tr>\n      <tr>\n        <td><strong>3rd War</strong><br /><em>(1790–92)</em></td>\n        <td><strong>Tipu Sultan</strong> vs <strong>Triple Alliance:</strong> <strong>Lord Cornwallis (EIC)</strong> + <strong>Marathas + Nizam</strong></td>\n        <td>Tipu attacked <strong>Travancore</strong> (British ally, over Jalkottal &amp; Cranganore forts)</td>\n        <td><mark class=\"hand-green\">Treaty of Seringapatam (1792)</mark> — Tipu lost <strong>half his kingdom</strong> (Malabar, Dindigul, Baramahal &rarr; EIC; north &rarr; Marathas/Nizam) + <strong>₹3 Cr indemnity</strong> + <strong>2 sons held hostage</strong></td>\n      </tr>\n      <tr>\n        <td><strong>4th War</strong><br /><em>(1799)</em></td>\n        <td><strong>Tipu Sultan</strong> vs <strong>Lord Wellesley (EIC)</strong> + <strong>Nizam</strong> <em>(Marathas neutral)</em></td>\n        <td>Tipu sought <strong>French / Napoleon</strong> alliance &amp; rejected Subsidiary Alliance · Fall of Seringapatam</td>\n        <td><strong>No treaty</strong> — Tipu killed (<strong>4 May 1799</strong>). <strong>Empire partitioned</strong> (EIC: coasts, Kanara, Coimbatore, Seringapatam; Nizam: NE; Marathas declined). Shrunk Mysore restored to minor <strong>Wodeyar (Krishnaraja III)</strong> under <strong>Subsidiary Alliance</strong></td>\n      </tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-row\">\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">Tipu Sultan Highlights</span>\n      &#x2713; Called <em>&ldquo;Tiger of Mysore&rdquo;</em><br />\n      &#x2713; Planted <strong>Tree of Liberty</strong> at Seringapatam<br />\n      &#x2713; Member of <strong>Jacobin Club</strong> (France)<br />\n      &#x2713; Embassies to France, Turkey, Iran &amp; Afghanistan<br />\n      &#x2713; Pioneered <strong>iron-cased Mysorean rockets</strong>\n    </div>\n    <div class=\"hand-oval-blue\">\n      <strong>Alliance Flip Trap!</strong>\n      <b>2nd War (1780–84):</b> Nizam + Marathas sided <em>WITH Mysore</em> against EIC.<br />\n      <b>3rd War (1790–92):</b> Nizam + Marathas sided <em>WITH EIC</em> against Tipu!<br />\n      <b>4th War (1799):</b> Only Nizam joined EIC (Marathas stayed neutral).\n    </div>\n  </div>\n</div>\n\n[[visual:history-map-anglo-mysore]]\n\n<div class=\"hand-sheet\">\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">2. Anglo-Maratha Wars (1775–1818) — Confederacy &amp; Background</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li>After Chhatrapati Shivaji, real power passed to the <strong>Peshwas (Pune)</strong> heading a <strong>5-house Confederacy</strong></li>\n        <li><strong>5 Seats:</strong> <strong>Peshwa</strong> (Pune) &middot; <strong>Scindia</strong> (Gwalior) &middot; <strong>Holkar</strong> (Indore) &middot; <strong>Bhonsle</strong> (Nagpur) &middot; <strong>Gaekwad</strong> (Baroda)</li>\n        <li><strong>Early blow:</strong> <em>3rd Battle of Panipat (1761)</em> vs Ahmad Shah Abdali shattered Maratha unity &amp; paved the way for British entry</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval-green\">\n      <strong>Order Trick: S – B – P</strong>\n      <b>S</b>albai (1782) &rarr; <b>B</b>assein (1802) &rarr; <b>P</b>eshwa ended (1818)<br />\n      <small>Surat (1775) <em>started</em> 1st War; Salbai <em>ended</em> it!</small>\n    </div>\n  </div>\n\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>War &amp; Years</th>\n        <th>Alliance / Sides</th>\n        <th>Trigger &amp; Key Battles</th>\n        <th>Treaty, Terms &amp; Result</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr>\n        <td><strong>1st War</strong><br /><em>(1775–82)</em></td>\n        <td><strong>Raghunath Rao + Bombay EIC</strong> vs <strong>Nana Phadnavis &amp; Confederacy</strong> (<em>Warren Hastings</em>)</td>\n        <td>Succession dispute: <strong>Treaty of Surat (1775)</strong> &rarr; Purandar (1776) &rarr; <strong>Wadgaon (1779, British defeated!)</strong></td>\n        <td><mark>Treaty of Salbai (1782)</mark> — <strong>20 years of peace</strong>; Madhavrao II kept Peshwa; EIC kept <strong>Salsette</strong></td>\n      </tr>\n      <tr>\n        <td><strong>2nd War</strong><br /><em>(1803–05)</em></td>\n        <td><strong>Peshwa Baji Rao II + Wellesley (EIC)</strong> vs <strong>Scindia, Bhonsle &amp; Holkar</strong> <em>(disunited!)</em></td>\n        <td>Peshwa fled Holkar &amp; signed <mark class=\"hand-blue\">Treaty of Bassein (31 Dec 1802)</mark> (SA) · <strong>Battle of Assaye (1803, Arthur Wellesley)</strong></td>\n        <td><strong>3 separate treaties:</strong> <em>Deogaon (1803, Bhonsle)</em>, <em>Surji-Anjangaon (1803, Scindia)</em>, <em>Rajpurghat (1805, Holkar)</em> — EIC got Delhi, Agra, Doab &amp; Orissa coast</td>\n      </tr>\n      <tr>\n        <td><strong>3rd War</strong><br /><em>(Pindari War, 1817–18)</em></td>\n        <td><strong>Lord Hastings (EIC)</strong> vs <strong>Pindaris</strong> + Baji Rao II, Appa Sahib (Bhonsle) &amp; Holkar</td>\n        <td>British crackdown on Pindari raiders triggered final Confederacy revolt (Khadki, Sitabuldi, Mahidpur)</td>\n        <td><strong>Treaties of Poona (1817), Gwalior (1817), Mandasor (1818)</strong> &rarr; <mark class=\"hand-pink\">Peshwaship abolished!</mark> Baji Rao II sent to <strong>Bithoor</strong>; <strong>Satara</strong> given to <strong>Pratap Singh</strong> (Shivaji's descendant)</td>\n      </tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-row\">\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:4px;\">Why the Marathas Lost (4 Root Causes)</h3>\n      <ul class=\"hand-list\">\n        <li><strong>Weak economy:</strong> Relied on <em>chauth</em> &amp; <em>sardeshmukhi</em> rather than stable trade/taxation</li>\n        <li><strong>Infighting:</strong> Scindia, Holkar, Bhonsle &amp; Gaekwad fought each other after Nana Phadnavis's death</li>\n        <li><strong>Poor leadership:</strong> Peshwa Baji Rao II signed away sovereignty at Bassein (1802)</li>\n        <li><strong>Military gap:</strong> Guerrilla tactics failed against disciplined European artillery &amp; infantry</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval-blue\">\n      <strong>2nd War Separate Treaties</strong>\n      <b>Deogaon (1803):</b> Bhonsle (Nagpur)<br />\n      <b>Surji-Anjangaon (1803):</b> Scindia (Gwalior)<br />\n      <b>Rajpurghat (1805):</b> Holkar (Indore)\n    </div>\n  </div>\n</div>\n\n[[visual:history-map-anglo-maratha]]\n\n<div class=\"hand-sheet\">\n  <h2 class=\"hand-sec\">3. Anglo-Burmese Wars (1824–1885) — North-East Frontier</h2>\n  <p style=\"font-size:13px;margin:0 0 8px;color:#334155;\"><strong>Empire Background:</strong> Burma's <strong>Konbaung Dynasty</strong> (capital: <strong>Ava &rarr; Mandalay</strong>) expanded west into <strong>Arakan, Manipur, Assam &amp; Cachar</strong>, colliding directly with British Bengal's eastern frontier.</p>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>War &amp; Rule</th>\n        <th>GG / Viceroy &amp; Sides</th>\n        <th>Trigger &amp; Key Events</th>\n        <th>Treaty, Terms &amp; Result</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr>\n        <td><strong>1st War</strong><br /><em>(1824–26 · Company)</em></td>\n        <td><strong>Lord Amherst</strong> (EIC + NE states) vs <strong>King Bagyidaw</strong> (<em>Gen. Maha Bandula</em>)</td>\n        <td>Burma seized <strong>Shahpuri Island (Chittagong)</strong> &amp; entered Assam/Manipur</td>\n        <td><mark>Treaty of Yandabo (24 Feb 1826)</mark> — Ceded <strong>Arakan &amp; Tenasserim</strong>, gave up <strong>Assam, Cachar &amp; Jaintia</strong>, Manipur buffer, <strong>₹1 Cr indemnity</strong> &amp; British Resident at Ava</td>\n      </tr>\n      <tr>\n        <td><strong>2nd War</strong><br /><em>(1852–53 · Company)</em></td>\n        <td><strong>Lord Dalhousie</strong> (<em>Gen. Godwin</em>) vs <strong>King Pagan Min</strong></td>\n        <td>Commercial dispute at <strong>Rangoon</strong>; aggressive forward move (<em>Commodore Lambert</em>)</td>\n        <td><strong>No formal treaty</strong> — <strong>Lower Burma (Pegu, Rangoon, Martaban)</strong> annexed by proclamation; Burma cut off from the sea!</td>\n      </tr>\n      <tr>\n        <td><strong>3rd War</strong><br /><em>(1885 · <strong>Crown</strong>)</em></td>\n        <td><strong>Lord Dufferin</strong> vs <strong>King Thibaw Min</strong></td>\n        <td>Thibaw's <strong>French talks</strong> &amp; heavy fine on <em>Bombay-Burmah Trading Corporation</em></td>\n        <td><strong>No treaty</strong> — Thibaw exiled to <strong>Ratnagiri</strong>; <mark class=\"hand-pink\">Upper Burma (Mandalay) annexed (1 Jan 1886)</mark>. Later <strong>separated from India in 1937</strong> (GoI Act 1935)</td>\n      </tr>\n    </tbody>\n  </table>\n  <div class=\"hand-sticky\" style=\"margin-top:8px;\">\n    <span class=\"hand-sticky-title\">Burma GG Trick: A – D – D</span>\n    <strong>1824: A</strong>mherst (Yandabo 1826) &middot; <strong>1852: D</strong>alhousie (Lower Burma / Pegu) &middot; <strong>1885: D</strong>ufferin (Upper Burma / Mandalay)\n  </div>\n</div>\n\n[[visual:history-map-anglo-burma]]\n\n<div class=\"hand-sheet\">\n  <h2 class=\"hand-sec\">4. Anglo-Afghan Wars (1839–1919) — The Great Game vs. Russia</h2>\n  <p style=\"font-size:13px;margin:0 0 8px;color:#334155;\"><strong>Empire Background:</strong> Britain wanted Afghanistan (<strong>Kabul</strong>) as a friendly buffer against Tsarist Russia's southward advance across Central Asia — known as the <strong>&ldquo;Great Game&rdquo;</strong>.</p>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>War &amp; Rule</th>\n        <th>GG / Viceroy &amp; Sides</th>\n        <th>Trigger &amp; Key Events</th>\n        <th>Treaty, Terms &amp; Result</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr>\n        <td><strong>1st War</strong><br /><em>(1839–42 · Company)</em></td>\n        <td><strong>Lord Auckland</strong> + <em>Ranjit Singh + Shah Shuja</em> (<strong>Tripartite Treaty, 1838</strong>) vs <strong>Dost Mohammad Khan</strong></td>\n        <td>Russian envoy at Kabul; Auckland's <em>&ldquo;Forward Policy&rdquo;</em> replaced Dost Mohammad with Shah Shuja</td>\n        <td><strong>Disastrous British retreat from Kabul (1842)</strong> — <em>Dr. Brydon</em> lone survivor legend; Dost Mohammad regained throne (independent!)</td>\n      </tr>\n      <tr>\n        <td><strong>2nd War</strong><br /><em>(1878–80 · <strong>Crown</strong>)</em></td>\n        <td><strong>Lord Lytton</strong> vs <strong>Sher Ali Khan</strong> (later <em>Yakub Khan &amp; Ayub Khan</em>)</td>\n        <td>Sher Ali received Russian envoy, refused British one · Battle of <strong>Maiwand (1880)</strong></td>\n        <td><mark class=\"hand-blue\">Treaty of Gandamak (1879)</mark> — British controlled Afghan foreign policy, got Quetta/Khyber/Kurram/Pishin &amp; Resident at Kabul. <strong>Abdur Rahman Khan</strong> made Emir; <strong>Durand Line (1893)</strong> drawn under <em>Lord Lansdowne</em></td>\n      </tr>\n      <tr>\n        <td><strong>3rd War</strong><br /><em>(1919 · <strong>Crown</strong>)</em></td>\n        <td><strong>Lord Chelmsford</strong> vs <strong>Emir Amanullah Khan</strong></td>\n        <td>Amanullah attacked frontier posts demanding full sovereignty after WWI</td>\n        <td><mark class=\"hand-green\">Treaty of Rawalpindi (Aug 1919)</mark> — Afghanistan won <strong>full independent control of its foreign policy</strong> (kept Durand Line border)</td>\n      </tr>\n    </tbody>\n  </table>\n\n  <h2 class=\"hand-sec\">5. Anglo-Sikh Wars (1845–1849) — Fall of Punjab</h2>\n      <figure class=\"hand-float-fig\"><img src=\"/learn/history-leaders/ranjit-singh.jpg\" alt=\"Ranjit Singh\" loading=\"lazy\" /><figcaption>Ranjit Singh<span>Sikh Empire</span></figcaption></figure>\n  \n\n  <p style=\"font-size:13px;margin:0 0 8px;color:#334155;\"><strong>Empire Background:</strong> <strong>Maharaja Ranjit Singh</strong> (<em>Sukerchakia Misl</em>, &ldquo;Lion of Punjab&rdquo;) united the 12 Sikh misls, built the modern army <em>Fauj-i-Khas</em> (with French officers), capital: <strong>Lahore</strong> (religious: <strong>Amritsar</strong>), and signed the <strong>Treaty of Amritsar (1809)</strong> making <strong>River Sutlej</strong> the British–Sikh boundary. After his death (<strong>1839</strong>), chaos broke out around minor <strong>Maharaja Duleep Singh</strong> &amp; <strong>Rani Jindan</strong>.</p>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>War &amp; Rule</th>\n        <th>GG &amp; Commanders</th>\n        <th>Trigger &amp; Key Battles</th>\n        <th>Treaty, Terms &amp; Result</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr>\n        <td><strong>1st War</strong><br /><em>(1845–46 · Company)</em></td>\n        <td><strong>Lord Hardinge I</strong> (<em>Sir Hugh Gough</em>) vs Khalsa army (<em>Lal Singh &amp; Tej Singh</em>)</td>\n        <td>Khalsa crossed River Sutlej &middot; Battles (<strong>M–F–A–S</strong>): <strong>Mudki, Ferozeshah, Aliwal, Sobraon (1846)</strong></td>\n        <td><mark>Treaty of Lahore (9 Mar 1846)</mark> — Ceded <strong>Jalandhar Doab</strong>, ₹1.5 Cr indemnity (<strong>Kashmir sold to Gulab Singh</strong> for ₹75 lakh, <em>Amritsar 1846</em>), Resident <em>Henry Lawrence</em>. <strong>Treaty of Bhairowal (Dec 1846)</strong> set Regency Council under British Resident</td>\n      </tr>\n      <tr>\n        <td><strong>2nd War</strong><br /><em>(1848–49 · Company)</em></td>\n        <td><strong>Lord Dalhousie</strong> (<em>Sir Hugh Gough</em>) vs <strong>Mulraj (Multan)</strong> &amp; <strong>Sher Singh</strong></td>\n        <td>Revolt at Multan &middot; <strong>Ramnagar (1848)</strong>, <strong>Chillianwala (1849)</strong>, <strong>Gujrat (Feb 1849, &ldquo;Battle of Guns&rdquo;)</strong></td>\n        <td><strong>No treaty</strong> — <mark class=\"hand-pink\">Punjab annexed (March 1849)</mark>; Duleep Singh pensioned to England (<strong>Koh-i-Noor</strong> surrendered to Queen Victoria); <em>Board of Administration</em> (Lawrence brothers)</td>\n      </tr>\n    </tbody>\n  </table>\n  <div class=\"hand-row\">\n    <div class=\"hand-oval\">\n      <strong>Afghan GG Trick: A – L – C</strong>\n      <b>1839: A</b>uckland (Kabul disaster)<br />\n      <b>1878: L</b>ytton (Gandamak 1879)<br />\n      <b>1919: C</b>helmsford (Rawalpindi 1919)\n    </div>\n    <div class=\"hand-oval-green\">\n      <strong>Sikh Tricks: H–D &amp; M–F–A–S</strong>\n      <b>GG: H</b>ardinge I (1845) &rarr; <b>D</b>alhousie (1848)<br />\n      <b>1st War Battles: M</b>udki &rarr; <b>F</b>erozeshah &rarr; <b>A</b>liwal &rarr; <b>S</b>obraon\n    </div>\n  </div>\n</div>\n\n[[visual:history-map-afghan-sikh]]\n[[visual:history-map-expansion]]\n\n<div class=\"hand-sheet\">\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>Chronology:</strong> Mysore &rarr; Maratha &rarr; Burma &rarr; Afghan &rarr; Sikh</div>\n      <div>&#x2713; <strong>Mysore:</strong> M – M – S – Dead (1769–99)</div>\n      <div>&#x2713; <strong>Maratha:</strong> S – B – P (1782, 1802, 1818)</div>\n      <div>&#x2713; <strong>Burma (A–D–D):</strong> Yandabo 1826, Pegu 1852, Mandalay 1886</div>\n      <div>&#x2713; <strong>Afghan (A–L–C):</strong> Kabul 1842, Gandamak 1879, Rawalpindi 1919</div>\n      <div>&#x2713; <strong>Sikh (H–D):</strong> Lahore 1846, Gujrat / Annexed 1849</div>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">6. Assertion–Reason Practice</h2>\n  <div class=\"hand-row\">\n    <div class=\"hand-mcq\">\n      <p><strong>A:</strong> The Third Anglo-Maratha War (1817–18) is also known as the Pindari War.</p>\n      <p><strong>R:</strong> It ended with the abolition of the Peshwaship and creation of the Kingdom of Satara for a descendant of Shivaji.</p>\n      <ul class=\"hand-list\">\n        <li>(a) Both A &amp; R true and R explains A</li>\n        <li>(b) Both true, R does not explain A</li>\n        <li>(c) A true, R false</li>\n        <li>(d) A false, R true</li>\n      </ul>\n      <span class=\"hand-ans\">Ans: (b)</span>\n    </div>\n    <div class=\"hand-oval-blue\">\n      <strong>Exam Trap Check!</strong>\n      Only <strong>3 of the 15 wars</strong> took place under <strong>Crown Rule (post-1858)</strong>: <em>2nd Afghan (1878–80), 3rd Burmese (1885), and 3rd Afghan (1919)</em>! The rest were under <strong>Company Rule</strong>!\n    </div>\n  </div>\n\n  \n</div>",
    "keyTakeaways": [
      "Chronological start order: Mysore (1767–99) → Maratha (1775–1818) → Burmese (1824–85) → Afghan (1839–1919) → Sikh (1845–49). Company Rule (1757–1858) ended with the Revolt of 1857 / GoI Act 1858; later frontier wars (2nd Afghan, 3rd Burmese, 3rd Afghan) occurred under Crown Rule.",
      "Anglo-Mysore (M–M–S–Dead): Madras (1769), Mangalore (1784, equal terms), Seringapatam (1792, ½ kingdom + ₹3 Cr + 2 sons hostage), and 4th War (1799, Tipu killed, Wodeyar Krishnaraja III restored under SA).",
      "Anglo-Maratha (S–B–P): 5 confederacy seats (Pune, Gwalior, Indore, Nagpur, Baroda). Salbai (1782, 20 yrs peace), Bassein (1802, SA), separate treaties Deogaon/Surji-Anjangaon/Rajpurghat, and 3rd War / Pindari War (1817–18, Peshwaship abolished, Satara to Pratap Singh).",
      "Anglo-Burmese (GG trick A–D–D): 1st (Amherst, Treaty of Yandabo 1826 — Arakan, Tenasserim, Assam/Cachar, ₹1 Cr), 2nd (Dalhousie, Lower Burma/Pegu annexed 1852), 3rd (Dufferin, Upper Burma/Mandalay annexed 1 Jan 1886; separated from India in 1937).",
      "Anglo-Afghan (GG trick A–L–C): 1st (Auckland, 1839–42 Kabul retreat), 2nd (Lytton, Treaty of Gandamak 1879; Durand Line 1893 under Lansdowne), 3rd (Chelmsford, Treaty of Rawalpindi 1919 — full Afghan foreign-policy independence).",
      "Anglo-Sikh (GG trick H–D): Ranjit Singh signed Treaty of Amritsar (1809, River Sutlej). 1st War (Hardinge I, M–F–A–S, Treaty of Lahore 1846 & Kashmir sold to Gulab Singh), 2nd War (Dalhousie, Gujrat 1849 'Battle of Guns', Punjab annexed & Koh-i-Noor taken)."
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
    "chapterNumber": 5,
    "title": "Constitutional Acts & Expansion (1773–1856)",
    "summary": "Complete year-by-year guide from 1772 to 1856 — Warren Hastings, Regulating Act 1773, Pitt's Act 1784, Cornwallis, John Shore, Wellesley, Barlow, Minto I (Charter Act 1813), Francis Hastings, Amherst, Bentinck (Charter Act 1833), Metcalfe, Auckland, Ellenborough, Hardinge I, and Dalhousie.",
    "readTimeMinutes": 15,
    "sortOrder": 50,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">1. Warren Hastings (1772–1785) — 10 Key Reforms</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>1. Abolished Dual Govt System (1772):</strong> Ended <em>Robert Clive's</em> 1765 system (continues right from <strong>Ch. 3</strong>!)</li>\n        <li><strong>2. Abolished <em>Dastak</em> (1773):</strong> Stopped free trade pass misuse</li>\n        <li><strong>3. Strong Foundation:</strong> Set up structured administration (<em>Diwani &amp; Faujdari Adalats</em>)</li>\n        <li><strong>4. Treasury to Calcutta (1772):</strong> Shifted from <strong>Murshidabad &rarr; Calcutta</strong></li>\n        <li><strong>5. Ijaradari System (1772):</strong> 5-year land revenue <strong>auction</strong> to highest bidder (annual from 1777)</li>\n        <li><strong>6. Board of Revenue (1772):</strong> Set up in Calcutta to supervise revenue</li>\n        <li><strong>7. Asiatic Society of Bengal (1784):</strong> Founded by <strong>Sir William Jones</strong> in Calcutta</li>\n        <li><strong>8. Charles Wilkins (1785):</strong> First <strong>English translation of the <em>Bhagavad Gita</em></strong></li>\n        <li><strong>9. First Educational Inst.:</strong> <strong>Calcutta Madrasa (1781)</strong> for Arabic, Persian &amp; Islamic law</li>\n        <li><strong>10. Wars:</strong> <strong>1st Anglo-Maratha (1775–82)</strong> &amp; <strong>2nd Anglo-Mysore (1780–84)</strong></li>\n      </ul>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">Impeachment (1788–1795)!</span>\n      Impeached in British Parliament (led by <strong>Edmund Burke</strong>) over 3 charges — <em>later acquitted</em>:<br />\n      &#x2713; <strong>Rohilla War (1774)</strong><br />\n      &#x2713; <strong>Nandakumar Case (1775)</strong> <em>(judicial murder)</em><br />\n      &#x2713; <strong>Pressure / Extortion</strong> on <em>Chait Singh</em> (Banaras) &amp; <em>Begums of Awadh</em>\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">2. Regulating Act (1773) — Passed Under Hastings</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>Reason:</strong> Failure of <strong>Dual Govt</strong> + rampant EIC corruption (reviewed by <strong>Lord North Committee</strong>)</li>\n        <li><strong>1. Title upgrade:</strong> Governor of Bengal &rarr; <mark>Governor-General of Bengal</mark> (<em>Warren Hastings</em>)</li>\n        <li><strong>2. Supreme Court (Calcutta, 1774):</strong> <strong>1 CJ + 3 Judges</strong> — CJ <strong>Sir Elijah Impey</strong></li>\n        <li><strong>3. Private Trade:</strong> Banned private trade &amp; gifts/bribes for Company servants</li>\n        <li><strong>4. Court of Directors:</strong> Term extended from <strong>1 year &rarr; 4 years</strong></li>\n        <li><strong>5. Presidencies:</strong> <strong>Bombay &amp; Madras</strong> subordinated to Bengal</li>\n      </ul>\n    </div>\n    <div>\n      <h2 class=\"hand-sec\">3. Pitt's India Act (1784) — Double Govt</h2>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>By:</strong> British PM <strong>William Pitt the Younger</strong></li>\n        <li><strong>1. Double Govt:</strong> Commercial &rarr; <strong>Court/Board of Directors (COD/BOD)</strong> &middot; Political &rarr; <strong>Board of Control (BOC)</strong></li>\n        <li><strong>2. War &amp; Peace:</strong> Bengal GG given supreme authority over Bombay/Madras to declare war &amp; sign peace</li>\n        <li><strong>3. GG's Council:</strong> Reduced from <strong>4 &rarr; 3 members</strong></li>\n        <li><strong>4. Board of Control:</strong> <strong>6 members</strong> appointed by the <strong>British Crown</strong></li>\n      </ul>\n      <div class=\"hand-oval\" style=\"margin-top:8px;\">\n        <strong>Year Trap! 1784 vs. 1786</strong>\n        Pitt's India Act = <strong>1784</strong> (Double Govt).<br />\n        <strong>Act of 1786</strong> = Separate act giving <em>Cornwallis</em> veto power &amp; making him Commander-in-Chief!\n      </div>\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">4. Lord Cornwallis (1786–1793) — 10 Key Reforms</h2>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>1. Permanent Settlement of Bengal (1793):</strong> Zamindari System — replaced <em>Ijaradari</em> (see Ch. 6!)</li>\n        <li><strong>2. Father of Civil Services in India</strong> (strict separation of trade &amp; administration)</li>\n        <li><strong>3. Judicial Reform:</strong> <em>Cornwallis Code (1793)</em> — separated revenue &amp; judicial powers</li>\n        <li><strong>4. Police Reform:</strong> Removed policing from Zamindars; built modern <em>thanas</em></li>\n        <li><strong>5. Sanskrit College (1791, Banaras):</strong> Founded by <strong>Jonathan Duncan</strong></li>\n        <li><strong>6. Daroga System (1792):</strong> Each <em>thana</em> placed under a <strong>Daroga</strong> reporting to Magistrate</li>\n        <li><strong>7. 3rd Anglo-Mysore War (1790–92):</strong> <em>Treaty of Seringapatam</em></li>\n        <li><strong>8. 4 Provincial Circuit Courts:</strong> <strong>Calcutta, Patna, Dhaka &amp; Murshidabad</strong></li>\n        <li><strong>9. District Judge:</strong> Created post to head district civil &amp; criminal courts</li>\n        <li><strong>10. Salaries Raised:</strong> Hiked Company servant salaries to eliminate corruption &amp; private trade</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval-green\">\n      <strong>Hastings &rarr; Cornwallis Shift</strong>\n      <b>Land:</b> Ijaradari (1772) &rarr; <strong>Permanent Settlement (1793)</strong><br />\n      <b>Education:</b> Calcutta Madrasa (1781) &rarr; <strong>Sanskrit College (1791)</strong><br />\n      <b>Police:</b> Faujdar/Zamindar &rarr; <strong>Daroga System (1792)</strong>\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">5. Sir John Shore (1793–1798) &amp; Lord Wellesley (1798–1805)</h2>\n      <p style=\"font-size:13px;margin:0 0 8px;color:#334155;\"><strong>Bridge — Sir John Shore (1793–1798):</strong> Followed <em>Policy of Non-Intervention</em>; passed <strong>Charter Act of 1793</strong> (extended EIC monopoly by 20 yrs).</p>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:4px;\">Lord Wellesley (1798–1805) — &ldquo;Bengal Tiger / Lion of Bengal&rdquo;</h3>\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>Forward Policy:</strong> Turn <em>&ldquo;British Empire in India&rdquo;</em> into <strong>&ldquo;British Empire of India&rdquo;</strong></li>\n        <li><strong>Subsidiary Alliance:</strong> Promised to protect Indian states from external aggression — in <strong>reality</strong>, rulers could NOT <strong>employ foreigners</strong>, maintain independent armies, or hold <strong>diplomatic relations</strong> without British permission (hosted a British <strong>Resident</strong>)</li>\n        <li><strong>Order Trick (H–M–T–A–P):</strong> <mark>Hyderabad (1798, 1st — Nizam)</mark> &rarr; Mysore (1799) &rarr; Tanjore (1799) &rarr; Awadh (1801) &rarr; Peshwa (1802)</li>\n        <li>Opened <strong>Fort William College (1800)</strong> at Calcutta to train civil servants (closed 1802)</li>\n        <li><strong>Madras Presidency formed (1801)</strong> · 4th Mysore War (1799), 2nd Maratha War (1803–05), Treaty of Bassein (1802)</li>\n      </ul>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">Note on 1833 Law Member!</span>\n      Charter Act 1833 added the <strong>4th (Law) Member</strong> (<em>Lord Macaulay</em>) for legislative work.<br />\n      Charter Act <strong>1853</strong> gave him <strong>full voting rights</strong> on the Council!\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">6. Sir George Barlow (1805–1807) &amp; Lord Minto I (1807–1813)</h2>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Sir George Barlow (1805–1807):</strong> Acting GG; pursued strict non-intervention after Wellesley; signed <em>Treaty of Rajpurghat (1805)</em> with Holkar; <mark class=\"hand-pink\">Vellore Mutiny (10 July 1806)</mark> — first major sepoy mutiny against dress/religious orders (precursor to 1857)</li>\n        <li><strong>Lord Minto I (1807–1813):</strong> Signed <mark>Treaty of Amritsar (1809)</mark> with <strong>Maharaja Ranjit Singh</strong> (via <em>Charles Metcalfe</em>) — <strong>River Sutlej</strong> became British–Sikh boundary</li>\n        <li><strong>Charter Act of 1813:</strong> Ended <strong>EIC trade monopoly</strong> in India <em>(<strong>EXCEPT</strong> tea &amp; China trade!)</em> &middot; granted <strong>₹1 lakh/year</strong> for education &middot; allowed <strong>Christian missionaries</strong> to enter &amp; preach in India</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval\">\n      <strong>Exam Trap! Minto I &ne; Minto II</strong>\n      <b>Lord Minto I (1807–13):</b> Treaty of Amritsar (1809) &amp; <strong>Charter Act 1813</strong>.<br />\n      <b>Lord Minto II (1905–10):</b> <strong>Morley–Minto Reforms (1909)</strong> — separate electorates for Muslims (<em>see Ch. 12!</em>).\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">7. Lord Francis Hastings (1813–1823) &amp; Lord Amherst (1823–1828)</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>Gorkha / Anglo-Nepalese War (1814–16):</strong> Ended by <mark>Treaty of Sugauli (1816)</mark> — EIC gained Kumaon, Garhwal, Shimla, Mussoorie &amp; Darjeeling tracts</li>\n        <li><strong>Pindaris &amp; 3rd Maratha War (1817–18):</strong> Crushed Pindaris, abolished Peshwaship &amp; established <em>Policy of Paramountcy</em></li>\n        <li><strong>Ryotwari System (1820):</strong> Introduced in <strong>Madras Presidency</strong> by <strong>Sir Thomas Munro</strong> (direct settlement with peasant/ryot — see Ch. 6!)</li>\n        <li><strong>Hindu College, Calcutta (1817):</strong> Founded by <strong>Raja Ram Mohan Roy &amp; David Hare</strong> (later Presidency College / University)</li>\n        <li><strong>Lord Amherst (1823–1828):</strong> <strong>1st Anglo-Burmese War (1824–26)</strong> &rarr; <strong>Treaty of Yandabo (1826)</strong> (Arakan, Tenasserim, Assam/Cachar); Barrackpore Mutiny (1824)</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval-green\">\n      <strong>Key 1813–28 Landmarks</strong>\n      &#x2713; <strong>1816:</strong> Treaty of Sugauli (Gorkhas)<br />\n      &#x2713; <strong>1817:</strong> Hindu College (Calcutta)<br />\n      &#x2713; <strong>1820:</strong> Ryotwari System (Munro)<br />\n      &#x2713; <strong>1826:</strong> Treaty of Yandabo (Burma)\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">8. Lord William Bentinck (1828–1835) &amp; Charter Act of 1833</h2>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Title Milestone:</strong> <mark>Last GG of Bengal</mark> &rarr; <mark class=\"hand-blue\">First GG of India</mark> (<strong>Charter Act of 1833</strong>)</li>\n        <li><strong>Charter Act of 1833:</strong> Ended <strong>ALL EIC commercial trade</strong> (incl. tea &amp; China — pure admin body) &middot; added <strong>4th Law Member (Lord Macaulay)</strong> &amp; Law Commission</li>\n        <li><strong>Sati Abolished (1829):</strong> Regulation XVII (with <strong>Raja Ram Mohan Roy</strong>) &middot; suppressed <strong>Thuggee</strong> (<em>Col. Sleeman</em>), female infanticide &amp; began curbing <strong>human sacrifice</strong></li>\n        <li><strong>Education &amp; Health:</strong> <strong>Macaulay Committee / Minute (1835)</strong> (English education) &middot; <mark class=\"hand-green\">First Medical College (Calcutta, 1835)</mark></li>\n        <li><strong>Economy &amp; Army:</strong> Reduced <strong>EIC employee salaries</strong> &amp; abolished double <strong><em>bhatta</em></strong> (field allowance) &middot; revised <strong>Mahalwari System (1833)</strong> (<em>R. M. Bird</em>; orig. <em>Holt Mackenzie 1822</em> — see Ch. 6!)</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval-blue\">\n      <strong>Title Evolution Master Note!</strong>\n      <b>1st Gov. of Bengal:</b> Robert Clive (1757/65)<br />\n      <b>Last Gov. / 1st GG Bengal:</b> Warren Hastings (1772/73)<br />\n      <b>Last GG Bengal / 1st GG India:</b> William Bentinck (1828/33)<br />\n      <b>Last GG India / 1st Viceroy:</b> Lord Canning (1856/58)<br />\n      <b>Last Viceroy / 1st GG Free India:</b> Mountbatten (1947)<br />\n      <b>1st &amp; Last Indian GG:</b> C. Rajagopalachari (1948–50)\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">9. Governor-Generals (1835–1848)</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Years</th>\n        <th>Governor-General</th>\n        <th>High-Yield Exam Events</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>1835–1836</strong></td><td><strong>Sir Charles Metcalfe</strong></td><td><strong>&ldquo;Liberator of the Indian Press&rdquo;</strong> — repealed licensing rules (<em>Press Act of 1835</em>)</td></tr>\n      <tr><td><strong>1836–1842</strong></td><td><strong>Lord Auckland</strong></td><td><strong>1st Anglo-Afghan War (1839–42)</strong> · Tripartite Treaty (1838) · Kabul retreat disaster (1842)</td></tr>\n      <tr><td><strong>1842–1844</strong></td><td><strong>Lord Ellenborough</strong></td><td><strong>Annexation of Sindh (1843)</strong> (<em>Sir Charles Napier</em>) · <strong>Abolished Slavery (Indian Slavery Act V, 1843)</strong></td></tr>\n      <tr><td><strong>1844–1848</strong></td><td><strong>Lord Hardinge I</strong></td><td><strong>1st Anglo-Sikh War (1845–46)</strong> (<em>Lahore &amp; Bhairowal</em>) · fully ended <strong>Khond <em>Meriah</em> human sacrifice</strong></td></tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">10. Lord Dalhousie (1848–1856) — &ldquo;Maker of Modern India&rdquo;</h2>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Youngest Governor-General</strong> ever (assumed office at age <strong>36</strong>)</li>\n        <li><mark class=\"hand-pink\">Doctrine of Lapse:</mark> Adopted heirs barred from throne without British sanction — Order: <strong>Satara (1848, 1st)</strong> &rarr; Jaitpur &amp; Sambalpur (1849) &rarr; Baghat (1850) &rarr; Udaipur (1852) &rarr; Jhansi (1853) &rarr; Nagpur (1854)</li>\n        <li><strong>War &amp; Conquest:</strong> <strong>2nd Anglo-Sikh War (1848–49)</strong> annexed <strong>Punjab</strong> (<em>Koh-i-Noor</em> taken) &middot; <strong>2nd Anglo-Burmese War (1852–53)</strong> annexed <strong>Lower Burma (Pegu)</strong></li>\n        <li><strong>Misgovernance &amp; Arrears:</strong> <strong>Awadh (1856)</strong> annexed from <em>Wajid Ali Shah</em> (alleged misgovernance, <strong>NOT</strong> Lapse!) &middot; <strong>Berar (1853)</strong> taken from Nizam of Hyderabad for unpaid troop arrears</li>\n        <li><strong>Railways (&ldquo;Father of Indian Railways&rdquo;):</strong> <strong>1st (16 Apr 1853):</strong> Bombay (Bori Bunder) &rarr; Thane (34 km, GIPR) &middot; <strong>2nd (15 Aug 1854):</strong> Howrah (Calcutta) &rarr; Hooghly (~39 km, EIR; 1st in East India) &middot; <em>Railway Minute (1853)</em></li>\n        <li><strong>Telegraph (1853–54):</strong> <strong>Calcutta &rarr; Agra</strong> line (<em>O'Shaughnessy</em>) — vital in 1857 Revolt</li>\n        <li><strong>Postal &amp; PWD (1854):</strong> <strong>Post Office Act (1854)</strong> (uniform <strong>&frac12;-anna stamp</strong>) &middot; separate <strong>Public Works Department (PWD)</strong>, <strong>GT Road</strong>, <strong>Ganges Canal (1854)</strong> &amp; upgraded <strong>Thomason College of Civil Engineering, Roorkee</strong> (est. 1847 — now <em>IIT Roorkee</em>, oldest engineering college in India)</li>\n        <li><strong>Social Reform:</strong> <strong>Widow Remarriage Act (1856)</strong> <em>drafted</em> (championed by <strong>Ishwar Chandra Vidyasagar</strong>; enacted under <em>Lord Canning</em>)</li>\n        <li><strong>Admin &amp; Military:</strong> Made <strong>Shimla</strong> summer capital &amp; Army HQ &middot; raised <strong>Gurkha regiments</strong> &middot; <em>Charter Act 1853</em> passed (see Sec. 11) &middot; <strong>Santhal Rebellion (1855–56)</strong> (<em>Sidhu &amp; Kanhu</em>)</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval-green\">\n      <strong>&ldquo;Father of ...&rdquo; Titles (Dalhousie)</strong>\n      &#x2713; <mark>Father of Indian Railways</mark> (1853)<br />\n      &#x2713; <mark class=\"hand-blue\">Father of Indian Telegraph</mark> (1853–54)<br />\n      &#x2713; <mark class=\"hand-green\">Father of Indian Postal System</mark> (1854)<br />\n      &#x2713; <b>Father of PWD</b> in India (1854)\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:6px;\">Doctrine of Lapse (1848–1856) — Rule, Table &amp; Traps</h3>\n      <ul class=\"hand-list\">\n        <li><strong>Core Rule:</strong> Dependent/protected state without a <strong>natural male heir</strong> &ldquo;lapsed&rdquo; to EIC; adopted heirs could inherit <em>private property</em>, <strong>NOT</strong> the throne without British approval</li>\n        <li><strong>3 State Types:</strong> <em>Created by British</em> (no adoption) &middot; <em>Dependent</em> (needs approval) &middot; <em>Independent</em> (free to adopt)</li>\n        <li><strong>Exam Traps:</strong> <strong>Karauli (1852)</strong> was proposed by Dalhousie but <strong>rejected by COD</strong> &middot; <strong>Awadh (1856, Wajid Ali Shah)</strong> = <em>misgovernance</em>, <strong>NOT</strong> Lapse!</li>\n        <li><strong>Abolished by:</strong> <strong>Lord Canning</strong> (<em>Queen Victoria's Proclamation, 1858</em>) &middot; direct political cause of the <strong>Revolt of 1857</strong></li>\n      </ul>\n    </div>\n    <table class=\"hand-table\">\n      <thead>\n        <tr>\n          <th>Year</th>\n          <th>State (S–J/S–B–U–J–N)</th>\n          <th>Note</th>\n        </tr>\n      </thead>\n      <tbody>\n        <tr><td><strong>1848</strong></td><td><strong>Satara</strong></td><td><strong>FIRST</strong> annexed</td></tr>\n        <tr><td><strong>1849</strong></td><td>Jaitpur &amp; Sambalpur</td><td>Bundelkhand &amp; Odisha</td></tr>\n        <tr><td><strong>1850</strong></td><td>Baghat</td><td>Himachal (later restored)</td></tr>\n        <tr><td><strong>1852</strong></td><td>Udaipur</td><td>Chhattisgarh (<em>not</em> Mewar)</td></tr>\n        <tr><td><strong>1853</strong></td><td><strong>Jhansi</strong></td><td>Rani Lakshmibai</td></tr>\n        <tr><td><strong>1854</strong></td><td><strong>Nagpur</strong></td><td>Bhonsle state</td></tr>\n      </tbody>\n    </table>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:6px;\">Wood's Despatch (1854) — Sir Charles Wood</h3>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Author:</strong> <strong>Sir Charles Wood</strong> (President, <strong>Board of Control</strong>) — sent <em>to</em> Lord Dalhousie (July 1854); <strong>NOT</strong> written by Dalhousie!</li>\n        <li><strong>Nickname:</strong> <em>&ldquo;Magna Carta of English Education in India&rdquo;</em> — rejected Macaulay's Downward Filtration Theory</li>\n        <li><strong>3-Tier Ladder:</strong> <strong>Vernacular</strong> (primary) &rarr; <strong>Anglo-Vernacular</strong> (high school) &rarr; <strong>English</strong> (colleges &amp; universities)</li>\n        <li><strong>Universities (1857):</strong> Modeled on London University at <strong>Calcutta, Bombay &amp; Madras</strong> (opened under <strong>Lord Canning</strong>)</li>\n        <li><strong>Other Pillars:</strong> Provincial <strong>DPI</strong>, <strong>grants-in-aid</strong>, teacher training, vocational &amp; <strong>female education</strong>, secular govt schooling (<em>full detail in Ch. 7</em>)</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval-blue\">\n      <strong>Exam Trap!</strong>\n      <b>Author (1854):</b> Sir Charles Wood (BOC)<br />\n      <b>GG when issued (1854):</b> Lord Dalhousie<br />\n      <b>GG when univ. opened (1857):</b> Lord Canning\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">11. Detailed Notes: All 4 Charter Acts (1793, 1813, 1833 &amp; 1853)</h2>\n  <div class=\"hand-row\">\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:4px;\">Charter Act of 1793 (Sir John Shore)</h3>\n      <ul class=\"hand-list\">\n        <li>Extended EIC's trade monopoly in India for <strong>20 more years</strong></li>\n        <li>Salaries of <strong>Board of Control (BOC)</strong> members &amp; staff paid from <strong>Indian revenues</strong> (remained until 1919!)</li>\n        <li>Extended GG's <strong>overriding power</strong> over his council (originally given to Cornwallis in 1786) to all future GGs &amp; Governors</li>\n        <li>Senior officials barred from leaving India without permission (treated as resignation)</li>\n      </ul>\n    </div>\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:4px;\">Charter Act of 1813 (Lord Minto I)</h3>\n      <ul class=\"hand-list\">\n        <li>Ended <strong>EIC trade monopoly</strong> in India — <strong>EXCEPT</strong> <strong>tea trade</strong> &amp; <strong>trade with China</strong> (opened to all British merchants)</li>\n        <li>Asserted <strong>British Crown's sovereignty</strong> over Company territories in India</li>\n        <li>Allocated <mark>₹1 lakh/year</mark> for education &amp; learning in India</li>\n        <li>Allowed <strong>Christian missionaries</strong> to enter &amp; preach in India</li>\n        <li>Empowered local governments to impose taxes &amp; punish defaulters</li>\n      </ul>\n    </div>\n  </div>\n  <div class=\"hand-row\">\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:4px;\">Charter Act of 1833 (Lord William Bentinck)</h3>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Peak of centralization:</strong> <strong>GG of Bengal &rarr; Governor-General of India</strong> (<em>Bentinck</em>, 1st)</li>\n        <li>Stripped <strong>Bombay &amp; Madras</strong> governors of legislative powers (all law-making vested in GG of India)</li>\n        <li>Ended <strong>ALL EIC commercial trade</strong> (incl. tea &amp; China) — pure <strong>administrative body</strong></li>\n        <li>Added <strong>4th (Law) Member</strong> (<strong>Lord Macaulay</strong>) — non-voting in 1833 &middot; set up <strong>Law Commission (1834)</strong> to codify laws</li>\n        <li><strong>Section 87:</strong> Banned discrimination by religion, birth, descent or colour in Company jobs (open exam attempt blocked by COD)</li>\n        <li>Directed GG to work toward <strong>abolition of slavery</strong> (completed in <strong>1843</strong> under Ellenborough)</li>\n      </ul>\n    </div>\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:4px;\">Charter Act of 1853 (Lord Dalhousie — Last Charter Act!)</h3>\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>No 20-year renewal:</strong> Kept Company rule open-ended — British Parliament could end it anytime!</li>\n        <li><strong>First separation</strong> of <strong>legislative &amp; executive</strong> functions of the GG's Council</li>\n        <li>Created separate <strong>Indian (Central) Legislative Council</strong> — added <strong>6 new Legislative Councillors</strong> (<strong>4 local representatives</strong> from <em>Madras, Bombay, Bengal &amp; Agra</em>)</li>\n        <li>Introduced <mark class=\"hand-green\">open competitive exam for ICS</mark> (Indian Civil Service) — <strong>Macaulay Committee (1854)</strong>; opened to Indians</li>\n        <li>Reduced <strong>Court of Directors</strong> from <strong>24 &rarr; 18</strong> (6 nominated by the Crown)</li>\n        <li><strong>4th (Law) Member</strong> given <strong>full voting rights</strong> on the Council</li>\n      </ul>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">12. Summary Matrix: Key Company Acts (1773–1853)</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Act</th>\n        <th>GG / Key Figure</th>\n        <th>High-Yield Provisions</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Regulating Act, 1773</strong></td><td>Warren Hastings</td><td>1st GG Bengal; SC at Calcutta (1774, CJ <strong>Elijah Impey</strong> + 3); banned private trade &amp; gifts</td></tr>\n      <tr><td><strong>Pitt's India Act, 1784</strong></td><td>William Pitt</td><td><strong>Double Govt:</strong> Court of Directors (commercial) + Board of Control (political); &ldquo;British possessions&rdquo;</td></tr>\n      <tr><td><strong>Charter Act, 1793</strong></td><td>Sir John Shore</td><td>Monopoly extended 20 yrs; <strong>BOC salaries from Indian revenue</strong>; overriding power confirmed</td></tr>\n      <tr><td><strong>Charter Act, 1813</strong></td><td>Lord Minto I</td><td><mark>₹1 lakh/yr</mark> education; Christian missionaries allowed; monopoly ended <em>(except tea &amp; China trade)</em></td></tr>\n      <tr><td><strong>Charter Act, 1833</strong></td><td>William Bentinck</td><td>1st GG of India; <strong>all trade ended</strong>; 4th <strong>Law Member</strong> (<em>Macaulay</em>); Law Commission; centralisation peak</td></tr>\n      <tr><td><strong>Charter Act, 1853</strong></td><td>Lord Dalhousie</td><td>Leg. &amp; Exec. split; <strong>6 Leg. Councillors</strong> (4 local); <strong>open ICS exam</strong> (Macaulay Comm. 1854); COD 24&rarr;18; no 20-yr renewal</td></tr>\n    </tbody>\n  </table>\n</div>\n\n[[visual:history-timeline-1740-1856]]\n\n<div class=\"hand-sheet\">\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>1773 / 1784 Acts:</strong> SC Calcutta / Double Govt</div>\n      <div>&#x2713; <strong>Hastings &rarr; Cornwallis:</strong> Ijaradari &rarr; Perm. Settl.</div>\n      <div>&#x2713; <strong>1813 Act:</strong> ₹1L edu; tea+China kept; Minto I</div>\n      <div>&#x2713; <strong>1816 / 1817 / 1820:</strong> Sugauli / Hindu Coll. / Ryotwari</div>\n      <div>&#x2713; <strong>Bentinck (1833):</strong> 1st GG India; Sati; Med. Coll.</div>\n      <div>&#x2713; <strong>1835–48:</strong> Metcalfe, Auckland, Ellenborough, Hardinge I</div>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">13. Assertion–Reason Practice</h2>\n  <div class=\"hand-row\">\n    <div class=\"hand-mcq\">\n      <p><strong>A:</strong> Awadh was annexed by Lord Dalhousie in 1856 under the Doctrine of Lapse.</p>\n      <p><strong>R:</strong> Dalhousie annexed Awadh alleging chronic misgovernance by Nawab Wajid Ali Shah.</p>\n      <ul class=\"hand-list\">\n        <li>(a) Both A &amp; R true and R explains A</li>\n        <li>(b) Both true, R does not explain A</li>\n        <li>(c) A true, R false</li>\n        <li>(d) A false, R true</li>\n      </ul>\n      <span class=\"hand-ans\">Ans: (d)</span>\n    </div>\n    <div class=\"hand-oval-blue\">\n      <strong>Exam Trap Check!</strong>\n      Remember: <strong>Satara (1848)</strong> was <em>first</em> under Lapse; <strong>Awadh (1856)</strong> was annexed for <em>misgovernance</em>, NOT Lapse!\n    </div>\n  </div>\n</div>",
    "keyTakeaways": [
      "Regulating Act 1773 (Lord North Committee) made Warren Hastings the 1st GG of Bengal, set up SC at Calcutta (1774, 1 CJ Elijah Impey + 3 judges), banned private trade, extended Court of Directors term (1 → 4 yrs), and subordinated Bombay & Madras.",
      "Pitt's India Act 1784 (NOT 1786 — separate Act of 1786 gave Cornwallis veto power) created Double Government (COD + 6-member Crown-appointed BOC) and cut GG's council from 4 → 3.",
      "Warren Hastings (1772–85) abolished Dual Govt & Dastaks, shifted Treasury Murshidabad → Calcutta, set up Ijaradari (1772), Board of Revenue, Calcutta Madrasa (1781), Asiatic Society (1784, William Jones) & Charles Wilkins' Gita (1785); Cornwallis (1786–93) brought Permanent Settlement (1793), Civil Services, Daroga System (1792), 4 Circuit Courts & Sanskrit College (1791).",
      "Wellesley (1798–1805) brought Subsidiary Alliance (Hyderabad 1st, 1798) & Fort William College (1800); Barlow (1805–07) saw Vellore Mutiny (1806); Minto I (1807–13) signed Treaty of Amritsar (1809) & Charter Act 1813 (monopoly ended except tea & China, ₹1L edu, missionaries — NOT Morley–Minto 1909!).",
      "Francis Hastings (1813–23) oversaw Gorkha War / Treaty of Sugauli (1816), Pindaris, Ryotwari (1820, Thomas Munro) & Hindu College (1817); Amherst (1823–28) fought 1st Anglo-Burmese War (Treaty of Yandabo, 1826).",
      "William Bentinck (1828–35) became Last GG of Bengal & 1st GG of India (Charter Act 1833 — all trade ended, 4th Law Member Macaulay); abolished Sati (1829), curbed Thuggee/human sacrifice, cut double bhatta & salaries, revised Mahalwari (1833), opened Calcutta Medical College (1835) & Macaulay Minute (1835).",
      "1835–48 bridge: Metcalfe (1835–36, Liberator of Indian Press), Auckland (1836–42, 1st Afghan War), Ellenborough (1842–44, Sindh 1843 & Slavery abolished 1843), Hardinge I (1844–48, 1st Sikh War & Khond Meriah ended); followed by Dalhousie (1848–56, Lapse, Railways 1853, Wood's Despatch 1854)."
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
    "chapterNumber": 6,
    "title": "British Policies: Princely States & Land Revenue Systems",
    "summary": "The 5 stages of British policy toward Princely States (1740–1947), detailed notes on all 6 Important Settlements (Subsidiary Alliance, Doctrine of Lapse, Ijaradari, Permanent, Ryotwari, Mahalwari), and economic impact.",
    "readTimeMinutes": 12,
    "sortOrder": 60,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <h2 class=\"hand-sec\">1. Five Stages of Policy Toward Princely States</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Stage</th>\n        <th>Period</th>\n        <th>Key Feature &amp; Architect</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>1. Struggle for Equality</strong></td><td>1740–1765</td><td>EIC behaved as an equal rival trading company alongside Indian powers</td></tr>\n      <tr><td><strong>2. Policy of Ring Fence</strong></td><td>1765–1813</td><td><strong>Warren Hastings</strong> created buffer states (Awadh) to defend EIC borders</td></tr>\n      <tr><td><strong>3. Subordinate Isolation</strong></td><td>1813–1857</td><td>Paramountcy asserted; external affairs surrendered; <em>Doctrine of Lapse</em> peak</td></tr>\n      <tr><td><strong>4. Subordinate Union</strong></td><td>1857–1935</td><td>Crown rewarded loyal princes (no more annexations); <em>Chamber of Princes (1921)</em>; <em>Butler Comm. (1927)</em></td></tr>\n      <tr><td><strong>5. Equal Federation</strong></td><td>1935–1947</td><td>Proposed by <strong>GoI Act 1935</strong> (optional federation — <em>never implemented</em>)</td></tr>\n    </tbody>\n  </table>\n</div>\n\n[[visual:history-princely-states-stages]]\n\n<div class=\"hand-sheet\">\n  <h2 class=\"hand-sec\">2. Important Settlements &amp; Policies — Detailed Guide</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>#</th>\n        <th>Settlement / Policy</th>\n        <th>Architect / GG</th>\n        <th>Year &amp; First / Area</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>1</strong></td><td><strong>Subsidiary Alliance</strong></td><td>Lord Richard Wellesley</td><td><strong>1798</strong> — 1st: <strong>Nizam of Hyderabad</strong></td></tr>\n      <tr><td><strong>2</strong></td><td><strong>Doctrine of Lapse</strong></td><td>Lord Dalhousie</td><td><strong>1848</strong> — 1st: <strong>Satara</strong></td></tr>\n      <tr><td><strong>3</strong></td><td><strong>Ijaradari System</strong></td><td>Warren Hastings</td><td><strong>1772</strong> — Land auctioning (Bengal)</td></tr>\n      <tr><td><strong>4</strong></td><td><strong>Permanent Settlement</strong></td><td>Lord Cornwallis</td><td><strong>1793</strong> — ~19% (Bengal, Bihar, Odisha)</td></tr>\n      <tr><td><strong>5</strong></td><td><strong>Ryotwari System</strong></td><td>Lord Francis Hastings (<em>Munro</em>)</td><td><strong>1820</strong> — ~51% (Madras, Bombay)</td></tr>\n      <tr><td><strong>6</strong></td><td><strong>Mahalwari System</strong></td><td>Holt Mackenzie &amp; Bentinck</td><td><strong>1822 / 1833</strong> — ~30% (NW, Punjab)</td></tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-row\">\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:6px;\">2.1 Subsidiary Alliance (1798) — Lord Richard Wellesley</h3>\n      <ul class=\"hand-list hand-check\">\n        <li>Promised protection from external aggression; in practice, Indian rulers disbanded independent armies, hosted a permanent <strong>British Resident</strong> &amp; paid troop subsidies (or ceded territory)</li>\n        <li>Rulers could <strong>NOT</strong> employ foreigners or hold independent diplomatic relations without British consent</li>\n        <li><strong>State Order (H–M–T–A–P):</strong> <mark>Hyderabad (1798, 1st — Nizam)</mark> &rarr; Mysore (1799) &rarr; Tanjore (1799) &rarr; Awadh (1801) &rarr; Peshwa (1802)</li>\n      </ul>\n    </div>\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:6px;\">2.2 Doctrine of Lapse (1848–1856) — Lord Dalhousie</h3>\n      <ul class=\"hand-list hand-arrow\">\n        <li>Dependent/protected states without a <strong>natural male heir</strong> lapsed to EIC; adopted sons inherited private property only, not the throne without British approval</li>\n        <li><strong>Order (S–J/S–B–U–J–N):</strong> <strong>Satara (1848, 1st)</strong> &rarr; Jaitpur &amp; Sambalpur (1849) &rarr; Baghat (1850) &rarr; Udaipur (1852) &rarr; Jhansi (1853) &rarr; Nagpur (1854)</li>\n        <li><strong>Traps:</strong> <em>Karauli (1852)</em> rejected by COD &middot; <em>Awadh (1856)</em> = misgovernance (NOT Lapse) &middot; abolished by <strong>Lord Canning (1858)</strong></li>\n      </ul>\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:6px;\">2.3 Ijaradari System (1772) — Warren Hastings</h3>\n      <ul class=\"hand-list\">\n        <li><strong>Mechanism:</strong> Land revenue collection rights were <strong>auctioned</strong> to the highest bidder (<em>ijaradar</em>) for <strong>5 years</strong> (<em>quinquennial</em>, changed to annual in <strong>1777</strong>)</li>\n        <li><strong>Why It Failed:</strong> Speculative bidders had no stake in long-term farming; harsh extortion ruined Bengal peasants &rarr; replaced by <strong>Permanent Settlement (1793)</strong></li>\n      </ul>\n    </div>\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:6px;\">2.4 Permanent Settlement / Zamindari / Jagirdari (1793) — Lord Cornwallis</h3>\n      <ul class=\"hand-list\">\n        <li><strong>Planner:</strong> <strong>Sir John Shore</strong> &middot; Area: <mark class=\"hand-pink\">~19%</mark> (Bengal, Bihar, Odisha, UP/Varanasi, N. Carnatic)</li>\n        <li><strong>Terms:</strong> Zamindars became hereditary owners; revenue fixed forever — <strong>10/11 (&asymp;89%) EIC, 1/11 (&asymp;11%) Zamindar</strong>; <mark>Sunset Law</mark> (estate auctioned if unpaid before sunset on due date)</li>\n        <li><strong>Flaw:</strong> Peasant rent was <em>never capped</em>; led to absentee landlordism &amp; heavy exploitation</li>\n      </ul>\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:6px;\">2.5 Ryotwari System (1820) — Lord Francis Hastings</h3>\n      <ul class=\"hand-list\">\n        <li><strong>Architects:</strong> <strong>Sir Thomas Munro</strong> &amp; <em>Capt. Alexander Read</em> &middot; Area: <mark class=\"hand-blue\">~51% (Largest share!)</mark> (Madras, Bombay, Assam, Coorg, Berar)</li>\n        <li><strong>Terms:</strong> Direct tax settlement with the <strong>ryot (peasant)</strong> — no middleman zamindar; land surveyed &amp; revenue reassessed every <strong>20–30 years</strong></li>\n        <li><strong>Flaw:</strong> Excessive tax rates forced peasants into moneylender debt &amp; loss of land</li>\n      </ul>\n    </div>\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:6px;\">2.6 Mahalwari System (1822 / 1833) — Mackenzie &amp; Bentinck</h3>\n      <ul class=\"hand-list\">\n        <li><strong>Architects:</strong> Originally devised by <strong>Holt Mackenzie (1822)</strong>; revised &amp; rolled out under <strong>Lord William Bentinck (1833)</strong> by <em>R. M. Bird</em> &middot; Area: <mark>~30%</mark></li>\n        <li><strong>Regions:</strong> Gangetic Valley, NW Provinces, Central India &amp; Punjab</li>\n        <li><strong>Terms:</strong> <em>&ldquo;Mahal&rdquo;</em> = estate/village; village headman (<strong>Lambardar / Sarpanch</strong>) collected revenue <strong>collectively</strong>; periodically revised</li>\n      </ul>\n    </div>\n  </div>\n</div>\n\n[[visual:history-settlement-pyramids]]\n\n<div class=\"hand-sheet\">\n  <h2 class=\"hand-sec\">3. Quick Comparison Table: 3 Land Revenue Systems</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Feature</th>\n        <th>Permanent / Zamindari</th>\n        <th>Ryotwari</th>\n        <th>Mahalwari</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Year &amp; Founder</strong></td><td><strong>1793</strong> — Lord Cornwallis (<em>John Shore</em> planned)</td><td><strong>1820</strong> — Thomas Munro &amp; Capt. Read</td><td><strong>1822 / 1833</strong> — Holt Mackenzie &amp; Bentinck</td></tr>\n      <tr><td><strong>Area Share</strong></td><td><mark class=\"hand-pink\">~19%</mark></td><td><mark class=\"hand-blue\">~51% (Largest!)</mark></td><td><mark>~30%</mark></td></tr>\n      <tr><td><strong>Who Paid Tax?</strong></td><td><strong>Zamindar</strong> (hereditary owner)</td><td><strong>Ryot</strong> (peasant directly)</td><td><strong>Lambardar</strong> (village headman)</td></tr>\n      <tr><td><strong>Regions</strong></td><td>Bengal, Bihar, Odisha, Varanasi, N. Carnatic</td><td>Madras, Bombay, Assam, Coorg, Berar</td><td>Gangetic Valley, NW Provinces, Central India, Punjab</td></tr>\n      <tr><td><strong>Key Rule / Flaw</strong></td><td><strong>10/11 EIC, 1/11 Zamindar</strong>; <mark>Sunset Law</mark> (auction if unpaid by sunset!)</td><td>Reassessed periodically (20–30 yrs); very high rates crushed peasants</td><td><em>&ldquo;Mahal&rdquo;</em> = estate/village; individual farming, <strong>collective payment</strong></td></tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">4. Drawbacks &amp; Economic Impact</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>Zamindari flaws:</strong> Zamindar's demand from peasants was <em>never capped</em> · Absentee landlordism · Tax higher than in England!</li>\n        <li><strong>De-industrialisation:</strong> One-way free trade ruined Indian handlooms &amp; handicrafts</li>\n        <li><strong>Commercialisation:</strong> Forced shift to cash crops (indigo, cotton, opium) &rarr; frequent famines</li>\n        <li><strong>Drain of Wealth:</strong> Exposed by <strong>Dadabhai Naoroji</strong> (<em>Poverty &amp; Un-British Rule in India</em>) &amp; <strong>R. C. Dutt</strong> (<em>Economic History of India</em>)</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval\">\n      <strong>Memory Trick: Z – R – M</strong>\n      Area share: <b>19% – 51% – 30%</b><br />\n      Founders:<br />\n      <b>C</b>ornwallis (Z) · <b>M</b>unro (R) · <b>H</b>olt (M)<br />\n      <small>Ryot = Peasant · Mahal = Village</small>\n    </div>\n  </div>\n</div>\n\n[[visual:history-map-land-revenue]]\n\n<div class=\"hand-sheet\">\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>Princely trick:</strong> E – R – SI – SU – EF</div>\n      <div>&#x2713; <strong>Subsidiary Alliance:</strong> Wellesley (1798, Hyderabad)</div>\n      <div>&#x2713; <strong>Doctrine of Lapse:</strong> Dalhousie (1848, Satara)</div>\n      <div>&#x2713; <strong>Ijaradari (1772):</strong> Hastings (land auctioning)</div>\n      <div>&#x2713; <strong>Zamindari (1793):</strong> Cornwallis (19%, Sunset Law)</div>\n      <div>&#x2713; <strong>Ryotwari (1820):</strong> Munro / F. Hastings (51% max)</div>\n      <div>&#x2713; <strong>Mahalwari (1822/33):</strong> Mackenzie / Bentinck (30%)</div>\n      <div>&#x2713; <strong>Drain Theory:</strong> Dadabhai Naoroji &amp; R. C. Dutt</div>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">5. Assertion–Reason Practice</h2>\n  <div class=\"hand-row\">\n    <div class=\"hand-mcq\">\n      <p><strong>A:</strong> In the Mahalwari System, land revenue was collected from the village community collectively.</p>\n      <p><strong>R:</strong> The village headman (Lambardar) was made responsible for collecting and paying the assessed revenue for the whole Mahal.</p>\n      <ul class=\"hand-list\">\n        <li>(a) Both A &amp; R true and R explains A</li>\n        <li>(b) Both true, R does not explain A</li>\n        <li>(c) A true, R false</li>\n        <li>(d) A false, R true</li>\n      </ul>\n      <span class=\"hand-ans\">Ans: (a)</span>\n    </div>\n    <div class=\"hand-oval-blue\">\n      <strong>Exam Trap Check!</strong>\n      Which system covered the <strong>LARGEST area</strong> of British India? <strong>Ryotwari (~51%)</strong> — NOT Zamindari (~19%)!\n    </div>\n  </div>\n</div>",
    "keyTakeaways": [
      "Five stages of Princely States policy (E–R–SI–SU–EF): Equality (1740–65), Ring Fence (1765–1813), Subordinate Isolation (1813–57), Subordinate Union (1857–1935), and Equal Federation (1935–47).",
      "Political settlements: Subsidiary Alliance (1798, Richard Wellesley — 1st state: Nizam of Hyderabad; order H–M–T–A–P) and Doctrine of Lapse (1848–56, Lord Dalhousie — 1st state: Satara; order S–J/S–B–U–J–N; Awadh 1856 was misgovernance, abolished by Canning in 1858).",
      "Ijaradari System (1772, Warren Hastings) auctioned land revenue to the highest bidder for 5 years (annual from 1777) — replaced by Permanent Settlement / Zamindari (1793, Cornwallis, ~19% area, 10/11 EIC, Sunset Law).",
      "Ryotwari System (1820, Lord Francis Hastings; Thomas Munro & Capt. Alexander Read) covered ~51% (largest share!) — direct tax collection from the ryot (peasant) in Madras, Bombay, Assam & Coorg.",
      "Mahalwari System (1822 / 1833, Holt Mackenzie & William Bentinck / R. M. Bird) covered ~30% — village headman (Lambardar) collected revenue collectively in Gangetic Valley, NW Provinces & Punjab.",
      "Economic drain ('Drain of Wealth') was exposed by Dadabhai Naoroji in 'Poverty and Un-British Rule in India' (1901) and R. C. Dutt in 'Economic History of India'."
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
    "chapterNumber": 7,
    "title": "Development of Education & Press under British Rule",
    "summary": "From Calcutta Madrasa (1781) and Wood's Despatch (1854) to Wardha Scheme (1937) & Sargent Plan (1944), plus the Press Acts from Hickey's Bengal Gazette to the Vernacular Press Act (1878).",
    "readTimeMinutes": 13,
    "sortOrder": 70,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <h2 class=\"hand-sec\">1. Early Education Milestones (1781–1854)</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Year</th>\n        <th>Institution / Milestone</th>\n        <th>Founder / Key Fact</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>1781</strong></td><td><strong>Calcutta Madrasa</strong></td><td><strong>Warren Hastings</strong> — 1st EIC educational body (Arabic, Persian, Islamic law)</td></tr>\n      <tr><td><strong>1791</strong></td><td><strong>Sanskrit College, Banaras</strong></td><td><strong>Jonathan Duncan</strong> — Hindu law &amp; philosophy</td></tr>\n      <tr><td><strong>1800</strong></td><td><strong>Fort William College</strong></td><td><strong>Lord Wellesley</strong> — train civil servants (closed 1802)</td></tr>\n      <tr><td><strong>1813</strong></td><td><strong>Charter Act 1813</strong></td><td><mark>₹1 lakh/yr</mark> allocated for modern education</td></tr>\n      <tr><td><strong>1817</strong></td><td><strong>Hindu College, Calcutta</strong></td><td><strong>Raja Ram Mohan Roy, David Hare &amp; Sir Edward Hyde East</strong></td></tr>\n      <tr><td><strong>1835</strong></td><td><strong>Macaulay's Minute</strong></td><td>English medium under <strong>Bentinck</strong>; <em>Downward Filtration Theory</em></td></tr>\n      <tr><td><strong>1854</strong></td><td><strong>Wood's Despatch</strong></td><td><strong>Sir Charles Wood</strong> (Pres., BOC) — <mark class=\"hand-green\">Magna Carta of English Education</mark> — Cal, Bom, Mad Univ. (1857)</td></tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-row\">\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:6px;\">Orientalist vs. Anglicist Debate &amp; Macaulay's Minute (1835)</h3>\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>Dispute:</strong> How to spend the <strong>₹1 lakh/yr</strong> granted by <strong>Charter Act 1813</strong> — <em>Orientalists</em> (<strong>H. T. Prinsep</strong>) backed Sanskrit, Arabic &amp; Persian; <em>Anglicists</em> (<strong>Lord Macaulay</strong>) backed Western science &amp; English</li>\n        <li><strong>Macaulay's Minute (2 Feb 1835):</strong> As 4th Law Member &amp; President of General Committee of Public Instruction, Macaulay won support from <strong>Lord William Bentinck</strong> &rarr; <strong>English Education Act (7 Mar 1835)</strong></li>\n        <li><strong>Downward Filtration Theory:</strong> Educate a small upper-class elite first so knowledge &ldquo;filters down&rdquo; to the masses (aimed to create a class <em>&ldquo;Indian in blood and colour, but English in tastes&rdquo;</em>)</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval-green\">\n      <strong>Bethune School (1849)</strong>\n      Founded in <strong>Calcutta</strong> by <strong>J. E. D. Bethune</strong> (with <em>Ishwar Chandra Vidyasagar</em>) — landmark institution for <strong>female education</strong> in modern India!\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:4px;\">Wood's Despatch (1854) — Key Recommendations</h3>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Author:</strong> <strong>Sir Charles Wood</strong> (President, <strong>Board of Control</strong>) — sent to <strong>Lord Dalhousie</strong> (July 1854); <em>rejected</em> Macaulay's Downward Filtration Theory</li>\n        <li><strong>3-Tier Ladder:</strong> <strong>Vernacular</strong> (primary) &rarr; <strong>Anglo-Vernacular</strong> (high school) &rarr; <strong>English</strong> (colleges &amp; universities)</li>\n        <li><strong>Universities (1857):</strong> Modeled on London University at <strong>Calcutta, Bombay &amp; Madras</strong> (opened under <em>Lord Canning</em>)</li>\n        <li><strong>Admin &amp; Funding:</strong> Separate <strong>Dept. of Public Instruction (DPI)</strong> in every province &middot; <strong>Grants-in-aid</strong> for private institutions</li>\n        <li><strong>Scope:</strong> <strong>Female education</strong>, teacher training, vocational instruction &amp; strictly <strong>secular</strong> govt education</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval-blue\">\n      <strong>Exam Trap!</strong>\n      <b>Author (1854):</b> Sir Charles Wood (BOC)<br />\n      <b>GG when issued (1854):</b> Lord Dalhousie<br />\n      <b>GG when univ. opened (1857):</b> Lord Canning\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">2. Later Education Commissions (1882–1944)</h2>\n  <div class=\"hand-row\">\n    <table class=\"hand-table\">\n      <thead>\n        <tr>\n          <th>Year</th>\n          <th>Commission / Plan</th>\n          <th>Key Focus</th>\n        </tr>\n      </thead>\n      <tbody>\n        <tr><td><strong>1882</strong></td><td><strong>Hunter Commission</strong></td><td>Primary &amp; secondary education (Lord Ripon)</td></tr>\n        <tr><td><strong>1902–04</strong></td><td><strong>Raleigh / Univ. Act</strong></td><td>University reforms (Lord Curzon)</td></tr>\n        <tr><td><strong>1917</strong></td><td><strong>Saddler Commission</strong></td><td>Calcutta Univ.; 12-yr schooling before degree</td></tr>\n        <tr><td><strong>1929</strong></td><td><strong>Hartog Committee</strong></td><td>Quality over quantity; primary wastage</td></tr>\n        <tr><td><strong>1937</strong></td><td><strong>Wardha Scheme (<em>Nai Talim</em>)</strong></td><td>Gandhi's <em>Harijan</em> plan; <mark>Dr. Zakir Hussain</mark> comm.; craft-based, mother tongue (7–14 yrs)</td></tr>\n        <tr><td><strong>1944</strong></td><td><strong>Sargent Report</strong></td><td>Post-war plan: <strong>universal free education (6–14 yrs)</strong>; pre-primary (3–6 yrs)</td></tr>\n      </tbody>\n    </table>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">Memory Trick: W – H – S – W – S</span>\n      <b>1854</b> Wood's<br />\n      <b>1882</b> Hunter<br />\n      <b>1917</b> Saddler<br />\n      <b>1937</b> Wardha (<em>Nai Talim</em>)<br />\n      <b>1944</b> Sargent Plan\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:6px;\">Detailed Notes: Commissions (1882–1944)</h3>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Hunter Commission (1882, Lord Ripon):</strong> Focused strictly on <strong>primary &amp; secondary</strong> education (did <em>not</em> review universities); handed primary schools to <strong>local bodies / municipalities</strong>; split secondary into <em>literary</em> &amp; <em>vocational</em> streams; promoted private &amp; female schooling</li>\n        <li><strong>Raleigh Commission (1902) &amp; Indian Universities Act (1904, Lord Curzon):</strong> Tightened govt control over universities; shrank senate size (<strong>50–100</strong>); raised official nominees; gave ₹5 lakh/yr grant for 5 yrs — strongly opposed by nationalists (<em>Gokhale</em>)</li>\n        <li><strong>Saddler Commission (1917–19, Calcutta Univ.):</strong> Recommended <strong>12-year schooling + 3-year degree</strong> (roots of <em>10+2+3</em>), separate <strong>Board of Secondary &amp; Intermediate Education</strong>, and unitary teaching universities (<em>Aligarh, Lucknow, Dhaka</em>)</li>\n        <li><strong>Hartog Committee (1929):</strong> Warned against <strong>wastage &amp; stagnation</strong> (dropouts) in primary schooling; urged <strong>quality &amp; consolidation</strong> over rushed expansion</li>\n        <li><strong>Wardha Scheme / <em>Nai Talim</em> (1937):</strong> Based on Gandhi's articles in <em>Harijan</em>; committee chaired by <strong>Dr. Zakir Hussain</strong>; <strong>free &amp; compulsory mother-tongue, craft-based education</strong> for ages <strong>7–14</strong> (<em>&ldquo;learning by doing&rdquo;</em>)</li>\n        <li><strong>Sargent Plan (1944):</strong> Post-war national blueprint targeting <strong>universal free &amp; compulsory education (ages 6–14)</strong> within <strong>40 years</strong>, pre-primary (3–6 yrs), and abolition of intermediate course</li>\n      </ul>\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">3. Development of Press &amp; Press Acts</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>Bengal Gazette (1780):</strong> India's 1st newspaper by <em>James Augustus Hicky</em> (criticized Warren Hastings; press seized 1782)</li>\n        <li><strong>Censorship of Press Act (1799):</strong> <em>Lord Wellesley</em> — wartime fear of French invasion; pre-censorship imposed</li>\n        <li><strong>Licensing Regulations (1823):</strong> <em>John Adams</em> — required licence to publish; forced Raja Ram Mohan Roy to close <em>Mirat-ul-Akhbar</em></li>\n        <li><strong>Metcalfe Act (1835):</strong> <mark class=\"hand-green\">Charles Metcalfe = &ldquo;Liberator of the Indian Press&rdquo;</mark> — repealed 1823 licensing restrictions</li>\n        <li><mark class=\"hand-pink\">Vernacular Press Act (1878):</mark> <strong>Lord Lytton</strong> (<em>&ldquo;Gagging Act&rdquo;</em>) — security bond + seize press; targeted Indian-language papers only · <em>Amrita Bazar Patrika</em> switched Bengali &rarr; English overnight! · <strong>Repealed by Lord Ripon (1882)</strong></li>\n        <li><strong>Newspapers (Incitement to Offences) Act (1908) &amp; Indian Press Act (1910):</strong> Heavy security deposits (₹500–₹10,000) &amp; confiscation powers against nationalist press</li>\n        <li><strong>Indian Press (Emergency Powers) Act (1931):</strong> Passed during Civil Disobedience to suppress Congress propaganda</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval\">\n      <strong>Fact-Check Note!</strong>\n      <b>VPA (1878)</b> was passed by <strong>Lytton</strong> and repealed by <strong>Ripon in 1882</strong> (NOT 1883!).\n    </div>\n  </div>\n\n  <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:6px;\">Important Early Newspapers — Quick Table</h3>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Year</th>\n        <th>Newspaper</th>\n        <th>Language</th>\n        <th>Founder / Editor</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>1780</strong></td><td><strong><em>Bengal Gazette</em></strong></td><td>English</td><td><strong>James Augustus Hicky</strong> (1st in India)</td></tr>\n      <tr><td><strong>1818</strong></td><td><strong><em>Samachar Darpan</em></strong></td><td>Bengali</td><td><strong>Serampore Mission</strong> (1st Bengali weekly)</td></tr>\n      <tr><td><strong>1821</strong></td><td><strong><em>Sambad Kaumudi</em></strong></td><td>Bengali</td><td><strong>Raja Ram Mohan Roy</strong> (anti-Sati)</td></tr>\n      <tr><td><strong>1822</strong></td><td><strong><em>Mirat-ul-Akhbar</em></strong></td><td>Persian</td><td><strong>Raja Ram Mohan Roy</strong></td></tr>\n      <tr><td><strong>1851</strong></td><td><strong><em>Rast Goftar</em></strong></td><td>Gujarati</td><td><strong>Dadabhai Naoroji</strong> (Parsi reform)</td></tr>\n      <tr><td><strong>1853</strong></td><td><strong><em>Hindu Patriot</em></strong></td><td>English</td><td><strong>Harish Chandra Mukherjee</strong> (Indigo revolt)</td></tr>\n      <tr><td><strong>1858</strong></td><td><strong><em>Som Prakash</em></strong></td><td>Bengali</td><td><strong>Dwarkanath Vidyabhushan</strong> (VPA target)</td></tr>\n      <tr><td><strong>1868</strong></td><td><strong><em>Amrita Bazar Patrika</em></strong></td><td>BN &rarr; EN</td><td><strong>Sisir Kumar &amp; Motilal Ghosh</strong></td></tr>\n      <tr><td><strong>1878</strong></td><td><strong><em>The Hindu</em></strong></td><td>English</td><td><strong>G. Subramania Iyer</strong> (Madras)</td></tr>\n      <tr><td><strong>1881</strong></td><td><strong><em>Kesari</em> &amp; <em>Mahratta</em></strong></td><td>Marathi / EN</td><td><div class=\"hand-gg-cell\"><img class=\"hand-gg-photo\" src=\"/learn/history-leaders/bal-gangadhar-tilak.jpg\" alt=\"Bal Gangadhar Tilak\" loading=\"lazy\" /><span><strong>Bal Gangadhar Tilak</strong></span></div></td></tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>1st EIC college:</strong> Calcutta Madrasa (1781)</div>\n      <div>&#x2713; <strong>Macaulay's Minute:</strong> 1835 (Downward Filtration)</div>\n      <div>&#x2713; <strong>Wood's Despatch:</strong> 1854 (Sir Charles Wood)</div>\n      <div>&#x2713; <strong>Hunter / Curzon Univ.:</strong> 1882 / 1904</div>\n      <div>&#x2713; <strong>Saddler / Hartog:</strong> 1917 (10+2+3) / 1929</div>\n      <div>&#x2713; <strong>Wardha / Sargent:</strong> 1937 (7–14) / 1944 (6–14)</div>\n      <div>&#x2713; <strong>1st Newspaper:</strong> Bengal Gazette (1780, Hicky)</div>\n      <div>&#x2713; <strong>Liberator of Press:</strong> Charles Metcalfe (1835)</div>\n      <div>&#x2713; <strong>Gagging Act:</strong> VPA 1878 (Lytton &rarr; Ripon 1882)</div>\n      <div>&#x2713; <strong>Kesari / Mahratta:</strong> Tilak (Marathi / English)</div>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">4. Assertion–Reason Practice</h2>\n  <div class=\"hand-row\">\n    <div class=\"hand-mcq\">\n      <p><strong>A:</strong> The Vernacular Press Act of 1878 was nicknamed the &ldquo;Gagging Act&rdquo;.</p>\n      <p><strong>R:</strong> It placed strict bonds and seizure powers only on Indian-language newspapers while sparing English-language newspapers.</p>\n      <ul class=\"hand-list\">\n        <li>(a) Both A &amp; R true and R explains A</li>\n        <li>(b) Both true, R does not explain A</li>\n        <li>(c) A true, R false</li>\n        <li>(d) A false, R true</li>\n      </ul>\n      <span class=\"hand-ans\">Ans: (a)</span>\n    </div>\n    <div class=\"hand-oval-blue\">\n      <strong>Exam Trap Check!</strong>\n      Which paper famously switched from Bengali to <strong>English overnight</strong> to escape VPA 1878? <strong>Amrita Bazar Patrika!</strong>\n    </div>\n  </div>\n</div>",
    "keyTakeaways": [
      "Early EIC institutions: Calcutta Madrasa (1781, Warren Hastings), Sanskrit College Banaras (1791, Jonathan Duncan), Fort William College (1800, Wellesley), Hindu College Calcutta (1817, Raja Ram Mohan Roy & David Hare), and Bethune School (1849, female education).",
      "Orientalist vs. Anglicist debate (H. T. Prinsep vs. Lord Macaulay) ended with Macaulay's Minute (2 Feb 1835) and English Education Act (7 Mar 1835) adopting English medium & Downward Filtration Theory under William Bentinck.",
      "Wood's Despatch (1854, authored by Sir Charles Wood — President, Board of Control) rejected Downward Filtration, laid the 3-tier ladder (Vernacular → Anglo-Vernacular → English), and created Calcutta, Bombay & Madras Universities (1857, under Canning).",
      "Hunter Commission (1882, Ripon) focused on primary & secondary schooling; Raleigh/Universities Act (1904, Curzon) tightened govt control over senates.",
      "Saddler Commission (1917–19) proposed 12-yr schooling + 3-yr degree (10+2+3 roots); Hartog Committee (1929) flagged wastage & stagnation in primary education.",
      "Wardha Scheme (1937, Nai Talim, Dr. Zakir Hussain Comm.) proposed craft-based mother-tongue education (ages 7–14); Sargent Plan (1944) planned universal free education (ages 6–14) within 40 years.",
      "Hicky's Bengal Gazette (1780) was India's 1st newspaper; Charles Metcalfe (1835) is the 'Liberator of the Indian Press'; Licensing Regulations (1823, John Adams) closed Mirat-ul-Akhbar.",
      "Vernacular Press Act (1878, 'Gagging Act') was passed by Lord Lytton (Amrita Bazar Patrika switched Bengali → English overnight) and repealed by Lord Ripon in 1882; later Indian Press Acts came in 1908, 1910 & 1931."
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
    "chapterNumber": 8,
    "title": "Socio-Religious Reform Movements",
    "summary": "Brahmo Samaj, Arya Samaj, Prarthana Samaj, Satyashodhak Samaj, Young Bengal, Theosophical Society & Annie Besant, Parsi Reforms (Rast Goftar), Wahabi Movement, and Justice Party.",
    "readTimeMinutes": 18,
    "sortOrder": 80,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <h2 class=\"hand-sec\">1. Key Reform Organisations — Quick Comparison Table</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Organisation / Movement</th>\n        <th>Year &amp; Place</th>\n        <th>Founder(s)</th>\n        <th>Key Slogan / Work / Goal</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Brahmo Samaj</strong></td><td>1828, Calcutta</td><td><strong>Raja Ram Mohan Roy</strong></td><td>Monotheism; anti-Sati (1829); <em>Vedanta College (1825)</em></td></tr>\n      <tr><td><strong>Young Bengal</strong></td><td>1820s, Calcutta</td><td><strong>Henry Vivian Derozio</strong></td><td>Rationalism &amp; free thought (Hindu College)</td></tr>\n      <tr><td><strong>Prarthana Samaj</strong></td><td>1867, Bombay</td><td><strong>Atmaram Pandurang</strong></td><td>M. G. Ranade joined; social &amp; widow reform</td></tr>\n      <tr><td><strong>Satyashodhak Samaj</strong></td><td>1873, Pune</td><td><strong>Jyotirao Phule</strong></td><td>Anti-caste; <em>Gulamgiri (1873)</em>; priestless weddings</td></tr>\n      <tr><td><strong>Arya Samaj</strong></td><td>1875, Bombay</td><td><strong>Swami Dayanand Saraswati</strong></td><td><mark>&ldquo;Go Back to the Vedas&rdquo;</mark>; <em>Satyarth Prakash</em> (Hindi)</td></tr>\n      <tr><td><strong>Theosophical Society</strong></td><td>1875 NY / 1882 Adyar</td><td>Blavatsky &amp; Olcott (<strong>Annie Besant</strong>)</td><td>Central Hindu College (1898 &rarr; <strong>BHU 1916</strong>)</td></tr>\n      <tr><td><strong>Ramakrishna Mission</strong></td><td>1897, Belur</td><td><strong>Swami Vivekananda</strong></td><td>Service to humanity; Chicago speech (1893)</td></tr>\n      <tr><td><strong>Rahnumai Mazdayasnan</strong></td><td>1851, Bombay</td><td><strong>Dadabhai Naoroji</strong>, S. S. Bengalee, K. R. Cama</td><td>Parsi reform; weekly <mark class=\"hand-blue\">Rast Goftar</mark> (<em>Voice of Truth</em>)</td></tr>\n      <tr><td><strong>Wahabi Movement</strong></td><td>1820s, North India</td><td><strong>Syed Ahmad Barelvi</strong></td><td>Convert <em>Dar-ul-Harb</em> &rarr; <em>Dar-ul-Islam</em>; vs Sikhs &amp; British</td></tr>\n      <tr><td><strong>Justice Party (SILF)</strong></td><td>1916–17, Madras</td><td><strong>T. M. Nair &amp; P. Theagaraya Chetty</strong></td><td>Non-Brahmin rights; opposed NCM; became <em>Dravidar Kazhagam (1944)</em></td></tr>\n    </tbody>\n  </table>\n</div>\n\n<div class=\"hand-sheet\">\n  <h2 class=\"hand-sec\">2. Part A — Societies &amp; Movements (All 10 Organisations)</h2>\n\n  <div class=\"hand-row\">\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:4px;\">2.1 Brahmo Samaj (1828, Calcutta) &amp; Its Branches</h3>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Precursor — Atmiya Sabha (1815, Calcutta):</strong> Philosophical circle opposing idolatry, rigid caste rules, and meaningless rituals; laid the intellectual foundation for Brahmoism</li>\n        <li><strong>Brahmo Sabha (20 Aug 1828) &rarr; Brahmo Samaj:</strong> Opened as a universal house of worship for one formless God (<em>Brahman</em>) — no images, statues, animal sacrifice, or priesthood. Preached <strong>monotheism</strong>, rationalism, brotherhood, widow remarriage &amp; women's property rights</li>\n        <li><strong>Tattvabodhini Sabha (1839, Calcutta):</strong> Created to revive Brahmo ideals and counter Christian missionary criticism. Published <strong><em>Tattvabodhini Patrika</em></strong> (Bengali, 1843) promoting rational inquiry &amp; Upanishadic philosophy; merged into Brahmo Samaj (1843)</li>\n        <li><strong>First Split (1866):</strong> Clashes over wearing the sacred thread (<em>janeu</em>), inter-caste dining, and marriage reforms split the Samaj into:<br />\n          &bull; <strong>Adi Brahmo Samaj (1866):</strong> Moderate wing keeping roots in Hindu Upanishads &amp; scripture<br />\n          &bull; <strong>Brahmo Samaj of India (1866):</strong> Progressive, universalist wing — dropped sacred threads, included readings from all faiths, and drove the <strong>Native / Civil Marriage Act (1872)</strong> (set minimum marriage age &amp; banned polygamy for Brahmos)</li>\n        <li><strong>Second Split (1878):</strong> Dissidents broke away over the Cooch Behar child-marriage controversy to establish <strong>Sadharan Brahmo Samaj (1878)</strong> on a democratic constitution</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval\">\n      <strong>Brahmo Samaj Branches</strong>\n      <b>1815:</b> Atmiya Sabha<br />\n      <b>1828:</b> Brahmo Samaj<br />\n      <b>1839:</b> Tattvabodhini Sabha<br />\n      <b>1866:</b> Adi vs. BS of India<br />\n      <b>1878:</b> Sadharan Brahmo Samaj<br />\n      <small><b>1872:</b> Native Marriage Act</small>\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:6px;\">2.2 Young Bengal Movement (1820s–30s, Calcutta)</h3>\n      <ul class=\"hand-list\">\n        <li>Emerged among brilliant students at <strong>Hindu College, Calcutta</strong>; members were called <strong>Derozians</strong></li>\n        <li><strong>Organisations:</strong> <strong>Academic Association (1828)</strong> (debating club on free will, fate, faith &amp; patriotism) &amp; <em>Society for the Acquisition of General Knowledge (1838)</em></li>\n        <li><strong>Agenda:</strong> Radical rationalism inspired by the French Revolution (liberty, equality, fraternity), freedom of the press, Indian representation in higher services, protection of ryots from oppressive zamindars, and women's education</li>\n        <li><strong>Limitation:</strong> Stayed largely confined to English-educated youth in Calcutta; lacked mass rural connect</li>\n      </ul>\n    </div>\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:6px;\">2.3 Prarthana Samaj (1867, Bombay) — &ldquo;Society of God&rdquo;</h3>\n      <ul class=\"hand-list\">\n        <li><strong>Background:</strong> Grew out of the earlier <em>Paramahansa Sabha (1849)</em> secret society; formally launched in Bombay (1867) as the Maharashtra counterpart of Brahmo Samaj</li>\n        <li><strong>4-Point Social Agenda:</strong> (1) Disapproval of caste system &middot; (2) Promotion of widow remarriage &middot; (3) Spread of women's education &middot; (4) Raising the minimum age of marriage for both boys and girls</li>\n        <li><strong>Approach:</strong> Worked peacefully <em>within</em> Hindu society (drew upon Bhakti saints like <em>Tukaram &amp; Namdev</em>) instead of breaking away into a separate sect; opened night schools, orphanages &amp; foundling homes</li>\n      </ul>\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:6px;\">2.4 Satyashodhak Samaj (1873, Pune)</h3>\n      <ul class=\"hand-list\">\n        <li><strong>Meaning:</strong> <em>&ldquo;Truth-Seekers' Society&rdquo;</em> — anti-caste social movement founded on <strong>24 Sept 1873</strong> in Pune, Maharashtra</li>\n        <li><strong>Core Aims:</strong> End Brahminical social &amp; religious domination; liberate Shudras, Ati-Shudras (Dalits), and women from exploitation and illiteracy</li>\n        <li><strong>Key Practices:</strong> Conducted <strong>simple, priestless marriages</strong> at low cost; campaigned for universal education &amp; equal human dignity; opened rural schools &amp; shelters</li>\n      </ul>\n    </div>\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:6px;\">2.5 Arya Samaj (1875, Bombay) — &ldquo;Society of Nobles&rdquo;</h3>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Founding &amp; HQ:</strong> Established <strong>10 April 1875, Bombay</strong>; HQ shifted to <strong>Lahore (1877)</strong> — became strongest across Punjab, UP &amp; NW India</li>\n        <li><strong>Slogans &amp; 10 Principles:</strong> <mark>&ldquo;Go Back to the Vedas&rdquo;</mark> &amp; <strong>&ldquo;India for Indians&rdquo;</strong>; Vedas declared source of true knowledge; God is one, formless &amp; omnipresent; rejected idolatry, polytheism, birth-based caste, child marriage, untouchability &amp; purdah</li>\n        <li><strong>Social Programmes:</strong> Launched <strong>Shuddhi Movement</strong> (reconversion to Hinduism), widow remarriage, famine relief &amp; cow protection (<em>Gaurakshini Sabha</em>)</li>\n        <li><strong>Education Split (1893):</strong> <strong>DAV Schools &amp; Colleges (Lahore, 1886)</strong> (modern English + Vedic) vs <strong>Gurukul Kangri (Haridwar, 1902)</strong> (strict traditional Vedic ashram system)</li>\n      </ul>\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:6px;\">2.6 Theosophical Society (1875 NY / 1882 Adyar)</h3>\n      <ul class=\"hand-list\">\n        <li><strong>Origin:</strong> Founded in <strong>New York (1875)</strong>; moved to India (1879) and established international HQ at <strong>Adyar, Madras (1882)</strong></li>\n        <li><strong>3 Core Objects:</strong> (1) Universal brotherhood of humanity &middot; (2) Comparative study of religion, philosophy &amp; science &middot; (3) Investigation of unexplained laws of nature</li>\n        <li><strong>Impact in India:</strong> Restored pride in ancient Hindu, Buddhist &amp; Zoroastrian heritage; accepted <em>karma &amp; reincarnation</em>; opposed child marriage &amp; untouchability; founded <strong>Central Hindu College, Banaras (1898)</strong> (nucleus of <strong>BHU, 1916</strong>)</li>\n      </ul>\n    </div>\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:6px;\">2.7 Ramakrishna Mission (1 May 1897, Belur Math)</h3>\n      <ul class=\"hand-list\">\n        <li><strong>Structure:</strong> Two sister bodies — <strong>Ramakrishna Math</strong> (monastic spiritual order) &amp; <strong>Ramakrishna Mission</strong> (registered philanthropic wing); HQ at <strong>Belur Math, Howrah (Bengal)</strong></li>\n        <li><strong>Philosophy:</strong> <strong>Neo-Vedanta</strong> — all religions lead to the same God; <strong><em>Daridra Narayana</em></strong> (<em>&ldquo;service to humanity is service to God&rdquo;</em>)</li>\n        <li><strong>Activities:</strong> Emphasised practical spirituality through schools, colleges, hospitals, orphanages, rural development &amp; disaster relief across India and abroad</li>\n      </ul>\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:6px;\">2.8 Rahnumai Mazdayasnan Sabha (1851, Bombay)</h3>\n      <ul class=\"hand-list\">\n        <li><strong>Meaning:</strong> <em>&ldquo;Religious Reform Association&rdquo;</em> — launched by educated Parsis to modernise Zoroastrian society &amp; restore its pure early teachings</li>\n        <li><strong>Mouthpiece:</strong> Weekly <mark class=\"hand-blue\">Rast Goftar</mark> (<em>&ldquo;Voice of Truth&rdquo;</em>)</li>\n        <li><strong>Reforms:</strong> Opposed rigid rituals, child marriage &amp; purdah; promoted women's education, modern dress, legal equality &amp; helped pass the <em>Parsi Marriage and Divorce Act (1865)</em></li>\n      </ul>\n    </div>\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:6px;\">2.9 Wahabi Movement (1820s–70s, North India)</h3>\n      <ul class=\"hand-list\">\n        <li><strong>Nature:</strong> Militant Islamic revivalist movement inspired by <em>Shah Waliullah</em> of Delhi &amp; Arabian Wahabism; aimed to convert <strong><em>Dar-ul-Harb</em></strong> (land of conflict) into <strong><em>Dar-ul-Islam</em></strong> (land of Islam)</li>\n        <li><strong>Network:</strong> Main Indian coordination HQ at <strong>Patna (Bihar)</strong>; frontier operational base at <strong>Sitana</strong> (NW Frontier tribal belt)</li>\n        <li><strong>Campaigns:</strong> Initially fought Sikh rule in Punjab; after 1849 turned sharply against the British — eventually suppressed via the <strong>Ambala (1863–64) &amp; Patna trials</strong></li>\n      </ul>\n    </div>\n  </div>\n\n  <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:6px;\">2.10 Justice Party / South Indian Liberal Federation (1916–17, Madras)</h3>\n  <ul class=\"hand-list\">\n    <li><strong>Origin:</strong> Formed in Madras Presidency (Nov 1916) as <strong>South Indian Liberal Federation (SILF)</strong>; issued the landmark <strong>Non-Brahmin Manifesto (Dec 1916)</strong> protesting Brahmin dominance in government jobs, universities &amp; councils</li>\n    <li><strong>Achievements in Power:</strong> Won the <strong>1920 Madras elections</strong> under Dyarchy (opposed Gandhi's NCM); issued the historic <strong>Communal G.O. (1921/1922)</strong> introducing caste-based reservations in public jobs; set up the <strong>Staff Selection Board (1924)</strong> &amp; <em>Hindu Religious Endowments Act (1925)</em></li>\n    <li><strong>Evolution:</strong> Later taken over by <em>Periyar (E. V. Ramasamy)</em> and transformed into <strong>Dravidar Kazhagam (1944)</strong></li>\n  </ul>\n</div>\n\n<div class=\"hand-sheet\">\n  <h2 class=\"hand-sec\">3. Part B — Key Founders &amp; Reformers (Individual Profiles)</h2>\n  \n\n\n  <div class=\"hand-row\">\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:4px;\">3.1 Raja Ram Mohan Roy (1772–1833)</h3>\n      <figure class=\"hand-float-fig\"><img src=\"/learn/history-leaders/raja-ram-mohan-roy.jpg\" alt=\"Ram Mohan Roy\" loading=\"lazy\" /><figcaption>Ram Mohan Roy<span>1772–1833</span></figcaption></figure>\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>Birth &amp; Polyglot:</strong> Born <strong>1772</strong>, Radhanagar (Hooghly, Bengal) &middot; worked briefly in EIC revenue service (Rangpur) &middot; fluent in <strong>10+ languages</strong> (<em>Bengali, Sanskrit, Persian, Arabic, English, French, Greek, Latin, Hebrew</em>)</li>\n        <li><strong>Titles:</strong> <strong>&ldquo;Raja&rdquo;</strong> conferred by Mughal Emperor <strong>Akbar II (1830)</strong> (sent him to England to plead for higher pension) &middot; <em>Father of Indian Renaissance</em> &middot; <em>Father of Modern India</em> &middot; <em>Father of Indian Nationalism</em></li>\n        <li><strong>Major Campaigns:</strong> Campaigned tirelessly against Sati (after witnessing his sister-in-law's forced immolation) &rarr; <strong>Regulation XVII (1829)</strong> under <em>Lord William Bentinck</em>; opposed press censorship (shut down <em>Mirat-ul-Akhbar</em> in 1823)</li>\n        <li><strong>Education:</strong> Co-founded <strong>Hindu College (1817)</strong>, <strong>Anglo-Hindu School (1822)</strong> &amp; <strong>Vedanta College (1825, Calcutta)</strong> (blended monotheistic <em>Vedanta</em> with <em>Western science</em>) &middot; wrote <strong>1823 letter to Lord Amherst</strong> favouring Western scientific education over pure Sanskrit</li>\n        <li><strong>Bengali Translations:</strong> Translated the <strong>Vedas &amp; 5 Upanishads</strong> (<em>Kena, Isha, Katha, Mundaka, Mandukya</em>) + <em>Vedanta Sutra</em> into <strong>Bengali</strong></li>\n      </ul>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">England Tour &amp; Death</span>\n      Sailed to <strong>England (1830)</strong> as envoy of <strong>Akbar II</strong> (1st educated Indian to visit Britain).<br />\n      &#x2713; Attended coronation of <strong>King William IV</strong> (met philosopher <em>Jeremy Bentham</em>)<br />\n      &#x2713; Died of meningitis at <strong>Bristol, England</strong> on <mark class=\"hand-pink\">27 Sept 1833</mark> (buried at <em>Arnos Vale Cemetery</em>)\n    </div>\n  </div>\n\n  <table class=\"hand-table\" style=\"margin-top:6px;\">\n    <thead>\n      <tr>\n        <th>Category</th>\n        <th>Raja Ram Mohan Roy's Works</th>\n        <th>Year &amp; Language</th>\n        <th>Focus</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Book</strong></td><td><strong><em>Tuhfat-ul-Muwahhidin</em></strong></td><td>1809 · Persian</td><td><em>&ldquo;A Gift to Monotheists&rdquo;</em> — anti-idolatry</td></tr>\n      <tr><td><strong>Book</strong></td><td><strong><em>Precepts of Jesus</em></strong> &amp; <em>Guide to Peace</em></td><td>1820 · English</td><td>Moral teachings of Christ (without miracles)</td></tr>\n      <tr><td><strong>Pamphlet</strong></td><td><strong><em>Modern Encroachments on Ancient Rights of Females</em></strong></td><td>1822 · English</td><td>Women's inheritance &amp; property rights</td></tr>\n      <tr><td><strong>Weekly</strong></td><td><strong><em>Sambad Kaumudi</em></strong></td><td>1821 · <strong>Bengali</strong></td><td>Anti-Sati &amp; social reform</td></tr>\n      <tr><td><strong>Weekly</strong></td><td><strong><em>Mirat-ul-Akhbar</em></strong></td><td>1822 · <strong>Persian</strong></td><td>Closed over <em>1823 Licensing Act</em></td></tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-row\">\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:6px;\">3.2 Debendranath Tagore (1817–1905)</h3>\n      <ul class=\"hand-list\">\n        <li>Eldest son of <em>Dwarkanath Tagore</em> &amp; father of <strong>Rabindranath Tagore</strong>; honoured with the title <strong>&ldquo;Maharshi&rdquo;</strong></li>\n        <li>Founded <strong>Tattvabodhini Sabha (1839)</strong> &amp; launched <em>Tattvabodhini Patrika</em> (edited by rationalist <strong>Akshay Kumar Datta</strong>)</li>\n        <li>Revived Brahmo Samaj (1843) with the <em>Brahmo Covenant</em>; compiled <em>Brahmo Dharma</em>; led conservative <strong>Adi Brahmo Samaj (1866)</strong></li>\n        <li>Established the spiritual retreat at <strong>Santiniketan (1863)</strong> — later developed into <em>Visva-Bharati University</em></li>\n      </ul>\n    </div>\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:6px;\">3.3 Keshab Chandra Sen (1838–1884)</h3>\n      <figure class=\"hand-float-fig\"><img src=\"/learn/history-leaders/keshab-chandra-sen.jpg\" alt=\"Keshab Chandra Sen\" loading=\"lazy\" /><figcaption>Keshab Chandra Sen<span>1838–1884</span></figcaption></figure>\n      <ul class=\"hand-list\">\n        <li>Dynamic orator who joined Brahmo Samaj (1857) and transformed it into an <strong>all-India movement</strong> (tours inspired <strong>Prarthana Samaj</strong> in Bombay &amp; <strong>Veda Samaj</strong> in Madras!)</li>\n        <li>Founded the radical <strong>Brahmo Samaj of India (1866)</strong>; started English newspaper <strong><em>Indian Mirror</em> (1861)</strong> &amp; <em>Indian Reform Association (1870)</em></li>\n        <li>Campaigned for the <strong>Native / Civil Marriage Act (1872)</strong>; later founded <strong><em>Naba Bidhan</em></strong> (<em>New Dispensation, 1880</em>) blending Hindu, Christian &amp; Islamic ideals</li>\n        <li><strong>Controversy (1878):</strong> Married his underage daughter to the Maharaja of Cooch Behar, triggering the <em>Sadharan Brahmo Samaj</em> split</li>\n      </ul>\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:6px;\">3.4 Henry Vivian Derozio (1809–1831)</h3>\n      <ul class=\"hand-list\">\n        <li>Anglo-Indian scholar born in Calcutta; joined <strong>Hindu College</strong> as a teacher at just <strong>age 17</strong></li>\n        <li>Founded <strong>Academic Association (1828)</strong>; edited the newspaper <strong><em>The East Indian</em></strong>; wrote the famous patriotic poem <strong><em>The Fakeer of Jungheera</em></strong> &amp; <em>To India — My Native Land</em></li>\n        <li>Called <strong>&ldquo;First Nationalist Poet of Modern India&rdquo;</strong>; notable <strong>Derozians</strong> included <em>Ramgopal Ghosh, Peary Chand Mitra, Krishnamohan Banerjee &amp; Rasik Krishna Mallick</em></li>\n        <li>Dismissed (April 1831) by conservative Hindu College managers; died of cholera on <strong>26 Dec 1831</strong> (age <strong>22</strong>)</li>\n      </ul>\n    </div>\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:6px;\">3.5 Atmaram Pandurang (1823–98) &amp; M. G. Ranade (1842–1901)</h3>\n      <ul class=\"hand-list\">\n        <li><strong>Dr. Atmaram Pandurang:</strong> Pioneering Bombay physician (Grant Medical College) who founded <strong>Prarthana Samaj (1867)</strong> &amp; presided over Bombay Natural History Society</li>\n        <li><strong>Justice M. G. Ranade:</strong> Called <strong>&ldquo;Socrates of Maharashtra&rdquo;</strong> &amp; <em>&ldquo;Father of Modern Economics in India&rdquo;</em>; co-founded <strong>Widow Remarriage Association (1861)</strong>, <strong>Poona Sarvajanik Sabha (1870)</strong>, <strong>Deccan Education Society (1884)</strong> &amp; <strong>Indian National Social Conference (1887)</strong></li>\n        <li>Wrote <strong><em>Essays on Indian Economics</em></strong> &amp; <em>Rise of the Maratha Power</em>; political mentor to <em>Gopal Krishna Gokhale</em> (who mentored Gandhi!)</li>\n      </ul>\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:6px;\">3.6 Jyotirao Phule (1827–90) &amp; Savitribai Phule (1831–97)</h3>\n      <figure class=\"hand-float-fig\"><img src=\"/learn/history-leaders/jyotirao-phule.jpg\" alt=\"Jyotirao Phule\" loading=\"lazy\" /><figcaption>Jyotirao Phule<span>1827–1890</span></figcaption></figure>\n      <ul class=\"hand-list\">\n        <li>Born in the Mali caste (Maharashtra); honoured with the title <strong>&ldquo;Mahatma&rdquo; (1888)</strong> by the people of Bombay</li>\n        <li>With wife <strong>Savitribai Phule</strong> (India's <strong>1st female teacher</strong>), opened India's <strong>1st girls' school at Pune (1848)</strong>, a school for untouchables (<strong>1851</strong>), opened his own well to lower castes, and ran <em>Balhatya Pratibandhak Griha</em> (home for pregnant widows)</li>\n        <li>Founded <strong>Satyashodhak Samaj (1873)</strong>; major books: <strong><em>Gulamgiri</em> (1873)</strong> (dedicated to US anti-slavery movement), <strong><em>Shetkaryacha Asud</em></strong> (<em>Cultivator's Whipcord</em>) &amp; <strong><em>Sarvajanik Satyadharma</em></strong></li>\n      </ul>\n    </div>\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:6px;\">3.7 Swami Dayanand Saraswati (1824–1883)</h3>\n      <figure class=\"hand-float-fig\"><img src=\"/learn/history-leaders/dayananda-saraswati.jpg\" alt=\"Dayananda Saraswati\" loading=\"lazy\" /><figcaption>Dayananda Saraswati<span>Arya Samaj</span></figcaption></figure>\n      <ul class=\"hand-list\">\n        <li>Born <strong>Mul Shankar</strong> at Tankara (Morbi, Gujarat); left home at 21 seeking truth; trained under blind Vedic scholar <strong>Swami Virjanand</strong> at Mathura</li>\n        <li>Founded <strong>Arya Samaj (1875, Bombay)</strong>; gave the political call <strong>&ldquo;India for Indians&rdquo;</strong> &amp; was the <strong>first to use the term <em>Swaraj</em></strong> (later popularized by Tilak &amp; Gandhi)</li>\n        <li>Major books: <strong><em>Satyarth Prakash</em> (1875, Hindi)</strong>, <strong><em>Rigvedadi Bhashya Bhumika</em></strong> &amp; <strong><em>Veda Bhashya</em></strong> (Sanskrit); founded <em>Gaurakshini Sabha (1882)</em></li>\n        <li>Died at <strong>Ajmer (30 Oct 1883)</strong> after reportedly being poisoned by a cook at Jodhpur's court</li>\n      </ul>\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:6px;\">3.8 Blavatsky, Olcott &amp; Annie Besant (1847–1933)</h3>\n      <figure class=\"hand-float-fig\"><img src=\"/learn/history-leaders/annie-besant.jpg\" alt=\"Annie Besant\" loading=\"lazy\" /><figcaption>Annie Besant<span>Theosophical</span></figcaption></figure>\n      <ul class=\"hand-list\">\n        <li><strong>Helena P. Blavatsky (1831–91):</strong> Russian mystic; co-founder of Theosophical Society (1875); authored <em>The Secret Doctrine</em> &amp; <em>Isis Unveiled</em></li>\n        <li><strong>Col. H. S. Olcott (1832–1907):</strong> American Civil War officer &amp; 1st President; led Buddhist revival in Sri Lanka &amp; opened Adyar HQ (1882)</li>\n        <li><strong>Annie Besant (1847–1933):</strong> Irish socialist &amp; orator; arrived in India (1893); President of Theosophical Society (<strong>1907</strong>); founded <strong>Central Hindu College, Banaras (1898)</strong>; papers: <strong><em>Commonweal</em> &amp; <em>New India</em></strong>; launched <strong>Home Rule League (Sept 1916)</strong>; became <strong>1st woman INC President (Calcutta, 1917)</strong></li>\n      </ul>\n    </div>\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:6px;\">3.9 Swami Vivekananda (1863–1902)</h3>\n      <figure class=\"hand-float-fig\"><img src=\"/learn/history-leaders/swami-vivekananda.jpg\" alt=\"Swami Vivekananda\" loading=\"lazy\" /><figcaption>Swami Vivekananda<span>1863–1902</span></figcaption></figure>\n      <ul class=\"hand-list\">\n        <li>Born <strong>Narendranath Datta</strong> on <strong>12 Jan 1863</strong>, Calcutta (<strong>National Youth Day</strong>); spiritual disciple of <strong>Ramakrishna Paramahamsa</strong> (<em>Dakshineswar</em>)</li>\n        <li>Title <strong>&ldquo;Vivekananda&rdquo;</strong> suggested by <strong>Maharaja of Khetri (Ajit Singh)</strong>; meditated on <strong>Kanyakumari Rock (Dec 1892)</strong> before sailing west</li>\n        <li><strong>Chicago Parliament of Religions (11 Sept 1893):</strong> Electrified the world with <em>&ldquo;Sisters and Brothers of America&rdquo;</em>; returned for a <strong>2nd Western tour (1899–1900)</strong></li>\n        <li>Founded <strong>Ramakrishna Mission (1897, Belur Math)</strong>; journals: <em>Prabuddha Bharata</em> (EN), <em>Udbodhana</em> (BN); books: <em>Raja Yoga, Karma Yoga, Jnana Yoga, Bhakti Yoga</em> &amp; <em>Lectures from Colombo to Almora</em>; died <strong>4 July 1902</strong> (age <strong>39</strong>)</li>\n      </ul>\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:6px;\">3.10 Dadabhai Naoroji (1825–1917)</h3>\n      <figure class=\"hand-float-fig\"><img src=\"/learn/history-leaders/dadabhai-naoroji.jpg\" alt=\"Dadabhai Naoroji\" loading=\"lazy\" /><figcaption>Dadabhai Naoroji<span>1825–1917</span></figcaption></figure>\n      <ul class=\"hand-list\">\n        <li><strong>&ldquo;Grand Old Man of India&rdquo;</strong>; 1st Indian professor at Elphinstone College, Bombay; co-founder of <strong>Rahnumai Mazdayasnan Sabha (1851)</strong> &amp; editor of <strong><em>Rast Goftar</em></strong> (with <em>S. S. Bengalee &amp; K. R. Cama</em>)</li>\n        <li>Founded <strong>East India Association (1866, London)</strong>; author of <strong><em>Poverty and Un-British Rule in India</em> (1901)</strong> — pioneered the economic <strong>Drain Theory</strong></li>\n        <li><strong>3&times; INC President</strong> (<em>Calcutta 1886, Lahore 1893, Calcutta 1906 — Swaraj call!</em>); <strong>1st Indian MP</strong> in British House of Commons (<em>Finsbury, 1892</em>)</li>\n      </ul>\n    </div>\n    <div>\n      <h3 class=\"hand-sec\" style=\"font-size:15px;margin-top:6px;\">3.11 Syed Ahmad Barelvi (1786–1831) &amp; 3.12 Nair / Chetty</h3>\n      <ul class=\"hand-list\">\n        <li><strong>Syed Ahmad Barelvi (1786–1831):</strong> Born in Rae Bareli (UP); influenced by <em>Shah Waliullah</em> &amp; pilgrimage to Mecca (1821–23); built Patna–NW Frontier network; killed fighting Ranjit Singh's Sikh army at the <strong>Battle of Balakot (May 1831)</strong></li>\n        <li><strong>Dr. T. M. Nair (1868–1919) &amp; Sir P. Theagaraya Chetty (1852–1925):</strong> Co-authored the <strong>Non-Brahmin Manifesto (1916)</strong>; co-founded <strong>Justice Party / SILF</strong>; launched dailies <strong><em>Justice</em> (English)</strong> &amp; <strong><em>Dravidian</em> (Tamil)</strong></li>\n      </ul>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">3A. Muslim Reform Movements (All 5 Major Movements)</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Movement &amp; Year</th>\n        <th>Founder / Leader(s)</th>\n        <th>Centre / Place</th>\n        <th>Core Agenda &amp; Key Exam Facts</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr>\n        <td><strong>1. Wahabi Movement</strong><br />(1820s–1870s)</td>\n        <td><strong>Syed Ahmed Barelvi</strong> (Rae Bareli); inspired by <em>Shah Waliullah</em></td>\n        <td><strong>Patna</strong> (India HQ); Sitana (NW Frontier)</td>\n        <td>Return to pure Islam; India = <em>Dar-ul-Harb</em>; fought Sikhs (Punjab) first, then British; active in <strong>1857 Revolt</strong>; crushed by British by 1870s</td>\n      </tr>\n      <tr>\n        <td><strong>2. Aligarh Movement</strong><br />(1875)</td>\n        <td><strong>Sir Syed Ahmed Khan</strong></td>\n        <td><strong>Aligarh</strong> (UP)</td>\n        <td>Modern &amp; rational interpretation of Quran; English education &amp; Muslim regeneration; <strong>MAO College (1875)</strong> &rarr; <strong>AMU (1920)</strong>; <strong>Muhammadan Educational Conference (1886)</strong></td>\n      </tr>\n      <tr>\n        <td><strong>3. Faraizi Movement</strong><br />(1818)</td>\n        <td><strong>Haji Shariatullah</strong>; son <strong>Dudu Mian</strong> (from 1840)</td>\n        <td><strong>East Bengal</strong></td>\n        <td><em>Faraiz</em> = obligatory duties of Islam; purify Islam &amp; remove un-Islamic practices; turned revolutionary under <strong>Dudu Mian</strong></td>\n      </tr>\n      <tr>\n        <td><strong>4. Deoband Movement</strong><br />(1867)</td>\n        <td><strong>Muhammad Qasim Nanautavi</strong> &amp; <strong>Rashid Ahmad Gangohi</strong></td>\n        <td><strong>Darul Uloom, Deoband</strong> (Saharanpur, UP)</td>\n        <td><strong>Orthodox school</strong> (opposite of Aligarh); popularised Quran &amp; Hadis; jihad against foreign rule; moral regeneration of Muslims</td>\n      </tr>\n      <tr>\n        <td><strong>5. Ahmadiyya Movement</strong><br />(1889)</td>\n        <td><strong>Mirza Ghulam Ahmad</strong></td>\n        <td><strong>Qadian</strong> (Gurdaspur, Punjab)</td>\n        <td>Opposed jihad; universal religion of humanity; separation of Mosque &amp; State; supported <strong>Western liberal education</strong></td>\n      </tr>\n    </tbody>\n  </table>\n\n  <h2 class=\"hand-sec\">3B. Sikh Reform Movements (Return to Original Sikhism)</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Movement &amp; Year</th>\n        <th>Founder / Key Context</th>\n        <th>Place / Institution</th>\n        <th>Core Objectives &amp; Exam Facts</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr>\n        <td><strong>1. Nirankari Movement</strong><br />(1840s)</td>\n        <td><strong>Baba Dayal Das</strong></td>\n        <td>Punjab (Rawalpindi)</td>\n        <td><em>Nirankar</em> = <strong>formless God</strong>; return to original Sikhism; rejected rituals &amp; idol worship</td>\n      </tr>\n      <tr>\n        <td><strong>2. Namdhari Movement</strong><br />(1857)</td>\n        <td><strong>Baba Ram Singh</strong> (also called <strong>Kuka Movement</strong>)</td>\n        <td>Punjab (Bhaini Sahib)</td>\n        <td>Opposed idol worship &amp; cow slaughter; carried a <strong>stick (<em>lathi</em>) instead of sword</strong>; strict moral code; followers wore <strong>white clothes</strong></td>\n      </tr>\n      <tr>\n        <td><strong>3. Singh Sabha</strong><br />(1873)</td>\n        <td>Two centres: <strong>Amritsar (1873)</strong> &amp; <strong>Lahore (1879)</strong></td>\n        <td><strong>Khalsa College, Amritsar (1892)</strong></td>\n        <td>Rid Sikhism of superstitions; remove caste distinctions; combined <strong>modern education + Sikh values</strong></td>\n      </tr>\n      <tr>\n        <td><strong>4. Akali Movement</strong><br />(1920)</td>\n        <td><strong>Gurdwara Reform Movement</strong> vs corrupt <strong>Udasi Mahants</strong></td>\n        <td><strong>S.G.P.C.</strong> formed <strong>November 1920</strong></td>\n        <td>Free Gurdwaras from corrupt mahants &amp; bring them under <strong>S.G.P.C.</strong> (<em>Shiromani Gurdwara Prabandhak Committee</em>)</td>\n      </tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>Raja Title (1830):</strong> Akbar II &rarr; Ram Mohan Roy</div>\n      <div>&#x2713; <strong>Roy Works:</strong> <em>Sambad Kaumudi</em> (BN), <em>Mirat-ul-Akhbar</em> (FA)</div>\n      <div>&#x2713; <strong>England Death:</strong> Bristol (27 Sept 1833), William IV</div>\n      <div>&#x2713; <strong>Brahmo Splits:</strong> 1839 (Tattvabodhini), 1866, 1878</div>\n      <div>&#x2713; <strong>Young Bengal (1828):</strong> Derozio (age 17, <em>Fakeer</em>)</div>\n      <div>&#x2713; <strong>Prarthana (Society of God):</strong> Atmaram &amp; Ranade</div>\n      <div>&#x2713; <strong>Satyashodhak (1873):</strong> Phule (<em>Gulamgiri</em>, 1848 school)</div>\n      <div>&#x2713; <strong>Arya (Society of Nobles):</strong> Dayanand (<em>Satyarth Prakash</em>)</div>\n      <div>&#x2713; <strong>Theosophical (1882 Adyar):</strong> Besant (CHC 1898 &rarr; BHU)</div>\n      <div>&#x2713; <strong>RK Mission (1897, Belur):</strong> Vivekananda (Chicago 1893)</div>\n      <div>&#x2713; <strong>Parsi / Wahabi:</strong> <em>Rast Goftar</em> (Naoroji) / Barelvi (1831)</div>\n      <div>&#x2713; <strong>Justice Party (1916):</strong> Nair &amp; Chetty (Communal G.O.)</div>\n      <div>&#x2713; <strong>Muslim Reforms:</strong> Wahabi (Barelvi) &middot; Faraizi (1818, Shariatullah/Dudu Mian) &middot; Deoband (1867, Nanautavi/Gangohi) &middot; Aligarh (1875, MAO&rarr;AMU 1920) &middot; Ahmadiyya (1889, Mirza Ghulam Ahmad)</div>\n      <div>&#x2713; <strong>Sikh Reforms:</strong> Nirankari (1840s, Dayal Das) &middot; Namdhari/Kuka (1857, Ram Singh) &middot; Singh Sabha (1873, Khalsa Coll. 1892) &middot; Akali/SGPC (Nov 1920)</div>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">4. Assertion–Reason Practice</h2>\n  <div class=\"hand-row\">\n    <div class=\"hand-mcq\">\n      <p><strong>A:</strong> Annie Besant became President of the Theosophical Society in 1907 after Col. Olcott's death.</p>\n      <p><strong>R:</strong> She founded the Central Hindu College in Banaras (1898), which later became the nucleus of Banaras Hindu University (1916).</p>\n      <ul class=\"hand-list\">\n        <li>(a) Both A &amp; R true and R explains A</li>\n        <li>(b) Both true, R does not explain A</li>\n        <li>(c) A true, R false</li>\n        <li>(d) A false, R true</li>\n      </ul>\n      <span class=\"hand-ans\">Ans: (b)</span>\n    </div>\n    <div class=\"hand-oval-blue\">\n      <strong>Exam Trap Check!</strong>\n      <strong>Brahmo Samaj</strong> looked West + Upanishads; <strong>Arya Samaj</strong> rejected Western model and said <em>&ldquo;Go Back to the Vedas&rdquo;</em>!\n    </div>\n  </div>\n\n  \n</div>",
    "keyTakeaways": [
      "Raja Ram Mohan Roy (1772–1833) — polyglot (10+ languages), given the 'Raja' title by Mughal Emperor Akbar II (1830); founded Atmiya Sabha (1815), Hindu College (1817), Anglo-Hindu School (1822), Vedanta College (1825, Calcutta), and Brahmo Samaj (20 Aug 1828).",
      "Roy campaigned to abolish Sati (Regulation XVII, 1829 under Bentinck), translated Vedas & 5 Upanishads into Bengali, wrote Tuhfat-ul-Muwahhidin (1809, Persian), Precepts of Jesus (1820), Sambad Kaumudi (1821, Bengali weekly) & Mirat-ul-Akhbar (1822, Persian weekly), met King William IV in England (1830), and died at Bristol (27 Sept 1833).",
      "Brahmo Samaj splits: Debendranath Tagore started Tattvabodhini Sabha (1839) & led Adi Brahmo Samaj (1866); Keshab Chandra Sen led Brahmo Samaj of India (1866, Civil Marriage Act 1872); Sadharan Brahmo Samaj formed in 1878.",
      "Young Bengal Movement (1820s–30s) was led by Henry Vivian Derozio (Hindu College teacher at 17, Academic Association 1828, Fakeer of Jungheera, 'First Nationalist Poet of Modern India', died at 22).",
      "Prarthana Samaj (1867, Bombay — 'Society of God') was founded by Dr. Atmaram Pandurang and led by M. G. Ranade ('Socrates of Maharashtra'), R. G. Bhandarkar & N. G. Chandavarkar; worked peacefully within Hindu society for widow remarriage, women's education & raising marriage age.",
      "Satyashodhak Samaj (1873, Pune) was founded by Mahatma Jyotirao Phule (Gulamgiri 1873, Shetkaryacha Asud); with Savitribai Phule (1st female teacher), he opened India's 1st girls' school at Pune (1848) & school for untouchables (1851).",
      "Arya Samaj (1875, Bombay; HQ Lahore 1877 — 'Society of Nobles') was founded by Swami Dayanand Saraswati (Mul Shankar; guru Swami Virjanand). Slogans: 'Go Back to the Vedas' & 'India for Indians' (1st to use Swaraj); books: Satyarth Prakash (Hindi) & Veda Bhashya; DAV (1886) vs. Gurukul Kangri (1902).",
      "Theosophical Society (1875 NY / 1882 Adyar) was founded by Blavatsky & Olcott; Annie Besant became President (1907), set up Central Hindu College (1898 → BHU 1916), launched Home Rule League (1916), and was 1st woman INC President (1917).",
      "Swami Vivekananda (Narendranath Datta, born 12 Jan 1863 — National Youth Day; guru Ramakrishna Paramahamsa; title by Maharaja of Khetri) delivered the Chicago speech (11 Sept 1893), founded Ramakrishna Mission (1 May 1897, Belur Math), and edited Prabuddha Bharata & Udbodhana.",
      "Rahnumai Mazdayasnan Sabha (1851, Dadabhai Naoroji et al.) reformed Parsi society via Rast Goftar; Wahabi Movement (Syed Ahmad Barelvi, Patna/Sitana) aimed for Dar-ul-Islam; Justice Party / SILF (1916–17, T. M. Nair & P. Theagaraya Chetty) fought for non-Brahmin rights (Communal G.O. → Dravidar Kazhagam 1944)."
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
      },
      {
        "question": "Who founded the MAO College at Aligarh in 1875 (later Aligarh Muslim University in 1920)?",
        "options": [
          "Mirza Ghulam Ahmad",
          "Sir Syed Ahmed Khan",
          "Haji Shariatullah",
          "Rashid Ahmad Gangohi"
        ],
        "correctIndex": 1,
        "explanation": "Sir Syed Ahmed Khan founded the Muhammadan Anglo-Oriental (MAO) College in 1875, which became AMU in 1920.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "The Faraizi Movement (1818) in East Bengal was founded by whom (later turned revolutionary under Dudu Mian)?",
        "options": [
          "Syed Ahmed Barelvi",
          "Haji Shariatullah",
          "Qasim Nanautavi",
          "Shah Waliullah"
        ],
        "correctIndex": 1,
        "explanation": "Haji Shariatullah started the Faraizi Movement (1818); his son Dudu Mian gave it a revolutionary turn from 1840.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Where was Darul Uloom (the orthodox Deoband Movement) established in 1867?",
        "options": [
          "Aligarh, UP",
          "Deoband (Saharanpur, UP)",
          "Qadian, Punjab",
          "Patna, Bihar"
        ],
        "correctIndex": 1,
        "explanation": "Qasim Nanautavi and Rashid Ahmad Gangohi founded Darul Uloom at Deoband (Saharanpur, UP) in 1867.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which Sikh reform movement (also called the Kuka Movement, 1857) was founded by Baba Ram Singh?",
        "options": [
          "Nirankari Movement",
          "Namdhari Movement",
          "Singh Sabha",
          "Akali Movement"
        ],
        "correctIndex": 1,
        "explanation": "Baba Ram Singh founded the Namdhari (Kuka) Movement in 1857; followers wore white clothes and opposed cow slaughter.",
        "examTag": "Practice MCQ",
        "isPyq": false
      }
    ]
  },
  {
    "id": "ch-history-08",
    "moduleId": "mod-modern-history",
    "slug": "revolt-of-1857-councils-acts-ilbert-bill",
    "chapterNumber": 9,
    "title": "Revolt of 1857, Councils Acts & Ilbert Bill (1857–1892)",
    "summary": "Causes, centres, leaders & impact of the 1857 Revolt, post-1857 army reorganisation, Indian Councils Acts 1861 & 1892, Lord Canning (ASI, IPC, CrPC), Lord Lawrence, Lord Mayo, Lord Lytton (3 Delhi Durbars), Lord Ripon, and Ilbert Bill Controversy (1883–84).",
    "readTimeMinutes": 18,
    "sortOrder": 90,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">1. Revolt of 1857 — Names, Causes &amp; Timeline</h2>\n      <p class=\"hand-note\">Also known as <strong>The Sepoy Mutiny</strong>, <strong>The Great Rebellion</strong>, and <strong>India&rsquo;s First War of Independence</strong>.</p>\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>General Causes:</strong> Economic exploitation, racial discrimination, harsh land revenue, missionary fear, and widespread discontent among soldiers &amp; peasants</li>\n        <li><strong>Political Causes:</strong> <strong>Doctrine of Lapse</strong> (Dalhousie), <strong>Subsidiary Alliance</strong> (Wellesley), and annexation of Awadh (1856)</li>\n        <li><strong>Immediate Cause:</strong> New <strong>Enfield rifle</strong> with greased cartridges (rumoured to use <strong>cow &amp; pig fat</strong>)</li>\n        <li><strong>Pre-Revolt Troop Ratio:</strong> <strong>Native (Indian): 2,38,000</strong> vs. <strong>British: 45,000</strong></li>\n        <li><strong>29 March 1857 (Barrackpore, Bengal):</strong> Sepoy <strong>Mangal Pandey</strong> (<em>34th Native Infantry</em>) fired at British officers; <strong>hanged on 8 April 1857</strong></li>\n        <li><strong>24 April &amp; 10 May 1857 (Meerut &rarr; Delhi):</strong> On <strong>24 April</strong>, sepoys at Meerut refused the cartridges; on <mark>10 May 1857</mark>, the full outbreak began and sepoys marched to Delhi (reached <strong>11 May</strong>)</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval\">\n      <strong>Memory Trick: 1857 Impact</strong>\n      <b>P – C – V – S</b><br />\n      <b>P</b>eel Comm. (army ratio)<br />\n      <b>C</b>rown takes over (1858)<br />\n      <b>V</b>iceroy (Canning)<br />\n      <b>S</b>ec. of State + 15-member Council (London)\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">1.1 Key Centres, Leaders &amp; British Suppressors</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Centre</th>\n        <th>Indian Leader(s)</th>\n        <th>British Suppressor / Key Note</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Delhi</strong></td><td><strong>Bakht Khan</strong> (+ Emperor Bahadur Shah II)</td><td>Symbolic head of the revolt; real command led by Bakht Khan</td></tr>\n      <tr><td><strong>Lucknow (Awadh)</strong></td><td><strong>Begum Hazrat Mahal</strong></td><td><strong>Henry Lawrence</strong> (killed during siege; later relieved by Colin Campbell)</td></tr>\n      <tr><td><strong>Kanpur</strong></td><td><strong>Nana Saheb</strong> &amp; <strong>Tatya Tope</strong></td><td>Adopted son of Peshwa Baji Rao II; Tatya Tope led field forces</td></tr>\n      <tr><td><strong>Jhansi &amp; Gwalior</strong></td><td><strong>Rani Lakshmibai</strong> &amp; <strong>Tatya Tope</strong></td><td><strong>Sir Hugh Rose</strong> (fought Rani Lakshmibai at Jhansi &amp; Gwalior)</td></tr>\n      <tr><td><strong>Allahabad (Prayagraj)</strong></td><td><strong>Maulvi Liaquat Ali</strong></td><td>Declared independence in Allahabad before suppression</td></tr>\n      <tr><td><strong>Bihar (Arrah / Jagdishpur)</strong></td><td><strong>Kunwar Singh</strong></td><td>Octogenarian zamindar who led the strongest eastern resistance</td></tr>\n      <tr><td><strong>Bareilly (Rohilkhand)</strong></td><td><strong>Khan Bahadur Khan</strong></td><td>Descendant of Rohilla ruler; set up independent rule</td></tr>\n      <tr><td><strong>Faizabad</strong></td><td><strong>Maulvi Ahmadullah Shah</strong></td><td>Known as the &ldquo;Lighthouse of Rebellion&rdquo;; Rs. 50,000 bounty</td></tr>\n    </tbody>\n  </table>\n\n  <h2 class=\"hand-sec\">1.2 Short Notes — Key Personalities of 1857</h2>\n      <figure class=\"hand-float-place\"><img src=\"/learn/history-places/red-fort-delhi.jpg\" alt=\"Red Fort, Delhi\" loading=\"lazy\" /><figcaption>Red Fort, Delhi <span>&mdash; Seat of 1857 Revolt</span></figcaption></figure>\n  \n\n  <p class=\"hand-note\">Authentic 1858–59 photographs exist for <strong>Bahadur Shah II</strong> and <strong>Tatya Tope</strong>; others show well-known public-domain 19th-century portraits/engravings.</p>\n  <div class=\"hand-leader-grid\">\n    <div class=\"hand-leader-card\">\n      <div class=\"hand-leader-photo-wrap\">\n        <img class=\"hand-leader-photo\" src=\"/learn/history-1857/rani-lakshmibai.jpg\" alt=\"Rani Lakshmibai of Jhansi portrait\" loading=\"lazy\" />\n        <div class=\"hand-leader-cap\">19th-c. portrait</div>\n      </div>\n      <div class=\"hand-leader-body\">\n        <div class=\"hand-leader-name\">Rani Lakshmibai</div>\n        <span class=\"hand-leader-meta\">Jhansi &amp; Gwalior</span>\n        <ul class=\"hand-leader-points\">\n          <li>Born <strong>Manikarnika Tambe</strong> (<em>Manu</em>, Benares, 1828); married <strong>Gangadhar Rao</strong></li>\n          <li>Adopted son <strong>Damodar Rao</strong> rejected under <strong>Doctrine of Lapse</strong></li>\n          <li>Defended Jhansi &amp; captured Gwalior with <strong>Tatya Tope</strong>; martyred <strong>18 June 1858</strong></li>\n          <li><strong>Sir Hugh Rose:</strong> <em>&ldquo;The only man among the rebels&rdquo;</em></li>\n        </ul>\n      </div>\n    </div>\n\n    <div class=\"hand-leader-card\">\n      <div class=\"hand-leader-photo-wrap\">\n        <img class=\"hand-leader-photo\" src=\"/learn/history-1857/mangal-pandey.jpg\" alt=\"Mangal Pandey historical sketch\" loading=\"lazy\" />\n        <div class=\"hand-leader-cap\">Historical sketch</div>\n      </div>\n      <div class=\"hand-leader-body\">\n        <div class=\"hand-leader-name\">Mangal Pandey</div>\n        <span class=\"hand-leader-meta\">Barrackpore &middot; 34th NI</span>\n        <ul class=\"hand-leader-points\">\n          <li>Sepoy of <strong>34th Bengal Native Infantry</strong>; born at Nagwa (Ballia, UP)</li>\n          <li>Opposed greased Enfield cartridges; attacked <strong>Sgt. Maj. Hewson &amp; Lt. Baugh</strong> on <strong>29 March 1857</strong></li>\n          <li>Hanged on <strong>8 April 1857</strong>; his regiment was disbanded</li>\n        </ul>\n      </div>\n    </div>\n\n    <div class=\"hand-leader-card\">\n      <div class=\"hand-leader-photo-wrap\">\n        <img class=\"hand-leader-photo\" src=\"/learn/history-1857/bahadur-shah-zafar.jpg\" alt=\"Bahadur Shah II Zafar 1858 photograph\" loading=\"lazy\" />\n        <div class=\"hand-leader-cap\">1858 photo</div>\n      </div>\n      <div class=\"hand-leader-body\">\n        <div class=\"hand-leader-name\">Bahadur Shah II &ldquo;Zafar&rdquo;</div>\n        <span class=\"hand-leader-meta\">Delhi &middot; Last Mughal</span>\n        <ul class=\"hand-leader-points\">\n          <li>Proclaimed <strong>Shahenshah-e-Hindustan</strong> (symbolic head of revolt)</li>\n          <li>Real military command in Delhi held by <strong>Bakht Khan</strong> (Bareilly artillery)</li>\n          <li>Captured at <strong>Humayun&rsquo;s Tomb</strong> by <strong>William Hodson</strong>; exiled to <strong>Rangoon</strong> (died 1862)</li>\n        </ul>\n      </div>\n    </div>\n\n    <div class=\"hand-leader-card\">\n      <div class=\"hand-leader-photo-wrap\">\n        <img class=\"hand-leader-photo\" src=\"/learn/history-1857/nana-saheb.jpg\" alt=\"Nana Saheb historical engraving\" loading=\"lazy\" />\n        <div class=\"hand-leader-cap\">19th-c. engraving</div>\n      </div>\n      <div class=\"hand-leader-body\">\n        <div class=\"hand-leader-name\">Nana Saheb</div>\n        <span class=\"hand-leader-meta\">Kanpur (Bithoor)</span>\n        <ul class=\"hand-leader-points\">\n          <li>Original name: <strong>Dhondu Pant</strong>; adopted son of last Peshwa <strong>Baji Rao II</strong></li>\n          <li>Joined revolt after British stopped his <strong>Rs. 8 lakh pension</strong></li>\n          <li>Assisted by <strong>Azimullah Khan</strong> &amp; <strong>Tatya Tope</strong>; later escaped to <strong>Nepal</strong> (1859)</li>\n        </ul>\n      </div>\n    </div>\n\n    <div class=\"hand-leader-card\">\n      <div class=\"hand-leader-photo-wrap\">\n        <img class=\"hand-leader-photo\" src=\"/learn/history-1857/tatya-tope.jpg\" alt=\"Tatya Tope 1859 photograph\" loading=\"lazy\" />\n        <div class=\"hand-leader-cap\">April 1859 photo</div>\n      </div>\n      <div class=\"hand-leader-body\">\n        <div class=\"hand-leader-name\">Tatya Tope</div>\n        <span class=\"hand-leader-meta\">Kanpur &amp; Gwalior</span>\n        <ul class=\"hand-leader-points\">\n          <li>Real name: <strong>Ramachandra Pandurang</strong>; brilliant <strong>guerrilla strategist</strong></li>\n          <li>Led forces for <strong>Nana Saheb</strong> at Kanpur and aided <strong>Rani Lakshmibai</strong> at Jhansi/Gwalior</li>\n          <li>Betrayed by friend <strong>Man Singh</strong>; hanged at Shivpuri on <strong>18 April 1859</strong></li>\n        </ul>\n      </div>\n    </div>\n\n    <div class=\"hand-leader-card\">\n      <div class=\"hand-leader-photo-wrap\">\n        <img class=\"hand-leader-photo\" src=\"/learn/history-1857/begum-hazrat-mahal.jpg\" alt=\"Begum Hazrat Mahal portrait\" loading=\"lazy\" />\n        <div class=\"hand-leader-cap\">19th-c. portrait</div>\n      </div>\n      <div class=\"hand-leader-body\">\n        <div class=\"hand-leader-name\">Begum Hazrat Mahal</div>\n        <span class=\"hand-leader-meta\">Lucknow (Awadh)</span>\n        <ul class=\"hand-leader-points\">\n          <li>Wife of deposed Nawab <strong>Wajid Ali Shah</strong> (annexed on misgovernance, 1856)</li>\n          <li>Ruled as regent for minor son <strong>Birjis Qadr</strong>; fierce resistance against <strong>Henry Lawrence &amp; Colin Campbell</strong></li>\n          <li>Refused British pardon; took refuge in <strong>Nepal</strong> (died 1879)</li>\n        </ul>\n      </div>\n    </div>\n\n    <div class=\"hand-leader-card\">\n      <div class=\"hand-leader-photo-wrap\">\n        <img class=\"hand-leader-photo\" src=\"/learn/history-1857/kunwar-singh.jpg\" alt=\"Veer Kunwar Singh 1858 engraving\" loading=\"lazy\" />\n        <div class=\"hand-leader-cap\">1858 engraving</div>\n      </div>\n      <div class=\"hand-leader-body\">\n        <div class=\"hand-leader-name\">Veer Kunwar Singh</div>\n        <span class=\"hand-leader-meta\">Bihar (Jagdishpur)</span>\n        <ul class=\"hand-leader-points\">\n          <li>~<strong>80-year-old</strong> zamindar of Jagdishpur (Arrah); oldest prominent leader of 1857</li>\n          <li>Led eastern resistance across Bihar &amp; Azamgarh; cut off his own wounded arm while crossing the Ganga</li>\n          <li>Defeated British forces shortly before dying in <strong>April 1858</strong></li>\n        </ul>\n      </div>\n    </div>\n  </div>\n  <p class=\"hand-note\"><strong>Other Notable Leaders:</strong> <strong>Shah Mal</strong> (Baraut, UP — mobilized Jat peasants) · <strong>Devi Singh</strong> (Mathura) · <strong>Kadam Singh</strong> (Meerut) · <strong>Rao Tula Ram</strong> (Haryana/Rewari) · <strong>Azimullah Khan</strong> (advisor to Nana Saheb).</p>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">1.3 Important Exam Facts, Quotes &amp; Books</h2>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Symbols of the Revolt:</strong> <mark>Lotus</mark> (unity among sepoys) &amp; <strong>Chapati</strong> (roti — message circulation in villages)</li>\n        <li><strong>Key Officials in 1857:</strong> GG of India: <strong>Lord Canning</strong> · British PM: <strong>Lord Palmerston</strong> · Queen: <strong>Victoria</strong></li>\n        <li><strong>Famous Books &amp; Historians (PYQ Favorites):</strong>\n          <ul>\n            <li><strong>V. D. Savarkar:</strong> <em>The First War of Indian Independence</em> (1909)</li>\n            <li><strong>S. N. Sen:</strong> <em>Eighteen Fifty-Seven</em> (Official Government of India history)</li>\n            <li><strong>R. C. Majumdar:</strong> <em>&ldquo;Neither first, nor national, nor a war of independence&rdquo;</em></li>\n            <li><strong>Sir John Lawrence / Seeley:</strong> <em>&ldquo;Wholly unpatriotic and selfish Sepoy Mutiny&rdquo;</em></li>\n            <li><strong>Benjamin Disraeli:</strong> Called it a <em>&ldquo;National Revolt&rdquo;</em> in the British Parliament</li>\n          </ul>\n        </li>\n        <li><strong>Who Helped the British?</strong> <strong>Scindia (Gwalior)</strong>, <strong>Holkar (Indore)</strong>, <strong>Nizam (Hyderabad)</strong>, rulers of <strong>Patiala, Nabha, Jind</strong>, <strong>Rana of Nepal</strong> (Gurkhas), and many <strong>Punjab/Sikh troops</strong></li>\n      </ul>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">Quick PYQ Facts</span>\n      &#x2713; Symbol: <strong>Lotus &amp; Chapati</strong><br />\n      &#x2713; Planned date: <strong>31 May 1857</strong><br />\n      &#x2713; Actual start: <strong>10 May 1857</strong><br />\n      &#x2713; British PM: <strong>Lord Palmerston</strong><br />\n      &#x2713; Official book: <strong>S. N. Sen</strong>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">1.4 Why the Revolt of 1857 Failed</h2>\n  <ul class=\"hand-list hand-arrow\">\n    <li><strong>Limited Geographical Spread:</strong> Confined mostly to <strong>North &amp; Central India</strong> (Delhi, UP, Bihar, MP); <strong>South India, West (Bombay), East (Bengal), and Punjab</strong> largely remained calm or loyal to the British</li>\n    <li><strong>Premature Outbreak &amp; Weak Coordination:</strong> Broke out early on <mark>10 May</mark> instead of the planned <strong>31 May 1857</strong>; no central high command or unified national plan</li>\n    <li><strong>Personal / Regional Grievances:</strong> Leaders fought mainly for local thrones, pensions, or annexed states (Jhansi, Kanpur, Awadh) rather than a single modern vision of India</li>\n    <li><strong>Lack of All-Class &amp; Princely Support:</strong> Big princely states (<strong>Scindia, Holkar, Nizam, Patiala</strong>) sided with the British; <strong>educated middle class</strong> largely stayed aloof; merchants &amp; big zamindars feared instability</li>\n    <li><strong>Inferior Weapons &amp; British Telegraph Advantage:</strong> Rebels lacked modern artillery, funds &amp; rifles, while the British had <strong>Enfield rifles, railways, postal service &amp; electric telegraph</strong> (keeping commanders coordinated)</li>\n    <li><strong>Experienced British Command:</strong> Able officers (<strong>Colin Campbell, Hugh Rose, John Nicholson, Outram, Havelock</strong>) plus fresh troops freed after the <strong>Crimean War (1853–56)</strong></li>\n  </ul>\n</div>\n\n[[visual:history-map-1857-revolt]]\n\n<div class=\"hand-sheet\">\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">2. Post-1857 Army Changes &amp; Indian Councils Acts (1861 &amp; 1892)</h2>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Changes in the Army (after 1857 / Peel Commission):</strong>\n          <ul>\n            <li><strong>Indian Artillery Unit disbanded</strong> (kept strictly under British control)</li>\n            <li><strong>Indian troops reduced:</strong> <strong>2,38,000 &rarr; 1,40,000</strong></li>\n            <li><strong>European troops increased:</strong> <strong>45,000 &rarr; 65,000</strong></li>\n            <li><strong>All senior positions</strong> reserved strictly for <strong>Europeans</strong> (<em>&ldquo;divide &amp; counterpoise&rdquo;</em> policy)</li>\n          </ul>\n        </li>\n        <li><strong>Indian Councils Act 1861 (Lord Canning):</strong> Introduced <strong>portfolio system</strong> · 6–12 additional legislative members (2-yr term) · <strong>6-month Viceroy ordinance</strong> power · Started legislative decentralisation</li>\n        <li><strong>1st 3 Indians nominated (1862):</strong> <mark>Maharaja Narendra Singh (Patiala)</mark>, <strong>Sir Dinkar Rao (Gwalior)</strong>, &amp; <strong>Raja Sir Deo Narayan Singh (Benares)</strong></li>\n        <li><strong>Indian Councils Act 1892 (Lord Lansdowne):</strong> Added <strong>indirect election</strong> (word not used!) · Council could <strong>discuss Budget</strong> &amp; ask questions (<em>NO vote / supplementary Qs</em>)</li>\n      </ul>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">Post-1857 Army Shift</span>\n      &#x2713; Artillery: <strong>Disbanded</strong> (Indian)<br />\n      &#x2713; Indian: <strong>2,38,000 &rarr; 1,40,000</strong><br />\n      &#x2713; European: <strong>45,000 &rarr; 65,000</strong><br />\n      &#x2713; Senior posts: <strong>Europeans only</strong><br />\n      <small>Goal: Prevent another unified sepoy mutiny.</small>\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">3. Lord Canning (1856–1862) — Key Events &amp; Reforms</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>Revolt of 1857:</strong> Served as Governor-General during the entire uprising; guided the transfer from EIC to <strong>direct British Crown rule (GoI Act 1858)</strong></li>\n        <li><strong>Doctrine of Lapse Withdrawn:</strong> Formally ended via <strong>Queen Victoria&rsquo;s Proclamation (1858)</strong></li>\n        <li><strong>Indian Councils Act 1861:</strong> Passed during his tenure, introducing the Portfolio System and nominating the first 3 Indians (1862)</li>\n        <li><strong>Archaeological Survey of India (ASI, 1861):</strong> Founded in 1861 · <strong>1st Director-General:</strong> <mark>Alexander Cunningham</mark> (<em>&ldquo;Father of Indian Archaeology&rdquo;</em>)</li>\n        <li><strong>Indian Penal Code (IPC):</strong> Drafted earlier (Macaulay), passed in <strong>1860</strong> and enforced in <strong>1862</strong></li>\n        <li><strong>Criminal Procedure Code (CrPC):</strong> Enacted in <strong>1861</strong></li>\n        <li><strong>Dual Title:</strong> <strong>Last Governor-General of India</strong> &amp; <strong>1st Viceroy of India</strong></li>\n      </ul>\n    </div>\n    <div class=\"hand-oval-blue\">\n      <strong>Title Evolution Ladder</strong>\n      1st Gov. of Bengal &rarr; <strong>Robert Clive</strong><br />\n      Last Gov. of Bengal &rarr; <strong>Warren Hastings</strong><br />\n      1st GG of Bengal &rarr; <strong>Warren Hastings</strong><br />\n      Last GG of Bengal &rarr; <strong>William Bentinck</strong><br />\n      1st GG of India &rarr; <strong>William Bentinck</strong><br />\n      Last GG of India &rarr; <strong>Lord Canning</strong><br />\n      1st Viceroy of India &rarr; <strong>Lord Canning</strong>\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">4. Lord Lawrence (1864–1869) &amp; Lord Mayo (1869–1872)</h2>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Lord Lawrence (1864–1869):</strong>\n          <ul>\n            <li><strong>Policy of Non-Interference</strong> (<em>&ldquo;Masterly Inactivity&rdquo;</em>) toward Afghanistan &amp; neighbouring states</li>\n            <li><strong>High Courts established (1865):</strong> At <strong>Calcutta, Bombay, and Madras</strong> (replacing old Supreme Courts &amp; Sadar Adalats)</li>\n          </ul>\n        </li>\n        <li><strong>Lord Mayo (1869–1872):</strong>\n          <ul>\n            <li><strong>Statistical Survey of India</strong> established</li>\n            <li><strong>Department of Agriculture</strong> (and Commerce) created</li>\n            <li><strong>1st Centre–Provincial financial decentralisation</strong> initiated (1870)</li>\n            <li><strong>1st Census of India (1871–72):</strong> Non-synchronous first census begun under Mayo (first complete synchronous census was <strong>1881</strong> under Ripon)</li>\n            <li><strong>Only Viceroy Murdered in Office:</strong> Assassinated at <mark>Port Blair (Andaman Islands), 1872</mark> by Sher Ali Afridi</li>\n          </ul>\n        </li>\n      </ul>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">Exam Trap: Two Unique Cases</span>\n      &#x2713; <strong>Impeached:</strong> <strong>Warren Hastings</strong><br />\n      (tried in British Parliament after returning)<br /><br />\n      &#x2713; <strong>Murdered in Office:</strong> <strong>Lord Mayo</strong><br />\n      (at Port Blair, Andaman Islands, 1872)\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">5. Lord Lytton (1876–1880) &amp; All 3 Delhi Durbars</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>Profile:</strong> Experienced diplomat &amp; poet (<em>&ldquo;Owen Meredith&rdquo;</em>), known for harsh/reactionary policies</li>\n        <li><strong>Famine Policy:</strong> Appointed the <strong>Strachey Commission</strong> (1878–80) amid the Great Famine of 1876–78</li>\n        <li><strong>Repressive Acts (1878):</strong> <strong>Vernacular Press Act (1878)</strong> (<em>&ldquo;Gagging Act&rdquo;</em>) &amp; <strong>Arms Act (1878)</strong> (Indians barred from arms without licence)</li>\n        <li><strong>2nd Anglo-Afghan War (1878–80):</strong> Ended with the <strong>Treaty of Gandamak (1879)</strong> (<em>Note: <strong>Durand Line</strong> was drawn in <strong>1893</strong> under Lansdowne, NOT 1873!</em>)</li>\n        <li><strong>Kaiser-i-Hind Title:</strong> Conferred on <strong>Queen Victoria</strong> as Empress of India at the <strong>1st Delhi Durbar (1877)</strong></li>\n      </ul>\n    </div>\n    <div class=\"hand-oval\">\n      <strong>3 Delhi Durbars (Quick Match)</strong>\n      <div style=\"text-align:left;display:inline-block;line-height:1.65;\">\n        <b>1877</b> &middot; Queen Victoria — <strong>Lytton</strong><br />\n        <b>1903</b> &middot; Edward VII &amp; Alexandra — <strong>Curzon</strong><br />\n        <b>1911</b> &middot; George V &amp; Mary — <strong>Hardinge II</strong>\n      </div>\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h3 class=\"hand-sub\">5.1 Vernacular Press Act (1878) — &ldquo;The Gagging Act&rdquo;</h3>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Passed by:</strong> <strong>Lord Lytton</strong> in <mark>1878</mark> to <strong>restrict the Indian-language (vernacular) press</strong> from criticising British rule</li>\n        <li><strong>Indian Licence &amp; Bond Rule:</strong> Vernacular newspapers had to submit bonds/obtain clearance; magistrates could <strong>confiscate printing presses without trial</strong> — <em>English-language newspapers were exempt</em></li>\n        <li><strong>Press Context (Bengal Gazette &amp; Bengali Press):</strong> Earlier, <strong>Hicky&rsquo;s Bengal Gazette (1780)</strong> was India&rsquo;s first newspaper. Under the 1878 VPA, Bengali &amp; Indian-language papers were targeted — <em>Amrita Bazar Patrika</em> famously switched overnight from Bengali to English to escape the Act (and <em>Somprakash</em> was targeted)</li>\n        <li><strong>Repealed:</strong> Formally withdrawn in <strong>1882</strong> by <strong>Lord Ripon</strong></li>\n      </ul>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">VPA (1878) At a Glance</span>\n      &#x2713; Nickname: <strong>Gagging Act</strong><br />\n      &#x2713; Target: <strong>Vernacular press</strong><br />\n      &#x2713; English papers: <strong>Exempt</strong><br />\n      &#x2713; Passed by: <strong>Lord Lytton (1878)</strong><br />\n      &#x2713; Repealed by: <strong>Lord Ripon (1882)</strong>\n    </div>\n  </div>\n\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Durbar</th>\n        <th>Year</th>\n        <th>British Monarch / Royal Guests</th>\n        <th>Viceroy of India</th>\n        <th>Key Significance</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>1st Delhi Durbar</strong></td><td><strong>1877</strong></td><td><strong>Queen Victoria</strong> (in absentia)</td><td><strong>Lord Lytton</strong></td><td>Proclaimed <em>&ldquo;Kaiser-i-Hind&rdquo;</em> (Empress of India) during severe famine</td></tr>\n      <tr><td><strong>2nd Delhi Durbar</strong></td><td><strong>1903</strong></td><td><strong>King Edward VII &amp; Queen Alexandra</strong></td><td><strong>Lord Curzon</strong></td><td>Celebrated coronation of Edward VII</td></tr>\n      <tr><td><strong>3rd Delhi Durbar</strong></td><td><strong>1911</strong></td><td><strong>King George V &amp; Queen Mary</strong></td><td><strong>Lord Hardinge II</strong></td><td>Only Durbar attended by the reigning monarch; Bengal Partition annulled &amp; capital shifted to Delhi</td></tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">6. Lord Ripon (1880–1884) &amp; Ilbert Bill Controversy (1883–84)</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>Sympathy for Indians:</strong> Widely remembered as the <em>&ldquo;Good Viceroy&rdquo;</em> for his pro-Indian, liberal administration</li>\n        <li><strong>Father of Local Self-Government:</strong> Passed the landmark <strong>1882 Resolution</strong> strengthening municipalities &amp; district boards across India</li>\n        <li><strong>Vernacular Press Act Repealed (1882):</strong> Restored press freedom to Indian-language newspapers</li>\n        <li><strong>1st Factory Act (1881) — Labour Conditions:</strong>\n          <ul>\n            <li>Children <strong>under 7 years</strong> prohibited from working in factories (<em>7–12 yrs capped at 9 hrs/day</em>)</li>\n            <li><strong>1 hour rest</strong> mandated per working day</li>\n            <li><strong>4 holidays per month</strong> guaranteed</li>\n            <li>Mandatory <strong>fencing of heavy / dangerous machinery</strong> for worker safety</li>\n          </ul>\n        </li>\n        <li><strong>Hunter Commission (1882):</strong> Appointed to review and expand primary &amp; secondary education</li>\n        <li><strong>Ilbert Bill Controversy (1883–84):</strong> Law Member <strong>C. P. Ilbert</strong> introduced the bill in <strong>1883</strong> under <mark class=\"hand-green\">Lord Ripon</mark> to allow <strong>Indian magistrates/judges to try Europeans</strong>. Violent European backlash (raised ₹1.5 lakh; formed the <strong>Defence Association</strong>) forced a dilution (50% European jury right) — teaching Indians the power of organised agitation and directly catalysing <strong>INC (1885)</strong>!</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval-green\">\n      <strong>Ripon = &ldquo;Good Viceroy&rdquo;</strong>\n      <div style=\"line-height:1.65;\">\n        &#x2713; VPA Repealed (<strong>1882</strong>)<br />\n        &#x2713; 1st Factory Act (<strong>1881</strong>)<br />\n        &#x2713; Local Self-Govt (<strong>1882</strong>)<br />\n        &#x2713; Hunter Comm. (<strong>1882</strong>)<br />\n        &#x2713; Ilbert Bill (<strong>1883–84</strong>)\n      </div>\n    </div>\n  </div>\n\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>Mangal Pandey:</strong> 34th NI, Barrackpore (29 Mar 1857)</div>\n      <div>&#x2713; <strong>Meerut &rarr; Delhi:</strong> 24 Apr refusal / 10 May outbreak</div>\n      <div>&#x2713; <strong>Bihar 1857 leader:</strong> Kunwar Singh (Arrah)</div>\n      <div>&#x2713; <strong>Post-1857 Army:</strong> Indian 2.38L&rarr;1.40L; Euro 45k&rarr;65k</div>\n      <div>&#x2713; <strong>1862 Indians (3):</strong> Patiala, Benares, Dinkar Rao</div>\n      <div>&#x2713; <strong>ASI (1861) 1st DG:</strong> Alexander Cunningham</div>\n      <div>&#x2713; <strong>Canning:</strong> Last GG of India &amp; 1st Viceroy</div>\n      <div>&#x2713; <strong>Lawrence:</strong> Non-Interference; High Courts (1865)</div>\n      <div>&#x2713; <strong>Mayo:</strong> 1st Census (1871–72); murdered Port Blair</div>\n      <div>&#x2713; <strong>Lytton:</strong> VPA, Arms Act (1878), 1st Durbar (1877)</div>\n      <div>&#x2713; <strong>3 Durbars:</strong> 1877 Lytton, 1903 Curzon, 1911 Hardinge II</div>\n      <div>&#x2713; <strong>Ilbert Bill:</strong> 1883–84 (Ripon) &rarr; INC catalyst</div>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">7. Assertion–Reason Practice</h2>\n  <div class=\"hand-row\">\n    <div class=\"hand-mcq\">\n      <p><strong>A:</strong> The Ilbert Bill Controversy (1883–84) played a major role in inspiring the birth of the Indian National Congress (1885).</p>\n      <p><strong>R:</strong> It taught Indians that organised nationwide agitation could influence British policy.</p>\n      <ul class=\"hand-list\">\n        <li>(a) Both A &amp; R true and R explains A</li>\n        <li>(b) Both true, R does not explain A</li>\n        <li>(c) A true, R false</li>\n        <li>(d) A false, R true</li>\n      </ul>\n      <span class=\"hand-ans\">Ans: (a)</span>\n    </div>\n    <div class=\"hand-oval-blue\">\n      <strong>Exam Trap Check!</strong>\n      The <strong>Arms Act (1878)</strong> &amp; <strong>VPA (1878)</strong> were both passed by <strong>Lord Lytton</strong> — whereas <strong>Local Self-Govt &amp; Ilbert Bill</strong> belong to <strong>Lord Ripon</strong>! Also remember: <strong>Impeached = Warren Hastings</strong>, <strong>Murdered = Lord Mayo</strong>.\n    </div>\n  </div>\n\n  \n</div>",
    "keyTakeaways": [
      "The Revolt of 1857 (also called the Sepoy Mutiny, Great Rebellion, or India's First War of Independence) began with Mangal Pandey (34th Native Infantry) at Barrackpore on 29 March 1857 (hanged 8 April), followed by the Meerut refusal (24 April) and outbreak/march to Delhi (10 May 1857).",
      "Key 1857 leaders: Bakht Khan & Bahadur Shah II (Delhi), Begum Hazrat Mahal (Lucknow vs. Henry Lawrence), Nana Saheb & Tatya Tope (Kanpur), Rani Lakshmibai & Tatya Tope (Jhansi & Gwalior vs. Hugh Rose), Maulvi Liaquat Ali (Allahabad), Kunwar Singh (Bihar), Khan Bahadur Khan (Bareilly), and Maulvi Ahmadullah Shah (Faizabad).",
      "Rani Lakshmibai (born Manikarnika Tambe) died fighting Sir Hugh Rose at Gwalior (18 June 1858); Hugh Rose called her 'the only man among the rebels'. Symbols of the revolt were the Lotus and Chapati.",
      "Famous 1857 books/views: V. D. Savarkar ('The First War of Indian Independence', 1909), S. N. Sen ('Eighteen Fifty-Seven', official history), and R. C. Majumdar ('Neither first, nor national, nor a war of independence').",
      "Main reasons 1857 failed: premature outbreak (10 May vs. planned 31 May), limited geography (South, West, Punjab & Bengal largely quiet), no unified command, support of princes like Scindia, Holkar & Nizam to the British, inferior weapons, and British control over the electric telegraph.",
      "After 1857, Indian artillery units were disbanded, Indian troops were cut from 2,38,000 to 1,40,000, European troops rose from 45,000 to 65,000, and all senior military positions were reserved for Europeans.",
      "Indian Councils Act 1861 introduced the portfolio system and 6-month Viceroy ordinance power; the first 3 Indians nominated (1862) were Maharaja Narendra Singh (Patiala), Sir Dinkar Rao (Gwalior), and Raja Sir Deo Narayan Singh (Benares).",
      "Lord Canning (1856–62) was the last Governor-General of India and 1st Viceroy of India; he withdrew the Doctrine of Lapse (1858), set up the Archaeological Survey of India (1861; 1st DG: Alexander Cunningham), and enacted IPC (1860, enforced 1862) & CrPC (1861).",
      "Lord Lawrence (1864–69) followed Non-Interference (Masterly Inactivity) and established High Courts (1865: Calcutta, Bombay, Madras).",
      "Lord Mayo (1869–72) started the Statistical Survey of India, Dept. of Agriculture, Centre–Provincial financial decentralisation, and the 1st Census (1871–72); he is the only Viceroy murdered in office (Port Blair, 1872).",
      "Lord Lytton (1876–80) passed the VPA (1878) and Arms Act (1878), fought the 2nd Anglo-Afghan War (Treaty of Gandamak 1879), and held the 1st Delhi Durbar (1877, Queen Victoria — Kaiser-i-Hind); later Durbars were 1903 (Curzon) and 1911 (Hardinge II)."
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
    "chapterNumber": 10,
    "title": "Formation of INC & Moderate Phase (1885–1905)",
    "summary": "Precursors & successors of INC, formation (1883–1885), important INC sessions & firsts, Moderate vs. Extremist leaders, Lord Dufferin (1884–88), Lord Lansdowne (1888–94), 2nd Factory Act (1891), and Indian Councils Act (1892).",
    "readTimeMinutes": 14,
    "sortOrder": 100,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">1. Precursors, Birth of INC &amp; Later Organisations</h2>\n      <figure class=\"hand-float-fig\"><img src=\"/learn/history-leaders/ao-hume.jpg\" alt=\"A. O. Hume\" loading=\"lazy\" /><figcaption>A. O. Hume<span>INC Founder, 1885</span></figcaption></figure>\n  \n\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>Precursors (before 1885):</strong>\n          <ul>\n            <li><strong>Landholders&rsquo; Society (1838):</strong> Founded by <strong>Dwarkanath Tagore</strong> (first political association in India)</li>\n            <li><strong>Indian National Association / Indian Association (1876):</strong> Founded by <strong>Ananda Mohan Bose</strong> &amp; <strong>Surendranath Banerjee</strong></li>\n          </ul>\n        </li>\n        <li><strong>1883 — 1st All-India Meeting (Calcutta):</strong> National Conference led by <strong>S. N. Banerjee &amp; Ananda Mohan Bose</strong></li>\n        <li><strong>1884 — Indian National Union:</strong> Formed by <strong>A. O. Hume</strong> (retired ICS; <em>&ldquo;Father of Indian Ornithology&rdquo;</em>)</li>\n        <li><strong>28 Dec 1885 — 1st INC Session:</strong> Gokuldas Tejpal Sanskrit College, <strong>Bombay</strong> (shifted from Poona due to cholera) · <strong>72 delegates</strong> · 1st President: <mark class=\"hand-blue\">W. C. Bonnerjee</mark> · Viceroy: <strong>Lord Dufferin</strong></li>\n        <li><strong>Later Allied / Successor Organisations:</strong>\n          <ul>\n            <li><strong>Servants of India Society (1905):</strong> Founded by <strong>Gopal Krishna Gokhale</strong></li>\n            <li><strong>Khudai Khidmatgar (1929):</strong> Founded by <strong>Khan Abdul Ghaffar Khan</strong> (<em>&ldquo;Frontier Gandhi&rdquo;</em>)</li>\n          </ul>\n        </li>\n      </ul>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">1st 4 INC Presidents!</span>\n      Trick: <b>B – N – T – Y</b><br />\n      1885 <b>B</b>onnerjee (Bombay)<br />\n      1886 <b>N</b>aoroji (Calcutta — 1st Parsi)<br />\n      1887 <b>T</b>yabji (Madras — 1st Muslim)<br />\n      1888 <b>Y</b>ule (Allahabad — 1st English)\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">2. Important INC Sessions &amp; Landmark Firsts</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Year</th>\n        <th>Place</th>\n        <th>President</th>\n        <th>Landmark Significance</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>1887</strong></td><td>Madras</td><td><strong>Badruddin Tyabji</strong></td><td><strong>1st Muslim President</strong> of INC</td></tr>\n      <tr><td><strong>1888</strong></td><td>Allahabad</td><td><strong>George Yule</strong></td><td><strong>1st English President</strong> of INC</td></tr>\n      <tr><td><strong>1896</strong></td><td>Calcutta</td><td><strong>Rahimtulla M. Sayani</strong></td><td><strong><em>Vande Mataram</em></strong> sung for the 1st time</td></tr>\n      <tr><td><strong>1907</strong></td><td>Surat</td><td><strong>Dr. Rash Behari Ghosh</strong></td><td><strong>Surat Split</strong> (Moderates vs. Extremists)</td></tr>\n      <tr><td><strong>1911</strong></td><td>Calcutta</td><td><strong>Pandit Bishan Narayan Dar</strong></td><td><strong><em>Jana Gana Mana</em></strong> sung for the 1st time</td></tr>\n      <tr><td><strong>1917</strong></td><td>Calcutta</td><td><strong>Annie Besant</strong></td><td><strong>1st Woman President</strong> of INC</td></tr>\n      <tr><td><strong>1924</strong></td><td>Belgaum (Karnataka)</td><td><strong>Mahatma Gandhi</strong></td><td><strong>Only session</strong> Gandhi ever presided over</td></tr>\n      <tr><td><strong>1925</strong></td><td>Kanpur</td><td><strong>Sarojini Naidu</strong></td><td><strong>1st Indian Woman President</strong> of INC</td></tr>\n      <tr><td><strong>1929</strong></td><td>Lahore</td><td><strong>Jawaharlal Nehru</strong></td><td><strong><em>Purna Swaraj</em></strong> (Complete Independence) resolution</td></tr>\n      <tr><td><strong>1938 / 1939</strong></td><td>Haripura / Tripuri</td><td><strong>Subhas Chandra Bose</strong></td><td>National Planning Committee (1938); resigned after Tripuri (1939)</td></tr>\n    </tbody>\n  </table>\n  <p class=\"hand-note\"><strong>Important Exam Note:</strong> <strong>Bal Gangadhar Tilak</strong> was <strong>NEVER</strong> elected President of the INC. Also do not confuse <strong>Rash Behari <u>Ghosh</u></strong> (1907 Surat President) with <strong>Rash Behari <u>Bose</u></strong> (revolutionary, INA).</p>\n\n  <h2 class=\"hand-sec\">3. Moderate Phase vs. Extremist Phase (1885–1907)</h2>\n  <div style=\"margin:0.5rem 0 0.75rem;border:1px solid #cbd5e1;border-radius:4px;background:#ffffff;padding:0.75rem 0.85rem;font-family:var(--font-inter),ui-sans-serif,system-ui,sans-serif;\">\n    <div style=\"text-align:center;\">\n      <span style=\"display:inline-block;border:1.5px solid #1e3a8a;background:#eff6ff;color:#1e3a8a;font-weight:700;font-size:12px;padding:3px 12px;border-radius:3px;\">Indian National Congress (1885) &middot; Split at Surat (1907)</span>\n    </div>\n    <div style=\"display:flex;justify-content:center;gap:0;height:14px;\">\n      <div style=\"width:50%;border-right:1px solid #94a3b8;border-bottom:1px solid #94a3b8;border-bottom-left-radius:0;\"></div>\n      <div style=\"width:50%;border-bottom:1px solid #94a3b8;\"></div>\n    </div>\n    <div style=\"display:grid;grid-template-columns:1fr 1fr;gap:0.75rem;margin-top:0.5rem;\">\n      <div style=\"border:1px solid #bfdbfe;border-top:2px solid #1e3a8a;background:#f8fafc;border-radius:3px;padding:0.5rem 0.65rem;font-size:12px;line-height:1.45;color:#1e293b;\">\n        <div style=\"font-weight:700;color:#1e3a8a;margin-bottom:4px;\">Moderates (1885–1905)</div>\n        <div>A. O. Hume &middot; W. C. Bonnerjee &middot; G. K. Gokhale &middot; Dadabhai Naoroji &middot; G. Subramania Iyer &middot; M. G. Ranade &middot; Badruddin Tyabji &middot; Madan Mohan Malaviya</div>\n        <div style=\"margin-top:4px;font-size:11px;color:#475569;\"><em>3 Ps: Prayer, Petition, Protest</em></div>\n      </div>\n      <div style=\"border:1px solid #fecaca;border-top:2px solid #b91c1c;background:#fef2f2;border-radius:3px;padding:0.5rem 0.65rem;font-size:12px;line-height:1.45;color:#1e293b;\">\n        <div style=\"font-weight:700;color:#b91c1c;margin-bottom:4px;\">Extremists (1905 onwards)</div>\n        <div>Lala Lajpat Rai &middot; Bipin Chandra Pal &middot; Bal Gangadhar Tilak &middot; Aurobindo Ghosh</div>\n        <div style=\"margin-top:4px;font-size:11px;color:#7f1d1d;\"><em>Surat Split (1907) &middot; Pres.: Dr. Rash Behari Ghosh</em></div>\n      </div>\n    </div>\n  </div>\n      <div class=\"hand-float-pair\"><div class=\"hand-mini-fig\"><img src=\"/learn/history-leaders/dadabhai-naoroji.jpg\" alt=\"Dadabhai Naoroji\" loading=\"lazy\" /><div class=\"hand-mini-cap\">Dadabhai Naoroji</div></div><div class=\"hand-mini-fig\"><img src=\"/learn/history-leaders/gopal-krishna-gokhale.jpg\" alt=\"G. K. Gokhale\" loading=\"lazy\" /><div class=\"hand-mini-cap\">G. K. Gokhale</div></div></div>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Wing &amp; Method</th>\n        <th>Key Leaders &amp; Contributions</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr>\n        <td><strong>Moderates (1885–1905)</strong><br /><em>Method: 3 Ps — Prayer, Petition, Protest</em></td>\n        <td>\n          <strong>A. O. Hume</strong> (Founder &amp; Gen. Sec.) · <strong>W. C. Bonnerjee</strong> (1st Session President, 1885)<br />\n          <strong>G. K. Gokhale:</strong> Political guru of Mahatma Gandhi; paper: <strong><em>Sudharak</em></strong> · Founded <strong>Servants of India Society (1905)</strong><br />\n          <strong>Dadabhai Naoroji:</strong> <strong>3&times; INC President (1886 Calcutta, 1893 Lahore, 1906 Calcutta)</strong> · <em>&ldquo;Grand Old Man of India&rdquo;</em> · 1st Indian MP in British Parliament · Paper: <strong><em>Voice of India</em></strong> · Book: <strong><em>Poverty and Un-British Rule in India</em></strong> (Drain Theory)<br />\n          <strong>G. Subramania Iyer:</strong> <em>&ldquo;Grand Old Man of South India&rdquo;</em> · Founded <strong><em>The Hindu</em> (1878)</strong>, <strong><em>Swadesamitran</em> (1882)</strong> &amp; <strong>Madras Mahajana Sabha (1884)</strong><br />\n          <strong>Others:</strong> <strong>M. G. Ranade</strong>, <strong>Badruddin Tyabji</strong> (1st Muslim Pres., 1887), <strong>Madan Mohan Malaviya</strong>, Pherozeshah Mehta, S. N. Banerjee\n        </td>\n      </tr>\n      <tr>\n        <td><strong>Extremists (1905 onwards)</strong><br /><em>Passive resistance, Swadeshi &amp; Boycott</em></td>\n        <td>\n          <div style=\"display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px;\">\n            <img class=\"hand-gg-photo\" src=\"/learn/history-leaders/lala-lajpat-rai.jpg\" alt=\"Lala Lajpat Rai\" loading=\"lazy\" />\n            <img class=\"hand-gg-photo\" src=\"/learn/history-leaders/bipin-chandra-pal.jpg\" alt=\"Bipin Chandra Pal\" loading=\"lazy\" />\n            <img class=\"hand-gg-photo\" src=\"/learn/history-leaders/bal-gangadhar-tilak.jpg\" alt=\"Bal Gangadhar Tilak\" loading=\"lazy\" />\n            <img class=\"hand-gg-photo\" src=\"/learn/history-leaders/aurobindo-ghosh.jpg\" alt=\"Aurobindo Ghosh\" loading=\"lazy\" />\n          </div>\n          <strong>Lala Lajpat Rai</strong> (Punjab) · <strong>Bipin Chandra Pal</strong> (Bengal) · <strong>Bal Gangadhar Tilak</strong> (Maharashtra) · <strong>Aurobindo Ghosh</strong> (Bengal)<br />\n          <em>Split from Moderates at the <strong>Surat Session (1907)</strong> under <strong>Dr. Rash Behari Ghosh</strong></em>\n        </td>\n      </tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">4. Lord Dufferin (1884–1888) &amp; Lord Lansdowne (1888–1894)</h2>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Lord Dufferin (1884–1888):</strong>\n          <ul>\n            <li><strong>Formation of INC (1885)</strong> during his viceroyalty</li>\n            <li><strong>3rd Anglo-Burmese War (1885–86)</strong> — annexation of Upper Burma</li>\n          </ul>\n        </li>\n        <li><strong>Lord Lansdowne (1888–1894):</strong>\n          <ul>\n            <li><strong>2nd Factory Act (1891):</strong> Min. child age raised <strong>7 &rarr; 9 yrs</strong> · <strong>Women max 11 hrs/day</strong> · <strong>Children max 7 hrs/day</strong> · Compulsory <strong>30-min rest</strong> · Weekly holiday for all (<em>tea &amp; coffee plantations excluded</em>)</li>\n            <li><strong>Indian Councils Act (1892):</strong> Additional Legislative Council members raised to <strong>10–16</strong> · Indians allowed to <strong>discuss the Budget</strong> &amp; ask questions (<em>NO vote / no supplementary Qs</em>) · Indirect election introduced</li>\n            <li><strong>Durand Line (1893):</strong> Boundary drawn between British India &amp; Afghanistan</li>\n          </ul>\n        </li>\n      </ul>\n    </div>\n    <div class=\"hand-oval\">\n      <strong>Safety Valve Theory</strong>\n      <div style=\"text-align:left;display:inline-block;line-height:1.55;\">\n        <b>Lala Lajpat Rai</b> argued A. O. Hume formed INC as a &ldquo;safety valve&rdquo; to vent Indian unrest peacefully — debated by modern historians.\n      </div>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">5. Factory Acts Comparison (1881 vs 1891)</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Feature</th>\n        <th>1st Factory Act (1881)</th>\n        <th>2nd Factory Act (1891)</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Viceroy</strong></td><td><strong>Lord Ripon</strong></td><td><strong>Lord Lansdowne</strong></td></tr>\n      <tr><td><strong>Min. Child Age</strong></td><td><strong>7 years</strong> (7–12 yrs = max 9 hrs)</td><td><strong>9 years</strong> (9–14 yrs = max 7 hrs)</td></tr>\n      <tr><td><strong>Women's Hours</strong></td><td>Not fixed</td><td>Max <strong>11 hrs/day</strong> (+ 1.5 hr break)</td></tr>\n      <tr><td><strong>Rest / Leave</strong></td><td>1 hr rest; 4 holidays/month; fence machinery</td><td><strong>30-min compulsory rest</strong>; weekly holiday for ALL</td></tr>\n      <tr><td><strong>Exclusion Trap!</strong></td><td>Applied to 100+ workers</td><td><mark class=\"hand-pink\">Did NOT apply to tea &amp; coffee plantations</mark></td></tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>Precursors:</strong> Landholders&rsquo; (1838); INA (1876)</div>\n      <div>&#x2713; <strong>1883 / 1884 / 1885:</strong> Calcutta / INU / Bombay INC</div>\n      <div>&#x2713; <strong>1st 4 Presidents:</strong> B – N – T – Y</div>\n      <div>&#x2713; <strong>1896 Vande Mataram:</strong> Rahimtulla M. Sayani</div>\n      <div>&#x2713; <strong>1911 Jana Gana Mana:</strong> Bishan Narayan Dar</div>\n      <div>&#x2713; <strong>1st Woman / Indian:</strong> Besant (1917) / Naidu (1925)</div>\n      <div>&#x2713; <strong>1924 / 1929:</strong> Gandhi (Belgaum) / Nehru (Lahore)</div>\n      <div>&#x2713; <strong>Never INC Pres.:</strong> A. O. Hume &amp; B. G. Tilak</div>\n      <div>&#x2713; <strong>Dufferin (1884–88):</strong> INC 1885 &amp; 3rd Burma War</div>\n      <div>&#x2713; <strong>Lansdowne (1888–94):</strong> 2nd Factory &amp; 1892 Act</div>\n      <div>&#x2713; <strong>1892 Act:</strong> 10–16 members; Budget discussion</div>\n      <div>&#x2713; <strong>Surat Split (1907):</strong> Dr. Rash Behari Ghosh</div>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">6. Assertion–Reason Practice</h2>\n  <div class=\"hand-row\">\n    <div class=\"hand-mcq\">\n      <p><strong>A:</strong> A. O. Hume was the first President of the Indian National Congress in 1885.</p>\n      <p><strong>R:</strong> W. C. Bonnerjee presided over the inaugural Bombay session while Hume served as General Secretary.</p>\n      <ul class=\"hand-list\">\n        <li>(a) Both A &amp; R true and R explains A</li>\n        <li>(b) Both true, R does not explain A</li>\n        <li>(c) A true, R false</li>\n        <li>(d) A false, R true</li>\n      </ul>\n      <span class=\"hand-ans\">Ans: (d)</span>\n    </div>\n    <div class=\"hand-oval-blue\">\n      <strong>Exam Trap Check!</strong>\n      <div style=\"line-height:1.55;\">\n        Neither <strong>A. O. Hume</strong> nor <strong>Bal Gangadhar Tilak</strong> was <strong>ever</strong> President of the INC!\n      </div>\n    </div>\n  </div>\n\n  \n</div>",
    "keyTakeaways": [
      "Precursors of INC: Landholders' Society (Dwarkanath Tagore, 1838) and Indian National Association (Ananda Mohan Bose & Surendranath Banerjee, 1876); later allied/successor bodies included Servants of India Society (G. K. Gokhale, 1905) and Khudai Khidmatgar (Khan Abdul Ghaffar Khan, 1929).",
      "Pre-INC timeline: 1883 1st All-India National Conference (Calcutta — S. N. Banerjee & Ananda Mohan Bose) → 1884 Indian National Union (A. O. Hume) → 28 Dec 1885 1st INC Session at Gokuldas Tejpal Sanskrit College, Bombay (72 delegates; President: W. C. Bonnerjee; Viceroy: Lord Dufferin).",
      "Key INC firsts: Badruddin Tyabji (1st Muslim, Madras 1887), George Yule (1st English, Allahabad 1888), Annie Besant (1st Woman, Calcutta 1917), Sarojini Naidu (1st Indian Woman, Kanpur 1925).",
      "Landmark INC sessions: 1896 Calcutta (Vande Mataram — Rahimtulla M. Sayani), 1907 Surat Split (Dr. Rash Behari Ghosh), 1911 Calcutta (Jana Gana Mana — Pandit Bishan Narayan Dar), 1924 Belgaum (Gandhi), 1929 Lahore (Purna Swaraj — J. L. Nehru), 1938–39 Haripura & Tripuri (S. C. Bose).",
      "Exam Trap: Neither A. O. Hume nor Bal Gangadhar Tilak was ever elected President of the Indian National Congress.",
      "Moderates ('3 Ps': Prayer, Petition, Protest): Dadabhai Naoroji (3× President, 'Grand Old Man of India', Voice of India, Poverty & Un-British Rule), G. K. Gokhale (Gandhi's guru, Sudharak), G. Subramania Iyer ('Grand Old Man of South India', The Hindu, Swadesamitran, Madras Mahajana Sabha), M. G. Ranade, M. M. Malaviya.",
      "Lord Dufferin (1884–88) oversaw the formation of INC (1885) and the 3rd Anglo-Burmese War (1885–86).",
      "Lord Lansdowne (1888–94) enacted the 2nd Factory Act (1891: age 7→9, women 11 hrs, children 7 hrs, 30-min rest, weekly holiday; excluded tea & coffee) and Indian Councils Act 1892 (10–16 additional members; Budget discussion allowed without vote)."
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
    "chapterNumber": 11,
    "title": "Lord Curzon, Partition of Bengal & Swadeshi (1899–1909)",
    "summary": "Lord Curzon's reforms (Police training, Pusa Bihar, Imperial Cadet Corps 1902, 1904 Acts), Partition of Bengal (7 July / 16 Oct 1905), Extremist leaders (Lal-Bal-Pal & Aurobindo), Swadeshi Movement (1905–08), Muslim League (1906), and Surat Split (1907).",
    "readTimeMinutes": 14,
    "sortOrder": 110,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">1. Lord Curzon's Key Acts &amp; Partition of Bengal (1899–1905)</h2>\n      <figure class=\"hand-float-place\"><img src=\"/learn/history-places/victoria-memorial.jpg\" alt=\"Victoria Memorial\" loading=\"lazy\" /><figcaption>Victoria Memorial <span>&mdash; Curzon era</span></figcaption></figure>\n  \n\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Indian Universities Act (1904):</strong> Tightened govt control over universities (<em>Raleigh Comm. 1902</em>)</li>\n        <li><strong>Official Secrets Act (1904):</strong> Restricted Indian press from leaking govt procedures</li>\n        <li><mark class=\"hand-green\">Ancient Monuments Preservation Act (1904):</mark> Obligated govt &amp; local bodies to protect historical monuments &amp; archaeological sites</li>\n        <li><strong>Police Reforms (Frazer Commission, 1902):</strong> Introduced provincial <strong>Constable &amp; Sub-Inspector (SI) training schools</strong> and CID departments</li>\n        <li><strong>Pusa, Bihar (1905):</strong> Established the <strong>Imperial Agricultural Research Institute</strong> at Pusa, Bihar (later shifted to New Delhi after the 1934 earthquake)</li>\n        <li><strong>Imperial Cadet Corps (ICC, 1902):</strong> Created to give military leadership training to Indian princes &amp; aristocrats</li>\n        <li><strong>Partition of Bengal (1905):</strong> Announced <strong>7 July 1905</strong> · Took effect <mark>16 October 1905</mark> under <strong>Lord Curzon</strong>. Official reason = administrative ease (~70–78M population); real motive = <mark class=\"hand-pink\">Divide Hindus &amp; Muslims, weaken nationalism &amp; curb extremism</mark></li>\n        <li><strong>Reunion of Bengal (1911):</strong> Annulled at the <strong>3rd Delhi Durbar (1911)</strong> under <strong>Lord Hardinge II</strong></li>\n      </ul>\n    </div>\n    <div class=\"hand-oval\">\n      <strong>Partition Split (1905)</strong>\n      <div style=\"text-align:left;display:inline-block;line-height:1.58;\">\n        <b>East Bengal &amp; Assam:</b> Assam, Chittagong, Dhaka (Muslim majority, HQ: Dhaka)<br />\n        <b>West Bengal:</b> West Bengal, Bihar, Jharkhand &amp; Odisha (Hindu majority)\n      </div>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">2. Extremist Leaders — Lal, Bal, Pal &amp; Aurobindo</h2>\n  \n\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Leader</th>\n        <th>Titles / Epithets</th>\n        <th>Key Works, Papers &amp; Contributions</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr>\n        <td><strong>Lala Lajpat Rai</strong><br /><em>(Punjab)</em></td>\n        <td><strong><em>Punjab Kesari</em></strong><br /><strong><em>Lion of Punjab</em></strong></td>\n        <td>Founded <strong>Punjab National Bank (PNB)</strong> · Weekly papers: <strong><em>The People</em></strong> &amp; <strong><em>Punjabi</em></strong> · Founded <strong>Indian Home Rule League of America (USA, 1916/17)</strong> · Swadeshi supporter</td>\n      </tr>\n      <tr>\n        <td><div class=\"hand-gg-cell\"><img class=\"hand-gg-photo\" src=\"/learn/history-leaders/bipin-chandra-pal.jpg\" alt=\"Bipin Chandra Pal\" loading=\"lazy\" /><span><strong>Bipin Chandra Pal</strong><br /><em>(Bengal)</em></span></div></td>\n        <td><em>Father of Revolutionary Thoughts in India</em></td>\n        <td>Book: <strong><em>The Soul of India</em></strong> · Papers: <strong><em>New India</em></strong> &amp; <strong><em>Bande Mataram</em></strong> (English weekly)</td>\n      </tr>\n      <tr>\n        <td><strong>Bal Gangadhar Tilak</strong><br /><em>(Maharashtra)</em></td>\n        <td><strong><em>Lokamanya Tilak</em></strong><br /><strong><em>Father of Indian Unrest</em></strong> <em>(Valentine Chirol)</em></td>\n        <td>Started <strong>Ganpati festival</strong> (1893) &amp; Shivaji festival · Book: <strong><em>Geeta Rahasya</em></strong> · Papers: <strong><em>Maharatta</em></strong> (English) &amp; <strong><em>Kesari</em></strong> (Marathi)</td>\n      </tr>\n      <tr>\n        <td><div class=\"hand-gg-cell\"><img class=\"hand-gg-photo\" src=\"/learn/history-leaders/aurobindo-ghosh.jpg\" alt=\"Aurobindo Ghosh\" loading=\"lazy\" /><span><strong>Aurobindo Ghosh</strong><br /><em>(Bengal)</em></span></div></td>\n        <td><em>Philosopher-Revolutionary</em></td>\n        <td>Famous series: <strong><em>New Lamps for Old</em></strong> (critique of Moderates) · Later retired to <strong>Pondicherry</strong></td>\n      </tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">3. Swadeshi Movement (1905–1908)</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>Nature:</strong> First true <strong>Mass Movement</strong> — Boycott of foreign cloth &amp; goods · Promotion of Swadeshi (indigenous mills, banks, national schools) · <strong>Raksha Bandhan</strong> (<em>Rabindranath Tagore</em>)</li>\n        <li><strong>1905 Benares Session:</strong> President <strong>G. K. Gokhale</strong> — supported Swadeshi &amp; Boycott against Bengal Partition</li>\n        <li><strong>1906 Calcutta Session:</strong> President <strong>Dadabhai Naoroji</strong> — <mark>first declaration of <em>Swaraj</em></mark> (self-government) as the INC goal!</li>\n        <li><strong>1st Women Participation:</strong> Marked the <strong>first mass participation of Indian women</strong> in the national movement</li>\n        <li><strong>British Repression &amp; Limitations:</strong> Banned cry of <em>Vande Mataram</em>; students expelled; leaders jailed/deported; weaker reach among rural peasantry</li>\n      </ul>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">Muslim Participation!</span>\n      Key Muslim Swadeshi leaders:<br />\n      &#x2713; Barrister <strong>Abdul Rasul</strong><br />\n      &#x2713; <strong>Liaqat Hussain</strong><br />\n      &#x2713; <strong>Guznavi</strong> &amp; <strong>Maulana Azad</strong><br />\n      <small>Majority upper-class stayed aloof under Nawab Salimullah (Dhaka)</small>\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">4. Muslim League (1906) &amp; Surat Split (1907)</h2>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Background (1886):</strong> Sir Syed Ahmed Khan formed the <em>Muhammadan Educational Conference</em> (1886)</li>\n        <li><strong>Simla Deputation (1 Oct 1906):</strong> Led by <strong>Aga Khan</strong> met Viceroy Minto &rarr; demanded <strong>separate electorates</strong></li>\n        <li><strong>All-India Muslim League (30 Dec 1906, Dhaka):</strong> Founded by <strong>Nawab Salimullah</strong>, <strong>Aga Khan III</strong> &amp; <strong>Mohsin-ul-Mulk</strong> · <strong>1st President: Aga Khan III</strong> · <strong>HQ later shifted to Lucknow</strong> · Core demand: <strong>Separate Electorates</strong> (granted in <strong>Morley–Minto Reforms, 1909</strong>)</li>\n        <li><mark class=\"hand-pink\">Surat Split (Dec 1907, River Tapti):</mark> 23rd INC Session; President <strong>Dr. Rash Behari Ghosh</strong> &rarr; INC split into <strong>Moderates</strong> (<em>Gokhale, Pherozeshah Mehta</em>) vs. <strong>Extremists</strong> (<em>Tilak, Lal-Bal-Pal</em>) over extending Swadeshi nationwide</li>\n        <li><strong>Why It Declined:</strong> Heavy British arrests &amp; deportations of Extremist leaders weakened the movement after 1907. Reunited only at the <strong>Lucknow Pact (1916)</strong>!</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval-green\">\n      <strong>Memory Trick: 1904–1907</strong>\n      <div style=\"line-height:1.62;\">\n        <b>04</b> Monuments &amp; Secrets<br />\n        <b>05</b> Partition (7 Jul / 16 Oct)<br />\n        <b>06</b> Swaraj (Calcutta) &amp; League (Dhaka)<br />\n        <b>07</b> Surat Split (R. B. Ghosh)\n      </div>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">4.1 Why the Swadeshi Movement Failed / Declined</h2>\n  <ul class=\"hand-list hand-arrow\">\n    <li><strong>Severe British Repression &amp; Arrests:</strong> Top Extremist leaders were jailed or deported — <strong>Tilak</strong> sent to <strong>Mandalay Jail (6 yrs, 1908)</strong>, <strong>Lala Lajpat Rai &amp; Ajit Singh</strong> deported (1907), <em>Vande Mataram</em> banned, and students/teachers expelled</li>\n    <li><strong><mark class=\"hand-pink\">Surat Split (1907):</mark></strong> INC broke into <strong>Moderates</strong> vs. <strong>Extremists</strong> under <strong>Dr. Rash Behari Ghosh</strong>, shattering unified leadership and giving the British room to crush the Extremists separately</li>\n    <li><strong>Leaderless After 1908:</strong> <strong>Aurobindo Ghosh</strong> retired to Pondicherry and <strong>Bipin Chandra Pal</strong> stepped back from active politics — leaving the movement with no strong central organisation</li>\n    <li><strong>Weak Rural &amp; Peasant Base:</strong> Remained confined mainly to <strong>urban middle-class students, lawyers &amp; professionals</strong>; peasants and rural masses were barely mobilized</li>\n    <li><strong>Limited Muslim Support:</strong> Heavy use of religious festivals/symbols (Ganpati, Shivaji, <em>Kali</em> imagery, <em>Raksha Bandhan</em>) distanced many Muslims while the <strong>Muslim League (1906)</strong> charted a separate path under British encouragement</li>\n    <li><strong>Costly Alternatives &amp; Weak Programme:</strong> Swadeshi cloth and goods were scarcer and costlier than British imports, and <em>Passive Resistance</em> lacked the disciplined nationwide strategy later built by Mahatma Gandhi</li>\n  </ul>\n</div>\n\n[[visual:history-timeline-1857-1909]]\n\n<div class=\"hand-sheet\">\n\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>Monuments Act:</strong> 1904 (Curzon)</div>\n      <div>&#x2713; <strong>Police Reforms:</strong> Frazer Comm. 1902 (SI/Constable)</div>\n      <div>&#x2713; <strong>Pusa, Bihar (1905):</strong> Agri. Research Institute</div>\n      <div>&#x2713; <strong>ICC (1902):</strong> Imperial Cadet Corps</div>\n      <div>&#x2713; <strong>Partition:</strong> 7 Jul announced / 16 Oct 1905 effect</div>\n      <div>&#x2713; <strong>1906 Calcutta:</strong> Naoroji — 1st <em>Swaraj</em> call</div>\n      <div>&#x2713; <strong>Lala Lajpat Rai:</strong> PNB, <em>People</em>, <em>Punjabi</em></div>\n      <div>&#x2713; <strong>Tilak:</strong> <em>Geeta Rahasya</em>, <em>Kesari</em>, <em>Maharatta</em></div>\n      <div>&#x2713; <strong>Muslim League:</strong> 30 Dec 1906; Aga Khan III; HQ Lucknow</div>\n      <div>&#x2713; <strong>Surat Split:</strong> Dec 1907 (Dr. Rash Behari Ghosh)</div>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">5. Assertion–Reason Practice</h2>\n  <div class=\"hand-row\">\n    <div class=\"hand-mcq\">\n      <p><strong>A:</strong> The Indian National Congress split into Moderates and Extremists at the Surat Session of 1907.</p>\n      <p><strong>R:</strong> Extremists wanted Swadeshi and Boycott expanded across all of India, whereas Moderates favoured keeping it confined to Bengal via constitutional means.</p>\n      <ul class=\"hand-list\">\n        <li>(a) Both A &amp; R true and R explains A</li>\n        <li>(b) Both true, R does not explain A</li>\n        <li>(c) A true, R false</li>\n        <li>(d) A false, R true</li>\n      </ul>\n      <span class=\"hand-ans\">Ans: (a)</span>\n    </div>\n    <div class=\"hand-oval-blue\">\n      <strong>Exam Trap Check!</strong>\n      <div style=\"line-height:1.55;\">\n        Don't confuse <strong>Rash Behari <u>Ghosh</u></strong> (President at Surat Split 1907) with <strong>Rash Behari <u>Bose</u></strong> (revolutionary, INA/Azad Hind)!\n      </div>\n    </div>\n  </div>\n\n  \n</div>",
    "keyTakeaways": [
      "Lord Curzon (1899–1905) passed the Indian Universities Act (1904), Official Secrets Act (1904), and Ancient Monuments Preservation Act (1904), plus Frazer Commission Police Reforms (1902), Imperial Agricultural Research Institute at Pusa, Bihar (1905), and Imperial Cadet Corps (1902).",
      "Partition of Bengal was announced on 7 July 1905 and took effect on 16 October 1905 (East Bengal & Assam: Assam, Chittagong, Dhaka vs. West Bengal: West Bengal, Bihar, Jharkhand/Odisha); real motive was Divide & Rule and curbing nationalism; reunited at the 1911 Delhi Durbar under Lord Hardinge II.",
      "Extremist leaders: Lala Lajpat Rai (Punjab Kesari, PNB, People, Punjabi, Indian Home Rule League USA 1916), B. C. Pal (The Soul of India, New India, Bande Mataram), B. G. Tilak (Lokamanya, Father of Indian Unrest, Geeta Rahasya, Ganpati festival, Maharatta & Kesari), Aurobindo Ghosh (New Lamps for Old).",
      "Swadeshi Movement (1905–08): 1905 Benares Session (G. K. Gokhale) & 1906 Calcutta Session (Dadabhai Naoroji — 1st declaration of Swaraj); marked the 1st mass participation of Women in India's national movement.",
      "All-India Muslim League (30 Dec 1906, Dhaka; later HQ at Lucknow; background: Sir Syed Ahmed Khan's 1886 conference; 1st President: Aga Khan III) demanded Separate Electorates (granted in Morley–Minto Reforms 1909).",
      "Surat Split (Dec 1907, President: Dr. Rash Behari Ghosh) divided INC into Moderates & Extremists; subsequent arrests/deportations of Extremist leaders caused the movement to decline."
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
  },
  {
    "id": "ch-history-11",
    "moduleId": "mod-modern-history",
    "slug": "morley-minto-and-delhi-durbar-1909-1911",
    "chapterNumber": 12,
    "title": "Morley–Minto Reforms (1909) & Delhi Durbar (1911)",
    "summary": "Separate electorates under the Indian Councils Act 1909, Satyendra Prasad Sinha's entry into the Viceroy's Council, the Coronation Durbar of King George V (1911), annulment of Bengal Partition, and capital shift to Delhi.",
    "readTimeMinutes": 9,
    "sortOrder": 120,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">1. Morley–Minto Reforms (Indian Councils Act, 1909)</h2>\n      <figure class=\"hand-float-fig\"><img src=\"/learn/history-viceroys/lord-minto-ii.jpg\" alt=\"Lord Minto II\" loading=\"lazy\" /><figcaption>Lord Minto II<span>Viceroy (1905–10)</span></figcaption></figure>\n      <ul class=\"hand-list hand-arrow\">\n        <li>Named after <strong>Lord Morley</strong> (Secretary of State) &amp; <strong>Lord Minto</strong> (Viceroy)</li>\n        <li><strong>Context:</strong> Followed the 1906 <em>Shimla Deputation</em> led by Aga Khan and formation of the Muslim League</li>\n        <li>Central Legislative Council enlarged from <mark>16 to 60 members</mark> (official majority retained at Centre)</li>\n        <li>Provincial Councils got a <strong>non-official majority</strong> (still dominated by nominated members)</li>\n        <li>Allowed members to ask <strong>supplementary questions</strong> &amp; move resolutions on the budget</li>\n      </ul>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">Exam Trap!</span>\n      <strong>1909 vs 1919:</strong><br />\n      <b>1909:</b> Separate electorate for <em>Muslims only</em><br />\n      <b>1919:</b> Extended to <em>Sikhs, Indian Christians, Anglo-Indians &amp; Europeans</em>\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">2. Communal Electorate &amp; Indian Inclusion</h2>\n      <ul class=\"hand-list\">\n        <li><mark class=\"hand-pink\">Separate Electorates for Muslims:</mark> Muslim voters could vote only for Muslim candidates &rarr; legalised communalism</li>\n        <li>Lord Minto hailed as <strong>&ldquo;Father of the Communal Electorate&rdquo;</strong></li>\n        <li><strong>First Indian in Viceroy's Executive Council:</strong> <mark class=\"hand-green\">Satyendra Prasad Sinha</mark> (Law Member)</li>\n        <li>Two Indians added to the Secretary of State's India Council in London (<em>K. G. Gupta &amp; Syed Husain Bilgrami</em>)</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval\">\n      <strong>Memory Quote</strong>\n      Morley wrote to Minto: <em>&ldquo;We are sowing dragon's teeth and the harvest will be bitter.&rdquo;</em>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">3. Lord Hardinge II (1910–1916) &amp; 3rd Delhi Durbar (12 Dec 1911)</h2>\n      <figure class=\"hand-float-place\"><img src=\"/learn/history-places/delhi-durbar-1911.jpg\" alt=\"Delhi Durbar (1911)\" loading=\"lazy\" /><figcaption>Delhi Durbar (1911) <span>&mdash; Capital shifted</span></figcaption></figure>\n  \n\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Aspect</th>\n        <th>Key Fact for Exams</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Occasion</strong></td><td>Coronation of <strong>King George V &amp; Queen Mary</strong> (3rd &amp; final Delhi Durbar; earlier: 1877 Lytton, 1903 Curzon)</td></tr>\n      <tr><td><strong>Unique Feature</strong></td><td><mark>Only Durbar attended personally</mark> by a reigning British monarch</td></tr>\n      <tr><td><strong>Viceroy</strong></td><td><strong>Lord Hardinge II</strong> (1910–1916)</td></tr>\n      <tr><td><strong>Annulment</strong></td><td><strong>Reunion of Bengal (1905 Partition annulled)</strong> &rarr; Bihar &amp; Orissa carved out as a separate province; Assam became Chief Commissioner's province</td></tr>\n      <tr><td><strong>Capital Shift</strong></td><td>British Indian capital shifted from <mark class=\"hand-blue\">Calcutta &rarr; Delhi</mark> (foundation stone laid Dec 1911; effective 1912)</td></tr>\n      <tr><td><strong>Hindu Mahasabha &amp; BHU</strong></td><td><strong>Hindu Mahasabha (1915)</strong> &amp; <strong>Banaras Hindu University (BHU, 1916)</strong> founded by <strong>Madan Mohan Malaviya</strong> during Hardinge II's tenure</td></tr>\n    </tbody>\n  </table>\n\n  <h2 class=\"hand-sec\">4. Quick Comparison Table (1892 vs 1909 vs 1911)</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Year</th>\n        <th>Act / Event</th>\n        <th>Core Reform / Outcome</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>1892</strong></td><td>Indian Councils Act</td><td>Budget discussion (no voting); indirect nomination</td></tr>\n      <tr><td><strong>1909</strong></td><td>Morley–Minto Reforms</td><td>Separate electorates (Muslims); S. P. Sinha; supplementary questions</td></tr>\n      <tr><td><strong>1911</strong></td><td>Delhi Durbar (Hardinge II)</td><td>Bengal reunited; Capital shifted Calcutta &rarr; Delhi</td></tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>1909:</strong> Minto = Father of Communal Electorate</div>\n      <div>&#x2713; <strong>S. P. Sinha:</strong> 1st Indian Executive/Law Member</div>\n      <div>&#x2713; <strong>India Council (2):</strong> K. C. Gupta &amp; Syed Husain Bilgrami</div>\n      <div>&#x2713; <strong>1911 Durbar:</strong> King George V (only monarch visit)</div>\n      <div>&#x2713; <strong>1912:</strong> Delhi inaugurated as capital</div>\n      <div>&#x2713; <strong>1915 / 1916:</strong> Hindu Mahasabha &amp; BHU (Malaviya)</div>\n    </div>\n  </div>\n\n  \n</div>",
    "keyTakeaways": [
      "The Indian Councils Act 1909 (Morley–Minto Reforms) introduced separate electorates for Muslims — earning Lord Minto the label 'Father of Communal Electorate'.",
      "1st time Indians were associated with both Executive & Legislative Councils: Satyendra Prasanna Sinha (1st Indian Law Member in Viceroy's Executive Council); K. G. Gupta & Syed Husain Bilgrami (Secretary of State's India Council).",
      "The 3rd Delhi Durbar (Dec 1911) celebrated King George V and Queen Mary — the only Durbar attended personally by a reigning British monarch.",
      "Lord Hardinge II (1910–16): Partition of Bengal annulled (1911), capital shifted from Calcutta to Delhi (effective 1912), Hindu Mahasabha (1915) & Banaras Hindu University (BHU, 1916) founded by Madan Mohan Malaviya."
    ],
    "quiz": [
      {
        "question": "The Indian Councils Act of 1909 (Morley–Minto Reforms) is chiefly known for introducing which constitutional provision?",
        "options": [
          "Separate electorates for Muslims",
          "Provincial autonomy",
          "Universal adult franchise",
          "Dyarchy in the provinces"
        ],
        "correctIndex": 0,
        "explanation": "The 1909 Act introduced separate electorates for Muslims, institutionalising communal representation.",
        "examTag": "DSSSB ASO 2026",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/the-indian-councils-act-of-1909-morley-minto-refo--6adc52bef099213322814dc1"
      },
      {
        "question": "The Delhi Durbar of 1911 was held to celebrate the coronation of which British monarch?",
        "options": [
          "Queen Victoria",
          "King George V",
          "Queen Elizabeth",
          "King Edward VII"
        ],
        "correctIndex": 1,
        "explanation": "The 1911 Delhi Durbar commemorated King George V and Queen Mary — the only Durbar attended personally by a reigning British monarch.",
        "examTag": "DSSSB Patwari 2022",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/the-delhi-durbar-of-1911-was-held-to-celebrate-the--69f602353f07de0d9f6c268d"
      },
      {
        "question": "Who became the first Indian member of the Viceroy's Executive Council under the Morley–Minto Reforms (1909)?",
        "options": [
          "Dadabhai Naoroji",
          "Satyendra Prasad Sinha",
          "Gopal Krishna Gokhale",
          "M. A. Jinnah"
        ],
        "correctIndex": 1,
        "explanation": "Satyendra Prasad Sinha joined as Law Member — the first Indian appointed to the Viceroy's Executive Council.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who was the Viceroy of India during the Delhi Durbar of 1911?",
        "options": [
          "Lord Minto II",
          "Lord Curzon",
          "Lord Hardinge II",
          "Lord Chelmsford"
        ],
        "correctIndex": 2,
        "explanation": "Lord Hardinge II (1910–1916) oversaw the 1911 Delhi Durbar, Bengal annulment, and capital transfer.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who is called the 'Father of the Communal Electorate' in India?",
        "options": [
          "Lord Morley",
          "Lord Minto II",
          "Lord Curzon",
          "Lord Chelmsford"
        ],
        "correctIndex": 1,
        "explanation": "Viceroy Lord Minto II championed separate electorates for Muslims in 1909.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "The strength of the Central Legislative Council was enlarged under the 1909 Act from 16 to:",
        "options": [
          "40 members",
          "50 members",
          "60 members",
          "100 members"
        ],
        "correctIndex": 2,
        "explanation": "The Central Legislative Council expanded from 16 to 60 members while keeping an official majority.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which two historic announcements were made at the Delhi Durbar of December 1911?",
        "options": [
          "Partition of Bengal and Rowlatt Act",
          "Annulment of Bengal Partition and capital shift Calcutta → Delhi",
          "Home Rule and Dominion Status",
          "Dyarchy and Federal Court"
        ],
        "correctIndex": 1,
        "explanation": "Both the annulment of Curzon's 1905 Partition of Bengal and transfer of the capital from Calcutta to Delhi were declared in Dec 1911.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which new province was carved out of Bengal after the annulment announced at the 1911 Durbar?",
        "options": [
          "Punjab & Sindh",
          "Bihar & Orissa",
          "Burma",
          "United Provinces"
        ],
        "correctIndex": 1,
        "explanation": "Bihar and Orissa were formed into a separate province, while Assam returned to Chief Commissioner status.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which earlier Delhi Durbars preceded the 1911 Coronation Durbar?",
        "options": [
          "1858 and 1885",
          "1877 (Lytton) and 1903 (Curzon)",
          "1885 and 1905",
          "1892 and 1909"
        ],
        "correctIndex": 1,
        "explanation": "Three Delhi Durbars occurred: 1877 (Queen Victoria proclaimed Empress), 1903 (Edward VII), and 1911 (George V).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "In which year did Delhi officially become the functioning capital of British India?",
        "options": [
          "1910",
          "1911",
          "1912",
          "1914"
        ],
        "correctIndex": 2,
        "explanation": "Announced in December 1911, the capital transfer took effect in 1912.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which right regarding the Budget was granted to legislators for the first time in 1909?",
        "options": [
          "Right to vote on entire Budget",
          "Right to ask supplementary questions and move resolutions",
          "Right to veto taxation",
          "Separate provincial budgets"
        ],
        "correctIndex": 1,
        "explanation": "1892 allowed general discussion; 1909 added supplementary questions and moving resolutions on the Budget.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which 1906 event directly preceded the Muslim League's demand for separate electorates?",
        "options": [
          "Surat Split",
          "Shimla Deputation led by Aga Khan",
          "Partition of Bengal annulment",
          "Lucknow Pact"
        ],
        "correctIndex": 1,
        "explanation": "The Shimla Deputation (October 1906) met Lord Minto seeking separate electorates for Muslims.",
        "examTag": "Practice MCQ",
        "isPyq": false
      }
    ]
  },
  {
    "id": "ch-history-12",
    "moduleId": "mod-modern-history",
    "slug": "revolutionary-movements-phase-1-and-ghadar",
    "chapterNumber": 13,
    "title": "Revolutionary Movements — Phase I & Ghadar (1897–1918)",
    "summary": "Secret societies across Maharashtra, Bengal, and Punjab alongside overseas networks — Abhinav Bharat, Anushilan Samiti, Alipore Conspiracy, India House, Ghadar Party (1913), Komagata Maru (1914), and the Berlin Committee.",
    "readTimeMinutes": 9,
    "sortOrder": 130,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  [[visual:history-map-revolutionary-centres]]\n\n  <h2 class=\"hand-sec\">1. Domestic Secret Societies (1897–1912)</h2>\n      <figure class=\"hand-float-fig\"><img src=\"/learn/history-leaders/khudiram-bose.jpg\" alt=\"Khudiram Bose\" loading=\"lazy\" /><figcaption>Khudiram Bose<span>1889–1908</span></figcaption></figure>\n  \n\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Region &amp; Year</th>\n        <th>Organisation / Event</th>\n        <th>Key Leaders &amp; Facts</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Maharashtra (1897)</strong></td><td>Plague Comm. Assassination</td><td><strong>Chapekar Brothers</strong> killed W. C. Rand &amp; Lt. Ayerst at Poona</td></tr>\n      <tr><td><strong>Maharashtra (1899/1904)</strong></td><td><em>Mitra Mela</em> &rarr; <strong>Abhinav Bharat</strong></td><td><mark>V. D. Savarkar</mark> &amp; Ganesh Savarkar (inspired by Mazzini)</td></tr>\n      <tr><td><strong>Maharashtra (1909)</strong></td><td>Nasik Conspiracy</td><td><strong>Anant Kanhere</strong> shot Collector A. M. T. Jackson</td></tr>\n      <tr><td><strong>Bengal (1902)</strong></td><td><strong>Anushilan Samiti</strong></td><td><em>Pramathanath Mitra</em>, Aurobindo &amp; Barindra Ghosh, Jatindranath Banerjee</td></tr>\n      <tr><td><strong>Bengal (1908)</strong></td><td><strong>Muzaffarpur / Alipore Case</strong></td><td><strong>Khudiram Bose &amp; Prafulla Chaki</strong> targeted Kingsford; Aurobindo defended by <em>C. R. Das</em></td></tr>\n      <tr><td><strong>Delhi (1912)</strong></td><td><strong>Delhi Conspiracy (Hardinge)</strong></td><td>Bomb on Viceroy Lord Hardinge II; planned by <strong>Rash Behari Bose</strong> &amp; Sachin Sanyal</td></tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">2. Overseas Hubs &amp; Ghadar Party (1913)</h2>\n      <figure class=\"hand-float-fig\"><img src=\"/learn/history-leaders/lala-hardayal.jpg\" alt=\"Lala Hardayal\" loading=\"lazy\" /><figcaption>Lala Hardayal<span>Ghadar, 1913</span></figcaption></figure>\n  \n\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>India House, London (1905):</strong> <em>Shyamji Krishna Varma</em> (journal: <em>Indian Sociologist</em>); <strong>Madan Lal Dhingra</strong> shot Curzon Wyllie (1909)</li>\n        <li><strong>Paris / Stuttgart (1907):</strong> <mark class=\"hand-pink\">Madame Bhikaji Cama</mark> unfurled early Indian tricolour at Stuttgart Socialist Congress</li>\n        <li><strong>Ghadar Party (1913):</strong> Headquarters at <em>Yugantar Ashram</em>, <mark>San Francisco (USA)</mark></li>\n        <li><strong>President:</strong> <strong>Sohan Singh Bhakna</strong> &middot; <strong>General Secretary:</strong> <strong>Lala Har Dayal</strong> (paper: <em>The Ghadar</em>)</li>\n        <li><strong>Komagata Maru (1914):</strong> Japanese steamship (376 passengers, mostly Punjabi Sikhs) turned back from Vancouver &rarr; firing at <strong>Budge Budge, Calcutta</strong></li>\n      </ul>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">Memory Trick: M – A – A – G</span>\n      <b>1899:</b> Mitra Mela<br />\n      <b>1902:</b> Anushilan Samiti<br />\n      <b>1904:</b> Abhinav Bharat<br />\n      <b>1913:</b> Ghadar Party\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">3. WWI Conspiracies &amp; British Repression</h2>\n      <figure class=\"hand-float-place\"><img src=\"/learn/history-places/cellular-jail.jpg\" alt=\"Cellular Jail\" loading=\"lazy\" /><figcaption>Cellular Jail <span>&mdash; Andaman</span></figcaption></figure>\n      <ul class=\"hand-list\">\n        <li><strong>Berlin Committee (1915):</strong> <em>Virendranath Chattopadhyay</em> (Indo-German <strong>Zimmerman Plan</strong>)</li>\n        <li><strong>Kabul Provisional Govt (1915):</strong> President <strong>Raja Mahendra Pratap</strong>, PM <em>Barkatullah</em></li>\n        <li><strong>British Response:</strong> <em>Defence of India Act (1915)</em> &amp; Lahore Conspiracy Trials</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval-green\">\n      <strong>Paper Pairing!</strong>\n      <em>Sandhya</em> &rarr; Brahmabandhab Upadhyay<br />\n      <em>Yugantar</em> &rarr; Barindra Ghosh<br />\n      <em>Kal</em> &rarr; Shivram Mahadev Paranjape\n    </div>\n  </div>\n\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>1902:</strong> Anushilan Samiti (Bengal)</div>\n      <div>&#x2713; <strong>1904:</strong> Abhinav Bharat (V. D. Savarkar)</div>\n      <div>&#x2713; <strong>1907:</strong> Madame Cama (Stuttgart Flag)</div>\n      <div>&#x2713; <strong>1913:</strong> Ghadar Party (San Francisco, USA)</div>\n      <div>&#x2713; <strong>1914:</strong> Komagata Maru (Vancouver &rarr; Budge Budge)</div>\n      <div>&#x2713; <strong>1915:</strong> Berlin Committee (Zimmerman Plan)</div>\n    </div>\n  </div>\n\n  \n</div>",
    "keyTakeaways": [
      "Chronology of key societies: Mitra Mela (1899) → Anushilan Samiti (1902) → Abhinav Bharat (1904) → India House London (1905) → Ghadar Party San Francisco (1913).",
      "Ghadar Party (Pacific Coast Hindustan Association) was founded in 1913 at Yugantar Ashram, San Francisco by Lala Har Dayal (General Secretary) and Sohan Singh Bhakna (President).",
      "The Komagata Maru incident (1914) — a Japanese steamship denied entry in Vancouver and fired upon at Budge Budge (Calcutta) — ignited the Ghadar uprising.",
      "Madame Bhikaji Cama ('Mother of Indian Revolution') unfurled the first version of the Indian flag at Stuttgart (Germany) in 1907."
    ],
    "quiz": [
      {
        "question": "The Ghadar Party (1913), aimed at liberating India from British rule, was founded with its headquarters in which country?",
        "options": [
          "Japan",
          "France",
          "Germany",
          "United States"
        ],
        "correctIndex": 3,
        "explanation": "The Ghadar Party (Pacific Coast Hindustan Association) was headquartered at Yugantar Ashram, San Francisco, USA.",
        "examTag": "DSSSB ASO 2026",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/the-ghadar-party-an-early-20th-century-revolution--6adc5146cafcb770d9142cd1"
      },
      {
        "question": "In 1913, who formed the Ghadar Party in San Francisco to organise a rebellion against British rule in India?",
        "options": [
          "Lala Lajpat Rai",
          "Lala Har Dayal",
          "Bhagat Singh",
          "Ajit Singh"
        ],
        "correctIndex": 1,
        "explanation": "Lala Har Dayal served as General Secretary and Sohan Singh Bhakna as founding President of the Ghadar Party.",
        "examTag": "DSSSB ASO 2025",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/in-1913-who-among-the-following-formed-the-ghadr--69a950769fec8044e4812219"
      },
      {
        "question": "Arrange the following revolutionary organisations in chronological order:\n(I) Anushilan Samiti  (II) Ghadar Party  (III) HSRA  (IV) Abhinav Bharat",
        "options": [
          "IV, I, II, III",
          "IV, II, I, III",
          "I, II, IV, III",
          "I, IV, II, III"
        ],
        "correctIndex": 3,
        "explanation": "Anushilan Samiti (1902) → Abhinav Bharat (1904) → Ghadar Party (1913) → HSRA (1928).",
        "examTag": "UPHESC Asst. Prof. 2026",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/arrange-the-following-revolutionary-organizations--6a103155461696fe4db6099f"
      },
      {
        "question": "Who founded 'Abhinav Bharat' (1904), evolving out of 'Mitra Mela' (1899)?",
        "options": [
          "Bal Gangadhar Tilak",
          "V. D. Savarkar",
          "Aurobindo Ghosh",
          "Chapekar Brothers"
        ],
        "correctIndex": 1,
        "explanation": "Vinayak Damodar Savarkar and his brother Ganesh transformed Mitra Mela into Abhinav Bharat in 1904.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who was the founding President of the Ghadar Party in 1913?",
        "options": [
          "Lala Har Dayal",
          "Sohan Singh Bhakna",
          "Kartar Singh Sarabha",
          "Rash Behari Bose"
        ],
        "correctIndex": 1,
        "explanation": "Sohan Singh Bhakna was President; Lala Har Dayal was General Secretary.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "The Komagata Maru (1914) was a Japanese steamship denied entry at which city?",
        "options": [
          "San Francisco",
          "Vancouver",
          "London",
          "Tokyo"
        ],
        "correctIndex": 1,
        "explanation": "Denied entry at Vancouver (Canada), it returned to Budge Budge (Calcutta), where a fatal police firing radicalised Ghadarites.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who established 'India House' in London in 1905 and published 'The Indian Sociologist'?",
        "options": [
          "Madame Cama",
          "Shyamji Krishna Varma",
          "V. D. Savarkar",
          "Madan Lal Dhingra"
        ],
        "correctIndex": 1,
        "explanation": "Shyamji Krishna Varma founded India House (1905) as a hub for Indian revolutionary students in London.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who unfurled an early version of the Indian flag at Stuttgart (Germany) in 1907?",
        "options": [
          "Sarojini Naidu",
          "Annie Besant",
          "Madame Bhikaji Cama",
          "Usha Mehta"
        ],
        "correctIndex": 2,
        "explanation": "Madame Bhikaji Cama ('Mother of Indian Revolution') unfurled the flag at the International Socialist Congress in Stuttgart (1907).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who assassinated Plague Commissioner W. C. Rand in Poona in 1897?",
        "options": [
          "Anant Kanhere",
          "Chapekar Brothers (Damodar & Balkrishna)",
          "Khudiram Bose",
          "Madan Lal Dhingra"
        ],
        "correctIndex": 1,
        "explanation": "Damodar and Balkrishna Chapekar killed W. C. Rand and Lt. Ayerst during the 1897 Poona plague operations.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which lawyer successfully defended Aurobindo Ghosh in the Alipore Bomb Conspiracy Case (1908)?",
        "options": [
          "Motilal Nehru",
          "Chittaranjan Das (C. R. Das)",
          "M. A. Jinnah",
          "Tej Bahadur Sapru"
        ],
        "correctIndex": 1,
        "explanation": "C. R. Das secured Aurobindo Ghosh's acquittal in the landmark Alipore trial.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who led the 1912 bomb attack on Viceroy Lord Hardinge II in Chandni Chowk, Delhi?",
        "options": [
          "Khudiram Bose",
          "Rash Behari Bose & Sachin Sanyal",
          "Bhagat Singh",
          "Prafulla Chaki"
        ],
        "correctIndex": 1,
        "explanation": "Rash Behari Bose engineered the Delhi Conspiracy (1912) and later escaped to Japan, playing a key role in the INA.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who served as President of the Provisional Government of India formed at Kabul in 1915?",
        "options": [
          "Lala Har Dayal",
          "Raja Mahendra Pratap",
          "Barkatullah",
          "Subhas Chandra Bose"
        ],
        "correctIndex": 1,
        "explanation": "Raja Mahendra Pratap became President and Barkatullah Prime Minister of the 1915 Provisional Govt in Kabul.",
        "examTag": "Practice MCQ",
        "isPyq": false
      }
    ]
  },
  {
    "id": "ch-history-13",
    "moduleId": "mod-modern-history",
    "slug": "wwi-home-rule-lucknow-pact-and-rise-of-gandhi",
    "chapterNumber": 14,
    "title": "WWI, Home Rule, Lucknow Pact & Rise of Gandhi (1914–1918)",
    "summary": "Detailed study of the Home Rule League Movement (1916 — Tilak & Annie Besant), Lucknow Pact (1916), M.K. Gandhi's early life & South Africa phase (1869–1915), and his first three Indian satyagrahas — Champaran (1917), Ahmedabad Mill Strike (1918), and Kheda (1918).",
    "readTimeMinutes": 17,
    "sortOrder": 140,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <h2 class=\"hand-sec\">1. Home Rule League Movement (1916)</h2>\n      <div class=\"hand-float-pair\"><div class=\"hand-mini-fig\"><img src=\"/learn/history-leaders/annie-besant.jpg\" alt=\"Annie Besant\" loading=\"lazy\" /><div class=\"hand-mini-cap\">Annie Besant</div></div><div class=\"hand-mini-fig\"><img src=\"/learn/history-leaders/bal-gangadhar-tilak.jpg\" alt=\"B. G. Tilak\" loading=\"lazy\" /><div class=\"hand-mini-cap\">B. G. Tilak</div></div></div>\n\n  <h3 class=\"hand-sub\">1.1 Background, Inspiration &amp; Core Demands</h3>\n  <ul class=\"hand-list hand-arrow\">\n    <li><strong>Response to World War I (1914–1918):</strong> Wartime inflation, heavy taxation, forced recruitment, and unfulfilled British promises of reform fuelled intense nationalist impatience.</li>\n    <li><strong>Irish Inspiration:</strong> Modelled on the <strong>Irish Home Rule Movement</strong> — introduced and popularised in India by Irish-born Theosophist <strong>Annie Besant</strong> (through her papers <em>Commonweal</em> &amp; <em>New India</em>, 1914).</li>\n    <li><strong>Political Catalysts:</strong> <strong>B. G. Tilak's release from Mandalay Jail (June 1914)</strong> after 6 years; disillusionment with the <strong>Morley–Minto Reforms (1909)</strong>; and the political vacuum left after the 1907 Surat Split.</li>\n    <li><strong>Three Core Demands:</strong>\n      <ul>\n        <li><strong>Self-Government (Swaraj) within the British Empire</strong> — on the lines of Canada and Australia (<em>not</em> complete independence / <em>Purna Swaraj</em>, which came later at Lahore 1929)</li>\n        <li><strong>Formation of linguistic-based states</strong> — reorganising provinces along language lines for democratic administration</li>\n        <li><strong>Education in vernacular languages</strong> — promoting regional mother tongues alongside modern education</li>\n      </ul>\n    </li>\n    <li><strong>Method:</strong> Strictly constitutional, peaceful political education — public lectures, pamphlets, reading rooms, study circles, and town-to-village campaigning.</li>\n  </ul>\n\n  <div style=\"margin:0.65rem 0 0.9rem;border:1px solid #e5e7eb;border-radius:2px;background:#ffffff;padding:0.85rem 1rem;\">\n    <div style=\"text-align:center;\">\n      <span style=\"display:inline-block;border:1px solid #cbd5e1;background:#ffffff;color:#111827;font-weight:700;font-size:12.5px;letter-spacing:0.02em;padding:4px 14px;border-radius:2px;\">Home Rule League Movement (1916) &middot; Two Non-Overlapping Branches</span>\n    </div>\n    <div style=\"display:flex;justify-content:center;height:14px;\">\n      <div style=\"width:50%;border-right:1px solid #94a3b8;border-bottom:1px solid #94a3b8;\"></div>\n      <div style=\"width:50%;border-bottom:1px solid #94a3b8;\"></div>\n    </div>\n    <div style=\"display:grid;grid-template-columns:1fr 1fr;gap:0.75rem;margin-top:0.55rem;\">\n      <div style=\"border:1px solid #e5e7eb;background:#ffffff;border-radius:2px;padding:0.6rem 0.75rem;font-size:12.5px;line-height:1.5;color:#1f2937;\">\n        <div style=\"font-weight:700;color:#b91c1c;margin-bottom:3px;\">01 &middot; Bal Gangadhar Tilak &mdash; Poona</div>\n        <div><strong>Launched:</strong> April 1916 (at Belgaum)</div>\n        <div><strong>Reach:</strong> Maharashtra (excl. Bombay city), Karnataka, CP &amp; Berar &middot; <strong>6 branches</strong></div>\n        <div style=\"margin-top:3px;font-size:11.5px;color:#475569;\"><em>Papers: Maharatta (Eng) &amp; Kesari (Marathi)</em></div>\n      </div>\n      <div style=\"border:1px solid #e5e7eb;background:#ffffff;border-radius:2px;padding:0.6rem 0.75rem;font-size:12.5px;line-height:1.5;color:#1f2937;\">\n        <div style=\"font-weight:700;color:#1e3a8a;margin-bottom:3px;\">02 &middot; Annie Besant &mdash; Adyar, Madras</div>\n        <div><strong>Launched:</strong> September 1916 (Adyar)</div>\n        <div><strong>Reach:</strong> Rest of India (incl. Bombay city) &middot; <strong>~200 branches</strong></div>\n        <div style=\"margin-top:3px;font-size:11.5px;color:#475569;\"><em>Papers: New India &amp; Commonweal</em></div>\n      </div>\n    </div>\n    <div style=\"margin-top:0.55rem;padding-top:0.45rem;border-top:1px solid #e5e7eb;text-align:center;font-size:11.5px;color:#475569;\">\n      <strong>Overseas Wing:</strong> Indian Home Rule League of America (New York, Oct 1917; often listed 1916/17) &mdash; founded by <strong>Lala Lajpat Rai</strong> (journal: <em>Young India</em>)\n    </div>\n  </div>\n\n  <h3 class=\"hand-sub\">1.2 Tilak's League vs. Annie Besant's League — Detailed Comparison</h3>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Feature</th>\n        <th>Tilak's League (April 1916)</th>\n        <th>Annie Besant's League (Sept 1916)</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>HQ &amp; Launch</strong></td><td><strong>Poona</strong> (launched at <strong>Belgaum</strong>, Bombay Provincial Conference)</td><td><strong>Adyar, Madras</strong> (built on Theosophical Society network)</td></tr>\n      <tr><td><strong>Office-Bearers</strong></td><td>President: <strong>Joseph Baptista</strong> &middot; Secy: <strong>N. C. Kelkar</strong> &middot; Key allies: <em>G. S. Khaparde, B. S. Moonje</em></td><td>Organising Secy: <strong>George Arundale</strong> &middot; Key aides: <em>B. P. Wadia, C. P. Ramaswami Aiyar</em></td></tr>\n      <tr><td><strong>Area / Jurisdiction</strong></td><td>Maharashtra (excl. Bombay city), Karnataka, Central Provinces &amp; Berar</td><td>Rest of India (including Bombay city)</td></tr>\n      <tr><td><strong>Organisation</strong></td><td><strong>6 branches</strong> — compact, tightly coordinated, strong Marathi/Kannada base</td><td><strong>~200 branches</strong> — wider all-India spread, loosely organised</td></tr>\n      <tr><td><strong>Newspapers</strong></td><td><em>Maharatta</em> (English) &amp; <em>Kesari</em> (Marathi)</td><td><em>New India</em> (daily) &amp; <em>Commonweal</em> (weekly)</td></tr>\n      <tr><td><strong>Slogan / Key Fact</strong></td><td><mark>&ldquo;Swaraj is my birthright and I shall have it!&rdquo;</mark></td><td>Became <strong>1st woman INC President</strong> (Calcutta, 1917)</td></tr>\n    </tbody>\n  </table>\n  <p class=\"hand-note\"><strong>Why two separate leagues?</strong> As Tilak explained, some supporters of Besant disliked him and some of his supporters disliked Besant — working in non-overlapping regions prevented friction and doubled national reach.</p>\n\n  <div class=\"hand-row\">\n    <div>\n      <h3 class=\"hand-sub\">1.3 Participation, Repression &amp; Decline (1916–1920)</h3>\n      <ul class=\"hand-list\">\n        <li><strong>Notable Leaders Who Joined:</strong> Motilal Nehru, <strong>Jawaharlal Nehru</strong>, <strong>M. A. Jinnah</strong> (led Bombay branch), Chittaranjan Das, Bhulabhai Desai, Tej Bahadur Sapru, and Madan Mohan Malaviya.</li>\n        <li><strong>Who Stayed Out:</strong> Anglo-Indians, most Muslims initially (prior to the Lucknow Pact), non-Brahmins in South India (viewing it as Brahmin-dominated), and initially the <em>Servants of India Society</em> (though they distributed its pamphlets).</li>\n        <li><strong>Repression &amp; Protest (1916–1917):</strong> Tilak was barred from Punjab &amp; Delhi and defended in a security case by <strong>M. A. Jinnah</strong> (acquitted Nov 1916). When Madras Govt arrested <strong>Annie Besant, B. P. Wadia &amp; George Arundale (June 1917)</strong>, <strong>Sir S. Subramania Iyer renounced his Knighthood</strong>; Besant was freed in Sept 1917.</li>\n        <li><strong>Montagu Declaration (20 Aug 1917):</strong> Secretary of State Edwin Montagu promised <em>progressive realisation of responsible government</em>, easing Moderate urgency.</li>\n        <li><strong>Decline &amp; Merger:</strong> In <strong>Sept 1918</strong>, Tilak sailed to England for a defamation case against <strong>Valentine Chirol</strong> (who called him <em>&ldquo;Father of Indian Unrest&rdquo;</em> in <em>Indian Unrest</em>). Differences over the 1918 Montagu–Chelmsford Reforms weakened both wings. In <strong>1920</strong>, <strong>Mahatma Gandhi</strong> became President of the League, renamed it <mark class=\"hand-green\">Swarajya Sabha</mark> (Oct 1920), and folded its cadre into the Congress.</li>\n      </ul>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">Exam Significance</span>\n      <strong>1.</strong> Shifted politics from elite petitions to <em>year-round mass education</em>.<br />\n      <strong>2.</strong> Paved the way for <em>Lucknow Pact (1916)</em> &amp; <em>Montagu Declaration (1917)</em>.<br />\n      <strong>3.</strong> Built nationwide branches later used by Gandhi's <em>Non-Cooperation (1920)</em>.\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">2. Lucknow Pact (December 1916)</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>INC President:</strong> <mark>Ambica Charan Mazumdar</mark></li>\n        <li><strong>Three Historic Outcomes:</strong>\n          <ul>\n            <li><strong>Extremists &amp; Moderates reunited</strong> (ending the 1907 Surat Split)</li>\n            <li><strong>Hindu–Muslim unity</strong> (joint INC &amp; Muslim League pact)</li>\n            <li><strong>Congress accepted Separate Electorates</strong> for Muslims + fixed minority weightage</li>\n          </ul>\n        </li>\n        <li>Sarojini Naidu hailed <strong>M. A. Jinnah</strong> as <em>&ldquo;Ambassador of Hindu–Muslim Unity&rdquo;</em></li>\n      </ul>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">Gandhian Phase Starts</span>\n      <strong>9 January 1915:</strong><br />\n      Gandhi returned from South Africa &rarr; celebrated as <em>Pravasi Bharatiya Divas</em>.<br />\n      <strong>Political Guru:</strong> G. K. Gokhale\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">3. M. K. Gandhi — Early Life &amp; South Africa Phase (1869–1915)</h2>\n\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Milestone</th>\n        <th>Key Details</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Birth</strong></td><td><strong>2 October 1869</strong> &mdash; <strong>Porbandar</strong>, Kathiawar, Gujarat</td></tr>\n      <tr><td><strong>Education</strong></td><td>Went to <strong>England (1888)</strong> to study <strong>Law</strong>; returned to India in <strong>1891</strong> (3 years)</td></tr>\n      <tr><td><strong>South Africa Departure</strong></td><td><strong>1893</strong> (for <strong>Dada Abdullah &amp; Co.</strong>) &rarr; travelled to <strong>Natal, South Africa</strong> <em>(Note: some exam notes misprint 1898; the historical year is 1893)</em></td></tr>\n      <tr><td><strong>Turning Point Incident</strong></td><td>Faced <strong>racial discrimination</strong> (thrown off a train at Pietermaritzburg despite holding a first-class ticket) &rarr; committed himself to fighting for <strong>Indian workers&apos; rights</strong></td></tr>\n      <tr><td><strong>Major Activities in South Africa</strong></td><td>1. Newspaper: <em><strong>Indian Opinion</strong></em> (started 1903)<br />2. <strong>Tolstoy Farm (1910)</strong> &mdash; co-founded with German architect <strong>Hermann Kallenbach</strong><br />3. <strong>Volunteer Ambulance Corps</strong> (Natal Indian Ambulance Corps, during the Boer War)</td></tr>\n      <tr><td><strong>Return to India</strong></td><td>Left South Africa in <strong>1914</strong> &rarr; arrived at Apollo Bunder, Bombay on <strong>9 January 1915</strong></td></tr>\n      <tr><td><strong>Pravasi Bharatiya Divas</strong></td><td>Observed every <strong>9 January</strong> since <strong>2003</strong> (started under PM <strong>Atal Bihari Vajpayee</strong>) to honour Gandhi&apos;s return and the Indian diaspora</td></tr>\n    </tbody>\n  </table>\n\n  <h2 class=\"hand-sec\">4. Initial Movements of Gandhiji — Early Satyagrahas (1917–1918)</h2>\n\n  [[visual:history-gandhi-early-satyagrahas]]\n\n  <div class=\"hand-row\" style=\"align-items:start;\">\n    <div>\n      <h3 class=\"hand-sub\">4.1 Champaran Satyagraha (1917, Bihar)</h3>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Nature:</strong> Gandhi&apos;s <mark>FIRST Civil Disobedience Movement</mark> in India</li>\n        <li><strong>Invitation:</strong> Local indigo peasant <strong>Raj Kumar Shukla</strong> invited Gandhiji during the 1916 Lucknow session to visit <strong>Champaran, Bihar</strong></li>\n        <li><strong>Cause &mdash; Tinkathiya System:</strong> European / British planters forced farmers to cultivate <strong>indigo on 3/20th</strong> of their landholding</li>\n        <li><strong>Economic Context:</strong> Natural indigo was being replaced by cheaper <strong>synthetic (chemical) dyes</strong>, yet planters still forced unfair contracts &amp; dues upon peasants</li>\n        <li><strong>Allies:</strong> Rajendra Prasad, J. B. Kripalani, Mahadev Desai, Mazharul Haque, Narhari Parikh</li>\n        <li><strong>Outcome:</strong> <mark class=\"hand-green\">Tinkathiya system abolished</mark> &amp; farmers awarded <strong>25% compensation / refund</strong> of illegal exactions</li>\n      </ul>\n\n      <h3 class=\"hand-sub\">4.2 Ahmedabad Mill Strike (March 1918, Gujarat)</h3>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Nature:</strong> Gandhi&apos;s <mark class=\"hand-pink\">FIRST Hunger Strike</mark> (<strong>fast unto death</strong>) in India</li>\n        <li><strong>Cause:</strong> Dispute between cotton mill owners and workers over the <strong>Plague Bonus</strong> (paid during the plague epidemic)</li>\n        <li><strong>Wage / Bonus Gap:</strong> Workers demanded a <strong>35% bonus</strong> (raising index <strong>100 &rarr; 135</strong>), whereas mill owners offered only <strong>20%</strong> (<strong>100 &rarr; 120</strong>)</li>\n        <li><strong>Method &amp; Ally:</strong> Non-violent strike &amp; Gandhi&apos;s fast unto death; supported by <em>Anasuya Sarabhai</em></li>\n        <li><strong>Outcome:</strong> Arbitration awarded the full <strong>35% bonus</strong> to the workers</li>\n      </ul>\n\n      <h3 class=\"hand-sub\">4.3 Kheda Satyagraha (1918, Gujarat)</h3>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Nature:</strong> Gandhi&apos;s <mark class=\"hand-green\">FIRST Non-Cooperation Movement</mark> in India</li>\n        <li><strong>Cause:</strong> Severe <strong>drought &amp; crop failure (1918)</strong> in Kheda district, Gujarat, yet the British insisted on collecting full land revenue</li>\n        <li><strong>Revenue Code Rule:</strong> Under the Revenue Code, if actual harvest fell below <strong>1/4 (less than 25%)</strong> of normal yield (for example, under 10 kg out of a normal 40 kg), farmers were entitled to <strong>tax remission</strong></li>\n        <li><strong>Key Leaders &amp; Followers:</strong> <strong>Sardar Vallabhbhai Patel</strong>, <strong>Mohanlal Pandya</strong>, <strong>Ravi Shankar Vyas</strong>, and <em>Indulal Yagnik</em></li>\n        <li><strong>Outcome:</strong> Revenue collection suspended/remitted for poor peasants unable to pay</li>\n      </ul>\n    </div>\n    <div style=\"display:flex;flex-wrap:wrap;gap:8px;align-items:stretch;border:1px solid #cbd5e1;border-radius:4px;background:#ffffff;padding:8px;\">\n      <figure style=\"margin:0;width:96px;text-align:center;\">\n        <img src=\"/learn/history-leaders/mahatma-gandhi.jpg\" alt=\"Mahatma Gandhi\" loading=\"lazy\" style=\"display:block;width:96px;height:112px;object-fit:cover;object-position:top center;border-radius:3px;border:1px solid #e2e8f0;\" />\n        <figcaption style=\"margin-top:3px;font-family:var(--font-inter),sans-serif;font-size:10px;font-weight:600;line-height:1.2;color:#1e3a8a;\">Mahatma Gandhi<span style=\"display:block;font-weight:400;font-size:9px;color:#64748b;\">Champaran, 1917</span></figcaption>\n      </figure>\n      <figure style=\"margin:0;flex:1;min-width:165px;text-align:center;\">\n        <img src=\"/learn/history-places/sabarmati-ashram.jpg\" alt=\"Sabarmati Ashram\" loading=\"lazy\" style=\"display:block;width:100%;height:112px;object-fit:cover;object-position:center;border-radius:3px;border:1px solid #e2e8f0;\" />\n        <figcaption style=\"margin-top:3px;font-family:var(--font-inter),sans-serif;font-size:10px;font-weight:600;line-height:1.2;color:#1e3a8a;\">Sabarmati Ashram <span style=\"font-weight:400;font-size:9px;color:#64748b;\">&mdash; Ahmedabad</span></figcaption>\n      </figure>\n    </div>\n  </div>\n\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>Home Rule (1916):</strong> Tilak (Poona) &amp; Besant (Madras)</div>\n      <div>&#x2713; <strong>Lucknow Pact (1916):</strong> Ambica Charan Mazumdar</div>\n      <div>&#x2713; <strong>Gandhi Birth / Law:</strong> 2 Oct 1869 (Porbandar) &middot; England 1888–91</div>\n      <div>&#x2713; <strong>South Africa (1893):</strong> Dada Abdullah &middot; <em>Indian Opinion</em> &middot; Tolstoy Farm (1910, Kallenbach)</div>\n      <div>&#x2713; <strong>9 Jan 1915:</strong> Return &rarr; Pravasi Bharatiya Divas (2003, Vajpayee)</div>\n      <div>&#x2713; <strong>Champaran (1917):</strong> 1st Civil Disobedience &middot; 3/20 Tinkathia &middot; Synthetic dyes &middot; 25% refund</div>\n      <div>&#x2713; <strong>Ahmedabad (Mar 1918):</strong> 1st Hunger Strike &middot; Plague bonus 35% vs 20% &rarr; 35% won</div>\n      <div>&#x2713; <strong>Kheda (1918):</strong> 1st Non-Cooperation &middot; &lt;1/4 yield remission &middot; Patel, Pandya, Vyas</div>\n    </div>\n  </div>\n\n  \n</div>",
    "keyTakeaways": [
      "Home Rule League Movement (1916) emerged as a response to World War I hardships and was modelled on the Irish Home Rule Movement (brought to India by Annie Besant).",
      "Core demands: self-government (Swaraj) within the British Empire via constitutional means, formation of linguistic-based states, and education in vernacular languages.",
      "Two non-overlapping Indian Leagues: B. G. Tilak's League (Poona/Belgaum, April 1916; 6 branches; Maharatta & Kesari) and Annie Besant's League (Adyar, Madras, Sept 1916; ~200 branches; New India & Commonweal); overseas Indian Home Rule League of America led by Lala Lajpat Rai (New York, 1917).",
      "After Besant's arrest (June 1917), Sir S. Subramania Iyer renounced his Knighthood; the Montagu Declaration (20 Aug 1917), Tilak's 1918 libel suit against Valentine Chirol, and Gandhi renaming the League 'Swarajya Sabha' (1920) marked its transition into mass Gandhian politics.",
      "Lucknow Pact (Dec 1916; INC President: Ambica Charan Mazumdar) achieved Moderate–Extremist reunion, Hindu–Muslim unity (INC–Muslim League pact), and Congress acceptance of Separate Electorates.",
      "M.K. Gandhi: born 2 Oct 1869 (Porbandar, Kathiawar, Gujarat); studied Law in England (1888–91); went to Natal, South Africa in 1893 for Dada Abdullah & Co.; launched Indian Opinion (1903), Tolstoy Farm (1910, with Hermann Kallenbach) & Volunteer Ambulance Corps; returned 9 Jan 1915 (Pravasi Bharatiya Divas, started 2003 under Atal Bihari Vajpayee).",
      "C–A–K Trick: Champaran 1917 (1st Civil Disobedience, Tinkathia 3/20 indigo, replaced by synthetic dyes, 25% refund), Ahmedabad Mill Strike Mar 1918 (1st Hunger Strike, plague bonus 35% vs 20% offered → 35% won), Kheda 1918 (1st Non-Cooperation, drought <1/4 yield remission, Sardar Patel, Mohanlal Pandya & Ravi Shankar Vyas)."
    ],
    "quiz": [
      {
        "question": "Who founded the first Home Rule League in India in April 1916?",
        "options": [
          "C. Rajagopalachari",
          "Subhas Chandra Bose",
          "Mahatma Gandhi",
          "Bal Gangadhar Tilak"
        ],
        "correctIndex": 3,
        "explanation": "B. G. Tilak launched his Home Rule League in April 1916 at Belgaum; Annie Besant launched hers in September 1916 at Madras.",
        "examTag": "DSSSB Court Attendant 2026",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/who-founded-the-home-rule-league-in-1916-in-india--6a5f9239e1d9c032fdff30ed"
      },
      {
        "question": "The Lucknow Pact of 1916 was a landmark political agreement between which two organisations?",
        "options": [
          "All-India Muslim League and British Government",
          "INC and Hindu Mahasabha",
          "INC and Home Rule League",
          "Indian National Congress and All-India Muslim League"
        ],
        "correctIndex": 3,
        "explanation": "At Lucknow (Dec 1916), INC accepted separate electorates while uniting with the Muslim League to demand self-government.",
        "examTag": "UPSSSC PET 2026",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/the-lucknow-pact-of-1916-was-a-landmark-political--6addf09e11ba344e1a3997fd"
      },
      {
        "question": "What did the Champaran movement (1917) protest against?",
        "options": [
          "Financial atrocities by British govt",
          "Forced cultivation of indigo",
          "Rowlatt Act, 1919",
          "Extra taxation by landlords"
        ],
        "correctIndex": 1,
        "explanation": "Champaran protested the oppressive Tinkathia system forcing farmers to grow indigo on 3/20th of their land.",
        "examTag": "RRB NTPC CBT-I 2021",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/what-did-the-champaran-movement-protest-against--6279e1b97d3aebd5af5f7dc2"
      },
      {
        "question": "Under the leadership of which leaders was the Kheda Peasant Movement (1918) headed?",
        "options": [
          "Gandhiji and Vallabhbhai Patel",
          "Vallabhbhai Patel and Vasudev Balwant Phadke",
          "Gandhiji and Vijay Singh Pathik",
          "Sitaram Das and Vijay Singh Pathik"
        ],
        "correctIndex": 0,
        "explanation": "Kheda Satyagraha (1918, Gujarat) was led by Mahatma Gandhi with Sardar Vallabhbhai Patel emerging as his key lieutenant.",
        "examTag": "Rajasthan CET 2023",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/under-the-leadership-of-which-leaders-was-the-khed--63bbe706f1431ede53b1ebe0"
      },
      {
        "question": "Who presided over the historic 1916 Lucknow Session of the Indian National Congress?",
        "options": [
          "Annie Besant",
          "Ambica Charan Mazumdar",
          "Bal Gangadhar Tilak",
          "Dadabhai Naoroji"
        ],
        "correctIndex": 1,
        "explanation": "A. C. Mazumdar presided over the 1916 Lucknow Session witnessing Moderate–Extremist reunion and the Lucknow Pact.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who persuaded Mahatma Gandhi to visit Champaran (Bihar) in 1917?",
        "options": [
          "Dr. Rajendra Prasad",
          "Rajkumar Shukla",
          "J. B. Kripalani",
          "Anugrah Narayan Sinha"
        ],
        "correctIndex": 1,
        "explanation": "Local indigo peasant Rajkumar Shukla invited Gandhi during the 1916 Lucknow Congress session.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which struggle marked Mahatma Gandhi's FIRST Hunger Strike in India?",
        "options": [
          "Champaran (1917)",
          "Ahmedabad Mill Strike (1918)",
          "Kheda Satyagraha (1918)",
          "Rowlatt Satyagraha (1919)"
        ],
        "correctIndex": 1,
        "explanation": "Champaran = 1st Civil Disobedience; Ahmedabad = 1st Hunger Strike; Kheda = 1st Non-Cooperation.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which two newspapers were launched by Annie Besant to promote the Home Rule movement?",
        "options": [
          "Kesari & Maratha",
          "New India & Commonweal",
          "Young India & Harijan",
          "Al-Hilal & Comrade"
        ],
        "correctIndex": 1,
        "explanation": "Annie Besant edited 'New India' and 'Commonweal'; Tilak published 'Kesari' and 'Maratha'.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "On which date did Mahatma Gandhi return to India from South Africa (observed as Pravasi Bharatiya Divas)?",
        "options": [
          "2 October 1914",
          "9 January 1915",
          "13 April 1915",
          "15 August 1916"
        ],
        "correctIndex": 1,
        "explanation": "Gandhi arrived at Apollo Bunder, Bombay on 9 January 1915.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who was the political guru of Mahatma Gandhi who advised him to travel India for a year first?",
        "options": [
          "Dadabhai Naoroji",
          "Bal Gangadhar Tilak",
          "Gopal Krishna Gokhale",
          "M. G. Ranade"
        ],
        "correctIndex": 2,
        "explanation": "Moderate leader Gopal Krishna Gokhale was Gandhi's political mentor.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who hailed Muhammad Ali Jinnah as the 'Ambassador of Hindu–Muslim Unity' after the 1916 Lucknow Pact?",
        "options": [
          "Annie Besant",
          "Sarojini Naidu",
          "Mahatma Gandhi",
          "Motilal Nehru"
        ],
        "correctIndex": 1,
        "explanation": "Sarojini Naidu coined that title praising Jinnah's role in forging the Lucknow Pact.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which slogan did Bal Gangadhar Tilak popularise during the Home Rule League movement?",
        "options": [
          "Do or Die",
          "Swaraj is my birthright and I shall have it",
          "Inquilab Zindabad",
          "Delhi Chalo"
        ],
        "correctIndex": 1,
        "explanation": "Tilak declared 'Swaraj is my birthright and I shall have it' during the Home Rule agitation.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which of the following was NOT a core demand of the Home Rule League Movement (1916)?",
        "options": [
          "Self-government within the British Empire",
          "Formation of linguistic-based states",
          "Education in vernacular languages",
          "Immediate complete independence (Purna Swaraj)"
        ],
        "correctIndex": 3,
        "explanation": "The Home Rule League demanded self-government (Swaraj) within the British Empire, linguistic states, and vernacular education — Purna Swaraj was demanded later at the 1929 Lahore Session.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who served as the Organising Secretary of Annie Besant's All-India Home Rule League founded at Adyar, Madras (1916)?",
        "options": [
          "Joseph Baptista",
          "George Arundale",
          "N. C. Kelkar",
          "G. S. Khaparde"
        ],
        "correctIndex": 1,
        "explanation": "George Arundale was the Organising Secretary of Besant's League (with B. P. Wadia and C. P. Ramaswami Aiyar). Joseph Baptista (President) and N. C. Kelkar (Secretary) served in Tilak's League.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who renounced his Knighthood in protest against the arrest of Annie Besant and her associates in June 1917?",
        "options": [
          "Rabindranath Tagore",
          "Sir S. Subramania Iyer",
          "Tej Bahadur Sapru",
          "C. Sankaran Nair"
        ],
        "correctIndex": 1,
        "explanation": "Sir S. Subramania Iyer renounced his Knighthood after Besant's internment in June 1917. Tagore renounced his Knighthood later after Jallianwala Bagh (1919).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who co-founded Tolstoy Farm with Mahatma Gandhi in South Africa in 1910?",
        "options": [
          "Gopal Krishna Gokhale",
          "Hermann Kallenbach",
          "Dada Abdullah",
          "C. F. Andrews"
        ],
        "correctIndex": 1,
        "explanation": "Gandhi established Tolstoy Farm in Transvaal (1910) with his close associate and German architect Hermann Kallenbach.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "In which year was Pravasi Bharatiya Divas (9 January) first celebrated, and under which Prime Minister?",
        "options": [
          "2001, Manmohan Singh",
          "2003, Atal Bihari Vajpayee",
          "2005, Atal Bihari Vajpayee",
          "2010, Manmohan Singh"
        ],
        "correctIndex": 1,
        "explanation": "Pravasi Bharatiya Divas was instituted in 2003 under PM Atal Bihari Vajpayee to mark Gandhi's return to India on 9 January 1915.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which industrial development undermined natural indigo demand during the Champaran crisis (1917)?",
        "options": [
          "Power looms",
          "Synthetic chemical dyes",
          "Plastic fibres",
          "Steam navigation"
        ],
        "correctIndex": 1,
        "explanation": "Cheaper synthetic dyes replaced natural indigo, aggravating the hardships of farmers bound under the 3/20 Tinkathia system.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Under the Revenue Code invoked during the Kheda Satyagraha (1918), farmers qualified for tax remission when crop yield fell below what fraction of normal output?",
        "options": [
          "1/2 (50%)",
          "1/3 (33%)",
          "1/4 (25%)",
          "1/5 (20%)"
        ],
        "correctIndex": 2,
        "explanation": "Under the Revenue Code, if actual harvest was less than one-fourth (25%) of the normal yield, farmers were entitled to revenue remission.",
        "examTag": "Practice MCQ",
        "isPyq": false
      }
    ]
  },
  {
    "id": "ch-history-14",
    "moduleId": "mod-modern-history",
    "slug": "montagu-chelmsford-reforms-rowlatt-and-jallianwala-1919",
    "chapterNumber": 15,
    "title": "Montagu–Chelmsford Reforms, Rowlatt & Jallianwala (1919)",
    "summary": "The turbulent year 1919: Montagu Declaration (1917), the Black Rowlatt Act (no vakil, no daleel, no appeal), Jallianwala Bagh massacre (13 April 1919), Hunter Committee, and Dyarchy under the Government of India Act 1919.",
    "readTimeMinutes": 11,
    "sortOrder": 150,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">1. Rowlatt Act &amp; Rowlatt Satyagraha (March–April 1919)</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>Passed by:</strong> <strong>Imperial Legislative Council, Delhi (March 1919)</strong>; official name: <em>Anarchical and Revolutionary Crimes Act, 1919</em> (based on the Sedition Committee chaired by Sir Sidney Rowlatt)</li>\n        <li><strong>Legal Basis:</strong> Peacetime <strong>extension of the Defence of India Act, 1915</strong> (wartime emergency powers kept alive after WWI)</li>\n        <li><strong>Sweeping Police Powers:</strong> Police empowered to arrest &amp; search <strong>without warrant</strong>; any suspicious person, group, or nationalist could be <mark class=\"hand-pink\">jailed without trial for up to 2 years</mark> (<em>habeas corpus</em> suspended)</li>\n        <li><strong>Known as:</strong> <strong>&ldquo;Black Act&rdquo; / Draconian Act</strong> &mdash; summed up as <em>&ldquo;No Appeal, No Dalil, No Petition&rdquo;</em> (<em>&ldquo;Na Vakil, Na Daleel, Na Appeal&rdquo;</em>)</li>\n        <li><strong>Indian Opposition:</strong> Passed despite <strong>unanimous opposition</strong> by every elected Indian member (M. A. Jinnah, Malaviya &amp; Mazharul Haque resigned)</li>\n        <li><strong>Nationwide Protest:</strong> Gandhiji launched the <strong>Rowlatt Satyagraha (6 April 1919)</strong>; massive protests &amp; arrests broke out across India</li>\n      </ul>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">Key Protest Resignations</span>\n      <b>Knighthood:</b> Rabindranath Tagore (May 1919)<br />\n      <b>Viceroy&apos;s Council:</b> C. Sankaran Nair<br />\n      <b>Kaiser-i-Hind:</b> Mahatma Gandhi (later, 1920)<br />\n      <em>(Earlier, 1917 Home Rule: S. Subramania Iyer returned Knighthood)</em>\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">2. Jallianwala Bagh Massacre (13 April 1919)</h2>\n      <figure class=\"hand-float-place\"><img src=\"/learn/history-places/jallianwala-bagh.jpg\" alt=\"Jallianwala Bagh\" loading=\"lazy\" /><figcaption>Jallianwala Bagh <span>&mdash; 13 April 1919</span></figcaption></figure>\n\n      <ul class=\"hand-list\">\n        <li><strong>Punjab Context:</strong> Punjab saw intense support for the Rowlatt protest; the administration imposed a <strong>ban on public meetings</strong> and restricted political leaders</li>\n        <li><strong>Venue &amp; Day:</strong> Amritsar, Punjab &mdash; <strong>Baisakhi day (13 April 1919)</strong>; local residents &amp; festival-goers gathered peacefully in the enclosed garden</li>\n        <li><strong>Immediate Trigger:</strong> Protest against the Rowlatt Act &amp; the arrest/deportation of <mark>Dr. Saifuddin Kitchlew &amp; Dr. Satyapal</mark></li>\n        <li><strong>Military Action:</strong> <strong>Brigadier-General Reginald Dyer</strong> blocked the lone narrow exit point &amp; ordered troops to open fire without warning</li>\n        <li><strong>Official Inquiry:</strong> <mark class=\"hand-blue\">Hunter Committee</mark> (Disorders Inquiry Committee) censured Dyer lightly; Congress held its own inquiry (<em>Madan Mohan Malaviya</em>, Gandhi, Motilal Nehru)</li>\n      </ul>\n\n      <table class=\"hand-table\" style=\"margin-top:0.6rem;\">\n        <thead>\n          <tr>\n            <th>Source</th>\n            <th>Killed</th>\n            <th>Injured</th>\n          </tr>\n        </thead>\n        <tbody>\n          <tr><td><strong>Indian Sources</strong></td><td><strong>~1,000</strong></td><td><strong>~2,000</strong></td></tr>\n          <tr><td><strong>British Official Report</strong></td><td>379</td><td>1,100</td></tr>\n        </tbody>\n      </table>\n\n      <h3 class=\"hand-sub\">2.1 Reactions &amp; Aftermath</h3>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Nationwide &amp; London Reaction:</strong> Sparked intense nationwide protests against both the Rowlatt Act and the massacre; even in <strong>London</strong>, the Act and firing drew strong parliamentary &amp; public criticism</li>\n        <li><strong>Return of Honours:</strong> <strong>Rabindranath Tagore</strong> returned his <strong>Knighthood</strong> (May 1919); <strong>Mahatma Gandhi</strong> later returned the <strong>Kaiser-i-Hind</strong> medal (1920, during Khilafat/NCM); <strong>C. Sankaran Nair</strong> resigned from the Viceroy&apos;s Executive Council</li>\n        <li><strong>Dyer vs O&apos;Dwyer (Key Distinction):</strong> <strong>Brigadier-General Reginald Dyer</strong> was the military officer who ordered the firing; <strong>Sir Michael O&apos;Dwyer</strong> was the <strong>Lt. Governor of Punjab</strong> who backed Martial Law, supported Dyer&apos;s action &amp; defended the Rowlatt Act</li>\n        <li><strong>Avenger (1940):</strong> <strong>Udham Singh</strong> travelled to London and shot <strong>Sir Michael O&apos;Dwyer</strong> dead at Caxton Hall in <strong>1940</strong></li>\n      </ul>\n    </div>\n    <div class=\"hand-oval\">\n      <strong>Montagu Declaration</strong>\n      <em>20 August 1917</em><br />\n      First promise of gradual development of <strong>&ldquo;responsible government&rdquo;</strong> in India.\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">3. Hunter Commission (1919–1920)</h2>\n  <ul class=\"hand-list hand-check\">\n    <li><strong>Official Name:</strong> <em>Disorders Inquiry Committee</em>, chaired by <strong>Lord William Hunter</strong> (included 3 Indian members)</li>\n    <li><strong>Findings:</strong> Mildly censured General Dyer for an &ldquo;error of judgment&rdquo; but took no severe criminal action; British House of Lords even praised Dyer</li>\n    <li><strong>Congress Counter-Inquiry:</strong> Headed by <strong>Madan Mohan Malaviya</strong> (with Motilal Nehru &amp; C. R. Das) — condemned the massacre as a deliberate atrocity</li>\n  </ul>\n\n  <h2 class=\"hand-sec\">4. Montagu–Chelmsford Reforms (GoI Act, 1919)</h2>\n  <ul class=\"hand-list hand-arrow\" style=\"margin-bottom:0.5rem;\">\n    <li><strong>Key Leaders &amp; Sequence:</strong> Viceroy <strong>Lord Chelmsford</strong> &amp; Secretary of State <strong>Edwin Montagu</strong> (1917 India visit &rarr; 1918 Report ready &rarr; <strong>Government of India Act, 1919</strong>)</li>\n    <li><strong>Highlights &amp; Merits:</strong> Declared India an integral part of the British Empire; promised <strong>responsible government</strong> &amp; decentralisation; partial responsibility in provinces; <strong>end of autocracy (despotism)</strong>; granted <strong>Indian women voting rights</strong> (enabling provinces to enfranchise women) &amp; widened Indian participation in elections</li>\n    <li><strong>Key Contrast:</strong> <strong>1919 Act = Dyarchy in Provinces</strong> vs <strong>1935 Act = Dyarchy at the Centre</strong></li>\n  </ul>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Feature</th>\n        <th>Provisions under GoI Act, 1919</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Provincial Dyarchy</strong></td><td><mark>Transferred</mark> (education, health — responsible Ministers) vs <mark class=\"hand-pink\">Reserved</mark> (police, finance, law — Governor &amp; Exec. Council)</td></tr>\n      <tr><td><strong>Central Bicameralism</strong></td><td>1st time: <strong>Council of State</strong> (Upper) + <strong>Central Legislative Assembly</strong> (Lower) &amp; direct elections</td></tr>\n      <tr><td><strong>Communal Electorates</strong></td><td>Extended beyond Muslims to <strong>Sikhs, Indian Christians, Anglo-Indians &amp; Europeans</strong></td></tr>\n      <tr><td><strong>Budget &amp; PSC</strong></td><td>Separated provincial budgets from central budget; provided for <strong>Central PSC (set up 1926)</strong> &amp; High Commissioner in London</td></tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">5. Lord Chelmsford (1916–1921) — Key Events</h2>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Major Events:</strong> Home Rule Movement &amp; Lucknow Pact (1916) · <strong>August / Montagu Declaration (1917)</strong> · Sabarmati Ashram &rarr; Champaran, Ahmedabad &amp; Kheda (1917–18) · <strong>Rowlatt Act &amp; Jallianwala Bagh (1919)</strong> · <strong>GoI Act 1919</strong> · <strong>Khilafat &amp; Non-Cooperation launch (1920)</strong> · <strong>Death of B. G. Tilak (1 Aug 1920)</strong></li>\n        <li><strong>Other Milestones:</strong> <strong>Women&apos;s University, Poona (SNDT, 1916 — D. K. Karve)</strong> · <strong>Saddler University Commission (1917)</strong> · <strong>S. P. Sinha</strong> appointed 1st Indian Governor (Bihar &amp; Orissa, 1920) · 3rd Anglo-Afghan War (1919, Treaty of Rawalpindi)</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval-blue\">\n      <strong>Viceroy Anchor: 1916–21</strong>\n      <div style=\"line-height:1.55;\">\n        <b>Lord Chelmsford</b> presided over the entire 1919 crisis — Rowlatt, Jallianwala, Hunter Comm. &amp; Dyarchy.\n      </div>\n    </div>\n  </div>\n\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>Rowlatt Act (1919):</strong> Ext. of Defence of India Act 1915 &middot; No warrant &middot; 2 yrs detention</div>\n      <div>&#x2713; <strong>13 Apr 1919:</strong> Jallianwala Bagh (Baisakhi) &middot; Kitchlew &amp; Satyapal</div>\n      <div>&#x2713; <strong>Casualties:</strong> ~1,000 killed (Indian) vs 379 killed (British)</div>\n      <div>&#x2713; <strong>Honours Returned:</strong> Tagore (Knighthood, 1919) &middot; Gandhi (Kaiser-i-Hind, 1920)</div>\n      <div>&#x2713; <strong>Dyer vs O&apos;Dwyer:</strong> Firing (Brig. Dyer) &middot; Lt. Gov (Michael O&apos;Dwyer &rarr; shot by Udham Singh, 1940)</div>\n      <div>&#x2713; <strong>GoI Act 1919:</strong> Provincial Dyarchy + Bicameralism &middot; Viceroy Chelmsford</div>\n    </div>\n  </div>\n\n  \n</div>",
    "keyTakeaways": [
      "The Rowlatt Act (March 1919 — 'Black / Draconian Act'), passed by the Imperial Legislative Council in Delhi as an extension of the Defence of India Act 1915, enabled police arrest without warrant and detention without trial for up to 2 years ('No Appeal, No Dalil, No Petition / Vakil').",
      "Jallianwala Bagh Massacre occurred on 13 April 1919 (Baisakhi) in Amritsar; Brig.-General Reginald Dyer blocked the exit and fired on crowds protesting arrests of Dr. Saifuddin Kitchlew & Dr. Satya Pal (~1,000 killed / 2,000 injured per Indian sources vs 379 killed / 1,100 injured per British official report).",
      "Reactions: Rabindranath Tagore renounced Knighthood (May 1919), C. Sankaran Nair resigned from Viceroy's Council, Gandhi returned Kaiser-i-Hind (1920); Punjab Lt. Governor Sir Michael O'Dwyer supported Dyer and was assassinated by Udham Singh in London (1940).",
      "GoI Act 1919 (Montagu–Chelmsford) introduced provincial Dyarchy (Transferred vs Reserved), central bicameralism, direct elections, and separate provincial budgets."
    ],
    "quiz": [
      {
        "question": "The Rowlatt Act (1919) aimed at:",
        "options": [
          "Compulsory economic support to war efforts",
          "Imprisonment without trial and summary procedures for trial",
          "Suppression of the Khilafat Movement",
          "Imposition of restrictions on press freedom only"
        ],
        "correctIndex": 1,
        "explanation": "Known as the 'Black Act', it permitted detention without trial for up to 2 years and suspended habeas corpus.",
        "examTag": "UPSC CSE Prelims 2012",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/the-rowlatt-act-aimed-at--601d580be0fd8a30b67fbc08"
      },
      {
        "question": "When did the Jallianwala Bagh massacre take place in Amritsar?",
        "options": [
          "April 13, 1919",
          "May 13, 1919",
          "May 15, 1919",
          "June 20, 1919"
        ],
        "correctIndex": 0,
        "explanation": "On Baisakhi day (13 April 1919), Brigadier-General Reginald Dyer ordered firing on the unarmed gathering.",
        "examTag": "Bihar STET 2025",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/when-did-the-jallianwala-bagh-massacre-take-place--6ab10e08c4138a2097fdec28"
      },
      {
        "question": "Which committee was formed by the British Government to investigate the Jallianwala Bagh massacre?",
        "options": [
          "Hunter Committee",
          "Montagu Committee",
          "Dyer Committee",
          "Chelmsford Committee"
        ],
        "correctIndex": 0,
        "explanation": "The Hunter Committee (Disorders Inquiry Committee) was set up in October 1919 to inquire into the Punjab disturbances.",
        "examTag": "Bihar STET 2025",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/which-committee-was-formed-by-the-government-to-in--6ab10de9d5728a0a4d8970d1"
      },
      {
        "question": "On learning about the Jallianwala Bagh massacre, ______ renounced his Knighthood in protest.",
        "options": [
          "Dadabhai Naoroji",
          "Badruddin Tyabji",
          "Rabindranath Tagore",
          "Surendranath Banerjea"
        ],
        "correctIndex": 2,
        "explanation": "Rabindranath Tagore returned his Knighthood in May 1919 in protest against the massacre.",
        "examTag": "SSC CHSL Tier-I 2023",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/on-learning-about-the-jallianwala-bagh-massacre-_--642d2dc7e50cb84c9f3c148b"
      },
      {
        "question": "Which two local leaders' arrests triggered the peaceful protest gathering at Jallianwala Bagh?",
        "options": [
          "Lala Lajpat Rai & Ajit Singh",
          "Dr. Saifuddin Kitchlew & Dr. Satya Pal",
          "Bhagat Singh & Sukhdev",
          "Motilal Nehru & C. R. Das"
        ],
        "correctIndex": 1,
        "explanation": "The arrest and deportation of Dr. Saifuddin Kitchlew and Dr. Satya Pal triggered widespread protests in Amritsar.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who resigned from the Viceroy's Executive Council in protest against the Jallianwala Bagh massacre?",
        "options": [
          "S. P. Sinha",
          "Sir C. Sankaran Nair",
          "Tej Bahadur Sapru",
          "Madan Mohan Malaviya"
        ],
        "correctIndex": 1,
        "explanation": "Sir C. Sankaran Nair resigned from the Viceroy's Executive Council in July 1919.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who assassinated Sir Michael O'Dwyer (former Lt. Governor of Punjab) in London in 1940?",
        "options": [
          "Bhagat Singh",
          "Udham Singh",
          "Madan Lal Dhingra",
          "Chandra Shekhar Azad"
        ],
        "correctIndex": 1,
        "explanation": "Udham Singh avenged the Jallianwala Bagh massacre by shooting Michael O'Dwyer at Caxton Hall, London (1940).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "What was the official name of the Rowlatt Act of 1919?",
        "options": [
          "Public Safety Act",
          "Anarchical and Revolutionary Crimes Act",
          "Defence of India Act",
          "Criminal Law Amendment Act"
        ],
        "correctIndex": 1,
        "explanation": "Passed in March 1919 on the recommendation of the Sedition Committee chaired by Sir Sidney Rowlatt.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which system of dual governance was introduced in the provinces by the GoI Act of 1919?",
        "options": [
          "Provincial Autonomy",
          "Dyarchy (Transferred vs Reserved)",
          "Subsidiary Alliance",
          "Federal Court"
        ],
        "correctIndex": 1,
        "explanation": "Under Dyarchy, Transferred subjects went to accountable Ministers while Reserved subjects stayed with the Governor & Executive Council.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which communities were newly granted separate electorates under the GoI Act, 1919?",
        "options": [
          "Muslims only",
          "Sikhs, Indian Christians, Anglo-Indians, and Europeans",
          "Women and Depressed Classes",
          "Parsis and Jains"
        ],
        "correctIndex": 1,
        "explanation": "1909 covered Muslims; 1919 expanded communal representation to Sikhs, Indian Christians, Anglo-Indians, and Europeans.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "What did the Montagu Declaration of 20 August 1917 promise for the first time?",
        "options": [
          "Immediate Purna Swaraj",
          "Gradual development of responsible government in India",
          "Separate nation for Muslims",
          "Abolition of Zamindari"
        ],
        "correctIndex": 1,
        "explanation": "The August Declaration (1917) committed Britain to progressive realisation of responsible government.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who chaired the Indian National Congress's own non-official inquiry committee into Jallianwala Bagh?",
        "options": [
          "Motilal Nehru",
          "Madan Mohan Malaviya",
          "C. R. Das",
          "Lala Lajpat Rai"
        ],
        "correctIndex": 1,
        "explanation": "Madan Mohan Malaviya chaired the Congress inquiry committee (with Motilal Nehru, Gandhi, C. R. Das, and Jayakar).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "The Rowlatt Act (1919) was a peacetime extension of which earlier wartime law?",
        "options": [
          "Indian Councils Act, 1909",
          "Defence of India Act, 1915",
          "Vernacular Press Act, 1878",
          "Seditious Meetings Act, 1907"
        ],
        "correctIndex": 1,
        "explanation": "The Rowlatt Act extended the emergency detention-without-trial provisions of the Defence of India Act, 1915 into peacetime.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "According to the official British report versus Indian sources, roughly how many people were killed in the Jallianwala Bagh massacre?",
        "options": [
          "150 vs 500",
          "379 vs ~1,000",
          "600 vs 1,500",
          "800 vs 2,500"
        ],
        "correctIndex": 1,
        "explanation": "British official figures reported 379 dead and 1,100 injured, while Indian sources estimated around 1,000 killed and 2,000 injured.",
        "examTag": "Practice MCQ",
        "isPyq": false
      }
    ]
  },
  {
    "id": "ch-history-15",
    "moduleId": "mod-modern-history",
    "slug": "non-cooperation-khilafat-and-swaraj-party-1920-1927",
    "chapterNumber": 16,
    "title": "Non-Cooperation, Khilafat & Swaraj Party (1920–1927)",
    "summary": "The Khilafat–NCM alliance (1919–22), Nagpur Session (C. Vijayaraghavachariar), Chauri Chaura incident (Feb 1922) & Yerwada Jail, Gaya Session (1922), Swaraj Party vs No-Changers, 1923 Election (42/104 seats), Vithalbhai Patel (1925), S. Satyamurthy, and HRA/Kakori (1925).",
    "readTimeMinutes": 12,
    "sortOrder": 160,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  [[visual:history-timeline-1909-1927]]\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">1. Khilafat Movement (1919–1922)</h2>\n      <figure class=\"hand-float-fig\"><img src=\"/learn/history-leaders/abul-kalam-azad.jpg\" alt=\"Maulana Azad\" loading=\"lazy\" /><figcaption>Maulana Azad<span>Khilafat & INC</span></figcaption></figure>\n  \n\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>Trigger:</strong> Post-WWI dethronement of the Ottoman <strong>Khalifa (Caliph)</strong> in Turkey &mdash; Indian Muslims rallied to protect the spiritual head of the Muslim world</li>\n        <li><strong>Khilafat Committee Head &amp; Leaders:</strong> <strong>Jauhar Brothers / Ali Brothers</strong> (<em>Maulana Muhammad Ali &amp; Shaukat Ali</em>), <strong>Maulana Abul Kalam Azad</strong>, <strong>Saifuddin Kitchlew</strong>, <strong>Mukhtar Ansari</strong>, Hakim Ajmal Khan &amp; Hasrat Mohani</li>\n        <li><strong>Unity with INC:</strong> Merged with the <strong>Non-Cooperation Movement in 1920</strong> as a platform for Hindu–Muslim unity</li>\n      </ul>\n      <h2 class=\"hand-sec\">2. Non-Cooperation Movement (1920–1922)</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>Launch:</strong> Initiated by <strong>Gandhiji</strong> (initially not Congress) on <strong>1 August 1920</strong> (same day <em>B. G. Tilak</em> passed away)</li>\n        <li><strong>Three Core Aims:</strong> (1) <strong>Swaraj (Self Rule)</strong>, (2) <strong>Justice for Jallianwala Bagh</strong>, and (3) <strong>Support for Khilafat Movement</strong></li>\n        <li><strong>Special Calcutta (Sept 1920) &rarr; Nagpur Session (Dec 1920):</strong> Presided over by <strong>C. Vijayaraghavachariar</strong>; goal shifted to <em>&ldquo;Swaraj by peaceful &amp; legitimate means&rdquo;</em>; CWC (15) &amp; Tilak Swaraj Fund created</li>\n        <li><strong>Special Features &amp; Boycott:</strong> Gandhi returned the <strong>Kaiser-i-Hind</strong> title; boycott of <strong>1919 Act elections</strong>, govt schools, courts &amp; foreign goods + constructive work (<em>khadi</em>, charkha, Jamia Millia, Kashi Vidyapeeth)</li>\n      </ul>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">Gandhi's Only INC Session</span>\n      <strong>Belgaum, 1924!</strong><br />\n      The sole Congress annual session presided over by Mahatma Gandhi.\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">3. Chauri Chaura &amp; Withdrawal (February 1922)</h2>\n      <ul class=\"hand-list\">\n        <li><strong>Date &amp; Place:</strong> <mark class=\"hand-pink\">4 February 1922</mark> <em>(some textbooks cite 5 Feb)</em>, Chauri Chaura, <strong>Gorakhpur district (United Provinces / UP)</strong></li>\n        <li><strong>Trigger:</strong> Police fired on a peaceful procession &rarr; violent mob set the police station on fire (<strong>22 policemen died</strong>)</li>\n        <li><strong>Result:</strong> <strong>Bardoli Resolution (12 Feb 1922)</strong> &mdash; Gandhi suspended NCM citing strict non-violence; <strong>Motilal Nehru &amp; C. R. Das opposed the suspension</strong></li>\n        <li>Gandhi arrested (March 1922) and lodged in <strong>Yerwada Jail, Poona</strong> (6-year sentence; released on health grounds in Feb 1924 after ~<strong>2 years</strong>)</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval\">\n      <strong>Leaders Who Quit NCM</strong>\n      M. A. Jinnah, Annie Besant, B. C. Pal &amp; G. S. Khaparde disagreed with boycott tactics &amp; left Congress.\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">4. Pro-Changers vs No-Changers &amp; Swaraj Party (1923)</h2>\n      <figure class=\"hand-float-fig\"><img src=\"/learn/history-leaders/cr-das.jpg\" alt=\"C. R. Das\" loading=\"lazy\" /><figcaption>C. R. Das<span>Swaraj Party</span></figcaption></figure>\n  \n\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Camp</th>\n        <th>Leaders</th>\n        <th>Strategy after 1922</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Pro-Changers / Swarajists</strong><br />(<em>Congress–Khilafat Swaraj Party</em>)</td><td><mark>C. R. Das</mark> (President), <strong>Motilal Nehru</strong> (Secy), <strong>Ajmal Khan</strong>, Vithalbhai Patel</td><td>Gaya Session (1922): demand to fight elections failed &rarr; Das &amp; Motilal resigned &rarr; founded <strong>Swaraj Party (Jan 1923)</strong> to oppose British policies inside councils</td></tr>\n      <tr><td><strong>No-Changers</strong></td><td><strong>C. Rajagopalachari</strong>, <strong>Vallabhbhai Patel</strong>, <strong>Rajendra Prasad</strong>, <strong>M. A. Ansari</strong></td><td>Opposed council entry; followed Gandhi&apos;s ideology &mdash; <strong>Charkha &amp; Khadi</strong>, <strong>national schools/colleges</strong>, work against <strong>untouchability</strong> &amp; <strong>boycott of liquor</strong></td></tr>\n    </tbody>\n  </table>\n\n  <ul class=\"hand-list hand-check\">\n    <li><strong>1923 Compromise &amp; General Election:</strong> Both camps agreed Swarajists could contest; <strong>Swarajist Manifesto (1923)</strong> issued &rarr; Swarajists won <strong>42 of 104 elected seats</strong> in the Central Legislative Assembly</li>\n    <li><strong>Major Swarajist Achievement:</strong> <strong>Vithalbhai Patel</strong> elected 1st Indian <strong>Speaker (President) of Central Legislative Assembly (1925)</strong>; blocked repressive Public Safety Bill (1928)</li>\n    <li><strong>1925 Decline, Split &amp; Merger:</strong> Widespread communal riots &amp; <strong>death of C. R. Das (1925)</strong> weakened the party &rarr; split into <strong>Responsivists vs Non-Responsivists</strong>. Regional wing: <strong>Swaraj Party, Madras Province (1923) &mdash; S. Satyamurthy</strong>. Ultimately <strong>merged back into Congress in 1935</strong></li>\n    <li><strong>Early Revolutionary Phase II:</strong> <strong>HRA (1924, Kanpur)</strong> by Ram Prasad Bismil, Sachin Sanyal &amp; Jogesh Chatterjee &rarr; <strong>Kakori Train Action (9 Aug 1925)</strong></li>\n  </ul>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">5. Lord Reading (1921–1926) — Key Events</h2>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Unique Profile:</strong> <strong>Only Jewish Viceroy</strong> of India</li>\n        <li><strong>Major Events:</strong> <strong>Moplah Rebellion (1921, Kerala)</strong> · <strong>Chauri Chaura (Feb 1922)</strong> &amp; NCM withdrawal · Repeal of Rowlatt Act &amp; Press Act (1922) · <strong>Swaraj Party (1923)</strong> · <strong>Kakori Train Action (1925)</strong></li>\n        <li><strong>Civil Services Reform:</strong> <strong>Simultaneous ICS exams</strong> held in both <strong>India (Allahabad) &amp; England</strong> starting <strong>1923</strong></li>\n      </ul>\n    </div>\n    <div class=\"hand-oval-green\">\n      <strong>Viceroy Anchor: 1921–26</strong>\n      <div style=\"line-height:1.55;\">\n        <b>Lord Reading</b> (1921–26) = Chauri Chaura, Swaraj Party, Kakori &amp; simultaneous ICS exams (1923).\n      </div>\n    </div>\n  </div>\n\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>1 Aug 1920:</strong> NCM launch (Tilak died) &middot; Nagpur: C. Vijayaraghavachariar</div>\n      <div>&#x2713; <strong>4 Feb 1922:</strong> Chauri Chaura (22 killed) &middot; Yerwada Jail (Poona)</div>\n      <div>&#x2713; <strong>Jan 1923:</strong> Swaraj Party (Das, Motilal, Ajmal Khan) &middot; <strong>42/104 seats</strong></div>\n      <div>&#x2713; <strong>1924 / 1925:</strong> Gandhi (Belgaum) &middot; Vithalbhai Patel (Speaker) &middot; C. R. Das died</div>\n      <div>&#x2713; <strong>Madras / Merger:</strong> S. Satyamurthy (1923) &rarr; Congress merger (1935)</div>\n      <div>&#x2713; <strong>Viceroy (1921–26):</strong> Lord Reading</div>\n    </div>\n  </div>\n\n  \n</div>",
    "keyTakeaways": [
      "Khilafat Movement (1919–22) defended the dethroned Caliph of Turkey under Jauhar Brothers (Maulana Mohd. Ali & Shaukat Ali), Maulana Azad, Saifuddin Kitchlew & Mukhtar Ansari; merged with NCM in 1920.",
      "NCM (launched 1 Aug 1920 by Gandhiji; ratified at Nagpur Session Dec 1920 presided over by C. Vijayaraghavachariar) aimed for Swaraj, justice for Jallianwala & Khilafat support; Gandhi returned Kaiser-i-Hind.",
      "Chauri Chaura (4 Feb 1922, some texts cite 5 Feb; 22 policemen killed in Gorakhpur, UP) led Gandhi to suspend NCM (opposed by Motilal Nehru & C. R. Das); Gandhi jailed in Yerwada Jail, Poona (6-yr sentence, released after ~2 yrs).",
      "Swaraj Party (Jan 1923, C. R. Das, Motilal Nehru, Ajmal Khan) formed after Gaya Session (1922) split with No-Changers (C. Rajagopalachari, Patel, Rajendra Prasad, M. A. Ansari); won 42/104 seats in 1923; Vithalbhai Patel became Speaker (1925); S. Satyamurthy led Madras wing (1923); merged back into Congress in 1935."
    ],
    "quiz": [
      {
        "question": "What immediate event at Chauri Chaura (1922) led protestors to take violent action against the police?",
        "options": [
          "Food shortages",
          "Local leaders withdrew support",
          "Police fired on a peaceful procession",
          "British imposed heavy taxes"
        ],
        "correctIndex": 2,
        "explanation": "Police opened fire on a peaceful NCM demonstration at Chauri Chaura (4 Feb 1922), prompting retaliatory arson of the police station.",
        "examTag": "DSSSB MTS 2026",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/during-the-non-cooperation-movement-what-immediat--6aa8f91f63ffe564f4db2b6d"
      },
      {
        "question": "The Chauri Chaura incident of 1922 led to which of the following?",
        "options": [
          "Gandhi arrested immediately before suspension",
          "Motilal Nehru arrested",
          "Mahatma Gandhi called off the Non-Cooperation Movement",
          "Mahatma Gandhi started Khilafat Movement"
        ],
        "correctIndex": 2,
        "explanation": "Shocked by the violence, Gandhi called off NCM via the Bardoli Resolution (12 February 1922).",
        "examTag": "KSRP Police SI 2022",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/chauri-chaura-incident-of-1922-has-led-to-which--63a2cf8e49d4ae1f4bf7c313"
      },
      {
        "question": "Chauri Chaura, where Gandhi suspended the Non-Cooperation Movement in Feb 1922, is located in:",
        "options": [
          "Maharashtra",
          "Chhattisgarh",
          "Uttar Pradesh",
          "West Bengal"
        ],
        "correctIndex": 2,
        "explanation": "Chauri Chaura is located in Gorakhpur district of Uttar Pradesh (then United Provinces).",
        "examTag": "Maha Police Constable 2023",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/disturbed-by-the-incident-at-chauri-chaura-mahatm--65f575c422d7bb7b3f8ea31e"
      },
      {
        "question": "The Swaraj Party (January 1923) was founded by C. R. Das and:",
        "options": [
          "Sardar Patel",
          "Motilal Nehru",
          "Rajendra Prasad",
          "Subhas Chandra Bose"
        ],
        "correctIndex": 1,
        "explanation": "C. R. Das (President) and Motilal Nehru (Secretary) formed the Congress-Khilafat Swarajya Party after the Gaya session.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who were the prominent 'Ali Brothers' leading the Khilafat Movement (1919–20)?",
        "options": [
          "Shaukat Ali and Muhammad Ali",
          "Liaquat Ali and Rahmat Ali",
          "Syed Ahmad Khan and Azad",
          "Hakim Ajmal and Ansari"
        ],
        "correctIndex": 0,
        "explanation": "Maulana Shaukat Ali and Muhammad Ali spearheaded the Khilafat agitation defending the Turkish Caliph.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "On which date was the Non-Cooperation Movement formally launched (also the day Tilak passed away)?",
        "options": [
          "13 April 1919",
          "1 August 1920",
          "4 February 1922",
          "1 January 1923"
        ],
        "correctIndex": 1,
        "explanation": "1 August 1920 marked both the launch of NCM and the passing of Bal Gangadhar Tilak.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which INC session (1924) was the ONLY annual session presided over by Mahatma Gandhi?",
        "options": [
          "Nagpur (1920)",
          "Gaya (1922)",
          "Belgaum (1924)",
          "Lahore (1929)"
        ],
        "correctIndex": 2,
        "explanation": "Gandhi presided over the Belgaum (Karnataka) Congress session only once — in December 1924.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which Swarajist leader became the first Indian elected Speaker of the Central Legislative Assembly in 1925?",
        "options": [
          "Motilal Nehru",
          "C. R. Das",
          "Vithalbhai Patel",
          "Madan Mohan Malaviya"
        ],
        "correctIndex": 2,
        "explanation": "Vithalbhai Patel (elder brother of Sardar Patel) won election as Speaker in 1925.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "At which December 1920 INC session was the Non-Cooperation programme formally ratified and the Congress Working Committee created?",
        "options": [
          "Calcutta",
          "Nagpur",
          "Ahmedabad",
          "Gaya"
        ],
        "correctIndex": 1,
        "explanation": "Nagpur Session (Dec 1920) ratified NCM, created the 15-member CWC, and reorganised Congress on linguistic lines.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which group opposed council entry and advocated Gandhian constructive work after 1922?",
        "options": [
          "Pro-Changers (Swarajists)",
          "No-Changers (Patel, Rajendra Prasad, Rajaji)",
          "Liberals",
          "Home Rulers"
        ],
        "correctIndex": 1,
        "explanation": "The No-Changers focused on khadi, national education, and social reform outside legislative councils.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which revolutionary organisation founded at Kanpur (1924) carried out the Kakori Train Action (9 August 1925)?",
        "options": [
          "Anushilan Samiti",
          "Hindustan Republican Association (HRA)",
          "Ghadar Party",
          "Abhinav Bharat"
        ],
        "correctIndex": 1,
        "explanation": "Ram Prasad Bismil, Ashfaqulla Khan, Sachin Sanyal, and Rajendra Lahiri led the HRA's Kakori action (1925).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "By which resolution did Gandhi officially suspend the Non-Cooperation Movement in February 1922?",
        "options": [
          "Nagpur Resolution",
          "Bardoli Resolution",
          "Lahore Resolution",
          "Wardha Resolution"
        ],
        "correctIndex": 1,
        "explanation": "The Congress Working Committee passed the Bardoli Resolution on 12 February 1922 withdrawing NCM.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who presided over the historic 1920 Nagpur Session of the Indian National Congress that ratified Non-Cooperation?",
        "options": [
          "Lala Lajpat Rai",
          "C. Vijayaraghavachariar",
          "C. R. Das",
          "Motilal Nehru"
        ],
        "correctIndex": 1,
        "explanation": "C. Vijayaraghavachariar presided over the December 1920 Nagpur Session (Lala Lajpat Rai chaired the Special Calcutta Session in Sept 1920).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "How many elected seats did the Swaraj Party win out of 104 in the 1923 Central Legislative Assembly elections?",
        "options": [
          "28 seats",
          "35 seats",
          "42 seats",
          "56 seats"
        ],
        "correctIndex": 2,
        "explanation": "Contesting on the Swarajist Manifesto (1923), the Swaraj Party captured 42 of the 104 elected seats.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who led the Swaraj Party in Madras Province (1923)?",
        "options": [
          "C. Rajagopalachari",
          "S. Satyamurthy",
          "P. Tyagaraya Chetty",
          "Annie Besant"
        ],
        "correctIndex": 1,
        "explanation": "S. Satyamurthy led the Madras Province wing of the Swaraj Party (formed in 1923; merged back into Congress in 1935).",
        "examTag": "Practice MCQ",
        "isPyq": false
      }
    ]
  },
  {
    "id": "ch-history-16",
    "moduleId": "mod-modern-history",
    "slug": "simon-commission-nehru-report-and-lahore-session-1927-1929",
    "chapterNumber": 17,
    "title": "Simon Commission, Nehru Report & Lahore Session (1927–1929)",
    "summary": "The all-white Simon Commission (1927) and Lala Lajpat Rai's martyrdom, the Nehru Report (1928) vs Jinnah's 14 Points (1929), HSRA (1928), and the historic Lahore INC Session (Dec 1929) declaring Purna Swaraj.",
    "readTimeMinutes": 8,
    "sortOrder": 170,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">1. Simon Commission (1927–1928)</h2>\n      <figure class=\"hand-float-fig\"><img src=\"/learn/history-leaders/lala-lajpat-rai.jpg\" alt=\"Lala Lajpat Rai\" loading=\"lazy\" /><figcaption>Lala Lajpat Rai<span>Anti-Simon</span></figcaption></figure>\n  \n\n      <ul class=\"hand-list hand-arrow\">\n        <li>Officially: <em>Indian Statutory Commission</em> (appointed Nov 1927 — 2 years ahead of the 1919 Act's 10-year review)</li>\n        <li><strong>Reason for Boycott:</strong> <mark class=\"hand-pink\">7 British MPs, ZERO Indian members</mark> (&ldquo;All-White Commission&rdquo;)</li>\n        <li><strong>Arrived in India:</strong> <strong>3 February 1928</strong> &rarr; nationwide hartals &amp; <em>&ldquo;Simon Go Back!&rdquo;</em></li>\n        <li><strong>Lahore Tragedy (Oct 1928):</strong> Police lathi charge ordered by Scott/Saunders injured <strong>Lala Lajpat Rai</strong> (<em>Punjab Kesari</em>), who died 17 Nov 1928</li>\n        <li><strong>Supported By:</strong> Justice Party (Madras), Unionist Party (Punjab), Muslim League (Shafi faction)</li>\n      </ul>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">Lord Birkenhead's Challenge</span>\n      Secretary of State dared Indians to draft a Constitution agreed upon by all parties &rarr; produced the <strong>Nehru Report (1928)</strong>!\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">2. Nehru Report (1928)</h2>\n      <ul class=\"hand-list\">\n        <li><strong>Nehru Committee (Aug 1928):</strong> Chairman <strong>Motilal Nehru</strong>; Secretary <em>Jawaharlal Nehru</em> (incl. Subhas Bose, Tej Bahadur Sapru)</li>\n        <li><strong>Core Demands:</strong> <mark>Dominion Status</mark>, <strong>Joint Electorates</strong> (reserved seats), 19 Fundamental Rights, linguistic provinces, responsible govt, secular state</li>\n      </ul>\n      <h2 class=\"hand-sec\">3. Jinnah&rsquo;s 14 Points (March 1929)</h2>\n      <ul class=\"hand-list\">\n        <li>Rejected joint electorates from the Nehru Report; demanded <strong>separate electorates</strong>, federal govt with <strong>residuary powers to provinces</strong>, <strong>1/3rd Muslim seats</strong> at the Centre, and separation of Sindh from Bombay</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval\">\n      <strong>Young Radicals!</strong>\n      J. L. Nehru &amp; S. C. Bose formed the <em>Independence for India League (1928)</em> rejecting Dominion Status.\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">4. Revolutionary Phase II: HSRA (1928–1931)</h2>\n      <div class=\"hand-float-pair\"><div class=\"hand-mini-fig\"><img src=\"/learn/history-leaders/bhagat-singh.jpg\" alt=\"Bhagat Singh\" loading=\"lazy\" /><div class=\"hand-mini-cap\">Bhagat Singh</div></div><div class=\"hand-mini-fig\"><img src=\"/learn/history-leaders/chandrashekhar-azad.jpg\" alt=\"C. S. Azad\" loading=\"lazy\" /><div class=\"hand-mini-cap\">C. S. Azad</div></div></div>\n  \n\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Date</th>\n        <th>Event / Organisation</th>\n        <th>Key Figures &amp; Details</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Sept 1928</strong></td><td><strong>HSRA Founded</strong> (Delhi)</td><td>Feroz Shah Kotla; <em>Chandra Shekhar Azad, Bhagat Singh, Sukhdev, Rajguru</em> (socialist goal)</td></tr>\n      <tr><td><strong>Dec 1928</strong></td><td><strong>Saunders Assassination</strong></td><td>Avenged Lala Lajpat Rai's death at Lahore</td></tr>\n      <tr><td><strong>Apr 1929</strong></td><td><strong>Central Assembly Bomb</strong></td><td><strong>Bhagat Singh &amp; B. K. Dutt</strong> (&ldquo;to make the deaf hear&rdquo;) against Public Safety &amp; Trade Disputes Bills</td></tr>\n      <tr><td><strong>1930 / 1931</strong></td><td><strong>Martyrdoms</strong></td><td>Chittagong Armoury Raid (<em>Surya Sen</em>, Apr 1930); <strong>23 Mar 1931</strong> execution of Bhagat Singh, Sukhdev &amp; Rajguru</td></tr>\n    </tbody>\n  </table>\n\n  <h2 class=\"hand-sec\">5. Lahore INC Session (December 1929)</h2>\n      <figure class=\"hand-float-fig\"><img src=\"/learn/history-leaders/jawaharlal-nehru.jpg\" alt=\"Jawaharlal Nehru\" loading=\"lazy\" /><figcaption>Jawaharlal Nehru<span>Lahore, 1929</span></figcaption></figure>\n  \n\n  <ul class=\"hand-list hand-check\">\n    <li><strong>President:</strong> <mark class=\"hand-green\">Jawaharlal Nehru</mark> (river bank of <strong>Ravi</strong>)</li>\n    <li><strong>Historic Resolution:</strong> Declared <strong>Purna Swaraj (Complete Independence)</strong> — ending the Dominion Status demand</li>\n    <li><strong>31 Dec 1929 Midnight:</strong> Tricolour hoisted; <strong>26 January 1930</strong> celebrated as the 1st Independence Day (later chosen for the Constitution in 1950!)</li>\n    <li><strong>Viceroy Context:</strong> <strong>Lord Irwin (1926–1931)</strong> issued the <em>Deepavali Declaration (Oct 1929)</em> promising Dominion Status vaguely, which Congress rejected at Lahore</li>\n  </ul>\n\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>1927–28:</strong> Simon Comm. (0 Indians)</div>\n      <div>&#x2713; <strong>Aug 1928:</strong> Nehru Report (Dominion + Joint)</div>\n      <div>&#x2713; <strong>Mar 1929:</strong> Jinnah's 14 Points</div>\n      <div>&#x2713; <strong>Sept 1928:</strong> HSRA (Azad, Bhagat Singh)</div>\n      <div>&#x2713; <strong>Dec 1929:</strong> Lahore — Purna Swaraj (Nehru)</div>\n      <div>&#x2713; <strong>23 Mar 1931:</strong> Bhagat Singh, Sukhdev, Rajguru</div>\n    </div>\n  </div>\n\n  \n</div>",
    "keyTakeaways": [
      "The Simon Commission (7 British MPs, ZERO Indians) was appointed in Nov 1927 to review the GoI Act 1919; Lala Lajpat Rai died after a lathi charge at Lahore (1928).",
      "The Nehru Report (Aug 1928, chaired by Motilal Nehru) demanded Dominion Status, joint electorates, linguistic provinces, and fundamental rights; Jinnah replied with his 14 Points (1929).",
      "HSRA (1928, Feroz Shah Kotla) — Bhagat Singh, Chandra Shekhar Azad, Rajguru & Sukhdev — assassinated Saunders (Dec 1928) and threw harmless bombs in the Central Assembly (April 1929).",
      "At the Lahore Session (Dec 1929, President: Jawaharlal Nehru), INC declared Purna Swaraj (Complete Independence) and fixed 26 January 1930 as Independence Day."
    ],
    "quiz": [
      {
        "question": "In which session of the Indian National Congress was the demand for 'Purna Swaraj' (Complete Independence) formally declared in 1929?",
        "options": [
          "Lahore Session",
          "Karachi Session",
          "Madras Session",
          "Calcutta Session"
        ],
        "correctIndex": 0,
        "explanation": "Presided over by Jawaharlal Nehru, the December 1929 Lahore Session declared Purna Swaraj and fixed 26 January 1930 as Independence Day.",
        "examTag": "DSSSB MTS 2026",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/in-which-session-of-the-indian-national-congress-w--6a1684d259fd9cb766d27c52"
      },
      {
        "question": "What was the key recommendation of the Nehru Report (1928)?",
        "options": [
          "Purna Swaraj and joint electorates",
          "Purna Swaraj and separate electorates",
          "Dominion Status and joint electorates",
          "Dominion Status and separate electorates"
        ],
        "correctIndex": 2,
        "explanation": "Chaired by Motilal Nehru, the 1928 report demanded Dominion Status, joint electorates (with minority reservations), and fundamental rights.",
        "examTag": "Delhi Police Constable 2026",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/what-was-the-recommendation-of-the-nehru-report-1--696888e9af903723a4a80020"
      },
      {
        "question": "Why was the Simon Commission (1927) met with widespread protests across India?",
        "options": [
          "It recommended immediate complete independence",
          "It proposed dismantling legislative councils",
          "It included no Indian members in its composition",
          "It advocated strengthening separate electorates"
        ],
        "correctIndex": 2,
        "explanation": "All seven members of the Simon Commission were British MPs — zero Indians — sparking the 'Simon Go Back!' boycott.",
        "examTag": "SSC CPO 2025",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/the-simon-commission-of-1927-was-inten--696d36d3672897b674bfcc73"
      },
      {
        "question": "Which nationalist leader succumbed to injuries from a lathi charge while protesting the Simon Commission in Lahore (1928)?",
        "options": [
          "Bipin Chandra Pal",
          "Lala Lajpat Rai",
          "Bal Gangadhar Tilak",
          "Madan Mohan Malaviya"
        ],
        "correctIndex": 1,
        "explanation": "Lala Lajpat Rai ('Punjab Kesari') died on 17 November 1928 after the police lathi charge in Lahore.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who chaired the committee that drafted the Nehru Report (August 1928)?",
        "options": [
          "Jawaharlal Nehru",
          "Motilal Nehru",
          "Tej Bahadur Sapru",
          "C. R. Das"
        ],
        "correctIndex": 1,
        "explanation": "Motilal Nehru chaired the All-Parties Committee; his son Jawaharlal Nehru served as Secretary.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who put forward the 'Fourteen Points' (March 1929) rejecting the Nehru Report's joint electorate proposal?",
        "options": [
          "Aga Khan",
          "Muhammad Ali Jinnah",
          "Shaukat Ali",
          "Muhammad Iqbal"
        ],
        "correctIndex": 1,
        "explanation": "Jinnah issued his 14 Points defending separate electorates, strong provinces, and 1/3rd Muslim seats at the Centre.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which organisation was founded at Feroz Shah Kotla, Delhi in September 1928 with socialist ideals?",
        "options": [
          "HRA",
          "HSRA (Hindustan Socialist Republican Association)",
          "Abhinav Bharat",
          "Ghadar Party"
        ],
        "correctIndex": 1,
        "explanation": "Chandra Shekhar Azad, Bhagat Singh, Sukhdev, and others transformed HRA into HSRA in September 1928.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who accompanied Bhagat Singh in throwing harmless bombs into the Central Legislative Assembly (8 April 1929)?",
        "options": [
          "Rajguru",
          "Sukhdev",
          "Batukeshwar Dutt",
          "Chandra Shekhar Azad"
        ],
        "correctIndex": 2,
        "explanation": "Bhagat Singh and B. K. Dutt threw bombs 'to make the deaf hear' against the Public Safety & Trade Disputes Bills.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "On which date were Bhagat Singh, Sukhdev, and Rajguru executed in Lahore Conspiracy Case?",
        "options": [
          "23 March 1931",
          "15 August 1930",
          "27 February 1931",
          "13 April 1931"
        ],
        "correctIndex": 0,
        "explanation": "23 March 1931 is observed as Shaheed Diwas in memory of their execution.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who led the Chittagong Armoury Raid in April 1930?",
        "options": [
          "Sachin Sanyal",
          "Surya Sen (Masterda)",
          "Pritilata Waddedar",
          "Rash Behari Bose"
        ],
        "correctIndex": 1,
        "explanation": "Surya Sen led the daring Chittagong Armoury Raid under the Indian Republican Army banner.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "On which riverbank was the Indian tricolour hoisted at midnight on 31 December 1929 during the Lahore Session?",
        "options": [
          "Ganga",
          "Yamuna",
          "Ravi",
          "Sutlej"
        ],
        "correctIndex": 2,
        "explanation": "Jawaharlal Nehru unfurled the tricolour on the banks of the River Ravi.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which British Secretary of State challenged Indians to draft a universally agreed Constitution (sparking the Nehru Report)?",
        "options": [
          "Lord Morley",
          "Edwin Montagu",
          "Lord Birkenhead",
          "Lord Pethick-Lawrence"
        ],
        "correctIndex": 2,
        "explanation": "Lord Birkenhead mocked Indian leaders as incapable of agreeing on a constitutional framework.",
        "examTag": "Practice MCQ",
        "isPyq": false
      }
    ]
  },
  {
    "id": "ch-history-17",
    "moduleId": "mod-modern-history",
    "slug": "civil-disobedience-round-table-and-poona-pact-1930-1934",
    "chapterNumber": 18,
    "title": "Civil Disobedience, Round Table & Poona Pact (1930–1934)",
    "summary": "Detailed topic-by-topic notes on Civil Disobedience Movement, Dandi March (1930), 1st, 2nd & 3rd Round Table Conferences, Gandhi–Irwin Pact (1931), Karachi Congress (1931), Communal Award (1932), Poona Pact (1932), Dr. B. R. Ambedkar, and Lord Willingdon (1931–36).",
    "readTimeMinutes": 14,
    "sortOrder": 180,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">1. Civil Disobedience Movement &amp; Dandi March (1930)</h2>\n      <figure class=\"hand-float-place\"><img src=\"/learn/history-places/salt-march-dandi.jpg\" alt=\"Dandi Salt March\" loading=\"lazy\" /><figcaption>Dandi Salt March <span>&mdash; 1930</span></figcaption></figure>\n  \n\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>Precursor (11 Demands):</strong> After the Lahore <em>Purna Swaraj</em> call (Dec 1929), Gandhi sent <strong>11 Demands</strong> to Viceroy Lord Irwin (including abolition of the salt tax). Irwin ignored them &rarr; launch of CDM</li>\n        <li><strong>Dandi March (Salt Satyagraha):</strong> <mark>12 March – 6 April 1930</mark> (<strong>24 days</strong>, <strong>240 miles</strong>, <strong>78 chosen followers</strong>) from <strong>Sabarmati Ashram &rarr; Dandi</strong> (Gujarat coast)</li>\n        <li><strong>Symbolic Act:</strong> On 6 April 1930, Gandhi picked up natural salt at Dandi and broke the unjust British <strong>salt tax monopoly</strong></li>\n        <li><strong>Mass Spread:</strong> Foreign cloth &amp; liquor boycotts, refusal to pay land revenue &amp; chowkidari tax, resignation from govt posts</li>\n        <li><strong>Dharasana Salt Raid (May 1930):</strong> Led by <em>Sarojini Naidu, Imam Sahib &amp; Manilal Gandhi</em> — brutal police lathi charge reported globally by US journalist <em>Webb Miller</em></li>\n      </ul>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">Regional CDM Heroes</span>\n      <b>TN (Vedaranyam):</b> C. Rajagopalachari<br />\n      <b>Kerala (Payyanur):</b> K. Kelappan<br />\n      <b>NWFP:</b> Frontier Gandhi (<em>Red Shirts</em>)<br />\n      <b>NE (Nagaland):</b> Rani Gaidinliu\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">2. First Round Table Conference (Nov 1930–Jan 1931)</h2>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Venue &amp; Chair:</strong> London · Chaired by British PM <strong>Ramsay MacDonald</strong> (1st conference where British &amp; Indians sat as equals)</li>\n        <li><strong>INC Boycott:</strong> Congress refused to attend because top leaders were in jail during CDM</li>\n        <li><strong>Who Attended:</strong> <strong>Dr. B. R. Ambedkar</strong> (Depressed Classes), <strong>M. A. Jinnah</strong> (Muslim League), <strong>Tej Bahadur Sapru</strong> (Liberals), and representatives of the <strong>Princely States</strong></li>\n        <li><strong>Outcome:</strong> Agreed in principle on an <strong>All-India Federation</strong>, but failed to reach consensus without Congress</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval\">\n      <strong>Classic Exam Fact!</strong>\n      <div style=\"line-height:1.58;\">\n        Only <strong>2nd RTC (1931)</strong> had Gandhi (sole INC delegate). <strong>Dr. B. R. Ambedkar</strong> &amp; <strong>Tej Bahadur Sapru</strong> attended ALL 3!\n      </div>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">3. Gandhi–Irwin Pact (5 Mar 1931) &amp; Karachi Congress (Mar 1931)</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Event &amp; Date</th>\n        <th>Key Terms &amp; Exam Significance</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr>\n        <td><strong>Gandhi–Irwin Pact</strong><br /><em>(Delhi Pact, 5 March 1931)</em></td>\n        <td>\n          <strong>Irwin agreed to:</strong> Release non-violent political prisoners · Return confiscated unsold land · Allow peaceful picketing &amp; coastal salt-making for personal use · Withdraw emergency ordinances<br />\n          <strong>Gandhi agreed to:</strong> Suspend Civil Disobedience Movement &amp; attend the <strong>2nd Round Table Conference</strong><br />\n          <em>Exam Trap:</em> Irwin refused to commute the death sentences of <strong>Bhagat Singh, Sukhdev &amp; Rajguru</strong> (executed <strong>23 March 1931</strong>)\n        </td>\n      </tr>\n      <tr>\n        <td><strong>Karachi INC Session</strong><br /><em>(29 March 1931)</em></td>\n        <td>\n          President: <strong>Sardar Vallabhbhai Patel</strong> · Endorsed the Gandhi–Irwin Pact<br />\n          Adopted landmark resolutions on <mark class=\"hand-green\">Fundamental Rights &amp; National Economic Programme</mark> (drafted by Jawaharlal Nehru)\n        </td>\n      </tr>\n    </tbody>\n  </table>\n\n  <h2 class=\"hand-sec\">4. Second &amp; Third Round Table Conferences (1931–1932)</h2>\n  [[visual:history-rtc-and-pacts-matrix]]\n  <ul class=\"hand-list hand-arrow\">\n    <li><strong>2nd RTC (Sep–Dec 1931, London):</strong> Gandhi sailed on <em>SS Rajputana</em> as the <strong>sole INC representative</strong> (<em>Sarojini Naidu</em> represented Indian women). Deadlocked over <strong>separate electorates</strong> demanded by minorities &amp; Dr. Ambedkar &rarr; Gandhi returned empty-handed and restarted CDM</li>\n    <li><strong>3rd RTC (Nov–Dec 1932, London):</strong> Boycotted by INC &amp; British Labour Party (only 46 delegates attended). <strong>Dr. B. R. Ambedkar</strong> &amp; <strong>Tej Bahadur Sapru</strong> attended &rarr; led to the <strong>White Paper (1933)</strong> &rarr; blueprint for the <strong>Government of India Act, 1935</strong></li>\n  </ul>\n\n  <h2 class=\"hand-sec\">5. Communal Award (Aug 1932) &amp; Poona Pact (24 Sep 1932)</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Event &amp; Date</th>\n        <th>Key Provision / Outcome</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Communal Award</strong><br /><em>(16 Aug 1932)</em></td><td>Announced by British PM <strong>Ramsay MacDonald</strong> after the 2nd RTC deadlock &mdash; extended <strong>separate electorates to the Depressed Classes</strong> (in addition to Muslims, Sikhs, Christians, Anglo-Indians)</td></tr>\n      <tr><td><strong>Gandhi&rsquo;s Fast &amp; Poona Pact</strong><br /><em>(24 Sep 1932)</em></td><td>Gandhi began a <strong>fast unto death</strong> inside <strong>Yerwada Central Jail, Poona</strong>. Pact signed between <strong>Dr. B. R. Ambedkar</strong> &amp; Gandhi (<strong>M. M. Malaviya</strong> signed for Gandhi). Replaced separate electorates with <mark class=\"hand-blue\">joint electorates</mark>; raised provincial reserved seats from <strong>71 &rarr; 148</strong> (Central: <strong>18%</strong>)</td></tr>\n      <tr><td><strong>Harijan Campaign (1932–33)</strong></td><td>Gandhi founded the <em>All India Anti-Untouchability League</em> (<strong>Harijan Sevak Sangh</strong>, 1932) and launched the weekly paper <strong><em>Harijan</em></strong> (1933)</td></tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">6. Dr. B. R. Ambedkar — Key Contributions</h2>\n      <figure class=\"hand-float-fig\"><img src=\"/learn/history-leaders/br-ambedkar.jpg\" alt=\"Dr. B. R. Ambedkar\" loading=\"lazy\" /><figcaption>Dr. B. R. Ambedkar<span>Poona Pact, 1932</span></figcaption></figure>\n  \n\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Early Movements:</strong> Founded <strong>Bahishkrit Hitakarini Sabha (1924)</strong> · Led the historic <strong>Mahad Satyagraha (1927)</strong> for water rights · <strong>Kalaram Temple Entry Movement (1930)</strong></li>\n        <li><strong>Newspapers:</strong> <strong><em>Mooknayak</em> (1920)</strong>, <strong><em>Bahishkrit Bharat</em> (1927)</strong> &amp; <em>Janata</em></li>\n        <li><strong>Political Role:</strong> <strong>Attended ALL THREE Round Table Conferences (1930–32)</strong> · Signed the <strong>Poona Pact (1932)</strong> · Founded <strong>Independent Labour Party (1936)</strong> &amp; <strong>Scheduled Castes Federation (1942)</strong></li>\n        <li><strong>Constitution Maker:</strong> Chairman of the <strong>Drafting Committee</strong> — revered as the <em>&ldquo;Father of the Indian Constitution&rdquo;</em> · 1st Law Minister of independent India · Awarded <strong>Bharat Ratna (1990, posthumously)</strong></li>\n      </ul>\n    </div>\n    <div class=\"hand-oval-green\">\n      <strong>Ambedkar Quick Facts</strong>\n      <div style=\"line-height:1.6;\">\n        <b>1924:</b> Bahishkrit Hitakarini Sabha<br />\n        <b>1927:</b> Mahad Satyagraha<br />\n        <b>1930–32:</b> All 3 RTCs<br />\n        <b>1932:</b> Poona Pact (148 seats)<br />\n        <b>1947:</b> Drafting Committee Chair\n      </div>\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">7. Lord Willingdon (1931–1936) — Key Events</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>Major Milestones:</strong> <strong>2nd &amp; 3rd Round Table Conferences</strong> (1931, 1932) · Relaunch &amp; withdrawal of Civil Disobedience · <strong>Communal Award (Aug 1932)</strong> · <strong>Poona Pact (Sep 1932)</strong> · <strong>Government of India Act, 1935</strong> · Separation of Burma finalised</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval-blue\">\n      <strong>Viceroy Anchor: 1931–36</strong>\n      <div style=\"line-height:1.55;\">\n        <b>Lord Willingdon</b> succeeded Irwin and oversaw the Communal Award, Poona Pact &amp; GoI Act 1935.\n      </div>\n    </div>\n  </div>\n\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>12 Mar–6 Apr 1930:</strong> Dandi March (240 mi, 78)</div>\n      <div>&#x2713; <strong>1st RTC (1930–31):</strong> INC boycotted; MacDonald</div>\n      <div>&#x2713; <strong>5 Mar 1931:</strong> Gandhi–Irwin Pact (Delhi Pact)</div>\n      <div>&#x2713; <strong>29 Mar 1931:</strong> Karachi INC — Patel (Fund. Rights)</div>\n      <div>&#x2713; <strong>2nd RTC (1931):</strong> Only RTC attended by Gandhi</div>\n      <div>&#x2713; <strong>3rd RTC (1932):</strong> White Paper &rarr; GoI Act 1935</div>\n      <div>&#x2713; <strong>16 Aug 1932:</strong> Communal Award (MacDonald)</div>\n      <div>&#x2713; <strong>24 Sep 1932:</strong> Poona Pact (71&rarr;148 seats, joint)</div>\n      <div>&#x2713; <strong>Ambedkar (1927):</strong> Mahad Satyagraha &amp; all 3 RTCs</div>\n      <div>&#x2713; <strong>Ambedkar Parties:</strong> ILP (1936) &amp; SCF (1942)</div>\n      <div>&#x2713; <strong>Harijan (1932–33):</strong> Sevak Sangh &amp; weekly paper</div>\n      <div>&#x2713; <strong>Viceroy (1931–36):</strong> Lord Willingdon</div>\n    </div>\n  </div>\n\n  \n</div>",
    "keyTakeaways": [
      "Civil Disobedience Movement (CDM) began with the Dandi March (12 March – 6 April 1930; 240 miles, 78 followers) from Sabarmati Ashram to Dandi, breaking the British salt tax monopoly.",
      "Regional Salt Satyagraha heroes: C. Rajagopalachari (Vedaranyam, TN), K. Kelappan (Payyanur, Kerala), Khan Abdul Ghaffar Khan (Khudai Khidmatgar / Red Shirts, NWFP), Rani Gaidinliu (Nagaland), and Sarojini Naidu (Dharasana).",
      "1st RTC (Nov 1930–Jan 1931): INC boycotted; Ambedkar, Jinnah, Sapru & Princely States attended.",
      "Gandhi–Irwin Pact / Delhi Pact (5 March 1931) suspended CDM so Gandhi could attend the 2nd RTC; Karachi INC (March 1931, President: Sardar Patel) adopted Fundamental Rights & National Economic Programme.",
      "2nd RTC (Sep–Dec 1931): Only RTC attended by Gandhi/INC; deadlocked over separate electorates for minorities & Depressed Classes.",
      "Communal Award (Aug 1932, PM Ramsay MacDonald) triggered Gandhi's fast unto death at Yerwada Jail, resolved by the Poona Pact (24 Sep 1932): joint electorates with 148 provincial reserved seats (up from 71) and 18% Central seats.",
      "Dr. B. R. Ambedkar attended ALL THREE RTCs, led Mahad Satyagraha (1927), founded Bahishkrit Hitakarini Sabha (1924), Independent Labour Party (1936), Scheduled Castes Federation (1942), and chaired the Constitution Drafting Committee.",
      "3rd RTC (Nov–Dec 1932) led to the White Paper (1933) and GoI Act 1935; Lord Willingdon (1931–36) presided over 2nd & 3rd RTCs, Communal Award, Poona Pact, and GoI Act 1935."
    ],
    "quiz": [
      {
        "question": "What was the primary aim of the Dandi March (1930) initiated by Mahatma Gandhi?",
        "options": [
          "Demand for separate electorates",
          "Promotion of village handicrafts",
          "Protest against the salt tax imposed by the British",
          "Establishment of new political parties"
        ],
        "correctIndex": 2,
        "explanation": "The 240-mile march from Sabarmati to Dandi (12 Mar – 6 Apr 1930) broke the British salt monopoly and launched the Civil Disobedience Movement.",
        "examTag": "DSSSB MTS 2026",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/what-of-the-following-was-the-primary-aim-of-the-d--6aa406110918fd48be966a32"
      },
      {
        "question": "The Poona Pact of September 1932 was signed between Mahatma Gandhi (represented by Malaviya) and whom?",
        "options": [
          "C. Rajagopalachari",
          "Muhammad Ali Jinnah",
          "Dr. B. R. Ambedkar",
          "Jawaharlal Nehru"
        ],
        "correctIndex": 2,
        "explanation": "Signed on 24 Sep 1932 at Yerwada Jail, Poona, it replaced separate electorates for Depressed Classes with joint electorates and 148 reserved seats.",
        "examTag": "DSSSB ASO 2026",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/the-historic-poona-pact-of-september-1932-which-r--6adc53dd511cf23addd6797a"
      },
      {
        "question": "The Communal Award announced by British PM Ramsay MacDonald (1932) was the result of which conference?",
        "options": [
          "2nd Round Table Conference",
          "1st Round Table Conference",
          "GoI Act 1919",
          "Poona Pact 1932"
        ],
        "correctIndex": 0,
        "explanation": "Following the deadlock over minority representation at the 2nd RTC (1931), Ramsay MacDonald issued the Communal Award (August 1932).",
        "examTag": "UPSSSC PET 2023",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/the-communal-award-coined-by-the-british-prime-min--654071b922211d71cc84e487"
      },
      {
        "question": "Who led the Salt Satyagraha march from Tiruchirappalli to Vedaranyam in Tamil Nadu (1930)?",
        "options": [
          "K. Kelappan",
          "C. Rajagopalachari",
          "Sardar Patel",
          "Sarojini Naidu"
        ],
        "correctIndex": 1,
        "explanation": "Rajaji led the Vedaranyam March in TN; K. Kelappan led the Payyanur march in Kerala.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who led the 'Khudai Khidmatgar' (Red Shirts) movement in the North-West Frontier Province?",
        "options": [
          "Maulana Azad",
          "Khan Abdul Ghaffar Khan",
          "Shaukat Ali",
          "Muhammad Iqbal"
        ],
        "correctIndex": 1,
        "explanation": "'Frontier Gandhi' Khan Abdul Ghaffar Khan organised the peaceful Pashtun Red Shirts supporting CDM.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which Indian leader attended ALL THREE Round Table Conferences in London (1930–1932)?",
        "options": [
          "Mahatma Gandhi",
          "Dr. B. R. Ambedkar",
          "Jawaharlal Nehru",
          "Sardar Patel"
        ],
        "correctIndex": 1,
        "explanation": "Dr. B. R. Ambedkar and Tej Bahadur Sapru attended all three RTCs; Gandhi attended only the 2nd RTC.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who presided over the historic Karachi INC Session (March 1931) that adopted Fundamental Rights resolutions?",
        "options": [
          "Jawaharlal Nehru",
          "Sardar Vallabhbhai Patel",
          "Motilal Nehru",
          "Subhas Chandra Bose"
        ],
        "correctIndex": 1,
        "explanation": "Sardar Patel chaired Karachi (1931), which endorsed the Gandhi–Irwin Pact and passed Fundamental Rights & Economic Programme.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "On which date was the Gandhi–Irwin Pact signed?",
        "options": [
          "6 April 1930",
          "5 March 1931",
          "24 September 1932",
          "16 August 1932"
        ],
        "correctIndex": 1,
        "explanation": "The Gandhi–Irwin (Delhi) Pact was signed on 5 March 1931, clearing the way for Gandhi's participation in the 2nd RTC.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "How many chosen followers accompanied Mahatma Gandhi from Sabarmati Ashram on the Dandi March?",
        "options": [
          "52",
          "78",
          "100",
          "120"
        ],
        "correctIndex": 1,
        "explanation": "Gandhi began the 240-mile march on 12 March 1930 with 78 trusted Ashram followers.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who led the famous non-violent raid on the Dharasana Salt Works (May 1930) after Gandhi's arrest?",
        "options": [
          "Annie Besant",
          "Sarojini Naidu",
          "Aruna Asaf Ali",
          "Sucheta Kripalani"
        ],
        "correctIndex": 1,
        "explanation": "Sarojini Naidu led the Dharasana raid, famously documented by American journalist Webb Miller.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Under the Poona Pact (1932), reserved seats for Depressed Classes in provincial legislatures were raised from 71 to:",
        "options": [
          "100",
          "124",
          "148",
          "175"
        ],
        "correctIndex": 2,
        "explanation": "Provincial reserved seats rose from 71 (Communal Award) to 148 under joint electorates (and 18% in Central Assembly).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who fought the British in Manipur/Nagaland during CDM and was given the title 'Rani' by Jawaharlal Nehru?",
        "options": [
          "Rani Lakshmibai",
          "Rani Gaidinliu",
          "Begum Hazrat Mahal",
          "Rani Velu Nachiyar"
        ],
        "correctIndex": 1,
        "explanation": "13-year-old Naga spiritual leader Gaidinliu joined the Heraka movement against British rule and was jailed from 1932 to 1947.",
        "examTag": "Practice MCQ",
        "isPyq": false
      }
    ]
  },
  {
    "id": "ch-history-18",
    "moduleId": "mod-modern-history",
    "slug": "government-of-india-act-1935-and-1937-elections",
    "chapterNumber": 19,
    "title": "Government of India Act 1935 & Provincial Elections (1937)",
    "summary": "Blueprint of the 1950 Constitution: All-India Federation, Provincial Autonomy, three legislative lists, RBI & Federal Court, plus the 1937 provincial elections and 28-month Congress ministries.",
    "readTimeMinutes": 7,
    "sortOrder": 190,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">1. Government of India Act, 1935 — Core Features</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li>Emerged from the 3 Round Table Conferences, White Paper (1933) &amp; Linlithgow Joint Committee</li>\n        <li><strong>Proposed All-India Federation:</strong> British provinces + princely states (<em>never came into force</em> as princes stayed out)</li>\n        <li><strong>Provincial Autonomy:</strong> <mark class=\"hand-green\">Abolished provincial Dyarchy</mark>; responsible ministries in <strong>11 provinces</strong> (came into force 1937)</li>\n        <li><strong>Central Dyarchy:</strong> Proposed (Reserved vs Transferred) — <em>never implemented</em></li>\n        <li><strong>Three Lists:</strong> <mark>Federal (59)</mark>, <mark class=\"hand-blue\">Provincial (54)</mark>, <mark class=\"hand-green\">Concurrent (36)</mark>; residuary powers with <strong>Viceroy</strong></li>\n      </ul>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">Famous Quotes on 1935 Act</span>\n      <b>J. L. Nehru:</b> <em>&ldquo;A machine with strong brakes but no engine&rdquo;</em><br />\n      <b>Jinnah:</b> <em>&ldquo;Thoroughly rotten, fundamentally bad&rdquo;</em>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">2. New Institutions &amp; Territorial Changes</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Institution / Change</th>\n        <th>Exam Fact</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Reserve Bank of India</strong></td><td>Established (RBI Act 1934 / started <strong>1 April 1935</strong>) to control currency &amp; credit</td></tr>\n      <tr><td><strong>Federal Court (1937)</strong></td><td>Apex court in Delhi (predecessor to Supreme Court)</td></tr>\n      <tr><td><strong>PSC System</strong></td><td>Federal PSC, Provincial PSC &amp; Joint PSC for 2+ provinces</td></tr>\n      <tr><td><strong>Bicameral Provinces (6/11)</strong></td><td>Bengal, Bombay, Madras, Bihar, Assam &amp; United Provinces</td></tr>\n      <tr><td><strong>Burma &amp; New Provinces</strong></td><td><strong>Burma separated (1937)</strong>; Sindh (from Bombay) &amp; Orissa (from Bihar) created</td></tr>\n      <tr><td><strong>Separate Electorates</strong></td><td>Extended to <strong>Depressed Classes (SCs), Women &amp; Workers</strong>; franchise ~10% of population</td></tr>\n    </tbody>\n  </table>\n\n  <h2 class=\"hand-sec\">3. Provincial Elections of 1937 &amp; 28-Month Rule</h2>\n      <figure class=\"hand-float-fig\"><img src=\"/learn/history-leaders/rajendra-prasad.jpg\" alt=\"Rajendra Prasad\" loading=\"lazy\" /><figcaption>Rajendra Prasad<span>INC President</span></figcaption></figure>\n  \n\n  <ul class=\"hand-list hand-check\">\n    <li><strong>INC Performance:</strong> Swept elections across <strong>11 provinces</strong>; formed governments in <strong>8 provinces</strong> (incl. UP, Bihar, Madras, Bombay, CP, Orissa, NWFP, Assam coalition)</li>\n    <li><strong>Non-INC Govts:</strong> Bengal (<em>Krishak Praja Party + Muslim League</em>, Fazlul Huq) &middot; Punjab (<em>Unionist Party</em>, Sikandar Hayat Khan) &middot; Sindh</li>\n    <li><strong>Key Work:</strong> Released political prisoners, passed tenancy/debt-relief laws, lifted press bans, initiated Wardha education scheme</li>\n    <li><strong>Resignation (Oct–Nov 1939):</strong> Congress ministries resigned after Viceroy Linlithgow declared India at war (WWII) without consulting Indians &rarr; Jinnah observed <mark class=\"hand-pink\">&ldquo;Day of Deliverance&rdquo; (22 Dec 1939)</mark></li>\n  </ul>\n\n  <h2 class=\"hand-sec\">4. Pirpur Committee (1938)</h2>\n  <ul class=\"hand-list hand-check\">\n    <li><strong>Formed By:</strong> All-India Muslim League in <strong>1938</strong> under <strong>Raja Syed Mohammad Mehdi</strong> (of Pirpur)</li>\n    <li><strong>Purpose:</strong> Compiled the <em>Pirpur Report</em> alleging grievances and &ldquo;excesses&rdquo; against Muslims under Congress provincial ministries (followed later by the <em>Shareef Report</em> in Bihar &amp; <em>Fazlul Huq Report</em> in Bengal)</li>\n    <li><strong>Political Impact:</strong> Widened the gulf between Congress and Muslim League, setting the stage for the <strong>Day of Deliverance (22 Dec 1939)</strong> and the <strong>Pakistan Resolution (1940)</strong></li>\n  </ul>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">5. Demand for Pakistan &amp; Lahore Session of Muslim League (1940)</h2>\n      <figure class=\"hand-float-fig\"><img src=\"/learn/history-leaders/muhammad-ali-jinnah.jpg\" alt=\"M. A. Jinnah\" loading=\"lazy\" /><figcaption>M. A. Jinnah<span>Lahore, 1940</span></figcaption></figure>\n  \n\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>1930 — Muhammad Iqbal:</strong> At the Allahabad Muslim League session, poet-philosopher Iqbal envisioned a consolidated Muslim state in NW India</li>\n        <li><strong>1933 — Chaudhary Rahmat Ali:</strong> Coined the name <strong>&ldquo;Pakistan&rdquo;</strong> in his pamphlet <em>&ldquo;Now or Never&rdquo;</em> (P=Punjab, A=Afghania/NWFP, K=Kashmir, S=Sindh, TAN=Balochistan)</li>\n        <li><strong>23 March 1940 — Lahore Session of Muslim League:</strong> Adopted the historic <mark class=\"hand-pink\">Pakistan Resolution (Lahore Resolution)</mark>. Presided over by <strong>M. A. Jinnah</strong>; moved by <strong>A. K. Fazlul Huq</strong>; demanded independent Muslim-majority states in the NW and Eastern zones of India</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval\">\n      <strong>Pakistan Chronology</strong>\n      <div style=\"text-align:left;display:inline-block;line-height:1.58;\">\n        <b>1930:</b> Iqbal (Allahabad)<br />\n        <b>1933:</b> Rahmat Ali (coined name)<br />\n        <b>1938:</b> Pirpur Committee<br />\n        <b>1940:</b> Lahore Resolution\n      </div>\n    </div>\n  </div>\n\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>3 Lists:</strong> 59 / 54 / 36 (Residuary: Viceroy)</div>\n      <div>&#x2713; <strong>1935/1937:</strong> RBI &amp; Federal Court</div>\n      <div>&#x2713; <strong>1937 Polls:</strong> INC ruled 8 of 11 provinces</div>\n      <div>&#x2713; <strong>1938:</strong> Pirpur Committee (Muslim League)</div>\n      <div>&#x2713; <strong>22 Dec 1939:</strong> Day of Deliverance</div>\n      <div>&#x2713; <strong>23 Mar 1940:</strong> Lahore Pakistan Resolution</div>\n    </div>\n  </div>\n\n  \n</div>",
    "keyTakeaways": [
      "The GoI Act 1935 abolished provincial Dyarchy and introduced Provincial Autonomy; it proposed an All-India Federation and central Dyarchy (neither implemented).",
      "Divided legislative powers into three lists: Federal (59), Provincial (54), and Concurrent (36); residuary powers stayed with the Viceroy.",
      "Set up the Reserve Bank of India (1935), Federal Court (1937), Federal/Provincial/Joint PSCs, and separated Burma (1937) from India.",
      "In the 1937 provincial elections (11 provinces), Congress formed ministries in 8 provinces (initially 7, soon 8) and resigned in October 1939 over India's forced entry into WWII."
    ],
    "quiz": [
      {
        "question": "Which Act abolished Dyarchy in the provinces and introduced Provincial Autonomy?",
        "options": [
          "Indian Councils Act 1909",
          "GoI Act 1919",
          "GoI Act 1935",
          "Indian Independence Act 1947"
        ],
        "correctIndex": 2,
        "explanation": "The GoI Act 1935 ended provincial Dyarchy and introduced Provincial Autonomy across 11 provinces from 1937.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Under the GoI Act 1935, how were subjects divided among the three legislative lists?",
        "options": [
          "Federal 59, Provincial 54, Concurrent 36",
          "Federal 97, Provincial 66, Concurrent 47",
          "Federal 45, Provincial 45, Concurrent 45",
          "Federal 50, Provincial 50, Concurrent 20"
        ],
        "correctIndex": 0,
        "explanation": "The 1935 Act created Federal (59), Provincial (54), and Concurrent (36) lists; residuary powers remained with the Viceroy.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Under the GoI Act 1935, in whom were residuary legislative powers vested?",
        "options": [
          "Central Legislature",
          "Provincial Legislatures",
          "Viceroy (Governor-General)",
          "Federal Court"
        ],
        "correctIndex": 2,
        "explanation": "Unlike the 1950 Constitution (Parliament), the 1935 Act gave residuary powers directly to the Viceroy.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who famously criticised the GoI Act 1935 as 'a machine with strong brakes but no engine'?",
        "options": [
          "Mahatma Gandhi",
          "Jawaharlal Nehru",
          "M. A. Jinnah",
          "Dr. B. R. Ambedkar"
        ],
        "correctIndex": 1,
        "explanation": "Nehru criticised the Act's extensive Viceroy/Governor safeguards; Jinnah called it 'thoroughly rotten, fundamentally bad'.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which country was separated from British India in 1937 under the GoI Act 1935?",
        "options": [
          "Ceylon (Sri Lanka)",
          "Burma (Myanmar)",
          "Nepal",
          "Afghanistan"
        ],
        "correctIndex": 1,
        "explanation": "Burma was separated from India in 1937; Sindh and Orissa became new provinces.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "In how many of the 11 provinces did the Congress form ministries following the 1937 provincial elections?",
        "options": [
          "4 provinces",
          "6 provinces",
          "8 provinces",
          "All 11 provinces"
        ],
        "correctIndex": 2,
        "explanation": "INC initially formed ministries in 7 provinces and soon reached 8 of 11 provinces.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which party formed the provincial ministry in Punjab after the 1937 elections?",
        "options": [
          "Indian National Congress",
          "Unionist Party (Sikandar Hayat Khan)",
          "Muslim League alone",
          "Akali Dal"
        ],
        "correctIndex": 1,
        "explanation": "The Unionist Party won Punjab; Fazlul Huq's Krishak Praja Party + League coalition governed Bengal.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Why did Congress provincial ministries resign en masse in October–November 1939?",
        "options": [
          "Loss of majority",
          "Viceroy Linlithgow declared India at war (WWII) without consulting Indians",
          "Communal Award",
          "Economic depression"
        ],
        "correctIndex": 1,
        "explanation": "Britain dragged India into WWII unilaterally, prompting the 28-month Congress ministries to resign.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which day did M. A. Jinnah and the Muslim League observe on 22 December 1939 after Congress resigned?",
        "options": [
          "Direct Action Day",
          "Day of Deliverance",
          "Pakistan Day",
          "Khilafat Day"
        ],
        "correctIndex": 1,
        "explanation": "The Muslim League celebrated 22 December 1939 as 'Day of Deliverance' from Congress rule.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which key central bank was established in 1935 to control currency and credit in India?",
        "options": [
          "State Bank of India",
          "Reserve Bank of India (RBI)",
          "Imperial Bank",
          "Federal Bank"
        ],
        "correctIndex": 1,
        "explanation": "RBI commenced operations on 1 April 1935 under the RBI Act 1934 / GoI Act 1935 framework.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "When did the Federal Court of India (predecessor to the Supreme Court) start functioning?",
        "options": [
          "1935",
          "1937",
          "1947",
          "1950"
        ],
        "correctIndex": 1,
        "explanation": "The Federal Court of India opened in Delhi in October 1937.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Roughly what percentage of the total British Indian population received voting rights under the GoI Act 1935?",
        "options": [
          "About 2%",
          "About 10%",
          "About 50%",
          "100% universal franchise"
        ],
        "correctIndex": 1,
        "explanation": "Franchise widened modestly to roughly 10% of the total population (based on property/tax/education).",
        "examTag": "Practice MCQ",
        "isPyq": false
      }
    ]
  },
  {
    "id": "ch-history-19",
    "moduleId": "mod-modern-history",
    "slug": "wwii-august-offer-cripps-and-quit-india-1939-1944",
    "chapterNumber": 20,
    "title": "WWII, August Offer, Cripps & Quit India (1939–1944)",
    "summary": "India in WWII: August Offer (1940), Individual Satyagraha (Vinoba Bhave), Cripps Mission (1942 — 'post-dated cheque'), Quit India Movement (8 Aug 1942, 'Do or Die'), underground radio, parallel governments, and C. R. Formula (1944).",
    "readTimeMinutes": 9,
    "sortOrder": 200,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <h2 class=\"hand-sec\">1. August Offer (8 August 1940)</h2>\n  <div class=\"hand-row\">\n    <div>\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>Announced by:</strong> Viceroy <strong>Lord Linlithgow</strong> on <strong>8 August 1940</strong> to gain Indian cooperation during WWII</li>\n        <li><strong>Key Proposals:</strong> Promised <strong>Dominion Status</strong> after WWII · Expansion of Viceroy's Executive Council · Creation of a War Advisory Council · <mark>1st official recognition</mark> of Indians' right to frame their own Constitution</li>\n        <li><strong>Catch (Minority Veto):</strong> Stated no future constitution would be adopted without the consent of minorities &mdash; <em>effectively giving Jinnah/League a veto</em></li>\n        <li><strong>Outcome:</strong> Rejected by Congress (<em>Nehru: &ldquo;dead as a doornail&rdquo;</em>) and Muslim League</li>\n      </ul>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">Gandhi on Cripps (1942)</span>\n      <em>&ldquo;A post-dated cheque drawn on a crashing bank.&rdquo;</em><br />\n      No immediate transfer of power &amp; provinces allowed to opt out!\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">2. Individual Satyagraha (October 1940 — Delhi Chalo)</h2>\n  <ul class=\"hand-list hand-check\">\n    <li><strong>Why Launched:</strong> Gandhi launched this limited, non-violent protest against India's forced participation in WWII and to affirm the <strong>right to freedom of speech</strong> without destabilising Britain's war effort</li>\n    <li><strong>First Three Satyagrahis:</strong> 1st: <mark class=\"hand-green\">Acharya Vinoba Bhave</mark> (Paunar, Maharashtra) · 2nd: <strong>Jawaharlal Nehru</strong> · 3rd: <em>Brahma Dutt</em></li>\n    <li><strong>Also Known As:</strong> <strong>Delhi Chalo Movement</strong> (satyagrahis marched toward Delhi making anti-war speeches)</li>\n  </ul>\n\n  <h2 class=\"hand-sec\">3. Cripps Mission (March 1942)</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Feature</th>\n        <th>Proposal &amp; Why It Failed</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Head</strong></td><td><strong>Sir Stafford Cripps</strong> (to secure Indian WWII cooperation after Japan captured Singapore &amp; Rangoon)</td></tr>\n      <tr><td><strong>Offers</strong></td><td><strong>Indian Union with Dominion Status</strong> + Constituent Assembly <em>after WWII</em> (indirectly elected + princes)</td></tr>\n      <tr><td><strong>Opt-out Clause</strong></td><td>Any province unwilling to join could frame a separate constitution &rarr; <em>seed of Partition</em></td></tr>\n      <tr><td><strong>Result</strong></td><td>Rejected by BOTH Congress &amp; Muslim League &rarr; directly triggered <strong>Quit India Movement</strong></td></tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">4. Quit India Movement (8 August 1942) &amp; Parallel Governments</h2>\n      <ul class=\"hand-list\">\n        <li><strong>Date &amp; Venue:</strong> <mark class=\"hand-pink\">8 August 1942</mark>, <strong>Gowalia Tank Maidan</strong> (August Kranti Maidan), Bombay</li>\n        <li><strong>Slogan:</strong> <strong>&ldquo;Do or Die&rdquo; (<em>Karo Ya Maro</em>)</strong> &mdash; drafted resolution moved by J. L. Nehru (after Wardha CWC)</li>\n        <li><strong>9 Aug Arrests:</strong> <em>Operation Zero Hour</em> jailed top leaders overnight &rarr; leaderless mass uprising</li>\n        <li><strong>Underground Network:</strong> <strong>Aruna Asaf Ali</strong> (hoisted flag at Gowalia Tank), <strong>Usha Mehta</strong> (Secret Congress Radio), Jayaprakash Narayan, Ram Manohar Lohia</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval-green\">\n      <strong>Did NOT Join Quit India</strong>\n      Muslim League, Communist Party of India (CPI), Hindu Mahasabha &amp; Princely States.\n    </div>\n  </div>\n\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Place</th>\n        <th>Name / Leader</th>\n        <th>Highlight</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Ballia (UP, Aug 1942)</strong></td><td><strong>Chittu Pandey</strong></td><td>First parallel govt (lasted 1 week)</td></tr>\n      <tr><td><strong>Tamluk (Midnapore, WB)</strong></td><td><strong>Jatiya Sarkar</strong> (Satish Samanta)</td><td>Relief during 1943 famine; <em>Vidyut Vahini</em></td></tr>\n      <tr><td><strong>Satara (Maharashtra)</strong></td><td><strong>Prati Sarkar</strong> (Y. B. Chavan, Nana Patil)</td><td>Longest-lasting (1943–45); <em>Nyayadan Mandals</em></td></tr>\n    </tbody>\n  </table>\n\n  <p><em>Note:</em> In <strong>1944</strong>, C. Rajagopalachari proposed the <strong>C. R. Formula</strong> (plebiscite in Muslim-majority areas) to resolve the INC–League deadlock, but <em>Gandhi–Jinnah talks (Sep 1944)</em> failed.</p>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">5. Lord Linlithgow (1936–1943) — Key Events</h2>\n      <ul class=\"hand-list hand-check\">\n        <li><strong>Longest-Serving Viceroy:</strong> Served <strong>7+ years (1936–1943)</strong></li>\n        <li><strong>Major Events:</strong> 1937 Provincial Elections · WWII outbreak (1939) &amp; INC resignation · <strong>Lahore Resolution (1940)</strong> · <strong>August Offer (1940)</strong> · <strong>Cripps Mission (1942)</strong> · <strong>Quit India Movement (1942)</strong> · <strong>Great Bengal Famine (1943)</strong></li>\n      </ul>\n    </div>\n    <div class=\"hand-oval-blue\">\n      <strong>Viceroy Anchor: 1936–43</strong>\n      <div style=\"line-height:1.55;\">\n        <b>Lord Linlithgow</b> = longest-serving Viceroy (WWII, August Offer, Cripps &amp; Quit India).\n      </div>\n    </div>\n  </div>\n\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>1940:</strong> Aug Offer + Vinoba Bhave (1st Sat.)</div>\n      <div>&#x2713; <strong>Mar 1942:</strong> Cripps Mission (failed)</div>\n      <div>&#x2713; <strong>8 Aug 1942:</strong> Quit India (&ldquo;Do or Die&rdquo;)</div>\n      <div>&#x2713; <strong>Parallel Govts:</strong> Ballia, Tamluk, Satara</div>\n      <div>&#x2713; <strong>1944:</strong> C. R. Formula (Gandhi–Jinnah talks)</div>\n      <div>&#x2713; <strong>Viceroy (1936–43):</strong> Lord Linlithgow</div>\n    </div>\n  </div>\n</div>",
    "keyTakeaways": [
      "August Offer (8 Aug 1940, Lord Linlithgow) recognised for the first time Indians' right to frame their own Constitution; rejected by Congress → launched Individual Satyagraha (1st: Vinoba Bhave, 2nd: J. L. Nehru).",
      "Cripps Mission (March 1942, Sir Stafford Cripps) offered post-war Dominion Status and a Constituent Assembly; Gandhi called it 'a post-dated cheque on a crashing bank'.",
      "The Quit India Resolution was adopted on 8 August 1942 at Gowalia Tank Maidan (August Kranti Maidan), Bombay; Gandhi gave the slogan 'Do or Die' ('Karo Ya Maro').",
      "Parallel governments (Prati Sarkar) sprang up at Ballia (Chittu Pandey), Tamluk (Jatiya Sarkar), and Satara (Y. B. Chavan & Nana Patil); Usha Mehta ran Underground Congress Radio."
    ],
    "quiz": [
      {
        "question": "The Quit India Movement (1942) was launched in immediate response to the failure of:",
        "options": [
          "Cabinet Mission Plan",
          "Cripps Proposals",
          "Simon Commission Report",
          "Wavell Plan"
        ],
        "correctIndex": 1,
        "explanation": "After the Cripps Mission (March 1942) failed to offer immediate self-rule, Congress launched the Quit India Movement in August 1942.",
        "examTag": "UPSC CSE Prelims 2013",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/quit-india-movement-was-launched-in-response-to--602660083fa6c47431aa51ec"
      },
      {
        "question": "With reference to 8th August 1942 in Indian history, which statement is correct?",
        "options": [
          "The Quit India Resolution was adopted by the AICC",
          "Viceroy's Executive Council was expanded",
          "Congress ministries resigned in seven provinces",
          "Cripps proposed Dominion Status after WWII"
        ],
        "correctIndex": 0,
        "explanation": "On 8 August 1942, the AICC adopted the Quit India Resolution at Gowalia Tank Maidan, Bombay, with Gandhi's 'Do or Die' call.",
        "examTag": "UPSC CSE Prelims 2021",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/with-reference-to-8th-august-1942-in-indian-histo--6162a38c0ca0ce6bb7418257"
      },
      {
        "question": "Who famously termed the Cripps Mission (1942) 'a post-dated cheque drawn on a crashing bank'?",
        "options": [
          "Jawaharlal Nehru",
          "Mahatma Gandhi",
          "Subhas Chandra Bose",
          "Sardar Patel"
        ],
        "correctIndex": 1,
        "explanation": "Gandhi dismissed post-war Dominion Status from a beleaguered wartime Britain as a post-dated cheque.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who was the FIRST Individual Satyagrahi chosen by Mahatma Gandhi in October 1940?",
        "options": [
          "Jawaharlal Nehru",
          "Acharya Vinoba Bhave",
          "Brahma Dutt",
          "Sardar Patel"
        ],
        "correctIndex": 1,
        "explanation": "1st: Vinoba Bhave; 2nd: Jawaharlal Nehru; 3rd: Brahma Dutt.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who operated the secret Underground Congress Radio during the Quit India Movement (1942)?",
        "options": [
          "Sarojini Naidu",
          "Usha Mehta",
          "Annie Besant",
          "Sucheta Kripalani"
        ],
        "correctIndex": 1,
        "explanation": "Usha Mehta ran the clandestine Congress Radio broadcasting Quit India news from Bombay.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who hoisted the Indian National Flag at Gowalia Tank Maidan on 9 August 1942 after top leaders were arrested?",
        "options": [
          "Aruna Asaf Ali",
          "Matangini Hazra",
          "Kanaklata Barua",
          "Vijaya Lakshmi Pandit"
        ],
        "correctIndex": 0,
        "explanation": "Aruna Asaf Ali ('Grand Old Lady of Independence') hoisted the tricolour under tear-gas shells.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which Viceroy announced the 'August Offer' on 8 August 1940?",
        "options": [
          "Lord Irwin",
          "Lord Willingdon",
          "Lord Linlithgow",
          "Lord Wavell"
        ],
        "correctIndex": 2,
        "explanation": "Lord Linlithgow made the August Offer acknowledging for the first time Indians' right to frame their Constitution.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which parallel government formed during Quit India (1943–45) was the longest-lasting?",
        "options": [
          "Ballia (Chittu Pandey)",
          "Tamluk (Jatiya Sarkar)",
          "Satara (Prati Sarkar)",
          "Talcher"
        ],
        "correctIndex": 2,
        "explanation": "Satara's Prati Sarkar led by Y. B. Chavan and Nana Patil functioned until 1945.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which political group did NOT support the Quit India Movement of 1942?",
        "options": [
          "Congress Socialist Party",
          "Students & Peasants",
          "Muslim League & CPI",
          "Underground workers"
        ],
        "correctIndex": 2,
        "explanation": "Both the Muslim League and Communist Party of India (CPI) stayed out of Quit India.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "At which March 1940 session did the Muslim League pass the Pakistan Resolution?",
        "options": [
          "Calcutta",
          "Lahore",
          "Karachi",
          "Lucknow"
        ],
        "correctIndex": 1,
        "explanation": "The Lahore Resolution (23 March 1940) demanded independent states for Muslim-majority zones.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "What was the codename of the British police sweep that arrested top Congress leaders on 9 August 1942?",
        "options": [
          "Operation Polo",
          "Operation Zero Hour",
          "Operation Vijay",
          "Operation Blue Star"
        ],
        "correctIndex": 1,
        "explanation": "Operation Zero Hour detained Gandhi, Nehru, Patel, and Azad before dawn on 9 August 1942.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who proposed the 1944 'Formula' offering a post-war plebiscite in Muslim-majority areas to bridge the INC–League deadlock?",
        "options": [
          "Tej Bahadur Sapru",
          "C. Rajagopalachari",
          "Bhulabhai Desai",
          "Sardar Patel"
        ],
        "correctIndex": 1,
        "explanation": "The C. R. Formula (1944) formed the basis for the unsuccessful Gandhi–Jinnah talks (Sept 1944).",
        "examTag": "Practice MCQ",
        "isPyq": false
      }
    ]
  },
  {
    "id": "ch-history-20",
    "moduleId": "mod-modern-history",
    "slug": "subhas-chandra-bose-ina-and-wavell-plan-1941-1945",
    "chapterNumber": 21,
    "title": "Subhas Chandra Bose, INA & Wavell Plan (1941–1945)",
    "summary": "Haripura (1938) & Tripuri (1939) sessions, Forward Bloc (1939), Netaji's escape, formation & reorganisation of INA (Azad Hind Fauj), Provisional Govt of Free India, Red Fort Trials (1945), and the Wavell Plan / Simla Conference.",
    "readTimeMinutes": 8,
    "sortOrder": 210,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  [[visual:history-ina-campaign-map]]\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">1. Haripura, Tripuri &amp; Forward Bloc (1938–1939)</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>Haripura INC (1938):</strong> President <strong>S. C. Bose</strong>; set up <em>National Planning Committee</em> (chaired by J. L. Nehru)</li>\n        <li><strong>Tripuri Crisis (1939):</strong> Bose defeated Gandhi's candidate <strong>Pattabhi Sitaramayya</strong> (&ldquo;Pattabhi's defeat is my defeat&rdquo;). Bose resigned &rarr; <em>Rajendra Prasad</em> became President</li>\n        <li><strong>Forward Bloc (May 1939):</strong> Founded by <mark>Subhas Chandra Bose</mark> as a left-wing bloc within Congress</li>\n        <li><strong>Great Escape (Jan 1941):</strong> Escaped Calcutta house arrest via Peshawar &rarr; Kabul &rarr; Moscow &rarr; <strong>Berlin</strong> (<em>Free India Legion</em>; greeted as <strong>Netaji</strong>)</li>\n      </ul>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">Exam Distinction!</span>\n      <b>INA Founder (1942):</b> Capt. Mohan Singh<br />\n      <b>Political Architect:</b> Rash Behari Bose (Indian Independence League)<br />\n      <b>Supreme Reorganiser (1943):</b> Subhas Chandra Bose\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">2. Azad Hind Fauj &amp; Provisional Government (1943–1944)</h2>\n      <figure class=\"hand-float-fig\"><img src=\"/learn/history-leaders/subhas-chandra-bose.jpg\" alt=\"Subhas Chandra Bose\" loading=\"lazy\" /><figcaption>Subhas Chandra Bose<span>Netaji & INA</span></figcaption></figure>\n  \n\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Milestone</th>\n        <th>Date &amp; Details</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Singapore Takeover</strong></td><td><strong>July–Oct 1943:</strong> Bose took command from Rash Behari Bose; founded <strong>Provisional Govt of Free India (21 Oct 1943)</strong></td></tr>\n      <tr><td><strong>Women's Regiment</strong></td><td><mark class=\"hand-pink\">Rani Jhansi Regiment</mark> led by <strong>Capt. Lakshmi Sahgal</strong></td></tr>\n      <tr><td><strong>Andaman &amp; Nicobar</strong></td><td>Handed over by Japan; renamed <strong>Shaheed &amp; Swaraj Islands</strong> (Dec 1943)</td></tr>\n      <tr><td><strong>1944 Campaign</strong></td><td>Advanced through Burma to <strong>Moirang (Manipur)</strong>, Imphal &amp; Kohima; Japan's retreat halted offensive</td></tr>\n      <tr><td><strong>Famous Slogans</strong></td><td><em>&ldquo;Dilli Chalo&rdquo;</em>, <em>&ldquo;Jai Hind&rdquo;</em>, <em>&ldquo;Give me blood, and I shall give you freedom&rdquo;</em>; first called Gandhi <strong>&ldquo;Father of the Nation&rdquo;</strong> (July 1944 radio)</td></tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">3. C. Rajagopalachari Formula (1944)</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li>Proposed a post-war plebiscite in Muslim-majority NW/NE areas if the League backed independence; <em>Gandhi–Jinnah talks (Sep 1944)</em> failed</li>\n      </ul>\n      <h2 class=\"hand-sec\">4. Desai–Liaquat Pact (1945)</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li>Secret formula between <strong>Bhulabhai Desai</strong> (Congress) &amp; <strong>Liaquat Ali Khan</strong> (Muslim League) offering equal seats (parity) in an interim central government; <em>rejected by both parties</em></li>\n      </ul>\n      <h2 class=\"hand-sec\">5. Wavell Plan (June 1945) &amp; Red Fort INA Trials</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>Wavell Plan / Simla Conference (June 1945):</strong> Proposed fully Indian Executive Council (except Viceroy &amp; C-in-C) with equal Hindu–Muslim seats. <strong>Failed:</strong> Jinnah demanded <em>only</em> Muslim League nominate Muslim members</li>\n        <li><strong>Red Fort INA Trials (Nov 1945):</strong> Trio tried together — <mark class=\"hand-blue\">P. K. Sehgal, G. S. Dhillon &amp; Shah Nawaz Khan</mark> · Defence Committee: <em>Bhulabhai Desai</em> (chief counsel), Sapru, Katju, Nehru &amp; Asaf Ali</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval\">\n      <strong>6. Lord Wavell (1943–1947)</strong>\n      <div style=\"text-align:left;display:inline-block;line-height:1.58;\">\n        <b>1944:</b> C. R. Formula<br />\n        <b>1945:</b> Desai–Liaquat, Simla Conf. &amp; INA Trials<br />\n        <b>1946:</b> RIN Mutiny, Cabinet Mission, Direct Action Day &amp; Interim Govt\n      </div>\n    </div>\n  </div>\n\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>May 1939:</strong> Forward Bloc (S. C. Bose)</div>\n      <div>&#x2713; <strong>1942 / 1943:</strong> Mohan Singh &rarr; Bose INA</div>\n      <div>&#x2713; <strong>21 Oct 1943:</strong> Azad Hind Govt (Singapore)</div>\n      <div>&#x2713; <strong>1944 / 1945:</strong> C. R. Formula &amp; Desai–Liaquat</div>\n      <div>&#x2713; <strong>Nov 1945:</strong> Red Fort Trials (3 officers)</div>\n      <div>&#x2713; <strong>Viceroy (1943–47):</strong> Lord Wavell</div>\n    </div>\n  </div>\n\n  \n</div>",
    "keyTakeaways": [
      "Subhas Chandra Bose presided over Haripura (1938, National Planning Committee) and Tripuri (1939, defeating Pattabhi Sitaramayya), then resigned to found the All India Forward Bloc (May 1939).",
      "The INA (Azad Hind Fauj) was originally raised by Capt. Mohan Singh (1942, Singapore) and reorganised by Netaji in 1943 alongside the Provisional Government of Azad Hind.",
      "Famous brigades: Gandhi, Azad, Nehru, Subhas, and the all-women Rani Jhansi Regiment (Capt. Lakshmi Sahgal). Slogans: 'Dilli Chalo', 'Jai Hind', 'Give me blood...'.",
      "Wavell Plan & Simla Conference (June 1945) failed over Jinnah's demand that only the League nominate Muslims; the 1945 Red Fort INA Trials (Sehgal, Dhillon, Shah Nawaz) sparked mass unrest."
    ],
    "quiz": [
      {
        "question": "Who among the following national leaders founded the Forward Bloc in 1939?",
        "options": [
          "Subhas Chandra Bose",
          "Abul Kalam Azad",
          "Govind Ballabh Pant",
          "Jawaharlal Nehru"
        ],
        "correctIndex": 0,
        "explanation": "After resigning following the Tripuri Congress crisis, Subhas Chandra Bose launched the All India Forward Bloc in May 1939.",
        "examTag": "RPF SI CBT-I 2024",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/who-among-the-following-national-leaders-founded-t--676986df67835608f1e4f9c8"
      },
      {
        "question": "Who formed the 'Forward Bloc' in 1939?",
        "options": [
          "Jawaharlal Nehru",
          "Subhas Chandra Bose",
          "Vallabhbhai Patel",
          "Pattabhi Sitaramayya"
        ],
        "correctIndex": 1,
        "explanation": "Subhas Chandra Bose founded the Forward Bloc as a left-wing faction inside the Congress in May 1939.",
        "examTag": "AP Police Constable 2017",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/who-formed-the-forward-block-in-1939--6381d690dcc379eeae43bde6"
      },
      {
        "question": "Who originally conceived and raised the first Indian National Army (INA) in Singapore in 1942?",
        "options": [
          "Subhas Chandra Bose",
          "Captain Mohan Singh",
          "Rash Behari Bose",
          "Shah Nawaz Khan"
        ],
        "correctIndex": 1,
        "explanation": "Capt. Mohan Singh raised the 1st INA (1942); Netaji reorganised it in 1943 after Rash Behari Bose handed over leadership.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who commanded the all-women 'Rani Jhansi Regiment' of the Indian National Army?",
        "options": [
          "Aruna Asaf Ali",
          "Capt. Lakshmi Sahgal",
          "Sarojini Naidu",
          "Kalpana Datta"
        ],
        "correctIndex": 1,
        "explanation": "Capt. Lakshmi Sahgal led the Rani Jhansi Regiment under the Azad Hind Government.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Whom did Subhas Chandra Bose defeat in the 1939 Tripuri INC Presidential election?",
        "options": [
          "Rajendra Prasad",
          "Pattabhi Sitaramayya",
          "Jawaharlal Nehru",
          "Abul Kalam Azad"
        ],
        "correctIndex": 1,
        "explanation": "Bose defeated Gandhi's nominee Pattabhi Sitaramayya; after Bose resigned, Rajendra Prasad took over.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Where did Subhas Chandra Bose establish the Provisional Government of Free India (Azad Hind) on 21 October 1943?",
        "options": [
          "Tokyo",
          "Berlin",
          "Singapore",
          "Rangoon"
        ],
        "correctIndex": 2,
        "explanation": "Proclaimed at Singapore on 21 October 1943, later shifted headquarters to Rangoon.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "What names did Subhas Chandra Bose give to the Andaman and Nicobar Islands in December 1943?",
        "options": [
          "Swaraj & Bharat",
          "Shaheed & Swaraj",
          "Azad & Hind",
          "Netaji & Gandhi"
        ],
        "correctIndex": 1,
        "explanation": "Andaman was renamed 'Shaheed' and Nicobar 'Swaraj'.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who first addressed Mahatma Gandhi as 'Father of the Nation' in a 1944 radio broadcast?",
        "options": [
          "Jawaharlal Nehru",
          "Rabindranath Tagore",
          "Subhas Chandra Bose",
          "Sardar Patel"
        ],
        "correctIndex": 2,
        "explanation": "Bose addressed Gandhi as 'Father of the Nation' via Azad Hind Radio (July 1944).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which three INA officers were famously tried together at the Red Fort Trials (November 1945)?",
        "options": [
          "Bhagat Singh, Sukhdev, Rajguru",
          "P. K. Sehgal, G. S. Dhillon, Shah Nawaz Khan",
          "Mohan Singh, Rash Behari, Bose",
          "Bismil, Ashfaqulla, Roshan Singh"
        ],
        "correctIndex": 1,
        "explanation": "A Hindu (Sehgal), Sikh (Dhillon), and Muslim (Shah Nawaz Khan) tried together sparked nationwide unity.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who led the INA Defence Committee lawyers during the Red Fort Trials (1945)?",
        "options": [
          "Bhulabhai Desai",
          "M. A. Jinnah",
          "C. Rajagopalachari",
          "B. R. Ambedkar"
        ],
        "correctIndex": 0,
        "explanation": "Bhulabhai Desai led the defence panel alongside Tej Bahadur Sapru, K. N. Katju, and J. L. Nehru.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Why did the Simla Conference / Wavell Plan fail in June 1945?",
        "options": [
          "Gandhi refused to attend",
          "Jinnah insisted ONLY the Muslim League could nominate Muslim members to the Executive Council",
          "Japan bombed Simla",
          "Princely states vetoed it"
        ],
        "correctIndex": 1,
        "explanation": "Congress rejected Jinnah's claim to be the sole spokesman of Indian Muslims.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which committee was set up during the 1938 Haripura INC Session under Bose's presidency?",
        "options": [
          "Nehru Committee",
          "National Planning Committee (chaired by J. L. Nehru)",
          "Hunter Committee",
          "Swaran Singh Committee"
        ],
        "correctIndex": 1,
        "explanation": "Haripura (1938) launched the National Planning Committee — pioneer of India's Five-Year Plans.",
        "examTag": "Practice MCQ",
        "isPyq": false
      }
    ]
  },
  {
    "id": "ch-history-21",
    "moduleId": "mod-modern-history",
    "slug": "cabinet-mission-interim-govt-and-independence-1946-1947",
    "chapterNumber": 22,
    "title": "Cabinet Mission, Interim Govt & Independence (1946–1947)",
    "summary": "The final sprint to freedom: RIN Mutiny (Feb 1946), Cabinet Mission Plan (Mar 1946), Direct Action Day (16 Aug 1946), Interim Government, Attlee's Declaration, Mountbatten Plan (3 June 1947), and Indian Independence Act (1947).",
    "readTimeMinutes": 8,
    "sortOrder": 220,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  [[visual:history-timeline-1927-1947]]\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">1. RIN Mutiny (18 February 1946)</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li>Ratings on <em>HMIS Talwar</em> (Bombay) struck against racial discrimination &amp; poor food; spread to 78 ships; surrendered on persuasion of <em>Sardar Patel &amp; Jinnah</em></li>\n      </ul>\n      <h2 class=\"hand-sec\">2. Cabinet Mission (March 1946)</h2>\n      <ul class=\"hand-list hand-arrow\">\n        <li><strong>Members:</strong> <mark>Lord Pethick-Lawrence</mark> (Chairman), <strong>Sir Stafford Cripps</strong> &amp; <strong>A. V. Alexander</strong></li>\n        <li><strong>Proposals:</strong> <strong>Rejected Pakistan</strong>; proposed loose 3-tier Union (Defence, Foreign Affairs, Communications) + Provincial Groups (<strong>A, B, C</strong>) + Constituent Assembly (<strong>389 seats</strong>)</li>\n      </ul>\n    </div>\n    <div class=\"hand-sticky\">\n      <span class=\"hand-sticky-title\">Memory Trick: P – C – A</span>\n      <b>P:</b> Pethick-Lawrence<br />\n      <b>C:</b> Cripps<br />\n      <b>A:</b> A. V. Alexander\n    </div>\n  </div>\n\n  <div class=\"hand-row\">\n    <div>\n      <h2 class=\"hand-sec\">3. Direct Action Day (16 August 1946)</h2>\n      <ul class=\"hand-list\">\n        <li>Launched by the Muslim League &rarr; brutal <mark class=\"hand-pink\">Great Calcutta Killings</mark> (spread to Noakhali, Bihar, Punjab)</li>\n      </ul>\n      <h2 class=\"hand-sec\">4. Interim Government (2 September 1946)</h2>\n      <div class=\"hand-float-pair\"><div class=\"hand-mini-fig\"><img src=\"/learn/history-leaders/jawaharlal-nehru.jpg\" alt=\"J. Nehru\" loading=\"lazy\" /><div class=\"hand-mini-cap\">J. Nehru</div></div><div class=\"hand-mini-fig\"><img src=\"/learn/history-leaders/vallabhbhai-patel.jpg\" alt=\"Sardar Patel\" loading=\"lazy\" /><div class=\"hand-mini-cap\">Sardar Patel</div></div></div>\n  \n\n      <ul class=\"hand-list\">\n        <li>Vice-President <strong>J. L. Nehru</strong> (External Affairs), <strong>Sardar Patel</strong> (Home), <em>Liaquat Ali Khan</em> (Finance — joined Oct 1946), <em>Rajendra Prasad</em> (Food &amp; Agriculture)</li>\n        <li><strong>Constituent Assembly First Sitting:</strong> <strong>9 December 1946</strong> (temporary Pres: <em>Dr. Sachchidanand Sinha</em>; permanent: <em>Dr. Rajendra Prasad</em>)</li>\n      </ul>\n    </div>\n    <div class=\"hand-oval\">\n      <strong>5. Attlee Declaration</strong>\n      <div style=\"line-height:1.58;\">\n        <em>20 February 1947</em><br />\n        PM Clement Attlee declared Britain would quit India <strong>by June 1948</strong>.\n      </div>\n    </div>\n  </div>\n\n  <h2 class=\"hand-sec\">6. Plan Balkan, Mountbatten Plan &amp; Indian Independence Act (1947)</h2>\n      <figure class=\"hand-float-place\"><img src=\"/learn/history-places/gateway-of-india.jpg\" alt=\"Gateway of India\" loading=\"lazy\" /><figcaption>Gateway of India <span>&mdash; Last troops, 1948</span></figcaption></figure>\n  \n\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Milestone</th>\n        <th>Date &amp; Key Provisions</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>Plan Balkan</strong> (<em>Dickie Bird Plan</em>)</td><td><strong>Apr–May 1947:</strong> Proposed transferring power separately to individual provinces/groups (<em>&ldquo;Balkanisation&rdquo; of India</em>); strongly rejected by <strong>Jawaharlal Nehru</strong> &rarr; scrapped!</td></tr>\n      <tr><td><strong>Mountbatten Plan</strong> (<em>June 3 Plan</em>)</td><td><strong>3 June 1947:</strong> Partition into two dominions (India &amp; Pakistan); Punjab/Bengal assemblies voted on partition; referendums in <strong>NWFP &amp; Sylhet</strong>; princely states free to join either dominion</td></tr>\n      <tr><td><strong>Radcliffe Commission</strong></td><td><strong>Sir Cyril Radcliffe</strong> chaired the Boundary Commissions drawing the <strong>Radcliffe Line</strong> (Punjab &amp; Bengal)</td></tr>\n      <tr><td><strong>Indian Independence Act</strong></td><td>Royal Assent: <strong>18 July 1947</strong> &rarr; effective <mark class=\"hand-green\">15 August 1947</mark>. Abolished Secretary of State; lapsed British paramountcy; empowered both Constituent Assemblies</td></tr>\n      <tr><td><strong>Lord Mountbatten</strong> (<em>1947–48</em>)</td><td><strong>Last Viceroy of British India</strong> &amp; <strong>1st Governor-General of Independent India</strong> (succeeded by <strong>C. Rajagopalachari</strong>, 1st &amp; only Indian Governor-General)</td></tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>Feb 1946:</strong> RIN Mutiny (HMIS Talwar)</div>\n      <div>&#x2713; <strong>Mar 1946:</strong> Cabinet Mission (P–C–A, 3-tier)</div>\n      <div>&#x2713; <strong>16 Aug 1946:</strong> Direct Action Day</div>\n      <div>&#x2713; <strong>20 Feb 1947:</strong> Attlee Declaration (June 1948)</div>\n      <div>&#x2713; <strong>Apr–May 1947:</strong> Plan Balkan (rejected by Nehru)</div>\n      <div>&#x2713; <strong>3 Jun 1947:</strong> Mountbatten Plan &rarr; 15 Aug</div>\n    </div>\n  </div>\n\n  \n</div>",
    "keyTakeaways": [
      "The RIN Mutiny broke out on 18 Feb 1946 aboard HMIS Talwar (Bombay), hastening the dispatch of the Cabinet Mission (March 1946).",
      "Cabinet Mission (Lord Pethick-Lawrence, Sir Stafford Cripps, A. V. Alexander) rejected a separate Pakistan and proposed a 3-tier loose federation (Sections A, B, C) + Constituent Assembly.",
      "Muslim League observed Direct Action Day on 16 August 1946 (Great Calcutta Killings); Nehru headed the Interim Govt (2 Sep 1946).",
      "Mountbatten Plan (3 June 1947) framed Partition into India & Pakistan (Radcliffe Line), enacted via the Indian Independence Act, 1947 (effective 15 August 1947)."
    ],
    "quiz": [
      {
        "question": "Which date was observed as 'Direct Action Day' by the Muslim League in 1946?",
        "options": [
          "14 August",
          "15 August",
          "16 August",
          "18 August"
        ],
        "correctIndex": 2,
        "explanation": "16 August 1946 triggered the Great Calcutta Killings after the League withdrew from the Cabinet Mission Plan.",
        "examTag": "BPSC AEDO 2026",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/which-date-is-observed-direct-action-day-by-the--69f647df8a7198ceaad34d57"
      },
      {
        "question": "Who chaired the three-member Cabinet Mission Plan sent to India in March 1946?",
        "options": [
          "Sir Stafford Cripps",
          "Lord Pethick-Lawrence",
          "A. V. Alexander",
          "Lord Wavell"
        ],
        "correctIndex": 1,
        "explanation": "Secretary of State Lord Pethick-Lawrence chaired the mission alongside Cripps and A. V. Alexander.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which proposal of the Muslim League was explicitly REJECTED by the Cabinet Mission Plan (1946)?",
        "options": [
          "Provincial grouping",
          "Demand for a sovereign separate Pakistan",
          "Constituent Assembly",
          "Interim Government"
        ],
        "correctIndex": 1,
        "explanation": "The Cabinet Mission rejected a separate Pakistan and proposed a loose 3-tier Indian Union.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "On which ship did the Royal Indian Navy (RIN) Mutiny begin on 18 February 1946?",
        "options": [
          "HMIS Hindustan",
          "HMIS Talwar",
          "INS Vikrant",
          "HMIS Lawrence"
        ],
        "correctIndex": 1,
        "explanation": "Non-commissioned ratings aboard HMIS Talwar in Bombay sparked the RIN Mutiny.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who served as Vice-President (de facto PM) of the Interim Government formed on 2 September 1946?",
        "options": [
          "Sardar Patel",
          "Jawaharlal Nehru",
          "Dr. Rajendra Prasad",
          "Liaquat Ali Khan"
        ],
        "correctIndex": 1,
        "explanation": "Jawaharlal Nehru headed External Affairs & Commonwealth Relations; Liaquat Ali Khan held Finance after joining in Oct 1946.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which Prime Minister announced on 20 February 1947 that Britain would transfer power in India by June 1948?",
        "options": [
          "Winston Churchill",
          "Clement Attlee",
          "Ramsay MacDonald",
          "Neville Chamberlain"
        ],
        "correctIndex": 1,
        "explanation": "Labour PM Clement Attlee announced the June 1948 deadline and sent Lord Mountbatten as final Viceroy.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "By what other name is the Mountbatten Plan of 1947 widely known?",
        "options": [
          "August Plan",
          "June 3 Plan",
          "Simla Plan",
          "May Plan"
        ],
        "correctIndex": 1,
        "explanation": "Announced on 3 June 1947, it laid down the blueprint for Partition and two dominions.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who chaired the Boundary Commissions demarcating India and Pakistan in Punjab and Bengal (1947)?",
        "options": [
          "Sir Stafford Cripps",
          "Sir Cyril Radcliffe",
          "Lord Pethick-Lawrence",
          "Sir John Simon"
        ],
        "correctIndex": 1,
        "explanation": "Sir Cyril Radcliffe drew the Radcliffe Line separating India and Pakistan.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "On which date did the Indian Independence Act, 1947 receive Royal Assent?",
        "options": [
          "3 June 1947",
          "18 July 1947",
          "14 August 1947",
          "15 August 1947"
        ],
        "correctIndex": 1,
        "explanation": "Passed by British Parliament and assented on 18 July 1947; came into effect on 15 August 1947.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which portfolio was held by Liaquat Ali Khan (Muslim League) in the 1946 Interim Government?",
        "options": [
          "Home",
          "Defence",
          "Finance",
          "Food & Agriculture"
        ],
        "correctIndex": 2,
        "explanation": "Liaquat Ali Khan held Finance; Sardar Patel held Home & Information; Dr. Rajendra Prasad held Food & Agriculture.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "In which two regions did the Mountbatten Plan provide for referendums to decide joining India or Pakistan?",
        "options": [
          "Kashmir & Hyderabad",
          "NWFP & Sylhet",
          "Sindh & Balochistan",
          "Goa & Junagadh"
        ],
        "correctIndex": 1,
        "explanation": "Referendums were held in NWFP (North-West Frontier Province) and Sylhet district of Assam.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who persuaded the striking RIN ratings in Bombay (February 1946) to surrender?",
        "options": [
          "Mahatma Gandhi & Bose",
          "Sardar Patel & M. A. Jinnah",
          "Lord Wavell & Nehru",
          "C. Rajagopalachari & Azad"
        ],
        "correctIndex": 1,
        "explanation": "Both Sardar Patel and Jinnah urged the naval ratings to lay down arms on 23 February 1946.",
        "examTag": "Practice MCQ",
        "isPyq": false
      }
    ]
  },
  {
    "id": "ch-history-22",
    "moduleId": "mod-modern-history",
    "slug": "governor-generals-and-viceroys-master-guide",
    "chapterNumber": 23,
    "title": "Governor-Generals & Viceroys Master Guide (1773–1947)",
    "summary": "One-stop rapid-revision guide to every high-yield Governor-General of Bengal, Governor-General of India, and Viceroy — from Warren Hastings and Cornwallis to Bentinck, Dalhousie, Ripon, Curzon, and Mountbatten.",
    "readTimeMinutes": 10,
    "sortOrder": 230,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  [[visual:history-title-evolution-ladder]]\n\n  <h2 class=\"hand-sec\">1. Key Governor-Generals (1773–1858)</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Name &amp; Tenure</th>\n        <th>Must-Know Reforms / Events</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><div class=\"hand-gg-cell\"><img class=\"hand-gg-photo\" src=\"/learn/history-viceroys/warren-hastings.jpg\" alt=\"Warren Hastings\" loading=\"lazy\" /><span><strong>Warren Hastings</strong><br />(1773–85)</span></div></td><td>1st GG of Bengal; ended Dual System; Calcutta Madrasa (1781); SC Calcutta (1774); Pitt's India Act (1784)</td></tr>\n      <tr><td><div class=\"hand-gg-cell\"><img class=\"hand-gg-photo\" src=\"/learn/history-viceroys/lord-cornwallis.jpg\" alt=\"Lord Cornwallis\" loading=\"lazy\" /><span><strong>Lord Cornwallis</strong><br />(1786–93)</span></div></td><td><mark>Father of Civil Services</mark>; <strong>Permanent Settlement (1793)</strong>; Cornwallis Code; 3rd Mysore War</td></tr>\n      <tr><td><div class=\"hand-gg-cell\"><img class=\"hand-gg-photo\" src=\"/learn/history-viceroys/lord-wellesley.jpg\" alt=\"Lord Wellesley\" loading=\"lazy\" /><span><strong>Lord Wellesley</strong><br />(1798–1805)</span></div></td><td><strong>Subsidiary Alliance</strong> (Hyderabad 1st, 1798); Fort William College (1800); 4th Mysore War</td></tr>\n      <tr><td><div class=\"hand-gg-cell\"><img class=\"hand-gg-photo\" src=\"/learn/history-viceroys/william-bentinck.jpg\" alt=\"Lord William Bentinck\" loading=\"lazy\" /><span><strong>Lord William Bentinck</strong><br />(1828–35)</span></div></td><td><mark class=\"hand-green\">1st GG of India (1833)</mark>; abolished <strong>Sati (1829)</strong>; suppressed Thuggee; Macaulay's Minute (1835)</td></tr>\n      <tr><td><div class=\"hand-gg-cell\"><img class=\"hand-gg-photo\" src=\"/learn/history-viceroys/charles-metcalfe.jpg\" alt=\"Charles Metcalfe\" loading=\"lazy\" /><span><strong>Charles Metcalfe</strong><br />(1835–36)</span></div></td><td><strong>&ldquo;Liberator of the Indian Press&rdquo;</strong> (repealed 1823 Licensing Regs)</td></tr>\n      <tr><td><div class=\"hand-gg-cell\"><img class=\"hand-gg-photo\" src=\"/learn/history-viceroys/lord-dalhousie.jpg\" alt=\"Lord Dalhousie\" loading=\"lazy\" /><span><strong>Lord Dalhousie</strong><br />(1848–56)</span></div></td><td><strong>Doctrine of Lapse</strong> (Satara 1st); 1st Railway (1853, Bombay–Thane); Telegraph &amp; Postal Act (1854); Wood's Despatch (1854); Widow Remarriage Act (1856)</td></tr>\n    </tbody>\n  </table>\n\n  <h2 class=\"hand-sec\">2. High-Yield Viceroys (1858–1947)</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Viceroy &amp; Tenure</th>\n        <th>Must-Know Reforms / Events</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><div class=\"hand-gg-cell\"><img class=\"hand-gg-photo\" src=\"/learn/history-viceroys/lord-canning.jpg\" alt=\"Lord Canning\" loading=\"lazy\" /><span><strong>Lord Canning</strong><br />(1856–62)</span></div></td><td>1857 Revolt; <strong>1st Viceroy (1858)</strong>; Indian Councils Act 1861; Portfolio System; High Courts Act 1861</td></tr>\n      <tr><td><div class=\"hand-gg-cell\"><img class=\"hand-gg-photo\" src=\"/learn/history-viceroys/lord-mayo.jpg\" alt=\"Lord Mayo\" loading=\"lazy\" /><span><strong>Lord Mayo</strong><br />(1869–72)</span></div></td><td>1st Census (1872); Financial decentralisation; <em>only Viceroy assassinated in office</em> (Andaman)</td></tr>\n      <tr><td><div class=\"hand-gg-cell\"><img class=\"hand-gg-photo\" src=\"/learn/history-viceroys/lord-lytton.jpg\" alt=\"Lord Lytton\" loading=\"lazy\" /><span><strong>Lord Lytton</strong><br />(1876–80)</span></div></td><td>Delhi Durbar (1877); <mark class=\"hand-pink\">Vernacular Press Act (1878)</mark>; Arms Act (1878); ICS age cut 21 &rarr; 19</td></tr>\n      <tr><td><div class=\"hand-gg-cell\"><img class=\"hand-gg-photo\" src=\"/learn/history-viceroys/lord-ripon.jpg\" alt=\"Lord Ripon\" loading=\"lazy\" /><span><strong>Lord Ripon</strong><br />(1880–84)</span></div></td><td><strong>&ldquo;Father of Local Self-Govt&rdquo; (1882)</strong>; 1st Factory Act (1881); VPA repealed (<strong>1882</strong>); Hunter Comm.; <strong>Ilbert Bill (1883)</strong></td></tr>\n      <tr><td><div class=\"hand-gg-cell\"><img class=\"hand-gg-photo\" src=\"/learn/history-viceroys/lord-dufferin.jpg\" alt=\"Lord Dufferin\" loading=\"lazy\" /><span><strong>Lord Dufferin</strong><br />(1884–88)</span></div></td><td><strong>INC founded (1885)</strong>; 3rd Anglo-Burmese War</td></tr>\n      <tr><td><div class=\"hand-gg-cell\"><img class=\"hand-gg-photo\" src=\"/learn/history-viceroys/lord-lansdowne.jpg\" alt=\"Lord Lansdowne\" loading=\"lazy\" /><span><strong>Lord Lansdowne</strong><br />(1888–94)</span></div></td><td>2nd Factory Act (1891); Indian Councils Act 1892; <strong>Durand Line (1893)</strong></td></tr>\n      <tr><td><div class=\"hand-gg-cell\"><img class=\"hand-gg-photo\" src=\"/learn/history-viceroys/lord-elgin-ii.jpg\" alt=\"Lord Elgin II\" loading=\"lazy\" /><span><strong>Lord Elgin II</strong><br />(<strong>1894–99</strong>)</span></div></td><td>Chapekar Brothers (1897); Lyall Famine Comm.</td></tr>\n      <tr><td><div class=\"hand-gg-cell\"><img class=\"hand-gg-photo\" src=\"/learn/history-viceroys/lord-curzon.jpg\" alt=\"Lord Curzon\" loading=\"lazy\" /><span><strong>Lord Curzon</strong><br />(1899–1905)</span></div></td><td>Universities &amp; Official Secrets Act (1904); <strong>Partition of Bengal (1905)</strong>; ASI revitalised</td></tr>\n      <tr><td><div class=\"hand-gg-cell\"><img class=\"hand-gg-photo\" src=\"/learn/history-viceroys/lord-minto-ii.jpg\" alt=\"Lord Minto II\" loading=\"lazy\" /><span><strong>Lord Minto II</strong><br />(1905–10)</span></div></td><td>Muslim League (1906); Surat Split (1907); <strong>Morley–Minto (1909)</strong></td></tr>\n      <tr><td><div class=\"hand-gg-cell\"><img class=\"hand-gg-photo\" src=\"/learn/history-viceroys/lord-hardinge-ii.jpg\" alt=\"Lord Hardinge II\" loading=\"lazy\" /><span><strong>Lord Hardinge II</strong><br />(1910–16)</span></div></td><td><strong>Delhi Durbar (1911)</strong>; Bengal reunited; Capital &rarr; Delhi; Bomb attack (1912)</td></tr>\n      <tr><td><div class=\"hand-gg-cell\"><img class=\"hand-gg-photo\" src=\"/learn/history-viceroys/lord-chelmsford.jpg\" alt=\"Lord Chelmsford\" loading=\"lazy\" /><span><strong>Lord Chelmsford</strong><br />(1916–21)</span></div></td><td>Lucknow Pact (1916); C–A–K; Rowlatt &amp; Jallianwala (1919); GoI Act 1919</td></tr>\n      <tr><td><div class=\"hand-gg-cell\"><img class=\"hand-gg-photo\" src=\"/learn/history-viceroys/lord-reading.jpg\" alt=\"Lord Reading\" loading=\"lazy\" /><span><strong>Lord Reading</strong><br />(1921–26)</span></div></td><td>Chauri Chaura (1922); Swaraj Party (1923); Kakori (1925)</td></tr>\n      <tr><td><div class=\"hand-gg-cell\"><img class=\"hand-gg-photo\" src=\"/learn/history-viceroys/lord-irwin.jpg\" alt=\"Lord Irwin\" loading=\"lazy\" /><span><strong>Lord Irwin</strong><br />(1926–31)</span></div></td><td>Simon Comm. (1927); Lahore (1929); Dandi March (1930); <strong>Gandhi–Irwin Pact (1931)</strong></td></tr>\n      <tr><td><div class=\"hand-gg-cell\"><img class=\"hand-gg-photo\" src=\"/learn/history-viceroys/lord-willingdon.jpg\" alt=\"Lord Willingdon\" loading=\"lazy\" /><span><strong>Lord Willingdon</strong><br />(1931–36)</span></div></td><td>2nd &amp; 3rd RTC; Communal Award &amp; Poona Pact (1932); GoI Act 1935</td></tr>\n      <tr><td><div class=\"hand-gg-cell\"><img class=\"hand-gg-photo\" src=\"/learn/history-viceroys/lord-linlithgow.jpg\" alt=\"Lord Linlithgow\" loading=\"lazy\" /><span><strong>Lord Linlithgow</strong><br />(1936–43)</span></div></td><td>Longest Viceroy; 1937 Polls; August Offer (1940); Cripps &amp; Quit India (1942)</td></tr>\n      <tr><td><div class=\"hand-gg-cell\"><img class=\"hand-gg-photo\" src=\"/learn/history-viceroys/lord-wavell.jpg\" alt=\"Lord Wavell\" loading=\"lazy\" /><span><strong>Lord Wavell</strong><br />(1943–47)</span></div></td><td>Simla Conf. (1945); INA Trials; RIN Mutiny &amp; Cabinet Mission (1946)</td></tr>\n      <tr><td><div class=\"hand-gg-cell\"><img class=\"hand-gg-photo\" src=\"/learn/history-viceroys/lord-mountbatten.jpg\" alt=\"Lord Mountbatten\" loading=\"lazy\" /><span><strong>Lord Mountbatten</strong><br />(1947–48)</span></div></td><td>June 3 Plan; Partition &amp; Independence; <strong>last British GG</strong></td></tr>\n      <tr><td><div class=\"hand-gg-cell\"><img class=\"hand-gg-photo\" src=\"/learn/history-viceroys/c-rajagopalachari.jpg\" alt=\"C. Rajagopalachari\" loading=\"lazy\" /><span><strong>C. Rajagopalachari</strong><br />(1948–50)</span></div></td><td><mark class=\"hand-green\">1st &amp; only Indian Governor-General</mark> of independent India</td></tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-qrb\">\n    <div class=\"hand-qrb-title\">Quick Revision Box</div>\n    <div class=\"hand-qrb-grid\">\n      <div>&#x2713; <strong>Hastings &rarr; Bentinck &rarr; Canning</strong></div>\n      <div>&#x2713; <strong>Cornwallis:</strong> Civil Services &amp; 1793 Sett.</div>\n      <div>&#x2713; <strong>Lytton (1878) vs Ripon (1882):</strong> VPA</div>\n      <div>&#x2713; <strong>Elgin II:</strong> 1894–99 &middot; <strong>Durand:</strong> 1893</div>\n    </div>\n  </div>\n</div>",
    "keyTakeaways": [
      "Title ladder: Warren Hastings (1st GG of Bengal, 1773) → Lord William Bentinck (1st GG of India, 1833) → Lord Canning (1st Viceroy, 1858) → Mountbatten (last British GG) → C. Rajagopalachari (1st & only Indian GG).",
      "Lord Cornwallis = 'Father of Civil Services in India' & Permanent Settlement (1793); Lord Dalhousie = Doctrine of Lapse, Railways (1853), Telegraph & Postal Act (1854).",
      "Lord Lytton = Vernacular Press Act (1878) & Arms Act (1878); Lord Ripon = VPA repeal (1882), Local Self-Govt (1882), 1st Factory Act (1881) & Ilbert Bill (1883).",
      "Date accuracy alert: Lord Elgin II served 1894–1899 (not 1905); Durand Line was signed in 1893 (Lord Lansdowne)."
    ],
    "quiz": [
      {
        "question": "Who was the first Governor-General of India?",
        "options": [
          "Lord William Bentinck",
          "Lord Dalhousie",
          "Lord Cornwallis",
          "Warren Hastings"
        ],
        "correctIndex": 0,
        "explanation": "Under the Charter Act 1833, Lord William Bentinck became the first Governor-General of India (Warren Hastings was 1st GG of Bengal).",
        "examTag": "SSC CGL 2017",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/who-was-the-first-governor-general-of-india--5a38e0c2c897830f38b53d3c"
      },
      {
        "question": "Which Viceroy introduced the Vernacular Press Act in 1878?",
        "options": [
          "Viceroy Lord Ripon",
          "Lord Wellesley",
          "Viceroy Lord Lytton",
          "Viceroy Lord Curzon"
        ],
        "correctIndex": 2,
        "explanation": "Lord Lytton enacted the Vernacular Press Act ('Gagging Act') in 1878; Lord Ripon repealed it in 1882.",
        "examTag": "Delhi Police HC 2022",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/which-viceroy-introduced-a-vernacular-press-act-in--636513fe88de9c031d0bdfee"
      },
      {
        "question": "The Ilbert Bill (1883), a controversial measure allowing senior Indian judges to try Europeans, was introduced under:",
        "options": [
          "Lord Curzon",
          "Lord Ripon",
          "Lord Dalhousie",
          "Lord Hastings"
        ],
        "correctIndex": 1,
        "explanation": "Proposed under Lord Ripon's liberal viceroyalty (1880–1884), it triggered fierce European opposition.",
        "examTag": "SSC CPO 2019",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/ilbert-bill-which-was-introduced-by-______-is-a--5db1bc5ff60d5d18232d9153"
      },
      {
        "question": "Who is known as the 'Father of Civil Services in India'?",
        "options": [
          "Warren Hastings",
          "Lord Cornwallis",
          "Lord Wellesley",
          "Lord Dalhousie"
        ],
        "correctIndex": 1,
        "explanation": "Lord Cornwallis reformed and professionalised the civil services and introduced the Permanent Settlement (1793).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who introduced the Doctrine of Lapse, Railways (1853), and Telegraph (1854)?",
        "options": [
          "Lord Canning",
          "Lord Dalhousie",
          "Lord Bentinck",
          "Lord Wellesley"
        ],
        "correctIndex": 1,
        "explanation": "Lord Dalhousie (1848–56) oversaw major infrastructure and annexations (Satara first, 1848).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who was the ONLY Viceroy of India assassinated while in office (in the Andaman Islands, 1872)?",
        "options": [
          "Lord Mayo",
          "Lord Lytton",
          "Lord Elgin II",
          "Lord Ripon"
        ],
        "correctIndex": 0,
        "explanation": "Lord Mayo (who also initiated the first census in 1872) was assassinated at Port Blair in 1872.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who was the Viceroy when the Indian National Congress was founded in 1885?",
        "options": [
          "Lord Ripon",
          "Lord Dufferin",
          "Lord Lansdowne",
          "Lord Curzon"
        ],
        "correctIndex": 1,
        "explanation": "Lord Dufferin (1884–88) famously dismissed INC as representing a 'microscopic minority'.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "During whose viceroyalty was the Durand Line drawn (1893)?",
        "options": [
          "Lord Dufferin",
          "Lord Lansdowne",
          "Lord Elgin II",
          "Lord Curzon"
        ],
        "correctIndex": 1,
        "explanation": "Signed in 1893 under Lord Lansdowne (1888–94).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who was the first and only Indian Governor-General of independent India?",
        "options": [
          "Dr. Rajendra Prasad",
          "C. Rajagopalachari",
          "Sardar Patel",
          "Jawaharlal Nehru"
        ],
        "correctIndex": 1,
        "explanation": "C. Rajagopalachari succeeded Lord Mountbatten in June 1948 and served until 26 January 1950.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who is remembered as the 'Father of Local Self-Government in India'?",
        "options": [
          "Lord Lytton",
          "Lord Ripon",
          "Lord Mayo",
          "Lord Curzon"
        ],
        "correctIndex": 1,
        "explanation": "Lord Ripon passed the Local Self-Government Resolution in 1882.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who served the longest continuous tenure as Viceroy of India (1936–1943)?",
        "options": [
          "Lord Irwin",
          "Lord Willingdon",
          "Lord Linlithgow",
          "Lord Wavell"
        ],
        "correctIndex": 2,
        "explanation": "Lord Linlithgow presided over the 1937 elections, WWII entry, August Offer, Cripps, and Quit India.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "What was the actual tenure of Viceroy Lord Elgin II?",
        "options": [
          "1888–1894",
          "1894–1899",
          "1899–1905",
          "1905–1910"
        ],
        "correctIndex": 1,
        "explanation": "Lord Elgin II served 1894–1899 (succeeded by Lord Curzon in 1899).",
        "examTag": "Practice MCQ",
        "isPyq": false
      }
    ]
  },
  {
    "id": "ch-history-23",
    "moduleId": "mod-modern-history",
    "slug": "master-chronology-modern-indian-history-1707-1947",
    "chapterNumber": 24,
    "title": "Master Chronology: Modern Indian History (1707–1947)",
    "summary": "A single rapid-scan chronological ladder spanning 240 years of Modern Indian History — ideal for sequence/arrangement questions in UPSC, CDS, SSC, RRB, and State PSC exams.",
    "readTimeMinutes": 7,
    "sortOrder": 240,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <h2 class=\"hand-sec\">1. Eighteenth Century (1707–1800)</h2>\n  <table class=\"hand-table\">\n    <thead><tr><th>Year</th><th>Milestone Event</th></tr></thead>\n    <tbody>\n      <tr><td><strong>1707</strong></td><td>Death of <strong>Aurangzeb</strong> — decline of Mughals begins</td></tr>\n      <tr><td><strong>1739</strong></td><td><strong>Nadir Shah</strong> invades Delhi (Battle of Karnal; takes Peacock Throne &amp; Koh-i-Noor)</td></tr>\n      <tr><td><strong>1740–63</strong></td><td>Three <strong>Carnatic Wars</strong> (Aix-la-Chapelle 1748, Pondicherry 1754, Paris 1763; Wandiwash 1760)</td></tr>\n      <tr><td><strong>1757 / 1764</strong></td><td><mark>Battle of Plassey (1757)</mark> &middot; <strong>Battle of Buxar (1764)</strong> &rarr; Treaty of Allahabad (1765)</td></tr>\n      <tr><td><strong>1761</strong></td><td><strong>Third Battle of Panipat</strong> (Ahmad Shah Abdali defeats Marathas)</td></tr>\n      <tr><td><strong>1773 / 1784</strong></td><td>Regulating Act (1773) &middot; Pitt's India Act (1784)</td></tr>\n      <tr><td><strong>1793 / 1799</strong></td><td>Permanent Settlement (1793) &middot; Fall of <strong>Tipu Sultan</strong> (Seringapatam, 1799)</td></tr>\n    </tbody>\n  </table>\n\n  <h2 class=\"hand-sec\">2. Nineteenth Century (1801–1900)</h2>\n  <table class=\"hand-table\">\n    <thead><tr><th>Year</th><th>Milestone Event</th></tr></thead>\n    <tbody>\n      <tr><td><strong>1818</strong></td><td>End of 3rd Anglo-Maratha War (Peshwaship abolished)</td></tr>\n      <tr><td><strong>1828 / 1829</strong></td><td><strong>Brahmo Samaj (1828)</strong> &middot; Abolition of <strong>Sati (1829)</strong></td></tr>\n      <tr><td><strong>1833 / 1835</strong></td><td>Charter Act 1833 (Bentinck) &middot; Macaulay's Minute (1835)</td></tr>\n      <tr><td><strong>1853 / 1854</strong></td><td>1st Railway (Bombay–Thane) &middot; Wood's Despatch (1854)</td></tr>\n      <tr><td><strong>1857 / 1858</strong></td><td><mark class=\"hand-pink\">Revolt of 1857</mark> &middot; GoI Act 1858 (Crown Rule, Lord Canning)</td></tr>\n      <tr><td><strong>1875 / 1878</strong></td><td>Arya Samaj (1875) &middot; Vernacular Press Act (1878, repealed 1882)</td></tr>\n      <tr><td><strong>1883 / 1885</strong></td><td>Ilbert Bill (1883) &middot; <strong>INC founded (1885, Bombay)</strong></td></tr>\n      <tr><td><strong>1893 / 1897</strong></td><td><strong>Durand Line (1893)</strong> &middot; Ramakrishna Mission (1897)</td></tr>\n    </tbody>\n  </table>\n\n  <h2 class=\"hand-sec\">3. Twentieth Century (1901–1947)</h2>\n  <table class=\"hand-table\">\n    <thead><tr><th>Year</th><th>Milestone Event</th></tr></thead>\n    <tbody>\n      <tr><td><strong>1905 / 1906</strong></td><td>Partition of Bengal &amp; Swadeshi (1905) &middot; Muslim League (1906)</td></tr>\n      <tr><td><strong>1907 / 1909</strong></td><td>Surat Split (1907) &middot; Morley–Minto Reforms (1909)</td></tr>\n      <tr><td><strong>1911 / 1913</strong></td><td>Delhi Durbar (1911) &middot; Ghadar Party (1913)</td></tr>\n      <tr><td><strong>1916 / 1917</strong></td><td>Home Rule &amp; Lucknow Pact (1916) &middot; Champaran (1917)</td></tr>\n      <tr><td><strong>1919 / 1920</strong></td><td>Rowlatt, Jallianwala &amp; GoI Act 1919 &middot; NCM &amp; Khilafat (1920)</td></tr>\n      <tr><td><strong>1922 / 1923</strong></td><td>Chauri Chaura (Feb 1922) &middot; Swaraj Party (Jan 1923)</td></tr>\n      <tr><td><strong>1927 / 1928</strong></td><td>Simon Comm. (1927) &middot; Nehru Report &amp; HSRA (1928)</td></tr>\n      <tr><td><strong>1929 / 1930</strong></td><td>Lahore Purna Swaraj (1929) &middot; <mark class=\"hand-green\">Dandi March (1930)</mark></td></tr>\n      <tr><td><strong>1931 / 1932</strong></td><td>Gandhi–Irwin Pact (1931) &middot; Communal Award &amp; Poona Pact (1932)</td></tr>\n      <tr><td><strong>1935 / 1939</strong></td><td>GoI Act 1935 &middot; Forward Bloc &amp; WWII (1939)</td></tr>\n      <tr><td><strong>1940 / 1942</strong></td><td>August Offer &amp; Lahore Res. (1940) &middot; Cripps &amp; Quit India (1942)</td></tr>\n      <tr><td><strong>1943 / 1945</strong></td><td>Azad Hind Govt (1943) &middot; Wavell Plan &amp; INA Trials (1945)</td></tr>\n      <tr><td><strong>1946 / 1947</strong></td><td>RIN Mutiny, Cabinet Mission, DAD (1946) &middot; <mark>Independence (15 Aug 1947)</mark></td></tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-qrb\">\n    <div class=\"hand-qrb-title\">Quick Revision Box</div>\n    <div class=\"hand-qrb-grid\">\n      <div>&#x2713; <strong>1757 &rarr; 1761 &rarr; 1764:</strong> Plassey, Panipat III, Buxar</div>\n      <div>&#x2713; <strong>1905 &rarr; 1907 &rarr; 1911:</strong> Bengal, Surat, Durbar</div>\n      <div>&#x2713; <strong>1927 &rarr; 1928 &rarr; 1929:</strong> Simon, Nehru, Lahore</div>\n      <div>&#x2713; <strong>1942 &rarr; 1946 &rarr; 1947:</strong> QIM, Cabinet, Freedom</div>\n    </div>\n  </div>\n</div>",
    "keyTakeaways": [
      "18th Century sequence: Death of Aurangzeb (1707) → Plassey (1757) → Panipat III (1761) → Buxar (1764) → Regulating Act (1773) → Permanent Settlement (1793).",
      "19th Century sequence: Brahmo Samaj (1828) → Sati ban (1829) → 1st Railway (1853) → Revolt (1857) → INC (1885) → Durand Line (1893).",
      "Early 20th Century: Bengal Partition (1905) → Surat Split (1907) → Morley–Minto (1909) → Delhi Durbar (1911) → Ghadar (1913) → Lucknow Pact (1916) → Jallianwala (1919).",
      "Final Sprint: Chauri Chaura (1922) → Lahore (1929) → Dandi (1930) → Poona Pact (1932) → GoI Act (1935) → Quit India (1942) → Cabinet Mission (1946) → Freedom (1947)."
    ],
    "quiz": [
      {
        "question": "Which is the correct chronological order?\n1. Battle of Buxar  2. Battle of Plassey  3. Third Battle of Panipat",
        "options": [
          "2 – 3 – 1",
          "1 – 2 – 3",
          "2 – 1 – 3",
          "3 – 2 – 1"
        ],
        "correctIndex": 0,
        "explanation": "Plassey (1757) → Third Battle of Panipat (1761) → Buxar (1764).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Arrange in chronological order:\n1. Partition of Bengal  2. Surat Split  3. Delhi Durbar  4. Morley–Minto Reforms",
        "options": [
          "1 – 2 – 4 – 3",
          "1 – 4 – 2 – 3",
          "2 – 1 – 3 – 4",
          "4 – 1 – 2 – 3"
        ],
        "correctIndex": 0,
        "explanation": "Bengal Partition (1905) → Surat Split (1907) → Morley–Minto (1909) → Delhi Durbar (1911).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Arrange in order:\n1. Chauri Chaura  2. Lucknow Pact  3. Jallianwala Bagh  4. Swaraj Party",
        "options": [
          "2 – 3 – 1 – 4",
          "3 – 2 – 1 – 4",
          "2 – 1 – 3 – 4",
          "1 – 2 – 3 – 4"
        ],
        "correctIndex": 0,
        "explanation": "Lucknow Pact (1916) → Jallianwala (1919) → Chauri Chaura (1922) → Swaraj Party (1923).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which event occurred immediately BEFORE the Indian Independence Act (1947)?",
        "options": [
          "Cabinet Mission",
          "Mountbatten Plan (3 June 1947)",
          "Wavell Plan",
          "Cripps Mission"
        ],
        "correctIndex": 1,
        "explanation": "The June 3 Mountbatten Plan directly formed the basis of the Independence Act (18 July 1947).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Arrange in sequence:\n1. Brahmo Samaj  2. Revolt of 1857  3. Arya Samaj  4. Formation of INC",
        "options": [
          "1 – 2 – 3 – 4",
          "2 – 1 – 3 – 4",
          "1 – 3 – 2 – 4",
          "1 – 2 – 4 – 3"
        ],
        "correctIndex": 0,
        "explanation": "Brahmo Samaj (1828) → Revolt (1857) → Arya Samaj (1875) → INC (1885).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "In which year did Nadir Shah invade India and defeat Mughal Emperor Muhammad Shah at Karnal?",
        "options": [
          "1707",
          "1739",
          "1757",
          "1761"
        ],
        "correctIndex": 1,
        "explanation": "Nadir Shah invaded in 1739, carrying away the Peacock Throne and Koh-i-Noor.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Arrange:\n1. Cripps Mission  2. August Offer  3. Quit India  4. Wavell Plan",
        "options": [
          "2 – 1 – 3 – 4",
          "1 – 2 – 3 – 4",
          "2 – 3 – 1 – 4",
          "3 – 2 – 1 – 4"
        ],
        "correctIndex": 0,
        "explanation": "August Offer (1940) → Cripps (Mar 1942) → Quit India (Aug 1942) → Wavell Plan (1945).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which happened FIRST in 1946?",
        "options": [
          "Direct Action Day",
          "Cabinet Mission arrival",
          "RIN Mutiny",
          "Interim Govt formation"
        ],
        "correctIndex": 2,
        "explanation": "RIN Mutiny (Feb 1946) → Cabinet Mission (Mar 1946) → Direct Action Day (Aug 1946) → Interim Govt (Sep 1946).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Match the exact year of the Treaty of Allahabad (Diwani of Bengal, Bihar & Orissa):",
        "options": [
          "1757",
          "1764",
          "1765",
          "1773"
        ],
        "correctIndex": 2,
        "explanation": "Signed in 1765 by Robert Clive after the Battle of Buxar (1764).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Arrange:\n1. Poona Pact  2. Dandi March  3. Gandhi–Irwin Pact  4. Lahore Purna Swaraj",
        "options": [
          "4 – 2 – 3 – 1",
          "2 – 4 – 3 – 1",
          "4 – 3 – 2 – 1",
          "3 – 4 – 2 – 1"
        ],
        "correctIndex": 0,
        "explanation": "Lahore (Dec 1929) → Dandi (Mar 1930) → Gandhi–Irwin (Mar 1931) → Poona Pact (Sep 1932).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "In which year did the First Passenger Railway run from Bombay to Thane?",
        "options": [
          "1835",
          "1853",
          "1857",
          "1861"
        ],
        "correctIndex": 1,
        "explanation": "16 April 1853 under Lord Dalhousie.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Arrange:\n1. Permanent Settlement  2. Abolition of Sati  3. Fall of Tipu Sultan  4. Regulating Act",
        "options": [
          "4 – 1 – 3 – 2",
          "1 – 4 – 3 – 2",
          "4 – 3 – 1 – 2",
          "3 – 4 – 1 – 2"
        ],
        "correctIndex": 0,
        "explanation": "Regulating Act (1773) → Permanent Settlement (1793) → Tipu's fall (1799) → Sati ban (1829).",
        "examTag": "Practice MCQ",
        "isPyq": false
      }
    ]
  },
  {
    "id": "ch-history-24",
    "moduleId": "mod-modern-history",
    "slug": "master-revision-inc-sessions-books-newspapers-slogans",
    "chapterNumber": 25,
    "title": "Master Revision: INC Sessions, Books, Newspapers & Slogans",
    "summary": "Ultimate last-day exam checklist: must-know INC Sessions (1885–1946), classic freedom-struggle books & authors, revolutionary newspapers & editors, and iconic slogans.",
    "readTimeMinutes": 8,
    "sortOrder": 250,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <h2 class=\"hand-sec\">1. Landmark INC Sessions (1885–1946)</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Year &amp; Place</th>\n        <th>President</th>\n        <th>Exam Highlight</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td><strong>1885 · Bombay</strong></td><td>W. C. Bonnerjee</td><td>1st session (72 delegates)</td></tr>\n      <tr><td><strong>1887 · Madras</strong></td><td>Badruddin Tyabji</td><td><mark>1st Muslim President</mark></td></tr>\n      <tr><td><strong>1888 · Allahabad</strong></td><td><strong>George Yule</strong></td><td>1st British / European President</td></tr>\n      <tr><td><strong>1896 · Calcutta</strong></td><td>Rahimtulla Sayani</td><td><em>Vande Mataram</em> sung 1st time</td></tr>\n      <tr><td><strong>1907 · Surat</strong></td><td>Rash Behari Ghosh</td><td>Surat Split (Moderates vs Extremists)</td></tr>\n      <tr><td><strong>1911 · Calcutta</strong></td><td>Bishan Narayan Dhar</td><td><em>Jana Gana Mana</em> sung 1st time</td></tr>\n      <tr><td><strong>1916 · Lucknow</strong></td><td>A. C. Mazumdar</td><td>Reunion + Lucknow Pact (INC–League)</td></tr>\n      <tr><td><strong>1917 · Calcutta</strong></td><td><strong>Annie Besant</strong></td><td><mark class=\"hand-pink\">1st Woman President</mark></td></tr>\n      <tr><td><strong>1924 · Belgaum</strong></td><td><strong>Mahatma Gandhi</strong></td><td>Only session chaired by Gandhi</td></tr>\n      <tr><td><strong>1925 · Kanpur</strong></td><td><strong>Sarojini Naidu</strong></td><td>1st Indian Woman President</td></tr>\n      <tr><td><strong>1929 · Lahore</strong></td><td>Jawaharlal Nehru</td><td><strong>Purna Swaraj</strong> declaration</td></tr>\n      <tr><td><strong>1931 · Karachi</strong></td><td>Sardar Patel</td><td>Fundamental Rights &amp; Economic Prog.</td></tr>\n      <tr><td><strong>1938 · Haripura</strong></td><td>Subhas Chandra Bose</td><td>National Planning Committee</td></tr>\n      <tr><td><strong>1946 · Meerut</strong></td><td>J. B. Kripalani</td><td>INC President at Independence (1947)</td></tr>\n    </tbody>\n  </table>\n\n  <h2 class=\"hand-sec\">2. Must-Know Books &amp; Newspapers</h2>\n  <div class=\"hand-row\">\n    <table class=\"hand-table\">\n      <thead><tr><th>Book</th><th>Author</th></tr></thead>\n      <tbody>\n        <tr><td><em>Poverty &amp; Un-British Rule</em></td><td>Dadabhai Naoroji</td></tr>\n        <tr><td><em>Hind Swaraj / My Experiments</em></td><td>Mahatma Gandhi</td></tr>\n        <tr><td><em>Discovery of India</em></td><td>Jawaharlal Nehru</td></tr>\n        <tr><td><em>The Indian Struggle</em></td><td>Subhas Chandra Bose</td></tr>\n        <tr><td><em>India Wins Freedom</em></td><td>Maulana Abul Kalam Azad</td></tr>\n        <tr><td><em>Annihilation of Caste</em></td><td>Dr. B. R. Ambedkar</td></tr>\n        <tr><td><em>Unhappy India</em></td><td>Lala Lajpat Rai</td></tr>\n        <tr><td><em>Gita Rahasya</em></td><td>Bal Gangadhar Tilak</td></tr>\n      </tbody>\n    </table>\n    <table class=\"hand-table\">\n      <thead><tr><th>Newspaper</th><th>Founder / Editor</th></tr></thead>\n      <tbody>\n        <tr><td><em>Bengal Gazette (1780)</em></td><td>J. A. Hicky (1st in India)</td></tr>\n        <tr><td><em>Sambad Kaumudi / Mirat-ul</em></td><td>Raja Ram Mohan Roy</td></tr>\n        <tr><td><em>Kesari &amp; Maratha</em></td><td>B. G. Tilak</td></tr>\n        <tr><td><em>New India &amp; Commonweal</em></td><td>Annie Besant</td></tr>\n        <tr><td><em>Young India &amp; Harijan</em></td><td>Mahatma Gandhi</td></tr>\n        <tr><td><em>Al-Hilal</em></td><td>Maulana Azad</td></tr>\n        <tr><td><em>Amrita Bazar Patrika</em></td><td>Sisir Kumar Ghosh</td></tr>\n        <tr><td><em>Rast Goftar</em></td><td>Dadabhai Naoroji</td></tr>\n      </tbody>\n    </table>\n  </div>\n\n  <h2 class=\"hand-sec\">3. Iconic Slogans of the Freedom Struggle</h2>\n  <div class=\"hand-qrb\">\n    <div class=\"hand-qrb-title\">Quick Revision Box — Slogans</div>\n    <div class=\"hand-qrb-grid\">\n      <div>&#x2713; <strong>&ldquo;Swaraj is my birthright&rdquo;</strong> — Tilak</div>\n      <div>&#x2713; <strong>&ldquo;Do or Die&rdquo; / &ldquo;Quit India&rdquo;</strong> — Gandhi</div>\n      <div>&#x2713; <strong>&ldquo;Inquilab Zindabad&rdquo;</strong> — Hasrat Mohani / Bhagat Singh</div>\n      <div>&#x2713; <strong>&ldquo;Give me blood...&rdquo; / &ldquo;Jai Hind&rdquo;</strong> — S. C. Bose</div>\n    </div>\n  </div>\n</div>",
    "keyTakeaways": [
      "Key INC 'Firsts': W. C. Bonnerjee (1885 Bombay, 1st Pres), Badruddin Tyabji (1887 Madras, 1st Muslim), George Yule (1888 Allahabad, 1st British/European), Annie Besant (1917 Calcutta, 1st Woman), Sarojini Naidu (1925 Kanpur, 1st Indian Woman).",
      "Landmark INC sessions: Belgaum 1924 (Gandhi — only session), Lahore 1929 (Nehru — Purna Swaraj), Karachi 1931 (Patel — Fund. Rights), Haripura 1938 (Bose), Meerut 1946 (J. B. Kripalani — at Independence).",
      "Must-know books: Poverty & Un-British Rule (Dadabhai Naoroji), Discovery of India (Nehru), Hind Swaraj (Gandhi), India Wins Freedom (Azad), Unhappy India (Lajpat Rai), Annihilation of Caste (Ambedkar).",
      "Key slogans: 'Swaraj is my birthright' (Tilak), 'Do or Die' (Gandhi), 'Give me blood...' / 'Jai Hind' (Bose), 'Inquilab Zindabad' (popularised by Bhagat Singh; coined by Hasrat Mohani)."
    ],
    "quiz": [
      {
        "question": "In which session of the Indian National Congress did George Yule become the first British/European President (1888)?",
        "options": [
          "Calcutta",
          "Allahabad",
          "Madras",
          "Bombay"
        ],
        "correctIndex": 1,
        "explanation": "George Yule presided over the 4th INC Session at Allahabad in 1888.",
        "examTag": "SSC CGL Tier-I 2022",
        "isPyq": true,
        "refUrl": "https://testbook.com/question-answer/in-which-of-the-following-sessions-of-the-indian-n--6274acc86e08d3aa09f40aed"
      },
      {
        "question": "Who was the first WOMAN President of the Indian National Congress?",
        "options": [
          "Sarojini Naidu",
          "Annie Besant",
          "Nellie Sengupta",
          "Indira Gandhi"
        ],
        "correctIndex": 1,
        "explanation": "Annie Besant (1917 Calcutta) was 1st Woman President; Sarojini Naidu (1925 Kanpur) was 1st INDIAN Woman President.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who was the first MUSLIM President of the Indian National Congress (1887 Madras)?",
        "options": [
          "Maulana Azad",
          "Badruddin Tyabji",
          "Rahimtulla Sayani",
          "M. A. Ansari"
        ],
        "correctIndex": 1,
        "explanation": "Badruddin Tyabji presided over the 3rd INC Session at Madras in 1887.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who was the President of the Indian National Congress at the time of Indian Independence (August 1947)?",
        "options": [
          "Jawaharlal Nehru",
          "Dr. Rajendra Prasad",
          "J. B. Kripalani",
          "Maulana Azad"
        ],
        "correctIndex": 2,
        "explanation": "Acharya J. B. Kripalani (elected at Meerut, 1946) was INC President on 15 August 1947.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "At which INC Session was the national anthem 'Jana Gana Mana' first sung (1911)?",
        "options": [
          "1896 Calcutta",
          "1907 Surat",
          "1911 Calcutta",
          "1916 Lucknow"
        ],
        "correctIndex": 2,
        "explanation": "1896 Calcutta = Vande Mataram; 1911 Calcutta (B. N. Dhar) = Jana Gana Mana.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who wrote the classic book 'India Wins Freedom'?",
        "options": [
          "Jawaharlal Nehru",
          "Maulana Abul Kalam Azad",
          "Subhas Chandra Bose",
          "Dr. Rajendra Prasad"
        ],
        "correctIndex": 1,
        "explanation": "Maulana Azad (also editor of Al-Hilal) authored 'India Wins Freedom'.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who authored 'Poverty and Un-British Rule in India', explaining the Drain of Wealth theory?",
        "options": [
          "R. C. Dutt",
          "Dadabhai Naoroji",
          "M. G. Ranade",
          "G. K. Gokhale"
        ],
        "correctIndex": 1,
        "explanation": "'Grand Old Man of India' Dadabhai Naoroji authored this foundational economic critique.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who originally coined the slogan 'Inquilab Zindabad' (later immortalised by Bhagat Singh)?",
        "options": [
          "Bhagat Singh",
          "Hasrat Mohani",
          "Muhammad Iqbal",
          "Chandra Shekhar Azad"
        ],
        "correctIndex": 1,
        "explanation": "Urdu poet Maulana Hasrat Mohani coined 'Inquilab Zindabad' in 1921; Bhagat Singh popularised it nationwide.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who founded the famous Bengali newspaper 'Amrita Bazar Patrika'?",
        "options": [
          "Raja Ram Mohan Roy",
          "Sisir Kumar Ghosh",
          "Surendranath Banerjea",
          "Dadabhai Naoroji"
        ],
        "correctIndex": 1,
        "explanation": "Sisir Kumar Ghosh founded Amrita Bazar Patrika, which switched overnight to English to bypass the 1878 VPA.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who wrote 'Gita Rahasya' while imprisoned in Mandalay Jail?",
        "options": [
          "Mahatma Gandhi",
          "Bal Gangadhar Tilak",
          "Aurobindo Ghosh",
          "Lala Lajpat Rai"
        ],
        "correctIndex": 1,
        "explanation": "Tilak authored 'Gita Rahasya' during his six-year sentence in Mandalay, Burma.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who wrote 'The Indian Struggle'?",
        "options": [
          "Jawaharlal Nehru",
          "Subhas Chandra Bose",
          "Dr. B. R. Ambedkar",
          "C. R. Das"
        ],
        "correctIndex": 1,
        "explanation": "Subhas Chandra Bose authored 'The Indian Struggle' (1920–1942).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who authored the influential work 'Annihilation of Caste' (1936)?",
        "options": [
          "Jyotirao Phule",
          "Dr. B. R. Ambedkar",
          "Periyar",
          "Sri Narayana Guru"
        ],
        "correctIndex": 1,
        "explanation": "Dr. B. R. Ambedkar published 'Annihilation of Caste' in 1936.",
        "examTag": "Practice MCQ",
        "isPyq": false
      }
    ]
  },
  {
    "id": "ch-history-25",
    "moduleId": "mod-modern-history",
    "slug": "tribal-civil-and-peasant-uprisings",
    "chapterNumber": 26,
    "title": "Tribal, Civil & Peasant Uprisings (1763–1924)",
    "summary": "Complete exam guide to all 9 major Tribal Uprisings (Khasi, Bhil, Ramosi, Pagal Panthi, Ahom, Kol, Santhal, Munda & Rampa) and all 9 major Civil & Peasant Uprisings (Sanyasi, Rangpur, Poligar, Velu Thampi, Paika, Indigo, Pabna, Deccan Riots & Eka Movement).",
    "readTimeMinutes": 14,
    "sortOrder": 260,
    "status": "published",
    "contentHtml": "<div class=\"hand-sheet\">\n  <h2 class=\"hand-sec\">1. Tribal Uprisings (Against British &amp; Their Agents)</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Uprising &amp; Period</th>\n        <th>Region / Place</th>\n        <th>Leader(s)</th>\n        <th>Key Context &amp; Outcome</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr>\n        <td><strong>1. Khasi Uprising</strong><br />(1793–1833; main war 1829–33)</td>\n        <td>Khasi Hills (Meghalaya)</td>\n        <td><strong>Tirut Singh</strong></td>\n        <td>British built a road through Khasi domain linking <strong>Brahmaputra &ndash; Sylhet</strong>; Garos joined the revolt. <strong>Outcome:</strong> Suppressed by superior British force.</td>\n      </tr>\n      <tr>\n        <td><strong>2. Bhil Uprising</strong><br />(1819)</td>\n        <td>Khandesh (Maharashtra)</td>\n        <td>Instigated by <strong>Trimbakji</strong> (rebel minister of Baji Rao II)</td>\n        <td>Bhils resented British occupation after 1818. <strong>Outcome:</strong> British used military force + conciliatory land grants.</td>\n      </tr>\n      <tr>\n        <td><strong>3. Ramosi Uprising</strong><br />(1822–87)</td>\n        <td>Western Ghats</td>\n        <td><strong>Chittur Singh</strong> (1822), <strong>Umaji</strong> (1825–26), <strong>Vasudev Balwant Phadke</strong> <em>(active 1879; d. 1883)</em></td>\n        <td>Lost livelihood after Maratha collapse. <strong>Outcome:</strong> British eventually recruited them as <strong>Hill Police</strong>.</td>\n      </tr>\n      <tr>\n        <td><strong>4. Pagal Panthi Revolt</strong><br />(1825–35)</td>\n        <td>North Bengal</td>\n        <td><strong>Karam Shah</strong> (founder) &amp; son <strong>Tipu Shah</strong> (leader)</td>\n        <td>Semi-religious sect uniting <strong>Hajong &amp; Garo tribes</strong> against zamindari oppression. <strong>Outcome:</strong> British initially conceded, later suppressed.</td>\n      </tr>\n      <tr>\n        <td><strong>5. Ahom Revolt</strong><br />(1828–33)</td>\n        <td>Assam</td>\n        <td><strong>Gomdhar Konwar</strong></td>\n        <td>British reneged on promise (made after 1st Burma War) to leave Assam. <strong>Outcome:</strong> Upper Assam given to <strong>Maharaja Purandar Singh Narendra</strong>.</td>\n      </tr>\n      <tr>\n        <td><strong>6. Kol Uprising</strong><br />(1831–32)</td>\n        <td>Singhbhum (spread to Ranchi, Hazaribagh, Palamau)</td>\n        <td>No single leader (tribal chiefs)</td>\n        <td>Tribal land transferred to non-tribals; new laws threatened chiefs&apos; power. <strong>Outcome:</strong> Brutally suppressed.</td>\n      </tr>\n      <tr>\n        <td><strong>7. Santhal Rebellion</strong><br />(1855–56)</td>\n        <td>Rajmahal Hills (Damin-i-Koh)</td>\n        <td><strong>Sidhu &amp; Kanhu</strong></td>\n        <td>Against police, zamindars &amp; moneylenders; ban on shifting cultivation; declared area autonomous. <strong>Outcome:</strong> Govt created separate <strong>Santhal Parganas district</strong>.</td>\n      </tr>\n      <tr>\n        <td><strong>8. Munda Uprising</strong><br />(1899–1900)</td>\n        <td>South of Ranchi (Jharkhand)</td>\n        <td><strong>Birsa Munda</strong> (<em><strong>Ulgulan</strong></em> = Great Tumult)</td>\n        <td>Began as religious movement; opposed zamindars, moneylenders, forest contractors &amp; missionaries; raised white flag of <em>&ldquo;Birsa Raj&rdquo;</em>. <strong>Outcome:</strong> Birsa died of cholera (1900); led to <strong>tribal land-protection laws</strong> (Chotanagpur Tenancy Act, 1908).</td>\n      </tr>\n      <tr>\n        <td><strong>9. Rampa Rebellion</strong><br />(1922–24)</td>\n        <td>Godavari region, Andhra Pradesh</td>\n        <td><strong>Alluri Sitarama Raju</strong></td>\n        <td>Against oppressive forest laws &amp; moneylenders; inspired by Non-Cooperation Movement; admired Gandhi but believed in armed struggle. <strong>Outcome:</strong> Raju executed (<strong>May 1924</strong>).</td>\n      </tr>\n    </tbody>\n  </table>\n\n  <h2 class=\"hand-sec\">2. Civil &amp; Peasant Uprisings (Revenue, Rent &amp; Debt Burden)</h2>\n  <table class=\"hand-table\">\n    <thead>\n      <tr>\n        <th>Uprising &amp; Period</th>\n        <th>Region / Place</th>\n        <th>Leader(s)</th>\n        <th>Cause, Key Literary Link &amp; Outcome</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr>\n        <td><strong>1. Sanyasi Revolt</strong><br />(1763–1800)</td>\n        <td>Eastern India (Bengal &amp; Bihar)</td>\n        <td><strong>Majnu Shah Fakir</strong>, <strong>Bhawani Pathak</strong>, <strong>Debi Chaudhurani</strong></td>\n        <td>1770 Bengal famine &amp; restrictions on pilgrimage. Suppressed by <strong>Warren Hastings</strong>. Basis of Bankim Chandra&apos;s classic novel <em><strong>Anandamath</strong></em>.</td>\n      </tr>\n      <tr>\n        <td><strong>2. Peasant Uprising of Rangpur</strong><br />(1783)</td>\n        <td>Rangpur &amp; Dinajpur, Bengal</td>\n        <td><strong>Dirjinarayan</strong></td>\n        <td>High revenue under <strong>Ijaradari system</strong> &amp; brutal contractor <strong>Debi Singh</strong>. Remembered as the <strong>first joint Hindu&ndash;Muslim uprising</strong> against British revenue system.</td>\n      </tr>\n      <tr>\n        <td><strong>3. Poligar Revolt</strong><br />(1795–1805)</td>\n        <td>South India (Tirunelveli / TN)</td>\n        <td><strong>Kattabomman Nayakan</strong></td>\n        <td>Poligars lost sovereignty when EIC took over from the Nawab of Arcot. One of the <strong>earliest anti-British armed resistances</strong> in South India.</td>\n      </tr>\n      <tr>\n        <td><strong>4. Velu Thampi Revolt</strong><br />(1808–09)</td>\n        <td>Travancore (Kerala)</td>\n        <td><strong>Velu Thampi</strong> (Dewan)</td>\n        <td>Opposed harsh <strong>Subsidiary Alliance</strong> burdens. Wounded &amp; died in forest; body hanged posthumously as a warning &mdash; symbol of nobility resisting Subsidiary Alliance.</td>\n      </tr>\n      <tr>\n        <td><strong>5. Paika Rebellion</strong><br />(1817)</td>\n        <td>Odisha (Khurda)</td>\n        <td><strong>Bakshi Jagabandhu Bidyadhar</strong></td>\n        <td>Revenue oppression, salt tax &amp; abolition of <strong>cowrie currency</strong>. Known as <em><strong>Paika Bidroh</strong></em>; seen by some historians as a precursor to 1857.</td>\n      </tr>\n      <tr>\n        <td><strong>6. Indigo Revolt</strong><br />(1859–60)</td>\n        <td>Bengal (Nadia, Pabna)</td>\n        <td><strong>Biswas brothers</strong> (<em>Digambar &amp; Bishnu</em>)</td>\n        <td>Planters forced ryots to grow indigo via coercive <em>satta</em> contracts. Immortalised in <em><strong>Nil Darpan</strong></em> (1858–59) by <strong>Dinabandhu Mitra</strong>. First <em>&ldquo;successful&rdquo;</em> peasant agitation.</td>\n      </tr>\n      <tr>\n        <td><strong>7. Pabna Rebellion</strong><br />(1873–75)</td>\n        <td>East Bengal (Pabna)</td>\n        <td><strong>Ishan Chandra Roy</strong>, <strong>Shambhu Pal</strong>, <strong>Khoodi Mollah</strong></td>\n        <td>Forceful rent enhancement &amp; denial of occupancy rights under <strong>Act X of 1859</strong>; supported by <em>Bankim Chandra &amp; R. C. Dutt</em>. <strong>Outcome:</strong> <strong>Bengal Tenancy Act, 1885</strong>.</td>\n      </tr>\n      <tr>\n        <td><strong>8. Deccan Riots</strong><br />(1874–75)</td>\n        <td>Pune &amp; Ahmednagar (Maharashtra)</td>\n        <td>Ryots (no single leader)</td>\n        <td>Revenue hike after cotton boom &amp; crippling debt &mdash; ryots attacked moneylenders&apos; account books &amp; bonds. <strong>Outcome:</strong> Deccan Riots Commission &amp; <strong>Deccan Agriculturists&apos; Relief Act, 1879</strong>.</td>\n      </tr>\n      <tr>\n        <td><strong>9. Eka Movement</strong><br />(1921)</td>\n        <td>Northern UP (Awadh)</td>\n        <td><strong>Madari Pasi</strong> <em>(parallel Kisan Sabha by <strong>Baba Ramchandra</strong>)</em></td>\n        <td>Rents demanded <strong>50% above recorded rates</strong>; taluqdar oppression. <strong>Outcome:</strong> <strong>Oudh Rent (Amendment) Act, 1922</strong>.</td>\n      </tr>\n    </tbody>\n  </table>\n\n  <div class=\"hand-rev\">\n    <div class=\"hand-rev-head\">Quick Revision Box — Key Matches</div>\n    <div class=\"hand-rev-body\">\n      <div>&#x2713; <strong>Sanyasi / Indigo:</strong> <em>Anandamath</em> (Bankim) / <em>Nil Darpan</em> (Dinabandhu Mitra)</div>\n      <div>&#x2713; <strong>Rangpur (1783):</strong> Debi Singh &middot; 1st joint Hindu–Muslim uprising</div>\n      <div>&#x2713; <strong>Paika (1817) / Ahom (1828):</strong> Bakshi Jagabandhu / Gomdhar Konwar</div>\n      <div>&#x2713; <strong>Santhal (1855–56):</strong> Sidhu &amp; Kanhu &rarr; Santhal Parganas</div>\n      <div>&#x2713; <strong>Munda (1899–1900):</strong> Birsa Munda &middot; <em>Ulgulan</em> (Great Tumult)</div>\n      <div>&#x2713; <strong>Pabna / Deccan / Eka:</strong> Act 1885 / Act 1879 / Oudh Rent Act 1922</div>\n      <div>&#x2713; <strong>Rampa (1922–24):</strong> Alluri Sitarama Raju (executed May 1924)</div>\n    </div>\n  </div>\n</div>",
    "keyTakeaways": [
      "9 Tribal Uprisings: Khasi (1793–1833; Tirut Singh), Bhil (1819; Trimbakji), Ramosi (1822–87; Chittur Singh, Umaji, V. B. Phadke), Pagal Panthi (1825–35; Karam Shah & Tipu Shah), Ahom (1828–33; Gomdhar Konwar), Kol (1831–32; Singhbhum), Santhal (1855–56; Sidhu & Kanhu), Munda (1899–1900; Birsa Munda / Ulgulan), and Rampa (1922–24; Alluri Sitarama Raju).",
      "9 Civil & Peasant Uprisings: Sanyasi (1763–1800; Majnu Shah, Bhawani Pathak, Debi Chaudhurani — Anandamath), Rangpur (1783; Dirjinarayan vs Debi Singh — 1st joint Hindu–Muslim uprising), Poligar (1795–1805; Kattabomman Nayakan), Velu Thampi (1808–09; Travancore), Paika (1817; Bakshi Jagabandhu Bidyadhar), Indigo (1859–60; Biswas brothers — Nil Darpan), Pabna (1873–75; Bengal Tenancy Act 1885), Deccan Riots (1874–75; Relief Act 1879), and Eka Movement (1921; Madari Pasi — Oudh Rent Act 1922).",
      "Key legislation born from uprisings: Santhal Parganas district (after 1855–56), Deccan Agriculturists' Relief Act (1879), Bengal Tenancy Act (1885), tribal land-protection laws (after Munda Ulgulan 1899–1900), and Oudh Rent (Amendment) Act (1922).",
      "Famous literary links: Bankim Chandra's Anandamath (Sanyasi Revolt) and Dinabandhu Mitra's Nil Darpan (Indigo Revolt, 1858–59)."
    ],
    "quiz": [
      {
        "question": "Who led the Khasi Uprising against the British road linking Brahmaputra and Sylhet?",
        "options": [
          "Gomdhar Konwar",
          "Tirut Singh",
          "Sidhu",
          "Alluri Sitarama Raju"
        ],
        "correctIndex": 1,
        "explanation": "Tirut Singh led the Khasi Hills resistance (supported by the Garos) against British road construction through Khasi territory.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who led the Ahom Revolt (1828–33) in Assam after the British broke their First Burma War promise?",
        "options": [
          "Tirut Singh",
          "Gomdhar Konwar",
          "Karam Shah",
          "Chittur Singh"
        ],
        "correctIndex": 1,
        "explanation": "Gomdhar Konwar led the Ahom Revolt; the British later handed Upper Assam to Maharaja Purandar Singh Narendra.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "The Pagal Panthi Revolt (1825–35) in North Bengal was founded by Karam Shah and led by his son:",
        "options": [
          "Dudu Mian",
          "Tipu Shah",
          "Majnu Shah",
          "Khoodi Mollah"
        ],
        "correctIndex": 1,
        "explanation": "Tipu Shah led Hajong and Garo tribes under the semi-religious Pagal Panthi sect against zamindari oppression.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which tribal rebellion (1855–56) led by Sidhu & Kanhu resulted in the creation of a separate district?",
        "options": [
          "Kol Uprising",
          "Santhal Rebellion",
          "Munda Uprising",
          "Bhil Uprising"
        ],
        "correctIndex": 1,
        "explanation": "Following the Santhal Rebellion in the Rajmahal Hills, the government carved out the separate Santhal Parganas district.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "What does the term 'Ulgulan' associated with Birsa Munda's revolt (1899–1900) mean?",
        "options": [
          "Peaceful protest",
          "Great Tumult",
          "Forest law",
          "White flag"
        ],
        "correctIndex": 1,
        "explanation": "'Ulgulan' means 'Great Tumult'; Birsa Munda raised the white flag of 'Birsa Raj' south of Ranchi.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who led the Rampa Rebellion (1922–24) in the Godavari region of Andhra Pradesh?",
        "options": [
          "Birsa Munda",
          "Alluri Sitarama Raju",
          "Bakshi Jagabandhu",
          "Velu Thampi"
        ],
        "correctIndex": 1,
        "explanation": "Alluri Sitarama Raju admired Gandhi but believed in armed struggle against forest laws; he was executed in May 1924.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which uprising formed the historical basis of Bankim Chandra Chatterjee's famous novel 'Anandamath'?",
        "options": [
          "Indigo Revolt",
          "Sanyasi Revolt",
          "Pabna Rebellion",
          "Paika Rebellion"
        ],
        "correctIndex": 1,
        "explanation": "The Sanyasi Revolt (1763–1800), led by Majnu Shah Fakir, Bhawani Pathak & Debi Chaudhurani, inspired 'Anandamath'.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Which 1783 rebellion in Bengal against contractor Debi Singh is regarded as the first joint Hindu–Muslim uprising against British revenue policy?",
        "options": [
          "Rangpur Uprising",
          "Pabna Rebellion",
          "Indigo Revolt",
          "Sanyasi Revolt"
        ],
        "correctIndex": 0,
        "explanation": "Led by Dirjinarayan in Rangpur and Dinajpur, peasants united across communities against the brutal Ijaradari system.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who led the Paika Rebellion (Paika Bidroh) in Odisha in 1817?",
        "options": [
          "Kattabomman Nayakan",
          "Velu Thampi",
          "Bakshi Jagabandhu Bidyadhar",
          "Madari Pasi"
        ],
        "correctIndex": 2,
        "explanation": "Bakshi Jagabandhu Bidyadhar led the 1817 Paika Rebellion against revenue oppression, salt tax & abolition of cowrie currency.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who authored the play 'Nil Darpan' (1858–59) depicting the plight of Bengal's indigo peasants?",
        "options": [
          "Bankim Chandra",
          "Dinabandhu Mitra",
          "R. C. Dutt",
          "Biswas brothers"
        ],
        "correctIndex": 1,
        "explanation": "Dinabandhu Mitra wrote 'Nil Darpan' highlighting coercive satta contracts during the Indigo Revolt (1859–60).",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "The Pabna Rebellion (1873–75) in East Bengal led directly to which landmark legislation?",
        "options": [
          "Deccan Relief Act, 1879",
          "Bengal Tenancy Act, 1885",
          "Oudh Rent Act, 1922",
          "Act X of 1859"
        ],
        "correctIndex": 1,
        "explanation": "Led by Ishan Chandra Roy, Shambhu Pal & Khoodi Mollah, the agitation resulted in the Bengal Tenancy Act of 1885.",
        "examTag": "Practice MCQ",
        "isPyq": false
      },
      {
        "question": "Who led the Eka Movement (1921) in northern UP against rents 50% above recorded rates?",
        "options": [
          "Tipu Shah",
          "Madari Pasi",
          "Ishan Chandra Roy",
          "Umaji"
        ],
        "correctIndex": 1,
        "explanation": "Madari Pasi led the Eka Movement (with Baba Ramchandra leading a parallel Kisan Sabha), culminating in the Oudh Rent Act 1922.",
        "examTag": "Practice MCQ",
        "isPyq": false
      }
    ]
  }
];
