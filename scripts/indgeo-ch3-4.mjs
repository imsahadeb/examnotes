import { pyq, prac } from "./indgeo-quiz-helper.mjs";

const fig = (src, alt, caption, w = 864, h = 1152) =>
  `<figure class="my-6 border-y border-[#e5e7eb] py-4"><img src="${src}" alt="${alt}" width="${w}" height="${h}" loading="eager" class="w-full h-auto block mx-auto" /><figcaption class="mt-2.5 text-[12px] leading-relaxed text-[#6b7280] text-center">${caption}</figcaption></figure>`;

// ===========================================================================
// CHAPTER 3 — Indian River System (PDF p. 41–59, sections 3.1–3.7) — FULL EN + BN
// ===========================================================================

const CH3_EN_HTML = `<div class="hand-sheet">
  <h2 class="hand-sec">3.1 Drainage — Basic Facts</h2>
  <div class="hand-sticky">
    <span class="hand-sticky-title">REMEMBER · Key Drainage Statistics</span>
    <ul class="hand-list hand-arrow">
      <li><strong>77%</strong> of India&apos;s drainage flows towards the <strong>Bay of Bengal</strong> | <strong>23%</strong> towards the <strong>Arabian Sea</strong></li>
      <li><strong>Drainage Divide:</strong> Delhi Ridge &rarr; Aravallis &rarr; Vindhyas &rarr; Satpuras &rarr; Western Ghats</li>
      <li><strong>Himalayan Rivers Age:</strong> ~40–60 million years (Young) | <strong>Peninsular Rivers Age:</strong> ~200 million years (Mature)</li>
      <li><strong>Inland Drainage:</strong> Commonly seen in Kachchh region</li>
      <li><strong>Basin Classification:</strong> Major (&gt;20,000 sq. km) | Medium (2,000–20,000 sq. km) | Minor (&lt;2,000 sq. km)</li>
    </ul>
  </div>

  <h2 class="hand-sec">3.2 Drainage Types</h2>
  <table class="hand-table">
    <thead><tr><th>Type</th><th>Nature</th><th>Example</th></tr></thead>
    <tbody>
      <tr><td><strong>Concordant / Sequent</strong></td><td>Rivers flow in harmony with geological structure</td><td>—</td></tr>
      <tr><td><strong>Consequent Drainage</strong></td><td>Streams flow down steepest slopes; dendritic (branching) pattern</td><td>Himalayan slope streams</td></tr>
      <tr><td><strong>Subsequent Drainage</strong></td><td>Tributaries of consequent streams; develop along softer rock zones</td><td>—</td></tr>
      <tr><td><strong>Discordant / Insequent</strong></td><td>Rivers flow independent of or against geological structure</td><td>—</td></tr>
      <tr><td><strong>Antecedent Drainage</strong></td><td>River pre-dates the mountain; cuts through uplifted terrain forming gorges</td><td><strong>Indus and Brahmaputra</strong> (classic examples)</td></tr>
      <tr><td><strong>Superimposed Drainage</strong></td><td>River from older landscape imposed on newer uplifted one; maintains original course</td><td><strong>Subarnarekha River</strong></td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">3.3 Himalayan River System</h2>
  [[visual:indgeo-rivers-map]]
  <div class="hand-oval-green">
    <strong>REMEMBER · Characteristics of Himalayan Rivers</strong>
    Youthful, perennial rivers fed by both snowmelt and monsoon rainfall. Cause flooding and avulsions (channel shifting) due to heavy sediment load. Deep V-shaped valleys &amp; gorges in upper courses; meanders, braided channels, and large deltas in plains. <strong>Catchment:</strong> Indus 11.78 lakh sq. km | Ganga 8.61 lakh sq. km | Brahmaputra 5.8 lakh sq. km.
  </div>

  <h3 class="hand-sub">A. Indus River System</h3>
  <table class="hand-table">
    <thead><tr><th>Parameter</th><th>Details</th></tr></thead>
    <tbody>
      <tr><td><strong>Origin</strong></td><td>Bokhar Chu glacier, Kailash Mountains (Tibet), near Mansarovar Lake</td></tr>
      <tr><td><strong>Total Length</strong></td><td>~3,180 km (one of the longest rivers in Asia)</td></tr>
      <tr><td><strong>Length in India</strong></td><td>~1,114 km (flows through Ladakh only as mainstream)</td></tr>
      <tr><td><strong>Riparian States/UTs</strong></td><td>Ladakh, J&amp;K, Himachal Pradesh, Punjab</td></tr>
      <tr><td><strong>Special Feature</strong></td><td>Massive gorge near Nanga Parbat — one of world&apos;s deepest gorges</td></tr>
      <tr><td><strong>Mouth</strong></td><td>Karachi, Pakistan (Arabian Sea)</td></tr>
    </tbody>
  </table>
  <p><strong>Indus Tributaries — Panjnad (Five Rivers of Punjab):</strong> All five join Indus as Left Bank tributaries. Mnemonic: <strong>J C R B S</strong> (Jhelum, Chenab, Ravi, Beas, Sutlej).</p>
  <table class="hand-table">
    <thead><tr><th>River</th><th>Origin</th><th>Key Dams / Projects</th><th>Notes</th></tr></thead>
    <tbody>
      <tr><td><strong>Jhelum</strong></td><td>Verinag Spring, Kashmir Valley</td><td>Salal Dam; Uri HEP; Dulhasti HEP</td><td>Meanders through Kashmir; passes through <strong>Wular Lake</strong> (largest freshwater lake in India)</td></tr>
      <tr><td><strong>Chenab</strong></td><td>Near Baralacha La Pass, Lahaul-Spiti, HP (Chandra + Bhaga)</td><td>Salal Dam (690 MW); Baglihar Dam (900 MW); Dulhasti HEP (390 MW); Ratle HEP (u/c)</td><td>Joins Sutlej in Pakistan</td></tr>
      <tr><td><strong>Ravi</strong></td><td>West of Rohtang Pass, Kullu Hills, HP</td><td>Ranjit Sagar / Thein Dam (Punjab/HP, 600 MW)</td><td>Passes through Chamba</td></tr>
      <tr><td><strong>Beas</strong></td><td>Beas Kund, near Rohtang Pass</td><td>Pong / Maharana Pratap Sagar (HP, 396 MW); Pandoh Dam; Beas-Sutlej Link (Dehar, 990 MW)</td><td>Entirely within India; joins Sutlej in Punjab</td></tr>
      <tr><td><strong>Sutlej</strong></td><td>Rakas Tal (near Mansarovar), Kailash Range, Tibet</td><td><strong>Bhakra-Nangal Dam</strong> (1,325 MW — largest gravity dam in India); Nathpa Jhakri HEP (1,500 MW); Karcham Wangtoo (1,000 MW)</td><td>Enters India via <strong>Shipki La Pass</strong>; joins Indus as Panjnad</td></tr>
    </tbody>
  </table>
  <div class="hand-sticky">
    <span class="hand-sticky-title">REMEMBER · Indus Waters Treaty (1960)</span>
    <strong>India (Eastern Rivers):</strong> Beas, Ravi, Sutlej &nbsp;|&nbsp; <strong>Pakistan (Western Rivers):</strong> Indus, Jhelum, Chenab
  </div>

  <h3 class="hand-sub">B. Ganga River System</h3>
  <ul class="hand-list hand-check">
    <li><strong>Two main sources:</strong> <strong>Bhagirathi</strong> from Gangotri Glacier (Gomukh, Uttarakhand — main source) + <strong>Alaknanda</strong> from Satopanth Glacier (near Badrinath) &rarr; merge at <strong>Devprayag</strong> to form the Ganga.</li>
    <li><strong>Flow:</strong> Uttarakhand &rarr; UP &rarr; Bihar &rarr; Jharkhand &rarr; West Bengal (called <strong>Padma</strong> in Bangladesh).</li>
    <li><strong>National Waterway 1 (NW-1):</strong> Haldia (WB) to Prayagraj (UP) — longest NW (1,620 km).</li>
  </ul>
  <div class="hand-sticky">
    <span class="hand-sticky-title">REMEMBER · Panch Prayags — Mnemonic: &ldquo;Vasudev Ne Karna ko Rasta Dikhaya&rdquo;</span>
    <strong>Vishnuprayag</strong> (Alaknanda + Dhauliganga) &middot; <strong>Nandaprayag</strong> (Alaknanda + Nandakini) &middot; <strong>Karnaprayag</strong> (Alaknanda + Pindar) &middot; <strong>Rudraprayag</strong> (Alaknanda + Mandakini) &middot; <strong>Devprayag</strong> (Alaknanda + Bhagirathi = GANGA)
  </div>
  <p><strong>Left Bank Tributaries — Mnemonic:</strong> <em>&ldquo;Rama Ghoomte hue Ghaghara Ganda Kar Mat&rdquo;</em></p>
  <table class="hand-table">
    <thead><tr><th>River</th><th>Origin</th><th>Junction / Notes</th><th>Key Dam / Feature</th></tr></thead>
    <tbody>
      <tr><td><strong>Ramganga</strong></td><td>Chamoli, Uttarakhand</td><td>Meets Ganga at Kannauj, UP</td><td>Corbett / Ramganga Dam (198 MW)</td></tr>
      <tr><td><strong>Gomti</strong></td><td>Gomat Taal, Pilibhit, UP</td><td>Meets Ganga at Ghazipur; Lucknow</td><td>—</td></tr>
      <tr><td><strong>Ghaghara (Karnali / Sarayu)</strong></td><td>Tibet (antecedent)</td><td>Joins in Bihar; Sarayu near Ayodhya</td><td>—</td></tr>
      <tr><td><strong>Gandak (Narayani)</strong></td><td>Tibet–Nepal border</td><td>Joins near Patna</td><td>Gandak Barrage (Valmiki Nagar)</td></tr>
      <tr><td><strong>Burhi Gandak</strong></td><td>West Champaran, Bihar</td><td>Parallel to Gandak</td><td><strong>Kanwar Tal (Kawar Lake)</strong> — Asia&apos;s largest freshwater oxbow lake (Ramsar)</td></tr>
      <tr><td><strong>Kosi (Sapt Koshi)</strong></td><td>Nepal (Tibet) — 7 tributaries (Arun, Tamur, Sun Kosi, Dudh Kosi, Tamakoshi, Likhu, Indrawati)</td><td>Joins near Kursela, Bihar; <strong>&ldquo;Sorrow of Bihar&rdquo;</strong></td><td>Kosi Barrage (Birpur, Bihar–Nepal)</td></tr>
      <tr><td><strong>Mahananda</strong></td><td>Near Tiger Hill, Darjeeling</td><td>Last major left bank tributary; near Farakka, WB</td><td>—</td></tr>
    </tbody>
  </table>
  <p><strong>Right Bank Tributaries — Ganga:</strong></p>
  <table class="hand-table">
    <thead><tr><th>River</th><th>Origin</th><th>Key Features / Dams</th></tr></thead>
    <tbody>
      <tr><td><strong>Yamuna</strong></td><td>Yamunotri Glacier, Uttarakhand</td><td>Longest tributary of Ganga; joins at Prayagraj (Triveni Sangam); Delhi, Agra, Mathura. Tributaries: <strong>Chambal, Sind, Ken, Betwa</strong></td></tr>
      <tr><td><strong>Chambal</strong></td><td>Vindhyas (MP)</td><td>Ravines (badlands); MP &amp; Rajasthan; joins Yamuna in UP</td></tr>
      <tr><td><strong>Tons (Tamsa)</strong></td><td>UP region</td><td>Important right bank tributary in upper course</td></tr>
      <tr><td><strong>Son</strong></td><td>Amarkantak Plateau, MP (radial drainage)</td><td>Joins near Patna; <strong>Bansagar Dam</strong> (MP, UP, Bihar)</td></tr>
      <tr><td><strong>Phalgu</strong></td><td>Bihar</td><td>Passes through Gaya (sacred river)</td></tr>
    </tbody>
  </table>
  <ul class="hand-list hand-arrow">
    <li><strong>Distributary — Hooghly River:</strong> Starts near Giria (WB); flows into Bay of Bengal near Sagar Island (estuary).</li>
    <li><strong>Damodar River:</strong> Chotanagpur Plateau; tributary of Hooghly; <strong>&ldquo;Sorrow of Bengal&rdquo;</strong> (controlled by <strong>DVC</strong> — India&apos;s first multipurpose project, modelled on Tennessee Valley Authority, USA). Dams: <strong>Tilaiya, Konar, Maithon, Panchet</strong>.</li>
    <li><strong>Other Hooghly Tributaries:</strong> Mayurakshi, Ajay, Rupnarayan.</li>
  </ul>
  <table class="hand-table">
    <thead><tr><th>Dam / Project</th><th>River / State</th><th>Capacity</th><th>Significance</th></tr></thead>
    <tbody>
      <tr><td><strong>Tehri Dam</strong></td><td>Bhagirathi, Uttarakhand</td><td>2,400 MW</td><td><strong>Tallest dam &amp; largest HEP in India</strong></td></tr>
      <tr><td><strong>Farakka Barrage</strong></td><td>Ganga, WB</td><td>—</td><td>Diverts water to Hooghly for Kolkata port</td></tr>
      <tr><td><strong>Rihand Dam / Govind Ballabh Pant Sagar</strong></td><td>Rihand (trib. of Son), UP</td><td>—</td><td><strong>Largest artificial lake in India</strong></td></tr>
      <tr><td><strong>Bansagar Dam</strong></td><td>Son River, MP</td><td>—</td><td>Multipurpose: MP, UP, Bihar</td></tr>
      <tr><td><strong>Ramganga Dam</strong></td><td>Ramganga, Uttarakhand</td><td>198 MW</td><td>Also called Corbett Dam</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">C. Brahmaputra River System</h3>
  <ul class="hand-list hand-check">
    <li><strong>Origin:</strong> Chemayungdung &amp; Angsi glaciers, Kailash Range, Tibet (near Sutlej). <strong>Total Length:</strong> ~2,900 km.</li>
    <li><strong>Names:</strong> <strong>Tsangpo</strong> (Tibet) &rarr; <strong>Dihang / Siang / Siyom</strong> (Arunachal) &rarr; <strong>Brahmaputra</strong> (Assam) &rarr; <strong>Jamuna</strong> (Bangladesh) &rarr; Padma &rarr; Meghna &rarr; Bay of Bengal.</li>
    <li>U-turn (hairpin bend) at <strong>Namche Barwa</strong> (antecedent drainage). Riparian states: Arunachal, Assam, WB, Meghalaya, Nagaland, Sikkim.</li>
    <li><strong>Right Bank:</strong> Subansiri, Kameng (Jia Bhoreli), Manas, Sankosh, Tista. <strong>Left Bank:</strong> Burhi Dihing, Dhansari (South), Dibang (Sikang), Lohit.</li>
    <li><strong>Majuli Island:</strong> World&apos;s largest river island (where Subansiri joins Brahmaputra).</li>
  </ul>
  <table class="hand-table">
    <thead><tr><th>Dam / Project</th><th>Location</th><th>Capacity</th></tr></thead>
    <tbody>
      <tr><td><strong>Subansiri Lower HEP</strong></td><td>Arunachal / Assam border</td><td>2,000 MW (largest HEP under construction in India)</td></tr>
      <tr><td><strong>Ranganadi HEP</strong></td><td>Arunachal Pradesh</td><td>—</td></tr>
      <tr><td><strong>Kameng HEP</strong></td><td>Arunachal Pradesh</td><td>600 MW</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">D. Barak River</h3>
  <ul class="hand-list hand-arrow">
    <li><strong>Origin:</strong> Manipur Hills; separated from Brahmaputra by <strong>Barail Hills</strong>.</li>
    <li>Splits into <strong>Surma &amp; Kushiyara</strong> at Indo-Bangladesh border; becomes <strong>Meghna</strong> after merging with Padma. States: Manipur, Assam, Meghalaya, Nagaland, Mizoram, Tripura.</li>
  </ul>

  <h2 class="hand-sec">3.4 Peninsular Drainage System</h2>
  <div class="hand-oval-green">
    <strong>REMEMBER · Characteristics of Peninsular Rivers</strong>
    ~200 million years old (mature stage); broad, shallow, graded valleys; seasonal (except <strong>Kaveri — perennial</strong>); straight courses on hard rock; deltas (most) or estuaries (Narmada, Tapi). <strong>Largest basin:</strong> Godavari (3.12 lakh sq. km).
  </div>
  [[visual:indgeo-river-lengths]]

  <h3 class="hand-sub">Southeast-Flowing Rivers — Summary &amp; Dam Projects</h3>
  <table class="hand-table">
    <thead><tr><th>River</th><th>Origin &amp; Mouth</th><th>States</th><th>Tributaries &amp; Key Features</th></tr></thead>
    <tbody>
      <tr><td><strong>1. Mahanadi</strong></td><td>Near Sihawa, Raipur (CG) &rarr; Bay of Bengal delta (Odisha)</td><td>MP+CG (53%), Odisha (47%)</td><td><strong>L:</strong> Ib, Mand, Hasdo, Sheonath · <strong>R:</strong> Ong, Jonk, Tel · <strong>Hirakud Dam</strong> (Sambalpur, longest earthen dam in India, ~4.8 km main / ~25.8 km dykes, 307.5 MW)</td></tr>
      <tr><td><strong>2. Godavari</strong> (Vridha / Dakshin Ganga)</td><td>Trimbakeshwar, Nasik (MH) &rarr; Bay of Bengal</td><td>MH, TS, CG, AP, Yanam</td><td>Longest Peninsular river (1,465 km) · <strong>L:</strong> Purna, Pranhita (Wainganga+Penganga), Indravati, Sabari · <strong>R:</strong> Manjara, Pravara · Splits below Rajahmundry into Gautami &amp; Vashishtha</td></tr>
      <tr><td><strong>3. Krishna</strong></td><td>Mahabaleshwar (MH) &rarr; KG Delta</td><td>MH, KA, TS, AP</td><td><strong>R:</strong> Koyna, Panchganga, Dudhganga, Ghataprabha, Malaprabha, Tungabhadra · <strong>L:</strong> Bhima, Dindi, Halia, Musi, Paleru, Munneru</td></tr>
      <tr><td><strong>4. Kaveri (Cauvery)</strong></td><td>Brahmagiri Hills, Kodagu (KA) &rarr; Bay of Bengal</td><td>KL (3%), KA (41%), TN (56%) + PY</td><td><strong>Only perennial Peninsular river</strong> (SW+NE Monsoon) · Island: <strong>Srirangam</strong> · Falls: Hogenakkal, Shivanasamudra · <strong>R:</strong> Lakshmana Tirtha, Kabini, Suvarnavathi, Bhavani, Noyall, Amaravati · <strong>L:</strong> Harangi, Hemavati, Shimsha, Arkavati</td></tr>
    </tbody>
  </table>
  <table class="hand-table">
    <thead><tr><th>River</th><th>Dam / Project</th><th>Location</th><th>Capacity / Notes</th></tr></thead>
    <tbody>
      <tr><td>Godavari</td><td><strong>Pochampadu / Sriram Sagar</strong></td><td>Telangana</td><td>90 MW</td></tr>
      <tr><td>Godavari</td><td><strong>Jayakwadi Dam</strong></td><td>Maharashtra</td><td>Largest earthen dam in Maharashtra</td></tr>
      <tr><td>Godavari</td><td><strong>Indravati HEP</strong></td><td>Chhattisgarh</td><td>600 MW</td></tr>
      <tr><td>Godavari</td><td><strong>Polavaram Project</strong></td><td>Andhra Pradesh</td><td>960 MW; u/c; National Project</td></tr>
      <tr><td>Godavari</td><td><strong>Dowleswaram Barrage</strong></td><td>Andhra Pradesh</td><td>Oldest barrage in India (Sir Arthur Cotton)</td></tr>
      <tr><td>Krishna</td><td><strong>Koyna HEP</strong></td><td>Maharashtra</td><td>1,960 MW — largest HEP in Maharashtra</td></tr>
      <tr><td>Krishna</td><td><strong>Tungabhadra Dam</strong></td><td>Karnataka</td><td>72 MW; multipurpose</td></tr>
      <tr><td>Krishna</td><td><strong>Nagarjuna Sagar Dam</strong></td><td>Telangana / AP</td><td>816 MW; <strong>world&apos;s largest masonry dam</strong></td></tr>
      <tr><td>Krishna</td><td><strong>Srisailam Dam</strong></td><td>AP / Telangana</td><td>1,670 MW; 2nd largest capacity reservoir</td></tr>
      <tr><td>Krishna</td><td><strong>Almatti Dam (Upper Krishna)</strong></td><td>Karnataka</td><td>290 MW</td></tr>
      <tr><td>Kaveri</td><td><strong>KRS Dam (Krishna Raja Sagara)</strong></td><td>Karnataka</td><td>Capacity: 4,910 MCM</td></tr>
      <tr><td>Kaveri</td><td><strong>Mettur Dam (Stanley Reservoir)</strong></td><td>Tamil Nadu</td><td>Largest dam in Tamil Nadu</td></tr>
      <tr><td>Kaveri</td><td><strong>Bhavani Sagar Dam</strong></td><td>Tamil Nadu</td><td>On Bhavani tributary</td></tr>
      <tr><td>Kaveri</td><td><strong>Kallanai / Grand Anicut</strong></td><td>Tamil Nadu</td><td><strong>World&apos;s oldest functioning dam</strong> (Karikala Chola, 2nd c. AD)</td></tr>
      <tr><td>Kaveri</td><td><strong>Shivanasamudra HEP</strong></td><td>Karnataka</td><td>42 MW; <strong>India&apos;s first HEP (1902)</strong></td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">West-Flowing Peninsular Rivers</h3>
  <table class="hand-table">
    <thead><tr><th>River</th><th>Origin &amp; Mouth</th><th>States</th><th>Key Features / Dams</th></tr></thead>
    <tbody>
      <tr><td><strong>1. Narmada</strong></td><td>Amarkantak Plateau (MP) &rarr; Estuary at Gulf of Khambhat</td><td>MP, MH, Gujarat</td><td>Radial drainage; Vindhya–Satpura rift valley; Marble Rocks (Bhedaghat), Dhuandhar Falls</td></tr>
      <tr><td><strong>2. Tapi (Tapti)</strong></td><td>Multai, Betul (MP) &rarr; Estuary at Gulf of Khambhat (Surat)</td><td>MP, MH, Gujarat</td><td>&ldquo;Twin of Narmada&rdquo;; Purna, Girna, Panjara · Dams: <strong>Ukai</strong> (300 MW), Hathnur, Kakrapar</td></tr>
      <tr><td><strong>3. Luni</strong></td><td>West of Ajmer (Aravallis, Sagarmati) &rarr; Rann of Kachchh</td><td>Rajasthan, Gujarat</td><td>&ldquo;Salt River&rdquo;; biggest in Rajasthan; ephemeral; <strong>inland drainage</strong>; saline below Balotra</td></tr>
      <tr><td><strong>4. Sabarmati</strong></td><td>Aravallis, Udaipur (Raj) &rarr; Gulf of Khambhat</td><td>Rajasthan, Gujarat</td><td>Sabarmati Ashram (Ahmedabad) · Dams: Dharoi, Sabarmati Reservoir</td></tr>
      <tr><td><strong>5. Mahi</strong></td><td>Vindhyas (MP) &rarr; Gulf of Khambhat</td><td>MP, Rajasthan, Gujarat</td><td><strong>Only river crossing Tropic of Cancer twice</strong> · Dams: Kadana (240 MW), Mahi Bajaj Sagar</td></tr>
    </tbody>
  </table>
  <table class="hand-table">
    <thead><tr><th>Narmada Dam / Project</th><th>Location</th><th>Capacity / Notes</th></tr></thead>
    <tbody>
      <tr><td><strong>Sardar Sarovar Dam</strong></td><td>Gujarat</td><td>1,450 MW; largest on Narmada; Narmada Bachao Andolan</td></tr>
      <tr><td><strong>Indira Sagar Dam</strong></td><td>Madhya Pradesh</td><td>1,000 MW; <strong>largest reservoir in India by volume</strong></td></tr>
      <tr><td><strong>Omkareshwar Dam</strong></td><td>Madhya Pradesh</td><td>520 MW</td></tr>
      <tr><td><strong>Maheshwar Dam</strong></td><td>Madhya Pradesh</td><td>400 MW</td></tr>
      <tr><td><strong>Bargi / Rani Avanti Bai Lodhi Sagar</strong></td><td>Madhya Pradesh</td><td>105 MW</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">Short West-Flowing Rivers &amp; Dams</h3>
  <table class="hand-table">
    <thead><tr><th>State</th><th>Notable Rivers / Notes</th></tr></thead>
    <tbody>
      <tr><td><strong>Karnataka</strong></td><td>Kalinadi, <strong>Sharavati</strong> (Jog Falls — highest plunge waterfall in India, 253 m), Tadri, Netravathi</td></tr>
      <tr><td><strong>Kerala</strong></td><td>Bharathapuzha (longest in Kerala), Periyar (largest by volume), Pamba (Sabarimala river)</td></tr>
      <tr><td><strong>Goa</strong></td><td>Mandovi, Zuari, Rachol</td></tr>
      <tr><td><strong>Maharashtra</strong></td><td>Ulhas, Kalindi</td></tr>
      <tr><td><strong>Gujarat</strong></td><td>Auranga, Par, Daman Ganga</td></tr>
    </tbody>
  </table>
  <table class="hand-table">
    <thead><tr><th>Dam / Project</th><th>River / State</th><th>Notes</th></tr></thead>
    <tbody>
      <tr><td><strong>Linganamakki Dam</strong></td><td>Sharavati, Karnataka</td><td>Reservoir for Sharavati HEP (1,035 MW)</td></tr>
      <tr><td><strong>Idukki Dam</strong></td><td>Periyar, Kerala</td><td>780 MW; <strong>largest arch dam in Asia</strong></td></tr>
      <tr><td><strong>Mullaperiyar Dam</strong></td><td>Periyar, Kerala / TN</td><td>Ongoing interstate dispute</td></tr>
      <tr><td><strong>Banasura Sagar Dam</strong></td><td>Kerala</td><td>Largest earthen dam in India (PDF note)</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">3.5 Himalayan vs Peninsular Drainage</h2>
  <table class="hand-table">
    <thead><tr><th>Himalayan Rivers</th><th>Peninsular Rivers</th></tr></thead>
    <tbody>
      <tr><td>Origin: Himalayas (glaciers + snowmelt)</td><td>Origin: Peninsular Plateau (rain-fed)</td></tr>
      <tr><td>Age: Young (~40–60 million years)</td><td>Age: Mature (~200 million years)</td></tr>
      <tr><td>Perennial (snowmelt + monsoon)</td><td>Seasonal (monsoon); except Kaveri</td></tr>
      <tr><td>Deep V-shaped gorges in upper course</td><td>Broad, shallow, graded valleys</td></tr>
      <tr><td>Antecedent &amp; consequent drainage</td><td>Mostly consequent; Subarnarekha = superimposed</td></tr>
      <tr><td>Very large catchment (Indus: 11.78 lakh sq. km)</td><td>Smaller catchment (Godavari: 3.12 lakh sq. km)</td></tr>
      <tr><td>Prominent meanders in plains</td><td>Mostly straight courses (hard rock)</td></tr>
      <tr><td>Form large deltas at mouth</td><td>Deltas (most) OR estuaries (Narmada, Tapi)</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">3.6 Important Lakes of India</h2>
  <table class="hand-table">
    <thead><tr><th>Lake</th><th>State/UT</th><th>River</th><th>Significance</th></tr></thead>
    <tbody>
      <tr><td><strong>Wular Lake</strong></td><td>J&amp;K</td><td>Jhelum</td><td>Largest freshwater lake in India; one of Asia&apos;s largest</td></tr>
      <tr><td><strong>Dal Lake</strong></td><td>J&amp;K</td><td>Mountain streams</td><td>Famous tourist lake</td></tr>
      <tr><td><strong>Chilika Lake</strong></td><td>Odisha</td><td>Mahanadi system</td><td>Largest coastal lagoon in India; 2nd largest in world; Ramsar; flamingos, Irrawaddy dolphins</td></tr>
      <tr><td><strong>Loktak Lake</strong></td><td>Manipur</td><td>—</td><td>Largest freshwater lake in NE India; Phumdis (floating islands); Ramsar</td></tr>
      <tr><td><strong>Kanwar Tal / Kawar Lake</strong></td><td>Bihar</td><td>Burhi Gandak</td><td>Asia&apos;s largest freshwater oxbow lake; Ramsar</td></tr>
      <tr><td><strong>Kolleru Lake</strong></td><td>Andhra Pradesh</td><td>Between Krishna &amp; Godavari</td><td>Ramsar site; freshwater inland lake</td></tr>
      <tr><td><strong>Vembanad Lake</strong></td><td>Kerala</td><td>—</td><td>Longest lake in India; Ramsar</td></tr>
      <tr><td><strong>Sambhar Lake</strong></td><td>Rajasthan</td><td>—</td><td>Largest inland saltwater lake in India; Ramsar</td></tr>
      <tr><td><strong>Pangong Tso</strong></td><td>Ladakh</td><td>—</td><td>Extends into China; highest saltwater lake</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">3.7 National Waterways</h2>
  <table class="hand-table">
    <thead><tr><th>NW</th><th>River</th><th>Route</th><th>Length</th></tr></thead>
    <tbody>
      <tr><td><strong>NW-1</strong></td><td>Ganga</td><td>Haldia (WB) to Prayagraj (UP)</td><td><strong>1,620 km — longest NW</strong></td></tr>
      <tr><td><strong>NW-2</strong></td><td>Brahmaputra</td><td>Dhubri to Sadiya (Assam)</td><td>891 km</td></tr>
      <tr><td><strong>NW-3</strong></td><td>West Coast Canal</td><td>Kottapuram to Kollam (Kerala)</td><td>205 km</td></tr>
      <tr><td><strong>NW-4</strong></td><td>Godavari–Krishna canal network</td><td>Andhra Pradesh</td><td>—</td></tr>
      <tr><td><strong>NW-5</strong></td><td>Mahanadi–Brahmani–East Coast Canal</td><td>Odisha</td><td>—</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">&#9889; Quick MCQ Recall — Indian River System (p. 57–58)</h3>
  <table class="hand-table">
    <thead><tr><th>Fact / Question</th><th>Answer</th></tr></thead>
    <tbody>
      <tr><td>77% of India&apos;s drainage towards</td><td>Bay of Bengal</td></tr>
      <tr><td>Antecedent drainage examples</td><td>Indus, Brahmaputra, Ghaghara, Tista</td></tr>
      <tr><td>Superimposed drainage example</td><td>Subarnarekha</td></tr>
      <tr><td>Indus origin</td><td>Bokhar Chu, Kailash Mountains (Tibet)</td></tr>
      <tr><td>Sutlej enters India via</td><td>Shipki La</td></tr>
      <tr><td>Wular Lake — river</td><td>Jhelum (largest freshwater lake in India)</td></tr>
      <tr><td>Longest tributary of Ganga</td><td>Yamuna</td></tr>
      <tr><td>&ldquo;Sorrow of Bihar&rdquo; / &ldquo;Sorrow of Bengal&rdquo;</td><td>Kosi River / Damodar River</td></tr>
      <tr><td>Panch Prayags — final confluence</td><td>Devprayag (Alaknanda + Bhagirathi)</td></tr>
      <tr><td>Brahmaputra in Tibet / Bangladesh</td><td>Tsangpo / Jamuna</td></tr>
      <tr><td>Brahmaputra U-turn at</td><td>Namche Barwa</td></tr>
      <tr><td>Longest Peninsular river</td><td>Godavari (Dakshin Ganga / Vridha Ganga)</td></tr>
      <tr><td>Narmada flows in</td><td>Rift Valley (between Vindhyas and Satpuras)</td></tr>
      <tr><td>Only river crossing Tropic of Cancer twice</td><td>Mahi</td></tr>
      <tr><td>Luni drains into</td><td>Rann of Kachchh (inland drainage)</td></tr>
      <tr><td>Kaveri is perennial because</td><td>Fed by both SW and NE Monsoons</td></tr>
      <tr><td>Srirangam is a</td><td>Riverine island on Kaveri</td></tr>
      <tr><td>Jog Falls river</td><td>Sharavati (Karnataka) — 253 m</td></tr>
      <tr><td>India&apos;s first HEP</td><td>Shivanasamudra (Karnataka, on Kaveri, 1902)</td></tr>
      <tr><td>World&apos;s oldest functioning dam</td><td>Kallanai / Grand Anicut (Tamil Nadu, Kaveri)</td></tr>
      <tr><td>Tallest dam &amp; largest HEP in India</td><td>Tehri Dam (Uttarakhand, Bhagirathi, 2,400 MW)</td></tr>
      <tr><td>Longest earthen dam in India</td><td>Hirakud Dam (Odisha, Mahanadi)</td></tr>
      <tr><td>Bhakra-Nangal Dam — river</td><td>Sutlej (largest gravity dam in India)</td></tr>
      <tr><td>Sardar Sarovar Dam — river</td><td>Narmada, Gujarat (NBA movement)</td></tr>
      <tr><td>Idukki Dam</td><td>Periyar River, Kerala (largest arch dam in Asia)</td></tr>
      <tr><td>Largest reservoir in India by volume</td><td>Indira Sagar Dam (MP, on Narmada)</td></tr>
      <tr><td>Grand Canyon of India</td><td>Gandikota (Penneru/Pennar river, AP)</td></tr>
      <tr><td>DVC modelled on</td><td>Tennessee Valley Authority (USA)</td></tr>
      <tr><td>NW-1 runs on</td><td>Ganga (Haldia to Prayagraj, 1,620 km)</td></tr>
      <tr><td>Banasura Sagar Dam</td><td>Largest earthen dam in India (Kerala, PDF note)</td></tr>
    </tbody>
  </table>
</div>`;

