// Zero-skip patch & supplemental blocks for Chapters 1–4 (EN + BN)
// Appends/injects every single missing table, row, and detail from PDF pages 2–38.

export const CH1_BN_PATCH = {
  after: "1.6 সৌরজগৎ — ৮টি গ্রহ ও গুরুত্বপূর্ণ উপগ্রহ",
  addHtml: `<table class="hand-table">
    <thead><tr><th>শ্রেণিবিভাগ</th><th>গ্রহসমূহ</th><th>মূল বৈশিষ্ট্য</th></tr></thead>
    <tbody>
      <tr><td><strong>অভ্যন্তরীণ (Inner)</strong></td><td>বুধ, শুক্র, পৃথিবী, মঙ্গল</td><td>সূর্যের কাছে; কম উপগ্রহ; আকারে ছোট</td></tr>
      <tr><td><strong>বহিস্থ (Outer)</strong></td><td>বৃহস্পতি, শনি, ইউরেনাস, নেপচুন</td><td>সূর্য থেকে দূরে; বলয়যুক্ত; বহু উপগ্রহ; গ্যাসীয়</td></tr>
      <tr><td><strong>শিলাময় (Terrestrial)</strong></td><td>বুধ, শুক্র, পৃথিবী, মঙ্গল</td><td>কঠিন শিলা; পাতলা ভূত্বক; Fe ও Mg সমৃদ্ধ ম্যান্টল; গলিত ধাতব কেন্দ্র</td></tr>
      <tr><td><strong>জোভিয়ান (Jovian)</strong></td><td>বৃহস্পতি, শনি, ইউরেনাস, নেপচুন</td><td>গ্যাসীয় দৈত্য; H ও He প্রধান; বলয় ও অসংখ্য উপগ্রহ</td></tr>
    </tbody>
  </table>`,
};

export const CH1_BN_METEORS_PATCH = `
  <table class="hand-table">
    <thead><tr><th>পরিভাষা</th><th>সংজ্ঞা ও বৈশিষ্ট্য</th></tr></thead>
    <tbody>
      <tr><td><strong>ধূমকেতু (Comets)</strong></td><td>অত্যন্ত উপবৃত্তাকার কক্ষপথ; লেজ সর্বদা সূর্যের বিপরীতে; উপাদান: <strong>কার্বন, নাইট্রোজেন, হাইড্রোজেন</strong> অণু। <strong>হ্যালির ধূমকেতু:</strong> ~76 বছর পর (1986 → ~2061)।</td></tr>
      <tr><td><strong>উল্কা (Meteor)</strong></td><td>বায়ুমণ্ডলে প্রবেশ করে ঘর্ষণে জ্বলে বাষ্পীভূত হওয়া পাথুরে কণা (“তারা খসা”)</td></tr>
      <tr><td><strong>উল্কাপিণ্ড (Meteorite)</strong></td><td>সম্পূর্ণ বাষ্পীভূত না হয়ে যে বৃহৎ উল্কা পৃথিবীর পৃষ্ঠে আছড়ে পড়ে</td></tr>
      <tr><td><strong>উল্কাবৃষ্টি (Meteor Shower)</strong></td><td>পৃথিবী যখন ধূমকেতুর লেজের ধ্বংসাবশেষ অতিক্রম করে; নিয়মিত বিরতিতে ঘটে</td></tr>
    </tbody>
  </table>
  <p><strong>গোল্ডিলকস অঞ্চল:</strong> নক্ষত্রের চারপাশে যে অঞ্চলে তরল জল থাকা সম্ভব। শুক্র ও মঙ্গল এই অঞ্চলের কাছাকাছি হলেও উপযুক্ত বায়ুমণ্ডল/সক্রিয় কেন্দ্রের অভাবে বাসযোগ্য নয়।</p>`;

