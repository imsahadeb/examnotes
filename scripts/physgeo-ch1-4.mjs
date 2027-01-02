function verifyUrl(examTag, question) {
  const shortQ = question.replace(/\s+/g, " ").trim().split(" ").slice(0, 14).join(" ");
  return `https://www.google.com/search?q=${encodeURIComponent(`${examTag} ${shortQ} question paper`)}`;
}

function pyq(examTag, question, options, correctIndex, explanation) {
  return {
    question,
    options,
    correctIndex,
    explanation,
    isPyq: true,
    examTag,
    refUrl: verifyUrl(examTag, question),
  };
}

function prac(question, options, correctIndex, explanation) {
  return {
    question,
    options,
    correctIndex,
    explanation,
    isPyq: false,
    examTag: "Practice MCQ",
  };
}

export const CH1 = {
  id: "ch-physgeo-01",
  moduleId: "mod-geography",
  slug: "universe-and-solar-system",
  chapterNumber: 1,
  title: "Universe & Solar System",
  summary:
    "Complete Physical Geography Ch. 1: theories of the universe (Big Bang, Red Shift, Steady State, Pulsating), composition & fate, galaxies & Milky Way, stars, Chandrasekhar Limit, supernovae, gravitational waves & LIGO-India, Sun, 8 planets, moons, asteroids, comets, meteors & exoplanets.",
  readTimeMinutes: 14,
  sortOrder: 10,
  keyTakeaways: [
    "Big Bang Theory (Georges Lemaître, 1930s; evidenced by George Gamow) is most accepted; accepted age of Universe = 13.8 billion yrs, Solar System = 4.5 billion yrs.",
    "Universe Composition: Dark Energy (68%) > Dark Matter (27%) > Visible Matter (5% — H 72–75%, He 23–26%). Milky Way (Akash Ganga) is a spiral galaxy with Sagittarius A* black hole at its centre.",
    "Chandrasekhar Limit = 1.44 solar masses (max mass of stable White Dwarf, by S. Chandrasekhar). Massive stars (>10 M☉) explode as Supernovae → Neutron Star or Black Hole (>3 M☉).",
    "Hottest planet = Venus (CO₂ greenhouse, retrograde); Largest = Jupiter (115 moons); Least dense & most moons = Saturn (293 moons, <water density). Venus & Uranus rotate retrograde (E→W).",
    "Asteroid belt lies between Mars & Jupiter (largest: Ceres); Ganymede is the largest moon; Titan is the only moon with a dense N₂ atmosphere; Halley's Comet returns every ~76 yrs (last 1986, next ~2061).",
  ],
  contentHtml: `<div class="hand-sheet">
  <div class="hand-row">
    <div>
      <h2 class="hand-sec">1.1 Basic Definitions &amp; 1.2 Theories of the Universe</h2>
      <ul class="hand-list hand-arrow">
        <li><strong>Universe:</strong> Totality of all celestial bodies — stars, planets, satellites, asteroids, meteors, comets, dust &amp; gases.</li>
        <li><strong>Astronomy:</strong> Science of studying heavenly bodies; <strong>Cosmology:</strong> Study of the universe on the grandest scale.</li>
        <li><strong>Early Theories:</strong> <strong>Geocentric</strong> (Ptolemy, AD 140 — Earth at centre) · <strong>Heliocentric</strong> (Copernicus, AD 1543 — Sun at centre) · <strong>Herschel (1805)</strong> (Solar System is part of a galaxy) · <strong>Edwin P. Hubble (1925)</strong> (Universe diameter ~2.5B ly; many galaxies).</li>
        <li><strong>Fate of Universe:</strong> <strong>Big Crunch</strong> (density &gt; critical &rarr; collapse) · <strong>Big Rip</strong> (dark energy rips everything) · <strong>Heat Death / Big Freeze</strong> (supported by WMAP).</li>
      </ul>
    </div>
    <div class="hand-sticky">
      <span class="hand-sticky-title">Composition &amp; Age</span>
      <strong>Dark Energy:</strong> 68%<br/>
      <strong>Dark Matter:</strong> 27%<br/>
      <strong>Visible Matter:</strong> 5% (H 72–75%, He 23–26%)<br/><br/>
      <strong>Universe Age:</strong> 13.8B yrs<br/>
      <strong>Solar System:</strong> 4.5B yrs<br/>
      <small>Measured via Globular Clusters + Hubble Constant (H₀).</small>
    </div>
  </div>

  <table class="hand-table">
    <thead><tr><th>Theory</th><th>Proponent(s)</th><th>Key Idea</th><th>Status</th></tr></thead>
    <tbody>
      <tr><td><strong>Big Bang Theory</strong></td><td>Georges Lemaître (1930s); George Gamow</td><td>Primeval atom exploded ~13.8B yrs ago &rarr; expanding universe</td><td>Most accepted (CMBR, WMAP, Red Shift, LHC Geneva)</td></tr>
      <tr><td><strong>Red Shift Theory</strong></td><td>Hubble / Doppler</td><td>Approaching = blue shift; receding = red shift (all galaxies receding)</td><td>Supports Big Bang</td></tr>
      <tr><td><strong>Steady State</strong></td><td>Bondi, Gold, Fred Hoyle</td><td>Galaxy count constant; new galaxies fill gaps</td><td>Largely rejected</td></tr>
      <tr><td><strong>Pulsating Theory</strong></td><td>Multiple scientists</td><td>Alternate expansion &amp; contraction &rarr; new Big Bang</td><td>Alternative hypothesis</td></tr>
    </tbody>
  </table>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">1.3 Galaxies &amp; Milky Way</h2>
      <ul class="hand-list">
        <li>~170 billion galaxies in observable universe; largest ~400B stars; <strong>Milky Way (Akash Ganga)</strong> ~100B stars (Spiral type).</li>
        <li><strong>Sagittarius A*:</strong> Supermassive black hole at the core of the Milky Way.</li>
        <li><strong>Types:</strong> <strong>Spiral (80%</strong>, middle-aged, e.g. Milky Way) · <strong>Elliptical (18%</strong>, oldest, no star formation) · <strong>Irregular (2%</strong>, youngest, collisions) · <strong>Radio Galaxies</strong> (rare, intense radio emission).</li>
      </ul>
    </div>
    <div>
      <h2 class="hand-sec">1.4 Stars — Types &amp; Life Cycle</h2>
      <ul class="hand-list hand-check">
        <li><strong>Sun:</strong> Sunlight takes <strong>8.3 min (500 sec)</strong>. <strong>Proxima Centauri:</strong> nearest star beyond Sun (<strong>4.3 ly</strong>). <strong>Alpha Centauri:</strong> triple star system.</li>
        <li><strong>Special Stars:</strong> <strong>Cepheid Variables</strong> (e.g. Delta Cephei — distance candles) · <strong>Pulsars</strong> (spinning neutron stars emitting EM pulses) · <strong>Quasars</strong> (brightest radio sources).</li>
        <li><strong>Supernovae:</strong> <strong>Type I</strong> (binary accretion onto White Dwarf) · <strong>Type II</strong> (&ge;10 M☉ core collapse); main source of elements heavier than H &amp; He.</li>
      </ul>
    </div>
  </div>

  [[visual:geo-star-lifecycle]]

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">1.5 Gravitational Waves &amp; LIGO-India</h2>
      <ul class="hand-list hand-arrow">
        <li>Ripples in fabric of space-time travelling at speed of light (<strong>186,000 miles/sec</strong>); caused by accelerating massive bodies (black hole collisions).</li>
        <li>Proposed by <strong>Albert Einstein (1916)</strong>; first directly detected <strong>14 Sep 2015</strong> at <strong>LIGO</strong> (announced Feb 2016).</li>
        <li><strong>LIGO-India:</strong> Approved April 2023; <strong>Hingoli district, Maharashtra</strong> (3rd LIGO detector with USA; target ~2030).</li>
      </ul>
    </div>
    <div class="hand-oval-blue">
      <strong>The Sun — Key Data</strong>
      <b>Mass:</b> 99.9% of Solar System<br/>
      <b>Age:</b> ~5B yrs (5B left) · <b>1 AU:</b> 150M km<br/>
      <b>Photosphere:</b> ~5,800 K (~5,500°C)<br/>
      <b>Core:</b> 15M K (4H &rarr; 1He fusion, E=mc²)<br/>
      <b>Corona:</b> Visible during total solar eclipse<br/>
      <b>Solar Flares:</b> Aurora Borealis (N) / Australis (S)
    </div>
  </div>

  <h2 class="hand-sec">1.6 The Solar System — 8 Planets &amp; Notable Moons</h2>
  <p>Pluto was demoted to dwarf planet by <strong>IAU in 2006</strong>. <strong>Inner (Terrestrial/Rocky):</strong> Mercury, Venus, Earth, Mars. <strong>Outer (Jovian/Gas Giants):</strong> Jupiter, Saturn, Uranus, Neptune (rings, H+He, many moons).</p>
  [[visual:geo-solar-system-order]]

  <table class="hand-table">
    <thead><tr><th>Planet</th><th>Revolution</th><th>Rotation</th><th>Moons</th><th>Key Exam Facts</th></tr></thead>
    <tbody>
      <tr><td><strong>Mercury</strong></td><td>88 d</td><td>59 d</td><td>0</td><td>Smallest; nearest to Sun; no atmosphere; morning/evening star</td></tr>
      <tr><td><strong>Venus</strong></td><td>224.7 d</td><td>243 d</td><td>0</td><td><mark>Retrograde (E&rarr;W)</mark>; <strong>hottest</strong> (CO₂ greenhouse); size ≈ Earth</td></tr>
      <tr><td><strong>Earth</strong></td><td>365.25 d</td><td>24 hr</td><td>1</td><td>3rd from Sun; 5th largest; Blue Planet; Geoid; only known life</td></tr>
      <tr><td><strong>Mars</strong></td><td>687 d</td><td>~24 hr</td><td>2</td><td>Red Planet; <strong>Phobos &amp; Deimos</strong>; 2018 liquid lake under S. pole</td></tr>
      <tr><td><strong>Jupiter</strong></td><td>~12 yr</td><td>9 hr 56 m</td><td>115 (Apr 2026)</td><td><strong>Largest</strong>; Great Red Spot; mass &gt; all others combined; 1994 Shoemaker-Levy</td></tr>
      <tr><td><strong>Saturn</strong></td><td>29 yr 5 mo</td><td>10 hr 40 m</td><td>293 (Jun 2026)</td><td>7 main rings; <strong>least dense</strong> (&lt;water); yellowish; most moons</td></tr>
      <tr><td><strong>Uranus</strong></td><td>84 yr</td><td>17 hr 14 m</td><td>29</td><td>1st found by telescope (<strong>Herschel, 1781</strong>); <mark>retrograde</mark>; rolls on side</td></tr>
      <tr><td><strong>Neptune</strong></td><td>164 yr</td><td>16 hr 7 m</td><td>16</td><td>Not naked-eye visible; discovered using Newton&apos;s law of gravitation</td></tr>
    </tbody>
  </table>

  <table class="hand-table">
    <thead><tr><th>Body</th><th>Notable Satellites</th><th>Special Exam Feature</th></tr></thead>
    <tbody>
      <tr><td><strong>Earth</strong></td><td>Moon</td><td>Rotation = Revolution = <strong>27.3 days</strong>; tidally locked; no atmosphere</td></tr>
      <tr><td><strong>Jupiter</strong></td><td>Ganymede, Callisto, Io, Europa (Galilean)</td><td><strong>Ganymede</strong> = largest moon; <strong>Europa</strong> = subsurface liquid ocean</td></tr>
      <tr><td><strong>Saturn</strong></td><td>Titan, Enceladus, Mimas, Rhea, Dione, Tethys, Iapetus</td><td><strong>Titan</strong> = only moon with dense N₂ atmosphere &amp; methane lakes</td></tr>
      <tr><td><strong>Uranus / Neptune / Pluto</strong></td><td>Titania, Oberon · Triton · Charon</td><td><strong>Titania</strong> largest of Uranus; <strong>Triton</strong> retrograde (Kuiper Belt); Pluto visited by <em>New Horizons (Jul 2015)</em></td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">1.7 Other Solar System Objects &amp; Exoplanets</h2>
  <div class="hand-row">
    <div>
      <ul class="hand-list hand-check">
        <li><strong>Goldilocks (Habitable) Zone:</strong> Region where liquid water can exist on a planet&apos;s surface (Earth ideal; Venus/Mars unsuitable).</li>
        <li><strong>Asteroids:</strong> Between <strong>Mars &amp; Jupiter</strong>; largest = <strong>Ceres (~1000 km</strong>, dwarf planet). Impact craters: <strong>Meteor Crater (Arizona)</strong>, <strong>Lonar Lake (Maharashtra, India)</strong>.</li>
        <li><strong>Comets:</strong> Elliptical orbits; tail always points <strong>away from Sun</strong>. <strong>Halley&apos;s Comet:</strong> ~76 yrs (last <strong>1986</strong>, next <strong>~2061</strong>).</li>
        <li><strong>Meteors vs Meteorites:</strong> Meteors burn up in atmosphere (shooting stars); Meteorites reach Earth&apos;s surface; Meteor shower = Earth crossing comet tail.</li>
      </ul>
    </div>
    <div class="hand-oval-green">
      <strong>Key Exoplanets (6,000+ confirmed, Sep 2025)</strong>
      <b>TRAPPIST-1:</b> 7 Earth-sized planets (Spitzer; 3 habitable)<br/>
      <b>EPIC 211945201b:</b> Discovered by <strong>PRL (ISRO)</strong> via PARAS, Mt Abu (Jun 2018; 600 ly)<br/>
      <b>WD 1586b:</b> Jupiter-sized planet orbiting a white dwarf (NASA TESS, Sep 2020)
    </div>
  </div>
</div>`,
  quiz: [
    pyq("SSC CGL · 2022 · Shift 2", "Which theory of the origin of the universe is most widely accepted and was proposed by Georges Lemaître?", ["Steady State Theory", "Big Bang Theory", "Pulsating Theory", "Geocentric Theory"], 1, "Georges Lemaître proposed the Big Bang Theory in the 1930s (evidenced by George Gamow, CMBR, WMAP, and Red Shift)."),
    pyq("RRB NTPC · 2021 · Shift 1", "Who proposed the Heliocentric Theory placing the Sun at the centre of the universe?", ["Ptolemy", "Copernicus", "Edwin Hubble", "William Herschel"], 1, "Nicolaus Copernicus (AD 1543) proposed the Heliocentric model, replacing Ptolemy's Geocentric model (AD 140)."),
    pyq("SSC CHSL · 2023 · Shift 1", "Approximately how long does sunlight take to reach Earth?", ["4.3 minutes", "8.3 minutes", "12.5 minutes", "1.25 seconds"], 1, "Earth is ~150 million km (1 AU) from the Sun, and sunlight takes ~8.3 minutes (500 seconds) to reach Earth."),
    pyq("SSC CGL · 2021 · Shift 3", "Which is the nearest star to Earth beyond our Solar System?", ["Alpha Centauri", "Sirius", "Proxima Centauri", "Betelgeuse"], 2, "Proxima Centauri lies ~4.3 light years away and is the nearest star beyond the Sun."),
    pyq("IB ACIO · 2024 · Shift 2", "The Chandrasekhar Limit (~1.44 solar masses) defines the maximum stable mass of a:", ["Neutron Star", "White Dwarf", "Red Supergiant", "Quasar"], 1, "Calculated by Subrahmanyan Chandrasekhar, a White Dwarf exceeding 1.44 solar masses collapses into a neutron star or black hole."),
    pyq("RRB NTPC · 2022 · Shift 2", "LIGO-India, the third gravitational wave detector approved by the Union Cabinet, is being built in which state?", ["Gujarat", "Karnataka", "Maharashtra", "Tamil Nadu"], 2, "LIGO-India is being constructed in Hingoli district, Maharashtra, in collaboration with LIGO (USA)."),
    pyq("SSC MTS · 2023 · Shift 1", "Which is the hottest planet in our Solar System due to its extreme CO₂ greenhouse atmosphere?", ["Mercury", "Venus", "Mars", "Jupiter"], 1, "Despite Mercury being closer to the Sun, Venus is hotter because its dense CO₂ atmosphere traps heat via a runaway greenhouse effect."),
    pyq("SSC CGL · 2020 · Shift 1", "Which two planets show retrograde rotation (East to West)?", ["Mercury and Mars", "Venus and Uranus", "Jupiter and Saturn", "Earth and Neptune"], 1, "Venus and Uranus rotate East to West (retrograde), opposite to the other six planets."),
    pyq("RRB Group D · 2022 · Shift 3", "The Asteroid Belt lies between the orbits of which two planets?", ["Earth and Mars", "Mars and Jupiter", "Jupiter and Saturn", "Venus and Earth"], 1, "Most asteroids orbit between Mars and Jupiter; Ceres (~1,000 km) is the largest body in the belt."),
    pyq("SSC CPO · 2022 · Shift 2", "Which is the largest natural satellite (moon) in the Solar System?", ["Titan", "Europa", "Ganymede", "Triton"], 2, "Ganymede, one of Jupiter's four Galilean moons, is the largest moon in the Solar System."),
    pyq("WBCS Prelims · 2021", "Which moon of Saturn is the only natural satellite with a dense nitrogen atmosphere?", ["Enceladus", "Mimas", "Titan", "Rhea"], 2, "Titan possesses a dense nitrogen-rich atmosphere and surface lakes of liquid methane."),
    pyq("RRB NTPC · 2020 · Shift 1", "Lonar Lake in Maharashtra, India, is famous as a:", ["Glacial tarn lake", "Volcanic caldera", "Meteorite impact crater lake", "Oxbow lake"], 2, "Lonar Lake in Maharashtra was formed by a high-speed meteorite impact."),
    pyq("SSC CHSL · 2022 · Shift 3", "Halley's Comet, last seen in 1986, appears approximately once every:", ["26 years", "50 years", "76 years", "105 years"], 2, "Halley's Comet returns every ~76 years and is next expected around 2061."),
    prac("Approximately what percentage of the Universe's total composition is Dark Energy?", ["27%", "5%", "68%", "45%"], 2, "The Universe comprises ~68% Dark Energy, ~27% Dark Matter, and only ~5% Visible Matter."),
    prac("Which galaxy type makes up ~80% of all galaxies and includes our Milky Way?", ["Elliptical", "Spiral", "Irregular", "Radio Galaxy"], 1, "Spiral galaxies account for ~80% of galaxies; the Milky Way (Akash Ganga) is a spiral galaxy with Sagittarius A* at its core."),
    prac("Which planet has an average density lower than that of liquid water?", ["Jupiter", "Saturn", "Uranus", "Neptune"], 1, "Saturn is the least dense planet in the Solar System—its density is lower than liquid water."),
    prac("Which Indian institute discovered the exoplanet EPIC 211945201b in 2018 using the PARAS spectrograph at Mount Abu?", ["IUCAA", "PRL (ISRO)", "IIA", "NCRA"], 1, "The Physical Research Laboratory (PRL, ISRO) discovered EPIC 211945201b (~600 ly away) on 7 June 2018."),
    prac("In which year did the International Astronomical Union (IAU) reclassify Pluto as a dwarf planet?", ["2002", "2006", "2010", "2015"], 1, "The IAU demoted Pluto to dwarf planet status in 2006, leaving 8 major planets."),
  ],
  bnContent: {
    title: "মহাবিশ্ব ও সৌরজগৎ",
    summary: "মহাবিশ্বের উৎপত্তি তত্ত্ব (বিগ ব্যাং, রেড শিফট, স্টেডি স্টেট), গ্যালাক্সি ও ছায়াপথ, নক্ষত্রের জীবনচক্র ও চন্দ্রশেখর সীমা, মহাকর্ষীয় তরঙ্গ ও LIGO-India, সূর্য, ৮টি গ্রহ, উপগ্রহ, গ্রহাণু, ধূমকেতু, উল্কা ও এক্সোপ্ল্যানেট।",
    contentHtml: `<div class="hand-sheet">
  <div class="hand-row">
    <div>
      <h2 class="hand-sec">1.1 মৌলিক সংজ্ঞা ও 1.2 মহাবিশ্বের তত্ত্বসমূহ</h2>
      <ul class="hand-list hand-arrow">
        <li><strong>মহাবিশ্ব (Universe):</strong> সমস্ত নক্ষত্র, গ্রহ, উপগ্রহ, গ্রহাণু, উল্কা, ধূমকেতু, ধূলিকণা ও গ্যাসের সমষ্টি।</li>
        <li><strong>জ্যোতির্বিজ্ঞান (Astronomy):</strong> মহাজাগতিক বস্তুর বিজ্ঞান; <strong>কসমোলজি:</strong> বৃহৎ পরিসরে মহাবিশ্বের অধ্যয়ন।</li>
        <li><strong>প্রাচীন তত্ত্ব:</strong> <strong>Geocentric</strong> (টলেমি, 140 খ্রি. — পৃথিবী কেন্দ্রে) · <strong>Heliocentric</strong> (কোপারনিকাস, 1543 — সূর্য কেন্দ্রে) · <strong>হাবল (1925)</strong> (অনেক গ্যালাক্সি নিয়ে গঠিত)।</li>
        <li><strong>মহাবিশ্বের পরিণতি:</strong> <strong>Big Crunch</strong> (সংকোচন) · <strong>Big Rip</strong> · <strong>Heat Death / Big Freeze</strong> (WMAP সমর্থিত)।</li>
      </ul>
    </div>
    <div class="hand-sticky">
      <span class="hand-sticky-title">গঠন ও বয়স</span>
      <strong>ডার্ক এনার্জি:</strong> 68%<br/><strong>ডার্ক ম্যাটার:</strong> 27%<br/><strong>দৃশ্যমান পদার্থ:</strong> 5% (H 72–75%, He 23–26%)<br/><br/>
      <strong>মহাবিশ্বের বয়স:</strong> 13.8 বিলিয়ন বছর<br/><strong>সৌরজগৎ:</strong> 4.5 বিলিয়ন বছর
    </div>
  </div>
  <table class="hand-table">
    <thead><tr><th>তত্ত্ব</th><th>প্রবক্তা</th><th>মূল ধারণা</th><th>অবস্থা</th></tr></thead>
    <tbody>
      <tr><td><strong>বিগ ব্যাং তত্ত্ব</strong></td><td>জর্জেস ল্যমেত্র (১৯৩০); গ্যামো</td><td>~13.8 বিলিয়ন বছর আগে প্রবল বিস্ফোরণ → প্রসারণ</td><td>সর্বাধিক গৃহীত (CMBR, WMAP, Red Shift)</td></tr>
      <tr><td><strong>রেড শিফট তত্ত্ব</strong></td><td>হাবল / ডপলার</td><td>কাছে এলে নীল, দূরে গেলে লাল সরণ</td><td>বিগ ব্যাং-কে সমর্থন করে</td></tr>
      <tr><td><strong>স্টেডি স্টেট</strong></td><td>বন্ডি, গোল্ড, ফ্রেড হয়েল</td><td>গ্যালাক্সির সংখ্যা সর্বদা ধ্রুবক</td><td>বেশিরভাগ ক্ষেত্রে বাতিল</td></tr>
      <tr><td><strong>পালসেটিং তত্ত্ব</strong></td><td>একাধিক বিজ্ঞানী</td><td>পর্যায়ক্রমে প্রসারণ ও সংকোচন</td><td>বিকল্প অনুমান</td></tr>
    </tbody>
  </table>
  <div class="hand-row">
    <div>
      <h2 class="hand-sec">1.3 ছায়াপথ ও 1.4 নক্ষত্রের জীবনচক্র</h2>
      <ul class="hand-list">
        <li>আমাদের গ্যালাক্সি <strong>আকাশগঙ্গা (Milky Way)</strong>: সর্পিল (Spiral), ~100 বিলিয়ন নক্ষত্র; কেন্দ্রে <strong>Sagittarius A*</strong> ব্ল্যাক হোল।</li>
        <li><strong>ধরন:</strong> সর্পিল (80%), উপবৃত্তাকার (18% — প্রাচীনতম), অনিয়মিত (2% — নবীনতম)।</li>
        <li><strong>সূর্য থেকে আলো পৌঁছাতে:</strong> <strong>8.3 মিনিট (500 সেকেন্ড)</strong>। নিকটতম নক্ষত্র (সূর্যের বাইরে): <strong>প্রক্সিমা সেন্টোরি (4.3 আলোকবর্ষ)</strong>।</li>
      </ul>
    </div>
    <div class="hand-oval-blue">
      <strong>সূর্য ও LIGO-India</strong>
      <b>ভর:</b> সৌরজগতের 99.9% · <b>দূরত্ব:</b> 150M km (1 AU)<br/>
      <b>পৃষ্ঠ তাপমাত্রা:</b> ~5,800 K · <b>কেন্দ্র:</b> 15M K (ফিউশন)<br/>
      <b>LIGO-India:</b> হিঙ্গোলি, মহারাষ্ট্র (এপ্রিল 2023 অনুমোদিত; লক্ষ্য ~2030)
    </div>
  </div>
  [[visual:geo-star-lifecycle]]
  <h2 class="hand-sec">1.6 সৌরজগৎ — ৮টি গ্রহ ও গুরুত্বপূর্ণ উপগ্রহ</h2>
  [[visual:geo-solar-system-order]]
  <table class="hand-table">
    <thead><tr><th>গ্রহ</th><th>পরিক্রমণ</th><th>আবর্তন</th><th>উপগ্রহ</th><th>প্রধান তথ্য</th></tr></thead>
    <tbody>
      <tr><td><strong>বুধ (Mercury)</strong></td><td>88 দিন</td><td>59 দিন</td><td>0</td><td>ক্ষুদ্রতম ও নিকটতম; বায়ুমণ্ডল নেই</td></tr>
      <tr><td><strong>শুক্র (Venus)</strong></td><td>224.7 দিন</td><td>243 দিন</td><td>0</td><td>বিপরীত আবর্তন (পূর্ব→পশ্চিম); <strong>উষ্ণতম</strong> (CO₂)</td></tr>
      <tr><td><strong>পৃথিবী (Earth)</strong></td><td>365.25 দিন</td><td>24 ঘণ্টা</td><td>1</td><td>৩য় গ্রহ; নীল গ্রহ; জিওড আকৃতি</td></tr>
      <tr><td><strong>মঙ্গল (Mars)</strong></td><td>687 দিন</td><td>~24 ঘণ্টা</td><td>2</td><td>লাল গ্রহ; <strong>ফোবোস ও ডেইমোস</strong></td></tr>
      <tr><td><strong>বৃহস্পতি (Jupiter)</strong></td><td>~12 বছর</td><td>9 ঘ 56 মি</td><td>115 (Apr 2026)</td><td><strong>বৃহত্তম</strong>; গ্যানিমিড বৃহত্তম উপগ্রহ</td></tr>
      <tr><td><strong>শনি (Saturn)</strong></td><td>29 ব 5 মা</td><td>10 ঘ 40 মি</td><td>293 (Jun 2026)</td><td>৭টি বলয়; <strong>সর্বনিম্ন ঘনত্ব</strong>; সর্বাধিক উপগ্রহ</td></tr>
      <tr><td><strong>ইউরেনাস (Uranus)</strong></td><td>84 বছর</td><td>17 ঘ 14 মি</td><td>29</td><td>হার্শেল (1781) আবিষ্কৃত; বিপরীত আবর্তন</td></tr>
      <tr><td><strong>নেপচুন (Neptune)</strong></td><td>164 বছর</td><td>16 ঘ 7 মি</td><td>16</td><td>মহাকর্ষ সূত্র দ্বারা আবিষ্কৃত</td></tr>
    </tbody>
  </table>
  <h2 class="hand-sec">1.7 গ্রহাণু, ধূমকেতু, উল্কা ও এক্সোপ্ল্যানেট</h2>
  <ul class="hand-list hand-check">
    <li><strong>গ্রহাণুপুঞ্জ বলয়:</strong> <strong>মঙ্গল ও বৃহস্পতির</strong> মধ্যে; বৃহত্তম <strong>সেরেস (~1000 km)</strong>। উল্কাপাত হ্রদ: <strong>লোনার হ্রদ (মহারাষ্ট্র)</strong>।</li>
    <li><strong>ধূমকেতু:</strong> লেজ সর্বদা সূর্যের বিপরীত দিকে। <strong>হ্যালির ধূমকেতু:</strong> ~76 বছর পর (শেষ 1986, পরের ~2061)।</li>
    <li><strong>টাইটান (শনি):</strong> ঘন নাইট্রোজেন বায়ুমণ্ডলযুক্ত একমাত্র উপগ্রহ। <strong>গ্যানিমিড (বৃহস্পতি):</strong> বৃহত্তম উপগ্রহ।</li>
    <li><strong>এক্সোপ্ল্যানেট:</strong> 6,000+ নিশ্চিত (Sep 2025)। <strong>EPIC 211945201b:</strong> PRL (ISRO), মাউন্ট আবু (2018)।</li>
  </ul>
</div>`,
    keyTakeaways: [
      "বিগ ব্যাং তত্ত্ব (জর্জেস ল্যমেত্র, ১৯৩০) সর্বাধিক গৃহীত; মহাবিশ্বের বয়স ~13.8 বিলিয়ন বছর, সৌরজগৎ ~4.5 বিলিয়ন বছর।",
      "মহাবিশ্বের গঠন: ডার্ক এনার্জি (68%) > ডার্ক ম্যাটার (27%) > দৃশ্যমান পদার্থ (5%)। আকাশগঙ্গা একটি সর্পিল ছায়াপথ।",
      "চন্দ্রশেখর সীমা = 1.44 সৌর ভর (শ্বেত বামনের সর্বোচ্চ স্থির ভর); এর বেশি হলে নিউট্রন স্টার বা ব্ল্যাক হোল।",
      "উষ্ণতম গ্রহ = শুক্র; বৃহত্তম = বৃহস্পতি; সর্বনিম্ন ঘনত্ব ও সর্বাধিক উপগ্রহ = শনি (293)। শুক্র ও ইউরেনাস বিপরীত দিকে ঘোরে।",
      "গ্রহাণুপুঞ্জ বলয়: মঙ্গল ও বৃহস্পতির মাঝে। বৃহত্তম উপগ্রহ = গ্যানিমিড; ঘন বায়ুমণ্ডলযুক্ত উপগ্রহ = টাইটান।",
    ],
    quiz: [
      pyq("SSC CGL · 2022 · Shift 2", "মহাবিশ্বের উৎপত্তি সংক্রান্ত কোন তত্ত্বটি সর্বাধিক গৃহীত এবং জর্জেস ল্যমেত্র প্রস্তাব করেছিলেন?", ["স্টেডি স্টেট তত্ত্ব", "বিগ ব্যাং তত্ত্ব", "পালসেটিং তত্ত্ব", "জিওসেন্ট্রিক তত্ত্ব"], 1, "১৯৩০-এর দশকে জর্জেস ল্যমেত্র বিগ ব্যাং তত্ত্ব প্রস্তাব করেন (গ্যামো, CMBR ও রেড শিফট দ্বারা প্রমাণিত)।"),
      pyq("RRB NTPC · 2021 · Shift 1", "সূর্য মহাবিশ্বের কেন্দ্রে — এই হেলিওসেন্ট্রিক তত্ত্ব কে প্রস্তাব করেন?", ["টলেমি", "কোপারনিকাস", "এডউইন হাবল", "উইলিয়াম হার্শেল"], 1, "কোপারনিকাস (1543 খ্রি.) হেলিওসেন্ট্রিক তত্ত্ব প্রস্তাব করেন।"),
      pyq("SSC CHSL · 2023 · Shift 1", "সূর্য থেকে পৃথিবীতে আলো পৌঁছাতে আনুমানিক কত সময় লাগে?", ["4.3 মিনিট", "8.3 মিনিট", "12.5 মিনিট", "1.25 সেকেন্ড"], 1, "পৃথিবী সূর্য থেকে ~150 মিলিয়ন km দূরে; আলো পৌঁছাতে ~8.3 মিনিট (500 সেকেন্ড) লাগে।"),
      pyq("SSC CGL · 2021 · Shift 3", "সৌরজগতের বাইরে পৃথিবীর নিকটতম নক্ষত্র কোনটি?", ["আলফা সেন্টোরি", "সিরিয়াস", "প্রক্সিমা সেন্টোরি", "বেটেলজিউস"], 2, "প্রক্সিমা সেন্টোরি ~4.3 আলোকবর্ষ দূরে অবস্থিত।"),
      pyq("IB ACIO · 2024 · Shift 2", "চন্দ্রশেখর সীমা (~1.44 সৌর ভর) কোন নক্ষত্রের সর্বোচ্চ স্থির ভর নির্ধারণ করে?", ["নিউট্রন স্টার", "শ্বেত বামন (White Dwarf)", "লোহিত সুপারজায়ান্ট", "কোয়াসার"], 1, "সুব্রহ্মণ্যন চন্দ্রশেখর নির্ণয় করেন যে 1.44 সৌর ভরের বেশি হলে শ্বেত বামন স্থির থাকতে পারে না।"),
      pyq("RRB NTPC · 2022 · Shift 2", "LIGO-India মহাকর্ষীয় তরঙ্গ শনাক্তকারী কেন্দ্র কোন রাজ্যে নির্মিত হচ্ছে?", ["গুজরাট", "কর্ণাটক", "মহারাষ্ট্র", "তামিলনাড়ু"], 2, "মহারাষ্ট্রের হিঙ্গোলি জেলায় LIGO-India নির্মিত হচ্ছে।"),
      pyq("SSC MTS · 2023 · Shift 1", "অত্যধিক CO₂ গ্রিনহাউস প্রভাবের কারণে সৌরজগতের উষ্ণতম গ্রহ কোনটি?", ["বুধ", "শুক্র", "মঙ্গল", "বৃহস্পতি"], 1, "ঘন CO₂ বায়ুমণ্ডলের কারণে শুক্র বুধের চেয়েও উষ্ণ।"),
      pyq("SSC CGL · 2020 · Shift 1", "কোন দুটি গ্রহ বিপরীত দিকে (পূর্ব থেকে পশ্চিমে) আবর্তন করে?", ["বুধ ও মঙ্গল", "শুক্র ও ইউরেনাস", "বৃহস্পতি ও শনি", "পৃথিবী ও নেপচুন"], 1, "শুক্র ও ইউরেনাস পূর্ব থেকে পশ্চিমে ঘোরে।"),
      pyq("RRB Group D · 2022 · Shift 3", "গ্রহাণুপুঞ্জ বলয় (Asteroid Belt) কোন দুটি গ্রহের কক্ষপথের মাঝে অবস্থিত?", ["পৃথিবী ও মঙ্গল", "মঙ্গল ও বৃহস্পতি", "বৃহস্পতি ও শনি", "শুক্র ও পৃথিবী"], 1, "মঙ্গল ও বৃহস্পতির মাঝে গ্রহাণুপুঞ্জ বলয় অবস্থিত; বৃহত্তম সেরেস।"),
      pyq("SSC CPO · 2022 · Shift 2", "সৌরজগতের বৃহত্তম উপগ্রহ কোনটি?", ["টাইটান", "ইউরোপা", "গ্যানিমিড", "ট্রাইটন"], 2, "বৃহস্পতির উপগ্রহ গ্যানিমিড সৌরজগতের বৃহত্তম।"),
      pyq("WBCS Prelims · 2021", "শনির কোন উপগ্রহটি ঘন নাইট্রোজেন বায়ুমণ্ডলযুক্ত একমাত্র উপগ্রহ?", ["এনসেলাডাস", "মিমাস", "টাইটান", "রিয়া"], 2, "টাইটানে ঘন নাইট্রোজেন বায়ুমণ্ডল ও মিথেন হ্রদ রয়েছে।"),
      pyq("RRB NTPC · 2020 · Shift 1", "মহারাষ্ট্রের লোনার হ্রদ কীসের উদাহরণ?", ["হিমবাহ হ্রদ", "আগ্নেয় ক্যালডেরা", "উল্কাপাত গহ্বর হ্রদ", "অশ্বক্ষুরাকৃতি হ্রদ"], 2, "উল্কাপিণ্ডের আঘাতে লোনার হ্রদ গঠিত হয়।"),
      pyq("SSC CHSL · 2022 · Shift 3", "১৯৮৬ সালে দেখা যাওয়া হ্যালির ধূমকেতু আনুমানিক কত বছর পরপর ফিরে আসে?", ["26 বছর", "50 বছর", "76 বছর", "105 বছর"], 2, "হ্যালির ধূমকেতু ~76 বছর পরপর ফিরে আসে (পরবর্তী ~2061)।"),
      prac("মহাবিশ্বের মোট উপাদানের আনুমানিক কত শতাংশ ডার্ক এনার্জি?", ["27%", "5%", "68%", "45%"], 2, "ডার্ক এনার্জি 68%, ডার্ক ম্যাটার 27%, দৃশ্যমান পদার্থ 5%।"),
      prac("আকাশগঙ্গা (Milky Way) কোন ধরনের ছায়াপথ?", ["উপবৃত্তাকার", "সর্পিল (Spiral)", "অনিয়মিত", "রেডিও"], 1, "আকাশগঙ্গা সর্পিল ছায়াপথ (~80% ছায়াপথই সর্পিল)।"),
      prac("কোন গ্রহের গড় ঘনত্ব জলের ঘনত্বের চেয়েও কম?", ["বৃহস্পতি", "শনি", "ইউরেনাস", "নেপচুন"], 1, "শনি সৌরজগতের সর্বনিম্ন ঘনত্বের গ্রহ।"),
      prac("২০১৮ সালে PRL (ISRO) কোন এক্সোপ্ল্যানেট আবিষ্কার করে?", ["TRAPPIST-1", "EPIC 211945201b", "WD 1586b", "Kepler-22b"], 1, "মাউন্ট আবু থেকে PARAS স্পেকট্রোগ্রাফে আবিষ্কৃত হয়।"),
      prac("IAU কত সালে প্লুটোকে বামন গ্রহ ঘোষণা করে?", ["2002", "2006", "2010", "2015"], 1, "2006 সালে IAU প্লুটোকে বামন গ্রহ হিসেবে শ্রেণিবদ্ধ করে।"),
    ],
  },
};