const CH3_BN_HTML = `<div class="hand-sheet">
  <h2 class="hand-sec">3.1 জলনিকাশি — মৌলিক তথ্য</h2>
  <div class="hand-sticky">
    <span class="hand-sticky-title">মনে রাখুন · প্রধান পরিসংখ্যান</span>
    <ul class="hand-list hand-arrow">
      <li><strong>77%</strong> জলনিকাশি <strong>বঙ্গোপসাগরে</strong> | <strong>23%</strong> <strong>আরব সাগরে</strong> পড়ে।</li>
      <li><strong>জলবিভাজিকা:</strong> দিল্লি রিজ &rarr; আরাবল্লী &rarr; বিন্ধ্য &rarr; সাতপুরা &rarr; পশ্চিমঘাট।</li>
      <li><strong>হিমালয়ান নদী:</strong> ~40–60 mya (তরুণ) | <strong>উপদ্বীপীয় নদী:</strong> ~200 mya (পরিণত)।</li>
      <li><strong>অববাহিকা শ্রেণিবিভাগ:</strong> বৃহৎ (&gt;20,000 বর্গ কিমি) | মাঝারি (2,000–20,000) | ক্ষুদ্র (&lt;2,000)।</li>
    </ul>
  </div>

  <h2 class="hand-sec">3.2 জলনিকাশি প্রণালীর ধরন</h2>
  <table class="hand-table">
    <thead><tr><th>ধরন</th><th>প্রকৃতি</th><th>উদাহরণ</th></tr></thead>
    <tbody>
      <tr><td><strong>অনুসারী (Concordant)</strong></td><td>ভূতাত্ত্বিক গঠনের সাথে সামঞ্জস্যপূর্ণ</td><td>—</td></tr>
      <tr><td><strong>অনুগামী (Consequent)</strong></td><td>খাড়া ঢাল বেয়ে প্রবাহিত; বৃক্ষাকার নকশা</td><td>হিমালয়ের ঢালু নদী</td></tr>
      <tr><td><strong>পরবর্তী (Subsequent)</strong></td><td>অনুগামী নদীর উপনদী; নরম শিলা অঞ্চলে</td><td>—</td></tr>
      <tr><td><strong>বিসঙ্গত (Discordant)</strong></td><td>ভূতাত্ত্বিক গঠনের বিপরীতে বা নিরপেক্ষ</td><td>—</td></tr>
      <tr><td><strong>পূর্ববর্তী (Antecedent)</strong></td><td>পর্বতের আগেই ছিল; গিরিখাত কেটে প্রবাহিত</td><td><strong>সিন্ধু ও ব্রহ্মপুত্র</strong></td></tr>
      <tr><td><strong>অধ্যারোপিত (Superimposed)</strong></td><td>প্রাচীন ভূমিরূপ থেকে নতুন শিলায় আরোপিত</td><td><strong>সুবর্ণরেখা নদী</strong></td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">3.3 হিমালয়ান নদী ব্যবস্থা</h2>
  [[visual:indgeo-rivers-map]]
  <h3 class="hand-sub">A. সিন্ধু নদ ও পঞ্চনদ (JCRBS)</h3>
  <table class="hand-table">
    <thead><tr><th>নদী</th><th>উৎস</th><th>প্রধান বাঁধ / প্রকল্প</th><th>বিশেষ নোট</th></tr></thead>
    <tbody>
      <tr><td><strong>সিন্ধু</strong></td><td>বোখার চু হিমবাহ (কৈলাস, তিব্বত)</td><td>—</td><td>~3,180 কিমি (ভারতে ~1,114 কিমি); নাঙ্গা পর্বত গিরিখাত; মোহনা করাচি</td></tr>
      <tr><td><strong>ঝিলাম</strong></td><td>ভেরিনাগ প্রস্রবণ, কাশ্মীর</td><td>সালাল, উরি, দুলহস্তি HEP</td><td><strong>উলার হ্রদ</strong> (বৃহত্তম মিষ্টি জলের হ্রদ)</td></tr>
      <tr><td><strong>চেনাব</strong></td><td>বারালাচা লা (চন্দ্র + ভাগা)</td><td>সালাল (690 MW), বাগলিহার (900 MW), দুলহস্তি, রাটলে</td><td>পাকিস্তানে শতদ্রুতে মিলিত</td></tr>
      <tr><td><strong>রবি</strong></td><td>রোহতাং-এর পশ্চিমে, কুলু</td><td>রঞ্জিত সাগর / থেইন বাঁধ (600 MW)</td><td>চাম্বা দিয়ে প্রবাহিত</td></tr>
      <tr><td><strong>বিপাশা</strong></td><td>বিয়াস কুণ্ড (রোহতাং)</td><td>পং (396 MW), পান্ডোহ, বিয়াস-শতদ্রু লিঙ্ক</td><td>সম্পূর্ণ ভারতে প্রবাহিত</td></tr>
      <tr><td><strong>শতদ্রু</strong></td><td>রাকস তাল (কৈলাস, তিব্বত)</td><td><strong>ভাকরা-নাঙ্গাল (1,325 MW)</strong>, নাথপা ঝাকরি (1,500 MW)</td><td><strong>শিপকি লা</strong> দিয়ে ভারতে প্রবেশ</td></tr>
    </tbody>
  </table>
  <p><strong>সিন্ধু জলচুক্তি (1960):</strong> ভারত (পূর্ব) = বিপাশা, রবি, শতদ্রু | পাকিস্তান (পশ্চিম) = সিন্ধু, ঝিলাম, চেনাব।</p>

  <h3 class="hand-sub">B. গঙ্গা নদী ও পঞ্চপ্রয়াগ</h3>
  <p>ভাগীরথী (গোমুখ, গঙ্গোত্রী) + অলকানন্দা (সতোপন্থ) &rarr; <strong>দেবপ্রয়াগ</strong> = গঙ্গা। <strong>পঞ্চপ্রয়াগ:</strong> বিষ্ণুপ্রয়াগ (ধৌলিগঙ্গা) · নন্দপ্রয়াগ (নন্দাকিনী) · কর্ণপ্রয়াগ (পিণ্ডার) · রুদ্রপ্রয়াগ (মন্দাকিনী) · দেবপ্রয়াগ (ভাগীরথী)।</p>
  <table class="hand-table">
    <thead><tr><th>উপনদী (তীর)</th><th>উৎস</th><th>মিলন / বিশেষত্ব / বাঁধ</th></tr></thead>
    <tbody>
      <tr><td><strong>রামগঙ্গা (বাম)</strong></td><td>চামোলি, উত্তরাখণ্ড</td><td>কন্নৌজে মিলন; করবেট/রামগঙ্গা বাঁধ (198 MW)</td></tr>
      <tr><td><strong>গোমতী (বাম)</strong></td><td>গোমত তাল, পিলিভিট (UP)</td><td>গাজীপুরে মিলন; লখনউ তীরবর্তী</td></tr>
      <tr><td><strong>ঘর্ঘরা / সরযূ (বাম)</strong></td><td>তিব্বত (পূর্ববর্তী)</td><td>বিহারে মিলন; অযোধ্যার কাছে সরযূ</td></tr>
      <tr><td><strong>গণ্ডক (বাম)</strong></td><td>তিব্বত–নেপাল সীমান্ত</td><td>পাটনার কাছে; গণ্ডক ব্যারাজ</td></tr>
      <tr><td><strong>বুড়িগণ্ডক (বাম)</strong></td><td>পশ্চিম চম্পারণ, বিহার</td><td><strong>কানওয়ার তাল</strong> (এশিয়ার বৃহত্তম অশ্বক্ষুরাকৃতি হ্রদ)</td></tr>
      <tr><td><strong>কোশী / সপ্তকোশী (বাম)</strong></td><td>নেপাল (7টি উপনদী)</td><td><strong>&ldquo;বিহারের দুঃখ&rdquo;</strong>; কোশী ব্যারাজ (বীরপুর)</td></tr>
      <tr><td><strong>মহানন্দা (বাম)</strong></td><td>টাইগার হিল, দার্জিলিং</td><td>শেষ প্রধান বাম তীর উপনদী; ফারাক্কার কাছে</td></tr>
      <tr><td><strong>যমুনা (ডান)</strong></td><td>যমুনোত্রী হিমবাহ</td><td>দীর্ঘতম উপনদী; প্রয়াগরাজ; চম্বল, সিন্ধ, কেন, বেতোয়া</td></tr>
      <tr><td><strong>শোন (ডান)</strong></td><td>অমরকণ্টক (MP)</td><td>পাটনার কাছে; বানসাগর বাঁধ</td></tr>
      <tr><td><strong>দামোদর (হুগলি)</strong></td><td>ছোটনাগপুর মালভূমি</td><td><strong>&ldquo;বাংলার দুঃখ&rdquo;</strong>; DVC (তিলাইয়া, কোনার, মাইথন, পাঞ্চেত)</td></tr>
    </tbody>
  </table>
  <p><strong>গঙ্গা বাঁধ:</strong> <strong>তেহরি</strong> (ভাগীরথী, 2,400 MW — উচ্চতম বাঁধ ও বৃহত্তম HEP), ফারাক্কা ব্যারাজ, রিহান্দ/গোবিন্দ বল্লভ পন্ত সাগর (বৃহত্তম কৃত্রিম হ্রদ)।</p>

  <h3 class="hand-sub">C. ব্রহ্মপুত্র ও D. বরাক</h3>
  <p><strong>ব্রহ্মপুত্র:</strong> চেমায়ুংদুং ও আংসি হিমবাহ (~2,900 কিমি)। নাম: সাংপো &rarr; দিহাং/সিয়াং &rarr; ব্রহ্মপুত্র &rarr; যমুনা &rarr; পদ্মা &rarr; মেঘনা। নামচা বারওয়ায় U-টার্ন। ডান তীর: সুবনসিরি, কামেং, মানস, সংকোশ, তিস্তা। বাম তীর: বুড়ি দিহিং, ধানসিঁড়ি, দিবাং, লোহিত। বাঁধ: সুবনসিরি লোয়ার (2,000 MW), রঙ্গনদী, কামেং (600 MW)। <strong>বরাক:</strong> মণিপুর পাহাড়; বরাইল শ্রেণি দ্বারা বিচ্ছিন্ন; সুরমা ও কুশিয়ারা &rarr; মেঘনা।</p>

  <h2 class="hand-sec">3.4 উপদ্বীপীয় নদী ব্যবস্থা</h2>
  [[visual:indgeo-river-lengths]]
  <table class="hand-table">
    <thead><tr><th>নদী</th><th>উৎস ও মোহনা</th><th>প্রধান বাঁধ ও বিশেষত্ব</th></tr></thead>
    <tbody>
      <tr><td><strong>মহানদী</strong></td><td>সিহাওয়া (CG) &rarr; বঙ্গোপসাগর বদ্বীপ</td><td><strong>হিরাকুদ বাঁধ</strong> (দীর্ঘতম মাটির বাঁধ, 307.5 MW)</td></tr>
      <tr><td><strong>গোদাবরী</strong></td><td>ত্র্যম্বকেশ্বর (MH) &rarr; বঙ্গোপসাগর</td><td><strong>দক্ষিণ/বৃদ্ধ গঙ্গা</strong> (1,465 কিমি); পোলাভারম, জয়কওয়াড়ি, ডলেশ্বরম ব্যারাজ</td></tr>
      <tr><td><strong>কৃষ্ণা</strong></td><td>মহাবালেশ্বর (MH) &rarr; KG বদ্বীপ</td><td>নাগার্জুন সাগর (বৃহত্তম মেসনারি), শ্রীশৈলম, কয়না (1,960 MW), আলমত্তি</td></tr>
      <tr><td><strong>কাবেরী</strong></td><td>ব্রহ্মগিরি (KA) &rarr; বঙ্গোপসাগর</td><td><strong>একমাত্র নিত্যবহ উপদ্বীপীয় নদী</strong>; কাল্লানাই (প্রাচীনতম সচল), মেট্টুর, KRS, শিবসমুদ্রম (1902, ১ম HEP)</td></tr>
      <tr><td><strong>নর্মদা</strong></td><td>অমরকণ্টক (MP) &rarr; খাঁড়ি</td><td>গ্রস্ত উপত্যকা; সর্দার সরোবর (1,450 MW), <strong>ইন্দিরা সাগর</strong> (বৃহত্তম জলাধার), ওমকারেশ্বর, মহেশ্বর</td></tr>
      <tr><td><strong>তাপী</strong></td><td>মুলতাই (MP) &rarr; খাঁড়ি</td><td>&ldquo;নর্মদার যমজ&rdquo;; উকাই (300 MW), হথনুর, কাকরাপার</td></tr>
      <tr><td><strong>লুনি / সবরমতী / মাহি</strong></td><td>আরাবল্লী / আরাবল্লী / বিন্ধ্য</td><td>লুনি অন্তর্দেশীয় · সবরমতী (গান্ধী আশ্রম) · মাহি (<strong>কর্কটক্রান্তি দুবার</strong>)</td></tr>
      <tr><td><strong>ক্ষুদ্র পশ্চিমবাহিনী</strong></td><td>শারাবতী / পেরিয়ার / মান্ডবী</td><td>জোগ জলপ্রপাত (253 মি), লিঙ্গনামাক্কি, <strong>ইদুক্কি</strong> (এশিয়ার বৃহত্তম খিলান বাঁধ), মুল্লাপেরিয়ার</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">3.5 হিমালয়ান বনাম উপদ্বীপীয় নদী</h2>
  <table class="hand-table">
    <thead><tr><th>হিমালয়ান নদী</th><th>উপদ্বীপীয় নদী</th></tr></thead>
    <tbody>
      <tr><td>হিমবাহ + বৃষ্টি; নিত্যবহ; তরুণ (~40–60 mya)</td><td>বৃষ্টি-নির্ভর; মৌসুমি (কাবেরী ব্যতিক্রম); পরিণত (~200 mya)</td></tr>
      <tr><td>গভীর V-গিরিখাত; বৃহৎ অববাহিকা; বড় বদ্বীপ</td><td>প্রশস্ত উপত্যকা; ক্ষুদ্র অববাহিকা; বদ্বীপ বা খাঁড়ি (নর্মদা, তাপী)</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">3.6 ভারতের গুরুত্বপূর্ণ হ্রদ</h2>
  <table class="hand-table">
    <thead><tr><th>হ্রদ</th><th>রাজ্য/UT</th><th>বিশেষত্ব</th></tr></thead>
    <tbody>
      <tr><td><strong>উলার / ডাল</strong></td><td>J&amp;K</td><td>বৃহত্তম মিষ্টি জলের হ্রদ (ঝিলাম) / পর্যটন হ্রদ</td></tr>
      <tr><td><strong>চিল্কা / কোলেরু</strong></td><td>ওড়িশা / AP</td><td>বৃহত্তম উপকূলীয় লেগুন (রামসার) / মিষ্টি জলের হ্রদ (রামসার)</td></tr>
      <tr><td><strong>লোকটাক / কানওয়ার তাল</strong></td><td>মণিপুর / বিহার</td><td>উ.–পূ. বৃহত্তম (ফুমডি) / এশিয়ার বৃহত্তম অশ্বক্ষুরাকৃতি হ্রদ</td></tr>
      <tr><td><strong>ভেম্বানাদ / সম্বর / প্যাংগং সো</strong></td><td>কেরালা / রাজস্থান / লাদাখ</td><td>দীর্ঘতম হ্রদ / বৃহত্তম অন্তর্দেশীয় লবণাক্ত হ্রদ / সর্বোচ্চ লবণাক্ত হ্রদ</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">3.7 জাতীয় জলপথ (NW)</h2>
  <table class="hand-table">
    <thead><tr><th>NW</th><th>নদী / খাল</th><th>রুট</th><th>দৈর্ঘ্য</th></tr></thead>
    <tbody>
      <tr><td><strong>NW-1</strong></td><td>গঙ্গা</td><td>হলদিয়া–প্রয়াগরাজ</td><td><strong>1,620 কিমি (দীর্ঘতম)</strong></td></tr>
      <tr><td><strong>NW-2</strong></td><td>ব্রহ্মপুত্র</td><td>ধুবড়ি–সাদিয়া (আসাম)</td><td>891 কিমি</td></tr>
      <tr><td><strong>NW-3</strong></td><td>পশ্চিম উপকূল খাল</td><td>কোট্টাপুরম–কোল্লাম (কেরালা)</td><td>205 কিমি</td></tr>
      <tr><td><strong>NW-4 / NW-5</strong></td><td>গোদাবরী–কৃষ্ণা / মহানদী–ব্রাহ্মণী</td><td>অন্ধ্রপ্রদেশ / ওড়িশা</td><td>—</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">&#9889; দ্রুত MCQ পুনরাবৃত্তি (p. 57–58)</h3>
  <table class="hand-table">
    <thead><tr><th>তথ্য</th><th>উত্তর</th></tr></thead>
    <tbody>
      <tr><td>বঙ্গোপসাগরে নিষ্কাশন</td><td>77%</td></tr>
      <tr><td>পূর্ববর্তী / অধ্যারোপিত নদী</td><td>সিন্ধু, ব্রহ্মপুত্র / সুবর্ণরেখা</td></tr>
      <tr><td>&ldquo;বিহারের দুঃখ&rdquo; / &ldquo;বাংলার দুঃখ&rdquo;</td><td>কোশী / দামোদর</td></tr>
      <tr><td>কর্কটক্রান্তি দুবার অতিক্রমকারী নদী</td><td>মাহি</td></tr>
      <tr><td>ভারতের উচ্চতম বাঁধ / দীর্ঘতম মাটির বাঁধ</td><td>তেহরি (2,400 MW) / হিরাকুদ</td></tr>
      <tr><td>ভারতের ১ম HEP / প্রাচীনতম সচল বাঁধ</td><td>শিবসমুদ্রম (1902) / কাল্লানাই (গ্র্যান্ড আনিকাট)</td></tr>
      <tr><td>ভারতের গ্র্যান্ড ক্যানিয়ন</td><td>গান্ডিকোটা (পেন্নার নদী, AP)</td></tr>
    </tbody>
  </table>
</div>`;