export const CH2_EN_EXTRA = `
  <h2 class="hand-sec">2.4 Full Parallels of Latitude, DST &amp; Earth&apos;s Tilt Note</h2>
  <p><strong>No-Tilt Note:</strong> If Earth had <strong>no 23.5° axial tilt</strong>, days and nights would always be equal everywhere and there would be <strong>no seasons</strong>. Earth&apos;s axis always points toward <strong>Polaris (North Star)</strong>.</p>
  <table class="hand-table">
    <thead><tr><th>Latitude Parallel</th><th>Degrees</th><th>Key Significance</th></tr></thead>
    <tbody>
      <tr><td><strong>Equator</strong></td><td>0°</td><td>Divides N &amp; S hemispheres; net heat gainer; only Great Circle parallel</td></tr>
      <tr><td><strong>Tropic of Cancer</strong></td><td>23.5° N</td><td>Northernmost point where Sun is directly overhead (21 June)</td></tr>
      <tr><td><strong>Tropic of Capricorn</strong></td><td>23.5° S</td><td>Southernmost point where Sun is directly overhead (22 Dec)</td></tr>
      <tr><td><strong>Arctic Circle</strong></td><td>66.5° N</td><td>Northern limit of Midnight Sun; 24-hr daylight (summer) / 24-hr dark (winter)</td></tr>
      <tr><td><strong>Antarctic Circle</strong></td><td>66.5° S</td><td>Southern equivalent of Arctic Circle</td></tr>
      <tr><td><strong>North Pole</strong></td><td>90° N</td><td>6 months daylight + 6 months darkness</td></tr>
      <tr><td><strong>South Pole</strong></td><td>90° S</td><td>Same as North Pole, seasons reversed</td></tr>
    </tbody>
  </table>
  <p><strong>Daylight Saving Time (DST):</strong> Clocks advanced <strong>+1 hour in spring</strong> and set back in autumn. Northern Hemisphere: <strong>Mar–Apr to Sep–Nov</strong>; Southern Hemisphere: opposite.</p>

  <h2 class="hand-sec">2.7 Magnetic Poles, Solar Wind &amp; Magnetosphere (Full Details)</h2>
  <table class="hand-table">
    <thead><tr><th>Feature</th><th>Exact Detail / Coordinates</th></tr></thead>
    <tbody>
      <tr><td><strong>Magnetic Field Polarity</strong></td><td>Magnetic <strong>South pole</strong> near geographic North; Magnetic <strong>North pole</strong> near geographic South (axis tilted <strong>11.5°</strong>; reverses ~1M yrs)</td></tr>
      <tr><td><strong>Magnetic North Pole (2025)</strong></td><td>Arctic Ocean, drifting from Canada toward Siberia (<strong>~86°N, 140°E</strong>)</td></tr>
      <tr><td><strong>Magnetic South Pole</strong></td><td>Off Antarctica, south of Australia (<strong>~64°S, 135°E</strong>)</td></tr>
      <tr><td><strong>Magnetic Dip &amp; Equator</strong></td><td>Dip = 90° at magnetic poles, 0° at magnetic equator (<strong>Thumba, S. India — ISRO</strong>)</td></tr>
      <tr><td><strong>Solar Wind &amp; Bow Shock</strong></td><td>Ionised gas stream from Sun at <strong>~400 km/sec</strong>; deflected by <strong>Bow Shock</strong> forming the protective <strong>Magnetosphere</strong></td></tr>
      <tr><td><strong>Van Allen Radiation Belts</strong></td><td><strong>Inner (~650–10,000 km):</strong> protons + electrons · <strong>Outer (~10,000–65,000 km):</strong> electrons (discovered late 1950s); cause Auroras &amp; South Atlantic Anomaly</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">2.8 Full Tides &amp; Tidal Frequency Tables</h2>
  <table class="hand-table">
    <thead><tr><th>Tide Type</th><th>Occurs When</th><th>Effect</th><th>Frequency</th></tr></thead>
    <tbody>
      <tr><td><strong>Spring Tides</strong></td><td>New Moon &amp; Full Moon (Sun–Moon–Earth aligned)</td><td>Highest high tides + lowest low tides (max range)</td><td>Twice monthly</td></tr>
      <tr><td><strong>Neap Tides</strong></td><td>1st &amp; 3rd Quarter Moon (Sun &amp; Moon at 90°)</td><td>Low tidal range (high lower, low higher)</td><td>Twice monthly</td></tr>
      <tr><td><strong>King Tides</strong></td><td>Extra gravitational alignment geometry</td><td>Exceptionally high (non-scientific term)</td><td>Few times/year</td></tr>
    </tbody>
  </table>
  <table class="hand-table">
    <thead><tr><th>Frequency Pattern</th><th>Daily Cycle</th><th>Example Location</th></tr></thead>
    <tbody>
      <tr><td><strong>Semidiurnal</strong></td><td>2 high + 2 low (equal height)</td><td>Atlantic Coast of USA</td></tr>
      <tr><td><strong>Diurnal</strong></td><td>1 high + 1 low per day</td><td>Gulf of Mexico</td></tr>
      <tr><td><strong>Mixed</strong></td><td>2 unequal highs + 2 lows per day</td><td>Pacific coast of USA; most Indian coasts</td></tr>
    </tbody>
  </table>
  <p><em>Importance of Tides:</em> Harbour navigation, tidal energy, marine ecosystems; <strong>2 spring tides + 2 neap tides occur every 29.5 days</strong>. World&apos;s largest tidal range: <strong>Bay of Fundy, Canada (~16 m / 53 ft in ~6 hrs)</strong>. Amazon River bore = <strong>Pororoca</strong>.</p>`;

