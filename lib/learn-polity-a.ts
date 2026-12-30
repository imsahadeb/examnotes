import type { LearningChapter } from "./types";

type SeedChapter = Omit<LearningChapter, "createdAt" | "updatedAt">;

export const POLITY_CHAPTERS_1_TO_8: SeedChapter[] = [
  {
    id: "ch-polity-1-historical-background",
    moduleId: "mod-indian-polity",
    slug: "historical-background-and-making",
    chapterNumber: 1,
    title: "Historical Background & Making of the Constitution",
    summary:
      "How a trading company's rulebooks evolved into the world's longest written Constitution — from the Regulating Act of 1773 to the Constituent Assembly of 1946.",
    readTimeMinutes: 10,
    sortOrder: 10,
    status: "published",
    contentHtml: `<div class="note-story">
  <span class="note-kicker">Opening Story · A Cold December Morning in 1946</span>
  <p>Picture New Delhi on <strong>9 December 1946</strong>. Inside the grand semicircular Central Hall, 207 delegates from provinces and states gather beneath tall wooden arches. World War II has just ended, partition tensions loom outside, and inside, the oldest member — <strong>Dr. Sachchidananda Sinha</strong> — takes the chair to begin drafting the supreme rulebook of a free India. Over the next <strong>2 years, 11 months, and 18 days</strong>, these delegates will read 7,635 amendments, debate 165 days, and hand over a document built to endure centuries.</p>
</div>

<figure class="note-figure">
  <img src="/learn/polity/polity-ch1-constituent-assembly.jpg" alt="Editorial ink-and-wash illustration of the semicircular Central Hall of the Indian Constituent Assembly" loading="lazy" />
  <figcaption><strong>Reference Illustration ·</strong> The semicircular Central Hall of the Constituent Assembly, where India's constitutional framers debated every Article across 11 sessions (1946–1949).</figcaption>
</figure>

[[visual:polity-assembly-art]]

<h2>Company Rule to Crown Rule (1773–1947)</h2>
<p>India's Constitution did not appear overnight in 1950. Nearly 75% of its structural skeleton grew out of laws enacted during British rule — first under the East India Company (1773–1858) and then directly under the British Crown (1858–1947).</p>

[[visual:polity-timeline-1773-1950]]

<table>
  <thead>
    <tr>
      <th>Landmark Act</th>
      <th>Key Institutional Change</th>
      <th>Why Exams Ask It</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Regulating Act, 1773</strong></td>
      <td>Governor of Bengal became Governor-General of Bengal (<strong>Warren Hastings</strong>)</td>
      <td>First step to regulate Company affairs; Supreme Court at Calcutta (1774)</td>
    </tr>
    <tr>
      <td><strong>Charter Act, 1833</strong></td>
      <td>Governor-General of India created (<strong>Lord William Bentinck</strong>)</td>
      <td>Peak of legislative centralization; Company became administrative body</td>
    </tr>
    <tr>
      <td><strong>GoI Act, 1858</strong></td>
      <td>Crown assumed rule; first <strong>Viceroy</strong> was <strong>Lord Canning</strong></td>
      <td>Created Secretary of State for India; ended Double Government</td>
    </tr>
    <tr>
      <td><strong>Indian Councils Act, 1909</strong></td>
      <td>Morley-Minto Reforms — introduced <strong>separate electorates</strong> for Muslims</td>
      <td>Lord Minto called "Father of Communal Electorate"</td>
    </tr>
    <tr>
      <td><strong>GoI Act, 1919</strong></td>
      <td>Montagu-Chelmsford — introduced <strong>Dyarchy in Provinces</strong> &amp; bicameralism</td>
      <td>Separated central and provincial budgets; PSC established (1926)</td>
    </tr>
    <tr>
      <td><strong>GoI Act, 1935</strong></td>
      <td>All-India Federation (proposed), <strong>Provincial Autonomy</strong>, Federal Court</td>
      <td>Single largest blueprint for the 1950 Constitution (Federal/Provincial/Concurrent lists)</td>
    </tr>
  </tbody>
</table>

<div class="note-topic">
  <span class="note-kicker">Important Topic · Key Committees of the Constituent Assembly</span>
  <ul>
    <li><strong>Drafting Committee (7 members):</strong> Chaired by <strong>Dr. B.R. Ambedkar</strong> (formed 29 August 1947).</li>
    <li><strong>Union Powers &amp; Union Constitution Committee:</strong> Jawaharlal Nehru.</li>
    <li><strong>Provincial Constitution &amp; Fundamental Rights Committee:</strong> Sardar Vallabhbhai Patel.</li>
    <li><strong>Steering Committee &amp; Rules of Procedure:</strong> Dr. Rajendra Prasad (Permanent President from 11 Dec 1946).</li>
    <li><strong>Constitutional Advisor (not a member!):</strong> <strong>Sir B.N. Rau</strong>.</li>
  </ul>
</div>

<div class="note-important">
  <span class="note-kicker">Important Note · Classic Exam Trap</span>
  <p><strong>26 November 1949</strong> is the date of <em>adoption</em> (Constitution Day / Samvidhan Diwas), when provisions like Citizenship, Elections, and Provisional Parliament came into force immediately. <strong>26 January 1950</strong> is the date of <em>commencement</em> — chosen specifically to honour the <strong>Purna Swaraj Day</strong> pledge of 26 January 1930.</p>
</div>

<div class="note-memory">
  <span class="note-kicker">Memory Trick · Firsts Under British Acts</span>
  <p>Remember <strong>H – B – C</strong>: <strong>H</strong>astings (Gov-Gen of Bengal, 1773) → <strong>B</strong>entinck (Gov-Gen of India, 1833) → <strong>C</strong>anning (First Viceroy of India, 1858).</p>
</div>`,
    keyTakeaways: [
      "First idea of a Constituent Assembly was proposed by M.N. Roy in 1934; formal demand accepted by British in the August Offer (1940).",
      "The Cabinet Mission Plan (1946) constituted the Constituent Assembly with 389 seats (299 after Partition).",
      "Temporary President: Dr. Sachchidananda Sinha (9 Dec 1946); Permanent President: Dr. Rajendra Prasad (11 Dec 1946); Vice-President: H.C. Mukherjee.",
      "Objective Resolution moved by Jawaharlal Nehru on 13 December 1946 later evolved into the Preamble.",
      "Total time taken: 2 years, 11 months, and 18 days; 11 sessions; original calligraphy done by Prem Behari Narain Raizada.",
    ],
    quiz: [
      {
        question: "Who was the temporary President of the first sitting of the Constituent Assembly on 9 December 1946?",
        options: ["Dr. Rajendra Prasad", "Dr. Sachchidananda Sinha", "Dr. B.R. Ambedkar", "H.C. Mukherjee"],
        correctIndex: 1,
        explanation: "Following French practice, the oldest member Dr. Sachchidananda Sinha was elected temporary President on 9 December 1946.",
      },
      {
        question: "Which Act introduced separate electorates for Muslims in British India?",
        options: ["Indian Councils Act, 1892", "Indian Councils Act, 1909", "Government of India Act, 1919", "Government of India Act, 1935"],
        correctIndex: 1,
        explanation: "The Morley-Minto Reforms (Indian Councils Act, 1909) introduced communal representation via separate electorates for Muslims.",
      },
      {
        question: "Who served as the Constitutional Advisor to the Constituent Assembly?",
        options: ["K.M. Munshi", "Sir B.N. Rau", "Alladi Krishnaswami Ayyar", "N. Gopalaswami Ayyangar"],
        correctIndex: 1,
        explanation: "Sir B.N. Rau was appointed Constitutional Advisor and prepared the initial draft placed before the Drafting Committee.",
      },
      {
        question: "Under which plan was the Constituent Assembly of India constituted in 1946?",
        options: ["Cripps Mission", "August Offer", "Cabinet Mission Plan", "Mountbatten Plan"],
        correctIndex: 2,
        explanation: "The Cabinet Mission Plan (1946) laid out the scheme for the Constituent Assembly with 389 total seats.",
      },
      {
        question: "Which British Act abolished Dyarchy in the provinces and introduced Provincial Autonomy?",
        options: ["Charter Act, 1853", "GoI Act, 1909", "GoI Act, 1919", "GoI Act, 1935"],
        correctIndex: 3,
        explanation: "The Government of India Act, 1935 abolished provincial dyarchy, introduced provincial autonomy, and proposed dyarchy at the Centre.",
      },
      {
        question: "Who was the Chairman of the Drafting Committee of the Indian Constitution?",
        options: ["Jawaharlal Nehru", "Sardar Patel", "Dr. B.R. Ambedkar", "Dr. Rajendra Prasad"],
        correctIndex: 2,
        explanation: "Dr. B.R. Ambedkar chaired the 7-member Drafting Committee formed on 29 August 1947.",
      },
      {
        question: "Who created the handwritten italic calligraphy for the original English copy of the Indian Constitution?",
        options: ["Nand Lal Bose", "Prem Behari Narain Raizada", "Beohar Rammanohar Sinha", "Vasant Krishan Vaidya"],
        correctIndex: 1,
        explanation: "Prem Behari Narain Raizada wrote the English text in flowing italic calligraphy, while artists from Santiniketan (led by Nand Lal Bose) illuminated its borders.",
      },
    ],
  },

  {
    id: "ch-polity-2-preamble-and-features",
    moduleId: "mod-indian-polity",
    slug: "salient-features-and-preamble",
    chapterNumber: 2,
    title: "Salient Features & The Preamble",
    summary:
      "The philosophical compass of the Constitution: borrowed global features, the exact keywords of the Preamble, and the Supreme Court cases every aspirant must know.",
    readTimeMinutes: 9,
    sortOrder: 20,
    status: "published",
    contentHtml: `<div class="note-story">
  <span class="note-kicker">Opening Story · A Compass Inside a 1,000-Page Map</span>
  <p>Imagine handing a traveller a massive atlas with 448+ Articles, 25 Parts, and 12 Schedules. Before flipping through every street map, the traveller checks the <strong>single-page compass card</strong> on the very first page. That compass is the <strong>Preamble</strong> — just 85 carefully weighed words telling judges, lawmakers, and citizens alike <em>what kind of country India promised to become</em>.</p>
</div>

<figure class="note-figure">
  <img src="/learn/polity/polity-ch2-preamble-charter.jpg" alt="Editorial ink-and-wash illustration of an open constitutional charter book with crimson and navy borders beside a fountain pen and brass compass" loading="lazy" />
  <figcaption><strong>Reference Illustration ·</strong> Like a compass beside an open atlas, the Preamble defines the core values and direction of the entire Indian Constitution.</figcaption>
</figure>

[[visual:polity-preamble-art]]

<h2>Borrowed Features: A Masterpiece of Global Adaptation</h2>
<p>Critics once called India's Constitution a "bag of borrowings." Dr. Ambedkar replied firmly that nobody owns the core principles of democracy — what matters is adapting them thoughtfully to Indian soil.</p>

<table>
  <thead>
    <tr>
      <th>Feature</th>
      <th>Source Constitution</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>Parliamentary System, Rule of Law, Single Citizenship, Writs</td><td><strong>United Kingdom (British)</strong></td></tr>
    <tr><td>Fundamental Rights, Judicial Review, Independence of Judiciary, Impeachment</td><td><strong>United States</strong></td></tr>
    <tr><td>Directive Principles (DPSP), President's Electoral Method, RS Nominations</td><td><strong>Ireland</strong></td></tr>
    <tr><td>Federation with Strong Centre, Residuary Powers with Centre, Governor</td><td><strong>Canada</strong></td></tr>
    <tr><td>Concurrent List, Joint Sitting of Parliament (Art. 108), Trade Freedom</td><td><strong>Australia</strong></td></tr>
    <tr><td>Suspension of Fundamental Rights during Emergency</td><td><strong>Weimar Constitution (Germany)</strong></td></tr>
    <tr><td>Fundamental Duties &amp; Ideals of Justice (Social, Economic, Political)</td><td><strong>USSR (Russia)</strong></td></tr>
    <tr><td>Procedure of Constitutional Amendment (Art. 368)</td><td><strong>South Africa</strong></td></tr>
    <tr><td>Republic, Liberty, Equality &amp; Fraternity</td><td><strong>France</strong></td></tr>
    <tr><td>Procedure Established by Law (Art. 21)</td><td><strong>Japan</strong></td></tr>
  </tbody>
</table>

<div class="note-topic">
  <span class="note-kicker">Important Topic · Exact Sequence of the Five Keywords</span>
  <p>Exams love shuffling the order of the five adjectives describing India. Memorize the exact constitutional sequence: <strong>Sovereign → Socialist → Secular → Democratic → Republic</strong>.</p>
  <p>And the four objectives: <strong>Justice</strong> (social, economic, political) → <strong>Liberty</strong> (thought, expression, belief, faith, worship) → <strong>Equality</strong> (status, opportunity) → <strong>Fraternity</strong> (dignity of the individual &amp; unity and integrity of the Nation).</p>
</div>

<h2>Three Landmark Cases on the Preamble</h2>
<ol>
  <li><strong>Berubari Union Case (1960):</strong> Held the Preamble is <em>not</em> part of the Constitution (though it helps explain ambiguous provisions).</li>
  <li><strong>Kesavananda Bharati Case (1973):</strong> Overruled Berubari! Declared the Preamble <em>is</em> an integral part of the Constitution and can be amended under Article 368 — provided the <strong>Basic Structure</strong> is untouched.</li>
  <li><strong>LIC of India Case (1995):</strong> Reaffirmed that the Preamble is an integral part of the Constitution.</li>
</ol>

<div class="note-important">
  <span class="note-kicker">Important Note · Amended Only Once!</span>
  <p>The Preamble has been amended <strong>only once in history</strong> — by the <strong>42nd Constitutional Amendment Act, 1976</strong> (known as the "Mini-Constitution"), which inserted three words: <strong>Socialist</strong>, <strong>Secular</strong>, and <strong>Integrity</strong>.</p>
</div>

<div class="note-memory">
  <span class="note-kicker">Memory Trick · 42nd Amendment Trio (S-S-I)</span>
  <p><strong>S</strong>ocialist · <strong>S</strong>ecular · <strong>I</strong>ntegrity — remember <strong>"42 = SSI"</strong>. Also recall <strong>"S3DR"</strong> for the exact Preamble opening sequence (Sovereign, Socialist, Secular, Democratic, Republic).</p>
</div>`,
    keyTakeaways: [
      "The Preamble is based on Jawaharlal Nehru's Objective Resolution (13 December 1946).",
      "Originally enacted with 395 Articles, 22 Parts, and 8 Schedules; now has 448+ Articles, 25 Parts, and 12 Schedules.",
      "Amended only once by the 42nd Amendment Act (1976) adding Socialist, Secular, and Integrity.",
      "The Preamble is non-justiciable: it cannot be enforced directly in court, nor is it a source of power to the legislature.",
      "Liberty, Equality, and Fraternity are inspired by the French Revolution; Ideals of Justice by the Russian Revolution.",
    ],
    quiz: [
      {
        question: "Which Constitutional Amendment added the words 'Socialist', 'Secular', and 'Integrity' to the Preamble?",
        options: ["44th Amendment Act, 1978", "42nd Amendment Act, 1976", "52nd Amendment Act, 1985", "73rd Amendment Act, 1992"],
        correctIndex: 1,
        explanation: "The 42nd Constitutional Amendment Act of 1976 is the only amendment ever made to the Preamble.",
      },
      {
        question: "What is the exact sequence of words used to describe India in the Preamble?",
        options: [
          "Sovereign, Secular, Socialist, Democratic, Republic",
          "Sovereign, Socialist, Secular, Democratic, Republic",
          "Sovereign, Democratic, Socialist, Secular, Republic",
          "Secular, Sovereign, Socialist, Republic, Democratic",
        ],
        correctIndex: 1,
        explanation: "The Preamble declares India to be a Sovereign, Socialist, Secular, Democratic, Republic.",
      },
      {
        question: "From which country was the concept of 'Joint Sitting of Parliament' borrowed?",
        options: ["United Kingdom", "Canada", "Australia", "South Africa"],
        correctIndex: 2,
        explanation: "The Concurrent List and Joint Sitting of both Houses (Article 108) were borrowed from Australia.",
      },
      {
        question: "In which judgment did the Supreme Court declare that the Preamble is NOT part of the Constitution?",
        options: ["Kesavananda Bharati (1973)", "Berubari Union (1960)", "Minerva Mills (1980)", "LIC of India (1995)"],
        correctIndex: 1,
        explanation: "Berubari Union (1960) initially held that the Preamble was not a part of the Constitution; this was overruled in Kesavananda Bharati (1973).",
      },
      {
        question: "Which ideal in the Preamble is NOT explicitly mentioned in it?",
        options: ["Social Justice", "Economic Justice", "Political Justice", "Religious Justice"],
        correctIndex: 3,
        explanation: "The Preamble promises Justice — social, economic, and political — not 'religious justice'.",
      },
      {
        question: "Who described the Preamble as the 'Identity Card of the Constitution'?",
        options: ["Dr. B.R. Ambedkar", "N.A. Palkhivala", "Sir Ernest Barker", "K.M. Munshi"],
        correctIndex: 1,
        explanation: "Eminent jurist N.A. Palkhivala called the Preamble the 'identity card of the Constitution'.",
      },
      {
        question: "The concept of 'Procedure Established by Law' in Article 21 was borrowed from:",
        options: ["USA", "Japan", "Germany", "Ireland"],
        correctIndex: 1,
        explanation: "India borrowed 'Procedure Established by Law' from the Constitution of Japan.",
      },
    ],
  },

  {
    id: "ch-polity-3-union-and-territory",
    moduleId: "mod-indian-polity",
    slug: "union-and-its-territory",
    chapterNumber: 3,
    title: "Union and Its Territory (Articles 1–4)",
    summary:
      "Why India is called a 'Union of States' instead of a Federation, how Parliament creates or renames states, and how linguistic reorganization shaped modern India.",
    readTimeMinutes: 8,
    sortOrder: 30,
    status: "published",
    contentHtml: `<div class="note-story">
  <span class="note-kicker">Opening Story · A Fast That Redrew the Map of India</span>
  <p>In 1952, a quiet Gandhian named <strong>Potti Sriramulu</strong> went on a hunger strike demanding a separate Telugu-speaking state carved out of Madras. After 56 days, he passed away, triggering widespread unrest. Within days, Prime Minister Nehru announced the creation of <strong>Andhra State (1 October 1953)</strong> — India's very first linguistic state. What followed was a historic commission that completely redrew India's map into 14 states and 6 union territories in 1956.</p>
</div>

<h2>Article 1: "India, That Is Bharat"</h2>
<p>Part I (Articles 1–4) defines India's territorial identity. Notice Dr. Ambedkar's careful wording: <strong>"India, that is Bharat, shall be a Union of States"</strong> — NOT a "Federation of States." Why? Because Indian states did <em>not</em> sign a contract to form India, and <strong>no state has the right to secede</strong>.</p>

[[visual:polity-union-flow]]

<table>
  <thead>
    <tr>
      <th>Article</th>
      <th>What It Covers</th>
      <th>Key Exam Distinction</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>Article 1</strong></td><td>Name &amp; type of polity; 3 categories of territory</td><td>"Territory of India" (includes UTs + acquired areas) is <em>wider</em> than "Union of India" (only States)</td></tr>
    <tr><td><strong>Article 2</strong></td><td>Admission/establishment of <em>new</em> states outside India</td><td>Used for <strong>Sikkim</strong> (35th &amp; 36th Amendments, 1975)</td></tr>
    <tr><td><strong>Article 3</strong></td><td>Reorganization, boundary change, or renaming of <em>existing</em> states</td><td>Requires President's prior recommendation; state legislature's view is <strong>not binding</strong></td></tr>
    <tr><td><strong>Article 4</strong></td><td>Changes under Art. 2 &amp; 3 are NOT Art. 368 amendments</td><td>Passed by a <strong>simple majority</strong> like an ordinary bill</td></tr>
  </tbody>
</table>

<div class="note-important">
  <span class="note-kicker">Important Note · Ceding Indian Territory to a Foreign Country</span>
  <p>In the <strong>Berubari Union Case (1960)</strong>, the Supreme Court held that Article 3 does <em>not</em> let Parliament cede Indian territory to another nation by simple majority. Doing so requires a Constitutional Amendment under <strong>Article 368</strong> (as done in the <strong>100th Amendment Act, 2015</strong> for the India–Bangladesh Land Boundary Agreement).</p>
</div>

<div class="note-topic">
  <span class="note-kicker">Important Topic · Three Reorganization Commissions</span>
  <ul>
    <li><strong>Dhar Commission (1948):</strong> Rejected language; recommended administrative convenience.</li>
    <li><strong>JVP Committee (1948 — Nehru, Patel, Pattabhi Sitaramayya):</strong> Rejected language as the primary basis.</li>
    <li><strong>Fazl Ali Commission (1953–55):</strong> Accepted language broadly but rejected "One Language – One State." Led to the <strong>States Reorganisation Act, 1956</strong> (7th Amendment).</li>
  </ul>
</div>

<div class="note-memory">
  <span class="note-kicker">Memory Trick · Art. 2 vs Art. 3</span>
  <p><strong>Art. 2 = Outside IN</strong> (bringing foreign territory like Sikkim into India). <strong>Art. 3 = Inside RE-SHAPE</strong> (splitting Andhra into Telangana, UP into Uttarakhand, renaming Orissa to Odisha).</p>
</div>`,
    keyTakeaways: [
      "Article 1 uses 'Union of States' to highlight that Indian federalism is indestructible and no state may secede.",
      "'Territory of India' is wider than 'Union of India' because it includes Union Territories and future acquired territories.",
      "Article 3 reorganizations require prior Presidential recommendation and only a simple majority in Parliament.",
      "Ceding Indian territory to a foreign country requires an Article 368 amendment (e.g., 100th Amendment, 2015).",
      "Andhra State (1953) was the first linguistic state; Telangana (2 June 2014) is the youngest state.",
    ],
    quiz: [
      {
        question: "Which Article empowers Parliament to alter the boundaries or name of an existing Indian state?",
        options: ["Article 1", "Article 2", "Article 3", "Article 5"],
        correctIndex: 2,
        explanation: "Article 3 governs internal reorganization — forming new states from existing ones, altering areas/boundaries, or changing names.",
      },
      {
        question: "Which was the first state in independent India created on a linguistic basis?",
        options: ["Gujarat", "Andhra State", "Kerala", "Maharashtra"],
        correctIndex: 1,
        explanation: "Andhra State was carved out of Madras State for Telugu-speaking people on 1 October 1953.",
      },
      {
        question: "Which Constitutional Amendment gave effect to the Land Boundary Agreement between India and Bangladesh?",
        options: ["99th Amendment", "100th Amendment", "101st Amendment", "103rd Amendment"],
        correctIndex: 1,
        explanation: "The 100th Constitutional Amendment Act, 2015 exchanged enclaves between India and Bangladesh under Article 368.",
      },
      {
        question: "Before introducing a bill under Article 3 in Parliament, whose prior recommendation is mandatory?",
        options: ["Prime Minister", "Chief Justice of India", "President of India", "State Governor"],
        correctIndex: 2,
        explanation: "Article 3 requires the prior recommendation of the President before such a bill is introduced in either House.",
      },
      {
        question: "Which commission recommended the reorganization of states largely on a linguistic basis in 1955?",
        options: ["Sarkaria Commission", "Dhar Commission", "Fazl Ali Commission", "Punchhi Commission"],
        correctIndex: 2,
        explanation: "The Fazl Ali Commission (States Reorganisation Commission, 1953–55) broadly accepted language as a factor while rejecting 'one language, one state'.",
      },
      {
        question: "Changes made to the First and Fourth Schedules under Articles 2 and 3 require what majority in Parliament?",
        options: ["Simple Majority", "Special Majority", "Special Majority + half of States", "Unanimous vote"],
        correctIndex: 0,
        explanation: "Article 4 explicitly states that laws under Articles 2 and 3 are NOT treated as amendments under Article 368 and need only a simple majority.",
      },
    ],
  },

  {
    id: "ch-polity-4-citizenship",
    moduleId: "mod-indian-polity",
    slug: "citizenship-articles-5-to-11",
    chapterNumber: 4,
    title: "Citizenship (Articles 5–11)",
    summary:
      "Who qualifies as an Indian citizen, why India chose Single Citizenship, and the 5 ways to acquire and 3 ways to lose citizenship under the 1955 Act.",
    readTimeMinutes: 8,
    sortOrder: 40,
    status: "published",
    contentHtml: `<div class="note-story">
  <span class="note-kicker">Opening Story · One Passport, Twenty-Eight States</span>
  <p>An American born in Texas holds two citizenships — citizen of the United States <em>and</em> citizen of Texas. When Meera moves from Kolkata to Bengaluru for work, she does not apply for a "Karnataka citizenship." She enjoys the exact same voting rights, property rights, and constitutional freedoms anywhere in the country. Why? Because India's framers chose <strong>Single Citizenship</strong> (borrowed from Britain) to bind a diverse nation together as one family.</p>
</div>

<h2>Constitutional Provisions (Part II, Articles 5–11)</h2>
<p>Notice a crucial detail: Articles 5–8 only decided who became a citizen <em>at the commencement of the Constitution (26 January 1950)</em>. They did <strong>not</strong> lay down permanent rules for acquiring or losing citizenship afterwards — that power was handed entirely to Parliament under <strong>Article 11</strong>.</p>

[[visual:polity-citizenship-chart]]

<table>
  <thead>
    <tr>
      <th>Article</th>
      <th>Subject</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>Art. 5</strong></td><td>Citizenship by domicile on 26 January 1950</td></tr>
    <tr><td><strong>Art. 6 &amp; 7</strong></td><td>Migrants from Pakistan (Art. 6) and migrants to Pakistan who later returned (Art. 7)</td></tr>
    <tr><td><strong>Art. 8</strong></td><td>Persons of Indian origin residing outside India</td></tr>
    <tr><td><strong>Art. 9</strong></td><td>Voluntary acquisition of foreign citizenship ends Indian citizenship</td></tr>
    <tr><td><strong>Art. 11</strong></td><td>Parliament's exclusive power to regulate citizenship by law (led to <strong>Citizenship Act, 1955</strong>)</td></tr>
  </tbody>
</table>

<div class="note-important">
  <span class="note-kicker">Important Note · Fundamental Rights Reserved ONLY for Citizens</span>
  <p>Foreigners enjoy some rights (like Art. 14 Equality and Art. 21 Life), but five Fundamental Rights belong <strong>exclusively to Indian citizens</strong>: <strong>Articles 15, 16, 19, 29, and 30</strong>. Also, only citizens can contest Parliament/Assembly elections or become President, Vice-President, Governor, or SC/HC Judge.</p>
</div>

<div class="note-memory">
  <span class="note-kicker">Memory Trick · Citizen-Only Rights</span>
  <p>Remember <strong>15 – 16 – 19 – 29 – 30</strong>. If an MCQ asks "Which Fundamental Right is available to both citizens and foreigners?", eliminate those five immediately!</p>
</div>`,
    keyTakeaways: [
      "Part II (Articles 5–11) deals with Citizenship; India provides Single Citizenship borrowed from the UK.",
      "Article 11 gives Parliament exclusive authority to regulate citizenship, enacted via the Citizenship Act, 1955.",
      "5 ways to acquire citizenship: Birth, Descent, Registration, Naturalisation, Incorporation of Territory.",
      "3 ways to lose citizenship: Renunciation, Termination, Deprivation.",
      "Articles 15, 16, 19, 29, and 30 are Fundamental Rights available ONLY to Indian citizens.",
    ],
    quiz: [
      {
        question: "Which Article empowers the Parliament to regulate the right of citizenship by law?",
        options: ["Article 8", "Article 9", "Article 10", "Article 11"],
        correctIndex: 3,
        explanation: "Article 11 gives Parliament plenary power to make provisions regarding acquisition and termination of citizenship.",
      },
      {
        question: "Which set of Fundamental Rights is available EXCLUSIVELY to Indian citizens?",
        options: ["Articles 14, 15, 20, 21", "Articles 15, 16, 19, 29, 30", "Articles 14, 19, 21, 32", "Articles 17, 18, 23, 24"],
        correctIndex: 1,
        explanation: "Only citizens enjoy Articles 15, 16, 19, 29, and 30; others like 14, 20, 21, 22–28 apply to foreigners as well (except enemy aliens in some cases).",
      },
      {
        question: "What happens under Article 9 if an Indian citizen voluntarily acquires the citizenship of a foreign country?",
        options: [
          "They hold dual citizenship automatically",
          "They cease to be a citizen of India",
          "Their citizenship is paused for 5 years",
          "Only Parliament can vote to revoke it",
        ],
        correctIndex: 1,
        explanation: "Article 9 prohibits dual citizenship: voluntarily acquiring foreign nationality automatically ends Indian citizenship.",
      },
      {
        question: "How many ways of acquiring citizenship are listed in the Citizenship Act, 1955?",
        options: ["3", "4", "5", "6"],
        correctIndex: 2,
        explanation: "The Citizenship Act, 1955 provides 5 modes: Birth, Descent, Registration, Naturalisation, and Incorporation of territory.",
      },
      {
        question: "Which country's Constitution inspired India's Single Citizenship model?",
        options: ["United States", "Switzerland", "United Kingdom", "Australia"],
        correctIndex: 2,
        explanation: "India adopted the Single Citizenship model from the British Constitution.",
      },
      {
        question: "Which of the following is NOT a way of losing Indian citizenship under the Citizenship Act, 1955?",
        options: ["Renunciation", "Termination", "Deprivation", "Migration"],
        correctIndex: 3,
        explanation: "The 3 prescribed modes of loss are Renunciation, Termination, and Deprivation — simple travel or temporary migration does not end citizenship.",
      },
    ],
  },

  {
    id: "ch-polity-5-fundamental-rights",
    moduleId: "mod-indian-polity",
    slug: "fundamental-rights-articles-12-to-35",
    chapterNumber: 5,
    title: "Fundamental Rights (Articles 12–35)",
    summary:
      "The Magna Carta of India: all 6 Fundamental Rights, the 5 Constitutional Writs, landmark judgments, and the subtle exam traps hidden in Articles 14–32.",
    readTimeMinutes: 12,
    sortOrder: 50,
    status: "published",
    contentHtml: `<div class="note-story">
  <span class="note-kicker">Opening Story · A Midnight Knock That Tested Article 21</span>
  <p>In 1978, a young journalist named <strong>Maneka Gandhi</strong> had her passport abruptly impounded without explanation. When she challenged it, the Supreme Court delivered one of the most transformative rulings in Indian history: <em>"life" in Article 21 does not mean mere animal existence — it means life with dignity, backed by a fair, just, and reasonable procedure.</em> From privacy to clean air to the right to education, dozens of modern rights quietly bloomed from that single verdict.</p>
</div>

<figure class="note-figure">
  <img src="/learn/polity/polity-ch3-fundamental-rights.jpg" alt="Editorial ink-and-wash illustration of scales of justice surrounded by citizens beneath colonnade arches" loading="lazy" />
  <figcaption><strong>Reference Illustration ·</strong> The scales of justice symbolize Part III — the shield guaranteeing every individual equality, liberty, and judicial protection against arbitrary State action.</figcaption>
</figure>

[[visual:polity-rights-art]]

<h2>Quick-Reference Table of Key Articles</h2>
<table>
  <thead>
    <tr>
      <th>Article</th>
      <th>Core Guarantee</th>
      <th>High-Yield Fact</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>Art. 14</strong></td><td>Equality before law &amp; equal protection of laws</td><td>UK + US concepts combined</td></tr>
    <tr><td><strong>Art. 17</strong></td><td>Abolition of Untouchability</td><td>Absolute right — enforced against private individuals too</td></tr>
    <tr><td><strong>Art. 18</strong></td><td>Abolition of Titles</td><td>Military &amp; academic distinctions allowed; Bharat Ratna ≠ title</td></tr>
    <tr><td><strong>Art. 19</strong></td><td>Six freedoms (speech, assembly, association, movement, residence, profession)</td><td>Available only to citizens; subject to reasonable restrictions</td></tr>
    <tr><td><strong>Art. 20</strong></td><td>Protection in conviction (no ex-post facto, double jeopardy, self-incrimination)</td><td><strong>Never suspended</strong> even during Emergency</td></tr>
    <tr><td><strong>Art. 21</strong></td><td>Protection of life and personal liberty</td><td><strong>Never suspended</strong>; includes Right to Privacy (Puttaswamy, 2017)</td></tr>
    <tr><td><strong>Art. 21A</strong></td><td>Free &amp; compulsory education (ages 6–14)</td><td>Added by <strong>86th Amendment, 2002</strong></td></tr>
    <tr><td><strong>Art. 24</strong></td><td>Prohibits child labour under age 14 in factories/mines</td><td>Paired with Art. 23 (human trafficking / forced labour)</td></tr>
    <tr><td><strong>Art. 32</strong></td><td>Right to Constitutional Remedies</td><td>Dr. Ambedkar called it the <strong>"Heart and Soul"</strong></td></tr>
  </tbody>
</table>

[[visual:polity-writs-diagram]]

<div class="note-important">
  <span class="note-kicker">Important Note · 3 Famous Exam Traps in Part III</span>
  <ul>
    <li><strong>Right to Property</strong> was deleted from Part III by the <strong>44th Amendment (1978)</strong> and placed in <strong>Article 300A</strong> as a constitutional/legal right.</li>
    <li><strong>Art. 226 (High Court)</strong> has <em>wider</em> writ jurisdiction than <strong>Art. 32 (Supreme Court)</strong>, because HCs can issue writs for ordinary legal rights too — not just Fundamental Rights.</li>
    <li><strong>Art. 20 &amp; 21</strong> can <em>never</em> be suspended even during a National Emergency (Art. 352).</li>
  </ul>
</div>`,
    keyTakeaways: [
      "Part III (Articles 12–35) is inspired by the US Bill of Rights and called the 'Magna Carta of India'.",
      "Originally 7 Fundamental Rights; now 6 after Right to Property moved to Article 300A (44th Amendment, 1978).",
      "Article 21A (Right to Education, ages 6–14) was added by the 86th Amendment Act, 2002.",
      "Article 32 empowers the Supreme Court to issue 5 writs: Habeas Corpus, Mandamus, Prohibition, Certiorari, and Quo Warranto.",
      "Articles 20 and 21 cannot be suspended even during National Emergency.",
    ],
    quiz: [
      {
        question: "Which Article did Dr. B.R. Ambedkar describe as the 'heart and soul' of the Indian Constitution?",
        options: ["Article 14", "Article 19", "Article 21", "Article 32"],
        correctIndex: 3,
        explanation: "Dr. Ambedkar called Article 32 (Right to Constitutional Remedies) the very heart and soul of the Constitution because rights are meaningless without enforcement.",
      },
      {
        question: "Which writ literally means 'We command' and is issued to a public official to perform a statutory duty?",
        options: ["Habeas Corpus", "Mandamus", "Certiorari", "Quo Warranto"],
        correctIndex: 1,
        explanation: "Mandamus ('We command') directs a public authority or official to perform a legal duty they have refused or failed to perform.",
      },
      {
        question: "Which Constitutional Amendment removed the Right to Property from the list of Fundamental Rights?",
        options: ["42nd Amendment (1976)", "44th Amendment (1978)", "52nd Amendment (1985)", "86th Amendment (2002)"],
        correctIndex: 1,
        explanation: "The 44th Amendment Act (1978) removed Article 31 and made Right to Property a legal right under Article 300A.",
      },
      {
        question: "Which two Fundamental Rights CANNOT be suspended even during a National Emergency?",
        options: ["Articles 14 and 15", "Articles 19 and 20", "Articles 20 and 21", "Articles 21 and 22"],
        correctIndex: 2,
        explanation: "Per the 44th Amendment (1978), Articles 20 and 21 can never be suspended during a National Emergency.",
      },
      {
        question: "In which landmark case did the Supreme Court declare Right to Privacy a Fundamental Right under Article 21?",
        options: ["Maneka Gandhi (1978)", "K.S. Puttaswamy (2017)", "A.K. Gopalan (1950)", "ADM Jabalpur (1976)"],
        correctIndex: 1,
        explanation: "A 9-judge bench in Justice K.S. Puttaswamy v. Union of India (2017) unanimously recognized the Right to Privacy as intrinsic to Article 21.",
      },
      {
        question: "Which writ is used to challenge the legality of a person holding a public office?",
        options: ["Prohibition", "Habeas Corpus", "Quo Warranto", "Mandamus"],
        correctIndex: 2,
        explanation: "Quo Warranto ('By what authority?') checks whether a person occupies a public office legally.",
      },
      {
        question: "Article 17 of the Indian Constitution abolishes:",
        options: ["Titles", "Child Labour", "Untouchability", "Double Jeopardy"],
        correctIndex: 2,
        explanation: "Article 17 abolishes untouchability and forbids its practice in any form.",
      },
      {
        question: "Which Amendment inserted Article 21A (Right to Free and Compulsory Education for children aged 6–14)?",
        options: ["73rd Amendment", "84th Amendment", "86th Amendment", "91st Amendment"],
        correctIndex: 2,
        explanation: "The 86th Constitutional Amendment Act, 2002 inserted Article 21A into Part III.",
      },
    ],
  },

  {
    id: "ch-polity-6-dpsp",
    moduleId: "mod-indian-polity",
    slug: "directive-principles-of-state-policy",
    chapterNumber: 6,
    title: "Directive Principles of State Policy (Art. 36–51)",
    summary:
      "The blueprint of India's Welfare State: Socialistic, Gandhian, and Liberal-Intellectual principles, plus how DPSPs interact with Fundamental Rights.",
    readTimeMinutes: 8,
    sortOrder: 60,
    status: "published",
    contentHtml: `<div class="note-story">
  <span class="note-kicker">Opening Story · A Promise India Could Not Yet Pay For in 1950</span>
  <p>In 1950, India was newly independent with scarce treasury funds. Lawmakers deeply wanted free legal aid, village panchayats, living wages, and universal primary schooling — yet the newborn state simply could not afford to let citizens sue it on Day 1 for every unbuilt school. So they crafted a brilliant two-speed promise: immediate enforceable freedoms in <strong>Part III</strong>, and guiding goals for future governments in <strong>Part IV (DPSP)</strong> — the moral scorecard every Indian voter judges governments by.</p>
</div>

[[visual:polity-trinity-diagram]]

<h2>Three Ideological Buckets of DPSP</h2>
<table>
  <thead>
    <tr>
      <th>Bucket</th>
      <th>Key Articles (High-Yield)</th>
    </tr>
  </thead>
  <tbody>
    <tr><td><strong>Socialistic</strong></td><td>Art. 38 (welfare), Art. 39 (equal pay, equitable resources), Art. 39A (free legal aid — 42nd Amend.), Art. 41 (right to work/public assistance), Art. 42 (maternity relief)</td></tr>
    <tr><td><strong>Gandhian</strong></td><td><strong>Art. 40 (Village Panchayats)</strong>, Art. 43 (cottage industries), Art. 43B (co-operative societies — 97th Amend.), Art. 46 (SC/ST uplift), Art. 47 (prohibition/nutrition), Art. 48 (cow protection)</td></tr>
    <tr><td><strong>Liberal-Intellectual</strong></td><td><strong>Art. 44 (Uniform Civil Code)</strong>, Art. 45 (early childhood care &lt;6 yrs), Art. 48A (environment — 42nd Amend.), Art. 49 (monuments), <strong>Art. 50 (separation of judiciary &amp; executive)</strong>, <strong>Art. 51 (international peace)</strong></td></tr>
  </tbody>
</table>

<div class="note-topic">
  <span class="note-kicker">Important Topic · DPSPs Added by Amendments</span>
  <ul>
    <li><strong>42nd Amendment (1976):</strong> Art. 39(f) (healthy child development), Art. 39A (free legal aid), Art. 43A (workers' participation), Art. 48A (protect environment &amp; forests).</li>
    <li><strong>44th Amendment (1978):</strong> Art. 38(2) (minimize inequalities in income &amp; status).</li>
    <li><strong>86th Amendment (2002):</strong> Modified Art. 45 (early childhood care below age 6).</li>
    <li><strong>97th Amendment (2011):</strong> Art. 43B (co-operative societies).</li>
  </ul>
</div>

<div class="note-important">
  <span class="note-kicker">Important Note · FR vs DPSP Balance</span>
  <p>In <strong>Minerva Mills v. Union of India (1980)</strong>, the Supreme Court declared that the Constitution rests on the <em>bedrock of balance</em> between Fundamental Rights and Directive Principles — giving absolute primacy to one over the other violates the Basic Structure.</p>
</div>`,
    keyTakeaways: [
      "Part IV (Articles 36–51) is borrowed from Ireland and seeks to establish a Welfare State.",
      "DPSPs are non-justiciable (Article 37), meaning courts cannot force the State to implement them directly.",
      "Key exam Articles: 39A (Free Legal Aid), 40 (Panchayats), 44 (UCC), 48A (Environment), 50 (Judiciary–Executive separation), 51 (International Peace).",
      "Minerva Mills (1980) affirmed harmony and balance between Part III and Part IV.",
    ],
    quiz: [
      {
        question: "Which Article directs the State to organize Village Panchayats?",
        options: ["Article 38", "Article 40", "Article 44", "Article 50"],
        correctIndex: 1,
        explanation: "Article 40 (a Gandhian DPSP) directs the State to organize village panchayats as units of self-government.",
      },
      {
        question: "Which Article relates to the Uniform Civil Code (UCC) throughout India?",
        options: ["Article 42", "Article 44", "Article 46", "Article 48"],
        correctIndex: 1,
        explanation: "Article 44 directs the State to endeavour to secure a Uniform Civil Code for citizens throughout the territory of India.",
      },
      {
        question: "Article 50 directs the State to take steps to:",
        options: ["Promote international peace", "Separate the judiciary from the executive", "Provide free legal aid", "Protect historical monuments"],
        correctIndex: 1,
        explanation: "Article 50 mandates separation of the judiciary from the executive in the public services of the State.",
      },
      {
        question: "Which Amendment inserted Article 39A (equal justice and free legal aid)?",
        options: ["24th Amendment", "42nd Amendment", "44th Amendment", "86th Amendment"],
        correctIndex: 1,
        explanation: "The 42nd Amendment Act, 1976 added four new DPSPs including Article 39A and Article 48A.",
      },
      {
        question: "Are Directive Principles of State Policy enforceable in a court of law?",
        options: ["Yes, under Article 32", "Yes, under Article 226", "No, they are non-justiciable", "Only during Emergency"],
        correctIndex: 2,
        explanation: "Article 37 explicitly declares that DPSPs are not enforceable by any court, though they are fundamental in governance.",
      },
      {
        question: "Which DPSP aims to promote international peace and security?",
        options: ["Article 48A", "Article 49", "Article 50", "Article 51"],
        correctIndex: 3,
        explanation: "Article 51 directs the State to promote international peace, security, and respect for international law.",
      },
    ],
  },

  {
    id: "ch-polity-7-fundamental-duties",
    moduleId: "mod-indian-polity",
    slug: "fundamental-duties-article-51a",
    chapterNumber: 7,
    title: "Fundamental Duties (Article 51A)",
    summary:
      "How the Swaran Singh Committee added 10 civic duties in 1976, the 11th duty added in 2002, and why duties remain non-justiciable yet deeply influential.",
    readTimeMinutes: 6,
    sortOrder: 70,
    status: "published",
    contentHtml: `<div class="note-story">
  <span class="note-kicker">Opening Story · Rights Without Responsibilities</span>
  <p>Imagine a library where every student demands silence, clean desks, and free books — yet nobody feels responsible for returning books or keeping voices down. During the 1975–77 period, the government appointed the <strong>Swaran Singh Committee</strong> to remind citizens that democratic freedom runs on a two-way street: rights enjoyed come paired with civic duties owed to the nation.</p>
</div>

<h2>Origin &amp; Constitutional Placement</h2>
<ul>
  <li><strong>Part IV-A, Article 51A</strong> — NOT in the original 1950 Constitution!</li>
  <li>Added by the <strong>42nd Constitutional Amendment Act, 1976</strong> (10 duties) on the recommendation of the <strong>Swaran Singh Committee</strong>.</li>
  <li>Borrowed from the <strong>USSR (Russia)</strong>. Notably, among major democracies, Japan also lists duties explicitly.</li>
  <li><strong>11th Fundamental Duty</strong> — parents/guardians must provide education opportunities to children aged <strong>6–14 years</strong> — added by the <strong>86th Amendment Act, 2002</strong>.</li>
</ul>

<div class="note-important">
  <span class="note-kicker">Important Note · Three Tricky Facts Exams Test</span>
  <ul>
    <li><strong>Only for Indian citizens</strong> (not foreigners).</li>
    <li><strong>Non-justiciable</strong> — no direct penalty in Article 51A itself (though Parliament can pass laws like the Prevention of Insults to National Honour Act, 1971 to enforce specific duties).</li>
    <li>"Duty to pay taxes" and "Duty to vote" were recommended/debated but are <strong>NOT</strong> in Article 51A!</li>
  </ul>
</div>

<div class="note-memory">
  <span class="note-kicker">Memory Trick · A to K (11 Duties)</span>
  <p><strong>a</strong>bide by Constitution · <strong>b</strong>lessings of freedom struggle · <strong>c</strong>ountry's unity &amp; integrity · <strong>d</strong>efend nation · <strong>e</strong>quality &amp; harmony · <strong>f</strong>ine composite culture · <strong>g</strong>reen environment · <strong>h</strong>umanism &amp; scientific temper · <strong>i</strong>nstrument of public property · <strong>j</strong>urney to excellence · <strong>k</strong>ids' education (6–14 yrs, 86th Amend.).</p>
</div>`,
    keyTakeaways: [
      "Fundamental Duties are in Part IV-A (Article 51A) — borrowed from the USSR.",
      "Swaran Singh Committee recommended them; 42nd Amendment (1976) inserted 10 duties.",
      "86th Amendment (2002) added the 11th duty (51A(k)): education for children aged 6–14.",
      "Duties apply only to citizens and are non-justiciable.",
      "Verma Committee (1999) identified existing laws operationalizing certain Fundamental Duties.",
    ],
    quiz: [
      {
        question: "On whose recommendation were Fundamental Duties added to the Indian Constitution?",
        options: ["Sarkaria Commission", "Swaran Singh Committee", "Mandal Commission", "Verma Committee"],
        correctIndex: 1,
        explanation: "The Sardar Swaran Singh Committee (1976) recommended adding a separate chapter on Fundamental Duties.",
      },
      {
        question: "How many Fundamental Duties currently exist under Article 51A?",
        options: ["9", "10", "11", "12"],
        correctIndex: 2,
        explanation: "Originally 10 duties were added in 1976; the 11th duty (51A(k)) was added by the 86th Amendment Act, 2002.",
      },
      {
        question: "Which of the following is NOT a Fundamental Duty under Article 51A?",
        options: [
          "To protect and improve the natural environment",
          "To develop scientific temper and humanism",
          "To pay income tax regularly",
          "To safeguard public property",
        ],
        correctIndex: 2,
        explanation: "Duty to pay taxes was suggested by the Swaran Singh Committee but was NOT accepted into Article 51A.",
      },
      {
        question: "The 11th Fundamental Duty added in 2002 relates to:",
        options: ["Protecting monuments", "Voting in elections", "Education of children aged 6–14 years", "Respecting national anthem"],
        correctIndex: 2,
        explanation: "Article 51A(k), added by the 86th Amendment (2002), obligates parents/guardians to provide educational opportunities to children aged 6–14.",
      },
      {
        question: "Which committee identified laws that help enforce Fundamental Duties (1999)?",
        options: ["Verma Committee", "Balwant Rai Mehta Committee", "Dinesh Goswami Committee", "Kothari Commission"],
        correctIndex: 0,
        explanation: "The J.S. Verma Committee (1999) listed statutory laws implementing various Fundamental Duties.",
      },
    ],
  },

  {
    id: "ch-polity-8-amendment-basic-structure",
    moduleId: "mod-indian-polity",
    slug: "amendment-and-basic-structure",
    chapterNumber: 8,
    title: "Amendment Procedure & Basic Structure",
    summary:
      "How Article 368 balances rigidity with flexibility, the three majorities explained visually, and the historic duel that produced the Basic Structure doctrine.",
    readTimeMinutes: 9,
    sortOrder: 80,
    status: "published",
    contentHtml: `<div class="note-story">
  <span class="note-kicker">Opening Story · A Priest in Kerala Who Saved the Constitution</span>
  <p>In 1970, a monk named <strong>Kesavananda Bharati</strong> challenged Kerala's land reform laws to protect his monastery's property. He technically lost his own property claim — yet his case triggered a historic <strong>13-judge Supreme Court bench</strong> (still the largest ever!) that ruled <strong>7–6</strong> on <strong>24 April 1973</strong>: Parliament may amend any part of the Constitution, <em>except its Basic Structure</em>. One quiet monastery case became the ultimate safety net of Indian democracy.</p>
</div>

[[visual:polity-amendment-chart]]

<h2>Procedure Under Article 368 (Part XX)</h2>
<ul>
  <li>Can be introduced in <strong>either House</strong> of Parliament (NOT in a State Legislature).</li>
  <li>Can be introduced by a minister <em>or</em> a <strong>private member</strong> — NO prior President permission required.</li>
  <li><strong>NO Joint Sitting (Art. 108)</strong> allowed if the two Houses disagree!</li>
  <li>After the <strong>24th Amendment (1971)</strong>, the President <strong>must give assent</strong> (cannot withhold or return it!).</li>
</ul>

<div class="note-topic">
  <span class="note-kicker">Important Topic · Key Elements of the Basic Structure</span>
  <ul>
    <li>Supremacy of the Constitution &amp; Rule of Law</li>
    <li>Secularism &amp; Federal character</li>
    <li>Judicial Review &amp; Separation of Powers</li>
    <li>Free and Fair Elections &amp; Parliamentary System</li>
    <li>Harmony between Fundamental Rights and DPSP</li>
  </ul>
</div>

<div class="note-important">
  <span class="note-kicker">Important Note · Five High-Yield Amendments to Memorize</span>
  <ul>
    <li><strong>42nd (1976):</strong> "Mini-Constitution" — Socialist, Secular, Integrity; Fundamental Duties.</li>
    <li><strong>44th (1978):</strong> Property → Art. 300A; "internal disturbance" → "armed rebellion."</li>
    <li><strong>52nd (1985):</strong> Anti-Defection Law (10th Schedule).</li>
    <li><strong>73rd &amp; 74th (1992):</strong> Panchayati Raj (11th Sch.) &amp; Municipalities (12th Sch.).</li>
    <li><strong>101st (2016):</strong> GST; <strong>103rd (2019):</strong> 10% EWS; <strong>106th (2023):</strong> Nari Shakti Vandan Adhiniyam (33% Women's Reservation).</li>
  </ul>
</div>`,
    keyTakeaways: [
      "Article 368 (Part XX), borrowed from South Africa, makes the Constitution both rigid and flexible.",
      "No Joint Sitting is allowed for a Constitutional Amendment Bill; the President must give assent (24th Amendment, 1971).",
      "Basic Structure Doctrine was born in Kesavananda Bharati v. State of Kerala (24 April 1973, 13-judge bench, 7–6 verdict).",
      "Recent milestone: 106th Amendment Act (2023) reserves one-third of seats for women in Lok Sabha and State Assemblies.",
    ],
    quiz: [
      {
        question: "In which landmark case did the Supreme Court establish the 'Basic Structure' doctrine?",
        options: ["Golaknath Case (1967)", "Kesavananda Bharati Case (1973)", "Minerva Mills Case (1980)", "Waman Rao Case (1981)"],
        correctIndex: 1,
        explanation: "On 24 April 1973, a 13-judge bench in Kesavananda Bharati (7–6) held that Parliament cannot alter the Constitution's Basic Structure.",
      },
      {
        question: "Is a Joint Sitting of Parliament allowed if there is a deadlock over a Constitutional Amendment Bill?",
        options: ["Yes, under Article 108", "Yes, called by the Speaker", "No, never allowed", "Only for federal bills"],
        correctIndex: 2,
        explanation: "There is no provision for a joint sitting in case of disagreement over a Constitutional Amendment Bill; each House must pass it separately.",
      },
      {
        question: "Which Constitutional Amendment made it mandatory for the President to give assent to a Constitutional Amendment Bill?",
        options: ["24th Amendment (1971)", "42nd Amendment (1976)", "44th Amendment (1978)", "52nd Amendment (1985)"],
        correctIndex: 0,
        explanation: "The 24th Amendment Act (1971) amended Article 368 making Presidential assent obligatory.",
      },
      {
        question: "The Anti-Defection Law (10th Schedule) was inserted by which Amendment?",
        options: ["42nd Amendment", "52nd Amendment", "61st Amendment", "73rd Amendment"],
        correctIndex: 1,
        explanation: "The 52nd Amendment Act, 1985 added the 10th Schedule containing anti-defection provisions.",
      },
      {
        question: "Which Amendment lowered the voting age in India from 21 years to 18 years?",
        options: ["44th Amendment", "52nd Amendment", "61st Amendment (1988)", "73rd Amendment"],
        correctIndex: 2,
        explanation: "The 61st Constitutional Amendment Act (1988) reduced the voting age from 21 to 18 years (Article 326).",
      },
      {
        question: "What does the 106th Constitutional Amendment Act (2023) provide for?",
        options: [
          "10% EWS reservation",
          "Goods and Services Tax",
          "One-third reservation for women in Lok Sabha & State Assemblies",
          "Repealing Article 370",
        ],
        correctIndex: 2,
        explanation: "The 106th Amendment (Nari Shakti Vandan Adhiniyam) provides 33% reservation for women in Lok Sabha, State Assemblies, and Delhi Assembly.",
      },
    ],
  },
];