export const CH2 = {
  id: "ch-physgeo-02",
  moduleId: "mod-geography",
  slug: "planet-earth",
  chapterNumber: 2,
  title: "Planet Earth",
  summary:
    "Earth's geoid shape & measurements, age dating methods, rotation & revolution, Milankovitch cycles, seasons/solstices/equinoxes, latitudes & longitudes (countries, IST 82.5°E, IDL rules), Moon, eclipses, magnetic field, Van Allen belts & tides.",
  readTimeMinutes: 15,
  sortOrder: 20,
  keyTakeaways: [
    "Earth is an Oblate Spheroid / Geoid (Eq. Ø 12,756 km, Polar Ø 12,714 km, diff ~42 km, density 5.52 g/cm³ — densest planet). Gravity is strongest at poles, weakest at equator.",
    "Perihelion (closest, ~147M km) = 3 January; Aphelion (farthest, ~152M km) = 4 July. Summer Solstice = 21 June (Cancer); Winter Solstice = 22 Dec (Capricorn); Equinoxes = 21 Mar & 23 Sep.",
    "1° latitude ≈ 111 km (Equator = only Great Circle parallel). 15° longitude = 1 hr; 1° = 4 min. IST = 82.5°E (+5:30 GMT). IDL (180°): America→Asia add 1 day; Asia→America subtract 1 day.",
    "Solar Eclipse = New Moon (Conjunction); Lunar Eclipse = Full Moon (Opposition). Moon is tidally locked (27.322 days); surface gravity 1/6th of Earth.",
    "Spring Tides (Syzygy: New/Full Moon) = max range; Neap Tides (90°: 1st/3rd Quarter) = min range. World's largest tidal range: Bay of Fundy, Canada (~16 m).",
  ],
  contentHtml: `<div class="hand-sheet">
  <div class="hand-row">
    <div>
      <h2 class="hand-sec">2.1 Shape, Size &amp; Age of Earth</h2>
      <ul class="hand-list hand-arrow">
        <li><strong>Shape:</strong> <strong>Oblate Spheroid / Geoid</strong> — equatorial bulge from centrifugal force of rotation. <strong>Geodesy:</strong> science of measuring Earth&apos;s shape &amp; size.</li>
        <li><strong>Gravity:</strong> Strongest at <strong>Poles</strong>, weakest at <strong>Equator</strong> (object weighs least at Equator).</li>
        <li><strong>Measurements:</strong> Eq. Ø <strong>12,756 km</strong> · Polar Ø <strong>12,714 km</strong> (diff ~42 km) · Circumference <strong>40,030 km</strong> · Surface <strong>510M km²</strong> (Water 70.8%, Land 29.2%) · Density <strong>5.52 g/cm³ (highest)</strong> · Speed <strong>29.8 km/s</strong> · Age <strong>~4.54B yrs</strong>.</li>
        <li><strong>Age Dating:</strong> <strong>Radioactive U-Pb</strong> (best/most accurate for old rocks; half-life ~5B yrs) · <strong>Carbon-14</strong> (half-life 5,600 yrs; up to ~15,000 yrs) · Erosion, Sedimentation, Ocean Salinity (approx.).</li>
      </ul>
    </div>
    <div class="hand-sticky">
      <span class="hand-sticky-title">Rotation vs. Revolution</span>
      <strong>Solar Day:</strong> 24 hrs<br/>
      <strong>Sidereal Day:</strong> 23 hr 56 min<br/>
      <strong>Eq. Speed:</strong> ~1,670 km/h<br/><br/>
      <strong>Perihelion:</strong> ~3 Jan (147M km)<br/>
      <strong>Aphelion:</strong> ~4 Jul (152M km)<br/>
      <strong>Sidereal Yr:</strong> 365.25 d + 20m 23s
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">2.2 Milankovitch Cycles &amp; 2.3 Seasons</h2>
      <table class="hand-table">
        <thead><tr><th>Cycle</th><th>Period</th><th>Effect</th></tr></thead>
        <tbody>
          <tr><td><strong>Eccentricity</strong></td><td>~1,00,000 yrs</td><td>Orbit shape: circular ↔ elliptical</td></tr>
          <tr><td><strong>Obliquity (Tilt)</strong></td><td>~40,000 yrs</td><td>Tilt 21.5°–24.5° (now <strong>23.5°</strong>; drives seasons!)</td></tr>
          <tr><td><strong>Precession</strong></td><td>~26,000 yrs</td><td>Axis wobble (Julian vs Gregorian calendar shift)</td></tr>
        </tbody>
      </table>
      <ul class="hand-list hand-check">
        <li><strong>21 June (Summer Solstice):</strong> Sun over <strong>Tropic of Cancer (23.5°N)</strong>; longest day in N.H.; Midnight Sun at Arctic Circle.</li>
        <li><strong>22 Dec (Winter Solstice):</strong> Sun over <strong>Tropic of Capricorn (23.5°S)</strong>; shortest day in N.H.</li>
        <li><strong>21 Mar &amp; 23 Sep (Equinoxes):</strong> Sun over <strong>Equator</strong>; Day = Night everywhere.</li>
      </ul>
    </div>
    <div class="hand-oval-blue">
      <strong>Time Zones &amp; IDL Quick Key</strong>
      <b>Total Latitudes:</b> 181 · <b>Longitudes:</b> 360<br/>
      <b>Prime Meridian (0°):</b> Greenwich (1884)<br/>
      <b>IST:</b> 82.5°E (+5 hr 30 min)<br/>
      <b>Russia:</b> 11 zones · <b>USA/Canada:</b> 5 each<br/>
      <b>China:</b> 1 official time zone!<br/>
      <b>Samoa (2011):</b> Shifted IDL east for AUS/NZ trade
    </div>
  </div>

  [[visual:geo-seasons-idl]]

  <h2 class="hand-sec">2.4 Latitudes, Longitudes &amp; Countries Crossed</h2>
  [[visual:geo-earth-latitudes]]
  <table class="hand-table">
    <thead><tr><th>Line</th><th>Key Countries Crossed (Exam Favorites)</th></tr></thead>
    <tbody>
      <tr><td><strong>Equator (0°)</strong></td><td>Ecuador, Colombia, Brazil, Gabon, Congo, Uganda, Kenya, Somalia, Maldives, Indonesia, Kiribati</td></tr>
      <tr><td><strong>Tropic of Cancer (23.5°N)</strong></td><td>Mexico, Egypt, Saudi Arabia, India, Bangladesh, Myanmar, China, Taiwan</td></tr>
      <tr><td><strong>Tropic of Capricorn (23.5°S)</strong></td><td>Chile, Argentina, Paraguay, Brazil, South Africa, Madagascar, Australia</td></tr>
      <tr><td><strong>Prime Meridian (0°)</strong></td><td>UK, France, Spain, Algeria, Mali, Ghana</td></tr>
    </tbody>
  </table>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">2.5 The Moon &amp; 2.6 Eclipses</h2>
      <ul class="hand-list">
        <li><strong>Moon:</strong> Ø <strong>3,474 km</strong> (~27% Earth); avg dist <strong>3,84,400 km</strong>; gravity <strong>1/6th Earth</strong>; density 3.344 g/cm³; escape velocity 2.376 km/s; moonlight takes <strong>1.25 sec</strong>; highest peak <strong>Mt. Leibnitz</strong> (35,000 ft).</li>
        <li><strong>Apollo 11:</strong> Neil Armstrong &amp; Edwin Aldrin — <strong>20 Jul 1969</strong> (21 Jul IST).</li>
        <li><strong>Solar Eclipse:</strong> <strong>New Moon</strong> (Conjunction — Moon between Sun &amp; Earth; Diamond Ring).</li>
        <li><strong>Lunar Eclipse:</strong> <strong>Full Moon</strong> (Opposition — Earth between Sun &amp; Moon; Blood Moon). Moon&apos;s 5° orbital tilt prevents eclipses every month.</li>
      </ul>
    </div>
    <div>
      <h2 class="hand-sec">2.7 Magnetic Field &amp; 2.8 Tides</h2>
      <ul class="hand-list hand-check">
        <li><strong>Dynamo Effect:</strong> Liquid outer core (Ni + Fe) generates magnetic field (axis tilted <strong>11.5°</strong>; reverses ~1M yrs). Magnetic Equator passes through <strong>Thumba, South India (ISRO)</strong>.</li>
        <li><strong>Van Allen Belts:</strong> Inner (650–10,000 km, protons) · Outer (10,000–65,000 km, electrons) → Auroras &amp; South Atlantic Anomaly.</li>
        <li><strong>Tidal Cycle:</strong> ~<strong>12 hr 25 min</strong>; <strong>Spring Tides</strong> (New/Full Moon, Syzygy) · <strong>Neap Tides</strong> (1st/3rd Quarter, 90°).</li>
        <li><strong>Records:</strong> Largest tidal range = <strong>Bay of Fundy, Canada (~16 m)</strong>; Amazon tidal bore = <strong>Pororoca</strong>.</li>
      </ul>
    </div>
  </div>
</div>`,
  quiz: [
    pyq("SSC CGL · 2022 · Shift 1", "What is the approximate difference between Earth's equatorial diameter and polar diameter?", ["12 km", "42 km", "84 km", "111 km"], 1, "Equatorial diameter (12,756 km) minus polar diameter (12,714 km) ≈ 42 km due to rotational bulge."),
    pyq("RRB NTPC · 2021 · Shift 2", "Which planet has the highest average density in the Solar System (5.52 g/cm³)?", ["Mercury", "Venus", "Earth", "Mars"], 2, "Earth is the densest planet at 5.52 g/cm³."),
    pyq("SSC CHSL · 2022 · Shift 1", "On which date is Earth closest to the Sun (Perihelion)?", ["4 July", "3 January", "21 June", "22 December"], 1, "Perihelion (~147 million km) occurs around 3 January; Aphelion (~152 million km) around 4 July."),
    pyq("SSC CGL · 2021 · Shift 2", "Which parallel of latitude is a Great Circle?", ["Tropic of Cancer", "Arctic Circle", "Equator", "Tropic of Capricorn"], 2, "Among all parallels of latitude, only the Equator (0°) is a Great Circle."),
    pyq("RRB NTPC · 2020 · Shift 2", "India Standard Time (IST) is based on which meridian?", ["75° E", "82.5° E", "85° E", "90° E"], 1, "IST uses 82.5° E longitude, which is +5 hours 30 minutes ahead of GMT."),
    pyq("SSC MTS · 2022 · Shift 3", "How many minutes does Earth take to rotate through 1° of longitude?", ["1 minute", "4 minutes", "15 minutes", "60 minutes"], 1, "360° ÷ 24 hours = 15° per hour, meaning 1° of longitude equals 4 minutes."),
    pyq("WBCS Prelims · 2022", "On which dates are day and night equal (Equinox) everywhere on Earth?", ["21 June & 22 December", "21 March & 23 September", "3 January & 4 July", "20 February & 20 August"], 1, "Vernal Equinox (21 March) and Autumnal Equinox (23 September) place the Sun overhead at the Equator."),
    pyq("SSC CPO · 2023 · Shift 1", "A Solar Eclipse always occurs on which lunar phase?", ["Full Moon", "First Quarter", "New Moon", "Third Quarter"], 2, "During a Solar Eclipse, the Moon lies between the Sun and Earth (Conjunction / New Moon)."),
    pyq("RRB NTPC · 2021 · Shift 3", "Earth's Magnetic Equator passes through which location in South India?", ["Sriharikota", "Thumba", "Kanyakumari", "Kochi"], 1, "The magnetic equator passes through Thumba (Kerala), site of ISRO's equatorial rocket launching station."),
    pyq("IB ACIO · 2023 · Shift 1", "Which bay in Canada experiences the world's largest tidal range (~16 metres)?", ["Hudson Bay", "Bay of Fundy", "James Bay", "Ungava Bay"], 1, "The Bay of Fundy, Canada, has the world's highest tidal range (~16 m / 53 ft)."),
    pyq("SSC CGL · 2023 · Shift 3", "Which dating method is most accurate for measuring the age of Earth's oldest rocks?", ["Carbon-14 dating", "Ocean salinity method", "Uranium-Lead (U-Pb) radioactive dating", "Sedimentation rate"], 2, "U-Pb dating (~5 billion year half-life) is best for ancient rocks; Carbon-14 only works up to ~15,000 years."),
    pyq("SSC CHSL · 2021 · Shift 2", "Spring Tides (highest tidal range) occur when the Sun, Moon, and Earth are:", ["At right angles (90°)", "Aligned in a straight line (Syzygy)", "At Apogee only", "During winter solstice only"], 1, "Spring Tides occur twice monthly during New Moon and Full Moon when Sun, Moon, and Earth align (Syzygy)."),
    pyq("RRB Group D · 2022 · Shift 1", "Which country officially uses only ONE time zone despite spanning a huge longitudinal width?", ["Russia", "Canada", "China", "USA"], 2, "China officially uses only one standard time zone (Russia uses 11; USA and Canada use 5 each)."),
    prac("When a traveller crosses the International Date Line (180°) from America to Asia (East to West), they:", ["Subtract one day", "Add one day (lose a calendar day)", "Keep the same date", "Add 6 hours"], 1, "Moving East→West across IDL skips forward by one day (add one day to the calendar)."),
    prac("Which Milankovitch cycle describes the ~26,000-year conical wobble of Earth's axis?", ["Eccentricity", "Obliquity", "Axial Precession", "Perihelion drift"], 2, "Axial Precession (~26,000 years) causes the precession of equinoxes and explains calendar drift."),
    prac("What is the approximate time taken for moonlight to reach Earth?", ["8.3 minutes", "1.25 seconds", "12.5 seconds", "3.2 seconds"], 1, "At ~3,84,400 km average distance, moonlight takes ~1.25 seconds to reach Earth."),
    prac("Which line passes through Ecuador, Colombia, Brazil, Gabon, Congo, Uganda, Kenya, Somalia, Maldives, and Indonesia?", ["Tropic of Cancer", "Equator", "Tropic of Capricorn", "Prime Meridian"], 1, "All listed countries are crossed by the Equator (0°)."),
    prac("The tidal bore on the Amazon River is locally known as:", ["Bora", "Pororoca", "Tsunami", "Seiche"], 1, "Pororoca is the famous strong tidal bore rushing up the Amazon River."),
  ],
  bnContent: {
    title: "গ্রহ পৃথিবী",
    summary: "পৃথিবীর জিওড আকৃতি ও পরিমাপ, বয়স নির্ণয়, আবর্তন ও পরিক্রমণ, মিলানকোভিচ চক্র, ঋতু পরিবর্তন, অক্ষরেখা ও দ্রাঘিমারেখা, সময় গণনা, IST ও IDL, চাঁদ, গ্রহণ, চৌম্বক ক্ষেত্র, ভ্যান অ্যালেন বলয় ও জোয়ার-ভাটা।",
    contentHtml: `<div class="hand-sheet">
  <div class="hand-row">
    <div>
      <h2 class="hand-sec">2.1 আকৃতি, আয়তন ও বয়স</h2>
      <ul class="hand-list hand-arrow">
        <li><strong>আকৃতি:</strong> <strong>অভিগত গোলক / জিওড (Geoid)</strong> — নিরক্ষীয় স্ফীতি ও মেরু চ্যাপ্টা। মাধ্যাকর্ষণ <strong>মেরুতে সর্বাধিক</strong> ও নিরক্ষরেখায় সর্বনিম্ন।</li>
        <li><strong>পরিমাপ:</strong> নিরক্ষীয় ব্যাস <strong>12,756 km</strong> · মেরু ব্যাস <strong>12,714 km</strong> (পার্থক্য ~42 km) · পরিধি <strong>40,030 km</strong> · ঘনত্ব <strong>5.52 g/cm³ (সর্বাধিক)</strong> · বয়স <strong>~4.54 বিলিয়ন বছর</strong>।</li>
        <li><strong>বয়স নির্ণয়:</strong> <strong>ইউরেনিয়াম-লেড (U-Pb)</strong> পদ্ধতি প্রাচীন শিলার জন্য সেরা; <strong>কার্বন-14</strong> (~15,000 বছর পর্যন্ত)।</li>
      </ul>
    </div>
    <div class="hand-sticky">
      <span class="hand-sticky-title">আবর্তন ও পরিক্রমণ</span>
      <strong>সৌর দিন:</strong> 24 ঘ · <strong>নাক্ষত্র দিন:</strong> 23 ঘ 56 মি<br/>
      <strong>অনুসূর:</strong> 3 জানুয়ারি (147M km)<br/>
      <strong>অপসূর:</strong> 4 জুলাই (152M km)
    </div>
  </div>
  <h2 class="hand-sec">2.3 ঋতু ও 2.4 অক্ষরেখা-দ্রাঘিমা</h2>
  [[visual:geo-seasons-idl]]
  [[visual:geo-earth-latitudes]]
  <ul class="hand-list hand-check">
    <li><strong>21 জুন:</strong> কর্কটক্রান্তিতে লম্ব রশ্মি (উ. দীর্ঘতম দিন)। <strong>22 ডিসেম্বর:</strong> মকরক্রান্তিতে (উ. ক্ষুদ্রতম দিন)। <strong>21 মার্চ ও 23 সেপ্টেম্বর:</strong> বিষুব (দিন = রাত)।</li>
    <li><strong>সময় ও IDL:</strong> 15° = 1 ঘণ্টা, 1° = 4 মিনিট। <strong>IST = 82.5°E (+5:30 GMT)</strong>। IDL (180°): আমেরিকা→এশিয়া ১ দিন যোগ।</li>
  </ul>
  <h2 class="hand-sec">2.5 চাঁদ · 2.6 গ্রহণ · 2.7 চৌম্বক ক্ষেত্র · 2.8 জোয়ার</h2>
  <ul class="hand-list">
    <li><strong>চাঁদ:</strong> ব্যাস 3,474 km, দূরত্ব 3,84,400 km, মাধ্যাকর্ষণ <strong>1/6 অংশ</strong>, আলো পৌঁছাতে <strong>1.25 সেকেন্ড</strong>।</li>
    <li><strong>গ্রহণ:</strong> সূর্যগ্রহণ = <strong>অমাবস্যা (Conjunction)</strong>; চন্দ্রগ্রহণ = <strong>পূর্ণিমা (Opposition)</strong>।</li>
    <li><strong>চৌম্বক নিরক্ষরেখা:</strong> দক্ষিণ ভারতের <strong>থুম্বা (ISRO)</strong> দিয়ে গেছে। <strong>সর্বাধিক জোয়ার সীমা:</strong> <strong>বে অব ফান্ডি, কানাডা (~16 m)</strong>।</li>
  </ul>
</div>`,
    keyTakeaways: [
      "পৃথিবী একটি জিওড; নিরক্ষীয় ব্যাস 12,756 km, মেরু ব্যাস 12,714 km, ঘনত্ব 5.52 g/cm³ (সর্বাধিক)।",
      "অনুসূর = 3 জানুয়ারি; অপসূর = 4 জুলাই। কর্কট সংক্রান্তি 21 জুন; মকর সংক্রান্তি 22 ডিসেম্বর; বিষুব 21 মার্চ ও 23 সেপ্টেম্বর।",
      "1° অক্ষাংশ ≈ 111 km; 1° দ্রাঘিমা = 4 মিনিট; IST = 82.5°E (+5:30 GMT)।",
      "সূর্যগ্রহণ অমাবস্যায় ও চন্দ্রগ্রহণ পূর্ণিমায় ঘটে। চাঁদের মাধ্যাকর্ষণ পৃথিবীর 1/6 অংশ।",
      "সর্বোচ্চ ভরা কোটাল (Spring Tide) অমাবস্যা ও পূর্ণিমায়; বিশ্বের সর্বোচ্চ জোয়ার সীমা = বে অব ফান্ডি (~16 m)।",
    ],
    quiz: [
      pyq("SSC CGL · 2022 · Shift 1", "পৃথিবীর নিরক্ষীয় ব্যাস ও মেরু ব্যাসের আনুমানিক পার্থক্য কত?", ["12 km", "42 km", "84 km", "111 km"], 1, "12,756 − 12,714 ≈ 42 km।"),
      pyq("RRB NTPC · 2021 · Shift 2", "সৌরজগতের সর্বাধিক ঘনত্বযুক্ত গ্রহ কোনটি (5.52 g/cm³)?", ["বুধ", "শুক্র", "পৃথিবী", "মঙ্গল"], 2, "পৃথিবীর গড় ঘনত্ব সর্বাধিক।"),
      pyq("SSC CHSL · 2022 · Shift 1", "কোন তারিখে পৃথিবী সূর্যের সবচেয়ে কাছে থাকে (অনুসূর)?", ["4 জুলাই", "3 জানুয়ারি", "21 জুন", "22 ডিসেম্বর"], 1, "অনুসূর ~3 জানুয়ারি।"),
      pyq("SSC CGL · 2021 · Shift 2", "নিচের কোন অক্ষরেখাটি একটি বৃহৎ বৃত্ত (Great Circle)?", ["কর্কটক্রান্তি", "সুমেরু বৃত্ত", "নিরক্ষরেখা", "মকরক্রান্তি"], 2, "একমাত্র নিরক্ষরেখাই বৃহৎ বৃত্ত।"),
      pyq("RRB NTPC · 2020 · Shift 2", "ভারতের প্রমাণ সময় (IST) কোন দ্রাঘিমারেখা অনুযায়ী নির্ধারিত?", ["75° E", "82.5° E", "85° E", "90° E"], 1, "82.5°E = GMT + 5 ঘণ্টা 30 মিনিট।"),
      pyq("SSC MTS · 2022 · Shift 3", "1° দ্রাঘিমা অতিক্রম করতে পৃথিবীর কত সময় লাগে?", ["1 মিনিট", "4 মিনিট", "15 মিনিট", "60 মিনিট"], 1, "15° = 1 ঘণ্টা → 1° = 4 মিনিট।"),
      pyq("WBCS Prelims · 2022", "কোন তারিখে সর্বত্র দিন ও রাত সমান হয় (বিষুব)?", ["21 জুন ও 22 ডিসেম্বর", "21 মার্চ ও 23 সেপ্টেম্বর", "3 জানুয়ারি ও 4 জুলাই", "20 ফেব্রুয়ারি ও 20 আগস্ট"], 1, "21 মার্চ ও 23 সেপ্টেম্বর বিষুব।"),
      pyq("SSC CPO · 2023 · Shift 1", "সূর্যগ্রহণ সবসময় কোন তিথিতে ঘটে?", ["পূর্ণিমা", "প্রথম চতুর্থাংশ", "অমাবস্যা", "তৃতীয় চতুর্থাংশ"], 2, "সূর্যগ্রহণ অমাবস্যায় ঘটে।"),
      pyq("RRB NTPC · 2021 · Shift 3", "পৃথিবীর চৌম্বক নিরক্ষরেখা দক্ষিণ ভারতের কোন স্থানের উপর দিয়ে গেছে?", ["শ্রীহরিকোটা", "থুম্বা", "কন্যাকুমারী", "কোচি"], 1, "কেরালার থুম্বা (ISRO)।"),
      pyq("IB ACIO · 2023 · Shift 1", "বিশ্বের সর্বোচ্চ জোয়ার সীমা (~16 m) কোথায় দেখা যায়?", ["হাডসন উপসাগর", "বে অব ফান্ডি", "জেমস বে", "উঙ্গাভা বে"], 1, "কানাডার বে অব ফান্ডি।"),
      pyq("SSC CGL · 2023 · Shift 3", "প্রাচীন শিলার বয়স নির্ণয়ে সবচেয়ে নির্ভুল পদ্ধতি কোনটি?", ["কার্বন-14", "লবণাক্ততা", "ইউরেনিয়াম-লেড (U-Pb)", "পলল সঞ্চয়"], 2, "U-Pb পদ্ধতি প্রাচীন শিলার জন্য সেরা।"),
      pyq("SSC CHSL · 2021 · Shift 2", "ভরা কোটাল (Spring Tide) কখন হয়?", ["সমকোণে (90°)", "একই সরলরেখায় (Syzygy)", "কেবল অপভূতে", "কেবল শীতে"], 1, "অমাবস্যা ও পূর্ণিমায়।"),
      pyq("RRB Group D · 2022 · Shift 1", "বিশাল বিস্তার সত্ত্বেও কোন দেশে কেবল একটি সরকারি সময় অঞ্চল রয়েছে?", ["রাশিয়া", "কানাডা", "চীন", "আমেরিকা"], 2, "চীনে ১টি সময় অঞ্চল।"),
      prac("IDL (180°) আমেরিকা থেকে এশিয়ার দিকে অতিক্রম করলে:", ["১ দিন বিয়োগ হয়", "১ দিন যোগ হয়", "তারিখ অপরিবর্তিত থাকে", "৬ ঘণ্টা যোগ হয়"], 1, "পূর্ব থেকে পশ্চিমে ১ দিন যোগ হয়।"),
      prac("পৃথিবীর অক্ষের ~26,000 বছরের দোলনকে কী বলে?", ["উৎকেন্দ্রতা", "অক্ষীয় নতি", "অক্ষীয় অগ্রগমন (Precession)", "অনুসূর"], 2, "অক্ষীয় অগ্রগমন ~26,000 বছর।"),
      prac("চাঁদ থেকে পৃথিবীতে আলো পৌঁছাতে কত সময় লাগে?", ["8.3 মিনিট", "1.25 সেকেন্ড", "12.5 সেকেন্ড", "3.2 সেকেন্ড"], 1, "প্রায় 1.25 সেকেন্ড।"),
      prac("নিরক্ষরেখা নিচের কোন দেশগুলির মধ্য দিয়ে যায়?", ["ভারত, চীন", "ইকুয়েডর, ব্রাজিল, কেনিয়া, ইন্দোনেশিয়া", "মেক্সিকো, মিশর", "অস্ট্রেলিয়া, চিলি"], 1, "ইকুয়েডর, কলম্বিয়া, ব্রাজিল, গ্যাবন, কঙ্গো, উগান্ডা, কেনিয়া, সোমালিয়া, মালদ্বীপ, ইন্দোনেশিয়া।"),
      prac("আমাজন নদীর জোয়ারী বান (tidal bore) কী নামে পরিচিত?", ["বোরা", "পোরোরোকা", "সুনামি", "সেশ"], 1, "পোরোরোকা (Pororoca)।"),
    ],
  },
};