const CH3_EN_TAKEAWAYS = [
  "Himalayan rivers are perennial and antecedent; Peninsular rivers are mostly seasonal.",
  "~77% of India's drainage goes to the Bay of Bengal.",
  "Ganga = longest river of India; Godavari = largest Peninsular basin ('Dakshin Ganga').",
  "Narmada & Tapi flow west through rift valleys and form estuaries.",
  "Wular = largest freshwater lake; Chilika = largest coastal lagoon.",
  "NW-1: Ganga, Haldia–Prayagraj, 1,620 km — longest National Waterway.",
];

const CH3_BN_TAKEAWAYS = [
  "হিমালয়ান নদী নিত্যবহ ও পূর্ববর্তী; উপদ্বীপীয় নদী মূলত মৌসুমি।",
  "ভারতের ~77% জলনিকাশি বঙ্গোপসাগরে পড়ে।",
  "গঙ্গা = ভারতের দীর্ঘতম নদী; গোদাবরী = বৃহত্তম উপদ্বীপীয় অববাহিকা ('দক্ষিণ গঙ্গা')।",
  "নর্মদা ও তাপী গ্রস্ত উপত্যকা দিয়ে পশ্চিমে বয়ে গিয়ে খাঁড়ি গঠন করে।",
  "উলার = বৃহত্তম মিষ্টি জলের হ্রদ; চিল্কা = বৃহত্তম উপকূলীয় লেগুন।",
  "NW-1: গঙ্গা, হলদিয়া–প্রয়াগরাজ, 1,620 কিমি — দীর্ঘতম জাতীয় জলপথ।",
];

