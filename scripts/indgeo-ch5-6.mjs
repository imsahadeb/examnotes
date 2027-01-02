import { pyq, prac } from "./indgeo-quiz-helper.mjs";

const fig = (src, alt, caption, w = 1344, h = 756) =>
  `<figure class="my-6 border-y border-[#e5e7eb] py-4"><img src="${src}" alt="${alt}" width="${w}" height="${h}" loading="eager" class="w-full h-auto block mx-auto" /><figcaption class="mt-2.5 text-[12px] leading-relaxed text-[#6b7280] text-center">${caption}</figcaption></figure>`;

// ===========================================================================
// CHAPTER 5 — Natural Vegetation of India (PDF p. 73–83, sections 5.1–5.8)
// FULL 1:1 EN + BN + FULL QUICK MCQ RECALL (p. 81–83) + MANGROVE DIAGRAM
// ===========================================================================

const CH5_EN_HTML = `<div class="hand-sheet">
  <div class="hand-sticky">
    <span class="hand-sticky-title">REMEMBER · Key Statistics — Indian Forests (ISFR 2023)</span>
    <ul class="hand-list hand-arrow">
      <li><strong>Total Forest + Tree Cover:</strong> 8,27,357 sq. km = <strong>25.17%</strong> of India&apos;s geographical area</li>
      <li><strong>Forest Cover alone:</strong> 7,15,343 sq. km (21.76%) | <strong>Tree Cover alone:</strong> 1,12,014 sq. km (3.41%)</li>
      <li><strong>National Forest Policy 1988 target:</strong> <strong>33%</strong> — India still below target</li>
      <li><strong>Total Mangrove Cover:</strong> 4,992 sq. km (India has <strong>~7%</strong> of world&apos;s mangroves)</li>
      <li><strong>8 States/UTs with &gt;75% forest cover:</strong> Mizoram, Lakshadweep, A&amp;N Islands, Arunachal Pradesh, Nagaland, Meghalaya, Tripura, Manipur</li>
      <li><strong>HIGHEST % forest cover:</strong> Lakshadweep (91.33%) | <strong>LARGEST area:</strong> Madhya Pradesh</li>
    </ul>
  </div>

  <h2 class="hand-sec">5.1 Types of Natural Vegetation</h2>
  <table class="hand-table">
    <thead><tr><th>Type</th><th>Annual Rainfall</th><th>Key Regions</th></tr></thead>
    <tbody>
      <tr><td><strong>Tropical Evergreen &amp; Semi-Evergreen</strong></td><td>&gt;175–200 cm</td><td>Western Ghats, NE India, A&amp;N Islands</td></tr>
      <tr><td><strong>Tropical Deciduous (Monsoon Forests)</strong></td><td>75–200 cm</td><td>Most of India — <strong>most widespread type</strong></td></tr>
      <tr><td><strong>Tropical Thorn / Scrub Forests</strong></td><td>&lt;50 cm</td><td>Rajasthan, Punjab, Haryana, interior Deccan</td></tr>
      <tr><td><strong>Montane / Alpine Forests</strong></td><td>Varies with altitude</td><td>Himalayas, Western Ghats high altitude</td></tr>
      <tr><td><strong>Littoral &amp; Swamp (Mangrove) Forests</strong></td><td>Tidal / Coastal</td><td>Sundarbans, A&amp;N Islands, deltas, estuaries</td></tr>
    </tbody>
  </table>
  [[visual:indgeo-veg-map]]

  <h2 class="hand-sec">5.2 Tropical Evergreen Forests</h2>
  <p>Trees do <strong>NOT</strong> shed leaves seasonally — warm, wet conditions year-round. Very dense canopy with little undergrowth. Divided into three sub-types:</p>
  <h3 class="hand-sub">A. Wet Evergreen Forests</h3>
  <table class="hand-table">
    <thead><tr><th>Parameter</th><th>Details</th></tr></thead>
    <tbody>
      <tr><td><strong>Rainfall / Temp</strong></td><td>&gt;200 cm; Temperature 25–27°C</td></tr>
      <tr><td><strong>Location</strong></td><td>Western Ghats (south of Mumbai); NE India (Assam, Meghalaya, Arunachal, Manipur); A&amp;N Islands</td></tr>
      <tr><td><strong>Structure</strong></td><td>Very dense, multi-layered; rich in epiphytes, orchids, climbers, ferns</td></tr>
      <tr><td><strong>Important Trees</strong></td><td>Jackfruit, Rosewood (Shisham), Mahogany, Aini, Ebony, <strong>Agarwood (Oud)</strong> — one of world&apos;s most expensive woods; Rubber, Bamboo</td></tr>
    </tbody>
  </table>
  <h3 class="hand-sub">B. Semi-Evergreen Forests</h3>
  <ul class="hand-list hand-check">
    <li><strong>Rainfall:</strong> 175–225 cm; Temp 24–27°C. <strong>Location:</strong> Transition zone — Western Coast, Assam, lower Eastern Ghats, Odisha, parts of Andamans.</li>
    <li>Mix of evergreen &amp; deciduous; upper canopy may shed while undergrowth remains green. <strong>Trees:</strong> Kadam, Cashew, Cedar, Chestnut, Thorny Bamboo.</li>
  </ul>
  <h3 class="hand-sub">C. Dry Evergreen Forests</h3>
  <ul class="hand-list hand-check">
    <li><strong>Rainfall:</strong> ~100 cm spread through the year; short stature trees. <strong>Location:</strong> <strong>Tamil Nadu coast — UNIQUE in India.</strong></li>
    <li><strong>Important Trees:</strong> Tamarind, Neem, Toddy Palm.</li>
  </ul>

  <h2 class="hand-sec">5.3 Tropical Deciduous Forests (Monsoon Forests)</h2>
  <p>The <strong>MOST WIDESPREAD</strong> and <strong>economically most valuable</strong> forest type in India. Trees shed leaves once a year during the dry season (drought deciduous).</p>
  <h3 class="hand-sub">A. Moist Deciduous Forests</h3>
  <table class="hand-table">
    <thead><tr><th>Parameter</th><th>Details</th></tr></thead>
    <tbody>
      <tr><td><strong>Rainfall / Temp</strong></td><td>100–200 cm; ~27°C</td></tr>
      <tr><td><strong>Economic Value</strong></td><td>Most economically valuable — <strong>TEAK</strong> is the most valuable timber</td></tr>
      <tr><td><strong>Location</strong></td><td>Eastern slopes of W Ghats; NE India; Shivalik belt (Terai/Bhabher); E MP &amp; CG; Chotanagpur Plateau; most of Odisha; parts of WB; A&amp;N Islands</td></tr>
      <tr><td><strong>Important Trees</strong></td><td>Teak, Sal, Mahua, Tendu, Bamboo, Shisham, Sandalwood (Karnataka)</td></tr>
      <tr><td><strong>Key NTFPs</strong></td><td><strong>Tendu leaves</strong> &rarr; Bidi making (most important NTFP); <strong>Mahua</strong> &rarr; food, alcohol, oil for tribal communities</td></tr>
    </tbody>
  </table>
  <h3 class="hand-sub">B. Dry Deciduous Forests</h3>
  <ul class="hand-list hand-check">
    <li><strong>Rainfall:</strong> 75–100 cm (transition between moist deciduous &amp; thorn). <strong>Location:</strong> Rainier Peninsula; plains of UP, Bihar, MP; parts of Rajasthan.</li>
    <li><strong>Trees:</strong> Teak, Tendu, Sal, Khair, Axle-wood, <strong>Red Sanders (Red Sandalwood)</strong> — endemic to AP, highly valuable &amp; protected.</li>
  </ul>

  <h2 class="hand-sec">5.4 Tropical Thorn Forests (Scrub Forests)</h2>
  <table class="hand-table">
    <thead><tr><th>Parameter</th><th>Details</th></tr></thead>
    <tbody>
      <tr><td><strong>Rainfall / Temp</strong></td><td>&lt;50 cm; 25–30°C</td></tr>
      <tr><td><strong>Adaptations</strong></td><td>Thorns, spines, waxy leaves, thick bark, deep roots (xerophytic)</td></tr>
      <tr><td><strong>Location</strong></td><td>NW India (W Rajasthan, SW Punjab, W Haryana, Kachchh, Saurashtra); W Ghats rain shadow (interior MH, Karnataka, Telangana, AP, TN); Bundelkhand (UP)</td></tr>
      <tr><td><strong>Important Trees</strong></td><td>Acacia (Babul), Neem, Khair, Cacti, Euphorbias, Indian Wild Date Palm</td></tr>
      <tr><td><strong>Khejri Tree</strong></td><td><em>Prosopis cineraria</em> — State tree of Rajasthan; worshipped by <strong>Bishnoi community</strong> (root of Chipko movement)</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">5.5 Mangrove Forests (Littoral &amp; Swamp Forests)</h2>
  <p>Halophytic (salt-tolerant) plants in deltas, estuaries, creeks, and tidal flats. India has <strong>~7% of world&apos;s mangrove cover (4,992 sq. km)</strong>.</p>
  <table class="hand-table">
    <thead><tr><th>Region</th><th>Details</th></tr></thead>
    <tbody>
      <tr><td><strong>Sundarbans (West Bengal)</strong></td><td><strong>LARGEST mangrove in India and the world</strong>; Sundri tree dominant; UNESCO WHS; Royal Bengal Tiger</td></tr>
      <tr><td><strong>Andaman &amp; Nicobar Islands</strong></td><td>Highly developed mangroves; rich biodiversity</td></tr>
      <tr><td><strong>Pichavaram (Tamil Nadu)</strong></td><td>Often cited as 2nd largest; near Chidambaram</td></tr>
      <tr><td><strong>Bhitarkanika (Odisha)</strong></td><td>Ramsar site; saltwater crocodiles</td></tr>
      <tr><td><strong>East Coast River Deltas</strong></td><td>Mahanadi, Godavari, Krishna, Kaveri deltas</td></tr>
      <tr><td><strong>Gujarat (West Coast)</strong></td><td>Gulf of Kutch and Gulf of Khambhat</td></tr>
    </tbody>
  </table>
  ${fig("/learn/indian-geography/ch5-mangrove-adaptations.jpg", "Three key special adaptations of mangrove forests", "Fig 5.1 · Three special mangrove adaptations: (1) Pneumatophores (breathing roots), (2) Viviparity (seed germination on parent tree), and (3) Stilt / Prop roots.")}
  <div class="hand-sticky">
    <span class="hand-sticky-title">REMEMBER · Three Key Adaptations of Mangroves</span>
    <ol class="hand-list">
      <li><strong>Pneumatophores:</strong> Vertical breathing roots growing upward above mud/water to absorb oxygen in anaerobic waterlogged soil.</li>
      <li><strong>Viviparity:</strong> Seeds germinate while STILL attached to the parent plant; seedlings (propagules) drop into water and root quickly.</li>
      <li><strong>Stilt / Prop Roots:</strong> Structural support in unstable, shifting muddy soil.</li>
    </ol>
  </div>
  <ul class="hand-list hand-arrow">
    <li><strong>Ecological Importance:</strong> Coastal protection (storm surges &amp; tsunamis — 2004 Indian Ocean Tsunami); <strong>Blue Carbon</strong> storage; marine fish nursery grounds. Threats: sea level rise, pollution, aquaculture, deforestation.</li>
    <li><strong>Important Trees:</strong> Sundri, Keora (Screw pine), Agar, Rhizophora, Avicennia, Bruguiera.</li>
  </ul>

  <h2 class="hand-sec">5.6 Montane (Alpine) Forests</h2>
  <h3 class="hand-sub">A. Northern Mountain Forests — Himalayas (Altitudinal Zonation)</h3>
  <table class="hand-table">
    <thead><tr><th>Altitude</th><th>Vegetation Type</th><th>Key Trees / Species</th></tr></thead>
    <tbody>
      <tr><td><strong>Below 1,000 m</strong></td><td>Tropical / Subtropical — Sal, moist deciduous</td><td>Sal, teak, Terai jungle</td></tr>
      <tr><td><strong>1,000–2,000 m</strong></td><td>Wet Temperate — broad-leaved</td><td>Oak, Chestnut, Rhododendron, Pine (British replaced Oak with Pine for railway sleepers)</td></tr>
      <tr><td><strong>2,000–3,000 m</strong></td><td>Temperate Coniferous</td><td>Blue Pine, Spruce, Fir, <strong>Deodar (Cedar of God)</strong> — State tree of Himachal Pradesh</td></tr>
      <tr><td><strong>3,000–4,000 m</strong></td><td>Alpine Forests &amp; Meadows (<strong>Bugyals</strong>)</td><td>Silver Fir, Juniper, Rhododendron, Birch; transhumance meadows</td></tr>
      <tr><td><strong>&gt;4,000 m (above treeline)</strong></td><td>Alpine Tundra</td><td>Mosses, lichens, sedges, cushion plants — no trees survive</td></tr>
    </tbody>
  </table>
  <p><em>Note:</em> British replaced native Oak forests with Pine plantations for railway sleepers, causing long-term negative ecological consequences.</p>
  <h3 class="hand-sub">B. Southern Mountain Forests — Western Ghats</h3>
  <ul class="hand-list hand-check">
    <li><strong>Shola Forests:</strong> Unique, dense, stunted temperate evergreen forests in valleys of Nilgiris, Annamalai, and Palani hills (Shola-grassland mosaic).</li>
    <li>Western (windward) slopes: wet evergreen &rarr; Shola; Eastern (leeward): dry evergreen/deciduous &rarr; Shola. <strong>NO Alpine Tundra zone</strong> (lower altitude than Himalayas).</li>
  </ul>

  <h2 class="hand-sec">5.7 ISFR 2023 — State Rankings</h2>
  <table class="hand-table">
    <thead><tr><th>Category</th><th>Top Performers</th></tr></thead>
    <tbody>
      <tr><td><strong>Highest % forest cover</strong></td><td>Lakshadweep (91.33%), Mizoram (85.34%), A&amp;N Islands (81.62%)</td></tr>
      <tr><td><strong>Largest forest area (sq. km)</strong></td><td>Madhya Pradesh, Arunachal Pradesh, Chhattisgarh</td></tr>
      <tr><td><strong>Maximum increase in forest cover</strong></td><td>Mizoram, Gujarat, Odisha</td></tr>
      <tr><td><strong>Maximum increase in tree cover</strong></td><td>Gujarat, Bihar, Kerala</td></tr>
      <tr><td><strong>Maximum bamboo-bearing area</strong></td><td>Madhya Pradesh, Arunachal Pradesh, Maharashtra</td></tr>
      <tr><td><strong>&gt;75% forest cover (8 States/UTs)</strong></td><td>Mizoram, Lakshadweep, A&amp;N Islands, Arunachal Pradesh, Nagaland, Meghalaya, Tripura, Manipur</td></tr>
      <tr><td><strong>Highest among 6 megacities</strong></td><td>Delhi</td></tr>
    </tbody>
  </table>
  [[visual:indgeo-forest-cover]]

  <h2 class="hand-sec">5.8 Social Forestry</h2>
  <p>Aims to increase tree cover and improve rural livelihoods via local participation. Term first used in India in <strong>1976</strong> by the <strong>National Commission on Agriculture</strong>.</p>
  <table class="hand-table">
    <thead><tr><th>Type</th><th>Description</th></tr></thead>
    <tbody>
      <tr><td><strong>Community Forestry</strong></td><td>Local communities manage forests on degraded/wasteland; direct community benefits</td></tr>
      <tr><td><strong>Urban Forestry</strong></td><td>Parks, roadsides, institutional lands; <strong>Miyawaki Method</strong> (Japanese — high-density native trees in small areas)</td></tr>
      <tr><td><strong>Extension Forestry</strong></td><td>Extending forests into previously non-forested areas; rural education</td></tr>
      <tr><td><strong>Agroforestry</strong></td><td>Combining trees/shrubs with crops on same land (can be community-level)</td></tr>
      <tr><td><strong>Farm Forestry</strong></td><td>Individual farmers integrate trees on field borders/woodlots (wind protection, extra income)</td></tr>
    </tbody>
  </table>
  <div class="hand-oval-green">
    <strong>REMEMBER · FAO Reports on India</strong>
    <strong>State of World&apos;s Forests 2024 (FAO):</strong> India gained <strong>2,66,000 ha/year</strong> (2010–2020) — <strong>3rd globally</strong> (after China &amp; Australia). <strong>GFRA 2025:</strong> India rose to <strong>9th globally</strong> in total forest area (3rd in annual net gain). Asia is the ONLY continent with increasing forest area since 1990.
  </div>

  <h3 class="hand-sub">&#9889; Quick MCQ Recall — Natural Vegetation (p. 81–83)</h3>
  <table class="hand-table">
    <thead><tr><th>Fact / Question</th><th>Answer</th></tr></thead>
    <tbody>
      <tr><td>Total forest + tree cover of India</td><td>25.17% (ISFR 2023)</td></tr>
      <tr><td>National Forest Policy 1988 target</td><td>33%</td></tr>
      <tr><td>Total mangrove cover / world share</td><td>4,992 sq. km / ~7%</td></tr>
      <tr><td>Most widespread forest type in India</td><td>Tropical Deciduous (Monsoon Forests)</td></tr>
      <tr><td>Most economically valuable timber</td><td>Teak (Moist Deciduous forests)</td></tr>
      <tr><td>Most valuable wood in the world (Evergreen)</td><td>Agarwood (Oud/Oudh)</td></tr>
      <tr><td>Tendu leaves used for</td><td>Bidi making (NTFP)</td></tr>
      <tr><td>Red Sanders found in</td><td>Andhra Pradesh (Dry Deciduous)</td></tr>
      <tr><td>Dry Evergreen forests unique to</td><td>Tamil Nadu coast</td></tr>
      <tr><td>Breathing roots of mangroves called</td><td>Pneumatophores</td></tr>
      <tr><td>Seed germination on parent plant</td><td>Viviparity</td></tr>
      <tr><td>Largest mangrove in India &amp; world</td><td>Sundarbans (West Bengal) — Sundri tree</td></tr>
      <tr><td>Mangrove often cited as 2nd largest</td><td>Pichavaram (Tamil Nadu)</td></tr>
      <tr><td>Highest % forest cover / Largest area</td><td>Lakshadweep (91.33%) / Madhya Pradesh</td></tr>
      <tr><td>8 states/UTs with &gt;75% forest cover</td><td>Mizoram, Lakshadweep, A&amp;N, Arunachal, Nagaland, Meghalaya, Tripura, Manipur</td></tr>
      <tr><td>Social Forestry term first used</td><td>1976, National Commission on Agriculture</td></tr>
      <tr><td>Miyawaki Method</td><td>Japanese; high-density native trees in small areas</td></tr>
      <tr><td>Khejri — State tree of</td><td>Rajasthan; worshipped by Bishnoi community</td></tr>
      <tr><td>Bugyals / Shola forests</td><td>Alpine meadows (Lesser Himalayas) / Nilgiris, Annamalai, Palani hills</td></tr>
      <tr><td>Deodar is State tree of</td><td>Himachal Pradesh</td></tr>
      <tr><td>British replaced Oak with Pine for</td><td>Railway sleepers</td></tr>
      <tr><td>India&apos;s rank in forest area (GFRA 2025)</td><td>9th globally</td></tr>
      <tr><td>India&apos;s rank in annual gain (FAO 2024)</td><td>3rd (after China, Australia) · 2,66,000 ha/year</td></tr>
      <tr><td>Only continent with increasing forest area</td><td>Asia (since 1990)</td></tr>
    </tbody>
  </table>
</div>`;

