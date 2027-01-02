function verifyUrl(examTag, question) {
  const shortQ = question.replace(/\s+/g, " ").trim().split(" ").slice(0, 14).join(" ");
  return `https://www.google.com/search?q=${encodeURIComponent(`${examTag} ${shortQ} question paper`)}`;
}

function pyq(examTag, question, options, correctIndex, explanation) {
  return { question, options, correctIndex, explanation, isPyq: true, examTag, refUrl: verifyUrl(examTag, question) };
}

function prac(question, options, correctIndex, explanation) {
  return { question, options, correctIndex, explanation, isPyq: false, examTag: "Practice MCQ" };
}

export const CH5 = {
  id: "ch-physgeo-05",
  moduleId: "mod-geography",
  slug: "mountains-plateaus-and-plains",
  chapterNumber: 5,
  title: "Mountains, Plateaus & Plains",
  summary:
    "Mountain terminology & classification (Fold, Block/Horst, Dome, Relict), major world ranges (Andes 7,200 km, Rockies, Himalayas, Alps, Western Ghats), plateau types (Intermontane, Piedmont, Dome, Shield, Volcanic, Dissected), and plain types (Structural, Erosional, Alluvial, Glacial, Loess, Lacustrine).",
  readTimeMinutes: 11,
  sortOrder: 50,
  keyTakeaways: [
    "Mountain: >1,000 m above surroundings (Hill <1,000 m); Plateau: >300 m elevated flat tableland; Plain: up to 300 m low-lying area.",
    "Young fold mountains: Himalayas, Alps, Rockies, Andes. Old fold / Relict: Aravallis, Vindhyas, Satpura, Western & Eastern Ghats.",
    "Block mountains (Horst): Vosges (France), Black Forest (Germany), Sierra Nevada (USA). Rift valley = Graben.",
    "Longest mountain range: Andes (7,200 km, peak Aconcagua 6,961 m). Highest peak: Mt. Everest (8,849 m). Highest in Peninsular India: Anamudi (2,695 m).",
    "Highest plateau: Tibetan Plateau (~5,000 m, Intermontane). Deccan Plateau = Volcanic basalt lava. Great Plain of North China = Loess; Valley of Kashmir = Lacustrine.",
  ],
  contentHtml: `<div class="hand-sheet">
  <h2 class="hand-sec">5.1 Mountains — Terminology, Types &amp; World Ranges</h2>
  <p><strong>Mountain:</strong> rises <strong>&gt;1,000 m</strong> above surroundings (Hill: &lt;1,000 m). Terminology: <strong>Cordillera</strong> (multiple groups of different ages, e.g. W. Cordillera of Americas) · <strong>System</strong> (single period, many ranges, e.g. Appalachians) · <strong>Range</strong> (same age/origin, e.g. Himalayas) · <strong>Ridge</strong> (narrow crest, e.g. Blue Ridge, USA).</p>
  [[visual:geo-mountains-plateaus]]
  <table class="hand-table">
    <thead><tr><th>Type</th><th>Formation &amp; Age</th><th>Key Examples</th></tr></thead>
    <tbody>
      <tr><td><strong>Fold Mountains</strong></td><td>Horizontal compression &rarr; anticlines &amp; synclines</td><td>Young: <strong>Himalayas, Alps, Rockies, Andes</strong> · Mature: Pennines, Appalachians · Old: <strong>Aravallis</strong>, Scottish Highlands</td></tr>
      <tr><td><strong>Block (Horst)</strong></td><td>Faulting &rarr; upstanding block opposite <em>Graben</em> (rift)</td><td><strong>Vosges (France), Black Forest (Germany)</strong>, Sierra Nevada (USA)</td></tr>
      <tr><td><strong>Dome / Accumulation</strong></td><td>Magma pushes crust upward without breaking</td><td>Henry Mountain (USA), volcanic peaks</td></tr>
      <tr><td><strong>Relict (Residual)</strong></td><td>Remnants after prolonged denudation (Precambrian)</td><td><strong>Aravallis, Vindhyas, Satpura, Western &amp; Eastern Ghats</strong></td></tr>
    </tbody>
  </table>

  <table class="hand-table">
    <thead><tr><th>Range</th><th>Continent</th><th>Length</th><th>Highest / Notable Peak</th></tr></thead>
    <tbody>
      <tr><td><strong>Andes</strong></td><td>South America</td><td><strong>7,200 km (LONGEST)</strong></td><td>Aconcagua (6,961 m)</td></tr>
      <tr><td><strong>Rockies</strong></td><td>North America</td><td>4,800 km</td><td>Elbert (4,399 m)</td></tr>
      <tr><td><strong>Great Dividing Range</strong></td><td>Australia</td><td>3,500 km</td><td>Mt. Kosciuszko</td></tr>
      <tr><td><strong>Himalayas</strong></td><td>Asia</td><td>2,400 km</td><td><strong>Mt. Everest (8,849 m — HIGHEST)</strong></td></tr>
      <tr><td><strong>Atlas</strong></td><td>NW Africa</td><td>2,400 km</td><td>Toubkal</td></tr>
      <tr><td><strong>Western Ghats</strong></td><td>India</td><td>1,610 km</td><td><strong>Anamudi (2,695 m — Peninsular India)</strong></td></tr>
      <tr><td><strong>Alps</strong></td><td>Europe</td><td>1,100 km</td><td>Mont Blanc (4,808 m)</td></tr>
    </tbody>
  </table>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">5.2 Plateaus (&gt;300 m Tablelands)</h2>
      <ul class="hand-list hand-check">
        <li><strong>Intermontane:</strong> Enclosed by mountains — <strong>Tibetan (~5,000 m, highest)</strong>, Bolivian, Mexican, Peruvian.</li>
        <li><strong>Piedmont:</strong> At foot of mountains — <strong>Patagonian (S. America)</strong>, E. Appalachian margin.</li>
        <li><strong>Dome-shaped:</strong> <strong>Chota Nagpur (India)</strong>, Ozark (USA).</li>
        <li><strong>Continental (Shield):</strong> Siberian, Canadian, Brazilian, Deccan shields.</li>
        <li><strong>Volcanic:</strong> Basaltic fissure lava — <strong>Deccan (India)</strong>, Columbian (USA).</li>
        <li><strong>Dissected:</strong> Eroded irregular surface (mesas/buttes) — Scottish Highland, <strong>Colorado Plateau (USA)</strong>.</li>
      </ul>
    </div>
    <div>
      <h2 class="hand-sec">5.3 Plains (≤300 m Low-Lying)</h2>
      <ul class="hand-list hand-arrow">
        <li><strong>Structural:</strong> Undisturbed horizontal beds — Great Plains (USA), Central Lowlands (Australia).</li>
        <li><strong>Erosional:</strong> <em>Peneplains</em> (rivers, monadnock hills), Glaciated (NW Europe), Reg (Africa), Pediplains (arid).</li>
        <li><strong>Riverine Alluvial:</strong> Most common — Flood/Delta/<strong>Indo-Gangetic Plain</strong>.</li>
        <li><strong>Glacial:</strong> Till, Morainic, Outwash plains (N. America, NW Europe).</li>
        <li><strong>Loess:</strong> Wind-deposited fertile silt — <strong>Great Plain of North China</strong>.</li>
        <li><strong>Lacustrine:</strong> Old lake basin filled — <strong>Valley of Kashmir</strong>.</li>
      </ul>
    </div>
  </div>
</div>`,
  quiz: [
    pyq("SSC CGL · 2022 · Shift 1", "Which is the LONGEST continental mountain range in the world (~7,200 km)?", ["Himalayas", "Rockies", "Andes", "Alps"], 2, "The Andes (South America) stretch ~7,200 km, with Aconcagua (6,961 m) as their highest peak."),
    pyq("RRB NTPC · 2021 · Shift 2", "The Vosges (France) and Black Forest (Germany) are classic examples of:", ["Young Fold Mountains", "Block Mountains (Horst)", "Dome Mountains", "Volcanic Cones"], 1, "Block mountains (Horsts) form between parallel faults flanking a rift valley (Graben)."),
    pyq("SSC CHSL · 2023 · Shift 1", "Which is the highest peak in Peninsular India (2,695 m)?", ["Doda Betta", "Anamudi", "Guru Shikhar", "Mahendragiri"], 1, "Anamudi (2,695 m) in the Western Ghats is the highest peak in Peninsular India."),
    pyq("SSC CGL · 2021 · Shift 3", "The Aravalli Range in India is classified as an example of:", ["Young Fold Mountain", "Old Fold / Relict Mountain", "Block Mountain", "Dome Mountain"], 1, "The Precambrian Aravallis are among the world's oldest fold/relict mountains."),
    pyq("IB ACIO · 2024 · Shift 1", "The Tibetan Plateau (~5,000 m), highest in the world, is which type of plateau?", ["Piedmont Plateau", "Intermontane Plateau", "Dissected Plateau", "Dome-shaped Plateau"], 1, "Intermontane plateaus are enclosed by mountain ranges on all sides."),
    pyq("RRB NTPC · 2020 · Shift 1", "The Deccan Plateau of India was primarily formed by:", ["Glacial till deposition", "Basaltic fissure lava eruptions", "Riverine alluviation", "Wind-blown loess"], 1, "Thick basaltic lava flows formed the volcanic Deccan Plateau."),
    pyq("WBCS Prelims · 2021", "The Valley of Kashmir is a classic example of which type of plain?", ["Loess Plain", "Lacustrine Plain", "Glacial Plain", "Pediplain"], 1, "Lacustrine plains form when ancient lake basins fill with sediments (Valley of Kashmir)."),
    pyq("SSC MTS · 2022 · Shift 2", "Which mountain range is located in north-western Africa with Toubkal as its highest peak?", ["Drakensberg", "Atlas", "Kilimanjaro", "Alps"], 1, "The Atlas Mountains extend ~2,400 km across NW Africa."),
    pyq("SSC CPO · 2022 · Shift 1", "The Great Plain of North China is world famous as a:", ["Lacustrine Plain", "Loess Plain", "Structural Plain", "Karst Plain"], 1, "Fine, porous, fertile wind-deposited dust (Loess) from Central Asian deserts built the North China Plain."),
    pyq("RRB Group D · 2022 · Shift 2", "Mont Blanc (4,808 m) is the highest peak of which European mountain range?", ["Pyrenees", "Alps", "Urals", "Carpathians"], 1, "Mont Blanc is the highest peak of the Alps (Europe)."),
    pyq("SSC CGL · 2020 · Shift 1", "The Patagonian Plateau in South America, lying at the foot of the Andes, is a:", ["Intermontane Plateau", "Piedmont Plateau", "Volcanic Plateau", "Dome Plateau"], 1, "Piedmont plateaus sit at the foot of mountains with a plain or ocean on the other side."),
    pyq("SSC CHSL · 2022 · Shift 2", "Which is the highest peak of the Great Dividing Range in Australia?", ["Mt. Elbert", "Mt. Kosciuszko", "Mt. Aconcagua", "Toubkal"], 1, "Mt. Kosciuszko stands in Australia's Great Dividing Range (~3,500 km long)."),
    pyq("RRB NTPC · 2022 · Shift 3", "Residual hills of resistant rock left standing on a river-eroded peneplain are called:", ["Horsts", "Monadnocks", "Grabens", "Mesas"], 1, "Monadnocks are isolated resistant residual hills on a peneplain."),
    prac("By standard definition, a landform rising more than how many metres above its surroundings is a Mountain?", ["300 m", "500 m", "1,000 m", "2,000 m"], 2, "Mountain: >1,000 m (Hill <1,000 m); Plateau: >300 m; Plain: up to 300 m."),
    prac("The Chota Nagpur Plateau in India and the Ozark Plateau (USA) are examples of:", ["Intermontane Plateaus", "Dome-shaped Plateaus", "Piedmont Plateaus", "Dissected Plateaus"], 1, "Dome-shaped plateaus have raised centres and rounded margins from magma upwelling."),
    prac("A narrow ridge-like highland formed by local folding or faulting, narrower than a range, is called a:", ["Cordillera", "Mountain Ridge", "Mountain System", "Tableland"], 1, "Example: Blue Ridge (USA)."),
    prac("The Colorado Plateau (USA), famous for mesas and buttes, is a classic:", ["Dissected Plateau", "Volcanic Plateau", "Piedmont Plateau", "Lacustrine Plateau"], 0, "Erosion cuts irregular surfaces, mesas, and buttes into dissected plateaus."),
    prac("What is the correct decreasing length order of these mountain ranges?", ["Himalayas > Rockies > Andes", "Andes > Rockies > Great Dividing Range > Himalayas", "Rockies > Andes > Alps > Himalayas", "Alps > Himalayas > Andes"], 1, "Andes (7,200 km) > Rockies (4,800 km) > Great Dividing Range (3,500 km) > Himalayas (2,400 km)."),
  ],
  bnContent: {
    title: "পর্বত, মালভূমি ও সমভূমি",
    summary: "পর্বতের শ্রেণিবিভাগ (ভঙ্গিল, স্তূপ/হর্স্ট, গম্বুজ, ক্ষয়জাত), বিশ্বের প্রধান পর্বতমালা, মালভূমির ধরন ও সমভূমির শ্রেণিবিভাগ।",
    contentHtml: `<div class="hand-sheet">
  <h2 class="hand-sec">5.1 পর্বত ও বিশ্বের প্রধান পর্বতমালা</h2>
  [[visual:geo-mountains-plateaus]]
  <ul class="hand-list hand-arrow">
    <li><strong>পর্বত:</strong> &gt;1,000 m (পাহাড় &lt;1,000 m)। <strong>মালভূমি:</strong> &gt;300 m। <strong>সমভূমি:</strong> ≤300 m।</li>
    <li><strong>নবীন ভঙ্গিল:</strong> হিমালয়, আল্পস, রকি, আন্দিজ। <strong>প্রাচীন/ক্ষয়জাত:</strong> আরাবল্লী, বিন্ধ্য, সাতপুরা, পশ্চিম ও পূর্বঘাট।</li>
    <li><strong>স্তূপ পর্বত (Horst):</strong> ভোজ (ফ্রান্স), ব্ল্যাক ফরেস্ট (জার্মানি)। <strong>দীর্ঘতম:</strong> <strong>আন্দিজ (7,200 km, অ্যাকনকাগুয়া)</strong>। <strong>সর্বোচ্চ:</strong> মাউন্ট এভারেস্ট (8,849 m); <strong>দাক্ষিণাত্যের সর্বোচ্চ:</strong> আনাইমুদি (2,695 m)।</li>
  </ul>
  <h2 class="hand-sec">5.2 মালভূমি ও 5.3 সমভূমি</h2>
  <ul class="hand-list hand-check">
    <li><strong>তিব্বত (~5,000 m):</strong> সর্বোচ্চ অন্তঃপার্বত্য মালভূমি। <strong>প্যাটাগোনিয়া:</strong> পাদদেশীয় (Piedmont)। <strong>ছোটনাগপুর:</strong> গম্বুজাকৃতি। <strong>দাক্ষিণাত্য:</strong> আগ্নেয় ব্যাসল্ট লাভা।</li>
    <li><strong>উত্তর চীনের সমভূমি:</strong> লোয়েস সমভূমি (বায়ু সঞ্চিত)। <strong>কাশ্মীর উপত্যকা:</strong> হ্রদজাত (Lacustrine) সমভূমি।</li>
  </ul>
</div>`,
    keyTakeaways: [
      "পর্বত >1,000 m; মালভূমি >300 m; সমভূমি ≤300 m।",
      "নবীন ভঙ্গিল: হিমালয়, আল্পস, রকি, আন্দিজ। প্রাচীন/ক্ষয়জাত: আরাবল্লী।",
      "স্তূপ পর্বত (Horst): ভোজ, ব্ল্যাক ফরেস্ট; গ্রস্ত উপত্যকা = Graben।",
      "দীর্ঘতম পর্বতমালা: আন্দিজ (7,200 km); সর্বোচ্চ শৃঙ্গ: এভারেস্ট (8,849 m); দক্ষিণ ভারতের সর্বোচ্চ: আনাইমুদি (2,695 m)।",
      "সর্বোচ্চ মালভূমি: তিব্বত। লোয়েস সমভূমি: উত্তর চীন। হ্রদজাত সমভূমি: কাশ্মীর উপত্যকা।",
    ],
    quiz: [
      pyq("SSC CGL · 2022 · Shift 1", "বিশ্বের দীর্ঘতম মহাদেশীয় পর্বতমালা কোনটি (~7,200 km)?", ["হিমালয়", "রকি", "আন্দিজ", "আল্পস"], 2, "আন্দিজ (দক্ষিণ আমেরিকা)।"),
      pyq("RRB NTPC · 2021 · Shift 2", "ভোজ (ফ্রান্স) ও ব্ল্যাক ফরেস্ট (জার্মানি) কীসের উদাহরণ?", ["নবীন ভঙ্গিল", "স্তূপ পর্বত (Horst)", "গম্বুজ পর্বত", "আগ্নেয় পর্বত"], 1, "স্তূপ পর্বত (Horst)।"),
      pyq("SSC CHSL · 2023 · Shift 1", "উপদ্বীপীয় ভারতের সর্বোচ্চ শৃঙ্গ কোনটি (2,695 m)?", ["দোদাবেট্টা", "আনাইমুদি", "গুরু শিখর", "মহেন্দ্রগিরি"], 1, "আনাইমুদি (পশ্চিমঘাট)।"),
      pyq("SSC CGL · 2021 · Shift 3", "আরাবল্লী পর্বত কোন শ্রেণির?", ["নবীন ভঙ্গিল", "প্রাচীন ভঙ্গিল / ক্ষয়জাত", "স্তূপ পর্বত", "গম্বুজ পর্বত"], 1, "প্রাচীন ক্ষয়জাত পর্বত।"),
      pyq("IB ACIO · 2024 · Shift 1", "তিব্বত মালভূমি (~5,000 m) কোন ধরনের মালভূমি?", ["পাদদেশীয়", "অন্তঃপার্বত্য", "ব্যবচ্ছিন্ন", "গম্বুজ"], 1, "অন্তঃপার্বত্য (Intermontane)।"),
      pyq("RRB NTPC · 2020 · Shift 1", "দাক্ষিণাত্য মালভূমি মূলত কীভাবে গঠিত?", ["হিমবাহে", "ব্যাসল্ট লাভা উদগিরণে", "নদীর পলিতে", "বায়ুতে"], 1, "আগ্নেয় লাভা মালভূমি।"),
      pyq("WBCS Prelims · 2021", "কাশ্মীর উপত্যকা কোন ধরনের সমভূমির উদাহরণ?", ["লোয়েস", "হ্রদজাত (Lacustrine)", "হিমবাহ", "পেডিপ্লেন"], 1, "হ্রদজাত সমভূমি।"),
      pyq("SSC MTS · 2022 · Shift 2", "উত্তর-পশ্চিম আফ্রিকায় অবস্থিত পর্বতমালা কোনটি?", ["ড্রাকেনসবার্গ", "অ্যাটলাস", "কিলিমাঞ্জারো", "আল্পস"], 1, "অ্যাটলাস পর্বতমালা।"),
      pyq("SSC CPO · 2022 · Shift 1", "উত্তর চীনের সমভূমি কীসের জন্য বিখ্যাত?", ["হ্রদজাত", "লোয়েস সমভূমি", "গাঠনিক", "কার্স্ট"], 1, "লোয়েস সমভূমি।"),
      pyq("RRB Group D · 2022 · Shift 2", "মাউন্ট ব্ল্যাঙ্ক (4,808 m) কোন পর্বতের সর্বোচ্চ শৃঙ্গ?", ["পিরেনিজ", "আল্পস", "ইউরাল", "কার্পেথিয়ান"], 1, "আল্পস (ইউরোপ)।"),
      pyq("SSC CGL · 2020 · Shift 1", "প্যাটাগোনিয়া মালভূমি কোন ধরনের?", ["অন্তঃপার্বত্য", "পাদদেশীয় (Piedmont)", "আগ্নেয়", "গম্বুজ"], 1, "পাদদেশীয় মালভূমি।"),
      pyq("SSC CHSL · 2022 · Shift 2", "অস্ট্রেলিয়ার গ্রেট ডিভাইডিং রেঞ্জের সর্বোচ্চ শৃঙ্গ:", ["এলবার্ট", "মাউন্ট কোসিউস্কো", "অ্যাকনকাগুয়া", "টুবকাল"], 1, "মাউন্ট কোসিউস্কো।"),
      pyq("RRB NTPC · 2022 · Shift 3", "সমপ্রায় ভূমিতে (Peneplain) অবশিষ্ট কঠিন টিলাগুলিকে কী বলে?", ["হর্স্ট", "মোনাডনক", "গ্রাবেন", "মেসা"], 1, "মোনাডনক (Monadnocks)।"),
      prac("চারপাশ থেকে কত মিটারের বেশি উঁচু ভূমিরূপকে পর্বত বলে?", ["300 m", "500 m", "1,000 m", "2,000 m"], 2, ">1,000 m।"),
      prac("ছোটনাগপুর মালভূমি কোন শ্রেণির?", ["অন্তঃপার্বত্য", "গম্বুজাকৃতি", "পাদদেশীয়", "ব্যবচ্ছিন্ন"], 1, "গম্বুজাকৃতি মালভূমি।"),
      prac("স্থানীয় ভাঁজ বা চ্যুতির ফলে তৈরি সরু পর্বতশিরাকে বলে:", ["কর্ডিলেরা", "মাউন্টেন রিজ", "মাউন্টেন সিস্টেম", "টেবলল্যান্ড"], 1, "রিজ (Ridge)।"),
      prac("কলোরাডো মালভূমি (USA) কোন ধরনের?", ["ব্যবচ্ছিন্ন (Dissected)", "আগ্নেয়", "পাদদেশীয়", "হ্রদজাত"], 0, "ব্যবচ্ছিন্ন মালভূমি।"),
      prac("দৈর্ঘ্যের সঠিক অবরোহী ক্রম:", ["হিমালয় > রকি > আন্দিজ", "আন্দিজ > রকি > গ্রেট ডিভাইডিং > হিমালয়", "রকি > আন্দিজ", "আল্পস > হিমালয়"], 1, "আন্দিজ (7,200) > রকি (4,800) > গ্রেট ডিভাইডিং (3,500) > হিমালয় (2,400)।"),
    ],
  },
};