const CH3_QUIZ_EN = [
  pyq("SSC CGL · 2023 · Shift 1", "Which is the only Indian river that crosses the Tropic of Cancer twice?", ["Narmada", "Mahi", "Luni", "Sabarmati"], 1, "The Mahi River crosses the Tropic of Cancer twice (in MP and Gujarat)."),
  pyq("RRB NTPC · 2021 · Shift 2", "At which confluence do the Alaknanda and Bhagirathi meet to form the Ganga?", ["Vishnuprayag", "Rudraprayag", "Karnaprayag", "Devprayag"], 3, "Alaknanda + Bhagirathi merge at Devprayag to form the Ganga."),
  pyq("SSC CHSL · 2022 · Shift 2", "Which river is known as 'Dakshin Ganga' or 'Vridha Ganga'?", ["Krishna", "Kaveri", "Godavari", "Mahanadi"], 2, "Godavari is the longest Peninsular river (1,465 km) and largest basin (3.12 lakh sq. km)."),
  pyq("SSC CGL · 2022 · Shift 1", "Which of the following is the largest freshwater lake in India?", ["Loktak", "Wular", "Dal", "Kolleru"], 1, "Wular Lake in J&K (fed by Jhelum) is India's largest freshwater lake."),
  pyq("IB ACIO · 2021 · Shift 1", "Under the Indus Waters Treaty (1960), which rivers were allocated exclusively to India?", ["Indus, Jhelum, Chenab", "Beas, Ravi, Sutlej", "Jhelum, Ravi, Sutlej", "Indus, Beas, Chenab"], 1, "Eastern rivers — Beas, Ravi, and Sutlej — were allocated to India."),
  pyq("SSC MTS · 2023 · Shift 2", "Which is the longest National Waterway in India?", ["NW-2 (Brahmaputra)", "NW-3 (Kerala)", "NW-1 (Ganga)", "NW-4 (Godavari-Krishna)"], 2, "NW-1 runs from Haldia to Prayagraj on the Ganga (1,620 km)."),
  pyq("RRB Group D · 2022 · Shift 2", "Which is the only perennial Peninsular river of India?", ["Godavari", "Krishna", "Kaveri", "Mahanadi"], 2, "Kaveri receives rainfall from both SW Monsoon (upper course) and NE Monsoon (lower course)."),
  pyq("SSC CPO · 2022 · Shift 1", "Which river is known as the 'Sorrow of Bihar' due to its shifting course?", ["Ghaghara", "Gandak", "Kosi", "Son"], 2, "Kosi (Sapt Koshi) frequently shifts course and causes devastating floods."),
  pyq("SSC CGL · 2021 · Shift 3", "Which dam is the tallest dam and largest hydroelectric project in India?", ["Bhakra-Nangal", "Hirakud", "Tehri Dam", "Sardar Sarovar"], 2, "Tehri Dam on the Bhagirathi (Uttarakhand, 2,400 MW) is the tallest dam & largest HEP in India."),
  pyq("SSC CHSL · 2023 · Shift 1", "Asia's largest arch dam, Idukki Dam, is built on which river?", ["Pamba", "Periyar", "Sharavati", "Kaveri"], 1, "Idukki Dam (780 MW) is built on the Periyar River in Kerala."),
  pyq("RRB NTPC · 2021 · Shift 1", "Which is the world's oldest functioning dam, built by Karikala Chola?", ["Mettur Dam", "Kallanai (Grand Anicut)", "Dowleswaram Barrage", "KRS Dam"], 1, "Kallanai (Grand Anicut) on the Kaveri in Tamil Nadu dates to 2nd century AD."),
  pyq("SSC CGL · 2023 · Shift 2", "Which river is a classic example of superimposed drainage in India?", ["Indus", "Brahmaputra", "Subarnarekha", "Ganga"], 2, "Subarnarekha is superimposed; Indus and Brahmaputra are antecedent."),
  pyq("SSC GD · 2023 · Shift 1", "Jog Falls (253 m), India's highest plunge waterfall, is on which river?", ["Netravathi", "Sharavati", "Kalinadi", "Mandovi"], 1, "Jog Falls lies on the Sharavati River in Karnataka."),
  prac("What percentage of India's drainage flows into the Bay of Bengal?", ["55%", "65%", "77%", "85%"], 2, "77% drains into the Bay of Bengal and 23% into the Arabian Sea."),
  prac("Which river creates Kanwar Tal (Kawar Lake), Asia's largest freshwater oxbow lake?", ["Kosi", "Gandak", "Burhi Gandak", "Mahananda"], 2, "Burhi Gandak creates Kanwar Tal in Bihar (Ramsar site)."),
  prac("Which dam holds the largest reservoir in India by volume?", ["Nagarjuna Sagar", "Indira Sagar", "Srisailam", "Rihand"], 1, "Indira Sagar Dam (Narmada, MP) has India's largest reservoir by volume."),
  prac("Gandikota, known as the 'Grand Canyon of India', lies on which river?", ["Tungabhadra", "Penneru (Pennar)", "Bhima", "Krishna"], 1, "Gandikota gorge is on the Penneru/Pennar river in Andhra Pradesh."),
  prac("Which river splits into Surma and Kushiyara at the Indo-Bangladesh border?", ["Teesta", "Barak", "Lohit", "Manas"], 1, "The Barak River originates in Manipur Hills and splits into Surma & Kushiyara."),
];