const CH5_BN_HTML = `<div class="hand-sheet">
  <div class="hand-sticky">
    <span class="hand-sticky-title">মনে রাখুন · ISFR 2023 প্রধান পরিসংখ্যান</span>
    <ul class="hand-list hand-arrow">
      <li><strong>মোট অরণ্য + বৃক্ষ আচ্ছাদন:</strong> 8,27,357 বর্গ কিমি = <strong>25.17%</strong> (অরণ্য 21.76% + বৃক্ষ 3.41%)</li>
      <li><strong>জাতীয় অরণ্য নীতি 1988 লক্ষ্য:</strong> <strong>33%</strong></li>
      <li><strong>মোট ম্যানগ্রোভ:</strong> 4,992 বর্গ কিমি (বিশ্বের <strong>~7%</strong>)</li>
      <li><strong>সর্বাধিক % আচ্ছাদন:</strong> লাক্ষাদ্বীপ (91.33%) | <strong>বৃহত্তম ক্ষেত্রফল:</strong> মধ্যপ্রদেশ</li>
      <li><strong>&gt;75% অরণ্য (8 রাজ্য/UT):</strong> মিজোরাম, লাক্ষাদ্বীপ, A&amp;N, অরুণাচল, নাগাল্যান্ড, মেঘালয়, ত্রিপুরা, মণিপুর</li>
    </ul>
  </div>

  <h2 class="hand-sec">5.1 স্বাভাবিক উদ্ভিদের ধরন</h2>
  <table class="hand-table">
    <thead><tr><th>ধরন</th><th>বার্ষিক বৃষ্টি</th><th>প্রধান অঞ্চল</th></tr></thead>
    <tbody>
      <tr><td><strong>ক্রান্তীয় চিরহরিৎ ও অর্ধ-চিরহরিৎ</strong></td><td>&gt;175–200 সেমি</td><td>পশ্চিমঘাট, উ.–পূ. ভারত, A&amp;N</td></tr>
      <tr><td><strong>ক্রান্তীয় পর্ণমোচী (মৌসুমি)</strong></td><td>75–200 সেমি</td><td>ভারতের অধিকাংশ অংশ (<strong>সর্বাধিক বিস্তৃত</strong>)</td></tr>
      <tr><td><strong>ক্রান্তীয় কাঁটা / ঝোপ</strong></td><td>&lt;50 সেমি</td><td>রাজস্থান, পাঞ্জাব, হরিয়ানা, অভ্যন্তরীণ দাক্ষিণাত্য</td></tr>
      <tr><td><strong>পার্বত্য / আলপাইন</strong></td><td>উচ্চতা ভেদে</td><td>হিমালয়, উচ্চ পশ্চিমঘাট</td></tr>
      <tr><td><strong>ম্যানগ্রোভ (উপকূলীয় জলাভূমি)</strong></td><td>জোয়ারভাটা অঞ্চল</td><td>সুন্দরবন, A&amp;N, বদ্বীপ ও খাঁড়ি</td></tr>
    </tbody>
  </table>
  [[visual:indgeo-veg-map]]

  <h2 class="hand-sec">5.2 ক্রান্তীয় চিরহরিৎ অরণ্য</h2>
  <table class="hand-table">
    <thead><tr><th>উপ-ধরন</th><th>বৃষ্টিপাত</th><th>অবস্থান</th><th>প্রধান বৃক্ষ</th></tr></thead>
    <tbody>
      <tr><td><strong>A. আর্দ্র চিরহরিৎ</strong></td><td>&gt;200 সেমি</td><td>পশ্চিমঘাট, উ.–পূ. ভারত, A&amp;N</td><td>কাঁঠাল, রোজউড, মেহগনি, আবলুস, <strong>আগরউড (উদ)</strong>, রবার, বাঁশ</td></tr>
      <tr><td><strong>B. অর্ধ-চিরহরিৎ</strong></td><td>175–225 সেমি</td><td>পশ্চিম উপকূল, আসাম, ওড়িশা, আন্দামান</td><td>কদম, কাজু, সিডার, চেস্টনাট, কাঁটা বাঁশ</td></tr>
      <tr><td><strong>C. শুষ্ক চিরহরিৎ</strong></td><td>~100 সেমি</td><td><strong>তামিলনাড়ু উপকূল (ভারতে অনন্য)</strong></td><td>তেঁতুল, নিম, তাল</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">5.3 ক্রান্তীয় পর্ণমোচী (মৌসুমি) অরণ্য</h2>
  <table class="hand-table">
    <thead><tr><th>উপ-ধরন</th><th>বৃষ্টিপাত</th><th>অবস্থান</th><th>প্রধান বৃক্ষ ও গুরুত্ব</th></tr></thead>
    <tbody>
      <tr><td><strong>A. আর্দ্র পর্ণমোচী</strong></td><td>100–200 সেমি</td><td>পশ্চিমঘাটের পূর্ব ঢাল, শিবালিক, CG, ওড়িশা, ঝাড়খণ্ড</td><td><strong>সেগুন (সর্বাধিক মূল্যবান কাঠ)</strong>, শাল, মহুয়া, তেন্দু (বিড়ি পাতা), চন্দন</td></tr>
      <tr><td><strong>B. শুষ্ক পর্ণমোচী</strong></td><td>75–100 সেমি</td><td>উপদ্বীপ, UP, বিহার, MP, রাজস্থান</td><td>সেগুন, তেন্দু, শাল, খয়ের, <strong>লাল চন্দন (AP এন্ডেমিক)</strong></td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">5.4 ক্রান্তীয় কাঁটা ও ঝোপ অরণ্য</h2>
  <ul class="hand-list hand-check">
    <li><strong>বৃষ্টি ও তাপ:</strong> &lt;50 সেমি; 25–30°C। জেরোফাইটিক অভিযোজন (কাঁটা, মোমযুক্ত পাতা, পুরু ছাল, গভীর মূল)।</li>
    <li><strong>বৃক্ষ:</strong> বাবুল, নিম, খয়ের, ক্যাকটাস, <strong>খেজরি</strong> (রাজস্থানের রাজ্য বৃক্ষ; বিষ্ণোই সম্প্রদায় পূজিত — চিপকো আন্দোলনের মূল)।</li>
  </ul>

  <h2 class="hand-sec">5.5 ম্যানগ্রোভ অরণ্য (উপকূলীয় জলাভূমি)</h2>
  <table class="hand-table">
    <thead><tr><th>অঞ্চল</th><th>বিশেষত্ব</th></tr></thead>
    <tbody>
      <tr><td><strong>সুন্দরবন (পশ্চিমবঙ্গ)</strong></td><td>ভারত ও বিশ্বের বৃহত্তম ম্যানগ্রোভ; সুন্দরী গাছ; UNESCO WHS; রয়্যাল বেঙ্গল টাইগার</td></tr>
      <tr><td><strong>আন্দামান ও নিকোবর</strong></td><td>উন্নত ম্যানগ্রোভ ও সমৃদ্ধ জীববৈচিত্র্য</td></tr>
      <tr><td><strong>পিচাভরম (তামিলনাড়ু)</strong></td><td>দ্বিতীয় বৃহত্তম হিসেবে পরিচিত (চিদাম্বরমের কাছে)</td></tr>
      <tr><td><strong>ভিতরকণিকা (ওড়িশা)</strong></td><td>রামসার সাইট; নোনা জলের কুমির</td></tr>
      <tr><td><strong>পূর্ব উপকূল ও গুজরাট</strong></td><td>মহানদী–গোদাবরী–কৃষ্ণা–কাবেরী বদ্বীপ; কচ্ছ ও খাম্বাত উপসাগর</td></tr>
    </tbody>
  </table>
  ${fig("/learn/indian-geography/ch5-mangrove-adaptations.jpg", "ম্যানগ্রোভের তিনটি বিশেষ অভিযোজন", "চিত্র ৫.১ · ম্যানগ্রোভের ৩টি বিশেষ অভিযোজন: (১) শ্বাসমূল (Pneumatophores), (২) জরায়ুজ অঙ্কুরোদগম (Viviparity) ও (৩) ঠেসমূল (Stilt/Prop roots)।")}

  <h2 class="hand-sec">5.6 পার্বত্য (আলপাইন) অরণ্য</h2>
  <table class="hand-table">
    <thead><tr><th>উচ্চতা (হিমালয়)</th><th>উদ্ভিদ স্তর</th><th>প্রধান প্রজাতি</th></tr></thead>
    <tbody>
      <tr><td><strong>&lt;1,000 মি</strong></td><td>ক্রান্তীয় / উপক্রান্তীয়</td><td>শাল, সেগুন, তরাই জঙ্গল</td></tr>
      <tr><td><strong>1,000–2,000 মি</strong></td><td>আর্দ্র নাতিশীতোষ্ণ</td><td>ওক, চেস্টনাট, রডোডেনড্রন, পাইন (রেল স্লিপারে ব্রিটিশরা লাগায়)</td></tr>
      <tr><td><strong>2,000–3,000 মি</strong></td><td>নাতিশীতোষ্ণ সরলবর্গীয়</td><td>ব্লু পাইন, স্প্রুস, ফার, <strong>দেওদার</strong> (হিমাচলের রাজ্য বৃক্ষ)</td></tr>
      <tr><td><strong>3,000–4,000 মি</strong></td><td>আলপাইন অরণ্য ও বুগিয়াল</td><td>সিলভার ফার, জুনিপার, বার্চ; <strong>বুগিয়াল</strong> তৃণভূমি</td></tr>
      <tr><td><strong>&gt;4,000 মি</strong></td><td>আলপাইন তুন্দ্রা</td><td>মস, লাইকেন, কুশন উদ্ভিদ (কোনো গাছ নেই)</td></tr>
    </tbody>
  </table>
  <p><strong>পশ্চিমঘাট:</strong> নীলগিরি, আনাইমালাই ও পালানি পাহাড়ে <strong>শোলা অরণ্য</strong> (কম উচ্চতার কারণে আলপাইন তুন্দ্রা নেই)।</p>

  <h2 class="hand-sec">5.7 ISFR 2023 — রাজ্য ক্রম</h2>
  <table class="hand-table">
    <thead><tr><th>বিভাগ</th><th>শীর্ষ রাজ্য / UT</th></tr></thead>
    <tbody>
      <tr><td><strong>সর্বাধিক % অরণ্য</strong></td><td>লাক্ষাদ্বীপ (91.33%), মিজোরাম (85.34%), A&amp;N (81.62%)</td></tr>
      <tr><td><strong>বৃহত্তম অরণ্য এলাকা</strong></td><td>মধ্যপ্রদেশ, অরুণাচল প্রদেশ, ছত্তিশগড়</td></tr>
      <tr><td><strong>অরণ্যে সর্বাধিক বৃদ্ধি</strong></td><td>মিজোরাম, গুজরাট, ওড়িশা</td></tr>
      <tr><td><strong>বৃক্ষ আচ্ছাদনে সর্বাধিক বৃদ্ধি</strong></td><td>গুজরাট, বিহার, কেরালা</td></tr>
      <tr><td><strong>সর্বাধিক বাঁশ এলাকা</strong></td><td>মধ্যপ্রদেশ, অরুণাচল প্রদেশ, মহারাষ্ট্র</td></tr>
      <tr><td><strong>6 মেগাসিটির মধ্যে সর্বোচ্চ</strong></td><td>দিল্লি</td></tr>
    </tbody>
  </table>
  [[visual:indgeo-forest-cover]]

  <h2 class="hand-sec">5.8 সামাজিক বনসৃজন ও FAO রিপোর্ট</h2>
  <table class="hand-table">
    <thead><tr><th>ধরন</th><th>বিবরণ</th></tr></thead>
    <tbody>
      <tr><td><strong>কমিউনিটি ফরেস্ট্রি</strong></td><td>স্থানীয় জনগণ পতিত জমিতে অরণ্য পরিচালনা করে</td></tr>
      <tr><td><strong>আরবান ফরেস্ট্রি</strong></td><td>শহর ও পার্কে বৃক্ষরোপণ; <strong>মিয়াওয়াকি পদ্ধতি</strong> (জাপানি)</td></tr>
      <tr><td><strong>এক্সটেনশন / অ্যাগ্রো / ফার্ম ফরেস্ট্রি</strong></td><td>অ-বনভূমিতে সম্প্রসারণ, ফসল ও গাছ একত্রে, কৃষকের জমির আলে বৃক্ষরোপণ</td></tr>
    </tbody>
  </table>
  <p><strong>FAO 2024:</strong> বার্ষিক 2,66,000 হেক্টর বৃদ্ধি (বিশ্বে <strong>3য়</strong>)। <strong>GFRA 2025:</strong> মোট অরণ্য এলাকায় বিশ্বে <strong>9ম</strong>। 1990 থেকে এশিয়াই একমাত্র মহাদেশ যেখানে অরণ্য বৃদ্ধি পেয়েছে।</p>

  <h3 class="hand-sub">&#9889; দ্রুত MCQ পুনরাবৃত্তি (p. 81–83)</h3>
  <table class="hand-table">
    <thead><tr><th>তথ্য</th><th>উত্তর</th></tr></thead>
    <tbody>
      <tr><td>মোট অরণ্য+বৃক্ষ / লক্ষ্য (1988)</td><td>25.17% (ISFR 2023) / 33%</td></tr>
      <tr><td>সর্বাধিক বিস্তৃত অরণ্য / মূল্যবান কাঠ</td><td>ক্রান্তীয় পর্ণমোচী / সেগুন (আর্দ্র পর্ণমোচী)</td></tr>
      <tr><td>বিশ্বের অন্যতম ব্যয়বহুল কাঠ</td><td>আগরউড (Oud)</td></tr>
      <tr><td>ম্যানগ্রোভের শ্বাসমূল / অঙ্কুরোদগম</td><td>নিউম্যাটোফোর / ভিভিপ্যারি</td></tr>
      <tr><td>সামাজিক বনসৃজন প্রথম ব্যবহৃত</td><td>1976, জাতীয় কৃষি কমিশন</td></tr>
    </tbody>
  </table>
</div>`;

