import type { LearningChapter } from "./types";

type SeedChapter = Omit<LearningChapter, "createdAt" | "updatedAt">;

export const POLITY_CHAPTERS_9_TO_16: SeedChapter[] = [
  {
    id: "ch-polity-9-union-executive",
    moduleId: "mod-indian-polity",
    slug: "president-vice-president-and-pm",
    chapterNumber: 9,
    title: "President, Vice-President & Prime Minister",
    summary:
      "Nominal vs real executive heads, how India's President is elected and impeached, ordinance & pardon powers, and the Prime Minister's pivotal role.",
    readTimeMinutes: 10,
    sortOrder: 90,
    status: "published",
    contentHtml: `<div class="note-story">
  <span class="note-kicker">Opening Story · Two Chairs at the Top of the Republic</span>
  <p>Think of the Indian State like a grand ship. The <strong>President</strong> sits on the ceremonial bridge holding the constitutional flag — every treaty, order, and Act is signed in their name. Yet the <strong>Prime Minister</strong> stands at the engine room wheel with the Council of Ministers, steering daily policy. Because India follows the British-style <strong>Parliamentary System</strong>, the President acts on the aid and advice of the PM's Cabinet (Art. 74).</p>
</div>

[[visual:polity-executive-chart]]

<h2>President vs Vice-President — Side-by-Side</h2>
<table>
  <thead>
    <tr>
      <th>Feature</th>
      <th>President (Art. 52)</th>
      <th>Vice-President (Art. 63)</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>Minimum Age</strong></td><td>35 years</td><td>35 years</td></tr>
    <tr><td><strong>Electoral College</strong></td><td><strong>Elected</strong> MPs (LS+RS) + <strong>Elected</strong> MLAs (States + Delhi/Puducherry)</td><td><strong>All</strong> MPs of LS + RS (both elected &amp; nominated; NO MLAs)</td></tr>
    <tr><td><strong>Oath Administered By</strong></td><td>Chief Justice of India</td><td>President of India</td></tr>
    <tr><td><strong>Resignation Given To</strong></td><td>Vice-President</td><td>President</td></tr>
    <tr><td><strong>Removal Method</strong></td><td>Impeachment (Art. 61) — 2/3 of <em>total</em> membership of both Houses</td><td>RS resolution (effective majority) + LS agreement</td></tr>
    <tr><td><strong>Key Power / Role</strong></td><td>Ordinance (Art. 123), Pardon (Art. 72), Veto (Art. 111)</td><td>Ex-officio Chairman of Rajya Sabha (Art. 64)</td></tr>
  </tbody>
</table>

<div class="note-topic">
  <span class="note-kicker">Important Topic · Five Pardoning Powers (Article 72)</span>
  <ul>
    <li><strong>Pardon:</strong> Completely removes both sentence and conviction.</li>
    <li><strong>Commutation:</strong> Replaces punishment with a <em>lighter form</em> (e.g., death → rigorous imprisonment).</li>
    <li><strong>Remission:</strong> Reduces duration without changing nature (e.g., 5 yrs RI → 2 yrs RI).</li>
    <li><strong>Respite:</strong> Lesser sentence due to special fact (e.g., disability or pregnancy).</li>
    <li><strong>Reprieve:</strong> Temporary stay of execution (especially death sentence).</li>
  </ul>
</div>

<div class="note-important">
  <span class="note-kicker">Important Note · President vs Governor Exam Trap</span>
  <p>Only the <strong>President</strong> can pardon a <strong>death sentence</strong> or a <strong>court-martial</strong> sentence (Art. 72). The Governor (Art. 161) cannot pardon death sentences (can only suspend/remit/commute) and has zero power over court-martials!</p>
</div>

<div class="note-memory">
  <span class="note-kicker">Memory Trick · Ordinance Articles</span>
  <p><strong>President Ordinance = Art. 123</strong>. Swap the first two digits → <strong>Governor Ordinance = Art. 213</strong>!</p>
</div>`,
    keyTakeaways: [
      "Article 52 establishes the President; Article 74 makes CoM advice binding (42nd & 44th Amendments).",
      "Nominated MPs and MLCs do NOT participate in the President's election — but nominated MPs DO participate in Impeachment (Art. 61)!",
      "Prime Minister is the real (de facto) head of government; Council of Ministers is capped at 15% of Lok Sabha strength (91st Amendment, 2003).",
      "Attorney General (Art. 76) is India's highest law officer — can speak in Parliament without the right to vote.",
    ],
    quiz: [
      {
        question: "Who administers the oath of office to the President of India?",
        options: ["Prime Minister", "Vice-President", "Chief Justice of India", "Speaker of Lok Sabha"],
        correctIndex: 2,
        explanation: "Under Article 60, the Chief Justice of India (or the senior-most SC judge in their absence) administers the oath to the President.",
      },
      {
        question: "Which Article empowers the President of India to promulgate Ordinances when Parliament is not in session?",
        options: ["Article 72", "Article 110", "Article 123", "Article 213"],
        correctIndex: 2,
        explanation: "Article 123 grants the President ordinance-making power; Article 213 grants the corresponding power to Governors.",
      },
      {
        question: "Who participates in the election of the Vice-President of India?",
        options: [
          "Only elected MPs and MLAs",
          "All MPs (elected & nominated) of Lok Sabha and Rajya Sabha",
          "Only elected MPs of Lok Sabha",
          "All MPs and State Legislative Council members",
        ],
        correctIndex: 1,
        explanation: "Under Article 66, the Vice-President is elected by all members (both elected and nominated) of both Houses of Parliament — state MLAs do not vote.",
      },
      {
        question: "Which Constitutional Amendment capped the size of the Council of Ministers at 15% of Lok Sabha's total strength?",
        options: ["86th Amendment", "91st Amendment (2003)", "97th Amendment", "99th Amendment"],
        correctIndex: 1,
        explanation: "The 91st Amendment Act, 2003 limited the total number of ministers (including PM) to 15% of the strength of the Lok Sabha.",
      },
      {
        question: "Which pardon power temporarily stays the execution of a death sentence?",
        options: ["Pardon", "Commutation", "Remission", "Reprieve"],
        correctIndex: 3,
        explanation: "Reprieve denotes a stay on the execution of a sentence (especially death) for a temporary period to allow a convict to seek mercy or commutation.",
      },
      {
        question: "Who is the highest law officer of the Government of India?",
        options: ["Solicitor General", "Attorney General (Art. 76)", "Chief Justice of India", "Law Minister"],
        correctIndex: 1,
        explanation: "The Attorney General of India (Article 76) is the chief legal advisor and highest law officer of the Union Government.",
      },
    ],
  },

  {
    id: "ch-polity-10-parliament",
    moduleId: "mod-indian-polity",
    slug: "parliament-of-india",
    chapterNumber: 10,
    title: "Parliament of India (Lok Sabha, Rajya Sabha & Bills)",
    summary:
      "India's supreme lawmaking engine: composition of both Houses, Speaker's authority, types of bills, Money Bill traps, Joint Sitting, and parliamentary motions.",
    readTimeMinutes: 11,
    sortOrder: 100,
    status: "published",
    contentHtml: `<div class="note-story">
  <span class="note-kicker">Opening Story · Two Voices, One Law</span>
  <p>Why does India need two Houses instead of one? Think of tea cooling in a saucer: the <strong>Lok Sabha</strong> is the hot, energetic cup representing the immediate pulse of voters every 5 years; the <strong>Rajya Sabha</strong> is the wide saucer that cools hasty bills, gives States a voice, and ensures Parliament never completely dissolves — even in a crisis.</p>
</div>

<figure class="note-figure">
  <img src="/learn/polity/polity-ch4-parliament-houses.jpg" alt="Editorial ink-and-wash architectural illustration of India's circular pillared Parliament House" loading="lazy" />
  <figcaption><strong>Reference Illustration ·</strong> The circular colonnade of India's Parliament House (Sansad Bhavan) — home to India's bicameral legislative engine under Article 79.</figcaption>
</figure>

[[visual:polity-parliament-art]]

<h2>Lok Sabha vs Rajya Sabha at a Glance</h2>
<table>
  <thead>
    <tr>
      <th>Feature</th>
      <th>Lok Sabha (House of People)</th>
      <th>Rajya Sabha (Council of States)</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>Article</strong></td><td>Article 81</td><td>Article 80</td></tr>
    <tr><td><strong>Max Strength</strong></td><td>550 (530 States + 20 UTs; Anglo-Indian seat ended by 104th Amend.)</td><td>250 (238 elected + 12 nominated by President)</td></tr>
    <tr><td><strong>Minimum Age</strong></td><td>25 years</td><td>30 years</td></tr>
    <tr><td><strong>Tenure</strong></td><td>5 years (can be dissolved earlier)</td><td>Permanent House (1/3 retire every 2 years; 6-yr term)</td></tr>
    <tr><td><strong>Money Bill Power</strong></td><td>Can only be introduced here; final say</td><td>Only 14 days to return/recommend</td></tr>
    <tr><td><strong>Presiding Officer</strong></td><td>Speaker (Art. 93)</td><td>Vice-President as Chairman (Art. 64)</td></tr>
  </tbody>
</table>

[[visual:polity-bill-flow]]

<div class="note-topic">
  <span class="note-kicker">Important Topic · Key Articles &amp; Exclusive Powers</span>
  <ul>
    <li><strong>Art. 108 (Joint Sitting):</strong> Summoned by <em>President</em>, presided over by <em>Speaker of Lok Sabha</em>. Allowed ONLY for Ordinary &amp; Financial Bills (NEVER Money or Constitutional Amendment Bills).</li>
    <li><strong>Art. 110 (Money Bill):</strong> The <strong>Speaker's decision</strong> on whether a bill is a Money Bill is final.</li>
    <li><strong>Art. 112 (Budget):</strong> Constitution calls it the <em>"Annual Financial Statement"</em> (the word "Budget" never appears in the Constitution!).</li>
    <li><strong>Art. 249 &amp; 312 (Rajya Sabha Exclusive):</strong> Only RS can empower Parliament to legislate on a State List subject (Art. 249) or create new All-India Services (Art. 312).</li>
  </ul>
</div>

<div class="note-important">
  <span class="note-kicker">Important Note · Three Sessions &amp; Maximum Gap</span>
  <p>The maximum gap between two sessions of Parliament <strong>cannot exceed 6 months</strong> (Art. 85). Quorum required to conduct business in either House is <strong>1/10th</strong> of total membership (Art. 100).</p>
</div>`,
    keyTakeaways: [
      "Parliament (Art. 79) = President + Rajya Sabha (Art. 80) + Lok Sabha (Art. 81).",
      "104th Amendment Act (2019) discontinued the nomination of 2 Anglo-Indian members to Lok Sabha.",
      "Speaker certifies Money Bills (Art. 110) and presides over Joint Sittings (Art. 108).",
      "No-Confidence Motion can only be introduced in the Lok Sabha and needs support of at least 50 members.",
      "Zero Hour is an Indian parliamentary innovation (not mentioned in the Rules of Procedure).",
    ],
    quiz: [
      {
        question: "Who presides over a Joint Sitting of both Houses of Parliament under Article 108?",
        options: ["President of India", "Vice-President", "Speaker of Lok Sabha", "Prime Minister"],
        correctIndex: 2,
        explanation: "The President summons the Joint Sitting, and the Speaker of the Lok Sabha presides over it (Article 118).",
      },
      {
        question: "For how many days can the Rajya Sabha hold a Money Bill before returning it to the Lok Sabha?",
        options: ["7 days", "14 days", "30 days", "6 months"],
        correctIndex: 1,
        explanation: "Under Article 109, the Rajya Sabha must return a Money Bill within 14 days; otherwise it is deemed passed.",
      },
      {
        question: "Which Article allows the Rajya Sabha alone to authorize creation of a new All-India Service?",
        options: ["Article 249", "Article 280", "Article 312", "Article 315"],
        correctIndex: 2,
        explanation: "Article 312 empowers Rajya Sabha to pass a resolution (2/3 majority) creating new All-India Services.",
      },
      {
        question: "What is the Constitution's official term for the Union Budget under Article 112?",
        options: ["National Budget Statement", "Annual Financial Statement", "Consolidated Money Plan", "Public Finance Bill"],
        correctIndex: 1,
        explanation: "The word 'Budget' is never used in the Constitution; Article 112 refers to it as the 'Annual Financial Statement'.",
      },
      {
        question: "What is the minimum quorum required to transact business in either House of Parliament?",
        options: ["1/5th of total strength", "1/10th of total strength", "50 members", "100 members"],
        correctIndex: 1,
        explanation: "Under Article 100(3), quorum is one-tenth of the total number of members of the House.",
      },
      {
        question: "Who has the final authority to certify whether a bill is a Money Bill or not?",
        options: ["President", "Finance Minister", "Speaker of Lok Sabha", "Supreme Court"],
        correctIndex: 2,
        explanation: "Article 110(3) makes the decision of the Speaker of the Lok Sabha final on whether a bill is a Money Bill.",
      },
      {
        question: "Which parliamentary tool is a uniquely Indian innovation NOT mentioned in the Rules of Procedure?",
        options: ["Question Hour", "Zero Hour", "Adjournment Motion", "Calling Attention Motion"],
        correctIndex: 1,
        explanation: "Zero Hour (immediately following Question Hour since 1962) is an informal Indian innovation absent from the written Rules.",
      },
    ],
  },

  {
    id: "ch-polity-11-state-government",
    moduleId: "mod-indian-polity",
    slug: "state-executive-and-legislature",
    chapterNumber: 11,
    title: "State Executive & State Legislature",
    summary:
      "Governor's dual role, Chief Minister and State CoM, Vidhan Sabha vs Vidhan Parishad (the 6 bicameral states!), and key differences from the Centre.",
    readTimeMinutes: 8,
    sortOrder: 110,
    status: "published",
    contentHtml: `<div class="note-story">
  <span class="note-kicker">Opening Story · A Mirror With One Distinct Twist</span>
  <p>Once you understand the Centre, State government feels like looking into a mirror — President becomes <strong>Governor</strong>, Prime Minister becomes <strong>Chief Minister</strong>, Lok Sabha becomes <strong>Vidhan Sabha</strong>. The one fascinating twist? Only <strong>six states</strong> in India keep an upper house (<strong>Vidhan Parishad</strong>), and Governors are <em>appointed</em> by the Centre rather than elected — giving them a unique dual role as both constitutional head of a state and bridge to New Delhi.</p>
</div>

<h2>Core Articles (Part VI, Articles 153–212)</h2>
<table>
  <thead>
    <tr>
      <th>Position / Body</th>
      <th>Article</th>
      <th>Key Exam Fact</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>Governor</strong></td><td>Art. 153–162</td><td>Min. age 35; holds office during <em>pleasure of President</em>; one person can be Governor of 2+ states (7th Amend.)</td></tr>
    <tr><td><strong>Chief Minister &amp; CoM</strong></td><td>Art. 163–164</td><td>Real executive; CoM capped at 15% of Vidhan Sabha (min. 12 ministers)</td></tr>
    <tr><td><strong>Advocate General</strong></td><td>Art. 165</td><td>Highest law officer of the State (appointed by Governor)</td></tr>
    <tr><td><strong>Legislative Assembly (Vidhan Sabha)</strong></td><td>Art. 170</td><td>Min. 60, Max. 500 members (exceptions: Goa, Sikkim, Mizoram)</td></tr>
    <tr><td><strong>Legislative Council (Vidhan Parishad)</strong></td><td>Art. 169 / 171</td><td>Max 1/3rd of Assembly (min. 40); permanent house like RS</td></tr>
  </tbody>
</table>

<div class="note-topic">
  <span class="note-kicker">Important Topic · The 6 Bicameral States (Vidhan Parishad)</span>
  <p>Currently only <strong>6 states</strong> have a Legislative Council: <strong>Andhra Pradesh, Telangana, Uttar Pradesh, Bihar, Maharashtra, and Karnataka</strong>.</p>
</div>

<div class="note-memory">
  <span class="note-kicker">Memory Trick · 6 Bicameral States ("TAJ UMBK" → "KUMBAT")</span>
  <p>Remember <strong>K – U – M – B – A – T</strong>: <strong>K</strong>arnataka, <strong>U</strong>ttar Pradesh, <strong>M</strong>aharashtra, <strong>B</strong>ihar, <strong>A</strong>ndhra Pradesh, <strong>T</strong>elangana!</p>
</div>

<div class="note-important">
  <span class="note-kicker">Important Note · How a Legislative Council Is Created or Abolished</span>
  <p>Under <strong>Article 169</strong>, Parliament can create or abolish a State Legislative Council by a <strong>simple majority</strong> (NOT an Art. 368 amendment) — provided the concerned State Assembly first passes a resolution by a <strong>special majority</strong>.</p>
</div>`,
    keyTakeaways: [
      "Governor is appointed by the President and acts as both nominal State head and Centre's representative.",
      "Only 6 states have a Legislative Council: UP, Bihar, Maharashtra, Karnataka, Andhra Pradesh, and Telangana (KUMBAT).",
      "Article 169 governs creation/abolition of a Legislative Council by Parliament after a special-majority Assembly resolution.",
      "Article 213 grants the Governor ordinance-making power; Article 200 covers Governor's options on state bills (including reserving for President).",
    ],
    quiz: [
      {
        question: "How many Indian states currently have a bicameral legislature (both Vidhan Sabha and Vidhan Parishad)?",
        options: ["5", "6", "7", "8"],
        correctIndex: 1,
        explanation: "Six states are bicameral: Andhra Pradesh, Telangana, Uttar Pradesh, Bihar, Maharashtra, and Karnataka.",
      },
      {
        question: "Which Article deals with the creation or abolition of a State Legislative Council?",
        options: ["Article 153", "Article 165", "Article 169", "Article 213"],
        correctIndex: 2,
        explanation: "Article 169 empowers Parliament to create or abolish a Vidhan Parishad following a special-majority resolution by the State Assembly.",
      },
      {
        question: "Who is the highest law officer of a State government in India?",
        options: ["Attorney General", "Advocate General (Art. 165)", "Solicitor General", "High Court Chief Justice"],
        correctIndex: 1,
        explanation: "Article 165 provides for the Advocate General, the highest law officer of the State.",
      },
      {
        question: "Which Constitutional Amendment enabled the appointment of the same person as Governor for two or more states?",
        options: ["1st Amendment", "7th Amendment (1956)", "42nd Amendment", "52nd Amendment"],
        correctIndex: 1,
        explanation: "The 7th Constitutional Amendment Act (1956) allowed one person to serve as Governor of two or more states.",
      },
      {
        question: "What is the minimum age required to be appointed as Governor of an Indian state?",
        options: ["25 years", "30 years", "35 years", "40 years"],
        correctIndex: 2,
        explanation: "Article 157 requires a Governor to be a citizen of India and at least 35 years old.",
      },
    ],
  },

  {
    id: "ch-polity-12-judiciary",
    moduleId: "mod-indian-polity",
    slug: "supreme-court-and-high-courts",
    chapterNumber: 12,
    title: "Supreme Court, High Courts & Judicial Review",
    summary:
      "India's single integrated judicial pyramid, Supreme Court jurisdiction, Collegium appointments, retirement ages, PIL, and landmark constitutional doctrines.",
    readTimeMinutes: 10,
    sortOrder: 120,
    status: "published",
    contentHtml: `<div class="note-story">
  <span class="note-kicker">Opening Story · A Postcard That Opened the Courtroom Doors</span>
  <p>In the early 1980s, ordinary citizens without money for lawyers began mailing simple postcards about bonded labour and polluted rivers straight to the Supreme Court. Judges like <strong>Justice P.N. Bhagwati</strong> treated those postcards as formal writ petitions — birthing <strong>Public Interest Litigation (PIL)</strong>. Overnight, the courtroom stopped belonging only to the wealthy and became a shield for India's voiceless citizens.</p>
</div>

<figure class="note-figure">
  <img src="/learn/polity/polity-ch5-supreme-court.jpg" alt="Editorial ink-and-wash illustration of the symmetrical dome and colonnade of the Supreme Court of India" loading="lazy" />
  <figcaption><strong>Reference Illustration ·</strong> The Supreme Court of India (inaugurated 28 January 1950) stands at the apex of India's single integrated judiciary — serving as the final interpreter and guardian of the Constitution.</figcaption>
</figure>

[[visual:polity-judiciary-art]]

<h2>Supreme Court vs High Courts — Quick Comparison</h2>
<table>
  <thead>
    <tr>
      <th>Feature</th>
      <th>Supreme Court (Art. 124)</th>
      <th>High Courts (Art. 214)</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>Current Count / Strength</strong></td><td>1 Court · Max 34 Judges (1 CJI + 33)</td><td>25 High Courts across India</td></tr>
    <tr><td><strong>Retirement Age</strong></td><td><strong>65 years</strong></td><td><strong>62 years</strong></td></tr>
    <tr><td><strong>Court of Record</strong></td><td>Article 129</td><td>Article 215</td></tr>
    <tr><td><strong>Writ Jurisdiction</strong></td><td>Art. 32 (Fundamental Rights only)</td><td>Art. 226 (Fundamental + Legal Rights — <em>wider</em>)</td></tr>
    <tr><td><strong>Advisory Jurisdiction</strong></td><td>Art. 143 (President seeks opinion; not binding)</td><td>None</td></tr>
    <tr><td><strong>Appointment</strong></td><td>President via Collegium system</td><td>President via Collegium (consulting Governor &amp; CJI)</td></tr>
  </tbody>
</table>

<div class="note-topic">
  <span class="note-kicker">Important Topic · Key Jurisdictions of Supreme Court</span>
  <ul>
    <li><strong>Original Jurisdiction (Art. 131):</strong> Disputes between Centre &amp; States, or between two or more States.</li>
    <li><strong>Appellate Jurisdiction (Art. 132–134):</strong> Constitutional, civil, and criminal appeals.</li>
    <li><strong>Special Leave Petition (Art. 136):</strong> Discretionary power to appeal any judgment of any Indian court/tribunal (except military tribunals).</li>
    <li><strong>Complete Justice (Art. 142):</strong> Empowers SC to pass any order necessary to do complete justice in a pending matter.</li>
  </ul>
</div>

<div class="note-memory">
  <span class="note-kicker">Memory Trick · SC vs HC Article Pattern</span>
  <p>SC = <strong>124</strong> → HC = <strong>214</strong> (swap the first two digits!). Notice the exact same trick as Ordinances (123 vs 213)!</p>
</div>`,
    keyTakeaways: [
      "Supreme Court was inaugurated on 28 January 1950 (replacing the Federal Court of India, 1935).",
      "Retirement age: Supreme Court judges = 65 years; High Court judges = 62 years.",
      "Article 131 = Original Jurisdiction; Article 143 = Advisory Jurisdiction (not binding on President); Article 137 = Review of own judgments.",
      "Public Interest Litigation (PIL) was pioneered in India by Justices V.R. Krishna Iyer and P.N. Bhagwati.",
      "Article 214 provides for High Courts; currently there are 25 High Courts in India.",
    ],
    quiz: [
      {
        question: "What is the retirement age of a Judge of the Supreme Court of India?",
        options: ["60 years", "62 years", "65 years", "70 years"],
        correctIndex: 2,
        explanation: "Supreme Court judges hold office until 65 years of age (High Court judges retire at 62).",
      },
      {
        question: "Under which Article can the President seek an advisory opinion from the Supreme Court?",
        options: ["Article 129", "Article 131", "Article 136", "Article 143"],
        correctIndex: 3,
        explanation: "Article 143 grants Advisory Jurisdiction to the Supreme Court; the opinion is generally non-binding on the President.",
      },
      {
        question: "How many High Courts currently exist in India?",
        options: ["21", "24", "25", "28"],
        correctIndex: 2,
        explanation: "India currently has 25 High Courts (the newest being the Andhra Pradesh High Court at Amaravati, 2019).",
      },
      {
        question: "Which Article grants the Supreme Court power to do 'complete justice' in any pending matter?",
        options: ["Article 137", "Article 141", "Article 142", "Article 145"],
        correctIndex: 2,
        explanation: "Article 142 empowers the Supreme Court to pass any decree or order necessary for doing complete justice.",
      },
      {
        question: "Who are widely regarded as the pioneers of Public Interest Litigation (PIL) in India?",
        options: [
          "Justice H.J. Kania & M.C. Setalvad",
          "Justices P.N. Bhagwati & V.R. Krishna Iyer",
          "Justice Y.V. Chandrachud & N.A. Palkhivala",
          "Justice R.F. Nariman & Fali Nariman",
        ],
        correctIndex: 1,
        explanation: "Justices P.N. Bhagwati and V.R. Krishna Iyer pioneered PIL in the late 1970s and 1980s.",
      },
      {
        question: "A dispute strictly between two Indian states (e.g., over river boundary) falls under which jurisdiction of the Supreme Court?",
        options: ["Advisory Jurisdiction", "Appellate Jurisdiction", "Original Jurisdiction (Art. 131)", "Writ Jurisdiction"],
        correctIndex: 2,
        explanation: "Federal disputes between Centre and States or between States lie under the Supreme Court's exclusive Original Jurisdiction (Article 131).",
      },
    ],
  },

  {
    id: "ch-polity-13-centre-state-relations",
    moduleId: "mod-indian-polity",
    slug: "centre-state-relations-and-federalism",
    chapterNumber: 13,
    title: "Centre-State Relations & Federalism",
    summary:
      "Legislative, administrative, and financial ties between New Delhi and the States — the 3 Lists, Sarkaria & Punchhi Commissions, GST Council, and Inter-State Council.",
    readTimeMinutes: 9,
    sortOrder: 130,
    status: "published",
    contentHtml: `<div class="note-story">
  <span class="note-kicker">Opening Story · Running a Joint Family Home</span>
  <p>Indian federalism works like a large joint family living under one roof. The <strong>parents (Centre)</strong> guard the front gate, mint currency, and run the railways. Each <strong>branch of the family (States)</strong> manages its own kitchen, schools, and local policing. And when both need to agree on shared chores like education or electricity, they follow the <strong>Concurrent List</strong> — with the Centre holding the tie-breaking vote if a clash ever breaks out.</p>
</div>

<figure class="note-figure">
  <img src="/learn/polity/polity-ch6-federal-tiers.jpg" alt="Editorial ink-and-wash illustration connecting a village gram sabha under a banyan tree, a state assembly hall, and the domed central parliament" loading="lazy" />
  <figcaption><strong>Reference Illustration ·</strong> Cooperative federalism connects three levels of democratic governance — village panchayats, state assemblies, and the Union Parliament — along one shared constitutional path.</figcaption>
</figure>

[[visual:polity-three-lists]]

<div class="note-topic">
  <span class="note-kicker">Important Topic · Key Federal Bodies &amp; Commissions</span>
  <ul>
    <li><strong>Inter-State Council (Art. 263):</strong> Established in 1990 (on Sarkaria recommendation); chaired by the <strong>Prime Minister</strong>.</li>
    <li><strong>GST Council (Art. 279A):</strong> Added by <strong>101st Amendment (2016)</strong>; chaired by the <strong>Union Finance Minister</strong>.</li>
    <li><strong>Sarkaria Commission (1983)</strong> &amp; <strong>Punchhi Commission (2007):</strong> Major commissions on Centre-State relations.</li>
    <li><strong>42nd Amendment Shift (1976):</strong> Moved <strong>5 subjects</strong> from State List → Concurrent List (Education, Forests, Weights &amp; Measures, Protection of Wild Animals/Birds, Administration of Justice).</li>
  </ul>
</div>

<div class="note-important">
  <span class="note-kicker">Important Note · Article 248 (Residuary Powers)</span>
  <p>Subjects NOT listed in any of the three lists (for example, cyber law or space policy) belong exclusively to the <strong>Union Parliament</strong> — a unitary tilt borrowed from <strong>Canada</strong> (unlike the USA, where residuary powers belong to the States).</p>
</div>`,
    keyTakeaways: [
      "Seventh Schedule (Article 246) divides legislative powers into Union List, State List, and Concurrent List.",
      "42nd Amendment (1976) transferred 5 subjects — including Education and Forests — from State to Concurrent List.",
      "Article 248 gives residuary powers to Parliament; Article 262 covers Inter-State river water disputes.",
      "GST Council (Article 279A) was added by the 101st Amendment Act, 2016.",
      "Sarkaria Commission (1983) led to setting up the Inter-State Council (Article 263) in 1990.",
    ],
    quiz: [
      {
        question: "Which Schedule of the Indian Constitution contains the Union, State, and Concurrent Lists?",
        options: ["Fifth Schedule", "Sixth Schedule", "Seventh Schedule", "Eighth Schedule"],
        correctIndex: 2,
        explanation: "The Seventh Schedule (under Article 246) divides subjects into List I (Union), List II (State), and List III (Concurrent).",
      },
      {
        question: "Who chairs the GST Council established under Article 279A?",
        options: ["Prime Minister", "Union Finance Minister", "RBI Governor", "President of India"],
        correctIndex: 1,
        explanation: "The Union Finance Minister serves as the Chairperson of the GST Council.",
      },
      {
        question: "With whom do 'Residuary Powers' of legislation rest in India under Article 248?",
        options: ["State Legislatures", "Supreme Court", "Union Parliament", "President of India"],
        correctIndex: 2,
        explanation: "Following the Canadian model, residuary subjects not mentioned in any list fall exclusively under Parliament's authority.",
      },
      {
        question: "Which Amendment transferred 'Education' and 'Forests' from the State List to the Concurrent List?",
        options: ["24th Amendment", "42nd Amendment (1976)", "44th Amendment", "73rd Amendment"],
        correctIndex: 1,
        explanation: "The 42nd Amendment (1976) shifted 5 subjects (including Education and Forests) from the State List to the Concurrent List.",
      },
      {
        question: "Which Article empowers Parliament to adjudicate inter-state river water disputes?",
        options: ["Article 262", "Article 263", "Article 279A", "Article 280"],
        correctIndex: 0,
        explanation: "Article 262 deals with adjudication of inter-state river water disputes; Article 263 establishes the Inter-State Council.",
      },
    ],
  },

  {
    id: "ch-polity-14-emergency-provisions",
    moduleId: "mod-indian-polity",
    slug: "emergency-provisions",
    chapterNumber: 14,
    title: "Emergency Provisions (Articles 352, 356, 360)",
    summary:
      "How India's federal structure smoothly shifts into unitary mode during extraordinary crises — timelines, approval majorities, history, and 44th Amendment safeguards.",
    readTimeMinutes: 8,
    sortOrder: 140,
    status: "published",
    contentHtml: `<div class="note-story">
  <span class="note-kicker">Opening Story · A Fire Alarm Built With Strong Locks</span>
  <p>Dr. Ambedkar compared India's Emergency powers to a red fire-alarm switch on a building wall: normally you never touch it, so federalism runs freely every day. When war or rebellion strikes, Parliament pulls the switch to protect the entire house. After the harsh lessons of <strong>1975–77</strong>, Parliament passed the <strong>44th Amendment (1978)</strong> to put heavy glass locks around that switch — requiring <em>written Cabinet advice</em> and protecting Articles 20 &amp; 21 forever.</p>
</div>

[[visual:polity-emergency-chart]]

<h2>44th Amendment Safeguards (Must-Know for Prelims!)</h2>
<ul>
  <li>Replaced the vague phrase <strong>"internal disturbance"</strong> with <strong>"armed rebellion"</strong> in Article 352.</li>
  <li>President can proclaim National Emergency <strong>only on written recommendation of the Cabinet</strong>.</li>
  <li>Approval window shortened from 2 months to <strong>1 month</strong>, requiring a <strong>special majority</strong> in both Houses (renewable every 6 months indefinitely).</li>
  <li><strong>Articles 20 &amp; 21 can NEVER be suspended</strong> (Art. 359).</li>
  <li>Article 19 is automatically suspended ONLY during <em>external</em> emergency (war / external aggression), NOT armed rebellion!</li>
</ul>

<div class="note-important">
  <span class="note-kicker">Important Note · Three Times National Emergency Was Declared</span>
  <p>National Emergency (Art. 352) has been proclaimed <strong>3 times</strong>: <strong>1962</strong> (India–China War), <strong>1971</strong> (India–Pakistan War), and <strong>1975</strong> (Internal Disturbance — revoked 1977). Financial Emergency (Art. 360) has <strong>NEVER</strong> been proclaimed in India (even during the 1991 BoP crisis).</p>
</div>`,
    keyTakeaways: [
      "Part XVIII (Articles 352–360) covers National, State (President's Rule), and Financial Emergencies.",
      "44th Amendment (1978) substituted 'armed rebellion' for 'internal disturbance' and mandated written Cabinet recommendation.",
      "National Emergency needs approval within 1 month by special majority; Art. 356 & 360 need approval within 2 months by simple majority.",
      "S.R. Bommai Case (1994) held that President's Rule (Art. 356) is subject to Judicial Review.",
    ],
    quiz: [
      {
        question: "Which Amendment replaced 'internal disturbance' with 'armed rebellion' under Article 352?",
        options: ["42nd Amendment (1976)", "44th Amendment (1978)", "52nd Amendment (1985)", "86th Amendment (2002)"],
        correctIndex: 1,
        explanation: "The 44th Constitutional Amendment Act, 1978 inserted 'armed rebellion' to prevent misuse of Emergency powers.",
      },
      {
        question: "How many times has Financial Emergency (Article 360) been imposed in India?",
        options: ["Zero (Never)", "Once (1991)", "Twice", "Three times"],
        correctIndex: 0,
        explanation: "Financial Emergency under Article 360 has never been declared in India's history.",
      },
      {
        question: "Within what period must a proclamation of National Emergency (Art. 352) be approved by both Houses of Parliament?",
        options: ["14 days", "1 month", "2 months", "6 months"],
        correctIndex: 1,
        explanation: "Following the 44th Amendment, National Emergency must be approved by both Houses within 1 month by a special majority.",
      },
      {
        question: "In which landmark case did the Supreme Court rule that imposition of President's Rule (Art. 356) is subject to judicial review?",
        options: ["Kesavananda Bharati (1973)", "Minerva Mills (1980)", "S.R. Bommai (1994)", "Golaknath (1967)"],
        correctIndex: 2,
        explanation: "In S.R. Bommai v. Union of India (1994), the SC established strict guidelines and judicial review over Article 356 proclamations.",
      },
      {
        question: "What is the maximum period President's Rule (Art. 356) can continue in a state (with renewals)?",
        options: ["6 months", "1 year", "3 years", "5 years"],
        correctIndex: 2,
        explanation: "President's Rule lasts 6 months at a time and can be extended up to a maximum of 3 years.",
      },
    ],
  },

  {
    id: "ch-polity-15-panchayati-raj",
    moduleId: "mod-indian-polity",
    slug: "panchayati-raj-and-municipalities",
    chapterNumber: 15,
    title: "Panchayati Raj & Municipalities (73rd & 74th Amendments)",
    summary:
      "Gandhi's dream of Gram Swaraj turned into constitutional law: committees from Balwant Rai Mehta to LM Singhvi, 3-tier rural and urban local bodies.",
    readTimeMinutes: 8,
    sortOrder: 150,
    status: "published",
    contentHtml: `<div class="note-story">
  <span class="note-kicker">Opening Story · Democracy Begins Beneath the Banyan Tree</span>
  <p>On <strong>2 October 1959</strong> — Mahatma Gandhi's birthday — Prime Minister Nehru stood in <strong>Nagaur district, Rajasthan</strong> and inaugurated India's first modern Panchayati Raj system. Gandhi had always insisted true independence starts when villages decide their own roads, wells, and schools. Thirty-three years later, the <strong>73rd and 74th Constitutional Amendments (1992)</strong> carved local self-government permanently into the Constitution.</p>
</div>

[[visual:polity-panchayat-art]]

<h2>Evolution Committees (Frequently Asked Chronology!)</h2>
<table>
  <thead>
    <tr>
      <th>Committee &amp; Year</th>
      <th>Landmark Recommendation</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>Balwant Rai Mehta (1957)</strong></td><td>Recommended <strong>3-tier</strong> Panchayati Raj ("Democratic Decentralisation")</td></tr>
    <tr><td><strong>Ashok Mehta (1977)</strong></td><td>Recommended <strong>2-tier</strong> system (Zila Parishad &amp; Mandal Panchayat)</td></tr>
    <tr><td><strong>G.V.K. Rao (1985)</strong></td><td>Called bureaucratization "grass without roots"</td></tr>
    <tr><td><strong>L.M. Singhvi (1986)</strong></td><td>Recommended <strong>Constitutional status</strong> for Panchayati Raj</td></tr>
  </tbody>
</table>

<div class="note-topic">
  <span class="note-kicker">Important Topic · 73rd vs 74th Amendment Side-by-Side</span>
  <ul>
    <li><strong>73rd Amendment (1992) — Rural:</strong> Added <strong>Part IX</strong> (Art. 243–243O) &amp; <strong>11th Schedule (29 subjects)</strong>. In force: <strong>24 April 1993</strong> (National Panchayati Raj Day).</li>
    <li><strong>74th Amendment (1992) — Urban:</strong> Added <strong>Part IX-A</strong> (Art. 243P–243ZG) &amp; <strong>12th Schedule (18 subjects)</strong>. Three bodies: Nagar Panchayat, Municipal Council, Municipal Corporation.</li>
    <li><strong>Common Mandates:</strong> 5-year term; <strong>1/3rd seats reserved for women</strong>; minimum age to contest = <strong>21 years</strong>; State Election Commission &amp; State Finance Commission.</li>
  </ul>
</div>

<div class="note-memory">
  <span class="note-kicker">Memory Trick · 11th vs 12th Schedule Subjects</span>
  <p><strong>11th Schedule (Panchayat) = 29 subjects</strong> (2+9 = 11!). <strong>12th Schedule (Municipalities) = 18 subjects</strong>.</p>
</div>`,
    keyTakeaways: [
      "First state to adopt Panchayati Raj: Rajasthan (Nagaur district, 2 October 1959), followed by Andhra Pradesh.",
      "73rd Amendment (Part IX, 11th Schedule, 29 subjects) came into force on 24 April 1993 (Panchayati Raj Day).",
      "74th Amendment (Part IX-A, 12th Schedule, 18 subjects) governs urban local bodies.",
      "Minimum age to contest Panchayat/Municipal elections is 21 years (vs 25 for LS/VS, 30 for RS/VP, 35 for President).",
      "PESA Act, 1996 extended Panchayati Raj provisions to Scheduled Areas (Fifth Schedule).",
    ],
    quiz: [
      {
        question: "Which was the first state in India to inaugurate Panchayati Raj on 2 October 1959?",
        options: ["Gujarat", "Rajasthan", "Andhra Pradesh", "Maharashtra"],
        correctIndex: 1,
        explanation: "Panchayati Raj was first inaugurated at Nagaur district in Rajasthan on 2 October 1959, followed shortly by Andhra Pradesh.",
      },
      {
        question: "Which committee first recommended a 3-tier system of Panchayati Raj?",
        options: ["Ashok Mehta Committee", "Balwant Rai Mehta Committee", "L.M. Singhvi Committee", "Sarkaria Commission"],
        correctIndex: 1,
        explanation: "The Balwant Rai Mehta Committee (1957) recommended a 3-tier democratic decentralisation framework.",
      },
      {
        question: "How many functional items (subjects) are listed in the 11th Schedule for Panchayats?",
        options: ["18", "22", "29", "32"],
        correctIndex: 2,
        explanation: "The 11th Schedule contains 29 subjects (trick: 2 + 9 = 11), while the 12th Schedule contains 18 subjects.",
      },
      {
        question: "What is the minimum age required to contest a Gram Panchayat election in India?",
        options: ["18 years", "21 years", "25 years", "30 years"],
        correctIndex: 1,
        explanation: "Under Article 243F, a candidate must have attained 21 years of age to contest local body elections.",
      },
      {
        question: "Which committee recommended granting Constitutional status to Panchayati Raj institutions?",
        options: ["Balwant Rai Mehta", "Ashok Mehta", "G.V.K. Rao", "L.M. Singhvi (1986)"],
        correctIndex: 3,
        explanation: "The L.M. Singhvi Committee (1986) strongly advocated constitutional recognition for Panchayati Raj bodies.",
      },
      {
        question: "National Panchayati Raj Day is celebrated every year on:",
        options: ["26 January", "24 April", "15 August", "2 October"],
        correctIndex: 1,
        explanation: "24 April marks the date the 73rd Constitutional Amendment Act came into force in 1993.",
      },
    ],
  },

  {
    id: "ch-polity-16-constitutional-bodies",
    moduleId: "mod-indian-polity",
    slug: "constitutional-and-non-constitutional-bodies",
    chapterNumber: 16,
    title: "Constitutional & Non-Constitutional Bodies",
    summary:
      "The watchdogs and pillars of Indian democracy: ECI, CAG, UPSC, Finance Commission — plus statutory bodies like NITI Aayog, NHRC, CVC, CIC, and Lokpal.",
    readTimeMinutes: 10,
    sortOrder: 160,
    status: "published",
    contentHtml: `<div class="note-story">
  <span class="note-kicker">Opening Story · Four Referees Who Keep the Match Fair</span>
  <p>Even the best stadium and players cannot hold a fair match without neutral referees. India's Constitution appointed four fearless, independent watchdogs right inside its text: the <strong>Election Commission</strong> guards the ballot box, the <strong>CAG</strong> guards every rupee of public tax money, the <strong>UPSC</strong> guards merit-based recruitment, and the <strong>Finance Commission</strong> fairly divides revenue between New Delhi and the 28 states.</p>
</div>

[[visual:polity-bodies-map]]

<h2>Top 4 Constitutional Watchdogs — Exam Cheat Sheet</h2>
<table>
  <thead>
    <tr>
      <th>Body</th>
      <th>Article</th>
      <th>Tenure &amp; Retirement</th>
      <th>Key Exam Fact</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>Election Commission (ECI)</strong></td><td>Art. 324</td><td>6 yrs or 65 yrs</td><td>Supervises Parliament, State Assemblies, President &amp; VP (NOT Panchayats!)</td></tr>
    <tr><td><strong>CAG of India</strong></td><td>Art. 148</td><td>6 yrs or 65 yrs</td><td>"Guardian of the Public Purse"; reports submitted to President (Art. 151)</td></tr>
    <tr><td><strong>UPSC</strong></td><td>Art. 315–323</td><td>6 yrs or 65 yrs</td><td>Member/Chair ineligible for further govt employment</td></tr>
    <tr><td><strong>Finance Commission</strong></td><td>Art. 280</td><td>Every 5 years (quasi-judicial)</td><td>16th Finance Commission chaired by <strong>Dr. Arvind Panagariya</strong></td></tr>
  </tbody>
</table>

<div class="note-important">
  <span class="note-kicker">Important Note · #1 Favorite Prelims Trap!</span>
  <p><strong>Does the Election Commission of India conduct Panchayat &amp; Municipal elections?</strong> <strong>NO!</strong> Local body elections are conducted by each state's separate <strong>State Election Commission (Art. 243K &amp; 243ZA)</strong>. Also remember: <strong>NITI Aayog, NHRC, CVC, CIC, Lokpal, and CBI</strong> are <em>NOT</em> Constitutional bodies!</p>
</div>`,
    keyTakeaways: [
      "Constitutional Bodies: ECI (324), CAG (148), UPSC/SPSC (315), Finance Commission (280), Attorney General (76), NC for SC (338), ST (338A), BC (338B).",
      "Statutory Bodies (by Act of Parliament): NHRC, CVC, CIC, Lokpal, SEBI, RBI.",
      "Executive Resolution Body (neither Constitutional nor Statutory): NITI Aayog (formed 1 Jan 2015, replaced Planning Commission).",
      "State Election Commission (Art. 243K) conducts Panchayat and Municipal elections — NOT ECI.",
      "Tenure of CEC, CAG, and UPSC Chairman is 6 years or 65 years of age (whichever is earlier).",
    ],
    quiz: [
      {
        question: "Which Article of the Indian Constitution establishes the Election Commission of India?",
        options: ["Article 148", "Article 280", "Article 315", "Article 324"],
        correctIndex: 3,
        explanation: "Article 324 vests superintendence, direction, and control of elections to Parliament, State Legislatures, President, and VP in the ECI.",
      },
      {
        question: "Who is widely known as the 'Guardian of the Public Purse' in India?",
        options: ["Finance Minister", "RBI Governor", "Comptroller and Auditor General (CAG)", "Chairman of Finance Commission"],
        correctIndex: 2,
        explanation: "The CAG of India (Article 148) audits all receipts and expenditures of the Union and State governments.",
      },
      {
        question: "Which of the following is NOT a Constitutional body?",
        options: ["Finance Commission", "Election Commission", "NITI Aayog", "Union Public Service Commission"],
        correctIndex: 2,
        explanation: "NITI Aayog was created by an executive resolution of the Union Cabinet on 1 January 2015 — it is neither constitutional nor statutory.",
      },
      {
        question: "Who conducts elections to Panchayats and Municipalities in India?",
        options: ["Election Commission of India", "State Election Commission (Art. 243K)", "District Collector", "Finance Commission"],
        correctIndex: 1,
        explanation: "Under Articles 243K and 243ZA, each state has an independent State Election Commission for local body elections.",
      },
      {
        question: "Who was appointed Chairman of the 16th Finance Commission of India?",
        options: ["N.K. Singh", "Dr. Y.V. Reddy", "Dr. Arvind Panagariya", "Dr. Vijay Kelkar"],
        correctIndex: 2,
        explanation: "Former NITI Aayog Vice-Chairman Dr. Arvind Panagariya was appointed Chairman of the 16th Finance Commission (under Article 280).",
      },
      {
        question: "What is the tenure of the Comptroller and Auditor General (CAG) of India?",
        options: ["5 years or 65 years", "6 years or 62 years", "6 years or 65 years", "5 years or 62 years"],
        correctIndex: 2,
        explanation: "The CAG holds office for a period of 6 years or up to the age of 65 years, whichever is earlier.",
      },
    ],
  },
];