const CH3_QUIZ_BN = [
  pyq("SSC CGL · 2023 · Shift 1", "ভারতের একমাত্র কোন নদী কর্কটক্রান্তি রেখাকে দুবার অতিক্রম করেছে?", ["নর্মদা", "মাহি", "লুনি", "সবরমতী"], 1, "মাহি নদী কর্কটক্রান্তি রেখাকে দুবার অতিক্রম করেছে।"),
  pyq("RRB NTPC · 2021 · Shift 2", "অলকানন্দা ও ভাগীরথী কোথায় মিলিত হয়ে গঙ্গা নামে প্রবাহিত হয়?", ["বিষ্ণুপ্রয়াগ", "রুদ্রপ্রয়াগ", "কর্ণপ্রয়াগ", "দেবপ্রয়াগ"], 3, "দেবপ্রয়াগে অলকানন্দা ও ভাগীরথীর মিলনে গঙ্গা সৃষ্টি হয়।"),
  pyq("SSC CHSL · 2022 · Shift 2", "কোন নদী 'দক্ষিণ গঙ্গা' বা 'বৃদ্ধ গঙ্গা' নামে পরিচিত?", ["কৃষ্ণা", "কাবেরী", "গোদাবরী", "মহানদী"], 2, "গোদাবরী দীর্ঘতম উপদ্বীপীয় নদী (1,465 কিমি)।"),
  pyq("SSC CGL · 2022 · Shift 1", "ভারতের বৃহত্তম মিষ্টি জলের হ্রদ কোনটি?", ["লোকটাক", "উলার", "ডাল", "কোলেরু"], 1, "জম্মু ও কাশ্মীরের উলার হ্রদ (ঝিলাম নদ)।"),
  pyq("IB ACIO · 2021 · Shift 1", "সিন্ধু জলচুক্তি (1960) অনুযায়ী কোন নদীগুলোর অধিকার ভারত পেয়েছে?", ["সিন্ধু, ঝিলাম, চেনাব", "বিপাশা, রবি, শতদ্রু", "ঝিলাম, রবি, শতদ্রু", "সিন্ধু, বিপাশা, চেনাব"], 1, "পূর্বদিকের নদী — বিপাশা, রবি ও শতদ্রু ভারতের।"),
  pyq("SSC MTS · 2023 · Shift 2", "ভারতের দীর্ঘতম জাতীয় জলপথ কোনটি?", ["NW-2", "NW-3", "NW-1 (গঙ্গা)", "NW-4"], 2, "গঙ্গার ওপর হলদিয়া–প্রয়াগরাজ (1,620 কিমি)।"),
  pyq("RRB Group D · 2022 · Shift 2", "উপদ্বীপীয় ভারতের একমাত্র নিত্যবহ নদী কোনটি?", ["গোদাবরী", "কৃষ্ণা", "কাবেরী", "মহানদী"], 2, "কাবেরী দ.–প. ও উ.–পূ. উভয় মৌসুমি বায়ুর জল পায়।"),
  pyq("SSC CPO · 2022 · Shift 1", "কোন নদীকে 'বিহারের দুঃখ' বলা হয়?", ["ঘর্ঘরা", "গণ্ডক", "কোশী", "শোন"], 2, "গতিপথ পরিবর্তনের জন্য কোশী নদীকে 'বিহারের দুঃখ' বলে।"),
  pyq("SSC CGL · 2021 · Shift 3", "ভারতের উচ্চতম বাঁধ ও বৃহত্তম জলবিদ্যুৎ প্রকল্প কোনটি?", ["ভাকরা-নাঙ্গাল", "হিরাকুদ", "তেহরি বাঁধ", "সর্দার সরোবর"], 2, "উত্তরাখণ্ডের ভাগীরথী নদীর ওপর তেহরি বাঁধ (2,400 MW)।"),
  pyq("SSC CHSL · 2023 · Shift 1", "এশিয়ার বৃহত্তম খিলান বাঁধ ইদুক্কি কোন নদীর ওপর?", ["পাম্বা", "পেরিয়ার", "শারাবতী", "কাবেরী"], 1, "কেরালার পেরিয়ার নদীর ওপর ইদুক্কি বাঁধ (780 MW)।"),
  pyq("RRB NTPC · 2021 · Shift 1", "কারিকাল চোল নির্মিত বিশ্বের প্রাচীনতম সচল বাঁধ কোনটি?", ["মেট্টুর", "কাল্লানাই (গ্র্যান্ড আনিকাট)", "ডলেশ্বরম", "KRS"], 1, "তামিলনাড়ুর কাবেরী নদীর ওপর কাল্লানাই বাঁধ।"),
  pyq("SSC CGL · 2023 · Shift 2", "ভারতে অধ্যারোপিত (superimposed) জলনিকাশির উদাহরণ কোনটি?", ["সিন্ধু", "ব্রহ্মপুত্র", "সুবর্ণরেখা", "গঙ্গা"], 2, "সুবর্ণরেখা অধ্যারোপিত; সিন্ধু ও ব্রহ্মপুত্র পূর্ববর্তী (antecedent)।"),
  pyq("SSC GD · 2023 · Shift 1", "জোগ জলপ্রপাত (253 মি) কোন নদীর ওপর অবস্থিত?", ["নেত্রবতী", "শারাবতী", "কালীনদী", "মান্ডবী"], 1, "কর্ণাটকের শারাবতী নদীর ওপর জোগ জলপ্রপাত।"),
  prac("ভারতের মোট জলনিকাশির কত শতাংশ বঙ্গোপসাগরে পড়ে?", ["55%", "65%", "77%", "85%"], 2, "77% বঙ্গোপসাগরে ও 23% আরব সাগরে।"),
  prac("এশিয়ার বৃহত্তম অশ্বক্ষুরাকৃতি হ্রদ কানওয়ার তাল কোন নদী তৈরি করেছে?", ["কোশী", "গণ্ডক", "বুড়িগণ্ডক", "মহানন্দা"], 2, "বিহারে বুড়িগণ্ডক নদী কানওয়ার তাল তৈরি করেছে।"),
  prac("আয়তনের দিক থেকে ভারতের বৃহত্তম জলাধার কোন বাঁধে?", ["নাগার্জুন সাগর", "ইন্দিরা সাগর", "শ্রীশৈলম", "রিহান্দ"], 1, "নর্মদা নদীর ইন্দিরা সাগর বাঁধ (MP)।"),
  prac("'ভারতের গ্র্যান্ড ক্যানিয়ন' গান্ডিকোটা কোন নদীর তীরে?", ["তুঙ্গভদ্রা", "পেনেরু (পেন্নার)", "ভীমা", "কৃষ্ণা"], 1, "অন্ধ্রপ্রদেশের পেন্নার নদীর তীরে গান্ডিকোটা।"),
  prac("কোন নদী ভারত–বাংলাদেশ সীমান্তে সুরমা ও কুশিয়ারায় বিভক্ত হয়েছে?", ["তিস্তা", "বরাক", "লোহিত", "মানস"], 1, "মণিপুর পাহাড় থেকে উৎপন্ন বরাক নদী।"),
];

export const INDGEO_CH3 = {
  id: "ch-indgeo-03",
  moduleId: "mod-indian-geography",
  slug: "indian-river-system",
  chapterNumber: 3,
  sortOrder: 30,
  readTimeMinutes: 30,
  title: "Indian River System",
  summary:
    "India's river system is one of the richest in the world. Rivers are classified into two broad systems: the Himalayan Rivers (young, perennial, large catchment) and the Peninsular Rivers (ancient, mostly seasonal, smaller catchment). They are the lifelines of Indian agriculture, industry, and civilization.",
  contentHtml: CH3_EN_HTML,
  keyTakeaways: CH3_EN_TAKEAWAYS,
  quiz: CH3_QUIZ_EN,
  bnContent: {
    title: "ভারতের নদ-নদী ব্যবস্থা",
    summary:
      "ভারতের নদী ব্যবস্থা বিশ্বের অন্যতম সমৃদ্ধ। হিমালয়ান নদী (তরুণ, নিত্যবহ, বৃহৎ অববাহিকা) এবং উপদ্বীপীয় নদী (প্রাচীন, মূলত মৌসুমি, ক্ষুদ্র অববাহিকা) — এই দুটি প্রধান শ্রেণিতে ভারতের নদ-নদী বিভক্ত।",
    contentHtml: CH3_BN_HTML,
    keyTakeaways: CH3_BN_TAKEAWAYS,
    quiz: CH3_QUIZ_BN,
  },
};

// ===========================================================================
// CHAPTER 4 — Indian Climate System (PDF p. 60–72, sections 4.1–4.6) — FULL EN + BN
// ===========================================================================