const CH5_EN_TAKEAWAYS = [
  "Forest + tree cover = 25.17% (ISFR 2023); target 33% (NFP 1988).",
  "Tropical deciduous (monsoon) forests are the most widespread type in India.",
  "Evergreen forests need >200 cm rain: Western Ghats, NE India, A&N Islands.",
  "Sundarbans = largest mangrove forest; Sundri tree; Royal Bengal Tiger.",
  "Largest forest area: Madhya Pradesh; highest % cover: Lakshadweep.",
  "Two biodiversity hotspots: Western Ghats and Eastern Himalayas.",
];

const CH5_BN_TAKEAWAYS = [
  "অরণ্য + বৃক্ষ আচ্ছাদন = 25.17% (ISFR 2023); লক্ষ্য 33% (NFP 1988)।",
  "ক্রান্তীয় পর্ণমোচী (মৌসুমি) অরণ্য ভারতে সর্বাধিক বিস্তৃত।",
  "চিরহরিৎ অরণ্যের জন্য >200 সেমি বৃষ্টি প্রয়োজন: পশ্চিমঘাট, উ.–পূ. ভারত, A&N।",
  "সুন্দরবন = বৃহত্তম ম্যানগ্রোভ অরণ্য; সুন্দরী গাছ; রয়্যাল বেঙ্গল টাইগার।",
  "বৃহত্তম অরণ্য এলাকা: মধ্যপ্রদেশ; সর্বাধিক % আচ্ছাদন: লাক্ষাদ্বীপ।",
  "দুটি জীববৈচিত্র্য হটস্পট: পশ্চিমঘাট ও পূর্ব হিমালয়।",
];