export const CH6 = {
  id: "ch-physgeo-06",
  moduleId: "mod-geography",
  slug: "geomorphic-processes-and-landforms",
  chapterNumber: 6,
  title: "Geomorphic Processes & Landforms",
  summary:
    "Endogenic vs Exogenic forces, folds (9 types) & faults (5 types), weathering (chemical/physical/biological), erosion agents, Davis/Penck/L.C. King models, intrusive & extrusive volcanoes, earthquakes (Richter vs Mercalli, 3 belts), and all Fluvial, Karst, Glacial, Aeolian & Coastal landforms.",
  readTimeMinutes: 17,
  sortOrder: 60,
  keyTakeaways: [
    "Endogenic forces (internal heat/radioactivity) build relief — Epeirogenic (vertical) & Orogenic (horizontal). Exogenic forces wear it down (Weathering, Erosion, Deposition).",
    "Davis Model: Youth → Mature → Old → Peneplain (Monadnocks). Penck: Primarumpf → Endrumpf (uplift vs erosion). L.C. King: Pediplanation (pediments).",
    "Circum-Pacific Belt ('Ring of Fire') holds ~70% of earthquakes & ~75% of volcanoes. Richter = Magnitude (0–10, 31.6× energy/unit); Mercalli = Intensity (I–XII).",
    "Intrusive landforms: Batholith (largest), Laccolith (dome), Sill (horizontal), Dyke (vertical), Lopolith (saucer). Stalactites hang from Ceiling ('c'); Stalagmites rise from Ground ('g').",
    "Classic Exam Landforms: Oxbow lake & Delta (rivers) · Cirque, Horn, Arête, U-valley, Fjord (glaciers) · Barchan, Seif, Loess, Yardang (wind) · Cave→Arch→Stack→Stump, Tombolo, Lagoon (waves).",
  ],
  contentHtml: `<div class="hand-sheet">
  <div class="hand-row">
    <div>
      <h2 class="hand-sec">6.1 Geomorphic Forces &amp; 6.2 Folds / Faults</h2>
      <ul class="hand-list hand-arrow">
        <li><strong>Endogenic:</strong> Internal energy (radioactivity, tidal friction). <strong>Epeirogenic</strong> = vertical/continent-building · <strong>Orogenic</strong> = horizontal/mountain-building.</li>
        <li><strong>Exogenic:</strong> Solar energy &amp; gravity (weathering, erosion, deposition).</li>
        <li><strong>9 Folds:</strong> Anticline (up), Syncline (down), Monocline, Symmetrical, Asymmetrical, Overturned (&gt;90°), Isoclinal, Recumbent (flat), <strong>Nappe</strong> (thrust sheet — Alps/Himalayas).</li>
        <li><strong>5 Faults:</strong> Normal (tensional), Reverse/Thrust (compressional), Tear/Strike-slip (San Andreas), <strong>Graben / Rift Valley</strong> (E. Africa, Rhine, Brahmaputra), <strong>Horst</strong> (Vosges, Black Forest).</li>
      </ul>
    </div>
    <div class="hand-sticky">
      <span class="hand-sticky-title">Cycle of Erosion!</span>
      <strong>Davis (USA):</strong> f(Structure, Process, Time) &rarr; <strong>Peneplain</strong><br/>
      <strong>Penck (Germany):</strong> Primarumpf &rarr; <strong>Endrumpf</strong><br/>
      <strong>L.C. King:</strong> Semi-arid <strong>Pediplains</strong>
    </div>
  </div>

  <h2 class="hand-sec">6.3 Weathering &amp; 6.4 Erosion Agents</h2>
  <p><strong>Weathering</strong> = in-situ breakdown (no transport); controlled mainly by <strong>climate</strong>; unaltered residue: <strong>Quartz</strong>. <strong>Chemical:</strong> Solution, Hydrolysis (clays), Hydration (+0.5%), <strong>Carbonation</strong> (caves/karst), Oxidation/Reduction (red soils). <strong>Mechanical:</strong> Unloading/Exfoliation, Temp changes, <strong>Frost wedging (+9% ice expansion)</strong>, Salt weathering (deserts), Abrasion. <strong>Biological:</strong> Roots, burrowing, <strong>Chelation</strong>.</p>

  <h2 class="hand-sec">6.6 Volcanic Landforms &amp; 6.7 Earthquakes</h2>
  [[visual:geo-volcano-intrusive]]
  <div class="hand-row">
    <div>
      <ul class="hand-list hand-check">
        <li><strong>Volcano Types:</strong> <strong>Shield</strong> (fluid basalt, Mauna Loa) · <strong>Cinder Cone</strong> (Paricutin) · <strong>Composite</strong> (explosive, Fuji, Pinatubo, Vesuvius) · <strong>Caldera</strong> (Yellowstone, Tambora) · <strong>Flood Basalt</strong> (Deccan Traps).</li>
        <li><strong>By Activity:</strong> Active (Kilauea, Etna, Stromboli) · Dormant (<em>most dangerous</em>: Vesuvius, Fujiyama) · Extinct (Kilimanjaro). <strong>Geyser:</strong> Old Faithful (~66 min). <strong>Fumarole:</strong> hot gas jets.</li>
      </ul>
    </div>
    <div>
      <ul class="hand-list">
        <li><strong>Richter Scale:</strong> <strong>Magnitude (0–10, log)</strong>; +1 unit = 10× motion, <strong>~31.6× energy</strong>. <strong>Mercalli Scale:</strong> <strong>Intensity (I–XII)</strong>.</li>
        <li><strong>Lines:</strong> <em>Isoseismal</em> (equal intensity) · <em>Homoseismal</em> (same arrival time).</li>
        <li><strong>3 Belts:</strong> <strong>Circum-Pacific / Ring of Fire</strong> (70% eq., 75% volcanoes) · <strong>Mid-Continental</strong> (20%) · <strong>Mid-Atlantic Ridge</strong> (10%, S-shaped).</li>
      </ul>
    </div>
  </div>

  <h2 class="hand-sec">6.8–6.12 Landforms by 5 Agents (Master Revision)</h2>
  [[visual:geo-landforms-matrix]]
  <table class="hand-table">
    <thead><tr><th>Agent</th><th>Erosional (Key Exam Terms)</th><th>Depositional (Key Exam Terms)</th></tr></thead>
    <tbody>
      <tr><td><strong>Rivers (Fluvial)</strong></td><td>V-valley, Gorge, Canyon (Colorado), Potholes, Meanders, Terraces</td><td>Alluvial fan, Flood plain, Natural levees, <strong>Oxbow lake</strong>, Delta</td></tr>
      <tr><td><strong>Groundwater (Karst)</strong></td><td>Lapies, Sinkhole, Doline, Uvala, Polje, Caves, Blind valley</td><td><strong>Stalactite (Ceiling)</strong>, <strong>Stalagmite (Ground)</strong>, Pillars</td></tr>
      <tr><td><strong>Glaciers</strong></td><td>Cirque, Tarn lake, <strong>Horn</strong> (Matterhorn), Arête, Hanging valley, U-valley, <strong>Fjord</strong></td><td>Moraines (lat/med/term/ground), <strong>Drumlins</strong>, <strong>Eskers</strong>, Kames</td></tr>
      <tr><td><strong>Wind (Aeolian)</strong></td><td>Mushroom rock, <strong>Zeugen</strong> (horiz.), <strong>Yardang</strong> (vert.), Inselberg (Uluru), Deflation hollow, Playa</td><td><strong>Barchans</strong> (crescent), <strong>Seifs</strong> (longitudinal), Loess (N. China), Erg</td></tr>
      <tr><td><strong>Waves (Coastal)</strong></td><td>Cliff, Wave-cut platform, <strong>Cave→Arch→Stack→Stump</strong>, Blowhole, Geo, Dalmatian coast</td><td>Beach, Sand bar, Spit, <strong>Tombolo</strong> (Ram Setu), <strong>Lagoon</strong> (Chilika)</td></tr>
    </tbody>
  </table>
</div>`,
  quiz: [
    pyq("SSC CGL · 2022 · Shift 2", "The Richter Scale measures which property of an earthquake?", ["Observed damage intensity (I–XII)", "Magnitude on a logarithmic scale (0–10)", "Arrival time difference", "Depth of the focus"], 1, "Richter measures magnitude (each +1 step ≈ 10× amplitude, ~31.6× energy); Mercalli measures intensity (I–XII)."),
    pyq("RRB NTPC · 2021 · Shift 1", "Which volcanic belt accounts for roughly 75% of the world's active volcanoes and 70% of earthquakes?", ["Mid-Atlantic Ridge", "Circum-Pacific Belt (Ring of Fire)", "Mid-Continental Belt", "East African Rift"], 1, "The Circum-Pacific Ring of Fire is Earth's most active seismic and volcanic zone."),
    pyq("SSC CHSL · 2022 · Shift 3", "Which intrusive igneous rock body cuts VERTICALLY across existing rock strata like a wall?", ["Sill", "Laccolith", "Dyke (Dike)", "Lopolith"], 2, "Dykes cut vertically across bedding planes; Sills lie horizontally parallel to strata."),
    pyq("SSC CGL · 2021 · Shift 1", "Mushroom rocks, Yardangs, and Barchans are landforms created primarily by:", ["Glaciers", "Running Water", "Wind (Aeolian)", "Groundwater"], 2, "Wind abrasion & deposition create mushroom rocks, yardangs, barchans, and seifs in deserts."),
    pyq("IB ACIO · 2023 · Shift 1", "Stalactites and Stalagmites are depositional landforms associated with:", ["Glacial topography", "Karst (limestone) topography", "Coastal lagoons", "River deltas"], 1, "Memory aid: Stalactite hangs from Ceiling ('c'); Stalagmite rises from Ground ('g')."),
    pyq("RRB NTPC · 2022 · Shift 1", "Which landform is created when an extreme meander loop of a river gets cut off from the main channel?", ["Delta", "Oxbow Lake", "Alluvial Fan", "Pothole"], 1, "Cut-off river meander loops form crescent-shaped Oxbow Lakes."),
    pyq("WBCS Prelims · 2022", "Cirque, Arête, Horn, Hanging Valley, and Fjord are erosional landforms of:", ["Rivers", "Glaciers", "Wind", "Waves"], 1, "Glaciers carve U-shaped valleys, cirques, horns (Matterhorn), arêtes, and drowned coastal fjords."),
    pyq("SSC MTS · 2023 · Shift 1", "A narrow ridge of sand connecting the mainland to an offshore island (e.g. Ram Setu) is called a:", ["Lagoon", "Tombolo", "Fjord", "Geo"], 1, "A Tombolo links a mainland coast to an island; Lagoons are trapped behind bars/spits (e.g. Chilika)."),
    pyq("SSC CPO · 2022 · Shift 2", "Who proposed the cycle of erosion leading to a low featureless plain called a 'Peneplain'?", ["Walther Penck", "William Morris Davis", "L.C. King", "Alfred Wegener"], 1, "W.M. Davis proposed Youth → Mature → Old → Peneplain (with Monadnocks)."),
    pyq("RRB Group D · 2022 · Shift 3", "Lines joining places that experience EQUAL seismic intensity on a map are called:", ["Isobars", "Isotherms", "Isoseismal lines", "Homoseismal lines"], 2, "Isoseismal = equal intensity; Homoseismal = same arrival time."),
    pyq("SSC CGL · 2020 · Shift 2", "Which chemical weathering process is primarily responsible for dissolving limestone to form caves?", ["Oxidation", "Carbonation", "Hydration", "Exfoliation"], 1, "Carbonic acid (CO₂ + H₂O) dissolves limestone/chalk via Carbonation."),
    pyq("UPSC Prelims · 2018", "Which intrusive igneous landform is saucer-shaped (concave upward)?", ["Batholith", "Laccolith", "Lopolith", "Sill"], 2, "Lopolith = saucer; Laccolith = dome/mushroom; Batholith = largest core body."),
    pyq("SSC CHSL · 2021 · Shift 1", "Water freezing inside rock cracks expands by roughly what percentage, driving frost wedging?", ["0.5%", "3%", "9%", "25%"], 2, "Water expands ~9% upon freezing, wedging cracks apart over freeze-thaw cycles."),
    prac("Which of these is a crescent-shaped sand dune transverse to the wind direction?", ["Seif", "Barchan", "Yardang", "Zeugen"], 1, "Barchans are crescent dunes; Seifs are longitudinal dunes parallel to wind."),
    prac("A recumbent fold torn from its roots and thrust far forward (common in Alps & Himalayas) is a:", ["Monocline", "Nappe", "Anticline", "Syncline"], 1, "Nappes are major thrust-faulted recumbent folds."),
    prac("Old Faithful (USA), erupting steam and superheated water every ~66 minutes, is a:", ["Fumarole", "Geyser", "Caldera", "Shield Volcano"], 1, "Geysers erupt superheated water/steam intermittently."),
    prac("Which coastal landform sequence correctly traces progressive wave erosion of a headland?", ["Stack → Arch → Cave → Stump", "Cave → Arch → Stack → Stump", "Stump → Cave → Arch → Stack", "Arch → Cave → Stump → Stack"], 1, "Wave erosion progresses: Cave → Arch → Stack → Stump."),
    prac("Smooth oval hills of unsorted glacial till whose long axis aligns with ice movement are called:", ["Eskers", "Drumlins", "Kames", "Tarn lakes"], 1, "Drumlins are oval till hills ('basket of eggs' topography); Eskers are winding meltwater ridges."),
  ],
  bnContent: {
    title: "ভূ-আকৃতিগত প্রক্রিয়া ও ভূমিরূপ",
    summary: "অন্তর্জাত ও বহির্জাত শক্তি, ভাঁজ ও চ্যুতি, আবহবিকার, ডেভিস/পেঙ্ক/কিং তত্ত্ব, আগ্নেয়গিরি, ভূমিকম্প এবং নদী, কার্স্ট, হিমবাহ, বায়ু ও সমুদ্রতরঙ্গের ভূমিরূপ।",
    contentHtml: `<div class="hand-sheet">
  <h2 class="hand-sec">6.1 শক্তি · 6.2 ভাঁজ/চ্যুতি · 6.3 আবহবিকার</h2>
  <ul class="hand-list hand-arrow">
    <li><strong>অন্তর্জাত:</strong> মহীভাবক (উল্লম্ব) ও গিরিজনি (আনুভূমিক)। <strong>বহির্জাত:</strong> আবহবিকার, ক্ষয়, সঞ্চয়।</li>
    <li><strong>ক্ষয়চক্র:</strong> ডেভিস → <strong>Peneplain</strong> (মোনাডনক); পেঙ্ক → Primarumpf → Endrumpf; কিং → Pediplain।</li>
    <li><strong>কার্বনেশন:</strong> চুনাপাথরে গুহা/কার্স্ট। <strong>তুষার বিদারণ:</strong> বরফ জমলে <strong>~9%</strong> আয়তন বাড়ে।</li>
  </ul>
  <h2 class="hand-sec">6.6 আগ্নেয়গিরি ও 6.7 ভূমিকম্প</h2>
  [[visual:geo-volcano-intrusive]]
  <ul class="hand-list hand-check">
    <li><strong>রিখটার স্কেল:</strong> মাত্রা (0–10, প্রতি ১ এককে ~31.6× শক্তি)। <strong>মার্কালি স্কেল:</strong> তীব্রতা (I–XII)।</li>
    <li><strong>রিং অব ফায়ার (প্রশান্ত বলয়):</strong> 70% ভূমিকম্প ও 75% আগ্নেয়গিরি।</li>
  </ul>
  <h2 class="hand-sec">6.8–6.12 ভূমিরূপের মাস্টার তালিকা</h2>
  [[visual:geo-landforms-matrix]]
</div>`,
    keyTakeaways: [
      "অন্তর্জাত শক্তি ভূমিরূপ গড়ে (মহীভাবক/গিরিজনি); বহির্জাত শক্তি ক্ষয় করে।",
      "ডেভিস: Peneplain; পেঙ্ক: Endrumpf; কিং: Pediplain।",
      "রিং অব ফায়ারে ~70% ভূমিকম্প ও ~75% আগ্নেয়গিরি। রিখটার = মাত্রা; মার্কালি = তীব্রতা।",
      "ব্যাথোলিথ সর্ববৃহৎ অন্তঃস্থ শিলা; সিল আনুভূমিক; ডাইক উল্লম্ব।",
      "স্ট্যালাকটাইট ছাদে ঝোলে; স্ট্যালাগমাইট মেঝে থেকে ওঠে। বার্খান = অর্ধচন্দ্রাকার বালিয়াড়ি।",
    ],
    quiz: [
      pyq("SSC CGL · 2022 · Shift 2", "রিখটার স্কেলে ভূমিকম্পের কী পরিমাপ করা হয়?", ["ক্ষয়ক্ষতির তীব্রতা", "মাত্রা (Magnitude, 0–10)", "সময়", "কেন্দ্রের গভীরতা"], 1, "রিখটার মাত্রা মাপে, মার্কালি তীব্রতা (I–XII)।"),
      pyq("RRB NTPC · 2021 · Shift 1", "বিশ্বের ~75% আগ্নেয়গিরি ও 70% ভূমিকম্প কোন বলয়ে?", ["মিড-আটলান্টিক", "প্রশান্ত বলয় (Ring of Fire)", "মধ্য-মহাদেশীয়", "আফ্রিকান গ্রস্ত"], 1, "Ring of Fire।"),
      pyq("SSC CHSL · 2022 · Shift 3", "কোন অন্তঃস্থ আগ্নেয় গঠনটি উল্লম্বভাবে শিলাস্তর ছেদ করে?", ["সিল", "ল্যাকোলিথ", "ডাইক", "লোপোলিথ"], 2, "ডাইক উল্লম্ব; সিল আনুভূমিক।"),
      pyq("SSC CGL · 2021 · Shift 1", "মশরুম রক, ইয়ারদাং ও বার্খান কীসের দ্বারা গঠিত?", ["হিমবাহ", "নদী", "বায়ু (Aeolian)", "ভূগর্ভস্থ জল"], 2, "বায়ুপ্রবাহ।"),
      pyq("IB ACIO · 2023 · Shift 1", "স্ট্যালাকটাইট ও স্ট্যালাগমাইট কোন ভূমিরূপে দেখা যায়?", ["হিমবাহ", "কার্স্ট (চুনাপাথর)", "উপকূলীয়", "ব-দ্বীপ"], 1, "কার্স্ট ভূমিরূপ।"),
      pyq("RRB NTPC · 2022 · Shift 1", "নদীর মিয়েন্ডার বিচ্ছিন্ন হয়ে কোন হ্রদ তৈরি হয়?", ["ব-দ্বীপ", "অশ্বক্ষুরাকৃতি হ্রদ (Oxbow)", "পলল পাখা", "পটহোল"], 1, "অশ্বক্ষুরাকৃতি হ্রদ।"),
      pyq("WBCS Prelims · 2022", "সার্ক, অ্যারেট, হর্ন ও ফিয়র্ড কোন শক্তির ক্ষয়জাত?", ["নদী", "হিমবাহ", "বায়ু", "তরঙ্গ"], 1, "হিমবাহ।"),
      pyq("SSC MTS · 2023 · Shift 1", "মূল ভূখণ্ডের সাথে দ্বীপকে যুক্তকারী বালুকাবেঁধ (যেমন রামসেতু):", ["লেগুন", "টম্বোলো", "ফিয়র্ড", "জিও"], 1, "টম্বোলো।"),
      pyq("SSC CPO · 2022 · Shift 2", "‘Peneplain’ ধারণার প্রবক্তা কে?", ["পেঙ্ক", "উইলিয়াম মরিস ডেভিস", "এল.সি. কিং", "ওয়েগনার"], 1, "ডব্লিউ.এম. ডেভিস।"),
      pyq("RRB Group D · 2022 · Shift 3", "সমান ভূমিকম্প তীব্রতার স্থান যুক্তকারী রেখা:", ["সমচাপ", "সমোষ্ণ", "আইসোসেইসমাল", "হোমোসেইসমাল"], 2, "আইসোসেইসমাল রেখা।"),
      pyq("SSC CGL · 2020 · Shift 2", "চুনাপাথর গলে গুহা সৃষ্টির প্রধান রাসায়নিক প্রক্রিয়া:", ["জারণ", "কার্বনেশন", "জলযোজন", "এক্সফোলিয়েশন"], 1, "কার্বনেশন।"),
      pyq("UPSC Prelims · 2018", "পিরিচ আকৃতির অন্তঃস্থ আগ্নেয় গঠন কোনটি?", ["ব্যাথোলিথ", "ল্যাকোলিথ", "লোপোলিথ", "সিল"], 2, "লোপোলিথ।"),
      pyq("SSC CHSL · 2021 · Shift 1", "জল বরফে পরিণত হলে আয়তন আনুমানিক কত % বাড়ে?", ["0.5%", "3%", "9%", "25%"], 2, "~9%।"),
      prac("বায়ুপ্রবাহের সাথে আড়াআড়ি অর্ধচন্দ্রাকার বালিয়াড়ি:", ["সিফ", "বার্খান", "ইয়ারদাং", "জুগেন"], 1, "বার্খান।"),
      prac("শায়িত ভাঁজ মূল থেকে ছিঁড়ে এগিয়ে গেলে তাকে বলে:", ["মনোক্লাইন", "ন্যাপ (Nappe)", "অ্যান্টিক্লাইন", "সিনক্লাইন"], 1, "ন্যাপ (Nappe)।"),
      prac("Old Faithful (USA) কীসের উদাহরণ?", ["ফিউমারোল", "গিজার", "ক্যালডেরা", "শিল্ড"], 1, "গিজার।"),
      prac("উপকূলীয় ক্ষয়ের সঠিক ক্রম:", ["স্ট্যাক → খিলান → গুহা", "গুহা → খিলান → স্ট্যাক → স্ট্যাম্প", "স্ট্যাম্প → গুহা", "খিলান → গুহা"], 1, "Cave → Arch → Stack → Stump।"),
      prac("হিমবাহের টিলা যা উল্টানো নৌকার মতো দেখায়:", ["এসকার", "ড্রামলিন", "কেম", "টার্ন"], 1, "ড্রামলিন।"),
    ],
  },
};