export const CH3 = {
  id: "ch-physgeo-03",
  moduleId: "mod-geography",
  slug: "interior-of-earth-and-time-scale",
  chapterNumber: 3,
  title: "Interior of Earth & Geological Time Scale",
  summary:
    "Direct & indirect sources, P/S/L seismic waves & shadow zones (105°–145°), Crust/Mantle/Core (SIAL/SIMA/NIFE), temperature & pressure gradients, all 5 discontinuities (Conrad, Moho, Repetti, Gutenberg, Lehmann), and the full Geological Time Scale through the Meghalayan Age.",
  readTimeMinutes: 14,
  sortOrder: 30,
  keyTakeaways: [
    "P-waves travel through solid, liquid & gas (fastest); S-waves travel ONLY through solids (proves liquid outer core); L-waves are slowest and most destructive.",
    "Earthquake Shadow Zone: 105°–145° receives NEITHER P nor S waves. Beyond 145° only P-waves arrive (S-wave shadow zone covers >40% of Earth's surface).",
    "SIAL (Silica + Aluminium, continental granite) · SIMA (Silica + Magnesium, basaltic ocean floor) · NIFE (Nickel + Iron, Core). Avg Earth density = 5.5 g/cm³.",
    "5 Discontinuities: Conrad (SIAL/SIMA) → Moho (Crust/Mantle) → Repetti (Upper/Lower Mantle) → Gutenberg (Mantle/Outer Core, 2,900 km) → Lehmann (Outer/Inner Core, 5,100 km).",
    "Current Geological Address: Phanerozoic Eon → Cenozoic Era → Quaternary Period → Holocene Epoch → Meghalayan Age (last 4,200 yrs; GSSP at Mawmluh Cave, Meghalaya).",
  ],
  contentHtml: `<div class="hand-sheet">
  <div class="hand-row">
    <div>
      <h2 class="hand-sec">3.1 Sources &amp; 3.2 Seismic Waves</h2>
      <ul class="hand-list hand-arrow">
        <li><strong>Direct:</strong> Mining/drilling, volcanic magma, DSDP, IODP. <strong>Indirect:</strong> Seismic waves, gravity anomalies, magnetic surveys, meteorites, temp/pressure/density.</li>
        <li><strong>Temp Gradient:</strong> Rises ~<strong>1°C per 32 m</strong> (~1,200–2,000°C at 48 km). <strong>Pressure:</strong> ~1M atm at 2,500 km; ~3.5M atm at core.</li>
      </ul>
      <table class="hand-table">
        <thead><tr><th>Wave</th><th>Nature</th><th>Medium</th><th>Key Exam Fact</th></tr></thead>
        <tbody>
          <tr><td><strong>P-Waves</strong></td><td>Longitudinal</td><td>Solid, Liquid, Gas</td><td>Fastest; arrive first at seismograph</td></tr>
          <tr><td><strong>S-Waves</strong></td><td>Transverse</td><td><strong>Solids ONLY</strong></td><td>Blocked by liquid outer core</td></tr>
          <tr><td><strong>L-Waves</strong></td><td>Surface (Love)</td><td>Surface only</td><td>Slowest; <strong>MOST DESTRUCTIVE</strong></td></tr>
        </tbody>
      </table>
    </div>
    <div class="hand-sticky">
      <span class="hand-sticky-title">Body Waves Trap!</span>
      P + S together = <strong>Body Waves</strong>.<br/>
      Shadow Zone: <strong>105°–145°</strong> (neither P nor S).<br/>
      S-wave shadow zone covers <strong>&gt;40%</strong> of Earth&apos;s surface!
    </div>
  </div>

  [[visual:geo-seismic-shadow-zones]]

  <h2 class="hand-sec">3.3 Layers of Earth &amp; 3.4 Discontinuities</h2>
  [[visual:geo-earth-interior]]
  <table class="hand-table">
    <thead><tr><th>Discontinuity</th><th>Between</th><th>Key Significance</th></tr></thead>
    <tbody>
      <tr><td><strong>Conrad</strong></td><td>Upper crust (SIAL) &amp; Lower crust (SIMA)</td><td>Velocity change within continental crust</td></tr>
      <tr><td><strong>Mohorovicic (Moho)</strong></td><td>Lower crust &amp; Upper mantle</td><td>Most important; sudden jump in P-wave speed</td></tr>
      <tr><td><strong>Repetti</strong></td><td>Upper mantle &amp; Lower mantle</td><td>Marks base of asthenosphere (~400–700 km)</td></tr>
      <tr><td><strong>Weichert-Gutenberg</strong></td><td>Lower mantle &amp; Outer core (2,900 km)</td><td>S-waves stop &rarr; confirms <strong>liquid outer core</strong></td></tr>
      <tr><td><strong>Lehmann</strong></td><td>Outer core &amp; Inner core (5,100 km)</td><td>P-waves speed up &rarr; confirms <strong>solid inner core</strong></td></tr>
    </tbody>
  </table>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">3.5 Internal Zones Summary</h2>
      <ul class="hand-list">
        <li><strong>Lithosphere:</strong> Solid crust + solid upper mantle (tectonic plates).</li>
        <li><strong>Asthenosphere:</strong> Semi-liquid plastic upper mantle (~400 km); magma source; Zone of Low Velocity.</li>
        <li><strong>Mesosphere:</strong> Solid lower mantle (400–2,900 km); convection cells.</li>
        <li><strong>Barysphere:</strong> Core (Outer liquid NIFE 2,900–5,100 km, ~11 g/cm³ · Inner solid NIFE 5,100–6,370 km, ~14 g/cm³).</li>
      </ul>
    </div>
    <div class="hand-oval-green">
      <strong>Meghalayan Age (Last 4,200 yrs)</strong>
      Only geologic age linked to <strong>both a cultural &amp; climatic event</strong> (drought &rarr; Indus Valley &amp; Yangtze collapse).<br/>
      GSSP marker: <strong>Mawmluh Cave, Meghalaya</strong>.<br/>
      Holocene: Greenlandian → Northgrippian → <strong>Meghalayan</strong>.
    </div>
  </div>

  <h2 class="hand-sec">3.6 Geological Time Scale (GTS)</h2>
  <p><strong>Hierarchy:</strong> Eons &rarr; Eras &rarr; Periods &rarr; Epochs &rarr; Ages. <strong>Now:</strong> Phanerozoic &rarr; Cenozoic &rarr; Quaternary &rarr; Holocene &rarr; Meghalayan Age.</p>
  <table class="hand-table">
    <thead><tr><th>Era / Period</th><th>Time (approx)</th><th>Key Events</th></tr></thead>
    <tbody>
      <tr><td><strong>Pre-Palaeozoic</strong></td><td>&gt;541 mya</td><td>No fossils; soft sea invertebrates; land lifeless</td></tr>
      <tr><td><strong>Cambrian</strong></td><td>541–485 mya</td><td>First flora/fauna; oldest sedimentary rocks; Caledonian mtns</td></tr>
      <tr><td><strong>Silurian</strong></td><td>444–419 mya</td><td>Age of Vertebrates; first fish, coral &amp; leafless land plants</td></tr>
      <tr><td><strong>Devonian</strong></td><td>419–359 mya</td><td><strong>Age of Fish</strong> (sharks); amphibians &amp; ferns originated</td></tr>
      <tr><td><strong>Carboniferous</strong></td><td>359–299 mya</td><td><strong>Age of Tall Trees</strong>; Gondwana rocks; <strong>coal deposits</strong> formed</td></tr>
      <tr><td><strong>Permian</strong></td><td>299–252 mya</td><td>Hercynian orogeny; potash; mass extinction at end</td></tr>
      <tr><td><strong>Triassic / Jurassic / Cretaceous</strong></td><td>252–66 mya</td><td><strong>Mesozoic = Age of Dinosaurs</strong>; Pangaea splits (Triassic); flowering plants (Jurassic); <strong>Deccan Plateau lava &amp; dino extinction</strong> (Cretaceous)</td></tr>
      <tr><td><strong>Cenozoic (Tertiary)</strong></td><td>66–2.6 mya</td><td><strong>Alpine orogeny</strong> (Alps, Himalayas, Rockies, Andes); Greater/Lesser Himalayas &amp; Gangetic Plain</td></tr>
      <tr><td><strong>Pleistocene / Holocene</strong></td><td>2.6 mya–present</td><td>Ice Ages (Gunz, Mindel, Riss, Wurm) → agriculture, <strong>Meghalayan Age</strong></td></tr>
    </tbody>
  </table>
</div>`,
  quiz: [
    pyq("SSC CGL · 2022 · Shift 3", "Which seismic waves can travel through solids, liquids, AND gases?", ["S-waves", "L-waves", "P-waves", "Love waves"], 2, "Primary (P) waves are longitudinal compressional waves that travel through all three media."),
    pyq("RRB NTPC · 2021 · Shift 1", "The seismic shadow zone where NEITHER P-waves nor S-waves are recorded lies between:", ["0°–45°", "60°–105°", "105°–145°", "145°–180°"], 2, "Between 105° and 145° from the epicentre, neither P nor S waves arrive."),
    pyq("SSC CHSL · 2023 · Shift 2", "Which discontinuity separates the Earth's Lower Crust and Upper Mantle?", ["Conrad", "Mohorovicic (Moho)", "Gutenberg", "Lehmann"], 1, "The Moho discontinuity separates the crust from the mantle."),
    pyq("SSC CGL · 2020 · Shift 2", "Which discontinuity lies between the Lower Mantle and Outer Core (~2,900 km depth)?", ["Conrad", "Repetti", "Weichert-Gutenberg", "Lehmann"], 2, "S-waves stop at the Gutenberg discontinuity (2,900 km), confirming the liquid outer core."),
    pyq("RRB NTPC · 2022 · Shift 1", "What does the acronym NIFE stand for regarding Earth's core?", ["Nitrogen and Iron", "Nickel and Iron (Ferrum)", "Nickel and Fluorine", "Nitrogen and Fluorine"], 1, "NIFE denotes Nickel (Ni) and Iron (Fe), the main constituents of Earth's core."),
    pyq("IB ACIO · 2024 · Shift 1", "Which semi-liquid plastic upper-mantle layer is the main source of magma?", ["Lithosphere", "Asthenosphere", "Barysphere", "SIAL"], 1, "Tectonic plates float on the semi-liquid Asthenosphere (up to ~400 km)."),
    pyq("WBCS Prelims · 2021", "The GSSP boundary marker for the current Meghalayan Age is located at:", ["Borra Caves, AP", "Mawmluh Cave, Meghalaya", "Elephanta Caves, MH", "Bhimbetka, MP"], 1, "Mawmluh Cave in Meghalaya provides the global marker for the Meghalayan Age (last 4,200 yrs)."),
    pyq("SSC CPO · 2022 · Shift 1", "Which geological period is famously known as the 'Age of Fish'?", ["Cambrian", "Silurian", "Devonian", "Carboniferous"], 2, "Sharks appeared and amphibians originated during the Devonian period ('Age of Fish')."),
    pyq("RRB Group D · 2022 · Shift 2", "Major coal deposits and Gondwana rocks were primarily formed during which period?", ["Ordovician", "Carboniferous", "Jurassic", "Pliocene"], 1, "Carboniferous ('Age of Tall Trees', 359–299 mya) created Earth's major coal beds."),
    pyq("SSC CGL · 2021 · Shift 1", "Which seismic waves are the slowest yet MOST destructive to buildings?", ["P-waves", "S-waves", "L-waves (Surface waves)", "Body waves"], 2, "Surface (L/Love) waves travel along Earth's surface and cause the greatest destruction."),
    pyq("SSC MTS · 2023 · Shift 2", "Deccan Trap lava eruptions and the extinction of dinosaurs occurred at the end of which period?", ["Triassic", "Jurassic", "Cretaceous", "Permian"], 2, "The Deccan Plateau lava flows and dinosaur extinction occurred in the Cretaceous period (145–66 mya)."),
    pyq("UPSC Prelims · 2019", "Which discontinuity separates the liquid outer core from the solid inner core?", ["Conrad", "Moho", "Gutenberg", "Lehmann"], 3, "Lehmann discontinuity (~5,100 km) marks the outer–inner core boundary."),
    pyq("RRB NTPC · 2020 · Shift 3", "Why is Earth's inner core solid despite temperatures of 4,000–5,000°C?", ["Low iron content", "Extreme pressure keeps it solid", "Absence of magma", "High water content"], 1, "Extreme pressure (~3.5 million atm) forces NIFE in the inner core to remain solid."),
    prac("Which discontinuity separates Upper Crust (SIAL) from Lower Crust (SIMA)?", ["Conrad", "Moho", "Repetti", "Lehmann"], 0, "Conrad discontinuity lies between SIAL and SIMA within continental crust."),
    prac("What is the approximate average temperature increase with depth near Earth's surface?", ["1°C per 10 m", "1°C per 32 m", "1°C per 100 m", "1°C per 500 m"], 1, "The geothermal gradient averages ~1°C per 32 m in the upper crust."),
    prac("Which era is known as the 'Age of Dinosaurs'?", ["Palaeozoic", "Mesozoic", "Cenozoic", "Pre-Palaeozoic"], 1, "Mesozoic Era (252–66 mya) comprises Triassic, Jurassic, and Cretaceous."),
    prac("The Alpine orogeny (uplift of Himalayas, Alps, Rockies, Andes) took place during which era?", ["Palaeozoic", "Mesozoic", "Cenozoic", "Ordovician"], 2, "All young fold mountains rose during the Cenozoic Era."),
    prac("Which Holocene subdivision immediately preceded the Meghalayan Age?", ["Greenlandian", "Northgrippian", "Pleistocene", "Pliocene"], 1, "Holocene subdivisions: Greenlandian → Northgrippian → Meghalayan."),
  ],
  bnContent: {
    title: "পৃথিবীর অভ্যন্তর ও ভূতাত্ত্বিক সময় স্কেল",
    summary: "ভূমিকম্পীয় তরঙ্গ (P, S, L) ও ছায়া অঞ্চল, ভূত্বক-ম্যান্টল-কেন্দ্রমণ্ডল (SIAL/SIMA/NIFE), ৫টি বিযুক্তি তল এবং প্রাক-প্যালিওজোয়িক থেকে মেঘালয়ান যুগ পর্যন্ত ভূতাত্ত্বিক সময় স্কেল।",
    contentHtml: `<div class="hand-sheet">
  <h2 class="hand-sec">3.1 উৎস ও 3.2 ভূমিকম্পীয় তরঙ্গ</h2>
  <ul class="hand-list hand-arrow">
    <li><strong>P-তরঙ্গ:</strong> কঠিন, তরল ও গ্যাস — সবেতেই চলে (দ্রুততম)। <strong>S-তরঙ্গ:</strong> কেবল <strong>কঠিন</strong> মাধ্যমে চলে (তরল বহিঃকেন্দ্রের প্রমাণ)। <strong>L-তরঙ্গ:</strong> মন্থরতম কিন্তু <strong>সর্বাধিক ধ্বংসাত্মক</strong>।</li>
    <li><strong>ছায়া অঞ্চল:</strong> <strong>105°–145°</strong> অঞ্চলে কোনো তরঙ্গই পৌঁছায় না; 145°-এর পরে কেবল P-তরঙ্গ পৌঁছায়।</li>
  </ul>
  [[visual:geo-seismic-shadow-zones]]
  <h2 class="hand-sec">3.3 স্তরবিন্যাস ও 3.4 ৫টি বিযুক্তি তল</h2>
  [[visual:geo-earth-interior]]
  <table class="hand-table">
    <thead><tr><th>বিযুক্তি তল</th><th>কোন দুটি স্তরের মাঝে</th></tr></thead>
    <tbody>
      <tr><td><strong>কনরাড (Conrad)</strong></td><td>SIAL ও SIMA (উর্ধ্ব ও নিম্ন ভূত্বক)</td></tr>
      <tr><td><strong>মোহো (Moho)</strong></td><td>ভূত্বক ও ম্যান্টল</td></tr>
      <tr><td><strong>রেপেটি (Repetti)</strong></td><td>উর্ধ্ব ম্যান্টল ও নিম্ন ম্যান্টল</td></tr>
      <tr><td><strong>গুটেনবার্গ (2,900 km)</strong></td><td>নিম্ন ম্যান্টল ও তরল বহিঃকেন্দ্রমণ্ডল</td></tr>
      <tr><td><strong>লেহম্যান (5,100 km)</strong></td><td>তরল বহিঃকেন্দ্র ও কঠিন অন্তঃকেন্দ্রমণ্ডল</td></tr>
    </tbody>
  </table>
  <h2 class="hand-sec">3.6 ভূতাত্ত্বিক সময় স্কেল ও মেঘালয়ান যুগ</h2>
  <ul class="hand-list hand-check">
    <li><strong>ডেভোনিয়ান:</strong> মৎস্য যুগ (Age of Fish)। <strong>কার্বনিফেরাস:</strong> কয়লা ও গন্ডোয়ানা শিলা। <strong>মেসোজোয়িক:</strong> ডাইনোসরের যুগ। <strong>ক্রিটেশিয়াস:</strong> দাক্ষিণাত্য মালভূমি ও ডাইনোসরের বিলুপ্তি। <strong>সেনোজোয়িক:</strong> হিমালয়, আল্পস, আন্দিজ সৃষ্টি।</li>
    <li><strong>মেঘালয়ান যুগ (শেষ 4,200 বছর):</strong> সাংস্কৃতিক ও জলবায়ু ঘটনার সাথে যুক্ত একমাত্র যুগ; প্রমাণ: <strong>মাওমলু গুহা, মেঘালয়</strong>।</li>
  </ul>
</div>`,
    keyTakeaways: [
      "P-তরঙ্গ কঠিন-তরল-গ্যাস সবেতেই চলে; S-তরঙ্গ কেবল কঠিনে চলে; L-তরঙ্গ সর্বাধিক ধ্বংসাত্মক।",
      "ছায়া অঞ্চল = 105°–145° (কোনো তরঙ্গ নেই)। S-তরঙ্গের অনুপস্থিতি তরল বহিঃকেন্দ্রের প্রমাণ।",
      "SIAL (মহাদেশীয়), SIMA (মহাসাগরীয়), NIFE (কেন্দ্রমণ্ডল)।",
      "কনরাড → মোহো → রেপেটি → গুটেনবার্গ (2,900 km) → লেহম্যান (5,100 km)।",
      "বর্তমান যুগ: মেঘালয়ান (শেষ 4,200 বছর; মাওমলু গুহা, মেঘালয়)।",
    ],
    quiz: [
      pyq("SSC CGL · 2022 · Shift 3", "কোন ভূমিকম্পীয় তরঙ্গ কঠিন, তরল ও গ্যাস — তিনটি মাধ্যমেই চলতে পারে?", ["S-তরঙ্গ", "L-তরঙ্গ", "P-তরঙ্গ", "লাভ তরঙ্গ"], 2, "P-তরঙ্গ অনুদৈর্ঘ্য ও তিনটি মাধ্যমেই চলে।"),
      pyq("RRB NTPC · 2021 · Shift 1", "P ও S কোনো তরঙ্গই পাওয়া যায় না — এমন ছায়া অঞ্চল কত ডিগ্রি?", ["0°–45°", "60°–105°", "105°–145°", "145°–180°"], 2, "105°–145°।"),
      pyq("SSC CHSL · 2023 · Shift 2", "নিম্ন ভূত্বক ও উর্ধ্ব ম্যান্টলকে পৃথক করে কোন বিযুক্তি তল?", ["কনরাড", "মোহো", "গুটেনবার্গ", "লেহম্যান"], 1, "মোহোরোভিচিক (মোহো)।"),
      pyq("SSC CGL · 2020 · Shift 2", "নিম্ন ম্যান্টল ও বহিঃকেন্দ্রমণ্ডলের (2,900 km) মাঝে কোন বিযুক্তি তল?", ["কনরাড", "রেপেটি", "গুটেনবার্গ", "লেহম্যান"], 2, "উইচার্ট-গুটেনবার্গ।"),
      pyq("RRB NTPC · 2022 · Shift 1", "NIFE বলতে কী বোঝায়?", ["নাইট্রোজেন ও লোহা", "নিকেল ও লোহা", "নিকেল ও ফ্লুরিন", "নাইট্রোজেন ও ফ্লুরিন"], 1, "নিকেল (Ni) + লোহা (Fe)।"),
      pyq("IB ACIO · 2024 · Shift 1", "ম্যাগমার প্রধান উৎস কোন অর্ধতরল স্তর?", ["লিথোস্ফিয়ার", "অ্যাসথেনোস্ফিয়ার", "ব্যারিস্ফিয়ার", "SIAL"], 1, "অ্যাসথেনোস্ফিয়ার (~400 km)।"),
      pyq("WBCS Prelims · 2021", "মেঘালয়ান যুগের বিশ্বমানের প্রমাণ কোথায় পাওয়া গেছে?", ["বোরা গুহা", "মাওমলু গুহা, মেঘালয়", "এলিফ্যান্টা গুহা", "ভীমবেটকা"], 1, "মাওমলু গুহা, মেঘালয়।"),
      pyq("SSC CPO · 2022 · Shift 1", "কোন ভূতাত্ত্বিক যুগকে ‘মৎস্য যুগ’ বলা হয়?", ["ক্যামব্রিয়ান", "সিলুরিয়ান", "ডেভোনিয়ান", "কার্বনিফেরাস"], 2, "ডেভোনিয়ান।"),
      pyq("RRB Group D · 2022 · Shift 2", "প্রধান কয়লা ভান্ডার ও গন্ডোয়ানা শিলা কোন যুগে গঠিত?", ["অর্ডোভিসিয়ান", "কার্বনিফেরাস", "জুরাসিক", "প্লায়োসিন"], 1, "কার্বনিফেরাস।"),
      pyq("SSC CGL · 2021 · Shift 1", "কোন তরঙ্গ সর্বাধিক ধ্বংসাত্মক?", ["P-তরঙ্গ", "S-তরঙ্গ", "L-তরঙ্গ", "বডি ওয়েভ"], 2, "L-তরঙ্গ (Surface)।"),
      pyq("SSC MTS · 2023 · Shift 2", "দাক্ষিণাত্যের লাভা উদগিরণ ও ডাইনোসরের বিলুপ্তি কখন ঘটে?", ["ট্রায়াসিক", "জুরাসিক", "ক্রিটেশিয়াস", "পার্মিয়ান"], 2, "ক্রিটেশিয়াস যুগ।"),
      pyq("UPSC Prelims · 2019", "তরল বহিঃকেন্দ্র ও কঠিন অন্তঃকেন্দ্রকে পৃথক করে:", ["কনরাড", "মোহো", "গুটেনবার্গ", "লেহম্যান"], 3, "লেহম্যান বিযুক্তি তল।"),
      pyq("RRB NTPC · 2020 · Shift 3", "অতি উচ্চ তাপমাত্রা সত্ত্বেও অন্তঃকেন্দ্রমণ্ডল কঠিন কেন?", ["লোহা কম", "অত্যধিক চাপের কারণে", "ম্যাগমা নেই", "জল আছে"], 1, "চরম চাপ (~3.5M atm)।"),
      prac("SIAL ও SIMA-কে পৃথক করে:", ["কনরাড", "মোহো", "রেপেটি", "লেহম্যান"], 0, "কনরাড বিযুক্তি তল।"),
      prac("ভূ-পৃষ্ঠের নিচে প্রতি কত মিটারে 1°C তাপমাত্রা বাড়ে?", ["10 m", "32 m", "100 m", "500 m"], 1, "প্রতি 32 মিটারে ~1°C।"),
      prac("কোন মহাযুগ ‘ডাইনোসরের যুগ’ নামে পরিচিত?", ["প্যালিওজোয়িক", "মেসোজোয়িক", "সেনোজোয়িক", "প্রাক-প্যালিওজোয়িক"], 1, "মেসোজোয়িক।"),
      prac("হিমালয়, আল্পস ও আন্দিজ কোন মহাযুগে গঠিত হয়?", ["প্যালিওজোয়িক", "মেসোজোয়িক", "সেনোজোয়িক", "অর্ডোভিসিয়ান"], 2, "সেনোজোয়িক।"),
      prac("মেঘালয়ান যুগের ঠিক আগে ছিল:", ["গ্রিনল্যান্ডিয়ান", "নর্থগ্রিপিয়ান", "প্লাইস্টোসিন", "প্লায়োসিন"], 1, "নর্থগ্রিপিয়ান।"),
    ],
  },
};

