// Zero-skip supplemental blocks for Chapters 5–8 (EN + BN)
// Covers every remaining PDF table, row, threshold, and quick-revision sheet (p. 39–91).

export const CH5_BN_EXTRA = `
  <h2 class="hand-sec">পর্বতের পরিভাষা ও বয়স অনুযায়ী শ্রেণিবিভাগ (পূর্ণ সারণি)</h2>
  <table class="hand-table">
    <thead><tr><th>পরিভাষা</th><th>সংজ্ঞা</th><th>উদাহরণ</th></tr></thead>
    <tbody>
      <tr><td><strong>কর্ডিলেরা (Cordillera)</strong></td><td>বিভিন্ন যুগের বহু পর্বতশ্রেণির সমষ্টি</td><td>আমেরিকার পশ্চিম কর্ডিলেরা</td></tr>
      <tr><td><strong>মাউন্টেন সিস্টেম</strong></td><td>একটি ভূতাত্ত্বিক যুগে সৃষ্ট বহু পর্বতশ্রেণি</td><td>অ্যাপালেশিয়ান সিস্টেম (USA)</td></tr>
      <tr><td><strong>মাউন্টেন রেঞ্জ</strong></td><td>একই বয়স ও গঠন প্রক্রিয়া</td><td>হিমালয়</td></tr>
      <tr><td><strong>মাউন্টেন রিজ</strong></td><td>স্থানীয় ভাঁজ বা চ্যুতির সরু চূড়া</td><td>ব্লু রিজ (USA)</td></tr>
    </tbody>
  </table>
  <p><strong>বয়স অনুযায়ী ভঙ্গিল পর্বত:</strong> নবীন (হিমালয়, আল্পস, রকি, আন্দিজ) · পরিণত (পেনাইনস, অ্যাপালেশিয়ান) · প্রাচীন (আরাবল্লী, স্কটিশ হাইল্যান্ডস)। <strong>মালভূমির বৈশিষ্ট্য:</strong> অন্তঃপার্বত্য (পর্বতবেষ্টিত, সর্বোচ্চ), পাদদেশীয় (একপাশে পর্বত, অন্যপাশে সমভূমি/সমুদ্র), গম্বুজ (ম্যাগমা স্ফীতি), শিল্ড (প্রাচীন স্ফটিকাকার), আগ্নেয় (ব্যাসল্ট ফিসার লাভা), ব্যবচ্ছিন্ন (ক্ষয়জাত মেসা ও বিউট)।</p>`;