export const CH2_BN_EXTRA = `
  <h2 class="hand-sec">2.3 ঋতু সারণি · 2.4 ৭টি অক্ষরেখা ও DST নিয়ম</h2>
  <p><strong>অক্ষীয় নতি না থাকলে:</strong> পৃথিবীর 23.5° নতি না থাকলে সর্বত্র দিন ও রাত সমান হতো এবং কোনো <strong>ঋতু পরিবর্তন হতো না</strong>। পৃথিবীর অক্ষ সর্বদা <strong>ধ্রুবতারার (Polaris)</strong> দিকে মুখ করে থাকে।</p>
  <table class="hand-table">
    <thead><tr><th>তারিখ</th><th>সূর্যের লম্ব অবস্থান</th><th>ঘটনা</th><th>উত্তর গোলার্ধ</th><th>দক্ষিণ গোলার্ধ</th></tr></thead>
    <tbody>
      <tr><td><strong>21 জুন</strong></td><td>কর্কটক্রান্তি (23.5°N)</td><td>কর্কট সংক্রান্তি</td><td>দীর্ঘতম দিন; গ্রীষ্ম (নিশীথ সূর্য)</td><td>ক্ষুদ্রতম দিন; শীত</td></tr>
      <tr><td><strong>22 ডিসেম্বর</strong></td><td>মকরক্রান্তি (23.5°S)</td><td>মকর সংক্রান্তি</td><td>ক্ষুদ্রতম দিন; শীত</td><td>দীর্ঘতম দিন; গ্রীষ্ম</td></tr>
      <tr><td><strong>21 মার্চ</strong></td><td>নিরক্ষরেখা (0°)</td><td>বসন্ত বিষুব</td><td>দিন = রাত; বসন্ত</td><td>দিন = রাত; শরৎ</td></tr>
      <tr><td><strong>23 সেপ্টেম্বর</strong></td><td>নিরক্ষরেখা (0°)</td><td>শরৎ বিষুব</td><td>দিন = রাত; শরৎ</td><td>দিন = রাত; বসন্ত</td></tr>
    </tbody>
  </table>
  <table class="hand-table">
    <thead><tr><th>অক্ষরেখা</th><th>ডিগ্রি</th><th>গুরুত্ব</th></tr></thead>
    <tbody>
      <tr><td><strong>নিরক্ষরেখা</strong></td><td>0°</td><td>উত্তর ও দক্ষিণ গোলার্ধ ভাগ করে; একমাত্র বৃহৎ বৃত্ত</td></tr>
      <tr><td><strong>কর্কটক্রান্তি / মকরক্রান্তি</strong></td><td>23.5°N / 23.5°S</td><td>সূর্যের লম্ব রশ্মির উত্তর ও দক্ষিণ সীমা</td></tr>
      <tr><td><strong>সুমেরু / কুমেরু বৃত্ত</strong></td><td>66.5°N / 66.5°S</td><td>নিশীথ সূর্যের সীমা; গ্রীষ্মে ২৪ ঘ. দিন / শীতে ২৪ ঘ. রাত</td></tr>
      <tr><td><strong>উত্তর ও দক্ষিণ মেরু</strong></td><td>90°N / 90°S</td><td>৬ মাস দিন + ৬ মাস রাত</td></tr>
    </tbody>
  </table>
  <p><strong>ডেলাইট সেভিং টাইম (DST):</strong> বসন্তে ঘড়ি ১ ঘণ্টা এগিয়ে ও শরতে পিছিয়ে দেওয়া হয় (উ. গোলার্ধে মার্চ–এপ্রিল থেকে সেপ–নভে)।</p>
  <h2 class="hand-sec">2.6 সূর্যগ্রহণ বনাম চন্দ্রগ্রহণ (সম্পূর্ণ তুলনা) ও 2.7 চৌম্বক মেরু</h2>
  <table class="hand-table">
    <thead><tr><th>বৈশিষ্ট্য</th><th>সূর্যগ্রহণ</th><th>চন্দ্রগ্রহণ</th></tr></thead>
    <tbody>
      <tr><td><strong>তিথি ও অবস্থান</strong></td><td>অমাবস্যা (চাঁদ মাঝে — Conjunction)</td><td>পূর্ণিমা (পৃথিবী মাঝে — Opposition)</td></tr>
      <tr><td><strong>ছায়া ও দৃশ্যমানতা</strong></td><td>Umbra / Penumbra; স্বল্প অঞ্চলে কয়েক মিনিট</td><td>পৃথিবীর ছায়া; রাতের সম্পূর্ণ অংশে কয়েক ঘণ্টা</td></tr>
      <tr><td><strong>বিশেষ প্রভাব</strong></td><td>ডায়মন্ড রিং প্রভাব</td><td>রক্তাভ চাঁদ (Blood Moon)</td></tr>
    </tbody>
  </table>
  <p><strong>চৌম্বক মেরু (2025):</strong> উত্তর চৌম্বক মেরু কানাডা থেকে সাইবেরিয়ার দিকে সরছে (<strong>~86°N, 140°E</strong>); দক্ষিণ চৌম্বক মেরু অ্যান্টার্কটিকার কাছে (<strong>~64°S, 135°E</strong>)। <strong>সৌর বায়ু:</strong> ~400 km/sec (<strong>Bow Shock</strong> দ্বারা প্রতিহত হয়ে <strong>Magnetosphere</strong> গঠন করে)।</p>
  <h2 class="hand-sec">2.8 জোয়ার-ভাটার ধরন ও পর্যায়কাল সারণি</h2>
  <table class="hand-table">
    <thead><tr><th>ধরন</th><th>দৈনিক চক্র / অবস্থান</th><th>উদাহরণ / বৈশিষ্ট্য</th></tr></thead>
    <tbody>
      <tr><td><strong>ভরা কোটাল (Spring)</strong></td><td>অমাবস্যা ও পূর্ণিমা (মাসে ২ বার)</td><td>সর্বোচ্চ জোয়ার সীমা</td></tr>
      <tr><td><strong>মরা কোটাল (Neap)</strong></td><td>১ম ও ৩য় চতুর্থাংশ, 90° (মাসে ২ বার)</td><td>সর্বনিম্ন জোয়ার সীমা</td></tr>
      <tr><td><strong>অর্ধ-দৈনিক (Semidiurnal)</strong></td><td>২টি সমান উচ্চ + ২টি নিম্ন জোয়ার</td><td>USA আটলান্টিক উপকূল</td></tr>
      <tr><td><strong>দৈনিক (Diurnal)</strong></td><td>১টি উচ্চ + ১টি নিম্ন জোয়ার</td><td>মেক্সিকো উপসাগর</td></tr>
      <tr><td><strong>মিশ্র (Mixed)</strong></td><td>২টি অসমান উচ্চ + ২টি নিম্ন জোয়ার</td><td>USA প্রশান্ত ও ভারতের বেশিরভাগ উপকূল</td></tr>
    </tbody>
  </table>
  <p>প্রতি <strong>29.5 দিনে</strong> ২টি ভরা কোটাল ও ২টি মরা কোটাল ঘটে। <strong>বে অব ফান্ডি (কানাডা):</strong> ~16 m (বিশ্বের সর্বাধিক)।</p>`;