const CH4_EN_HTML = `<div class="hand-sheet">
  <div class="hand-sticky">
    <span class="hand-sticky-title">REMEMBER · Climate — Basic Overview</span>
    <ul class="hand-list hand-arrow">
      <li><strong>Classification:</strong> Monsoon type (<strong>Am / Aw</strong> under K&ouml;ppen&apos;s system)</li>
      <li><strong>75%</strong> of India&apos;s annual rainfall occurs during the <strong>SW Monsoon (June–September)</strong></li>
      <li>&ldquo;Monsoon&rdquo; comes from Arabic <strong>&lsquo;Mausim&rsquo;</strong> meaning season — refers to seasonal reversal of winds</li>
    </ul>
  </div>

  <h2 class="hand-sec">4.1 Factors Affecting Indian Climate</h2>
  <table class="hand-table">
    <thead><tr><th>Factor</th><th>Role / Effect</th></tr></thead>
    <tbody>
      <tr><td><strong>Latitude</strong></td><td>India lies 6°N–37°N (tropical zone); high solar radiation; temperature decreases northward</td></tr>
      <tr><td><strong>Himalayas</strong></td><td>Block cold Central Asian winds; trap monsoon winds (without them, most of India would be a cold desert)</td></tr>
      <tr><td><strong>Pressure &amp; Wind Systems</strong></td><td>Summer low pressure draws moisture-laden SW winds; winter high pressure brings dry NE winds; Sub-Tropical Westerly Jet Stream brings Western Disturbances</td></tr>
      <tr><td><strong>Ocean Currents</strong></td><td>Warm Indian Ocean Equatorial Current &rarr; warm, humid coastal conditions</td></tr>
      <tr><td><strong>Distance from Sea (Continentality)</strong></td><td>Coasts = moderate; interior = extreme (hotter summers, colder winters)</td></tr>
      <tr><td><strong>Relief Features</strong></td><td>Western Ghats: heavy orographic rain (W), rain shadow (E); Himalayas: cold alpine climate in north</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">4.2 Seasons of India</h2>
  <p>India has four distinct seasons recognized in Indian meteorology:</p>
  ${fig("/learn/indian-geography/ch4-monsoon-rainfall-map.jpg", "Indian Monsoon Branches and Annual Rainfall Distribution", "Fig 4.1 · South-West Monsoon branches (Arabian Sea & Bay of Bengal), NE / Retreating Monsoon (Oct–Dec), and annual rainfall distribution zones.")}

  <h3 class="hand-sub">SEASON 1 — Winter (Mid-November to February)</h3>
  <table class="hand-table">
    <thead><tr><th>Feature</th><th>Details</th></tr></thead>
    <tbody>
      <tr><td><strong>Wind System</strong></td><td>NE Trade Winds prevail — offshore (land to sea); cold and dry</td></tr>
      <tr><td><strong>Temperature</strong></td><td>Cold across India; frost in northern plains; frequent cold waves</td></tr>
      <tr><td><strong>Precipitation</strong></td><td><strong>Western Disturbances</strong> bring winter rainfall (<strong>Mahawat / Mewat</strong>) to Punjab, Haryana, UP, Delhi; snowfall in Himalayas</td></tr>
      <tr><td><strong>Fog &amp; Smog</strong></td><td>Common in Indo-Gangetic Plain; temperature inversion &rarr; Pollution Domes over cities</td></tr>
      <tr><td><strong>Cyclone Activity</strong></td><td>Least cyclone activity — ITCZ shifts away from India</td></tr>
      <tr><td><strong>Crop Importance</strong></td><td>Critical for <strong>Rabi crops</strong>: wheat, mustard, barley</td></tr>
    </tbody>
  </table>
  <div class="hand-sticky">
    <span class="hand-sticky-title">REMEMBER · Western Disturbances (WD)</span>
    Extratropical storms originating in the <strong>Mediterranean Sea</strong>, carried eastward by the <strong>Sub-Tropical Westerly Jet Stream</strong>. Hit Himalayas &rarr; precipitation over Punjab, Haryana, UP, Delhi, HP, J&amp;K, Uttarakhand; snowfall feeds Ganga &amp; Indus; can cause hailstorms. Increasingly seen in summers too due to climate change.
  </div>

  <h3 class="hand-sub">SEASON 2 — Summer (March to Mid-June)</h3>
  <table class="hand-table">
    <thead><tr><th>Feature</th><th>Details</th></tr></thead>
    <tbody>
      <tr><td><strong>Sun &amp; ITCZ</strong></td><td>Shifts northward (~25°N over India)</td></tr>
      <tr><td><strong>Temperature</strong></td><td>Sharp rise; extreme heat in North India; only <strong>1%</strong> of annual rainfall</td></tr>
      <tr><td><strong>Heat Waves</strong></td><td>Common in Rajasthan, UP, Bihar, Odisha, Telangana, AP</td></tr>
      <tr><td><strong>Loo Winds</strong></td><td>Hot, dry, dust-laden winds from W/NW across North India (UP, Bihar, Rajasthan)</td></tr>
      <tr><td><strong>Dust Storms</strong></td><td><strong>Aandhi</strong> — Rajasthan and adjoining states</td></tr>
      <tr><td><strong>Cyclones</strong></td><td>High cyclone activity in this season</td></tr>
    </tbody>
  </table>
  <table class="hand-table">
    <thead><tr><th>Pre-Monsoon Local Storm</th><th>Region</th><th>Benefit</th></tr></thead>
    <tbody>
      <tr><td><strong>Norwester / Kaal Baisakhi</strong></td><td>West Bengal, Bihar, Jharkhand, Odisha</td><td>Rice, tea, jute crops; violent evening/night thunderstorms</td></tr>
      <tr><td><strong>Bardoli Chheerha / Bordoisila / Tea Showers</strong></td><td>Assam</td><td>Tea plantations</td></tr>
      <tr><td><strong>Mango Showers</strong></td><td>Karnataka and Kerala</td><td>Ripening of mangoes</td></tr>
      <tr><td><strong>Coffee / Cherry Blossom Showers</strong></td><td>Karnataka and Kerala</td><td>Flowering of coffee plants</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">SEASON 3 — Southwest (Advancing) Monsoon (June to September)</h3>
  <p>The most important season — accounts for <strong>75% of India&apos;s annual rainfall</strong>. Onset at <strong>Kerala coast ~1 June</strong>.</p>
  <table class="hand-table">
    <thead><tr><th>Monsoon Formation Factor</th><th>Explanation</th></tr></thead>
    <tbody>
      <tr><td><strong>Differential Heating</strong></td><td>Land heats faster &rarr; low pressure over India draws moisture-laden ocean winds</td></tr>
      <tr><td><strong>Shift of ITCZ</strong></td><td>Moves north (~25°N) over India during summer</td></tr>
      <tr><td><strong>Sub-Tropical Westerly Jet Stream (STWJS)</strong></td><td>Shifts north of Himalayas in summer, allowing monsoon entry</td></tr>
      <tr><td><strong>Tibetan Plateau &amp; Tropical Easterly Jet (TEJ)</strong></td><td>Elevated heat source strengthens TEJ &rarr; stronger monsoon</td></tr>
      <tr><td><strong>Somali Jet Stream</strong></td><td>Low-level SW jet transporting moisture from Arabian Sea</td></tr>
      <tr><td><strong>ENSO — El Ni&ntilde;o</strong></td><td>Warm eastern Pacific &rarr; weaker SW monsoon &rarr; droughts</td></tr>
      <tr><td><strong>ENSO — La Ni&ntilde;a</strong></td><td>Cool eastern Pacific &rarr; stronger SW monsoon &rarr; floods</td></tr>
      <tr><td><strong>IOD — Positive</strong></td><td>Western Indian Ocean warmer &rarr; stronger Indian monsoon</td></tr>
      <tr><td><strong>IOD — Negative</strong></td><td>Eastern Indian Ocean warmer &rarr; weaker/suppressed monsoon</td></tr>
      <tr><td><strong>Madden-Julian Oscillation (MJO)</strong></td><td>Every 30–60 days; active = enhanced, inactive = reduced monsoon</td></tr>
    </tbody>
  </table>
  <table class="hand-table">
    <thead><tr><th>Arabian Sea Branch (Stronger)</th><th>Bay of Bengal Branch</th></tr></thead>
    <tbody>
      <tr><td>More powerful / moisture-rich</td><td>Blocked by Arakan Mountains (Myanmar) &rarr; turns NW</td></tr>
      <tr><td>Sub-branches: Malabar, Konkan, Kathiawar</td><td>Sub-branches: Utkal (Odisha &rarr; Ganga plains), NE Branch (Assam/NE first)</td></tr>
      <tr><td>Brings most western coast rainfall</td><td>Both branches meet around Agra &amp; Ferozepur</td></tr>
      <tr><td>Tamil Nadu lies in <strong>rain shadow</strong> of Western Ghats</td><td>NE branch enters India first (Assam &amp; NE India)</td></tr>
    </tbody>
  </table>
  <div class="hand-sticky">
    <span class="hand-sticky-title">REMEMBER · Cloudbursts</span>
    <strong>Definition:</strong> Rainfall of <strong>10 cm or more within 1 hour</strong> at a particular location. Caused by rapid upward movement of moist air &rarr; condensation &rarr; sudden release. Common in Himalayas &amp; Western Ghats during monsoon (increasing with climate change).
  </div>

  <h3 class="hand-sub">SEASON 4 — Retreating / Northeast Monsoon (October to Mid-November)</h3>
  <ul class="hand-list hand-check">
    <li>ITCZ shifts southward; SW monsoon retreats from NW India (Rajasthan) in September.</li>
    <li><strong>October Heat:</strong> High temperature + high humidity after monsoon retreat due to residual moisture and reduced cloud cover.</li>
    <li>NE Trade Winds cross Bay of Bengal &rarr; pick up moisture &rarr; rain to coastal AP &amp; Tamil Nadu (<strong>TN&apos;s PRIMARY rain season, Oct–Dec</strong>).</li>
    <li><strong>Cyclone Season:</strong> Most severe post-monsoon cyclones in Bay of Bengal (Oct–Nov).</li>
    <li><strong>NE Monsoon &amp; ENSO:</strong> El Ni&ntilde;o &rarr; weaker SW, <strong>stronger NE monsoon</strong>. La Ni&ntilde;a &rarr; weaker NE, <strong>stronger SW monsoon</strong>.</li>
  </ul>

  <h2 class="hand-sec">4.3 Cyclones in India</h2>
  <ul class="hand-list hand-arrow">
    <li>Peak periods: Pre-monsoon (May–June) &amp; Post-monsoon (Oct–Nov). Average 5–6 cyclones/year in North Indian Ocean (2–3 severe).</li>
    <li><strong>Bay of Bengal : Arabian Sea ratio = 4:1</strong> (larger warm water, lower wind shear, more moisture). Most prone: <strong>Odisha &amp; Andhra Pradesh</strong>.</li>
  </ul>
  <table class="hand-table">
    <thead><tr><th>Alert Level</th><th>Colour</th><th>Time Before Landfall</th><th>Action / Details</th></tr></thead>
    <tbody>
      <tr><td><strong>Pre-Cyclone Watch</strong></td><td>No colour</td><td>72 hours</td><td>Early warning of disturbance in North Indian Ocean</td></tr>
      <tr><td><strong>Cyclone Alert</strong></td><td><strong>Yellow</strong></td><td>48 hours</td><td>Location, intensity, track; advisory to fishermen</td></tr>
      <tr><td><strong>Cyclone Warning</strong></td><td><strong>Orange</strong></td><td>24 hours</td><td>Landfall point forecast; evacuation begins</td></tr>
      <tr><td><strong>Post Landfall Outlook</strong></td><td><strong>Red</strong></td><td>12 hours</td><td>Direction after landfall &amp; interior impact</td></tr>
    </tbody>
  </table>
  <p><strong>Naming of Cyclones:</strong> Started <strong>September 2004</strong> (WMO/ESCAP Panel on Tropical Cyclones). <strong>13 Countries:</strong> Bangladesh, India, Iran, Pakistan, Oman, Maldives, Myanmar, Sri Lanka, Thailand, UAE, Yemen, Qatar, Saudi Arabia. <strong>RSMC New Delhi</strong> assigns names (retired once used; South China Sea entrants retain original name).</p>

  <h2 class="hand-sec">4.4 Rainfall Distribution in India</h2>
  <table class="hand-table">
    <thead><tr><th>Zone</th><th>Annual Rainfall</th><th>Key Regions</th></tr></thead>
    <tbody>
      <tr><td><strong>High Rainfall</strong></td><td>&gt;200 cm</td><td>Windward Western Ghats; NE India (Assam, Meghalaya — Mawsynram, Cherrapunji/Sohra)</td></tr>
      <tr><td><strong>Medium Rainfall</strong></td><td>100–200 cm</td><td>Eastern Ganga plains (Bihar, WB); Konkan &amp; Malabar; Odisha, CG, parts of MH, Karnataka</td></tr>
      <tr><td><strong>Low Rainfall</strong></td><td>50–100 cm</td><td>Upper Ganga plains; Deccan Plateau; Punjab, Haryana, W UP; E Rajasthan</td></tr>
      <tr><td><strong>Scanty / Very Low</strong></td><td>&lt;50 cm</td><td>Thar Desert (W Rajasthan); Ladakh (cold desert); Interior Deccan; TN coast (SW shadow)</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">4.5 ENSO, IOD &amp; Other Climate Phenomena</h2>
  <table class="hand-table">
    <thead><tr><th>El Ni&ntilde;o (Warm Eastern Pacific)</th><th>La Ni&ntilde;a (Cool Eastern Pacific)</th></tr></thead>
    <tbody>
      <tr><td>Trade winds weaken; warm water shifts east</td><td>Trade winds intensify; upwelling increases</td></tr>
      <tr><td>Weaker SW Monsoon &rarr; drought risk in India</td><td>Stronger SW Monsoon &rarr; flood risk in India</td></tr>
      <tr><td>Stronger NE Monsoon in India</td><td>Weaker NE Monsoon in India</td></tr>
      <tr><td>Droughts in India, Australia, SE Asia; heavy rain in Peru, California</td><td>Wetter India/Australia/SE Asia; droughts in Peru</td></tr>
    </tbody>
  </table>
  <div class="hand-sticky">
    <span class="hand-sticky-title">REMEMBER · Special ENSO Concepts</span>
    <strong>ELLA Years:</strong> Transitional neutral phases between El Ni&ntilde;o &amp; La Ni&ntilde;a; cause severe prolonged summer heat waves in NW &amp; central India.<br/>
    <strong>El Ni&ntilde;o Modoki (&ldquo;Central Pacific El Ni&ntilde;o&rdquo;):</strong> Japanese for &ldquo;similar but different&rdquo;; warming occurs in the <em>CENTRAL</em> Pacific with cooler waters on both sides.
  </div>
  <table class="hand-table">
    <thead><tr><th>Positive IOD</th><th>Negative IOD</th></tr></thead>
    <tbody>
      <tr><td>Western Indian Ocean (near E Africa) warmer</td><td>Eastern Indian Ocean (near Indonesia/Australia) warmer</td></tr>
      <tr><td>Eastern Indian Ocean cooler</td><td>Western Indian Ocean cooler</td></tr>
      <tr><td><strong>Enhanced Indian monsoon</strong></td><td><strong>Suppressed Indian monsoon (drought risk)</strong></td></tr>
      <tr><td>Droughts in Australia &amp; Indonesia</td><td>Wetter Australia &amp; Indonesia</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">4.6 Urban Climate Phenomena</h2>
  <ul class="hand-list hand-check">
    <li><strong>Urban Heat Island (UHI) Effect:</strong> Cities warmer than surrounding rural areas (concrete/asphalt heat retention, less vegetation, AC/vehicle heat, &ldquo;heat canyons&rdquo;). Affected: Delhi, Mumbai, Chennai, Bengaluru.</li>
    <li><strong>Urban Flooding:</strong> Impervious surfaces + inadequate drainage + lake encroachment + extreme rain. Notable: <strong>Mumbai (July 2005 — 944 mm in 1 day)</strong>, Chennai (2015), Bengaluru (recurring).</li>
  </ul>

  <h3 class="hand-sub">&#9889; Quick MCQ Recall — Indian Climate System (p. 70–72)</h3>
  <table class="hand-table">
    <thead><tr><th>Fact / Question</th><th>Answer</th></tr></thead>
    <tbody>
      <tr><td>Monsoon word origin</td><td>Arabic &lsquo;Mausim&rsquo; (meaning season)</td></tr>
      <tr><td>% of rainfall from SW Monsoon</td><td>75%</td></tr>
      <tr><td>SW Monsoon onset</td><td>1st June at Kerala coast</td></tr>
      <tr><td>Monsoon retreat begins from</td><td>NW India (Rajasthan) in September</td></tr>
      <tr><td>Western Disturbances origin / carried by</td><td>Mediterranean Sea / Sub-Tropical Westerly Jet Stream</td></tr>
      <tr><td>Winter rainfall called / important for</td><td>Mahawat / Mewat · Rabi crops (wheat, mustard, barley)</td></tr>
      <tr><td>Loo winds blow in</td><td>UP, Bihar, Rajasthan (hot dry dusty winds)</td></tr>
      <tr><td>Kaal Baisakhi occurs in</td><td>WB, Bihar, Jharkhand, Odisha</td></tr>
      <tr><td>Mango Showers / Bordoisila</td><td>Karnataka &amp; Kerala / Assam (tea showers)</td></tr>
      <tr><td>Arabian Sea vs BoB cyclones ratio</td><td>1:4 (BoB has 4&times; more cyclones)</td></tr>
      <tr><td>Cyclone naming started / authority</td><td>September 2004 / RSMC New Delhi (13 countries)</td></tr>
      <tr><td>Watch / Alert / Warning / Post-landfall</td><td>72h (No colour) / 48h (Yellow) / 24h (Orange) / 12h (Red)</td></tr>
      <tr><td>Cloudburst definition</td><td>10 cm rain in 1 hour</td></tr>
      <tr><td>Most cyclone-prone states / season</td><td>Odisha &amp; AP / Retreating monsoon (Oct–Nov)</td></tr>
      <tr><td>El Ni&ntilde;o / La Ni&ntilde;a impact on SW Monsoon</td><td>Weaker (drought risk) / Stronger (flood risk)</td></tr>
      <tr><td>Positive / Negative IOD</td><td>Stronger / Weaker Indian monsoon</td></tr>
      <tr><td>Modoki means</td><td>&ldquo;Similar but different&rdquo; (Japanese)</td></tr>
      <tr><td>MJO recurs every</td><td>30–60 days</td></tr>
      <tr><td>ITCZ / TEJ full form</td><td>Inter-Tropical Convergence Zone / Tropical Easterly Jet Stream</td></tr>
      <tr><td>Somali Jet carries moisture from</td><td>Arabian Sea to India</td></tr>
      <tr><td>Wettest / 2nd wettest place in India</td><td>Mawsynram / Cherrapunji (Sohra), Meghalaya</td></tr>
      <tr><td>Tamil Nadu SW shadow / NE rain</td><td>Rain shadow of W Ghats / TN &amp; coastal AP (Oct–Dec)</td></tr>
      <tr><td>October Heat</td><td>High temp + high humidity after monsoon retreat</td></tr>
      <tr><td>Driest region in India</td><td>Western Rajasthan (Thar) &amp; Ladakh</td></tr>
      <tr><td>ELLA years cause</td><td>Severe, prolonged summer heat waves in NW &amp; central India</td></tr>
    </tbody>
  </table>
</div>`;