export const CH6_EN_EXTRA = `
  <h2 class="hand-sec">6.4 Processes of Erosion by Agent (Full PDF Table)</h2>
  <table class="hand-table">
    <thead><tr><th>Agent</th><th>Main Erosional Actions</th><th>Environment</th></tr></thead>
    <tbody>
      <tr><td><strong>Running Water (Fluvial)</strong></td><td>Corrasion/Abrasion (grinding), Corrosion/Solution (chemical), Hydraulic action (force of water), Attrition (particle wear)</td><td>Humid regions; most important single agent of denudation</td></tr>
      <tr><td><strong>Glaciers</strong></td><td>Plucking (ice pulls rock from bed), Abrasion (rock-embedded ice grinds surface)</td><td>Polar &amp; high-altitude regions; erodes highlands, deposits lowlands</td></tr>
      <tr><td><strong>Wind (Aeolian)</strong></td><td>Deflation (lifting loose dust), Abrasion (sandblasting), Attrition (sand grain collisions)</td><td>Arid regions (deserts cover ~1/5th of Earth&apos;s surface)</td></tr>
      <tr><td><strong>Groundwater</strong></td><td>Solution (chemical dissolving of soluble rocks)</td><td>Limestone/chalk regions &rarr; Karst topography</td></tr>
      <tr><td><strong>Waves / Marine</strong></td><td>Corrosion, Attrition, Hydraulic action, Solvent action; waves = most powerful marine agent</td><td>Coastal zones; acts on headlands &amp; cliffs</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">6.5 Cycle of Erosion Models (Dedicated Summary)</h2>
  <ul class="hand-list hand-check">
    <li><strong>W.M. Davis (American):</strong> Landforms pass through <em>Youth &rarr; Mature &rarr; Old</em> stages. Formula: <strong>Landforms = f(Structure, Process, Time)</strong>. Final low plain = <strong>Peneplain</strong> with residual <strong>Monadnocks</strong>.</li>
    <li><strong>Walther Penck (German):</strong> Criticised Davis; landforms depend on relative rates of uplift vs erosion. <strong>Primarumpf</strong> (initial uplift) &rarr; <strong>Endrumpf</strong> (final form).</li>
    <li><strong>Prof. L.C. King:</strong> Proposed <strong>Pediplanation Cycle</strong> for semi-arid regions; <strong>pediments</strong> replace peneplains.</li>
  </ul>

  <h2 class="hand-sec">6.6 Notable Volcanic Peaks &amp; 6.7 Wave / Shadow Zone Reference</h2>
  <p><strong>Notable Volcanic Peaks:</strong> <strong>Cotopaxi</strong> (South America) · <strong>Fujiyama</strong> (Japan) · <strong>Valley of Ten Thousand Smokes</strong> (Alaska). Mid-Atlantic Ridge is <strong>S-shaped</strong> running North to South Atlantic.</p>
  <table class="hand-table">
    <thead><tr><th>Wave / Zone</th><th>Type / Distance</th><th>Travel / Waves Received</th><th>Key Effect</th></tr></thead>
    <tbody>
      <tr><td><strong>P-Waves (Primary)</strong></td><td>Longitudinal · Fastest</td><td>Solid, liquid, gas</td><td>Push-pull motion; arrives first</td></tr>
      <tr><td><strong>S-Waves (Secondary)</strong></td><td>Transverse · Medium</td><td><strong>Solids ONLY</strong></td><td>Perpendicular shake; proves liquid outer core</td></tr>
      <tr><td><strong>L-Waves (Surface)</strong></td><td>Surface · Slowest</td><td>Earth&apos;s surface</td><td><strong>MOST DESTRUCTIVE</strong> ground rolling</td></tr>
      <tr><td><strong>Normal Zone</strong></td><td>0°–105°</td><td>Both P &amp; S waves</td><td>Travel normally through crust &amp; mantle</td></tr>
      <tr><td><strong>Shadow Zone</strong></td><td>105°–145°</td><td><strong>NEITHER P nor S</strong></td><td>P refracted, S blocked by liquid core</td></tr>
      <tr><td><strong>Far Zone</strong></td><td>Beyond 145°</td><td>Only P-waves</td><td>S-wave shadow zone &gt;40% of Earth&apos;s surface</td></tr>
    </tbody>
  </table>`;