export const CH3_EN_EXTRA = `
  <h2 class="hand-sec">Ordovician Period (Missing Row Restoration) &amp; 3.5 Internal Zones Table</h2>
  <table class="hand-table">
    <thead><tr><th>Period / Zone</th><th>Extent / Time</th><th>Exact PDF Detail</th></tr></thead>
    <tbody>
      <tr><td><strong>Ordovician (Palaeozoic)</strong></td><td><strong>485–444 mya</strong></td><td>First trace of invertebrates; land still lifeless</td></tr>
      <tr><td><strong>Lithosphere</strong></td><td>Crust + solid upper mantle</td><td>Divided into tectonic plates; floats on asthenosphere</td></tr>
      <tr><td><strong>Asthenosphere</strong></td><td>Below lithosphere (~400 km)</td><td>Semi-liquid plastic base for plate movement; magma source (Peridotite shell)</td></tr>
      <tr><td><strong>Mesosphere</strong></td><td>400–2,900 km</td><td>Whole of lower mantle; solid; convective cells drive plates</td></tr>
      <tr><td><strong>Barysphere</strong></td><td>2,900–6,370 km</td><td>Entire core region (liquid outer + solid inner NIFE)</td></tr>
    </tbody>
  </table>`;

export const CH3_BN_EXTRA = `
  <h2 class="hand-sec">3.5 অভ্যন্তরীণ অঞ্চলসমূহ ও অর্ডোভিসিয়ান–হলোসিন সম্পূর্ণ পর্যায়</h2>
  <table class="hand-table">
    <thead><tr><th>অঞ্চল / যুগ</th><th>বিস্তার / সময়</th><th>বৈশিষ্ট্য</th></tr></thead>
    <tbody>
      <tr><td><strong>লিথোস্ফিয়ার</strong></td><td>ভূত্বক + কঠিন উর্ধ্ব ম্যান্টল</td><td>টেকটনিক প্লেটে বিভক্ত; অ্যাসথেনোস্ফিয়ারের ওপর ভাসে</td></tr>
      <tr><td><strong>অ্যাসথেনোস্ফিয়ার</strong></td><td>~400 km পর্যন্ত</td><td>অর্ধতরল/প্লাস্টিক; ম্যাগমার প্রধান উৎস</td></tr>
      <tr><td><strong>মেসোস্ফিয়ার</strong></td><td>400–2,900 km</td><td>সম্পূর্ণ নিম্ন ম্যান্টল; কঠিন</td></tr>
      <tr><td><strong>ব্যারিস্ফিয়ার</strong></td><td>2,900–6,370 km</td><td>সমগ্র কেন্দ্রমণ্ডল (বহিঃ + অন্তঃ)</td></tr>
      <tr><td><strong>অর্ডোভিসিয়ান (Ordovician)</strong></td><td><strong>485–444 mya</strong></td><td>অমেরুদণ্ডীর প্রথম চিহ্ন; স্থলভাগ তখনও প্রাণহীন</td></tr>
      <tr><td><strong>প্যালিওসিন–ইওসিন</strong></td><td>66–34 mya</td><td>প্রাইমেট, হাতি, ঘোড়া; বৃহৎ হিমালয় গঠন</td></tr>
      <tr><td><strong>অলিগোসিন–মায়োসিন</strong></td><td>34–5 mya</td><td>বনমানুষের উদ্ভব; মধ্য ও শিবালিক হিমালয় গঠন</td></tr>
      <tr><td><strong>প্লায়োসিন</strong></td><td>5–2.6 mya</td><td>আধুনিক মানুষের পূর্বপুরুষ; উত্তর ভারতের বিশাল সমভূমি</td></tr>
      <tr><td><strong>প্লাইস্টোসিন</strong></td><td>2.6 mya–12,000 বছর</td><td>৪টি তুষারযুগ (Gunz, Mindel, Riss, Wurm); উড়ন্ত পাখি ও মানুষ</td></tr>
      <tr><td><strong>হলোসিন</strong></td><td>12,000 বছর–বর্তমান</td><td>তুষারযুগের অবসান; কৃষি ও পশুপালনের সূচনা</td></tr>
    </tbody>
  </table>`;