const CH4_BN_HTML = `<div class="hand-sheet">
  <div class="hand-sticky">
    <span class="hand-sticky-title">মনে রাখুন · সংক্ষিপ্ত চিত্র</span>
    কোপেনের শ্রেণিবিভাগে ভারতের জলবায়ু ক্রান্তীয় মৌসুমি (<strong>Am/Aw</strong>) · বার্ষিক বৃষ্টির <strong>75%</strong> দক্ষিণ–পশ্চিম মৌসুমি বায়ু (জুন–সেপ্টেম্বর) থেকে · আরবি শব্দ <strong>&lsquo;Mausim&rsquo;</strong> অর্থ ঋতু।
  </div>

  <h2 class="hand-sec">4.1 ভারতের জলবায়ু নিয়ন্ত্রণকারী উপাদান</h2>
  <table class="hand-table">
    <thead><tr><th>উপাদান</th><th>প্রভাব</th></tr></thead>
    <tbody>
      <tr><td><strong>অক্ষাংশ (6°N–37°N)</strong></td><td>ক্রান্তীয় অবস্থান; উত্তরে তাপমাত্রা ক্রমে কমে</td></tr>
      <tr><td><strong>হিমালয়</strong></td><td>মধ্য এশিয়ার হিমশীতল বায়ু আটকায় ও মৌসুমি বৃষ্টি ঘটায়</td></tr>
      <tr><td><strong>চাপ ও বায়ুপ্রবাহ</strong></td><td>গ্রীষ্মে নিম্নচাপ (SW বায়ু), শীতে উচ্চচাপ (NE বায়ু); STWJS পশ্চিমী ঝঞ্ঝা আনে</td></tr>
      <tr><td><strong>সমুদ্রস্রোত ও দূরত্ব</strong></td><td>উপকূলে সমভাবাপন্ন ও অভ্যন্তরে চরমভাবাপন্ন জলবায়ু</td></tr>
      <tr><td><strong>ভূপ্রকৃতি</strong></td><td>পশ্চিমঘাটের প্রতিবাদ ঢালে প্রবল বৃষ্টি ও অনুবাদ ঢালে বৃষ্টিচ্ছায়</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">4.2 ভারতের ঋতুসমূহ</h2>
  ${fig("/learn/indian-geography/ch4-monsoon-rainfall-map.jpg", "মৌসুমি বায়ুর শাখা ও বৃষ্টিপাত বণ্টন", "চিত্র ৪.১ · দ.–প. মৌসুমি বায়ুর দুটি শাখা, উ.–পূ. মৌসুমি বায়ু এবং বার্ষিক বৃষ্টিপাত বণ্টন।")}
  <table class="hand-table">
    <thead><tr><th>ঋতু</th><th>সময়কাল</th><th>প্রধান বৈশিষ্ট্য ও স্থানীয় ঝড়</th></tr></thead>
    <tbody>
      <tr><td><strong>১. শীতকাল</strong></td><td>মধ্য-নভে–ফেব্রু</td><td>শুষ্ক NE আয়ন বায়ু; <strong>পশ্চিমী ঝঞ্ঝা</strong> (ভূমধ্যসাগর &rarr; STWJS) দ্বারা <strong>মহাওয়াট/মেওয়াট</strong> বৃষ্টি — রবি শস্যের (গম, সরিষা, যব) জন্য অপরিহার্য</td></tr>
      <tr><td><strong>২. গ্রীষ্মকাল</strong></td><td>মার্চ–মধ্য-জুন</td><td>মাত্র 1% বৃষ্টি; <strong>লু</strong> (UP, বিহার, রাজস্থান), <strong>আঁধি</strong> (ধূলিঝড়); <strong>কালবৈশাখী</strong> (WB, বিহার, ওড়িশা), <strong>বরদোইছিলা/চা বৃষ্টি</strong> (আসাম), <strong>আম্রবৃষ্টি ও কফি বৃষ্টি</strong> (KA, KL)</td></tr>
      <tr><td><strong>৩. SW মৌসুমি</strong></td><td>জুন–সেপ্টে</td><td>কেরালায় আগমন <strong>~1 জুন</strong>; 75% বৃষ্টি; <strong>আরব সাগর শাখা</strong> (মালাবার, কোঙ্কন, কাথিয়াওয়াড়) ও <strong>বঙ্গোপসাগর শাখা</strong> (উৎকল, উ.–পূ. শাখা; আগ্রা/ফিরোজপুরে মিলন)। <strong>মেঘভাঙা বৃষ্টি:</strong> 1 ঘণ্টায় &ge;10 সেমি</td></tr>
      <tr><td><strong>৪. প্রত্যাগমনকারী / NE</strong></td><td>অক্টো–মধ্য-নভে</td><td><strong>অক্টোবর হিট</strong>; <strong>তামিলনাড়ুর প্রধান বর্ষা (অক্টো–ডিসে)</strong>; বঙ্গোপসাগরে ভয়াবহ ঘূর্ণিঝড়</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">4.3 ভারতে ঘূর্ণিঝড়</h2>
  <p>বঙ্গোপসাগর : আরব সাগর ঘূর্ণিঝড় অনুপাত = <strong>4:1</strong>। সর্বাধিক ঝুঁকিপূর্ণ: ওড়িশা ও অন্ধ্রপ্রদেশ।</p>
  <table class="hand-table">
    <thead><tr><th>সতর্কতা স্তর</th><th>রঙ</th><th>আগাম সময়</th><th>ব্যবস্থা</th></tr></thead>
    <tbody>
      <tr><td><strong>প্রাক-ঘূর্ণিঝড় পর্যবেক্ষণ</strong></td><td>রঙহীন</td><td>72 ঘণ্টা</td><td>প্রাথমিক সতর্কতা</td></tr>
      <tr><td><strong>ঘূর্ণিঝড় সতর্কতা (Alert)</strong></td><td>হলুদ</td><td>48 ঘণ্টা</td><td>মৎস্যজীবী ও জনসাধারণকে পরামর্শ</td></tr>
      <tr><td><strong>ঘূর্ণিঝড় হুঁশিয়ারি (Warning)</strong></td><td>কমলা</td><td>24 ঘণ্টা</td><td>ল্যান্ডফল পূর্বাভাস ও সরিয়ে নেওয়া</td></tr>
      <tr><td><strong>ল্যান্ডফল-পরবর্তী পূর্বাভাস</strong></td><td>লাল</td><td>12 ঘণ্টা</td><td>অভ্যন্তরীণ প্রভাবের সতর্কতা</td></tr>
    </tbody>
  </table>
  <p><strong>নামকরণ:</strong> <strong>সেপ্টেম্বর 2004</strong> থেকে শুরু (WMO/ESCAP); <strong>13টি দেশ</strong>; <strong>RSMC নয়াদিল্লি</strong> নাম নির্ধারণ করে।</p>

  <h2 class="hand-sec">4.4 ভারতের বৃষ্টিপাত বণ্টন</h2>
  <table class="hand-table">
    <thead><tr><th>অঞ্চল</th><th>বার্ষিক বৃষ্টি</th><th>প্রধান এলাকা</th></tr></thead>
    <tbody>
      <tr><td><strong>অধিক</strong></td><td>&gt;200 সেমি</td><td>পশ্চিমঘাটের প্রতিবাদ ঢাল, মেঘালয় (মৌসিনরাম, চেরাপুঞ্জি), আসাম</td></tr>
      <tr><td><strong>মাঝারি</strong></td><td>100–200 সেমি</td><td>পূর্ব গঙ্গা সমভূমি, কোঙ্কন, মালাবার, ওড়িশা, ছত্তিশগড়</td></tr>
      <tr><td><strong>স্বল্প</strong></td><td>50–100 সেমি</td><td>উচ্চ গঙ্গা সমভূমি, দাক্ষিণাত্য, পাঞ্জাব, হরিয়ানা, পূ. রাজস্থান</td></tr>
      <tr><td><strong>অতি স্বল্প</strong></td><td>&lt;50 সেমি</td><td>থর মরুভূমি, লাদাখ, অভ্যন্তরীণ দাক্ষিণাত্য, তামিলনাড়ু উপকূল (SW ছায়া)</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">4.5 ENSO, IOD ও অন্যান্য জলবায়ু ঘটনা</h2>
  <table class="hand-table">
    <thead><tr><th>ঘটনা</th><th>ভারতের মৌসুমি বায়ুতে প্রভাব</th></tr></thead>
    <tbody>
      <tr><td><strong>এল নিনো (উষ্ণ পূর্ব প্রশান্ত)</strong></td><td>দুর্বল SW মৌসুমি (খরা ঝুঁকি), শক্তিশালী NE মৌসুমি</td></tr>
      <tr><td><strong>লা নিনা (শীতল পূর্ব প্রশান্ত)</strong></td><td>শক্তিশালী SW মৌসুমি (বন্যা ঝুঁকি), দুর্বল NE মৌসুমি</td></tr>
      <tr><td><strong>ELLA বছর (ক্রান্তিকালীন)</strong></td><td>উ.–প. ও মধ্য ভারতে তীব্র দীর্ঘস্থায়ী তাপপ্রবাহ</td></tr>
      <tr><td><strong>এল নিনো মোডোকি</strong></td><td><em>মধ্য</em> প্রশান্ত মহাসাগরে উষ্ণায়ন (&ldquo;সদৃশ কিন্তু ভিন্ন&rdquo;)</td></tr>
      <tr><td><strong>ধনাত্মক / ঋণাত্মক IOD</strong></td><td>পশ্চিম ভারত মহাসাগর উষ্ণ = শক্তিশালী মৌসুমি / পূর্ব উষ্ণ = দুর্বল মৌসুমি</td></tr>
      <tr><td><strong>MJO (প্রতি 30–60 দিনে)</strong></td><td>সক্রিয় দশায় বৃষ্টি বাড়ে, নিষ্ক্রিয় দশায় কমে</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">4.6 নগর জলবায়ু ঘটনা</h2>
  <ul class="hand-list hand-arrow">
    <li><strong>আরবান হিট আইল্যান্ড (UHI):</strong> কংক্রিট, কম সবুজ ও AC তাপের ফলে শহর পার্শ্ববর্তী গ্রাম অপেক্ষা উষ্ণ (দিল্লি, মুম্বাই, চেন্নাই, বেঙ্গালুরু)।</li>
    <li><strong>নগর বন্যা:</strong> অপ্রবেশ্য পৃষ্ঠ ও দুর্বল নিকাশি। উদাহরণ: <strong>মুম্বাই বন্যা (জুলাই 2005 — একদিনে 944 মিমি)</strong>, চেন্নাই (2015), বেঙ্গালুরু।</li>
  </ul>

  <h3 class="hand-sub">&#9889; দ্রুত MCQ পুনরাবৃত্তি (p. 70–72)</h3>
  <table class="hand-table">
    <thead><tr><th>তথ্য</th><th>উত্তর</th></tr></thead>
    <tbody>
      <tr><td>SW মৌসুমি বৃষ্টি / আগমন</td><td>75% / ~1 জুন, কেরালা উপকূল</td></tr>
      <tr><td>পশ্চিমী ঝঞ্ঝার উৎস / বাহক</td><td>ভূমধ্যসাগর / STWJS</td></tr>
      <tr><td>মেঘভাঙা বৃষ্টি / ঘূর্ণিঝড় অনুপাত</td><td>1 ঘণ্টায় 10 সেমি / বঙ্গোপসাগর:আরব সাগর = 4:1</td></tr>
      <tr><td>সর্বাধিক ও ২য় আর্দ্রতম স্থান</td><td>মৌসিনরাম / চেরাপুঞ্জি (সোহরা), মেঘালয়</td></tr>
      <tr><td>হলুদ / কমলা / লাল সতর্কতা</td><td>48 ঘণ্টা / 24 ঘণ্টা / 12 ঘণ্টা আগে</td></tr>
    </tbody>
  </table>
</div>`;

const CH4_EN_TAKEAWAYS = [
  "India's climate = tropical monsoon type (Köppen Am/Aw).",
  "SW monsoon gives ~75% of annual rain; onset at Kerala ~1 June.",
  "Two branches: Arabian Sea branch and Bay of Bengal branch.",
  "Mawsynram / Cherrapunji = wettest places; Tamil Nadu coast gets winter (NE monsoon) rain.",
  "Mango showers (Kerala/Karnataka), Kalbaisakhi (Bengal), Loo (North India).",
  "El Niño weakens the monsoon; positive IOD strengthens it.",
];

const CH4_BN_TAKEAWAYS = [
  "ভারতের জলবায়ু = ক্রান্তীয় মৌসুমি (কোপেন Am/Aw)।",
  "দক্ষিণ–পশ্চিম মৌসুমি বায়ু ~75% বার্ষিক বৃষ্টি দেয়; কেরালায় আগমন ~1 জুন।",
  "দুটি শাখা: আরব সাগর শাখা ও বঙ্গোপসাগর শাখা।",
  "মৌসিনরাম/চেরাপুঞ্জি = আর্দ্রতম স্থান; তামিলনাড়ু উপকূলে শীতকালে (NE মৌসুমি) বৃষ্টি হয়।",
  "আম্রবৃষ্টি (কেরালা/কর্ণাটক), কালবৈশাখী (বাংলা), লু (উত্তর ভারত)।",
  "এল নিনো মৌসুমি দুর্বল করে; ধনাত্মক IOD শক্তিশালী করে।",
];