export const CH6_BN_EXTRA = `
  <h2 class="hand-sec">6.3 জৈবিক আবহবিকার · 6.4 ক্ষয়ের প্রক্রিয়া (পূর্ণ সারণি) · 6.5 ক্ষয়চক্র</h2>
  <ul class="hand-list hand-check">
    <li><strong>জৈবিক আবহবিকার:</strong> (1) গর্তবাসী প্রাণী (কেঁচো, ইঁদুর) মাটি আলগা করে; (2) গাছের শিকড়ের চাপে শিলা ফাটে; (3) <strong>চিলেশন (Chelation)</strong> — জৈব অ্যাসিড খনিজ ভাঙতে সাহায্য করে; (4) পচা জৈব পদার্থ হিউমিক ও কার্বনিক অ্যাসিড তৈরি করে; (5) মূলের শ্বসনে CO₂; (6) মানবিক কার্যকলাপ (চাষাবাদ, বৃক্ষচ্ছেদন)।</li>
  </ul>
  <table class="hand-table">
    <thead><tr><th>ক্ষয়কারী শক্তি</th><th>প্রধান প্রক্রিয়াসমূহ</th><th>অঞ্চল</th></tr></thead>
    <tbody>
      <tr><td><strong>নদী (Fluvial)</strong></td><td>অবঘর্ষ (Abrasion), দ্রবণ (Corrosion), জলপ্রবাহ ক্ষয় (Hydraulic action), ঘর্ষণ (Attrition)</td><td>আর্দ্র অঞ্চল (প্রধানতম শক্তি)</td></tr>
      <tr><td><strong>হিমবাহ (Glaciers)</strong></td><td>উৎপাটন (Plucking), অবঘর্ষ (Abrasion)</td><td>মেরু ও উচ্চ পার্বত্য অঞ্চল</td></tr>
      <tr><td><strong>বায়ু (Aeolian)</strong></td><td>অপসারণ (Deflation), অবঘর্ষ (Abrasion), ঘর্ষণ (Attrition)</td><td>শুষ্ক মরুভূমি (~পৃথিবীর ১/৫ ভাগ)</td></tr>
      <tr><td><strong>ভূগর্ভস্থ জল</strong></td><td>দ্রবণ (Solution)</td><td>চুনাপাথর / কার্স্ট অঞ্চল</td></tr>
      <tr><td><strong>সমুদ্রতরঙ্গ</strong></td><td>ক্ষয়, ঘর্ষণ, জলপ্রবাহ ও দ্রবণ</td><td>উপকূলীয় অঞ্চল</td></tr>
    </tbody>
  </table>
  <p><strong>উষ্ণ প্রস্রবণ, গিজার ও ফিউমারোল:</strong> <strong>উষ্ণ প্রস্রবণ</strong> (&gt;37°C; লাদাখ, মানালি, আইসল্যান্ড) · <strong>গিজার</strong> (Old Faithful, USA — ~66 মিনিট পরপর) · <strong>ফিউমারোল</strong> (গরম বাষ্প, CO₂ ও SO₂ গ্যাসের নির্গমন)। <strong>উল্লেখযোগ্য আগ্নেয় শৃঙ্গ:</strong> কোটোপ্যাক্সি (দ. আমেরিকা), ফুজিয়ামা (জাপান), Valley of Ten Thousand Smokes (আলাস্কা)।</p>
  <table class="hand-table">
    <thead><tr><th>তরঙ্গ / ছায়া অঞ্চল</th><th>বৈশিষ্ট্য / দূরত্ব</th><th>ফলাফল</th></tr></thead>
    <tbody>
      <tr><td><strong>P / S / L তরঙ্গ</strong></td><td>দ্রুততম (সর্বত্র) / মাঝারি (কেবল কঠিন) / মন্থরতম (পৃষ্ঠ)</td><td>L-তরঙ্গ সর্বাধিক ধ্বংসাত্মক</td></tr>
      <tr><td><strong>0°–105° / 105°–145° / &gt;145°</strong></td><td>P+S উভয় / কোনোটিই নয় / কেবল P-তরঙ্গ</td><td>S-তরঙ্গের ছায়া অঞ্চল &gt;40% এলাকা</td></tr>
    </tbody>
  </table>`;