const CH5_QUIZ_EN = [
  pyq("SSC CGL · 2024 · Shift 1", "According to ISFR 2023, what is India's total combined forest and tree cover percentage?", ["21.76%", "24.62%", "25.17%", "33.00%"], 2, "Forest cover (21.76%) + Tree cover (3.41%) = 25.17% (target 33% under NFP 1988)."),
  pyq("RRB NTPC · 2021 · Shift 2", "Which forest type is the most widespread in India?", ["Tropical Evergreen", "Tropical Deciduous (Monsoon)", "Tropical Thorn", "Mangrove"], 1, "Tropical Deciduous forests (75–200 cm) cover most of India."),
  pyq("SSC CHSL · 2022 · Shift 2", "Specialized upward-growing breathing roots found in mangroves are called:", ["Stilt roots", "Tap roots", "Pneumatophores", "Rhizomes"], 2, "Pneumatophores absorb oxygen from anaerobic waterlogged soil."),
  pyq("SSC CGL · 2023 · Shift 1", "Which state/UT has the highest PERCENTAGE of forest cover according to ISFR 2023?", ["Mizoram", "Arunachal Pradesh", "Lakshadweep", "Madhya Pradesh"], 2, "Lakshadweep (91.33%) has the highest % cover; MP has the largest area."),
  pyq("IB ACIO · 2021 · Shift 1", "Dry Evergreen forests are unique to which coastal region in India?", ["Malabar Coast", "Konkan Coast", "Tamil Nadu Coast", "Odisha Coast"], 2, "Dry Evergreen forests (~100 cm annual rain) are unique to the Tamil Nadu coast."),
  pyq("SSC MTS · 2023 · Shift 1", "Endemic to Andhra Pradesh, Red Sanders (Red Sandalwood) is found in which forest type?", ["Wet Evergreen", "Dry Deciduous", "Alpine Tundra", "Mangrove"], 1, "Red Sanders grows in Dry Deciduous forests and is endemic to AP."),
  pyq("RRB Group D · 2022 · Shift 2", "Shola forests are unique temperate evergreen forests found in:", ["Western Himalayas", "Nilgiris, Annamalai & Palani hills", "Aravalli Range", "Thar Desert"], 1, "Shola-grassland mosaic occurs in higher valleys of the Western Ghats."),
  pyq("SSC CPO · 2022 · Shift 1", "Which Indian state has the largest forest area by sq. km?", ["Arunachal Pradesh", "Chhattisgarh", "Madhya Pradesh", "Odisha"], 2, "MP > Arunachal Pradesh > Chhattisgarh in total forest area."),
  pyq("SSC CGL · 2021 · Shift 2", "Seed germination while still attached to the parent plant in mangroves is called:", ["Parthenogenesis", "Viviparity", "Apospory", "Pollination"], 1, "Viviparity allows propagules to take root quickly in tidal mud."),
  pyq("SSC CHSL · 2023 · Shift 1", "The Khejri tree (Prosopis cineraria), worshipped by the Bishnoi community, is the state tree of:", ["Gujarat", "Rajasthan", "Haryana", "Punjab"], 1, "Khejri is the state tree of Rajasthan; Bishnoi movement inspired Chipko."),
  pyq("RRB NTPC · 2021 · Shift 1", "Which timber is the most economically valuable in India's Moist Deciduous forests?", ["Pine", "Teak", "Ebony", "Cactus"], 1, "Teak is the most economically valuable timber of Moist Deciduous forests."),
  pyq("SSC CGL · 2023 · Shift 3", "The Japanese high-density urban tree plantation technique increasingly used in Indian cities is:", ["Bonsai Method", "Miyawaki Method", "Taungya System", "Step Farming"], 1, "Miyawaki Method grows dense native forests in small urban plots."),
  pyq("SSC GD · 2023 · Shift 2", "When was the term 'Social Forestry' first used in India by the National Commission on Agriculture?", ["1952", "1976", "1988", "2001"], 1, "First used in 1976 by the National Commission on Agriculture."),
  prac("According to GFRA 2025, what is India's global rank in total forest area?", ["3rd", "5th", "9th", "12th"], 2, "India rose to 9th globally in total forest area (3rd in annual net gain)."),
  prac("Deodar ('Cedar of God') is the state tree of which state?", ["Uttarakhand", "Himachal Pradesh", "Sikkim", "J&K"], 1, "Deodar (2,000–3,000 m coniferous) is Himachal Pradesh's state tree."),
  prac("Which wood from Wet Evergreen forests is among the world's most expensive woods?", ["Bamboo", "Agarwood (Oud)", "Tamarind", "Babul"], 1, "Agarwood (Oud/Oudh) is one of the world's most expensive woods."),
  prac("What is India's approximate share of the world's mangrove cover?", ["~2%", "~7%", "~15%", "~25%"], 1, "4,992 sq. km — about 7% of global mangrove cover."),
  prac("The British replaced native Oak forests in the Himalayas primarily with which tree for railway sleepers?", ["Teak", "Pine", "Sandalwood", "Acacia"], 1, "Pine replaced native Oak, causing long-term ecological harm."),
];