export const CH8 = {
  id: "ch-physgeo-08",
  moduleId: "mod-geography",
  slug: "oceanography",
  chapterNumber: 8,
  title: "Oceanography",
  summary:
    "Ocean shares & deepest trenches (Mariana 10,935 m), Gulf/Bay/Bight/Sea angles, ocean floor relief, temperature & salinity (35.2‰, Dead Sea 337‰, Red Sea 40–43‰), Pacific/Atlantic/Indian Ocean currents & desert links, El Niño/La Niña/ENSO, tides, and coral reefs & bleaching.",
  readTimeMinutes: 15,
  sortOrder: 80,
  keyTakeaways: [
    "Oceans cover 71% of Earth (Pacific 35.4% | Atlantic 18.4% | Indian 14.5% | Arctic 3%). Deepest points: Mariana Trench (Pacific, ~10,935 m), Puerto Rico (Atlantic, 8,650 m), Java/Sunda (Indian, 7,720 m).",
    "Average ocean salinity = 35.2‰ (Isohalines). Highest open sea: Red Sea (40–43‰). Saltiest water bodies: Dead Sea (337‰), Lake Van (330‰), Great Salt Lake (320‰).",
    "Gulf Stream = strongest ocean current (Atlantic). Indian Ocean = ONLY ocean with seasonal current reversal (SW & NE Monsoon drifts). Cold currents on west coasts create deserts (Atacama, Namib/Kalahari, Mojave).",
    "El Niño warms E. Pacific → poor Indian monsoon & Peru floods. La Niña strengthens trade winds → enhanced Indian monsoon. Monitored via Darwin–Tahiti pressure difference (ENSO).",
    "Coral reefs ('Rainforests of the Sea') need 23°–29°C, <60 m clear water. Largest = Great Barrier Reef (2,600 km, Australia). Bleaching = loss of symbiotic zooxanthellae algae from warming.",
  ],
  contentHtml: `<div class="hand-sheet">
  <div class="hand-row">
    <div>
      <h2 class="hand-sec">8.1 Basic Ocean Facts &amp; Deepest Trenches</h2>
      <ul class="hand-list hand-arrow">
        <li><strong>Coverage:</strong> <strong>71%</strong> of Earth (avg depth <strong>4.3 km</strong>). Share: <strong>Pacific 35.4% | Atlantic 18.4% | Indian 14.5% | Arctic 3%</strong>.</li>
        <li><strong>Hemispheres:</strong> N. = &lsquo;Continental&rsquo; (40% land / 60% ocean) · S. = &lsquo;Oceanic&rsquo; (81% ocean).</li>
        <li><strong>Major Salts:</strong> <strong>Chloride &rarr; Sodium &rarr; Sulphate &rarr; Magnesium</strong>.</li>
        <li><strong>Opening Angle:</strong> Gulf (~45°) · Bay (~90°) · Bight (~135°) · Sea (&ge;180°).</li>
      </ul>
    </div>
    <div class="hand-sticky">
      <span class="hand-sticky-title">Deepest Points!</span>
      <strong>Pacific:</strong> Mariana / Challenger Deep (~10,935 m)<br/>
      <strong>Atlantic:</strong> Puerto Rico Trench (8,650 m)<br/>
      <strong>Indian:</strong> Java / Sunda Trench (7,720 m)<br/>
      <strong>Arctic:</strong> Eurasia Basin (5,450 m)
    </div>
  </div>

  <h2 class="hand-sec">8.2 Ocean Floor Relief</h2>
  [[visual:geo-ocean-floor-profile]]
  <p><strong>Continental Shelf (0–200 m, 1°–3°):</strong> Best fishing grounds (<em>Grand Bank, Dogger Bank</em>). <strong>Slope (200–2,000 m):</strong> submarine canyons. <strong>Rise (2,000–4,000 m).</strong> <strong>Abyssal Plain (&gt;4,000 m):</strong> flattest on Earth. <strong>Seamount (&gt;1,000 m volcanic)</strong> vs <strong>Guyot (flat-topped, submerged)</strong>. <strong>Trenches (6–11 km):</strong> Pacific 32, Atlantic 19, Indian 6.</p>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">8.3 Temperature &amp; 8.4 Salinity</h2>
      <ul class="hand-list hand-check">
        <li><strong>Mean Ocean Temp:</strong> <strong>17.4°C</strong> (Pacific 19.1°C, Indian 17.0°C, Atlantic 16.9°C). Freezing point: <strong>-1.872°C</strong>. Driven vertically by <em>Thermohaline circulation</em>.</li>
        <li><strong>Avg Salinity:</strong> <strong>35.2‰</strong> (<em>Salinometer</em>; lines = <strong>Isohalines</strong>). Highest in <strong>Sub-tropical belt</strong> (high evap, low rain); lower at Equator &amp; poles.</li>
        <li><strong>Saltiest:</strong> <strong>Dead Sea (337‰)</strong> · Lake Van (330‰) · Great Salt Lake (320‰) · Mediterranean (37–39‰) · <strong>Red Sea (40–43‰, saltiest open sea)</strong>.</li>
      </ul>
    </div>
    <div class="hand-oval-blue">
      <strong>8.7 El Niño, La Niña &amp; ENSO</strong>
      <b>El Niño (&ldquo;The Boy&rdquo;):</b> Warms E. Pacific (weak Humboldt) &rarr; Peru floods, <strong>poor Indian monsoon</strong>!<br/>
      <b>La Niña (&ldquo;The Girl&rdquo;):</b> Cooler E. Pacific &rarr; <strong>enhanced Indian monsoon</strong>, strong Atlantic cyclones.<br/>
      <b>ENSO:</b> Darwin–Tahiti pressure oscillation (2–7 yr cycle).
    </div>
  </div>

  <h2 class="hand-sec">8.5–8.6 Ocean Currents &amp; Desert Link</h2>
  [[visual:geo-ocean-currents-summary]]
  <table class="hand-table">
    <thead><tr><th>Ocean</th><th>Warm Currents</th><th>Cold Currents</th></tr></thead>
    <tbody>
      <tr><td><strong>Pacific</strong></td><td>Kuroshio (Japan), Tsushima, East Australian, N/S Equatorial</td><td>Oyashio (Bering &rarr; fishing w/ Kuroshio), <strong>California</strong> (Mojave), <strong>Humboldt/Peruvian</strong> (Atacama)</td></tr>
      <tr><td><strong>Atlantic</strong></td><td><strong>Gulf Stream (strongest!)</strong>, N. Atlantic Drift (ice-free Scandinavia), Florida, Cayenne, Brazilian</td><td>Labrador, <strong>Canaries</strong> (Sahara), <strong>Benguela</strong> (Namib/Kalahari), Falkland</td></tr>
      <tr><td><strong>Indian (Seasonal!)</strong></td><td>Agulhas / Mozambique / Madagascar, SW Monsoon Drift (summer)</td><td>West Australian, NE Monsoon Drift (winter) · <em>ONLY ocean reversing seasonally!</em></td></tr>
    </tbody>
  </table>
  <p><strong>Sargasso Sea:</strong> calm seaweed-rich zone inside N. Atlantic gyre. <strong>Tides:</strong> Spring (Syzygy, +20%), Neap (90°, -20%), Gulf of Khambhat (11 m — India tidal energy).</p>

  <h2 class="hand-sec">8.9 Coral Reefs &amp; Bleaching</h2>
  <ul class="hand-list hand-check">
    <li>CaCO₃ skeletons of coral polyps in symbiosis with <strong>zooxanthellae algae</strong> (&ldquo;Rainforests of the Sea&rdquo;; 23°–29°C, clear shallow water &lt;60 m).</li>
    <li><strong>3 Types:</strong> <strong>Fringing</strong> (Gulf of Mannar, Hawaii) · <strong>Barrier</strong> (<strong>Great Barrier Reef, 2,600 km, Australia</strong>) · <strong>Atoll</strong> (ring around lagoon: <strong>Lakshadweep, Maldives, Fiji</strong>).</li>
    <li><strong>India Reefs:</strong> Gulf of Kachchh, Lakshadweep, Gulf of Mannar, Andaman &amp; Nicobar. <strong>Coral Bleaching:</strong> loss of zooxanthellae due to warming seas (+1–2°C).</li>
  </ul>
</div>`,
  quiz: [
    pyq("SSC CGL · 2022 · Shift 1", "Challenger Deep in the Mariana Trench (~10,935 m), the deepest point on Earth, is in which ocean?", ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"], 2, "The Mariana Trench lies in the western Pacific Ocean."),
    pyq("RRB NTPC · 2021 · Shift 2", "Which is the ONLY ocean where surface currents completely reverse direction seasonally?", ["Pacific Ocean", "Atlantic Ocean", "Indian Ocean", "Southern Ocean"], 2, "The North Indian Ocean reverses between the SW Monsoon Drift (summer) and NE Monsoon Drift (winter)."),
    pyq("SSC CHSL · 2023 · Shift 2", "Which is the STRONGEST warm ocean current in the Atlantic Ocean?", ["Canaries Current", "Benguela Current", "Gulf Stream", "Labrador Current"], 2, "The Gulf Stream is the strongest current; its extension (North Atlantic Drift) keeps Scandinavian ports ice-free."),
    pyq("SSC CGL · 2021 · Shift 3", "The Atacama Desert on the west coast of South America is linked to which cold ocean current?", ["Benguela Current", "California Current", "Humboldt (Peruvian) Current", "Canaries Current"], 2, "The cold Humboldt/Peruvian Current suppresses evaporation along coastal Chile/Peru."),
    pyq("IB ACIO · 2024 · Shift 2", "Which open sea has the HIGHEST salinity in the world (40–43‰)?", ["Baltic Sea", "Red Sea", "Arabian Sea", "South China Sea"], 1, "The Red Sea is the saltiest open sea (40–43‰); Dead Sea (337‰) is an enclosed lake/sea."),
    pyq("RRB NTPC · 2022 · Shift 1", "What is the approximate average salinity of Earth's oceans?", ["15.5‰", "25.0‰", "35.2‰", "48.0‰"], 2, "Average ocean salinity is 35.2‰, mapped using Isohalines."),
    pyq("WBCS Prelims · 2021", "What is the typical impact of an El Niño event on the Indian monsoon?", ["Exceptionally strong monsoon", "Weak / poor monsoon & drought risk", "No change", "Constant snow in Delhi"], 1, "El Niño warms the eastern Pacific and suppresses normal monsoon circulation over India."),
    pyq("SSC CPO · 2022 · Shift 3", "The Great Barrier Reef (~2,600 km long) is located off the coast of:", ["Indonesia", "Queensland, Australia", "Maldives", "Florida, USA"], 1, "The world's largest coral reef system lies off Queensland, Australia."),
    pyq("SSC MTS · 2023 · Shift 2", "Which calm, current-free sea sits inside the North Atlantic subtropical gyre?", ["Red Sea", "Black Sea", "Sargasso Sea", "Bering Sea"], 2, "The Sargasso Sea is uniquely bounded by ocean currents rather than land."),
    pyq("RRB Group D · 2022 · Shift 1", "Coral bleaching occurs primarily when coral polyps expel which symbiotic algae due to warming waters?", ["Spirogyra", "Zooxanthellae", "Diatoms", "Chlorella"], 1, "Even a 1–2°C sea surface warming triggers expulsion of zooxanthellae algae."),
    pyq("SSC CGL · 2020 · Shift 1", "The meeting of the warm Kuroshio Current and cold Oyashio Current creates rich fishing grounds near:", ["Newfoundland", "Honshu, Japan", "Peru", "South Africa"], 1, "Kuroshio + Oyashio meet off Japan; Gulf Stream + Labrador meet off Newfoundland (Grand Bank)."),
    pyq("UPSC Prelims · 2021", "Lakshadweep Islands and the Maldives are classic examples of which coral reef type?", ["Fringing Reef", "Barrier Reef", "Atoll", "Guyot"], 2, "Atolls are ring-shaped reefs enclosing a central lagoon formed on sunken volcanic islands."),
    pyq("SSC CHSL · 2021 · Shift 3", "Which is the deepest trench in the Indian Ocean (~7,720 m)?", ["Puerto Rico Trench", "Java / Sunda Trench", "Mariana Trench", "Tonga Trench"], 1, "Java/Sunda Trench (7,720 m) is the deepest point of the Indian Ocean."),
    prac("Which flat-topped submerged seamount has been eroded by wave action and capped with coral in the tropics?", ["Atoll", "Guyot", "Continental Rise", "Fjord"], 1, "Guyots are flat-topped submarine mountains >200 m below sea level."),
    prac("In India, which gulf has a high tidal range (~11 m) suited for tidal energy generation?", ["Gulf of Mannar", "Gulf of Khambhat (Cambay)", "Gulf of Kachchh", "Palk Bay"], 1, "Gulf of Khambhat (Cambay) has ~11 m tidal range."),
    prac("Which water body has an enclosed salinity of ~337‰ between Israel and Jordan?", ["Lake Van", "Dead Sea", "Great Salt Lake", "Caspian Sea"], 1, "Dead Sea (337‰) > Lake Van (330‰) > Great Salt Lake (320‰)."),
    prac("The Southern Hemisphere is called the 'Oceanic Hemisphere' because roughly what % is covered by water?", ["50%", "60%", "71%", "81%"], 3, "N. Hemisphere = 60% ocean; S. Hemisphere = 81% ocean."),
    prac("Which major cold current flows northward along SW Africa, contributing to the Namib and Kalahari deserts?", ["Agulhas Current", "Benguela Current", "Falkland Current", "Canaries Current"], 1, "Benguela Cold Current cools SW Africa and inhibits rainfall."),
  ],
  bnContent: {
    title: "সমুদ্রবিজ্ঞান (Oceanography)",
    summary: "মহাসাগরের আয়তন ও গভীরতম খাত, সমুদ্রতলের ভূ-প্রকৃতি, উষ্ণতা ও লবণাক্ততা, সমুদ্রস্রোত ও মরুভূমি, এল নিনো/লা নিনা/ENSO, জোয়ার এবং প্রবাল প্রাচীর।",
    contentHtml: `<div class="hand-sheet">
  <h2 class="hand-sec">8.1 মৌলিক তথ্য ও গভীরতম খাত</h2>
  <ul class="hand-list hand-arrow">
    <li><strong>বিস্তার:</strong> পৃথিবীর <strong>71%</strong> (প্রশান্ত 35.4% | আটলান্টিক 18.4% | ভারত 14.5% | আর্কটিক 3%)।</li>
    <li><strong>গভীরতম খাত:</strong> প্রশান্ত = <strong>মারিয়ানা (~10,935 m)</strong> · আটলান্টিক = পুয়ের্তো রিকো (8,650 m) · ভারত = জাভা/সুন্ডা (7,720 m)।</li>
  </ul>
  <h2 class="hand-sec">8.2 সমুদ্রতল ও 8.4 লবণাক্ততা</h2>
  [[visual:geo-ocean-floor-profile]]
  <ul class="hand-list hand-check">
    <li><strong>গড় লবণাক্ততা:</strong> <strong>35.2‰</strong> (Isohalines)। সর্বোচ্চ উন্মুক্ত সাগর: <strong>লোহিত সাগর (40–43‰)</strong>। বদ্ধ হ্রদ: <strong>মৃত সাগর (337‰)</strong> &gt; লেক ভ্যান (330‰)।</li>
    <li><strong>এল নিনো:</strong> পূর্ব প্রশান্ত উষ্ণ → ভারতে <strong>দুর্বল মৌসুমি বায়ু</strong>। <strong>লা নিনা:</strong> ভারতে <strong>প্রবল বৃষ্টিপাত</strong>।</li>
  </ul>
  <h2 class="hand-sec">8.6 সমুদ্রস্রোত ও 8.9 প্রবাল প্রাচীর</h2>
  [[visual:geo-ocean-currents-summary]]
  <ul class="hand-list">
    <li><strong>গালফ স্ট্রিম:</strong> আটলান্টিকের সবচেয়ে শক্তিশালী উষ্ণ স্রোত। <strong>ভারত মহাসাগর:</strong> একমাত্র মহাসাগর যেখানে ঋতুভেদে স্রোতের দিক বদলায়।</li>
    <li><strong>প্রবাল ব্লিচিং:</strong> সমুদ্র উষ্ণ হলে <strong>zooxanthellae শৈবাল</strong> হারিয়ে যাওয়া। বৃহত্তম: <strong>গ্রেট ব্যারিয়ার রিফ (2,600 km)</strong>।</li>
  </ul>
</div>`,
    keyTakeaways: [
      "মহাসাগর পৃথিবীর 71% জুড়ে। গভীরতম খাত: মারিয়ানা (প্রশান্ত, ~10,935 m)।",
      "গড় লবণাক্ততা 35.2‰। সর্বোচ্চ উন্মুক্ত সাগর: লোহিত সাগর (40–43‰)। বদ্ধ: মৃত সাগর (337‰)।",
      "গালফ স্ট্রিম শক্তিশালী উষ্ণ স্রোত। ভারত মহাসাগরই একমাত্র ঋতুভিত্তিক দিক পরিবর্তনকারী মহাসাগর।",
      "এল নিনো → ভারতে দুর্বল বর্ষা; লা নিনা → শক্তিশালী বর্ষা।",
      "বৃহত্তম প্রবাল প্রাচীর: গ্রেট ব্যারিয়ার রিফ (অস্ট্রেলিয়া)। লাক্ষাদ্বীপ = অ্যাটল।",
    ],
    quiz: [
      pyq("SSC CGL · 2022 · Shift 1", "মারিয়ানা খাতের চ্যালেঞ্জার ডিপ (~10,935 m) কোন মহাসাগরে?", ["আটলান্টিক", "ভারত", "প্রশান্ত মহাসাগর", "আর্কটিক"], 2, "প্রশান্ত মহাসাগর।"),
      pyq("RRB NTPC · 2021 · Shift 2", "একমাত্র কোন মহাসাগরে ঋতুভেদে স্রোতের দিক পরিবর্তিত হয়?", ["প্রশান্ত", "আটলান্টিক", "ভারত মহাসাগর", "দক্ষিণ"], 2, "ভারত মহাসাগর।"),
      pyq("SSC CHSL · 2023 · Shift 2", "আটলান্টিকের সবচেয়ে শক্তিশালী উষ্ণ স্রোত কোনটি?", ["ক্যানারি", "বেঙ্গুয়েলা", "গালফ স্ট্রিম", "ল্যাব্রাডর"], 2, "গালফ স্ট্রিম।"),
      pyq("SSC CGL · 2021 · Shift 3", "আটাকামা মরুভূমি কোন শীতল স্রোতের সাথে সম্পর্কিত?", ["বেঙ্গুয়েলা", "ক্যালিফোর্নিয়া", "হামবোল্ট / পেরু স্রোত", "ক্যানারি"], 2, "হামবোল্ট স্রোত।"),
      pyq("IB ACIO · 2024 · Shift 2", "সর্বোচ্চ লবণাক্ত উন্মুক্ত সাগর কোনটি (40–43‰)?", ["বাল্টিক", "লোহিত সাগর", "আরব সাগর", "চীন সাগর"], 1, "লোহিত সাগর।"),
      pyq("RRB NTPC · 2022 · Shift 1", "মহাসাগরের গড় লবণাক্ততা কত?", ["15.5‰", "25.0‰", "35.2‰", "48.0‰"], 2, "35.2‰।"),
      pyq("WBCS Prelims · 2021", "এল নিনোর ফলে ভারতের বর্ষায় কী প্রভাব পড়ে?", ["প্রবল বৃষ্টি", "দুর্বল বর্ষা ও খরার ঝুঁকি", "কোনো পরিবর্তন নেই", "তুষারপাত"], 1, "দুর্বল বর্ষা।"),
      pyq("SSC CPO · 2022 · Shift 3", "গ্রেট ব্যারিয়ার রিফ (~2,600 km) কোথায় অবস্থিত?", ["ইন্দোনেশিয়া", "কুইন্সল্যান্ড, অস্ট্রেলিয়া", "মালদ্বীপ", "ফ্লোরিডা"], 1, "অস্ট্রেলিয়া।"),
      pyq("SSC MTS · 2023 · Shift 2", "উত্তর আটলান্টিকের শান্ত, স্রোতহীন সাগর কোনটি?", ["লোহিত", "কৃষ্ণ", "সারগাসো সাগর", "বেরিং"], 2, "সারগাসো সাগর।"),
      pyq("RRB Group D · 2022 · Shift 1", "কোন শৈবাল নষ্ট হলে প্রবাল ব্লিচিং হয়?", ["স্পাইরোগাইরা", "জুঅ্যাক্সান্থেলি (Zooxanthellae)", "ডায়াটম", "ক্লোরেল্লা"], 1, "Zooxanthellae।"),
      pyq("SSC CGL · 2020 · Shift 1", "কুরোশিও ও ওয়াশিও স্রোতের মিলনস্থলে শ্রেষ্ঠ মৎস্যক্ষেত্র:", ["নিউফাউন্ডল্যান্ড", "হনশু, জাপান", "পেরু", "দক্ষিণ আফ্রিকা"], 1, "জাপান উপকূল।"),
      pyq("UPSC Prelims · 2021", "লাক্ষাদ্বীপ ও মালদ্বীপ কোন ধরনের প্রবাল প্রাচীর?", ["প্রান্তীয়", "প্রতিবন্ধক", "অ্যাটল (Atoll)", "গায়োট"], 2, "অ্যাটল।"),
      pyq("SSC CHSL · 2021 · Shift 3", "ভারত মহাসাগরের গভীরতম খাত কোনটি?", ["পুয়ের্তো রিকো", "জাভা / সুন্ডা খাত", "মারিয়ানা", "টোঙ্গা"], 1, "জাভা/সুন্ডা খাত (7,720 m)।"),
      prac("সমুদ্রতলে চ্যাপ্টা মাথার ডুবন্ত আগ্নেয় পর্বত:", ["অ্যাটল", "গায়োট (Guyot)", "রাইজ", "ফিয়র্ড"], 1, "গায়োট।"),
      prac("ভারতে কোন উপসাগরে ~11 m উচ্চ জোয়ার দেখা যায়?", ["মান্নার", "খাম্বাত (Cambay)", "কচ্ছ", "পক"], 1, "খাম্বাত উপসাগর।"),
      prac("ইসরায়েল ও জর্ডানের মাঝে 337‰ লবণাক্ত জলাশয়:", ["ভ্যান", "মৃত সাগর (Dead Sea)", "গ্রেট সল্ট", "কাস্পিয়ান"], 1, "মৃত সাগর।"),
      prac("দক্ষিণ গোলার্ধের কত % জলভাগ?", ["50%", "60%", "71%", "81%"], 3, "81%।"),
      prac("দক্ষিণ-পশ্চিম আফ্রিকার কালাহারি মরুভূমি তৈরিকারী শীতল স্রোত:", ["আগুলহাস", "বেঙ্গুয়েলা", "ফকল্যান্ড", "ক্যানারি"], 1, "বেঙ্গুয়েলা স্রোত।"),
    ],
  },
};

export const CH7_QUIZ_EN = [
  pyq("SSC CGL · 2022 · Shift 2", "Arrange the first four gases of dry air in decreasing order of their percentage by volume in Earth's atmosphere:", ["Nitrogen > Oxygen > Carbon Dioxide > Argon", "Nitrogen > Oxygen > Argon > Carbon Dioxide", "Nitrogen > Argon > Oxygen > Carbon Dioxide", "Oxygen > Nitrogen > Argon > Carbon Dioxide"], 1, "Dry air consists of Nitrogen (78.084%), Oxygen (20.946%), Argon (0.934%), and CO₂ (~0.042%)."),
  pyq("RRB NTPC · 2021 · Shift 1", "Without the natural Greenhouse Effect, Earth's average surface temperature would be approximately:", ["+5°C instead of +15°C", "-18°C instead of +15°C", "0°C instead of +25°C", "-40°C instead of +15°C"], 1, "Greenhouse gases maintain +15°C instead of a frozen -18°C."),
  pyq("SSC CHSL · 2022 · Shift 1", "Which atmospheric layer records the lowest temperature (-90°C to -100°C) and burns up meteors?", ["Stratosphere", "Troposphere", "Mesosphere", "Thermosphere"], 2, "The Mesosphere (50–80 km) is the coldest layer; meteors burn up here."),
  pyq("SSC CGL · 2021 · Shift 2", "Why does temperature increase with altitude inside the Stratosphere (13–50 km)?", ["Friction from jets", "Absorption of UV radiation by the Ozone layer", "Radio wave reflection", "Latent heat from cumulonimbus"], 1, "Ozone (15–35 km) absorbs solar UV radiation, warming the Stratosphere."),
  pyq("RRB NTPC · 2020 · Shift 2", "Which statement about the Tropopause is accurate?", ["Higher over Poles (~18 km)", "Higher over Equator (~18 km) than Poles (~8 km)", "Contains Aurora Borealis", "Constant 50 km height"], 1, "Strong equatorial convection raises the Tropopause to ~18 km (~8 km at Poles)."),
  pyq("IB ACIO · 2024 · Shift 1", "In Earth's Heat Budget (100 units), Earth's planetary Albedo accounts for how many reflected units?", ["14 units", "35 units", "51 units", "65 units"], 1, "35 units reflected (27 clouds + 6 scattering + 2 snow/ice); 65 absorbed."),
  pyq("SSC MTS · 2023 · Shift 2", "Which surface has the HIGHEST albedo (solar reflectivity)?", ["Deep tropical ocean", "Dense rainforest", "Freshly fallen snow", "Dry desert sand"], 2, "Fresh snow reflects 80–90% of incoming sunlight."),
  pyq("WBCS Prelims · 2022", "Which two global pressure belts are thermally induced?", ["Sub-Tropical High & Sub-Polar Low", "Equatorial Low & Polar High", "Equatorial Low & Sub-Tropical High", "Sub-Polar Low & Polar High"], 1, "Equatorial Low and Polar Highs are thermal; the others are dynamic."),
  pyq("SSC CPO · 2022 · Shift 2", "'Roaring Forties', 'Furious Fifties', and 'Screaming Sixties' are nicknames for which winds in the Southern Hemisphere?", ["SE Trade Winds", "Polar Easterlies", "Westerlies", "Jet Streams"], 2, "Unobstructed ocean between 40°S–60°S accelerates the Westerlies."),
  pyq("RRB Group D · 2022 · Shift 1", "Match the local wind with its correct thermal nature and region:", ["Mistral — Warm dry wind across Rockies", "Chinook — Warm 'snow-eater' wind on eastern Rockies", "Harmattan — Cold polar wind over Siberia", "Foehn — Cold Adriatic wind"], 1, "Chinook is a warm, dry wind descending the eastern Rockies."),
  pyq("UPSC Prelims · 2019", "Which upper-air Jet Stream steers winter Western Disturbances into NW India?", ["Tropical Easterly Jet (TEJ)", "Sub-Tropical Westerly Jet (STJ)", "Somali Jet", "Polar Night Jet"], 1, "The southern branch of the STJ brings Western Disturbances from the Mediterranean."),
  pyq("SSC CGL · 2023 · Shift 1", "Which cloud gives continuous steady rain, and which creates a halo around the Sun/Moon?", ["Cumulus & Stratocumulus", "Nimbostratus & Cirrostratus", "Cirrus & Altocumulus", "Stratus & Cumulonimbus"], 1, "Nimbostratus = steady rain; Cirrostratus = Sun/Moon halo."),
  pyq("RRB NTPC · 2022 · Shift 3", "Why do Tropical Cyclones NEVER form directly over the Equator (0°–5°)?", ["Sea temp below 27°C", "Coriolis force is zero at the Equator", "Constant anticyclones", "Polar fronts block uplift"], 1, "Zero Coriolis force at the Equator prevents cyclonic spin."),
  prac("Which pair correctly matches a regional tropical cyclone name with its ocean basin?", ["Typhoon — NW Australia", "Willy-Willy — China Sea", "Hurricane — N. Atlantic & Caribbean", "Baguio — Bay of Bengal"], 2, "Hurricane (Atlantic), Typhoon (China Sea), Cyclone (Indian Ocean), Willy-Willy (Australia), Baguio (Philippines)."),
  prac("In the Northern Hemisphere, surface wind circulation inside an Anticyclone is:", ["Anti-clockwise, Low P", "Clockwise, High P, subsiding air", "Clockwise, Low P", "Anti-clockwise, High P"], 1, "Anticyclones bring clear, calm, dry weather."),
  prac("Which composition-based atmospheric layer extends from 88 km to ~10,000 km with gases stratified by molecular mass?", ["Homosphere", "Heterosphere", "Stratosphere", "Tropopause"], 1, "Heterosphere (88–10,000 km) stratifies N₂/O₂ → O atoms → He → H."),
  prac("Inside which atmospheric layers does temperature INCREASE with height (Temperature Inversion)?", ["Troposphere & Mesosphere", "Stratosphere & Thermosphere", "Mesosphere & Exosphere", "Tropopause & Mesopause"], 1, "Stratosphere (UV absorbed by ozone) and Thermosphere show temperature inversion."),
  prac("What is the highest air temperature ever reliably recorded on Earth (Death Valley, USA, 1913)?", ["51.2°C", "54.0°C", "56.7°C", "60.5°C"], 2, "Death Valley (USA) recorded 56.7°C in 1913 (Al-Aziziya record cancelled by WMO in 2012)."),
];

export const CH7_QUIZ_BN = [
  pyq("SSC CGL · 2022 · Shift 2", "আয়তনের শতাংশ অনুসারে শুষ্ক বায়ুর প্রথম চারটি গ্যাস বড় থেকে ছোট ক্রমে:", ["N₂ > O₂ > CO₂ > Ar", "N₂ > O₂ > Ar > CO₂", "N₂ > Ar > O₂ > CO₂", "O₂ > N₂ > Ar > CO₂"], 1, "N₂ (78.084%) > O₂ (20.946%) > Ar (0.934%) > CO₂ (~0.042%)।"),
  pyq("RRB NTPC · 2021 · Shift 1", "গ্রিনহাউস প্রভাব না থাকলে পৃথিবীর গড় তাপমাত্রা হতো:", ["+5°C", "-18°C", "0°C", "-40°C"], 1, "+15°C-এর বদলে -18°C হতো।"),
  pyq("SSC CHSL · 2022 · Shift 1", "কোন স্তর শীতলতম (-90°C থেকে -100°C) এবং উল্কাপিণ্ড পুড়ে ছাই হয়?", ["স্ট্র্যাটোস্ফিয়ার", "ট্রপোস্ফিয়ার", "মেসোস্ফিয়ার", "থার্মোস্ফিয়ার"], 2, "মেসোস্ফিয়ার (50–80 km)।"),
  pyq("SSC CGL · 2021 · Shift 2", "স্ট্র্যাটোস্ফিয়ারে উচ্চতার সাথে তাপমাত্রা বাড়ে কেন?", ["জেটের ঘর্ষণে", "ওজোন স্তর UV রশ্মি শোষণ করায়", "রেডিও তরঙ্গে", "লীনতাপে"], 1, "ওজোন (15–35 km) UV শোষণ করে।"),
  pyq("RRB NTPC · 2020 · Shift 2", "ট্রপোপজ সম্পর্কে কোন তথ্যটি সঠিক?", ["মেরুতে উঁচু (~18 km)", "নিরক্ষরেখায় উঁচু (~18 km), মেরুতে (~8 km)", "অরোরা দেখা যায়", "সর্বত্র 50 km"], 1, "নিরক্ষরেখায় ~18 km।"),
  pyq("IB ACIO · 2024 · Shift 1", "হিট বাজেটে (100 একক) অ্যালবেডো হিসাবে কত একক প্রতিফলিত হয়?", ["14 একক", "35 একক", "51 একক", "65 একক"], 1, "35 একক প্রতিফলিত (27+6+2)।"),
  pyq("SSC MTS · 2023 · Shift 2", "কোন পৃষ্ঠের অ্যালবেডো সর্বাধিক?", ["গভীর সমুদ্র", "বনভূমি", "তাজা তুষার", "মরুভূমি"], 2, "তাজা তুষার (80–90%)।"),
  pyq("WBCS Prelims · 2022", "কোন দুটি চাপ বলয় তাপীয় কারণে সৃষ্টি?", ["উপক্রান্তীয় ও উপমেরু", "নিরক্ষীয় নিম্নচাপ ও মেরু উচ্চচাপ", "নিরক্ষীয় ও উপক্রান্তীয়", "উপমেরু ও মেরু"], 1, "নিরক্ষীয় নিম্নচাপ ও মেরু উচ্চচাপ।"),
  pyq("SSC CPO · 2022 · Shift 2", "‘গর্জনশীল চল্লিশা’, ‘ক্রুদ্ধ পঞ্চাশা’ ও ‘তীক্ষ্ণ ষাটা’ কোন বায়ুর নাম?", ["আয়ন বায়ু", "মেরু পূবালি", "পশ্চিমা বায়ু", "জেট স্ট্রিম"], 2, "পশ্চিমা বায়ু (Westerlies)।"),
  pyq("RRB Group D · 2022 · Shift 1", "সঠিক স্থানীয় বায়ুর জোড়া কোনটি?", ["মিস্ট্রাল — রকির উষ্ণ", "চিনুক — রকির উষ্ণ ‘তুষার ভক্ষক’", "হারমাট্টান — সাইবেরিয়ার শীতল", "ফোন — আড্রিয়াটিকের শীতল"], 1, "চিনুক রকির উষ্ণ শুষ্ক বায়ু।"),
  pyq("UPSC Prelims · 2019", "শীতে পশ্চিমী ঝঞ্ঝাকে ভারতে কোন জেট স্ট্রিম আনে?", ["TEJ", "Sub-Tropical Westerly Jet (STJ)", "Somali Jet", "Polar Night Jet"], 1, "STJ-এর দক্ষিণ শাখা।"),
  pyq("SSC CGL · 2023 · Shift 1", "একটানা বৃষ্টি দেয় ও সূর্য/চন্দ্রের হ্যালো তৈরি করে কোন দুটি মেঘ?", ["কিউমুলাস ও স্ট্র্যাটোকিউমুলাস", "নিম্বোস্ট্র্যাটাস ও সিরোস্ট্র্যাটাস", "সিরাস ও অল্টোকিউমুলাস", "স্ট্র্যাটাস ও Cb"], 1, "নিম্বোস্ট্র্যাটাস ও সিরোস্ট্র্যাটাস।"),
  pyq("RRB NTPC · 2022 · Shift 3", "নিরক্ষরেখায় (0°–5°) ক্রান্তীয় ঘূর্ণিঝড় তৈরি হয় না কেন?", ["তাপমাত্রা কম", "কোরিওলিস বল শূন্য", "প্রতিচক্রবাত", "মেরু সীমান্ত"], 1, "কোরিওলিস বল শূন্য।"),
  prac("সঠিক আঞ্চলিক ঘূর্ণিঝড়ের নাম:", ["টাইফুন — অস্ট্রেলিয়া", "উইলি-উইলি — চীন সাগর", "হারিকেন — উ. আটলান্টিক ও ক্যারিবিয়ান", "বাগুইও — বঙ্গোপসাগর"], 2, "হারিকেন (আটলান্টিক/ক্যারিবিয়ান)।"),
  prac("উত্তর গোলার্ধে প্রতিচক্রবাতের প্রবাহ:", ["ঘড়ির কাঁটার বিপরীত, নিম্নচাপ", "ঘড়ির কাঁটার দিকে, উচ্চচাপ", "ঘড়ির কাঁটার দিকে, নিম্নচাপ", "বিপরীত, উচ্চচাপ"], 1, "পরিষ্কার ও শান্ত আবহাওয়া।"),
  prac("88 km থেকে ~10,000 km বিস্তৃত স্তর যেখানে গ্যাস ভরের ক্রমে সাজানো:", ["সমমণ্ডল", "বিষমমণ্ডল (Heterosphere)", "স্ট্র্যাটোস্ফিয়ার", "ট্রপোপজ"], 1, "বিষমমণ্ডল (N₂/O₂ → O → He → H)।"),
  prac("কোন দুটি স্তরে উচ্চতার সাথে তাপমাত্রা বাড়ে (Inversion)?", ["ট্রপো ও মেসো", "স্ট্র্যাটো ও থার্মো", "মেসো ও এক্সো", "পজ স্তর"], 1, "স্ট্র্যাটোস্ফিয়ার ও থার্মোস্ফিয়ার।"),
  prac("পৃথিবীতে নথিভুক্ত সর্বোচ্চ তাপমাত্রা (ডেথ ভ্যালি, 1913):", ["51.2°C", "54.0°C", "56.7°C", "60.5°C"], 2, "ডেথ ভ্যালি, আমেরিকা: 56.7°C।"),
];