export const CH4_EN_EXTRA = `
  <h2 class="hand-sec">4.3 Breakup Sequence &amp; 4.5 Plates + Himalaya Formation Tables</h2>
  <table class="hand-table">
    <thead><tr><th>Time (mya)</th><th>Continental Drift / Breakup Event</th></tr></thead>
    <tbody>
      <tr><td><strong>~250 mya</strong></td><td>Single supercontinent <strong>PANGAEA</strong> + super-ocean <strong>PANTHALASSA</strong></td></tr>
      <tr><td><strong>~200 mya</strong></td><td>Pangaea split into <strong>Laurasia (N)</strong> and <strong>Gondwana (S)</strong>; <strong>Tethys Sea</strong> between them</td></tr>
      <tr><td><strong>Jurassic Period</strong></td><td>Further breakup of Gondwana; India begins northward drift</td></tr>
      <tr><td><strong>~60 mya</strong></td><td><strong>Deccan Trap</strong> volcanic lava eruptions</td></tr>
      <tr><td><strong>~40–50 mya</strong></td><td>India collides with Asian plate &rarr; rapid uplift of <strong>Himalayas</strong></td></tr>
    </tbody>
  </table>
  <table class="hand-table">
    <thead><tr><th>Category</th><th>Count</th><th>Plate Names &amp; Notes</th></tr></thead>
    <tbody>
      <tr><td><strong>Major Plates</strong></td><td><strong>7</strong></td><td>Eurasian (largest continental), Antarctic, N. American, S. American, Pacific (largest oceanic, 1/5th Earth), Indo-Australian (~5 cm/yr N), African</td></tr>
      <tr><td><strong>Minor Plates</strong></td><td><strong>~20</strong></td><td>Cocos, Nazca, Arabian, Philippine, Caroline, Fiji (Fuji) — mostly along convergent boundaries</td></tr>
    </tbody>
  </table>
  <table class="hand-table">
    <thead><tr><th>Period</th><th>Himalaya Formation Event</th></tr></thead>
    <tbody>
      <tr><td><strong>~225 mya</strong></td><td>India was an island near Australia, separated from Asia by Tethys Sea</td></tr>
      <tr><td><strong>~200 mya</strong></td><td>India began drifting northward after Pangaea split</td></tr>
      <tr><td><strong>~140 mya</strong></td><td>India located at <strong>50°S latitude</strong></td></tr>
      <tr><td><strong>~60 mya</strong></td><td>Deccan Trap volcanic eruptions</td></tr>
      <tr><td><strong>~40–50 mya</strong></td><td>Collision with Asia &rarr; rapid uplift of Himalayas; subduction trench filled by rivers &rarr; <strong>Great Indian (Gangetic) Plain</strong></td></tr>
      <tr><td><strong>Present</strong></td><td>Moves north ~5 cm/yr; Himalayas still rising!</td></tr>
    </tbody>
  </table>`;