const CH5_QUIZ_BN = [
  pyq("SSC CGL · 2024 · Shift 1", "ISFR 2023 অনুযায়ী ভারতের মোট অরণ্য ও বৃক্ষ আচ্ছাদন কত শতাংশ?", ["21.76%", "24.62%", "25.17%", "33.00%"], 2, "অরণ্য (21.76%) + বৃক্ষ (3.41%) = 25.17%।"),
  pyq("RRB NTPC · 2021 · Shift 2", "ভারতে কোন ধরনের অরণ্য সর্বাধিক বিস্তৃত?", ["ক্রান্তীয় চিরহরিৎ", "ক্রান্তীয় পর্ণমোচী (মৌসুমি)", "কাঁটা অরণ্য", "ম্যানগ্রোভ"], 1, "ক্রান্তীয় পর্ণমোচী অরণ্য (75–200 সেমি) সর্বাধিক বিস্তৃত।"),
  pyq("SSC CHSL · 2022 · Shift 2", "ম্যানগ্রোভের ঊর্ধ্বমুখী শ্বাসমূলকে কী বলে?", ["ঠেসমূল", "প্রধান মূল", "নিউম্যাটোফোর", "রাইজোম"], 2, "অক্সিজেন গ্রহণের জন্য নিউম্যাটোফোর (শ্বাসমূল) থাকে।"),
  pyq("SSC CGL · 2023 · Shift 1", "ISFR 2023 অনুযায়ী কোন রাজ্য/UT-তে সর্বাধিক শতাংশ অরণ্য আচ্ছাদন রয়েছে?", ["মিজোরাম", "অরুণাচল প্রদেশ", "লাক্ষাদ্বীপ", "মধ্যপ্রদেশ"], 2, "লাক্ষাদ্বীপ (91.33%) শতাংশে প্রথম; ক্ষেত্রফলে মধ্যপ্রদেশ প্রথম।"),
  pyq("IB ACIO · 2021 · Shift 1", "শুষ্ক চিরহরিৎ অরণ্য ভারতের কোন উপকূলে অনন্য?", ["মালাবার", "কোঙ্কন", "তামিলনাড়ু উপকূল", "ওড়িশা উপকূল"], 2, "শুষ্ক চিরহরিৎ অরণ্য কেবল তামিলনাড়ু উপকূলে দেখা যায়।"),
  pyq("SSC MTS · 2023 · Shift 1", "অন্ধ্রপ্রদেশের এন্ডেমিক লাল চন্দন কোন অরণ্যে জন্মায়?", ["আর্দ্র চিরহরিৎ", "শুষ্ক পর্ণমোচী", "আলপাইন তুন্দ্রা", "ম্যানগ্রোভ"], 1, "শুষ্ক পর্ণমোচী অরণ্যে লাল চন্দন জন্মায়।"),
  pyq("RRB Group D · 2022 · Shift 2", "শোলা অরণ্য কোথায় দেখা যায়?", ["পশ্চিম হিমালয়", "নীলগিরি, আনাইমালাই ও পালানি পাহাড়", "আরাবল্লী", "থর মরুভূমি"], 1, "পশ্চিমঘাটের উচ্চ উপত্যকায় শোলা অরণ্য দেখা যায়।"),
  pyq("SSC CPO · 2022 · Shift 1", "ক্ষেত্রফলের দিক থেকে কোন রাজ্যে সর্বাধিক অরণ্য রয়েছে?", ["অরুণাচল প্রদেশ", "ছত্তিশগড়", "মধ্যপ্রদেশ", "ওড়িশা"], 2, "মধ্যপ্রদেশ > অরুণাচল প্রদেশ > ছত্তিশগড়।"),
  pyq("SSC CGL · 2021 · Shift 2", "মাতৃউদ্ভিদে থাকাকালীন বীজের অঙ্কুরোদগমকে কী বলে?", ["পার্থেনোজেনেসিস", "ভিভিপ্যারি (জরায়ুজ অঙ্কুরোদগম)", "অ্যাপোস্পোরি", "পরাগায়ন"], 1, "ম্যানগ্রোভে ভিভিপ্যারি অভিযোজন দেখা যায়।"),
  pyq("SSC CHSL · 2023 · Shift 1", "বিষ্ণোই সম্প্রদায় পূজিত খেজরি কোন রাজ্যের রাজ্য বৃক্ষ?", ["গুজরাট", "রাজস্থান", "হরিয়ানা", "পাঞ্জাব"], 1, "খেজরি রাজস্থানের রাজ্য বৃক্ষ।"),
  pyq("RRB NTPC · 2021 · Shift 1", "আর্দ্র পর্ণমোচী অরণ্যের সর্বাধিক অর্থনৈতিকভাবে মূল্যবান কাঠ কোনটি?", ["পাইন", "সেগুন (Teak)", "আবলুস", "ক্যাকটাস"], 1, "সেগুন ভারতের সবচেয়ে মূল্যবান কাঠ।"),
  pyq("SSC CGL · 2023 · Shift 3", "ছোট নগর এলাকায় ঘন দেশীয় বৃক্ষরোপণের জাপানি পদ্ধতি কোনটি?", ["বনসাই", "মিয়াওয়াকি পদ্ধতি", "তৌঙ্গিয়া", "ধাপ চাষ"], 1, "মিয়াওয়াকি পদ্ধতিতে দ্রুত ঘন নগর অরণ্য তৈরি হয়।"),
  pyq("SSC GD · 2023 · Shift 2", "'সামাজিক বনসৃজন' শব্দটি ভারতে প্রথম কবে ব্যবহৃত হয়?", ["1952", "1976", "1988", "2001"], 1, "1976 সালে জাতীয় কৃষি কমিশন প্রথম ব্যবহার করে।"),
  prac("GFRA 2025 অনুযায়ী মোট অরণ্য এলাকায় বিশ্বে ভারতের স্থান কত?", ["3য়", "5ম", "9ম", "12তম"], 2, "ভারত বিশ্বে 9ম স্থানে উঠে এসেছে (বার্ষিক বৃদ্ধিতে 3য়)।"),
  prac("দেওদার কোন রাজ্যের রাজ্য বৃক্ষ?", ["উত্তরাখণ্ড", "হিমাচল প্রদেশ", "সিকিম", "জম্মু ও কাশ্মীর"], 1, "দেওদার হিমাচল প্রদেশের রাজ্য বৃক্ষ।"),
  prac("আর্দ্র চিরহরিৎ অরণ্যের কোন কাঠ বিশ্বের অন্যতম ব্যয়বহুল কাঠ?", ["বাঁশ", "আগরউড (উদ)", "তেঁতুল", "বাবুল"], 1, "আগরউড (Oud) বিশ্বের অন্যতম ব্যয়বহুল কাঠ।"),
  prac("বিশ্বের মোট ম্যানগ্রোভের কত শতাংশ ভারতে আছে?", ["~2%", "~7%", "~15%", "~25%"], 1, "4,992 বর্গ কিমি (~7%)।"),
  prac("রেল স্লিপারের জন্য ব্রিটিশরা হিমালয়ে ওকের পরিবর্তে কোন গাছ লাগিয়েছিল?", ["সেগুন", "পাইন", "চন্দন", "বাবুল"], 1, "ব্রিটিশরা ওকের বদলে পাইন রোপণ করেছিল।"),
];

export const INDGEO_CH5 = {
  id: "ch-indgeo-05",
  moduleId: "mod-indian-geography",
  slug: "natural-vegetation",
  chapterNumber: 5,
  sortOrder: 50,
  readTimeMinutes: 24,
  title: "Natural Vegetation of India",
  summary:
    "India is a mega-biodiversity nation hosting two of the world's 36 biodiversity hotspots — the Western Ghats and the Eastern Himalayas. This chapter covers ISFR 2023 data, all five vegetation types, mangrove adaptations, montane zonation, state rankings, and social forestry.",
  contentHtml: CH5_EN_HTML,
  keyTakeaways: CH5_EN_TAKEAWAYS,
  quiz: CH5_QUIZ_EN,
  bnContent: {
    title: "ভারতের স্বাভাবিক উদ্ভিদ",
    summary:
      "ভারত একটি মেগা-জীববৈচিত্র্য দেশ যেখানে বিশ্বের ৩৬টি হটস্পটের মধ্যে দুটি — পশ্চিমঘাট ও পূর্ব হিমালয় অবস্থিত। এই অধ্যায়ে ISFR 2023 তথ্য, ৫ ধরনের অরণ্য, ম্যানগ্রোভ অভিযোজন, পার্বত্য উদ্ভিদ ও সামাজিক বনসৃজন আলোচনা করা হয়েছে।",
    contentHtml: CH5_BN_HTML,
    keyTakeaways: CH5_BN_TAKEAWAYS,
    quiz: CH5_QUIZ_BN,
  },
};

// ===========================================================================
// CHAPTER 6 — Soils of India (PDF p. 84–92, sections 6.1–6.4)
// FULL 1:1 EN + BN + FULL QUICK MCQ RECALL (p. 91–92) + SOIL PROFILE SVG
// ===========================================================================