const CH4_QUIZ_EN = [
  pyq("SSC CGL · 2023 · Shift 1", "Under Köppen's classification, India's climate is primarily classified as:", ["BWh", "Am / Aw", "Cfa", "Dfc"], 1, "Tropical monsoon / savanna type (Am/Aw)."),
  pyq("RRB NTPC · 2021 · Shift 2", "What percentage of India's annual rainfall occurs during the SW Monsoon (June–September)?", ["50%", "60%", "75%", "90%"], 2, "~75% of India's annual rainfall comes from the SW Monsoon."),
  pyq("SSC CHSL · 2022 · Shift 1", "Western Disturbances originate over which sea?", ["Arabian Sea", "Red Sea", "Mediterranean Sea", "Caspian Sea"], 2, "Extratropical storms originating in the Mediterranean Sea carried by STWJS."),
  pyq("SSC CGL · 2022 · Shift 3", "Which colour-coded cyclone warning is issued 48 hours before landfall by IMD?", ["Red", "Orange", "Yellow", "No colour"], 2, "Watch (no colour) = 72h; Alert (Yellow) = 48h; Warning (Orange) = 24h; Post-landfall (Red) = 12h."),
  pyq("IB ACIO · 2021 · Shift 2", "What is the ratio of cyclones in the Bay of Bengal compared to the Arabian Sea?", ["1:1", "2:1", "4:1", "1:4"], 2, "Bay of Bengal experiences ~4 times more cyclones than the Arabian Sea (4:1)."),
  pyq("SSC MTS · 2023 · Shift 1", "According to IMD, what defines a 'cloudburst'?", ["5 cm in 1 hour", "10 cm or more in 1 hour", "20 cm in 6 hours", "50 cm in 24 hours"], 1, "10 cm or more of rainfall within 1 hour at a specific location."),
  pyq("RRB Group D · 2022 · Shift 1", "Which pre-monsoon shower in Assam benefits tea plantations?", ["Mango Showers", "Bardoli Chheerha (Bordoisila)", "Kaal Baisakhi", "Loo"], 1, "Bordoisila / Bardoli Chheerha / Tea Showers benefit Assam tea gardens."),
  pyq("SSC CPO · 2022 · Shift 2", "Which phenomenon is characterized by warming in the CENTRAL Pacific Ocean?", ["La Niña", "El Niño Modoki", "Positive IOD", "MJO"], 1, "'Modoki' (Japanese: similar but different) warms the Central Pacific."),
  pyq("SSC CGL · 2021 · Shift 2", "How many countries are part of the WMO/ESCAP panel for naming cyclones in the North Indian Ocean?", ["8", "10", "13", "15"], 2, "13 member countries; naming started in September 2004 via RSMC New Delhi."),
  pyq("SSC CHSL · 2023 · Shift 2", "Tamil Nadu receives most of its rainfall from which wind system?", ["SW Monsoon", "NE (Retreating) Monsoon", "Western Disturbances", "Loo"], 1, "Tamil Nadu lies in the rain shadow of Western Ghats during SW Monsoon and gets primary rain Oct–Dec from NE Monsoon."),
  pyq("RRB NTPC · 2021 · Shift 1", "What is the effect of a Positive Indian Ocean Dipole (IOD) on the Indian SW Monsoon?", ["Weakens it", "Strengthens it", "No effect", "Reverses it"], 1, "Positive IOD (warmer western Indian Ocean) enhances the Indian monsoon."),
  pyq("SSC CGL · 2024 · Shift 1", "The winter rainfall caused by Western Disturbances in North India is locally called:", ["Aandhi", "Mahawat / Mewat", "Bhur", "Kal Baisakhi"], 1, "Mahawat / Mewat rainfall is vital for Rabi crops (wheat, mustard, barley)."),
  pyq("SSC GD · 2023 · Shift 2", "The hot, dry, dust-laden winds blowing across UP, Bihar, and Rajasthan in summer are called:", ["Mistral", "Loo", "Chinook", "Foehn"], 1, "Loo winds blow from W/NW across North India during summer."),
  prac("How often does the Madden-Julian Oscillation (MJO) recur?", ["7–10 days", "15–20 days", "30–60 days", "90–120 days"], 2, "Active MJO phase recurs every 30–60 days and enhances monsoon rain."),
  prac("Where do the Arabian Sea and Bay of Bengal branches of the SW Monsoon roughly meet?", ["Mumbai & Pune", "Agra & Ferozepur", "Kolkata & Patna", "Jaipur & Jodhpur"], 1, "Both branches converge roughly around Agra and Ferozepur."),
  prac("Which historical urban flood recorded 944 mm of rain in a single day?", ["Chennai 2015", "Mumbai July 2005", "Bengaluru 2022", "Kolkata 2008"], 1, "Mumbai recorded 944 mm in a single day during July 2005."),
  prac("ELLA years (neutral ENSO transition) are associated with:", ["Early monsoon onset", "Severe prolonged summer heat waves", "Heavy winter snow only", "No cyclones"], 1, "ELLA years cause severe prolonged summer heat waves in NW and central India."),
  prac("During an El Niño year, how does the Northeast (NE) Monsoon generally behave?", ["Weakens", "Strengthens", "Stops completely", "Shifts to Kerala"], 1, "El Niño weakens the SW Monsoon while strengthening the NE Monsoon."),
];

const CH4_QUIZ_BN = [
  pyq("SSC CGL · 2023 · Shift 1", "কোপেনের শ্রেণিবিভাগে ভারতের জলবায়ু মূলত কোন ধরনের?", ["BWh", "Am / Aw", "Cfa", "Dfc"], 1, "ক্রান্তীয় মৌসুমি / সাভানা (Am/Aw)।"),
  pyq("RRB NTPC · 2021 · Shift 2", "দক্ষিণ–পশ্চিম মৌসুমি বায়ু ভারতের বার্ষিক বৃষ্টির কত শতাংশ দেয়?", ["50%", "60%", "75%", "90%"], 2, "প্রায় 75% বৃষ্টি জুন–সেপ্টেম্বরে হয়।"),
  pyq("SSC CHSL · 2022 · Shift 1", "পশ্চিমী ঝঞ্ঝা (Western Disturbances) কোন সাগর থেকে উৎপন্ন হয়?", ["আরব সাগর", "লোহিত সাগর", "ভূমধ্যসাগর", "কাস্পিয়ান সাগর"], 2, "ভূমধ্যসাগরীয় ঝড় যা STWJS দ্বারা ভারতে আসে।"),
  pyq("SSC CGL · 2022 · Shift 3", "ঘূর্ণিঝড় আঘাত হানার 48 ঘণ্টা আগে IMD কোন রঙের সতর্কতা জারি করে?", ["লাল", "কমলা", "হলুদ", "রঙহীন"], 2, "72 ঘ: রঙহীন, 48 ঘ: হলুদ, 24 ঘ: কমলা, 12 ঘ: লাল।"),
  pyq("IB ACIO · 2021 · Shift 2", "বঙ্গোপসাগর ও আরব সাগরের ঘূর্ণিঝড়ের অনুপাত কত?", ["1:1", "2:1", "4:1", "1:4"], 2, "বঙ্গোপসাগরে 4 গুণ বেশি ঘূর্ণিঝড় হয় (4:1)।"),
  pyq("SSC MTS · 2023 · Shift 1", "IMD অনুযায়ী 'মেঘভাঙা বৃষ্টি' (Cloudburst) কী?", ["1 ঘণ্টায় 5 সেমি", "1 ঘণ্টায় 10 সেমি বা তার বেশি", "6 ঘণ্টায় 20 সেমি", "24 ঘণ্টায় 50 সেমি"], 1, "একই স্থানে 1 ঘণ্টায় 10 সেমি বা বেশি বৃষ্টিপাত।"),
  pyq("RRB Group D · 2022 · Shift 1", "আসামের চা বাগানের জন্য উপকারী প্রাক-মৌসুমি বৃষ্টি কোনটি?", ["আম্রবৃষ্টি", "বরদোইছিলা (চা বৃষ্টি)", "কালবৈশাখী", "লু"], 1, "বরদোইছিলা বা বরদোলি ছির্হা চা বাগানের জন্য উপকারী।"),
  pyq("SSC CPO · 2022 · Shift 2", "মধ্য প্রশান্ত মহাসাগর উষ্ণ হওয়ার ঘটনাকে কী বলে?", ["লা নিনা", "এল নিনো মোডোকি", "ধনাত্মক IOD", "MJO"], 1, "মোডোকি (জাপানি: সদৃশ কিন্তু ভিন্ন) মধ্য প্রশান্ত মহাসাগরকে উষ্ণ করে।"),
  pyq("SSC CGL · 2021 · Shift 2", "উত্তর ভারত মহাসাগরে ঘূর্ণিঝড়ের নামকরণ প্যানেলে কয়টি দেশ আছে?", ["8", "10", "13", "15"], 2, "13টি দেশ; সেপ্টেম্বর 2004 থেকে RSMC নয়াদিল্লি দ্বারা পরিচালিত।"),
  pyq("SSC CHSL · 2023 · Shift 2", "তামিলনাড়ু প্রধানত কোন বায়ু থেকে বৃষ্টিপাত পায়?", ["SW মৌসুমি", "NE (প্রত্যাগমনকারী) মৌসুমি", "পশ্চিমী ঝঞ্ঝা", "লু"], 1, "অক্টোবর–ডিসেম্বরে উ.–পূ. মৌসুমি বায়ু থেকে তামিলনাড়ু প্রধান বৃষ্টি পায়।"),
  pyq("RRB NTPC · 2021 · Shift 1", "ধনাত্মক IOD ভারতের মৌসুমি বায়ুর ওপর কী প্রভাব ফেলে?", ["দুর্বল করে", "শক্তিশালী করে", "কোনো প্রভাব নেই", "উল্টে দেয়"], 1, "পশ্চিম ভারত মহাসাগর উষ্ণ হলে মৌসুমি বৃষ্টি বাড়ে।"),
  pyq("SSC CGL · 2024 · Shift 1", "উত্তর ভারতে পশ্চিমী ঝঞ্ঝার ফলে হওয়া শীতকালীন বৃষ্টিকে কী বলে?", ["আঁধি", "মহাওয়াট / মেওয়াট", "ভুর", "কালবৈশাখী"], 1, "মহাওয়াট/মেওয়াট রবি শস্যের জন্য অত্যন্ত উপকারী।"),
  pyq("SSC GD · 2023 · Shift 2", "গ্রীষ্মে উত্তর ভারতে প্রবাহিত উষ্ণ শুষ্ক ধূলিপূর্ণ বায়ুকে কী বলে?", ["মিস্ট্রাল", "লু", "চিনুক", "ফন"], 1, "UP, বিহার ও রাজস্থানে লু প্রবাহিত হয়।"),
  prac("ম্যাডেন–জুলিয়ান অসিলেশন (MJO) কত দিন পরপর ফিরে আসে?", ["7–10 দিন", "15–20 দিন", "30–60 দিন", "90–120 দিন"], 2, "প্রতি 30–60 দিনে MJO সক্রিয় হয়।"),
  prac("আরব সাগর ও বঙ্গোপসাগর শাখা কোথায় মিলিত হয়?", ["মুম্বাই ও পুনে", "আগ্রা ও ফিরোজপুর", "কলকাতা ও পাটনা", "জয়পুর ও যোধপুর"], 1, "উভয় শাখা আগ্রা ও ফিরোজপুরের আশেপাশে মিলিত হয়।"),
  prac("কোন নগর বন্যায় একদিনে 944 মিমি বৃষ্টি রেকর্ড হয়েছিল?", ["চেন্নাই 2015", "মুম্বাই জুলাই 2005", "বেঙ্গালুরু 2022", "কলকাতা 2008"], 1, "জুলাই 2005-এ মুম্বাইয়ে একদিনে 944 মিমি বৃষ্টি হয়।"),
  prac("ELLA বছরগুলোর প্রধান বৈশিষ্ট্য কী?", ["আগাম বর্ষা", "তীব্র ও দীর্ঘ গ্রীষ্মকালীন তাপপ্রবাহ", "শুধু তুষারপাত", "ঘূর্ণিঝড় বন্ধ"], 1, "উ.–প. ও মধ্য ভারতে তীব্র তাপপ্রবাহ ঘটায়।"),
  prac("এল নিনোর বছরে উ.–পূ. (NE) মৌসুমি বায়ুর প্রবণতা কী হয়?", ["দুর্বল হয়", "শক্তিশালী হয়", "বন্ধ হয়ে যায়", "কেরালায় সরে যায়"], 1, "এল নিনোতে SW দুর্বল ও NE মৌসুমি শক্তিশালী হয়।"),
];

export const INDGEO_CH4 = {
  id: "ch-indgeo-04",
  moduleId: "mod-indian-geography",
  slug: "indian-climate-system",
  chapterNumber: 4,
  sortOrder: 40,
  readTimeMinutes: 26,
  title: "Indian Climate System",
  summary:
    "India has an extraordinarily diverse climate — from tropical conditions in coastal south India, to cold deserts in Ladakh, to arid Thar Desert in the west, and the world's wettest region in Northeast India. It is primarily classified as Monsoon type under Köppen's classification (Am/Aw).",
  contentHtml: CH4_EN_HTML,
  keyTakeaways: CH4_EN_TAKEAWAYS,
  quiz: CH4_QUIZ_EN,
  bnContent: {
    title: "ভারতের জলবায়ু ব্যবস্থা",
    summary:
      "উপকূলীয় দক্ষিণ ভারতের ক্রান্তীয় জলবায়ু থেকে লাদাখের শীতল মরুভূমি, পশ্চিমের শুষ্ক থর মরুভূমি এবং উত্তর-পূর্ব ভারতের বিশ্বের আর্দ্রতম অঞ্চল — ভারতের জলবায়ু অত্যন্ত বৈচিত্র্যময় (কোপেন Am/Aw)।",
    contentHtml: CH4_BN_HTML,
    keyTakeaways: CH4_BN_TAKEAWAYS,
    quiz: CH4_QUIZ_BN,
  },
};