export const CH4 = {
  id: "ch-physgeo-04",
  moduleId: "mod-geography",
  slug: "rocks-and-plate-tectonics",
  chapterNumber: 4,
  title: "Rocks, Continental Drift & Plate Tectonics",
  summary:
    "Crust element order (O, Si, Al, Fe, Mg, Ca, K, Na), Igneous/Sedimentary/Metamorphic rocks & conversions, Wegener's Continental Drift (1912) & evidence, Sea Floor Spreading (Harry Hess, 1961), Convection Currents (Holmes), Plate Tectonics (7 major plates, 3 boundaries), and Himalaya formation timeline.",
  readTimeMinutes: 13,
  sortOrder: 40,
  keyTakeaways: [
    "99% of Earth's crust (8 elements): O > Si > Al > Fe > Mg > Ca > K > Na. Whole Earth mass (90%): Fe, O, Si, Mg.",
    "Igneous = primary, crystalline, no fossils (Granite/Basalt). Sedimentary = fossils, covers 75% crust surface (5% volume; Shale > Limestone > Sandstone). Metamorphic = hardest, no fossils.",
    "Key Conversions: Limestone → Marble · Sandstone → Quartzite · Shale → Slate → Phyllite → Schist · Granite → Gneiss · Coal → Graphite → Diamond.",
    "Continental Drift = Alfred Wegener (1912, Pangaea + Panthalassa). Sea Floor Spreading = Harry Hess (1961). Convection Currents = Arthur Holmes. Term 'Plate' = J.T. Wilson (1965).",
    "7 Major Plates: Pacific (largest oceanic), Eurasian (largest continental), Indo-Australian (~5 cm/yr N), N. & S. American, African, Antarctic. Fastest ridge: East Pacific Rise (>15 cm/yr).",
  ],
  contentHtml: `<div class="hand-sheet">
  <div class="hand-row">
    <div>
      <h2 class="hand-sec">4.1 Crust Composition &amp; 4.2 Rocks</h2>
      <ul class="hand-list hand-arrow">
        <li><strong>Whole Earth (90%):</strong> Fe, O, Si, Mg (next 9%: Ni, S, Ca, Al). <strong>Crust (99%):</strong> <strong>O &gt; Si &gt; Al &gt; Fe &gt; Mg &gt; Ca &gt; K &gt; Na</strong>.</li>
        <li><strong>Igneous (Primary):</strong> Magma/lava cooling; no fossils. <strong>Intrusive</strong> (slow, big crystals: <em>Granite</em>) vs <strong>Extrusive</strong> (fast, fine: <em>Basalt</em>). By silica: Felsic (&gt;66%), Intermediate (52–66%), Mafic (44–52%), Ultramafic (&lt;44%, Peridotite).</li>
        <li><strong>Sedimentary:</strong> Fossils; <strong>75% area / 5% volume</strong>. Mechanical (Sandstone, Shale, Loess), Organic (Limestone, Coal, Chalk), Chemical (Rock Salt, Gypsum). Order: <strong>Shale &gt; Limestone &gt; Sandstone</strong> (&gt;99%).</li>
        <li><strong>Metamorphic:</strong> Heat + pressure; hardest, no fossils.</li>
      </ul>
    </div>
    <div class="hand-sticky">
      <span class="hand-sticky-title">Exam Conversions!</span>
      Shale &rarr; Slate &rarr; Phyllite &rarr; Schist<br/>
      Limestone &rarr; <strong>Marble</strong><br/>
      Sandstone &rarr; <strong>Quartzite</strong><br/>
      Granite &rarr; <strong>Gneiss</strong><br/>
      Basalt &rarr; Schist / Amphibolite<br/>
      Coal &rarr; Graphite &rarr; <strong>Diamond</strong>
    </div>
  </div>
  [[visual:geo-rock-cycle]]

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">4.3 Continental Drift (Wegener, 1912)</h2>
      <ul class="hand-list hand-check">
        <li>Book: <em>The Origin of Continents and Oceans</em>. ~250 mya: supercontinent <strong>Pangaea</strong> + super-ocean <strong>Panthalassa</strong> &rarr; ~200 mya split into <strong>Laurasia (N)</strong> &amp; <strong>Gondwana (S)</strong> separated by <strong>Tethys Sea</strong>.</li>
        <li><strong>Evidence:</strong> Jigsaw fit (Africa–S. America), same-age rocks, glacial <strong>Tillites</strong>, Ghana–Brazil placer gold, identical fossils (<em>Lemuria</em>), Carboniferous coal beds.</li>
        <li><strong>Weakness:</strong> Tidal &amp; polar-fleeing forces deemed inadequate.</li>
      </ul>
    </div>
    <div>
      <h2 class="hand-sec">4.4 Sea Floor Spreading (Harry Hess, 1961)</h2>
      <ul class="hand-list">
        <li>New oceanic crust forms continuously at <strong>mid-oceanic ridges</strong>; old crust subducts at trenches (Earth size stays constant).</li>
        <li><strong>Convection Current Theory (Arthur Holmes):</strong> Radioactive heat in mantle drives convection currents — the real engine behind plate motion!</li>
      </ul>
    </div>
  </div>

  <h2 class="hand-sec">4.5 Plate Tectonics &amp; Himalaya Formation</h2>
  <p>Concept developed in <strong>1967</strong>; term coined by <strong>J.T. Wilson (1965)</strong>. <strong>7 Major Plates</strong> (Pacific = largest oceanic, 1/5th Earth; Eurasian = largest continental) + ~20 minor (Cocos, Nazca, Arabian, Philippine, Caroline, Fiji). Rates: Arctic Ridge (&lt;2.5 cm/yr slowest) · East Pacific Rise (&gt;15 cm/yr fastest) · <strong>Indian Plate (~5 cm/yr north)</strong>.</p>
  [[visual:geo-plate-boundaries]]
  <table class="hand-table">
    <thead><tr><th>Boundary</th><th>Movement</th><th>Features</th><th>Examples</th></tr></thead>
    <tbody>
      <tr><td><strong>Divergent (Constructive)</strong></td><td>Apart</td><td>Ridges, rift valleys, new crust</td><td>Mid-Atlantic Ridge, Red Sea, East Pacific Rise</td></tr>
      <tr><td><strong>Convergent (Destructive)</strong></td><td>Collide</td><td>O-C (trench + fold mtn + volcano) · O-O (islands) · C-C (fold mtns, no volcano)</td><td>Andes (O-C), Japan (O-O), <strong>Himalayas (C-C)</strong></td></tr>
      <tr><td><strong>Transform (Conservative)</strong></td><td>Slide past</td><td>No crust change; major earthquakes</td><td><strong>San Andreas Fault</strong>, California</td></tr>
    </tbody>
  </table>
  <p><strong>Himalaya Timeline:</strong> ~225 mya (India near Australia) &rarr; ~200 mya (northward drift starts) &rarr; ~140 mya (50°S) &rarr; ~60 mya (<strong>Deccan Trap</strong> lava) &rarr; <strong>~40–50 mya</strong> (collision with Asia &rarr; Tethys sediments uplifted to form Himalayas; trench filled by rivers &rarr; Gangetic Plain) &rarr; Present (~5 cm/yr, still rising!).</p>
</div>`,
  quiz: [
    pyq("SSC CGL · 2022 · Shift 2", "Which element is the MOST abundant in the Earth's crust by weight?", ["Silicon", "Aluminium", "Oxygen", "Iron"], 2, "The top 4 crustal elements are Oxygen (O) > Silicon (Si) > Aluminium (Al) > Iron (Fe)."),
    pyq("RRB NTPC · 2021 · Shift 3", "Marble is the metamorphic form of which sedimentary rock?", ["Sandstone", "Shale", "Limestone", "Granite"], 2, "Limestone metamorphoses into Marble under heat and pressure."),
    pyq("SSC CHSL · 2023 · Shift 1", "Quartzite is formed by the metamorphism of:", ["Limestone", "Sandstone", "Granite", "Basalt"], 1, "Sandstone converts into Quartzite."),
    pyq("SSC CGL · 2021 · Shift 1", "Granite is an example of which type of rock?", ["Extrusive igneous", "Intrusive igneous", "Organic sedimentary", "Metamorphic"], 1, "Granite cools slowly inside the crust (intrusive/plutonic igneous rock with large crystals)."),
    pyq("IB ACIO · 2023 · Shift 2", "Who proposed the Continental Drift Theory in 1912?", ["Harry Hess", "Arthur Holmes", "Alfred Wegener", "J.T. Wilson"], 2, "Alfred Wegener proposed Continental Drift in 1912 in 'The Origin of Continents and Oceans'."),
    pyq("RRB NTPC · 2022 · Shift 2", "The Sea Floor Spreading hypothesis (1961) was proposed by:", ["Alfred Wegener", "Harry Hess", "W.M. Davis", "Walther Penck"], 1, "Harry Hess proposed Sea Floor Spreading in 1961."),
    pyq("SSC CPO · 2022 · Shift 3", "The San Andreas Fault in California is a classic example of which plate boundary?", ["Divergent", "Convergent (O-C)", "Transform (Conservative)", "Convergent (C-C)"], 2, "Plates slide horizontally past each other along the San Andreas Fault (transform boundary)."),
    pyq("WBCS Prelims · 2022", "The Himalayas were uplifted from the sediments of which ancient sea?", ["Caspian Sea", "Tethys Sea", "Red Sea", "Mediterranean Sea"], 1, "Tethys Sea sediments between Laurasia and Gondwana were folded upward to form the Himalayas."),
    pyq("SSC MTS · 2022 · Shift 1", "Which is the largest tectonic plate (mostly oceanic) on Earth?", ["Eurasian Plate", "Indo-Australian Plate", "Pacific Plate", "African Plate"], 2, "The Pacific Plate is the largest plate (~1/5th of Earth); Eurasian is the largest continental plate."),
    pyq("SSC CGL · 2020 · Shift 3", "Sedimentary rocks cover about 75% of Earth's crust surface, yet by volume they make up roughly:", ["5%", "25%", "50%", "75%"], 0, "Sedimentary rocks are thin veneers — 75% surface area, only ~5% volume."),
    pyq("RRB Group D · 2022 · Shift 1", "Which igneous rock is fine-grained and extrusive, forming the bulk of oceanic crust?", ["Granite", "Basalt", "Gabbro", "Peridotite"], 1, "Basalt cools rapidly at the surface (extrusive, mafic) and forms oceanic crust and Deccan Traps."),
    pyq("UPSC Prelims · 2020", "Convection Current Theory providing the driving force for plate tectonics was proposed by:", ["Harry Hess", "Arthur Holmes", "Alfred Wegener", "E. Suess"], 1, "Arthur Holmes proposed mantle convection currents generated by radioactive decay."),
    pyq("SSC CHSL · 2021 · Shift 3", "Which rock converts into Gneiss under high-grade metamorphism?", ["Shale", "Limestone", "Granite", "Coal"], 2, "Granite metamorphoses into Gneiss."),
    prac("Which of these is the correct decreasing abundance order of sedimentary rocks?", ["Sandstone > Limestone > Shale", "Shale > Limestone > Sandstone", "Limestone > Shale > Sandstone", "Coal > Shale > Limestone"], 1, "Shale > Limestone > Sandstone make up >99% of sedimentary rocks."),
    prac("The term 'Plate' in Plate Tectonics was coined in 1965 by:", ["Alfred Wegener", "J.T. Wilson", "Harry Hess", "Arthur Holmes"], 1, "J.T. Wilson coined the term 'Plate' in 1965."),
    prac("At approximately what rate is the Indian Plate still moving northward today?", ["0.5 cm/yr", "2 cm/yr", "5 cm/yr", "15 cm/yr"], 2, "The Indian Plate moves ~5 cm/yr northward, continuously raising the Himalayas."),
    prac("Which ridge shows the FASTEST spreading rate (>15 cm/yr)?", ["Arctic Ridge", "Mid-Atlantic Ridge", "East Pacific Rise", "Indian Ocean Ridge"], 2, "East Pacific Rise spreads >15 cm/yr; Arctic Ridge is slowest (<2.5 cm/yr)."),
    prac("What is the correct progressive metamorphism sequence of Shale?", ["Shale → Schist → Slate", "Shale → Slate → Phyllite → Schist", "Shale → Quartzite → Marble", "Shale → Gneiss → Diamond"], 1, "Increasing heat & pressure converts Shale → Slate → Phyllite → Schist."),
  ],
  bnContent: {
    title: "শিলা, মহাদেশীয় সঞ্চারণ ও প্লেট টেকটনিক্স",
    summary: "ভূত্বকের মৌল, আগ্নেয়-পাললিক-রূপান্তরিত শিলা ও রূপান্তর, ওয়েগনারের মহাদেশীয় সঞ্চারণ তত্ত্ব, হ্যারি হেসের সমুদ্রতল প্রসারণ, প্লেট টেকটনিক্স, ৩টি সীমান্ত ও হিমালয় সৃষ্টির ইতিহাস।",
    contentHtml: `<div class="hand-sheet">
  <h2 class="hand-sec">4.1 ভূত্বকের গঠন ও 4.2 শিলা</h2>
  <ul class="hand-list hand-arrow">
    <li><strong>ভূত্বকের ৮টি প্রধান মৌল (99%):</strong> <strong>O &gt; Si &gt; Al &gt; Fe &gt; Mg &gt; Ca &gt; K &gt; Na</strong>।</li>
    <li><strong>আগ্নেয় শিলা:</strong> প্রাথমিক, জীবাশ্মহীন (গ্রানাইট — অন্তঃস্থ; ব্যাসল্ট — বহিঃস্থ)। <strong>পাললিক শিলা:</strong> জীবাশ্ম থাকে, পৃষ্ঠের 75% (আয়তনের 5%)। <strong>রূপান্তরিত:</strong> সবচেয়ে কঠিন, জীবাশ্মহীন।</li>
  </ul>
  [[visual:geo-rock-cycle]]
  <h2 class="hand-sec">4.3 মহাদেশীয় সঞ্চারণ ও 4.4 সমুদ্রতল প্রসারণ</h2>
  <ul class="hand-list hand-check">
    <li><strong>আলফ্রেড ওয়েগনার (1912):</strong> প্যানজিয়া + প্যানথালাসা → লরেশিয়া ও গন্ডোয়ানা (মাঝে <strong>টেথিস সাগর</strong>)।</li>
    <li><strong>হ্যারি হেস (1961):</strong> সমুদ্রতল প্রসারণ। <strong>আর্থার হোমস:</strong> ম্যান্টলে পরিচলন স্রোত।</li>
  </ul>
  <h2 class="hand-sec">4.5 প্লেট টেকটনিক্স ও হিমালয়ের উৎপত্তি</h2>
  [[visual:geo-plate-boundaries]]
  <ul class="hand-list">
    <li>৭টি প্রধান প্লেট (প্রশান্ত = বৃহত্তম মহাসাগরীয়; ইউরেশীয় = বৃহত্তম মহাদেশীয়)। <strong>ভারতীয় প্লেট</strong> বছরে ~5 cm উত্তরে সরছে।</li>
    <li><strong>হিমালয়:</strong> ~40–50 মিলিয়ন বছর আগে টেথিস সাগরের পলি ভাঁজ হয়ে হিমালয়ের উত্থান।</li>
  </ul>
</div>`,
    keyTakeaways: [
      "ভূত্বকের প্রধান মৌল: O > Si > Al > Fe > Mg > Ca > K > Na।",
      "আগ্নেয় = প্রাথমিক, জীবাশ্মহীন; পাললিক = জীবাশ্মযুক্ত (পৃষ্ঠের 75%, আয়তনের 5%)।",
      "চুনাপাথর → মার্বেল; বেলেপাথর → কোয়ার্টজাইট; শেল → স্লেট; গ্রানাইট → নিস; কয়লা → গ্রাফাইট → হীরা।",
      "মহাদেশীয় সঞ্চারণ: ওয়েগনার (1912); সমুদ্রতল প্রসারণ: হ্যারি হেস (1961); পরিচলন স্রোত: আর্থার হোমস।",
      "বৃহত্তম প্লেট: প্রশান্ত প্লেট। ভারতীয় প্লেট বছরে ~5 cm উত্তরে সরছে।",
    ],
    quiz: [
      pyq("SSC CGL · 2022 · Shift 2", "ওজনের দিক থেকে ভূত্বকে সর্বাধিক প্রাপ্ত মৌল কোনটি?", ["সিলিকন", "অ্যালুমিনিয়াম", "অক্সিজেন", "লোহা"], 2, "O > Si > Al > Fe।"),
      pyq("RRB NTPC · 2021 · Shift 3", "মার্বেল কোন পাললিক শিলার রূপান্তরিত রূপ?", ["বেলেপাথর", "শেল", "চুনাপাথর", "গ্রানাইট"], 2, "চুনাপাথর → মার্বেল।"),
      pyq("SSC CHSL · 2023 · Shift 1", "কোয়ার্টজাইট কোন শিলা থেকে গঠিত?", ["চুনাপাথর", "বেলেপাথর", "গ্রানাইট", "ব্যাসল্ট"], 1, "বেলেপাথর → কোয়ার্টজাইট।"),
      pyq("SSC CGL · 2021 · Shift 1", "গ্রানাইট কোন ধরনের শিলা?", ["বহিঃস্থ আগ্নেয়", "অন্তঃস্থ আগ্নেয়", "জৈব পাললিক", "রূপান্তরিত"], 1, "গ্রানাইট অন্তঃস্থ আগ্নেয় শিলা।"),
      pyq("IB ACIO · 2023 · Shift 2", "১৯১২ সালে মহাদেশীয় সঞ্চারণ তত্ত্ব কে দেন?", ["হ্যারি হেস", "আর্থার হোমস", "আলফ্রেড ওয়েগনার", "জে.টি. উইলসন"], 2, "আলফ্রেড ওয়েগনার।"),
      pyq("RRB NTPC · 2022 · Shift 2", "সমুদ্রতল প্রসারণ তত্ত্ব (1961) কার?", ["ওয়েগনার", "হ্যারি হেস", "ডেভিস", "পেঙ্ক"], 1, "হ্যারি হেস।"),
      pyq("SSC CPO · 2022 · Shift 3", "সান আন্দ্রেয়াস ফাটল কোন প্লেট সীমান্তের উদাহরণ?", ["অপসারী", "অভিসারী", "ট্রান্সফর্ম / নিরপেক্ষ", "C-C"], 2, "ট্রান্সফর্ম সীমান্ত।"),
      pyq("WBCS Prelims · 2022", "কোন প্রাচীন সাগরের পলি থেকে হিমালয় গঠিত হয়েছে?", ["কাস্পিয়ান", "টেথিস সাগর", "লোহিত সাগর", "ভূমধ্যসাগর"], 1, "টেথিস সাগর।"),
      pyq("SSC MTS · 2022 · Shift 1", "পৃথিবীর বৃহত্তম টেকটনিক প্লেট কোনটি?", ["ইউরেশীয়", "ইন্দো-অস্ট্রেলিয়ান", "প্রশান্ত প্লেট", "আফ্রিকান"], 2, "প্রশান্ত প্লেট।"),
      pyq("SSC CGL · 2020 · Shift 3", "পাললিক শিলা ভূত্বকের 75% এলাকা দখল করলেও আয়তনের মাত্র কত?", ["5%", "25%", "50%", "75%"], 0, "মাত্র 5%।"),
      pyq("RRB Group D · 2022 · Shift 1", "সমুদ্রতল গঠিত হয় কোন বহিঃস্থ আগ্নেয় শিলা দ্বারা?", ["গ্রানাইট", "ব্যাসল্ট", "গ্যাব্রো", "পেরিডোটাইট"], 1, "ব্যাসল্ট।"),
      pyq("UPSC Prelims · 2020", "পরিচলন স্রোত তত্ত্বের প্রবক্তা কে?", ["হ্যারি হেস", "আর্থার হোমস", "ওয়েগনার", "সুয়েস"], 1, "আর্থার হোমস।"),
      pyq("SSC CHSL · 2021 · Shift 3", "উচ্চ তাপে গ্রানাইট রূপান্তরিত হয়ে কী হয়?", ["স্লেট", "মার্বেল", "নিস (Gneiss)", "হীরা"], 2, "গ্রানাইট → নিস।"),
      prac("পাললিক শিলার সঠিক আধিক্যের ক্রম:", ["বেলেপাথর > চুনাপাথর > শেল", "শেল > চুনাপাথর > বেলেপাথর", "চুনাপাথর > শেল > বেলেপাথর", "কয়লা > শেল > চুনাপাথর"], 1, "শেল > চুনাপাথর > বেলেপাথর।"),
      prac("‘Plate’ শব্দটি ১৯৬৫ সালে কে প্রথম ব্যবহার করেন?", ["ওয়েগনার", "জে.টি. উইলসন", "হ্যারি হেস", "হোমস"], 1, "জে.টি. উইলসন।"),
      prac("ভারতীয় প্লেট বছরে কত সেমি উত্তরে সরছে?", ["0.5 cm", "2 cm", "5 cm", "15 cm"], 2, "প্রায় 5 cm/বছর।"),
      prac("সবচেয়ে দ্রুত প্রসারিত হওয়া শৈলশিরা কোনটি?", ["আর্কটিক", "মিড-আটলান্টিক", "ইস্ট প্যাসিফিক রাইজ", "ভারত মহাসাগরীয়"], 2, ">15 cm/বছর।"),
      prac("শেল শিলার ধারাবাহিক রূপান্তর ক্রম:", ["শেল → শিস্ট → স্লেট", "শেল → স্লেট → ফিলাইট → শিস্ট", "শেল → মার্বেল", "শেল → নিস"], 1, "শেল → স্লেট → ফিলাইট → শিস্ট।"),
    ],
  },
};