const CH6_EN_HTML = `<div class="hand-sheet">
  <div class="hand-sticky">
    <span class="hand-sticky-title">REMEMBER · Key Soil Science Terms</span>
    <ul class="hand-list hand-arrow">
      <li><strong>Pedology</strong> = Science of soil | <strong>Edaphology</strong> = Study of soil in relation to crops</li>
      <li><strong>Soil Profile:</strong> Cross-section showing horizons — <strong>A</strong> (Topsoil, most fertile) | <strong>B</strong> (Subsoil) | <strong>C</strong> (Parent rock / Regolith)</li>
      <li><strong>Climate</strong> is the MOST IMPORTANT factor in soil formation; takes hundreds–thousands of years for 1 cm of topsoil.</li>
      <li><strong>Earthworms</strong> = &ldquo;Nature&apos;s plough&rdquo; — improve aeration &amp; drainage.</li>
    </ul>
  </div>
  [[visual:indgeo-soil-profile]]

  <h2 class="hand-sec">6.1 Factors Affecting Soil Formation</h2>
  <table class="hand-table">
    <thead><tr><th>Factor</th><th>Effect on Soil</th></tr></thead>
    <tbody>
      <tr><td><strong>Climate (most important)</strong></td><td>High temp &rarr; faster chemical weathering; High rain &rarr; leaching; Low rain &rarr; salinization</td></tr>
      <tr><td><strong>Parent Material (Bedrock)</strong></td><td>Granite &rarr; sandier soils; Basalt &rarr; clay-rich, fertile black soils</td></tr>
      <tr><td><strong>Relief (Topography)</strong></td><td>Steep slopes &rarr; erosion (thin soils); gentle slopes &rarr; organic matter accumulation</td></tr>
      <tr><td><strong>Vegetation &amp; Biota</strong></td><td>Roots break rock; humus from decay; microbes release nutrients; earthworms aerate</td></tr>
      <tr><td><strong>Time</strong></td><td>Older soil = more mature profile with distinct horizons</td></tr>
      <tr><td><strong>Human Activity</strong></td><td>Farming, deforestation, urbanization &rarr; erosion; excessive irrigation &rarr; salinization</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">6.2 The 8 Types of Indian Soils (ICAR Classification)</h2>
  <h3 class="hand-sub">Type 1 — Alluvial Soil (&gt;40% of India — Most Common)</h3>
  <p>Found in Northern Plains &amp; Coastal Plains (UP, Bihar, WB, Punjab, Haryana, Rajasthan parts, coastal AP, TN, Odisha).</p>
  <table class="hand-table">
    <thead><tr><th>Aspect</th><th>Khadar (Newer)</th><th>Bhangar (Older)</th></tr></thead>
    <tbody>
      <tr><td><strong>Location</strong></td><td>Near river channels; lower lying</td><td>Away from channels; higher terraces</td></tr>
      <tr><td><strong>Alluvium</strong></td><td>Renewed annually by floods; finer</td><td>Older alluvium; coarser texture</td></tr>
      <tr><td><strong>Fertility</strong></td><td><strong>MORE fertile</strong></td><td>Less fertile; contains <strong>Kankar nodules (CaCO₃)</strong></td></tr>
    </tbody>
  </table>
  <ul class="hand-list hand-check">
    <li><strong>Rich in:</strong> Potash, Lime, Phosphoric acid | <strong>Poor in:</strong> Nitrogen, Humus | <strong>Crops:</strong> Sugarcane, Rice, Wheat, Maize, Pulses (&ldquo;Breadbasket of India&rdquo;).</li>
  </ul>

  <h3 class="hand-sub">Type 2 — Black Soil (Regur / Cotton Soil)</h3>
  <ul class="hand-list hand-check">
    <li><strong>Regions:</strong> Maharashtra, Saurashtra (Gujarat), MP, CG, Godavari &amp; Krishna valleys, parts of Karnataka, Telangana, AP, TN, Malwa.</li>
    <li><strong>Origin:</strong> Weathering of <strong>Deccan Trap basaltic lava</strong> (~65 mya). Colour from <strong>Titaniferous magnetite</strong>.</li>
    <li><strong>Rich in:</strong> Mg, Potash, Iron, Lime, Alumina, Ca | <strong>Poor in:</strong> Phosphoric content, Nitrogen, Organic matter.</li>
    <li><strong>Self-ploughing:</strong> Deep cracks when dry aerate lower layers; high water retention (rain-fed cultivation). <strong>Crops:</strong> Cotton, Sugarcane, Pulses, Jowar, Linseed, Groundnut.</li>
  </ul>

  <h3 class="hand-sub">Type 3 — Red and Yellow Soil (2nd Most Common)</h3>
  <ul class="hand-list hand-check">
    <li><strong>Regions:</strong> Eastern &amp; southern Deccan Plateau; piedmont of W Ghats (TN, AP, Telangana, Karnataka, MH, Odisha, CG, Jharkhand, WB).</li>
    <li><strong>Origin:</strong> Crystalline igneous rocks (granite, gneiss). <strong>RED:</strong> Ferric oxide (iron). <strong>YELLOW:</strong> Hydrated iron (Odisha, CG).</li>
    <li><strong>Rich in:</strong> Iron, Potash | <strong>Poor in:</strong> N, P, Humus, Lime. Porous, friable; low water retention. <strong>Crops:</strong> Wheat, Cotton, Pulses, Tobacco, Oilseeds, Potato, Groundnut.</li>
  </ul>

  <h3 class="hand-sub">Type 4 — Laterite Soil</h3>
  <ul class="hand-list hand-check">
    <li>Latin <em>&lsquo;Later&rsquo;</em> = <strong>BRICK</strong> (hardens like brick when dry due to iron). Formed by <strong>intense leaching</strong> in high temp + heavy alternating wet/dry rain (iron &amp; aluminium oxides remain).</li>
    <li><strong>Regions:</strong> Kerala, Karnataka, AP, TN, W Ghats (MH), Odisha, WB, NE India (Assam, Meghalaya), Rajmahal Hills.</li>
    <li><strong>ACIDIC</strong> (low pH); poor in organic matter, N, P, Ca, Potash. Used as building blocks in Kerala &amp; TN. <strong>Crops:</strong> Tea (Assam, Darjeeling), Coffee (Coorg, Chikmagalur), Cashew, Rubber, Coconut.</li>
  </ul>

  <h3 class="hand-sub">Type 5 — Arid / Desert Soil</h3>
  <ul class="hand-list hand-check">
    <li><strong>Regions:</strong> W Rajasthan, S Punjab, W Haryana, Kachchh. Sandy, saline, porous; lacks moisture, humus, N.</li>
    <li><strong>Distinguishing Feature:</strong> <strong>Phosphorous is ADEQUATE.</strong> Kankar nodules near surface (capillary action).</li>
    <li>Transformed by <strong>Indira Gandhi Canal</strong>. <strong>Crops:</strong> Millets (Bajra), Guar, Fodder, irrigated Wheat.</li>
  </ul>

  <h3 class="hand-sub">Type 6 — Saline Soil (Usar / Reh / Kallar / Rakar)</h3>
  <ul class="hand-list hand-check">
    <li><strong>Regions:</strong> Rajasthan, Punjab, UP, Haryana, Kachchh (Gujarat), MH, waterlogged deltas.</li>
    <li>High <strong>Na, K, Mg salts</strong>; white/grey crystalline crust; <strong>INFERTILE</strong>. Caused by over-irrigation, poor drainage, seawater intrusion.</li>
    <li><strong>Reclamation:</strong> <strong>Gypsum (CaSO₄)</strong> application, freshwater leaching, salt-tolerant crops.</li>
  </ul>

  <h3 class="hand-sub">Type 7 — Peaty / Marshy Soil</h3>
  <ul class="hand-list hand-check">
    <li><strong>Regions:</strong> Coastal Odisha, Sundarbans (WB), Bihar, UP, <strong>Kuttanad (Kerala)</strong>, Uttarakhand, Himachal.</li>
    <li><strong>RICHEST in humus (40–50% organic matter)</strong>; highly acidic, waterlogged, black/dark brown.</li>
    <li><strong>Kuttanad (Kerala):</strong> Famous below sea-level rice cultivation (&ldquo;Rice Bowl of Kerala&rdquo;).</li>
  </ul>

  <h3 class="hand-sub">Type 8 — Forest / Mountain Soil</h3>
  <ul class="hand-list hand-check">
    <li><strong>Regions:</strong> Himalayas, Western Ghats, Eastern Ghats. Variable, rich in leaf-litter organic matter, often acidic.</li>
    <li><strong>Valley sides (loamy/silty):</strong> Rice &amp; Wheat. <strong>Upper slopes (coarse-grained):</strong> Horticulture — Apple, Pear, Walnut, Cherry, Peach.</li>
  </ul>

  <h2 class="hand-sec">6.3 Soil Types — Summary Table</h2>
  <table class="hand-table">
    <thead><tr><th>Soil Type</th><th>Most Common In</th><th>Best Crops</th><th>Key Features</th></tr></thead>
    <tbody>
      <tr><td><strong>Alluvial</strong></td><td>Northern Plains (40%+)</td><td>Wheat, Rice, Sugarcane</td><td>Khadar + Bhangar (Kankar); low N, humus</td></tr>
      <tr><td><strong>Black / Regur</strong></td><td>Deccan Trap region</td><td>Cotton, Sugarcane, Jowar</td><td>Self-ploughing; high moisture; basalt</td></tr>
      <tr><td><strong>Red &amp; Yellow</strong></td><td>E &amp; S Deccan</td><td>Wheat, Cotton, Pulses, Groundnut</td><td>Iron-rich; porous; granite/gneiss</td></tr>
      <tr><td><strong>Laterite</strong></td><td>W Ghats, Kerala, NE India</td><td>Tea, Coffee, Cashew, Rubber</td><td>Acidic; leaching; hardens like brick</td></tr>
      <tr><td><strong>Arid / Desert</strong></td><td>W Rajasthan</td><td>Millets, Guar, Fodder</td><td>Sandy; adequate P; Kankar near surface</td></tr>
      <tr><td><strong>Saline (Usar)</strong></td><td>UP, Punjab, Haryana, Raj</td><td>Salt-tolerant only</td><td>White salt crust; reclaim with gypsum</td></tr>
      <tr><td><strong>Peaty / Marshy</strong></td><td>Odisha coast, Kerala, WB</td><td>Rice (after drainage)</td><td>Highest humus (40–50%); acidic</td></tr>
      <tr><td><strong>Forest / Mountain</strong></td><td>Himalayas, W Ghats</td><td>Rice, Wheat; Apple, Walnut</td><td>Varies with altitude; leaf litter humus</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">6.4 Soil Degradation</h2>
  <p>Decline in soil quality/health; excessive degradation leads to <strong>desertification</strong>.</p>
  <table class="hand-table">
    <thead><tr><th>Type</th><th>Cause / Process</th><th>Major Region in India</th></tr></thead>
    <tbody>
      <tr><td><strong>Soil Erosion</strong></td><td>Wind &amp; water remove topsoil; deforestation, overgrazing</td><td>Chambal ravines, NE hills, Shivalik foothills</td></tr>
      <tr><td><strong>Chemical Degradation</strong></td><td>Excess fertilizers/pesticides; salinization</td><td>Punjab, Haryana, UP (Green Revolution belt)</td></tr>
      <tr><td><strong>Physical Degradation</strong></td><td>Mining, construction, heavy machinery compaction</td><td>Jharkhand, Odisha (mining areas)</td></tr>
      <tr><td><strong>Waterlogging</strong></td><td>Excess irrigation without drainage raises water table</td><td>Punjab, Haryana, UP, coastal regions</td></tr>
      <tr><td><strong>Ravines &amp; Gullies</strong></td><td>Deep erosion channels from water runoff</td><td>Chambal, Yamuna valleys, UP</td></tr>
      <tr><td><strong>Shifting Cultivation (Jhum)</strong></td><td>Slash-and-burn &rarr; deforestation &rarr; erosion</td><td>Northeast India</td></tr>
      <tr><td><strong>Desertification</strong></td><td>Thar expanding east; Reh/Usar patches growing</td><td>Rajasthan, western India</td></tr>
    </tbody>
  </table>
  <h3 class="hand-sub">Remedies for Soil Degradation</h3>
  <ul class="hand-list hand-arrow">
    <li><strong>Contour Farming</strong> (ploughing along hill contours) &middot; <strong>Terracing</strong> (level steps on hillsides) &middot; <strong>Windbreaks / Shelterbelts</strong> (tree rows, Rajasthan) &middot; <strong>Afforestation</strong> &middot; <strong>Crop Rotation</strong> &middot; <strong>Cover Crops</strong> &middot; <strong>Gypsum Application</strong> (saline soils) &middot; <strong>Drip Irrigation</strong> (reduces waterlogging &amp; salinization).</li>
  </ul>

  <h3 class="hand-sub">&#9889; Quick MCQ Recall — Soils of India (p. 91–92)</h3>
  <table class="hand-table">
    <thead><tr><th>Fact / Question</th><th>Answer</th></tr></thead>
    <tbody>
      <tr><td>Most widespread soil of India</td><td>Alluvial soil (&gt;40% area)</td></tr>
      <tr><td>Alluvial soil classification</td><td>Khadar (newer, fertile) + Bhangar (older, Kankar nodules)</td></tr>
      <tr><td>Kankar nodules are</td><td>Calcium carbonate (CaCO₃) concretions in Bhangar/Arid soil</td></tr>
      <tr><td>Black soil also called / formed from</td><td>Regur / Cotton soil · Deccan Trap basaltic lava rocks</td></tr>
      <tr><td>Self-ploughing soil</td><td>Black / Regur soil</td></tr>
      <tr><td>Red colour in soil due to</td><td>Ferric oxide (iron)</td></tr>
      <tr><td>Red soil formed from</td><td>Crystalline igneous rocks (granite, gneiss)</td></tr>
      <tr><td>Laterite name from / properties</td><td>Latin &lsquo;Later&rsquo; = brick · Acidic, leaching, Fe–Al oxides remain</td></tr>
      <tr><td>Crops on laterite soil</td><td>Tea, Coffee, Cashew, Rubber, Coconut</td></tr>
      <tr><td>Desert soil has adequate</td><td>Phosphorous</td></tr>
      <tr><td>Saline soil reclamation / also called</td><td>Gypsum (CaSO₄) / Usar, Reh, Kallar, Rakar</td></tr>
      <tr><td>Highest humus content soil</td><td>Peaty / Marshy soil (40–50%)</td></tr>
      <tr><td>Below sea-level rice cultivation</td><td>Kuttanad, Kerala (peaty soil)</td></tr>
      <tr><td>Pedology / Edaphology</td><td>Science of soil / Study of soil in relation to crops</td></tr>
      <tr><td>Most important soil formation factor</td><td>Climate</td></tr>
      <tr><td>Earthworms called</td><td>&ldquo;Nature&apos;s plough&rdquo;</td></tr>
      <tr><td>Shifting cultivation in NE India</td><td>Jhum cultivation</td></tr>
    </tbody>
  </table>
</div>`;