export const CH7_EN_EXTRA = `
  <h2 class="hand-sec">PDF Exam Supplements — 7.4 Extremes, 7.5 Pressure Terms, 7.6 Instruments, 7.11 Haze, 7.13 Precipitation, 7.14 Air Masses &amp; 7.18 Cyclone vs Anticyclone</h2>
  <div class="hand-row">
    <div>
      <table class="hand-table">
        <thead><tr><th>Temperature Record (7.4)</th><th>Location</th></tr></thead>
        <tbody>
          <tr><td><strong>Warmest ever recorded</strong></td><td><strong>Death Valley, USA (56.7°C, 1913)</strong>; Al-Aziziya (Libya) cancelled by WMO in 2012</td></tr>
          <tr><td><strong>Coldest ever recorded</strong></td><td><strong>Vostok, Antarctica (-89.2°C)</strong></td></tr>
          <tr><td><strong>Highest mean annual temp</strong></td><td><strong>Dalol, Ethiopia</strong></td></tr>
          <tr><td><strong>Lowest mean annual temp</strong></td><td><strong>Pole of Cold, Antarctica</strong></td></tr>
        </tbody>
      </table>
      <p><small><strong>Zonal Distribution:</strong> <strong>Torrid Zone</strong> (tropics) · <strong>Temperate Zone</strong> (mid-lat.) · <strong>Frigid Zone</strong> (polar). <strong>Pressure Terms (7.5):</strong> <em>Ridge</em> (high extending into low) · <em>Trough</em> (low extending into high) · <em>Col</em> (uniform pressure between two highs &amp; two lows). <strong>Instruments (7.6):</strong> Direction = <strong>Wind Vane / Weather Cock</strong>; Speed = <strong>Anemometer</strong> (estimated on <strong>Beaufort Scale 0–12</strong>).</small></p>
    </div>
    <div class="hand-sticky">
      <span class="hand-sticky-title">Extra Winds, Haze &amp; Cloud Names</span>
      <strong>Ghibli:</strong> Hot wind (Libya, Sirocco type)<br/>
      <strong>Berg Wind:</strong> Hot dry plateau wind (S. Africa)<br/>
      <strong>Haze (7.11):</strong> Smoke + dust, <strong>humidity &lt;75%</strong>, visibility &lt;2 km<br/>
      <strong>Cirrus:</strong> <em>Mare&apos;s tails</em> (1st cyclone sign)<br/>
      <strong>Cirrocumulus:</strong> <em>Mackerel sky</em><br/>
      <strong>Altocumulus:</strong> <em>Sheep / Woolpack clouds</em><br/>
      <strong>Cyclone Wind Thresholds (7.15):</strong> Named &ge;<strong>39 mph (63 km/h)</strong>; Hurricane/Typhoon &ge;<strong>74 mph (119 km/h)</strong>
    </div>
  </div>
  <p><strong>Global Precipitation Distribution (7.13):</strong> Global avg <strong>~80 cm/yr</strong> · Highest (&gt;200 cm/yr): Equatorial &amp; SE Asia monsoon · Moderate (60–100 cm): Temperate · Lowest (&lt;25 cm): Sub-tropical deserts &amp; Poles · <strong>Mediterranean regions:</strong> winter maximum rainfall (Westerlies shift equatorward in winter).</p>
  <table class="hand-table">
    <thead><tr><th>Air Mass (7.14)</th><th>Source Region</th><th>Characteristics</th></tr></thead>
    <tbody>
      <tr><td><strong>Arctic / Antarctic (A)</strong></td><td>Polar ice &amp; snow near poles</td><td>Extremely cold, very dry</td></tr>
      <tr><td><strong>Polar (P)</strong></td><td>55°–65° (Siberia, N. Canada, Gulf of Alaska)</td><td>Cold, dry, stable (cold waves)</td></tr>
      <tr><td><strong>Tropical (T)</strong></td><td>Sub-tropical high (Sahara, Azores, SW USA)</td><td>Warm/hot, dry over land (deserts)</td></tr>
      <tr><td><strong>Equatorial (E)</strong></td><td>Ocean near ITCZ</td><td>Very warm, very humid (only over water)</td></tr>
    </tbody>
  </table>
  <table class="hand-table">
    <thead><tr><th>Feature (7.18)</th><th>Cyclone</th><th>Anticyclone</th></tr></thead>
    <tbody>
      <tr><td><strong>Pressure &amp; Flow</strong></td><td>Low at centre · Inward (convergent)</td><td>High at centre · Outward (divergent)</td></tr>
      <tr><td><strong>N.H. / S.H. Rotation</strong></td><td>Anti-clockwise / Clockwise</td><td>Clockwise / Anti-clockwise</td></tr>
      <tr><td><strong>Weather &amp; Air Motion</strong></td><td>Cloudy, rainy, stormy · Rising (uplift)</td><td>Clear, dry, calm · Descending (subsidence)</td></tr>
      <tr><td><strong>Diff. &amp; Speed</strong></td><td>Very steep gradient</td><td>10–35 mb diff · avg speed <strong>30–50 km/h</strong></td></tr>
    </tbody>
  </table>`;