export const CH4_BN_EXTRA = `
  <h2 class="hand-sec">পাললিক শিলার উপ-ধরন, প্লেট সীমান্ত ও হিমালয়ের সময়রেখা</h2>
  <table class="hand-table">
    <thead><tr><th>পাললিক শ্রেণি</th><th>উৎপত্তি ও উদাহরণ</th></tr></thead>
    <tbody>
      <tr><td><strong>যান্ত্রিক (Mechanical)</strong></td><td>শিলাখণ্ড জমাট বেঁধে — বেলেপাথর, শেল, কংলোমারেট, লোয়েস</td></tr>
      <tr><td><strong>জৈব (Organic)</strong></td><td>জীবদেহ থেকে — চুনাপাথর, কয়লা, পিট, চক</td></tr>
      <tr><td><strong>রাসায়নিক (Chemical)</strong></td><td>অধঃক্ষেপণ — রক সল্ট, জিপসাম, ট্র্যাভারটাইন</td></tr>
    </tbody>
  </table>
  <p>সর্বাধিক প্রাপ্ত (>99%): <strong>শেল &gt; চুনাপাথর &gt; বেলেপাথর</strong>।</p>
  <table class="hand-table">
    <thead><tr><th>সীমান্তের ধরন</th><th>গতি ও ভূমিরূপ</th><th>উদাহরণ</th></tr></thead>
    <tbody>
      <tr><td><strong>গঠনমূলক / অপসারী</strong></td><td>দূরে সরে — নতুন ভূত্বক, রিজ, গ্রস্ত উপত্যকা</td><td>মিড-আটলান্টিক রিজ, লোহিত সাগর</td></tr>
      <tr><td><strong>বিনাশমূলক / অভিসারী</strong></td><td>সংঘর্ষ — খাত, ভঙ্গিল পর্বত ও আগ্নেয়গিরি (C-C-তে আগ্নেয়গিরি নেই)</td><td>আন্দিজ (O-C), জাপান (O-O), <strong>হিমালয় (C-C)</strong></td></tr>
      <tr><td><strong>নিরপেক্ষ / ট্রান্সফর্ম</strong></td><td>পাশাপাশি ঘর্ষণ — তীব্র ভূমিকম্প</td><td><strong>সান আন্দ্রেয়াস ফাটল</strong>, ক্যালিফোর্নিয়া</td></tr>
    </tbody>
  </table>
  <table class="hand-table">
    <thead><tr><th>সময়</th><th>প্যানজিয়া ভাঙন ও হিমালয় সৃষ্টির ধাপ</th></tr></thead>
    <tbody>
      <tr><td><strong>~250 / ~225 mya</strong></td><td>প্যানজিয়া + প্যানথালাসা; ভারত অস্ট্রেলিয়ার কাছে দ্বীপ (মাঝে টেথিস)</td></tr>
      <tr><td><strong>~200 / ~140 mya</strong></td><td>উত্তরমুখী যাত্রা শুরু; ~140 mya-তে ভারত 50°S অক্ষাংশে</td></tr>
      <tr><td><strong>~60 mya</strong></td><td>দাক্ষিণাত্য লাভা উদগিরণ (Deccan Traps)</td></tr>
      <tr><td><strong>~40–50 mya → বর্তমান</strong></td><td>এশিয়ার সাথে সংঘর্ষ → হিমালয় ও গাঙ্গেয় সমভূমি সৃষ্টি (আজও ~5 cm/বছর উত্তরে সরছে!)</td></tr>
    </tbody>
  </table>`;