const CH6_BN_HTML = `<div class="hand-sheet">
  <div class="hand-sticky">
    <span class="hand-sticky-title">মনে রাখুন · মৃত্তিকা বিজ্ঞানের পরিভাষা</span>
    <strong>পেডোলজি</strong> = মৃত্তিকা বিজ্ঞান | <strong>এডাফোলজি</strong> = ফসলের সাথে মৃত্তিকার সম্পর্ক | স্তর: A (শীর্ষ মৃত্তিকা), B (উপ-মৃত্তিকা), C (মূল শিলা) | <strong>জলবায়ু</strong> সর্বাধিক গুরুত্বপূর্ণ উপাদান | কেঁচো = &ldquo;প্রকৃতির লাঙল&rdquo;।
  </div>
  [[visual:indgeo-soil-profile]]

  <h2 class="hand-sec">6.1 মৃত্তিকা গঠনের উপাদান</h2>
  <table class="hand-table">
    <thead><tr><th>উপাদান</th><th>প্রভাব</th></tr></thead>
    <tbody>
      <tr><td><strong>জলবায়ু (সর্বাধিক গুরুত্বপূর্ণ)</strong></td><td>উচ্চ তাপ &rarr; দ্রুত রাসায়নিক বিচূর্ণীভবন; অধিক বৃষ্টি &rarr; লিচিং; কম বৃষ্টি &rarr; লবণাক্ততা</td></tr>
      <tr><td><strong>মূল শিলা</strong></td><td>গ্রানাইট &rarr; বালুকাময়; ব্যাসল্ট &rarr; কাদামাটি-সমৃদ্ধ কৃষ্ণ মৃত্তিকা</td></tr>
      <tr><td><strong>ভূপ্রকৃতি</strong></td><td>খাড়া ঢালে ক্ষয়; মৃদু ঢালে জৈব পদার্থ সঞ্চয়</td></tr>
      <tr><td><strong>উদ্ভিদ ও জীবজগৎ</strong></td><td>মূল শিলা ভাঙে; হিউমাস যোগ হয়; কেঁচো বায়ুচলাচল বাড়ায়</td></tr>
      <tr><td><strong>সময় ও মানুষ</strong></td><td>পুরনো মাটিতে সুস্পষ্ট স্তর; বননিধন ও অতিরিক্ত সেচে অবক্ষয়</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">6.2 ভারতের 8 প্রকার মৃত্তিকা (ICAR শ্রেণিবিভাগ)</h2>
  <table class="hand-table">
    <thead><tr><th>মৃত্তিকার ধরন</th><th>প্রধান অঞ্চল</th><th>ফসল</th><th>প্রধান বৈশিষ্ট্য</th></tr></thead>
    <tbody>
      <tr><td><strong>১. পলি (&gt;40%)</strong></td><td>উত্তর ও উপকূলীয় সমভূমি</td><td>ধান, গম, আখ, ডাল</td><td><strong>খাদার</strong> (নতুন, অতি উর্বর) + <strong>ভাঙর</strong> (পুরনো, কঙ্কর CaCO₃); N ও হিউমাস কম</td></tr>
      <tr><td><strong>২. কৃষ্ণ / রেগুর</strong></td><td>দাক্ষিণাত্য ট্র্যাপ (MH, MP, GJ)</td><td>তুলা, আখ, জোয়ার, বাদাম</td><td>ব্যাসল্ট লাভা; <strong>টাইটানিফেরাস ম্যাগনেটাইট</strong>; <strong>স্ব-কর্ষণ</strong> ও উচ্চ জলধারণ</td></tr>
      <tr><td><strong>৩. লাল ও হলুদ</strong></td><td>পূ. ও দ. দাক্ষিণাত্য (TN, AP, OD)</td><td>গম, তুলা, ডাল, তামাক</td><td>গ্রানাইট/নিস; লাল = ফেরিক অক্সাইড, হলুদ = আর্দ্র লোহা</td></tr>
      <tr><td><strong>৪. ল্যাটেরাইট</strong></td><td>পশ্চিমঘাট, কেরালা, উ.–পূ. ভারত</td><td>চা, কফি, কাজু, রবার</td><td>লাতিন <em>Later</em> = ইট; প্রবল বর্ষায় লিচিং; <strong>আম্লিক</strong></td></tr>
      <tr><td><strong>৫. মরু মৃত্তিকা</strong></td><td>পশ্চিম রাজস্থান, কচ্ছ</td><td>বাজরা, গুয়ার, পশুখাদ্য</td><td>বালুকাময়, কঙ্কর; <strong>ফসফরাস পর্যাপ্ত</strong>; ইন্দিরা গান্ধী খাল</td></tr>
      <tr><td><strong>৬. লবণাক্ত (উসার/রেহ)</strong></td><td>UP, পাঞ্জাব, হরিয়ানা, রাজস্থান</td><td>লবণসহিষ্ণু ফসল</td><td>Na, K, Mg লবণ; অনুর্বর; প্রতিকার <strong>জিপসাম (CaSO₄)</strong></td></tr>
      <tr><td><strong>৭. পিট / জলাভূমি</strong></td><td>ওড়িশা, সুন্দরবন, <strong>কুট্টানাড (কেরালা)</strong></td><td>ধান (নিষ্কাশন পর)</td><td><strong>সর্বাধিক হিউমাস (40–50%)</strong>, আম্লিক; সমুদ্রপৃষ্ঠের নিচে চাষ</td></tr>
      <tr><td><strong>৮. পার্বত্য / অরণ্য</strong></td><td>হিমালয়, পশ্চিম ও পূর্বঘাট</td><td>ধান/গম; আপেল, আখরোট</td><td>উচ্চতা ভেদে ভিন্ন; পাতা-পচা হিউমাস সমৃদ্ধ</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">6.3 মৃত্তিকার সারসংক্ষেপ ছক</h2>
  <p>পলি (&gt;40%, সর্বাধিক বিস্তৃত) &rarr; লাল ও হলুদ (২য় সর্বাধিক) &rarr; কৃষ্ণ/রেগুর (কার্পাস) &rarr; ল্যাটেরাইট (ইট/লিচিং) &rarr; মরু (ফসফরাস পর্যাপ্ত) &rarr; লবণাক্ত (জিপসাম) &rarr; পিট (40–50% হিউমাস) &rarr; পার্বত্য (ফল চাষ)।</p>

  <h2 class="hand-sec">6.4 মৃত্তিকা অবক্ষয় ও প্রতিকার</h2>
  <table class="hand-table">
    <thead><tr><th>ধরন</th><th>কারণ ও অঞ্চল</th></tr></thead>
    <tbody>
      <tr><td><strong>মৃত্তিকা ক্ষয় / গালি ক্ষয়</strong></td><td>জল ও বায়ু (চম্বল খাদ, শিবালিক, উ.–পূ. পাহাড়)</td></tr>
      <tr><td><strong>রাসায়নিক অবক্ষয় ও জলাবদ্ধতা</strong></td><td>অতিরিক্ত সার ও সেচ (পাঞ্জাব, হরিয়ানা, UP)</td></tr>
      <tr><td><strong>ভৌত অবক্ষয়</strong></td><td>খনি ও যন্ত্রপাতি (ঝাড়খণ্ড, ওড়িশা)</td></tr>
      <tr><td><strong>ঝুম চাষ ও মরুকরণ</strong></td><td>উত্তর-পূর্ব ভারত ও রাজস্থান</td></tr>
    </tbody>
  </table>
  <p><strong>প্রতিকার:</strong> সমোন্নতি চাষ (Contour), ধাপ চাষ (Terracing), বায়ুরোধক বৃক্ষসারি, বনায়ন, শস্য আবর্তন, আচ্ছাদন ফসল, জিপসাম প্রয়োগ ও ড্রিপ সেচ।</p>

  <h3 class="hand-sub">&#9889; দ্রুত MCQ পুনরাবৃত্তি (p. 91–92)</h3>
  <table class="hand-table">
    <thead><tr><th>তথ্য</th><th>উত্তর</th></tr></thead>
    <tbody>
      <tr><td>সর্বাধিক বিস্তৃত মৃত্তিকা</td><td>পলি (&gt;40%)</td></tr>
      <tr><td>স্ব-কর্ষণযুক্ত মৃত্তিকা / মূল শিলা</td><td>কৃষ্ণ (রেগুর) / দাক্ষিণাত্য ব্যাসল্ট</td></tr>
      <tr><td>লবণাক্ত মাটির প্রতিকার</td><td>জিপসাম (CaSO₄)</td></tr>
      <tr><td>সর্বাধিক হিউমাসযুক্ত মৃত্তিকা</td><td>পিট / জলাভূমি (40–50%)</td></tr>
      <tr><td>প্রকৃতির লাঙল</td><td>কেঁচো</td></tr>
    </tbody>
  </table>
</div>`;

const CH6_EN_TAKEAWAYS = [
  "ICAR classifies Indian soils into 8 types.",
  "Alluvial = most widespread (>40%); Khadar (new) is more fertile than Bhangar (old).",
  "Black (Regur) soil = basalt origin, self-ploughing, best for cotton.",
  "Red soil colour = iron oxide; laterite forms by leaching in high rain.",
  "Peaty soil = high organic matter (Kerala, Sundarbans); saline soil = Rann of Kutch.",
  "Gully erosion → ravines of Chambal; remedy: contour ploughing, terracing.",
];

const CH6_BN_TAKEAWAYS = [
  "ICAR ভারতীয় মৃত্তিকাকে 8 ভাগে ভাগ করেছে।",
  "পলি = সর্বাধিক বিস্তৃত (>40%); খাদার (নতুন) ভাঙর (পুরনো) অপেক্ষা অধিক উর্বর।",
  "কৃষ্ণ (রেগুর) মৃত্তিকা = ব্যাসল্ট উৎস, স্ব-কর্ষণযুক্ত, তুলার জন্য সেরা।",
  "লাল মাটির রঙ = ফেরিক অক্সাইড; ল্যাটেরাইট অধিক বর্ষায় লিচিংয়ে গঠিত।",
  "পিট মাটি = অধিক জৈব পদার্থ (কেরালা, সুন্দরবন); লবণাক্ত = কচ্ছের রণ।",
  "গালি ক্ষয় → চম্বলের খাদ; প্রতিকার: সমোন্নতি চাষ ও ধাপ চাষ।",
];