export const CH7_BN_EXTRA = `
  <h2 class="hand-sec">PDF অতিরিক্ত পরীক্ষার তথ্য (7.4 চরম তাপমাত্রা · 7.5–7.6 · 7.11 ধোঁয়া · 7.13–7.18)</h2>
  <table class="hand-table">
    <thead><tr><th>রেকর্ড / বিষয়</th><th>সঠিক তথ্য</th></tr></thead>
    <tbody>
      <tr><td><strong>সর্বোচ্চ / সর্বনিম্ন তাপমাত্রা</strong></td><td><strong>ডেথ ভ্যালি, USA (56.7°C, 1913)</strong>; আল-আজিজিয়া বাতিল (2012) · <strong>ভস্টক (-89.2°C)</strong></td></tr>
      <tr><td><strong>সর্বোচ্চ / সর্বনিম্ন গড় বার্ষিক</strong></td><td><strong>ডালোল, ইথিওপিয়া (Dalol)</strong> · <strong>পোল অব কোল্ড, অ্যান্টার্কটিকা</strong></td></tr>
      <tr><td><strong>চাপ পরিভাষা ও যন্ত্র</strong></td><td>Ridge, Trough, Col · দিক: <strong>উইন্ড ভেন</strong> · গতি: <strong>অ্যানিমোমিটার (Beaufort Scale 0–12)</strong></td></tr>
      <tr><td><strong>অতিরিক্ত বায়ু ও মেঘের ডাকনাম</strong></td><td><strong>ঘিবলি (লিবিয়া)</strong>, <strong>বার্গ উইন্ড (দ. আফ্রিকা)</strong> · <strong>Haze:</strong> ধোঁয়া+ধুলো, আর্দ্রতা <strong>&lt;75%</strong> · Cirrus (<em>Mare&apos;s tails</em>), Cirrocumulus (<em>Mackerel sky</em>), Altocumulus (<em>Sheep/Woolpack</em>)</td></tr>
      <tr><td><strong>বৃষ্টিপাতের বণ্টন (7.13)</strong></td><td>বিশ্ব গড় <strong>~80 cm/বছর</strong>; নিরক্ষীয় &gt;200 cm; মরুভূমি/মেরু &lt;25 cm; <strong>ভূমধ্যসাগরীয় অঞ্চলে শীতকালীন বৃষ্টি</strong></td></tr>
      <tr><td><strong>ঘূর্ণিঝড়ের গতি সীমা (7.15)</strong></td><td>নামকরণ: &ge;<strong>39 mph (63 km/h)</strong> · হারিকেন/টাইফুন: &ge;<strong>74 mph (119 km/h)</strong></td></tr>
    </tbody>
  </table>
  <table class="hand-table">
    <thead><tr><th>বায়ুপুঞ্জ (7.14)</th><th>উৎস অঞ্চল</th><th>বৈশিষ্ট্য</th></tr></thead>
    <tbody>
      <tr><td><strong>আর্কটিক / অ্যান্টার্কটিক (A)</strong></td><td>মেরু বরফ অঞ্চল</td><td>অতি শীতল ও অতি শুষ্ক</td></tr>
      <tr><td><strong>মেরু (P)</strong></td><td>55°–65° (সাইবেরিয়া, কানাডা)</td><td>শীতল, শুষ্ক ও স্থিতিশীল</td></tr>
      <tr><td><strong>ক্রান্তীয় (T)</strong></td><td>উপক্রান্তীয় উচ্চচাপ (সাহারা, আজোরস)</td><td>উষ্ণ ও স্থলে শুষ্ক</td></tr>
      <tr><td><strong>নিরক্ষীয় (E)</strong></td><td>ITCZ সমুদ্রাঞ্চল</td><td>অতি উষ্ণ ও অতি আর্দ্র</td></tr>
    </tbody>
  </table>
  <table class="hand-table">
    <thead><tr><th>বৈশিষ্ট্য (7.18)</th><th>ঘূর্ণিঝড় (Cyclone)</th><th>প্রতিচক্রবাত (Anticyclone)</th></tr></thead>
    <tbody>
      <tr><td><strong>কেন্দ্রের চাপ ও প্রবাহ</strong></td><td>নিম্নচাপ · কেন্দ্রমুখী (Convergent)</td><td>উচ্চচাপ · বহির্মুখী (Divergent)</td></tr>
      <tr><td><strong>ঘূর্ণন (উ. / দ. গোলার্ধ)</strong></td><td>বিপরীত / ঘড়ির কাঁটার দিকে</td><td>ঘড়ির কাঁটার দিকে / বিপরীত</td></tr>
      <tr><td><strong>আবহাওয়া ও গতি</strong></td><td>মেঘলা, ঝড়ো বৃষ্টি · ঊর্ধ্বমুখী</td><td>পরিষ্কার, শুষ্ক · নিম্নমুখী (চাপ পার্থক্য 10–35 mb; বেগ 30–50 km/h)</td></tr>
    </tbody>
  </table>`;