const CH6_QUIZ_EN = [
  pyq("SSC CGL · 2023 · Shift 2", "Which soil type is the most widespread in India, covering over 40% of total area?", ["Black soil", "Red soil", "Alluvial soil", "Laterite soil"], 2, "Alluvial soil covers >40% of India (Northern & Coastal Plains)."),
  pyq("RRB NTPC · 2021 · Shift 1", "Which soil is famous for its 'self-ploughing' characteristic when dry?", ["Alluvial", "Black (Regur)", "Red", "Arid"], 1, "Black/Regur soil develops deep cracks when dry, aerating lower layers."),
  pyq("SSC CHSL · 2022 · Shift 1", "The red colour of Red Soil is primarily due to the presence of:", ["Titaniferous magnetite", "Ferric oxide (iron)", "Calcium carbonate", "Humus"], 1, "High ferric oxide (iron) gives Red soil its colour; hydrated iron makes it yellow."),
  pyq("SSC CGL · 2022 · Shift 3", "Which chemical is commonly applied to reclaim saline/sodic (Usar/Reh) soils?", ["Urea", "Gypsum (CaSO₄)", "Potash", "DDT"], 1, "Gypsum (CaSO₄) and freshwater leaching reclaim saline/alkaline soils."),
  pyq("IB ACIO · 2021 · Shift 2", "Which soil has the highest humus (organic matter) content (40–50%)?", ["Alluvial", "Black", "Peaty / Marshy", "Laterite"], 2, "Peaty/Marshy soil contains 40–50% organic matter (e.g., Kuttanad, Kerala)."),
  pyq("SSC MTS · 2023 · Shift 2", "The name 'Laterite' is derived from the Latin word 'Later', meaning:", ["Sand", "Brick", "Iron", "Clay"], 1, "Laterite hardens like a brick when exposed to air due to iron oxides."),
  pyq("RRB Group D · 2022 · Shift 1", "Kankar nodules found in Bhangar and Arid soils are concretions of:", ["Sodium chloride", "Calcium carbonate (CaCO₃)", "Iron oxide", "Magnesium sulphate"], 1, "Kankar are nodular CaCO₃ concretions."),
  pyq("SSC CPO · 2022 · Shift 2", "What is the study of soil specifically in relation to crop growth called?", ["Pedology", "Edaphology", "Geology", "Agronomy"], 1, "Pedology = science of soil; Edaphology = soil in relation to crops."),
  pyq("SSC CGL · 2021 · Shift 1", "Which nutrient is ADEQUATE in Arid/Desert soil, distinguishing it from other poor soils?", ["Nitrogen", "Humus", "Phosphorous", "Moisture"], 2, "Arid soil has adequate phosphorous despite lacking humus and nitrogen."),
  pyq("SSC CHSL · 2023 · Shift 2", "Kuttanad in Kerala is famous for below sea-level rice cultivation on which soil type?", ["Alluvial", "Black", "Peaty / Marshy", "Laterite"], 2, "Kuttanad ('Rice Bowl of Kerala') uses drained peaty/marshy soils."),
  pyq("RRB NTPC · 2021 · Shift 2", "Black (Regur) soil is formed from the weathering of:", ["Granite & Gneiss", "Deccan Trap basaltic lava", "Limestone", "Sandstone"], 1, "Deccan Trap basaltic lava (~65 mya) weathered to form Regur soil."),
  pyq("SSC CGL · 2023 · Shift 1", "Which factor is considered the MOST IMPORTANT in soil formation?", ["Time", "Relief", "Climate", "Human activity"], 2, "Climate drives weathering, leaching, and salinization rates."),
  pyq("SSC GD · 2022 · Shift 2", "Which river valley is most famous for ravines and gully erosion in India?", ["Kaveri", "Chambal", "Luni", "Periyar"], 1, "Chambal ravines are India's classic example of gully erosion."),
  prac("The black colour of Regur soil is attributed to:", ["Organic humus", "Titaniferous magnetite", "Ferric hydroxide", "Gypsum"], 1, "Titaniferous magnetite contributes to Black soil's dark colour."),
  prac("Which horizon of a soil profile represents the most fertile topsoil?", ["A Horizon", "B Horizon", "C Horizon", "R Horizon"], 0, "A Horizon = Topsoil (most fertile); B = Subsoil; C = Parent rock/Regolith."),
  prac("ICAR classifies Indian soils into how many major types?", ["5", "6", "8", "12"], 2, "ICAR classifies Indian soils into 8 types."),
  prac("Which farming practice is specifically used in Rajasthan to check wind erosion?", ["Terracing", "Windbreaks / Shelterbelts", "Jhum cultivation", "Flood irrigation"], 1, "Rows of trees (shelterbelts/windbreaks) slow wind erosion in Rajasthan."),
  prac("Earthworms are commonly referred to as:", ["Nature's filter", "Nature's plough", "Nature's sponge", "Nature's pump"], 1, "Earthworms improve soil aeration and drainage ('Nature's plough')."),
];

const CH6_QUIZ_BN = [
  pyq("SSC CGL · 2023 · Shift 2", "ভারতে সর্বাধিক বিস্তৃত মৃত্তিকা কোনটি (40%-এর বেশি)?", ["কৃষ্ণ মৃত্তিকা", "লাল মৃত্তিকা", "পলি মৃত্তিকা", "ল্যাটেরাইট"], 2, "পলি মৃত্তিকা ভারতের 40%-এর বেশি এলাকা জুড়ে রয়েছে।"),
  pyq("RRB NTPC · 2021 · Shift 1", "কোন মৃত্তিকাকে 'স্ব-কর্ষণযুক্ত' (self-ploughing) মৃত্তিকা বলে?", ["পলি", "কৃষ্ণ (রেগুর)", "লাল", "মরু"], 1, "শুকিয়ে গেলে গভীর ফাটল ধরায় রেগুর মাটি স্ব-কর্ষণযুক্ত।"),
  pyq("SSC CHSL · 2022 · Shift 1", "লাল মৃত্তিকার লাল রঙের প্রধান কারণ কী?", ["টাইটানিফেরাস ম্যাগনেটাইট", "ফেরিক অক্সাইড (লোহা)", "ক্যালসিয়াম কার্বনেট", "হিউমাস"], 1, "ফেরিক অক্সাইডের আধিক্যে লাল রঙ হয়।"),
  pyq("SSC CGL · 2022 · Shift 3", "লবণাক্ত (উসার/রেহ) মৃত্তিকা পুনরুদ্ধারে কী ব্যবহৃত হয়?", ["ইউরিয়া", "জিপসাম (CaSO₄)", "পটাশ", "DDT"], 1, "জিপসাম প্রয়োগ ও মিষ্টি জল ধৌতকরণে লবণাক্ত মাটি পুনরুদ্ধার হয়।"),
  pyq("IB ACIO · 2021 · Shift 2", "কোন মৃত্তিকায় হিউমাসের পরিমাণ সর্বাধিক (40–50%)?", ["পলি", "কৃষ্ণ", "পিট / জলাভূমি", "ল্যাটেরাইট"], 2, "পিট/জলাভূমি মাটিতে 40–50% জৈব পদার্থ থাকে।"),
  pyq("SSC MTS · 2023 · Shift 2", "লাতিন শব্দ 'Later' (যার থেকে Laterite নাম) অর্থ কী?", ["বালি", "ইট", "লোহা", "কাদা"], 1, "বাতাসের সংস্পর্শে ইটের মতো শক্ত হয়।"),
  pyq("RRB Group D · 2022 · Shift 1", "ভাঙর ও মরু মাটির কঙ্কর আসলে কী?", ["সোডিয়াম ক্লোরাইড", "ক্যালসিয়াম কার্বনেট (CaCO₃)", "আয়রন অক্সাইড", "ম্যাগনেসিয়াম সালফেট"], 1, "কঙ্কর হলো CaCO₃ দানা।"),
  pyq("SSC CPO · 2022 · Shift 2", "ফসল উৎপাদনের সাথে সম্পর্কিত মৃত্তিকা চর্চাকে কী বলে?", ["পেডোলজি", "এডাফোলজি", "ভূতত্ত্ব", "কৃষিবিদ্যা"], 1, "এডাফোলজি = ফসলের সাথে মৃত্তিকার সম্পর্ক।"),
  pyq("SSC CGL · 2021 · Shift 1", "মরু মৃত্তিকায় কোন পুষ্টি উপাদান পর্যাপ্ত থাকে?", ["নাইট্রোজেন", "হিউমাস", "ফসফরাস", "আর্দ্রতা"], 2, "মরু মাটিতে ফসফরাস পর্যাপ্ত পরিমাণে থাকে।"),
  pyq("SSC CHSL · 2023 · Shift 2", "কেরালার কুট্টানাডে সমুদ্রপৃষ্ঠের নিচে কোন মাটিতে ধান চাষ হয়?", ["পলি", "কৃষ্ণ", "পিট / জলাভূমি", "ল্যাটেরাইট"], 2, "জলাভূমি/পিট মাটিতে ধান চাষ হয়।"),
  pyq("RRB NTPC · 2021 · Shift 2", "কৃষ্ণ (রেগুর) মৃত্তিকা কোন শিলা থেকে গঠিত?", ["গ্রানাইট ও নিস", "দাক্ষিণাত্য ট্র্যাপ ব্যাসল্ট লাভা", "চুনাপাথর", "বেলেপাথর"], 1, "দাক্ষিণাত্য ব্যাসল্ট লাভার ক্ষয়ে গঠিত।"),
  pyq("SSC CGL · 2023 · Shift 1", "মৃত্তিকা গঠনে সর্বাধিক গুরুত্বপূর্ণ উপাদান কোনটি?", ["সময়", "ভূপ্রকৃতি", "জলবায়ু", "মানুষ"], 2, "জলবায়ু সবচেয়ে গুরুত্বপূর্ণ উপাদান।"),
  pyq("SSC GD · 2022 · Shift 2", "ভারতে খাদ ও গালি ক্ষয়ের জন্য কোন নদী উপত্যকা বিখ্যাত?", ["কাবেরী", "চম্বল", "লুনি", "পেরিয়ার"], 1, "চম্বল উপত্যকার খাদ বিখ্যাত।"),
  prac("রেগুর মাটির কালো রঙের কারণ কী?", ["জৈব হিউমাস", "টাইটানিফেরাস ম্যাগনেটাইট", "ফেরিক হাইড্রোক্সাইড", "জিপসাম"], 1, "টাইটানিফেরাস ম্যাগনেটাইটের কারণে কালো রঙ হয়।"),
  prac("মৃত্তিকা প্রোফাইলের কোন স্তরটি সবচেয়ে উর্বর শীর্ষ মৃত্তিকা?", ["A দিগন্ত", "B দিগন্ত", "C দিগন্ত", "R দিগন্ত"], 0, "A দিগন্ত = শীর্ষ মৃত্তিকা (সর্বাধিক উর্বর)।"),
  prac("ICAR ভারতীয় মৃত্তিকাকে কয়টি ভাগে ভাগ করেছে?", ["5", "6", "8", "12"], 2, "ICAR ৮টি প্রধান শ্রেণিতে ভাগ করেছে।"),
  prac("রাজস্থানে বায়ু ক্ষয় রোধে কোন পদ্ধতি ব্যবহৃত হয়?", ["ধাপ চাষ", "বায়ুরোধক বৃক্ষসারি (Shelterbelts)", "ঝুম চাষ", "প্লাবন সেচ"], 1, "গাছের সারি বায়ুর গতি ও ক্ষয় কমায়।"),
  prac("কেঁচোকে কী বলা হয়?", ["প্রকৃতির ছাঁকনি", "প্রকৃতির লাঙল", "প্রকৃতির স্পঞ্জ", "প্রকৃতির পাম্প"], 1, "বায়ুচলাচল ও নিষ্কাশন বাড়ায় বলে 'প্রকৃতির লাঙল' বলে।"),
];

export const INDGEO_CH6 = {
  id: "ch-indgeo-06",
  moduleId: "mod-indian-geography",
  slug: "soils-of-india",
  chapterNumber: 6,
  sortOrder: 60,
  readTimeMinutes: 22,
  title: "Soils of India",
  summary:
    "Soil is the uppermost layer of the Earth's crust capable of supporting plant life. This chapter covers soil formation factors, all 8 ICAR soil types in India, a quick summary table, and soil degradation types with remedies.",
  contentHtml: CH6_EN_HTML,
  keyTakeaways: CH6_EN_TAKEAWAYS,
  quiz: CH6_QUIZ_EN,
  bnContent: {
    title: "ভারতের মৃত্তিকা",
    summary:
      "মৃত্তিকা পৃথিবীর ভূত্বকের উপরিভাগের উদ্ভিদ-সহায়ক স্তর। এই অধ্যায়ে মৃত্তিকা গঠনের উপাদান, ICAR-এর ৮ প্রকার ভারতীয় মৃত্তিকা, সারসংক্ষেপ ছক এবং মৃত্তিকা অবক্ষয় ও প্রতিকার আলোচনা করা হয়েছে।",
    contentHtml: CH6_BN_HTML,
    keyTakeaways: CH6_BN_TAKEAWAYS,
    quiz: CH6_QUIZ_BN,
  },
};