export const CH8_EN_EXTRA = `
  <h2 class="hand-sec">8.1 Water Body Angles &amp; 8.4 Salinity Effects / Factors</h2>
  <div class="hand-row">
    <div>
      <table class="hand-table">
        <thead><tr><th>Water Body</th><th>Opening Angle &amp; Description</th></tr></thead>
        <tbody>
          <tr><td><strong>Gulf</strong></td><td>~<strong>45°</strong> opening; partially landlocked</td></tr>
          <tr><td><strong>Bay</strong></td><td>~<strong>90°</strong> opening; more open than gulf</td></tr>
          <tr><td><strong>Bight</strong></td><td>~<strong>135°</strong> opening; slight coastline curve</td></tr>
          <tr><td><strong>Sea</strong></td><td>&ge;<strong>180°</strong>; wide opening; often semi-enclosed</td></tr>
        </tbody>
      </table>
    </div>
    <div>
      <table class="hand-table">
        <thead><tr><th>Salinity Effect / Factor</th><th>Impact</th></tr></thead>
        <tbody>
          <tr><td><strong>↑ Salinity Effects</strong></td><td>↑ water density · ↑ heat-absorbing capacity · currents move <strong>lower &rarr; higher salinity</strong></td></tr>
          <tr><td><strong>↓ Salinity Effects</strong></td><td>↓ freezing point · ↓ evaporation rate</td></tr>
          <tr><td><strong>Factors Raising Salinity</strong></td><td>High evaporation (sub-tropics), enclosed bodies (Dead Sea), high pressure</td></tr>
          <tr><td><strong>Factors Lowering Salinity</strong></td><td>High precipitation (Equator), river inflow, polar ice melting</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  <h2 class="hand-sec">8.6 Complete Warm &amp; Cold Currents Quick Reference (19 Currents)</h2>
  <table class="hand-table">
    <thead><tr><th>Current Name</th><th>Nature</th><th>Ocean &amp; Key Association</th></tr></thead>
    <tbody>
      <tr><td><strong>N. / S. Equatorial Currents</strong></td><td>Warm</td><td>All major oceans (E&rarr;W near equator)</td></tr>
      <tr><td><strong>Kuroshio / Tsushima</strong></td><td>Warm</td><td>Pacific; Japan–China coast / Sea of Japan branch</td></tr>
      <tr><td><strong>East Australian Current</strong></td><td>Warm</td><td>Pacific; eastern coast of Australia</td></tr>
      <tr><td><strong>Gulf Stream</strong></td><td>Warm</td><td>Atlantic; <strong>strongest ocean current</strong>; N-bound</td></tr>
      <tr><td><strong>North Atlantic Drift</strong></td><td>Warm</td><td>Atlantic; keeps Scandinavian ports ice-free</td></tr>
      <tr><td><strong>Brazilian / Cayenne + Florida</strong></td><td>Warm</td><td>S. Atlantic / feeds Gulf Stream</td></tr>
      <tr><td><strong>Agulhas / Mozambique / Madagascar</strong></td><td>Warm</td><td>Indian Ocean; SW Indian/African coast</td></tr>
      <tr><td><strong>Oyashio</strong></td><td>Cold</td><td>Pacific; Bering Strait &rarr; Japan (fishing ground)</td></tr>
      <tr><td><strong>California Current</strong></td><td>Cold</td><td>Pacific; W. USA &rarr; <strong>Mojave &amp; California deserts</strong></td></tr>
      <tr><td><strong>Humboldt / Peruvian</strong></td><td>Cold</td><td>Pacific; W. S. America &rarr; <strong>Atacama Desert</strong>; El Niño</td></tr>
      <tr><td><strong>Labrador Current</strong></td><td>Cold</td><td>Atlantic; E. Canada (meets Gulf Stream &rarr; Grand Bank)</td></tr>
      <tr><td><strong>Canaries Current</strong></td><td>Cold</td><td>Atlantic; NW Africa &rarr; <strong>Sahara (W. fringe)</strong></td></tr>
      <tr><td><strong>Benguela Current</strong></td><td>Cold</td><td>Atlantic; SW Africa &rarr; <strong>Namib &amp; Kalahari deserts</strong></td></tr>
      <tr><td><strong>Falkland / West Australian / West Wind Drift</strong></td><td>Cold</td><td>S. Atlantic / Indian (W. AUS Desert) / Circumpolar Antarctic</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">8.8 All 6 Tide Types &amp; 8.9 Coral Reef Distribution &amp; Importance</h2>
  <table class="hand-table">
    <thead><tr><th>Tide Type</th><th>Magnitude &amp; Condition</th></tr></thead>
    <tbody>
      <tr><td><strong>Spring Tide</strong></td><td>~20% higher than mean — Syzygy (New &amp; Full Moon)</td></tr>
      <tr><td><strong>Neap Tide</strong></td><td>~20% lower than mean — Quadrature (90°, 1st &amp; 3rd Qtr)</td></tr>
      <tr><td><strong>Perigean / Apogean</strong></td><td>Stronger (Moon nearest) / Weaker (Moon farthest)</td></tr>
      <tr><td><strong>Equinoctial Spring Tide</strong></td><td>Exceptionally high; every 6 months at equinoxes</td></tr>
      <tr><td><strong>Surge</strong></td><td>Non-periodic; strong wind or sudden atmospheric pressure drop</td></tr>
    </tbody>
  </table>
  <table class="hand-table">
    <thead><tr><th>Coral Reef Aspect</th><th>Exact PDF Data</th></tr></thead>
    <tbody>
      <tr><td><strong>Global Extent &amp; Share</strong></td><td>~<strong>284,300 km²</strong> (&lt;0.1% ocean surface) · <strong>Indo-Pacific: 91.9%</strong> (SE Asia 32.3%, Pacific+AUS 40.8%) · Atlantic+Caribbean 7.6%</td></tr>
      <tr><td><strong>Absent Where</strong></td><td>West coasts of Americas &amp; Africa (cold Humboldt, Benguela, Canary currents)</td></tr>
      <tr><td><strong>Ecological &amp; Economic</strong></td><td>Fish/turtle shelter, storm/erosion shield, marine medicines, fisheries livelihood, tourism</td></tr>
    </tbody>
  </table>
  <div class="hand-oval-green">
    <strong>PDF Combined Quick Revision (Atmosphere + Oceanography, p. 88–91)</strong>
    Troposphere NLR 6.5°C/km (75% mass) · Mesosphere coldest (-100°C) · Ionosphere radio/Aurora · Coriolis: RIGHT (NH) / LEFT (SH) · Trade winds &rarr; ITCZ · Westerlies &rarr; Roaring Forties · Cyclone spin: Anti-clockwise (NH), moves E&rarr;W (Tropical) vs W&rarr;E (Temperate) · Gulf Stream strongest · Indian Ocean ONLY seasonal reversal · Mariana Trench ~10,935 m · Avg salinity 35.2‰ · Dead Sea 337‰ · Red Sea 40–43‰ · Great Barrier Reef 2,600 km · Bleaching = loss of zooxanthellae algae.
  </div>`;

export const CH8_BN_EXTRA = `
  <h2 class="hand-sec">8.1 জলাশয়ের কোণ · 8.4 লবণাক্ততার প্রভাব ও কারণসমূহ</h2>
  <table class="hand-table">
    <thead><tr><th>জলাশয় / লবণাক্ততার কারণ</th><th>বিস্তারিত</th></tr></thead>
    <tbody>
      <tr><td><strong>গালফ / বে / বাইট / সাগর</strong></td><td>মুখের কোণ যথাক্রমে <strong>~45° / ~90° / ~135° / &ge;180°</strong></td></tr>
      <tr><td><strong>লবণাক্ততা বাড়লে</strong></td><td>ঘনত্ব ও তাপধারণ ক্ষমতা বাড়ে; স্রোত <strong>কম লবণাক্ত &rarr; বেশি লবণাক্ত</strong> অঞ্চলে যায়</td></tr>
      <tr><td><strong>লবণাক্ততা কমলে</strong></td><td>হিমাঙ্ক ও বাষ্পীভবনের হার কমে</td></tr>
      <tr><td><strong>বাড়ানোর / কমানোর কারণ</strong></td><td>বাড়ানো: উচ্চ বাষ্পীভবন, বদ্ধ জলাশয়, উচ্চচাপ · কমানো: প্রবল বৃষ্টি, নদীজল, বরফ গলা</td></tr>
    </tbody>
  </table>
  <h2 class="hand-sec">8.6 ১৯টি উষ্ণ ও শীতল সমুদ্রস্রোত ও মরুভূমি সংযোগ</h2>
  <table class="hand-table">
    <thead><tr><th>উষ্ণ স্রোত</th><th>মহাসাগর</th><th>শীতল স্রোত ও সৃষ্ট মরুভূমি</th></tr></thead>
    <tbody>
      <tr><td>উত্তর ও দক্ষিণ নিরক্ষীয়</td><td>সকল মহাসাগর</td><td>ক্যালিফোর্নিয়া &rarr; <strong>মোজাভে ও ক্যালিফোর্নিয়া মরুভূমি</strong></td></tr>
      <tr><td>কুরোশিও, সুশিমা, পূর্ব অস্ট্রেলীয়</td><td>প্রশান্ত মহাসাগর</td><td>ওয়াশিও (জাপান মৎস্যক্ষেত্র) · হামবোল্ট &rarr; <strong>আটাকামা</strong></td></tr>
      <tr><td>গালফ স্ট্রিম (শক্তিশালী!), উ. আটলান্টিক ড্রিফট, ফ্লোরিডা, কায়েন, ব্রাজিলীয়</td><td>আটলান্টিক মহাসাগর</td><td>ল্যাব্রাডর · ক্যানারি &rarr; <strong>সাহারা</strong> · বেঙ্গুয়েলা &rarr; <strong>নামিব ও কালাহারি</strong> · ফকল্যান্ড</td></tr>
      <tr><td>আগুলহাস, মোজাম্বিক, মাদাগাস্কার</td><td>ভারত মহাসাগর</td><td>পশ্চিম অস্ট্রেলিয়ান &rarr; <strong>পশ্চিম অস্ট্রেলিয়ান মরুভূমি</strong> · ওয়েস্ট উইন্ড ড্রিফট</td></tr>
    </tbody>
  </table>
  <h2 class="hand-sec">8.8 ৬ প্রকার জোয়ার ও 8.9 প্রবাল প্রাচীরের বিস্তার</h2>
  <table class="hand-table">
    <thead><tr><th>জোয়ার / প্রবাল তথ্য</th><th>বিস্তারিত</th></tr></thead>
    <tbody>
      <tr><td><strong>ভরা / মরা / পেরিজিয়ান / অ্যাপোজিয়ান</strong></td><td>Spring (+20%, Syzygy) · Neap (-20%, 90°) · Perigean (শক্তিশালী) · Apogean (দুর্বল)</td></tr>
      <tr><td><strong>বিষুবীয় ভরা কোটাল / সার্জ</strong></td><td>প্রতি ৬ মাসে (বিষুবে) / প্রবল বায়ু বা হঠাৎ চাপ পরিবর্তনে (অ-পর্যায়ক্রমিক)</td></tr>
      <tr><td><strong>প্রবাল বিস্তার ও গুরুত্ব</strong></td><td>~<strong>284,300 km²</strong> (&lt;0.1% সমুদ্র) · <strong>ইন্দো-প্যাসিফিক 91.9%</strong> (দ.পূ. এশিয়া 32.3%, প্রশান্ত+AUS 40.8%) · আটলান্টিক 7.6% · শীতল স্রোতের পশ্চিম উপকূলে অনুপস্থিত!</td></tr>
    </tbody>
  </table>`;
