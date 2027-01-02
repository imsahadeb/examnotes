import { pyq, prac } from "./indgeo-quiz-helper.mjs";

// ===========================================================================
// CHAPTER 7 — Mineral Resources of India (PDF p. 93–108, sections 7.1–7.5)
// FULL 1:1 EN + BN + ALL INDIVIDUAL TABLES + FULL QUICK MCQ RECALL (p. 105–107)
// ===========================================================================

const CH7_EN_HTML = `<div class="hand-sheet">
  <div class="hand-sticky">
    <span class="hand-sticky-title">REMEMBER · Key Bodies &amp; Classifications</span>
    <ul class="hand-list hand-arrow">
      <li><strong>Geological Survey of India (GSI):</strong> est. <strong>1851</strong>; surveys &amp; maps India&apos;s mineral resources.</li>
      <li><strong>Ministry of Mines</strong> (most minerals) | <strong>Ministry of Petroleum &amp; Natural Gas</strong> (oil &amp; gas).</li>
      <li><strong>Metallic Minerals:</strong> Ferrous (Fe-containing) = Iron, Manganese, Chromite; Non-Ferrous = Copper, Bauxite, Gold, Zinc, Lead.</li>
      <li><strong>Non-Metallic Minerals:</strong> Mica, Limestone, Gypsum, Diamond, Salt, Graphite, Sulphur.</li>
      <li><strong>Energy / Fuel Minerals:</strong> Coal, Petroleum, Natural Gas, Uranium, Thorium.</li>
    </ul>
  </div>
  [[visual:indgeo-minerals-map]]

  <h2 class="hand-sec">7.1 Metallic Minerals</h2>
  <h3 class="hand-sub">Iron Ore</h3>
  <table class="hand-table">
    <thead><tr><th>Parameter</th><th>Details</th></tr></thead>
    <tbody>
      <tr><td><strong>India&apos;s Global Rank</strong></td><td>4th largest reserves in the world; major exporter (China, Japan)</td></tr>
      <tr><td><strong>Types (Quality Order)</strong></td><td><strong>Magnetite</strong> (best, ~72% Fe) &gt; <strong>Haematite</strong> (~60–70%, most common in India) &gt; Limonite (~40–60%) &gt; Siderite (lowest)</td></tr>
      <tr><td><strong>Primary Type in India</strong></td><td>Haematite</td></tr>
    </tbody>
  </table>
  <table class="hand-table">
    <thead><tr><th>State</th><th>Districts / Mines</th><th>Key Notes</th></tr></thead>
    <tbody>
      <tr><td><strong>Odisha (Largest)</strong></td><td>Kendujhar, Sundargarh, Mayurbhanj; Badampahar mines (highest quality)</td><td>Kiriburu &amp; Meghahatuburu shared with Jharkhand</td></tr>
      <tr><td><strong>Chhattisgarh (2nd)</strong></td><td><strong>Bailadila range</strong> (Dantewada — one of Asia&apos;s largest deposits); Dalli-Rajhara (Bhilai Steel Plant)</td><td>NMDC operates Bailadila; exported to Japan</td></tr>
      <tr><td><strong>Jharkhand</strong></td><td>Singhbhum district — Noamundi, Gua, Kiriburu</td><td>Connected to Jamshedpur (Tata Steel)</td></tr>
      <tr><td><strong>Karnataka</strong></td><td>Bellary-Hospet; Kudremukh range (Chikmagalur); Sandur, Chitradurga</td><td>KIOCL operates Kudremukh</td></tr>
      <tr><td><strong>Goa</strong></td><td>Significant producer; exported via Marmagao port</td><td>Environmental controversy</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">Manganese (&ldquo;Steel&apos;s best friend&rdquo;)</h3>
  <p>Essential for steel &amp; ferro-manganese alloys, dry cell batteries, glass, chemicals. India holds <strong>~10% of world&apos;s manganese reserves</strong>.</p>
  <table class="hand-table">
    <thead><tr><th>State</th><th>Key Districts</th></tr></thead>
    <tbody>
      <tr><td><strong>Odisha (Largest)</strong></td><td>Kendujhar, Sundargarh, Koraput, Kalahandi; Bonai (Sundargarh)</td></tr>
      <tr><td><strong>Maharashtra</strong></td><td>Nagpur and Bhandara districts; Balaghat (extends into MP)</td></tr>
      <tr><td><strong>Madhya Pradesh</strong></td><td>Balaghat district — <strong>Tirodi mines</strong></td></tr>
      <tr><td><strong>Karnataka</strong></td><td>Dharwad, Uttara Kannada, Shimoga, Tumkur; Sandur (Bellary)</td></tr>
      <tr><td><strong>Andhra Pradesh</strong></td><td>Srikakulam, Vizianagaram districts</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">Copper</h3>
  <p>Low-grade ore, import-dependent. Only copper mining PSU: <strong>Hindustan Copper Limited (HCL)</strong>.</p>
  <table class="hand-table">
    <thead><tr><th>State</th><th>Key Districts / Mines</th><th>Notes</th></tr></thead>
    <tbody>
      <tr><td><strong>Rajasthan (Largest, ~50%)</strong></td><td><strong>Khetri Copper Complex</strong> (Jhunjhunu — &ldquo;Copper City&rdquo;); Alwar, Bhilwara</td><td>HCL operates Khetri</td></tr>
      <tr><td><strong>Jharkhand</strong></td><td>Singhbhum — Rakha, Mosaboni, Surda; Ghatsila (smelting)</td><td>One of India&apos;s oldest copper belts</td></tr>
      <tr><td><strong>Madhya Pradesh</strong></td><td>Balaghat — <strong>Malanjkhand copper mine</strong></td><td><strong>Largest open-cast copper mine in India</strong></td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">Bauxite (Ore of Aluminium)</h3>
  <p>India has <strong>5th largest bauxite reserves</strong> in the world. <strong>Major Aluminium Plants:</strong> NALCO — Angul (Odisha) | Hindalco — Renukoot (UP) | BALCO — Korba (CG). <strong>Extraction:</strong> Bayer&apos;s Process (chemical) &rarr; Hall-Heroult Process (electrolysis).</p>
  <table class="hand-table">
    <thead><tr><th>State</th><th>Key Districts / Deposits</th><th>Notes</th></tr></thead>
    <tbody>
      <tr><td><strong>Odisha (Largest, ~50%)</strong></td><td>Kalahandi, Koraput (<strong>Panchpatmali</strong> — one of largest in India), Rayagada, Sundargarh</td><td>NALCO (HQ Bhubaneswar) operates Panchpatmali</td></tr>
      <tr><td><strong>Gujarat</strong></td><td>Jamnagar, Junagarh, Amreli (Saurashtra)</td><td>—</td></tr>
      <tr><td><strong>Jharkhand</strong></td><td>Lohardaga (most important), Gumla, Ranchi</td><td>—</td></tr>
      <tr><td><strong>Maharashtra</strong></td><td>Kolhapur, Satara, Ratnagiri (W Ghats plateau tops)</td><td>—</td></tr>
      <tr><td><strong>Madhya Pradesh</strong></td><td>Amarkantak plateau (Anuppur, Mandla)</td><td>—</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">Gold</h3>
  <p>India is world&apos;s <strong>largest consumer</strong> of gold but a minor producer. <strong>Karnataka produces ~80%</strong>.</p>
  <table class="hand-table">
    <thead><tr><th>Region</th><th>Details</th></tr></thead>
    <tbody>
      <tr><td><strong>Karnataka — KGF (Kolar Gold Fields)</strong></td><td>Kolar district; deepest mine in Asia; suspended 2001 (unviable); considered for reopening</td></tr>
      <tr><td><strong>Karnataka — Hutti Gold Mines</strong></td><td>Raichur district; <strong>ONLY operational major gold mine in India</strong> (HGML)</td></tr>
      <tr><td><strong>Andhra Pradesh — Ramagiri</strong></td><td>Anantapur district; Chitoor, Nellore have small deposits</td></tr>
      <tr><td><strong>Jharkhand</strong></td><td>Singhbhum — small deposits along copper belt</td></tr>
      <tr><td><strong>Rajasthan</strong></td><td>Banswara, Bhilwara — small deposits</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">Zinc &amp; Lead</h3>
  <p>Company: <strong>Hindustan Zinc Limited (HZL, Vedanta)</strong> — ~75% of India&apos;s zinc production.</p>
  <table class="hand-table">
    <thead><tr><th>Mine / Deposit</th><th>Location</th><th>Significance</th></tr></thead>
    <tbody>
      <tr><td><strong>Zawar Mines</strong></td><td>Udaipur, Rajasthan</td><td>Oldest &amp; richest zinc-lead deposit in world; HZL</td></tr>
      <tr><td><strong>Rampura-Agucha Mine</strong></td><td>Bhilwara, Rajasthan</td><td><strong>India&apos;s largest zinc mine</strong>; one of world&apos;s largest</td></tr>
      <tr><td><strong>Dariba Mine</strong></td><td>Rajsamand, Rajasthan</td><td>Zinc-lead-silver mine</td></tr>
      <tr><td><strong>Chanderiya Smelter</strong></td><td>Chittorgarh, Rajasthan</td><td><strong>World&apos;s largest zinc-lead smelter</strong></td></tr>
      <tr><td><strong>Agnigundala</strong></td><td>Guntur, Andhra Pradesh</td><td>Lead-zinc deposits</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">Chromite &amp; Other Metallic Minerals</h3>
  <ul class="hand-list hand-arrow">
    <li><strong>Chromite:</strong> <strong>Odisha produces ~95%</strong>. <strong>Sukinda Valley (Jajpur, Odisha)</strong> — one of world&apos;s largest deposits (hexavalent chromium groundwater pollution). Others: Hassan/Mysuru (Karnataka), Khammam/Krishna (AP).</li>
  </ul>
  <table class="hand-table">
    <thead><tr><th>Mineral</th><th>Key State / Location</th><th>Key Facts</th></tr></thead>
    <tbody>
      <tr><td><strong>Nickel</strong></td><td>Odisha — Sukinda Valley (Jajpur)</td><td>Found along with chromite deposits</td></tr>
      <tr><td><strong>Silver</strong></td><td>Rajasthan — Zawar, Dariba mines (HZL)</td><td>Byproduct of lead-zinc mining</td></tr>
      <tr><td><strong>Tin</strong></td><td>Chhattisgarh — Dantewada district</td><td>Limited deposits; mostly imported</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">7.2 Non-Metallic Minerals</h2>
  <h3 class="hand-sub">Mica</h3>
  <p>Electrical/electronics insulator, cosmetics, paints. Types: <strong>Muscovite</strong> (white, most valuable), Phlogopite (amber), Biotite (black). Mica Belt stretches from <strong>Hazaribagh (Jharkhand) to Nellore (AP)</strong>.</p>
  <table class="hand-table">
    <thead><tr><th>State</th><th>Districts / Notes</th></tr></thead>
    <tbody>
      <tr><td><strong>Jharkhand (Largest)</strong></td><td><strong>Koderma = &ldquo;Mica Capital of India&rdquo;</strong>; Giridih, Hazaribagh, Dhanbad</td></tr>
      <tr><td><strong>Rajasthan</strong></td><td>Bhilwara, Ajmer, Jaipur, Sikar — phlogopite and muscovite</td></tr>
      <tr><td><strong>Andhra Pradesh</strong></td><td>Nellore district — world-famous Nellore Mica Belt</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">Limestone</h3>
  <table class="hand-table">
    <thead><tr><th>State</th><th>Key Districts</th></tr></thead>
    <tbody>
      <tr><td><strong>Andhra Pradesh</strong></td><td>Kurnool, Guntur, YSR (Kadapa); Krishna valley</td></tr>
      <tr><td><strong>Rajasthan</strong></td><td>Jodhpur, Jaisalmer, Nagaur, Ajmer — major cement source</td></tr>
      <tr><td><strong>Madhya Pradesh</strong></td><td><strong>Satna, Rewa, Jabalpur — LARGEST CEMENT CLUSTER IN INDIA</strong></td></tr>
      <tr><td><strong>Chhattisgarh</strong></td><td>Raipur, Bilaspur, Durg — cement hub</td></tr>
      <tr><td><strong>Karnataka</strong></td><td>Gulbarga (Kalaburagi), Belgaum, Bijapur</td></tr>
      <tr><td><strong>Meghalaya</strong></td><td>Jaintia Hills — rich limestone &amp; cement belt</td></tr>
      <tr><td><strong>Himachal Pradesh</strong></td><td>Solan, Bilaspur — ACC cement</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">Diamond, Gypsum, Salt &amp; Others</h3>
  <ul class="hand-list hand-check">
    <li><strong>Diamond:</strong> Only active mine: <strong>Panna district, MP (&ldquo;Diamond City of India&rdquo;, NMDC)</strong>. Historic <strong>Golconda (Telangana)</strong> produced Kohinoor (Tower of London), Hope (Smithsonian), and Regent diamonds — now exhausted.</li>
    <li><strong>Gypsum:</strong> Cement retarder, PoP, saline soil reclamation. <strong>Rajasthan (Largest)</strong> — Nagaur, Bikaner, Barmer, Jaisalmer; also Udhampur/Reasi (Jammu), Kutch (Gujarat).</li>
  </ul>
  <table class="hand-table">
    <thead><tr><th>Salt State (India = 3rd largest globally)</th><th>Key Areas</th></tr></thead>
    <tbody>
      <tr><td><strong>Gujarat (Largest, ~70%)</strong></td><td>Little Rann of Kutch — most important; Kharaghoda</td></tr>
      <tr><td><strong>Rajasthan</strong></td><td>Sambhar Lake (largest inland saltwater lake); Didwana, Pachpadra</td></tr>
      <tr><td><strong>Tamil Nadu</strong></td><td>Tuticorin, Ramanathapuram (coastal salt pans)</td></tr>
      <tr><td><strong>Andhra Pradesh</strong></td><td>Nellore coastal salt</td></tr>
      <tr><td><strong>Maharashtra</strong></td><td>Thane, Raigad (coastal)</td></tr>
    </tbody>
  </table>
  <table class="hand-table">
    <thead><tr><th>Mineral</th><th>Uses</th><th>Key Locations</th></tr></thead>
    <tbody>
      <tr><td><strong>Graphite</strong></td><td>Pencils, lubricants, electrodes, Li-ion batteries, nuclear moderator</td><td>Odisha (Kalahandi, Sundargarh — largest); Jharkhand; TN (Salem, Madurai)</td></tr>
      <tr><td><strong>Sulphur</strong></td><td>Fertilizers, chemicals, rubber vulcanization, fungicides</td><td>Petroleum refining byproduct; some in Bikaner (Rajasthan)</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">7.3 Energy Minerals — Coal</h2>
  <div class="hand-sticky">
    <span class="hand-sticky-title">REMEMBER · Coal — Key Statistics</span>
    <strong>4th largest reserves</strong> (after USA, Russia, Australia) · <strong>2nd largest producer &amp; consumer</strong> · ~75% of electricity from thermal coal · <strong>~98% in GONDWANA rocks</strong> (Peninsular India) · <strong>2% in TERTIARY rocks</strong> (Assam, Meghalaya, J&amp;K).
  </div>
  <table class="hand-table">
    <thead><tr><th>Type (Best &rarr; Worst)</th><th>Carbon Content</th><th>Locations in India</th></tr></thead>
    <tbody>
      <tr><td><strong>Anthracite (best)</strong></td><td>&gt;90%</td><td>Very little; J&amp;K (Jammu region)</td></tr>
      <tr><td><strong>Bituminous (most common)</strong></td><td>Good; industry &amp; coke</td><td>Jharkhand (Jharia — coking coal), Odisha</td></tr>
      <tr><td><strong>Lignite / Brown Coal</strong></td><td>Lower; high moisture</td><td>TN (Neyveli), Rajasthan (Barmer), Gujarat (Kutch)</td></tr>
      <tr><td><strong>Peat (worst)</strong></td><td>Partially carbonized</td><td>Not commercially mined in India</td></tr>
    </tbody>
  </table>
  <table class="hand-table">
    <thead><tr><th>Coalfield</th><th>Key Features / Notes</th></tr></thead>
    <tbody>
      <tr><td><strong>Jharkhand — Jharia</strong></td><td><strong>LARGEST coalfield; BEST coking coal</strong> (Dhanbad, since 1894). Also Bokaro, Giridih, Karanpura, Ramgarh</td></tr>
      <tr><td><strong>Odisha — Talcher</strong></td><td>Angul district; Ib River coalfield (Jharsuguda, Sundargarh)</td></tr>
      <tr><td><strong>West Bengal — Raniganj</strong></td><td>Paschim Bardhaman; <strong>OLDEST coalfield &amp; FIRST coal mine (1774)</strong></td></tr>
      <tr><td><strong>MP — Singrauli</strong></td><td>Shared with UP; <strong>&ldquo;Energy Capital of India&rdquo;</strong>. Also Sohagpur, Johilla, Pench-Kanhan</td></tr>
      <tr><td><strong>Chhattisgarh — Korba</strong></td><td>Thermal cluster; also Bisrampur, Jhilmili, Sonhat</td></tr>
      <tr><td><strong>Telangana / AP — Singareni</strong></td><td>Khammam, Adilabad; major South India coalfield (SCCL)</td></tr>
      <tr><td><strong>Meghalaya</strong></td><td>Garo &amp; Jaintia Hills; <strong>Rat-hole mining BANNED by NGT (2014)</strong></td></tr>
      <tr><td><strong>Tamil Nadu — Neyveli</strong></td><td>Lignite; <strong>NLC India Ltd</strong> (Cuddalore)</td></tr>
    </tbody>
  </table>
  <p><strong>Key Coal PSUs:</strong> <strong>Coal India Limited (CIL)</strong> — world&apos;s largest coal producer, HQ Kolkata, 7 subsidiaries (ECL, BCCL, CCL, NCL, WCL, MCL, SECL) · <strong>SCCL</strong> (Telangana state govt) · <strong>NLC India Ltd</strong> (Neyveli lignite).</p>

  <h2 class="hand-sec">7.4 Energy Minerals — Petroleum</h2>
  <p>India imports <strong>~85%</strong> of petroleum (2nd largest import after gold); found in <strong>sedimentary rock anticlines/fault traps</strong>. Domestic production ~15%.</p>
  <table class="hand-table">
    <thead><tr><th>Region</th><th>Key Details</th><th>Operator</th></tr></thead>
    <tbody>
      <tr><td><strong>Mumbai High / Bombay High</strong></td><td><strong>LARGEST producer (~40%)</strong>; ~160 km NW of Mumbai; discovered 1974</td><td>ONGC (HQ Dehradun)</td></tr>
      <tr><td><strong>Assam — Digboi</strong></td><td>1st oil well (1889); <strong>Digboi Refinery (1901) = OLDEST in Asia</strong>; Naharkatiya, Moran-Hugrijan</td><td>IOC, OIL</td></tr>
      <tr><td><strong>Gujarat — Ankleshwar</strong></td><td><strong>Most important ONSHORE oilfield</strong> (Bharuch); Kalol, Mehsana, Nawagam; Aliabet Island</td><td>ONGC</td></tr>
      <tr><td><strong>Rajasthan — Barmer-Sanchore</strong></td><td>Mangala, Aishwariya, Bhagyam oilfields</td><td>Cairn India (Vedanta)</td></tr>
      <tr><td><strong>KG Basin (AP / Telangana)</strong></td><td>Onshore &amp; offshore; KG-D6 major gas discovery</td><td>Reliance Industries</td></tr>
    </tbody>
  </table>
  <table class="hand-table">
    <thead><tr><th>Refinery</th><th>Location</th><th>Company</th><th>Notable Fact</th></tr></thead>
    <tbody>
      <tr><td><strong>Jamnagar Refinery</strong></td><td>Gujarat</td><td>Reliance</td><td><strong>Largest single-site refinery in world</strong></td></tr>
      <tr><td><strong>Digboi Refinery</strong></td><td>Assam</td><td>IOC</td><td>Oldest refinery in Asia (1901)</td></tr>
      <tr><td><strong>Paradip Refinery</strong></td><td>Odisha</td><td>IOC</td><td>Major east coast refinery</td></tr>
      <tr><td><strong>Koyali / Vadodara</strong></td><td>Gujarat</td><td>IOC</td><td>One of India&apos;s largest refineries</td></tr>
      <tr><td><strong>Numaligarh Refinery</strong></td><td>Assam</td><td>NRL</td><td>Numaligarh Refinery Ltd</td></tr>
      <tr><td><strong>Mangaluru (MRPL)</strong></td><td>Karnataka</td><td>ONGC sub.</td><td>Major west coast refinery</td></tr>
      <tr><td><strong>Kochi Refinery</strong></td><td>Kerala</td><td>BPCL</td><td>Major south coast refinery</td></tr>
      <tr><td><strong>Guru Gobind Singh</strong></td><td>Bathinda, Punjab</td><td>HPCL-Mittal</td><td>—</td></tr>
      <tr><td><strong>Chennai Petroleum (CPCL)</strong></td><td>Tamil Nadu</td><td>IOC sub.</td><td>—</td></tr>
      <tr><td><strong>Vizag Refinery</strong></td><td>Andhra Pradesh</td><td>HPCL</td><td>—</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">7.5 Energy Minerals — Natural Gas &amp; Nuclear</h2>
  <ul class="hand-list hand-check">
    <li><strong>Natural Gas:</strong> <strong>HBJ Pipeline</strong> (Hazira–Bijaipur–Jagdishpur — longest in India, Gujarat to UP/Delhi); <strong>GAIL</strong> (largest gas distribution PSU, HQ New Delhi); <strong>KG-D6</strong> (Reliance).</li>
    <li><strong>Uranium:</strong> <strong>Jaduguda, Singhbhum (Jharkhand)</strong> — FIRST uranium mine in India (UCIL); <strong>Tummalapalli, YSR Kadapa (AP)</strong> — one of world&apos;s largest (developing); <strong>Domiasiat (Meghalaya)</strong> — not yet mined.</li>
    <li><strong>Thorium:</strong> India has <strong>world&apos;s largest reserves (~25–30%)</strong> in coastal <strong>Monazite sands</strong>. Largest: <strong>Chavara (Kollam, Kerala)</strong>; others: Manavalakurichi (TN), Chhatrapur (Odisha), Bheemunipatnam (AP). Operated by <strong>IREL</strong> (Dept of Atomic Energy) for India&apos;s 3-stage nuclear programme (Stage 3).</li>
  </ul>

  <h3 class="hand-sub">&#9889; Quick MCQ Recall — Mineral Resources (p. 105–107)</h3>
  <table class="hand-table">
    <thead><tr><th>Fact / Question</th><th>Answer</th></tr></thead>
    <tbody>
      <tr><td>Mineral Heartland of India</td><td>Chotanagpur Plateau / Peninsular Plateau</td></tr>
      <tr><td>GSI established</td><td>1851</td></tr>
      <tr><td>Largest iron ore state / mine</td><td>Odisha / Bailadila (CG, NMDC)</td></tr>
      <tr><td>Best quality / most common iron ore</td><td>Magnetite / Haematite</td></tr>
      <tr><td>Manganese nickname / world share</td><td>&ldquo;Steel&apos;s best friend&rdquo; / ~10%</td></tr>
      <tr><td>Largest copper complex / open-cast mine</td><td>Khetri (Raj, &ldquo;Copper City&rdquo;) / Malanjkhand (MP)</td></tr>
      <tr><td>Copper PSU</td><td>Hindustan Copper Limited (HCL)</td></tr>
      <tr><td>Largest bauxite state / deposit</td><td>Odisha (~50%) / Panchpatmali (Koraput, NALCO)</td></tr>
      <tr><td>World&apos;s 5th largest bauxite reserves</td><td>India</td></tr>
      <tr><td>Mica Capital of India / Belt</td><td>Koderma (JH) / Hazaribagh to Nellore (AP)</td></tr>
      <tr><td>Largest chromite deposit</td><td>Sukinda Valley, Jajpur (Odisha — ~95%)</td></tr>
      <tr><td>Only operational gold mine / deepest mine</td><td>Hutti (Raichur, KA) / KGF (Asia)</td></tr>
      <tr><td>Largest zinc mine in India</td><td>Rampura-Agucha (Bhilwara, Raj, HZL)</td></tr>
      <tr><td>Only diamond district / Kohinoor origin</td><td>Panna (MP, NMDC) / Golconda (Telangana)</td></tr>
      <tr><td>Salt rank / largest state</td><td>3rd globally / Gujarat (~70%, Little Rann)</td></tr>
      <tr><td>Coal reserves rank / producer rank</td><td>4th (after USA, Russia, Aus) / 2nd globally</td></tr>
      <tr><td>Largest / Oldest coalfield</td><td>Jharia (JH) / Raniganj (WB, 1774)</td></tr>
      <tr><td>Energy Capital of India</td><td>Singrauli (MP–UP border)</td></tr>
      <tr><td>Rat-hole mining ban / Lignite PSU</td><td>Meghalaya (NGT 2014) / NLC (Neyveli, TN)</td></tr>
      <tr><td>Largest oilfield / 1st oil well</td><td>Mumbai High (ONGC) / Digboi (Assam, 1889)</td></tr>
      <tr><td>Oldest refinery in Asia / largest single-site</td><td>Digboi (1901, IOC) / Jamnagar (Reliance)</td></tr>
      <tr><td>Oil import dependency / Gas PSU / Pipeline</td><td>~85% / GAIL (New Delhi) / HBJ Pipeline</td></tr>
      <tr><td>1st uranium mine / largest developing</td><td>Jaduguda (JH, UCIL) / Tummalapalli (AP)</td></tr>
      <tr><td>Thorium reserves / largest monazite deposit</td><td>World&apos;s largest (~25–30%) / Chavara (Kollam, KL)</td></tr>
      <tr><td>HQs: CIL / ONGC / NMDC</td><td>Kolkata / Dehradun / Hyderabad</td></tr>
    </tbody>
  </table>
</div>`;

const CH7_BN_HTML = `<div class="hand-sheet">
  <div class="hand-sticky">
    <span class="hand-sticky-title">মনে রাখুন · সংস্থা ও শ্রেণিবিভাগ</span>
    <strong>GSI (1851)</strong> &middot; খনি মন্ত্রক ও পেট্রোলিয়াম মন্ত্রক &middot; ছোটনাগপুর মালভূমি = &ldquo;ভারতের খনিজ হৃদপিণ্ড&rdquo; &middot; ধারওয়ার শিলা = ধাতব খনিজ; গন্ডোয়ানা শিলা = কয়লা; পাললিক শিলা = পেট্রোলিয়াম।
  </div>
  [[visual:indgeo-minerals-map]]

  <h2 class="hand-sec">7.1 ধাতব খনিজ</h2>
  <table class="hand-table">
    <thead><tr><th>খনিজ</th><th>ভারতের স্থান / বৈশিষ্ট্য</th><th>শীর্ষ রাজ্য ও প্রধান খনি</th></tr></thead>
    <tbody>
      <tr><td><strong>লৌহ আকরিক</strong></td><td>বিশ্বে 4র্থ; ম্যাগনেটাইট (~72%) &gt; হেমাটাইট (~60–70%, সর্বাধিক) &gt; লিমোনাইট &gt; সিডেরাইট</td><td><strong>ওড়িশা (1ম)</strong>: কেওঁঝড়, ময়ূরভঞ্জ (বাদামপাহাড়); CG: বাইলাডিলা (NMDC), দাল্লি-রাজহারা; JH: সিংভূম; KA: কুদ্রেমুখ</td></tr>
      <tr><td><strong>ম্যাঙ্গানিজ</strong></td><td>&ldquo;ইস্পাতের সেরা বন্ধু&rdquo;; বিশ্বের ~10%</td><td><strong>ওড়িশা (1ম)</strong>, মহারাষ্ট্র, MP (বালাঘাট — তিরোদি), কর্ণাটক, AP</td></tr>
      <tr><td><strong>তামা</strong></td><td>PSU: <strong>HCL</strong>; আমদানি নির্ভর</td><td><strong>রাজস্থান (1ম, ~50%)</strong>: খেতরি (&ldquo;কপার সিটি&rdquo;); JH: সিংভূম/ঘাটশিলা; MP: <strong>মালঞ্জখণ্ড</strong> (বৃহত্তম ওপেন-কাস্ট)</td></tr>
      <tr><td><strong>বক্সাইট</strong></td><td>বিশ্বে 5ম; NALCO (অনুগুল), Hindalco (রেণুকূট), BALCO (কোরবা)</td><td><strong>ওড়িশা (1ম, ~50%)</strong>: পঞ্চপতমালি (কোরাপুট); গুজরাট, JH (লোহারদাগা), MH, MP</td></tr>
      <tr><td><strong>সোনা</strong></td><td>বিশ্বে বৃহত্তম ভোক্তা; কর্ণাটক ~80%</td><td><strong>KGF</strong> (এশিয়ার গভীরতম, 2001 থেকে বন্ধ); <strong>হুট্টি</strong> (রাইচুর — একমাত্র সচল); রামগিরি (AP)</td></tr>
      <tr><td><strong>জিঙ্ক ও সীসা</strong></td><td>HZL (বেদান্ত, ~75%)</td><td>রাজস্থান: জাওয়ার, <strong>রামপুরা-আগুচা</strong> (বৃহত্তম), দারিবা, চান্দেরিয়া স্মেল্টার (বিশ্বের বৃহত্তম)</td></tr>
      <tr><td><strong>ক্রোমাইট</strong></td><td>ওড়িশা ~95%</td><td><strong>সুকিন্দা উপত্যকা</strong> (জাজপুর, ওড়িশা); নিকেলও এখানে পাওয়া যায়; রূপা (জাওয়ার); টিন (দান্তেওয়াড়া)</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">7.2 অধাতব খনিজ</h2>
  <table class="hand-table">
    <thead><tr><th>খনিজ</th><th>প্রধান রাজ্য / খনি ও গুরুত্ব</th></tr></thead>
    <tbody>
      <tr><td><strong>অভ্র</strong></td><td><strong>ঝাড়খণ্ড (1ম)</strong>: কোডারমা (&ldquo;অভ্র রাজধানী&rdquo;); রাজস্থান; AP (নেল্লোর অভ্র বলয়)</td></tr>
      <tr><td><strong>চুনাপাথর</strong></td><td>AP, রাজস্থান, <strong>MP (সাতনা — বৃহত্তম সিমেন্ট ক্লাস্টার)</strong>, CG, KA, মেঘালয়, HP</td></tr>
      <tr><td><strong>হীরা</strong></td><td><strong>পান্না (MP, NMDC)</strong> — একমাত্র সচল খনি; গোলকোন্ডা (কোহিনূর, হোপ, রিজেন্ট — নিঃশেষিত)</td></tr>
      <tr><td><strong>জিপসাম ও লবণ</strong></td><td>জিপসাম: <strong>রাজস্থান (1ম)</strong> · লবণ (বিশ্বে 3য়): <strong>গুজরাট (~70%, লিটল রণ অব কচ্ছ)</strong></td></tr>
      <tr><td><strong>গ্রাফাইট ও সালফার</strong></td><td>গ্রাফাইট: ওড়িশা (1ম) · সালফার: তেল শোধনের উপজাত, বিকানের</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">7.3 শক্তি খনিজ — কয়লা</h2>
  <p>বিশ্বে 4র্থ মজুদ ও 2য় উৎপাদক; ~98% গন্ডোয়ানা শিলায়, 2% টারশিয়ারি শিলায়। প্রকার: অ্যানথ্রাসাইট (&gt;90%, J&amp;K) &gt; বিটুমিনাস (সর্বাধিক) &gt; লিগনাইট (নেইভেলি, TN) &gt; পিট।</p>
  <table class="hand-table">
    <thead><tr><th>কয়লাক্ষেত্র</th><th>বিশেষত্ব</th></tr></thead>
    <tbody>
      <tr><td><strong>ঝরিয়া (ঝাড়খণ্ড)</strong></td><td>বৃহত্তম কয়লাক্ষেত্র; সেরা কোকিং কয়লা</td></tr>
      <tr><td><strong>রানিগঞ্জ (পশ্চিমবঙ্গ)</strong></td><td>প্রাচীনতম কয়লাক্ষেত্র ও ১ম খনি (1774)</td></tr>
      <tr><td><strong>সিংগ্রাউলি (MP–UP)</strong></td><td>&ldquo;ভারতের শক্তি রাজধানী&rdquo;</td></tr>
      <tr><td><strong>তালচের / কোরবা / সিঙ্গারেনি / নেইভেলি</strong></td><td>ওড়িশা / ছত্তিশগড় / তেলেঙ্গানা (SCCL) / TN (লিগনাইট, NLC)</td></tr>
      <tr><td><strong>মেঘালয়</strong></td><td>র&zwj;্যাট-হোল মাইনিং — <strong>2014 সালে NGT নিষিদ্ধ করে</strong></td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">7.4 শক্তি খনিজ — পেট্রোলিয়াম ও শোধনাগার</h2>
  <p>~85% আমদানি নির্ভর। ক্ষেত্র: <strong>মুম্বাই হাই</strong> (~40%, বৃহত্তম, ONGC — সদর দপ্তর দেরাদুন), <strong>ডিগবয়</strong> (1889; শোধনাগার 1901 — এশিয়ার প্রাচীনতম), <strong>আঙ্কলেশ্বর</strong> (প্রধান স্থলভাগ), বাড়মের (মঙ্গলা, ঐশ্বর্য), KG বেসিন। <strong>শোধনাগার:</strong> <strong>জামনগর</strong> (রিলায়েন্স — বিশ্বের বৃহত্তম একক শোধনাগার), ডিগবয়, পারাদ্বীপ, কোয়ালি, নুমালিগড়, MRPL, কোচি, ভাটিন্ডা, CPCL, ভাইজাগ।</p>

  <h2 class="hand-sec">7.5 প্রাকৃতিক গ্যাস ও পারমাণবিক খনিজ</h2>
  <table class="hand-table">
    <thead><tr><th>সম্পদ</th><th>প্রধান কেন্দ্র ও সংস্থা</th></tr></thead>
    <tbody>
      <tr><td><strong>প্রাকৃতিক গ্যাস</strong></td><td><strong>HBJ পাইপলাইন</strong> (দীর্ঘতম), <strong>GAIL</strong> (নয়াদিল্লি), KG-D6 (রিলায়েন্স)</td></tr>
      <tr><td><strong>ইউরেনিয়াম</strong></td><td><strong>জাদুগোড়া</strong> (JH — ১ম, UCIL), তুম্মালাপল্লী (AP), ডোমিয়াসিয়াত (মেঘালয়)</td></tr>
      <tr><td><strong>থোরিয়াম</strong></td><td>বিশ্বের বৃহত্তম মজুদ (~25–30%); <strong>মোনাজাইট বালি</strong> — <strong>চাভারা (কোল্লাম, কেরালা)</strong>; IREL</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">&#9889; দ্রুত MCQ পুনরাবৃত্তি (p. 105–107)</h3>
  <table class="hand-table">
    <thead><tr><th>তথ্য</th><th>উত্তর</th></tr></thead>
    <tbody>
      <tr><td>GSI / CIL / ONGC / NMDC সদর দপ্তর</td><td>1851 / কলকাতা / দেরাদুন / হায়দরাবাদ</td></tr>
      <tr><td>বৃহত্তম ও প্রাচীনতম কয়লাক্ষেত্র</td><td>ঝরিয়া (JH) / রানিগঞ্জ (WB, 1774)</td></tr>
      <tr><td>এশিয়ার প্রাচীনতম / বিশ্বের বৃহত্তম শোধনাগার</td><td>ডিগবয় (1901) / জামনগর (রিলায়েন্স)</td></tr>
      <tr><td>একমাত্র সচল সোনা / হীরার খনি</td><td>হুট্টি (কর্ণাটক) / পান্না (MP)</td></tr>
    </tbody>
  </table>
</div>`;

const CH7_EN_TAKEAWAYS = [
  "Chotanagpur Plateau = 'Mineral Heartland of India'.",
  "Dharwar rocks → metallic minerals; Gondwana rocks → coal.",
  "Iron ore: Odisha is the largest producer; haematite & magnetite are the main ores.",
  "Bauxite → aluminium; mica: India is a leading producer (Jharkhand, AP).",
  "Digboi (Assam) = oldest oil field; Mumbai High = largest offshore field.",
  "Thorium from monazite sands of Kerala coast.",
];

const CH7_BN_TAKEAWAYS = [
  "ছোটনাগপুর মালভূমি = 'ভারতের খনিজ হৃদপিণ্ড'।",
  "ধারওয়ার শিলা → ধাতব খনিজ; গন্ডোয়ানা শিলা → কয়লা।",
  "লৌহ আকরিক: ওড়িশা বৃহত্তম উৎপাদক; হেমাটাইট ও ম্যাগনেটাইট প্রধান আকরিক।",
  "বক্সাইট → অ্যালুমিনিয়াম; অভ্র: ঝাড়খণ্ড ও অন্ধ্রপ্রদেশ প্রধান উৎপাদক।",
  "ডিগবয় (আসাম) = প্রাচীনতম তেলক্ষেত্র; মুম্বাই হাই = বৃহত্তম অফশোর ক্ষেত্র।",
  "কেরালা উপকূলের মোনাজাইট বালি থেকে থোরিয়াম পাওয়া যায়।",
];

const CH7_QUIZ_EN = [
  pyq("SSC CGL · 2023 · Shift 1", "Which state is the largest producer of iron ore, manganese, bauxite, and chromite in India?", ["Jharkhand", "Chhattisgarh", "Odisha", "Karnataka"], 2, "Odisha leads India in iron ore, manganese, bauxite (~50%), and chromite (~95%)."),
  pyq("RRB NTPC · 2021 · Shift 2", "Which is the oldest coalfield and site of the first coal mine in India (1774)?", ["Jharia", "Raniganj", "Talcher", "Singrauli"], 1, "Raniganj (Paschim Bardhaman, WB) started mining in 1774."),
  pyq("SSC CHSL · 2022 · Shift 2", "Which coalfield is the largest in India and has the best quality coking coal?", ["Raniganj", "Korba", "Jharia", "Neyveli"], 2, "Jharia in Dhanbad district, Jharkhand."),
  pyq("SSC CGL · 2022 · Shift 1", "Which is the ONLY operational major gold mine in India currently?", ["KGF (Kolar)", "Hutti Gold Mines", "Ramagiri", "Zawar"], 1, "Hutti Gold Mines (Raichur, Karnataka) operated by HGML."),
  pyq("IB ACIO · 2021 · Shift 1", "India's FIRST uranium mine is located at:", ["Tummalapalli", "Domiasiat", "Jaduguda", "Narwapahar"], 2, "Jaduguda in Singhbhum, Jharkhand, operated by UCIL."),
  pyq("SSC MTS · 2023 · Shift 1", "Which refinery is the oldest oil refinery in Asia (est. 1901)?", ["Jamnagar", "Koyali", "Digboi", "Paradip"], 2, "Digboi Refinery (Assam, 1901) operated by IOC."),
  pyq("RRB Group D · 2022 · Shift 2", "India has the world's largest thorium reserves in coastal monazite sands, especially at:", ["Digha, WB", "Chavara (Kollam, Kerala)", "Alibaug, MH", "Marina, TN"], 1, "Chavara in Kollam, Kerala holds the largest monazite deposits."),
  pyq("SSC CPO · 2022 · Shift 1", "Which district in Jharkhand is known as the 'Mica Capital of India'?", ["Dhanbad", "Ranchi", "Koderma", "Bokaro"], 2, "Koderma has the world's largest mica deposits."),
  pyq("SSC CGL · 2021 · Shift 3", "Which is the largest open-cast copper mine in India?", ["Khetri", "Malanjkhand", "Mosaboni", "Ghatsila"], 1, "Malanjkhand in Balaghat district, MP (Khetri is largest copper complex)."),
  pyq("SSC CHSL · 2023 · Shift 1", "Rat-hole coal mining in Meghalaya was banned by the NGT in which year?", ["2010", "2014", "2018", "2020"], 1, "The National Green Tribunal banned rat-hole mining in 2014."),
  pyq("RRB NTPC · 2021 · Shift 1", "Which city is known as the 'Energy Capital of India'?", ["Korba", "Dhanbad", "Singrauli", "Neyveli"], 2, "Singrauli (MP–UP border) hosts major coalfields and thermal power plants."),
  pyq("SSC CGL · 2023 · Shift 3", "The famous Kohinoor, Hope, and Regent diamonds originated from which mines?", ["Panna", "Golconda", "Majhgawan", "Kolar"], 1, "Golconda mines (Telangana), now completely exhausted."),
  pyq("SSC GD · 2023 · Shift 2", "Which is the longest natural gas pipeline in India?", ["KG-D6", "HBJ Pipeline", "Jamnagar–Loni", "Salaya–Mathura"], 1, "Hazira–Bijaipur–Jagdishpur (HBJ) pipeline."),
  prac("In which year was the Geological Survey of India (GSI) established?", ["1835", "1851", "1901", "1947"], 1, "GSI was established in 1851."),
  prac("Which iron ore has the highest iron content (~72%)?", ["Haematite", "Magnetite", "Limonite", "Siderite"], 1, "Magnetite (~72% Fe) is best quality; Haematite (~60–70%) is most common in India."),
  prac("Where is the headquarters of Coal India Limited (CIL) located?", ["Ranchi", "Dhanbad", "Kolkata", "New Delhi"], 2, "CIL HQ is in Kolkata; ONGC HQ is in Dehradun; NMDC HQ is in Hyderabad."),
  prac("About what percentage of India's coal lies in Gondwana rock formations?", ["50%", "75%", "98%", "20%"], 2, "~98% Gondwana (Peninsular), ~2% Tertiary (NE & NW India)."),
  prac("Which valley in Odisha produces ~95% of India's chromite?", ["Ib Valley", "Sukinda Valley", "Silent Valley", "Kangra Valley"], 1, "Sukinda Valley in Jajpur district, Odisha."),
];

const CH7_QUIZ_BN = [
  pyq("SSC CGL · 2023 · Shift 1", "ভারতের কোন রাজ্য লোহা, ম্যাঙ্গানিজ, বক্সাইট ও ক্রোমাইটে ১ম?", ["ঝাড়খণ্ড", "ছত্তিশগড়", "ওড়িশা", "কর্ণাটক"], 2, "ওড়িশা এই চারটি খনিজেই ভারতের বৃহত্তম উৎপাদক।"),
  pyq("RRB NTPC · 2021 · Shift 2", "ভারতের প্রাচীনতম কয়লাক্ষেত্র ও প্রথম কয়লা খনি (1774) কোনটি?", ["ঝরিয়া", "রানিগঞ্জ", "তালচের", "সিংগ্রাউলি"], 1, "পশ্চিম বর্ধমানের রানিগঞ্জ (1774)।"),
  pyq("SSC CHSL · 2022 · Shift 2", "ভারতের বৃহত্তম কয়লাক্ষেত্র ও সেরা কোকিং কয়লার উৎস কোনটি?", ["রানিগঞ্জ", "কোরবা", "ঝরিয়া", "নেইভেলি"], 2, "ঝাড়খণ্ডের ধানবাদ জেলার ঝরিয়া।"),
  pyq("SSC CGL · 2022 · Shift 1", "বর্তমানে ভারতের একমাত্র সচল প্রধান সোনার খনি কোনটি?", ["KGF", "হুট্টি গোল্ড মাইনস", "রামগিরি", "জাওয়ার"], 1, "কর্ণাটকের রাইচুরের হুট্টি গোল্ড মাইনস (HGML)।"),
  pyq("IB ACIO · 2021 · Shift 1", "ভারতের প্রথম ইউরেনিয়াম খনি কোথায় অবস্থিত?", ["তুম্মালাপল্লী", "ডোমিয়াসিয়াত", "জাদুগোড়া", "নরওয়াপাহাড়"], 2, "ঝাড়খণ্ডের সিংভূমের জাদুগোড়া (UCIL)।"),
  pyq("SSC MTS · 2023 · Shift 1", "এশিয়ার প্রাচীনতম তেল শোধনাগার (1901) কোনটি?", ["জামনগর", "কোয়ালি", "ডিগবয়", "পারাদ্বীপ"], 2, "আসামের ডিগবয় শোধনাগার (IOC, 1901)।"),
  pyq("RRB Group D · 2022 · Shift 2", "ভারতের বৃহত্তম মোনাজাইট (থোরিয়াম) সঞ্চয় কোথায়?", ["দীঘা", "চাভারা (কোল্লাম, কেরালা)", "আলিবাগ", "মেরিনা"], 1, "কেরালার কোল্লামের চাভারা উপকূলে।"),
  pyq("SSC CPO · 2022 · Shift 1", "'ভারতের অভ্র রাজধানী' নামে পরিচিত জেলা কোনটি?", ["ধানবাদ", "রাঁচি", "কোডারমা", "বোকারো"], 2, "ঝাড়খণ্ডের কোডারমা জেলা।"),
  pyq("SSC CGL · 2021 · Shift 3", "ভারতের বৃহত্তম ওপেন-কাস্ট তামার খনি কোনটি?", ["খেতরি", "মালঞ্জখণ্ড", "মোসাবনি", "ঘাটশিলা"], 1, "মধ্যপ্রদেশের বালাঘাটের মালঞ্জখণ্ড খনি।"),
  pyq("SSC CHSL · 2023 · Shift 1", "মেঘালয়ে র‍্যাট-হোল কয়লা খনন NGT কত সালে নিষিদ্ধ করে?", ["2010", "2014", "2018", "2020"], 1, "2014 সালে NGT নিষিদ্ধ ঘোষণা করে।"),
  pyq("RRB NTPC · 2021 · Shift 1", "'ভারতের শক্তি রাজধানী' নামে পরিচিত শহর কোনটি?", ["কোরবা", "ধানবাদ", "সিংগ্রাউলি", "নেইভেলি"], 2, "MP–UP সীমান্তের সিংগ্রাউলি।"),
  pyq("SSC CGL · 2023 · Shift 3", "বিখ্যাত কোহিনূর, হোপ ও রিজেন্ট হীরা কোন খনি থেকে প্রাপ্ত?", ["পান্না", "গোলকোন্ডা", "মাজগাঁও", "কোলার"], 1, "তেলেঙ্গানার গোলকোন্ডা খনি (এখন নিঃশেষিত)।"),
  pyq("SSC GD · 2023 · Shift 2", "ভারতের দীর্ঘতম প্রাকৃতিক গ্যাস পাইপলাইন কোনটি?", ["KG-D6", "HBJ পাইপলাইন", "জামনগর–লোনি", "সালায়া–মথুরা"], 1, "হাজিরা–বিজয়পুর–জগদীশপুর (HBJ) পাইপলাইন।"),
  prac("জিওলজিক্যাল সার্ভে অব ইন্ডিয়া (GSI) কত সালে প্রতিষ্ঠিত হয়?", ["1835", "1851", "1901", "1947"], 1, "1851 সালে GSI প্রতিষ্ঠিত হয়।"),
  prac("কোন লৌহ আকরিকে লোহার পরিমাণ সর্বাধিক (~72%)?", ["হেমাটাইট", "ম্যাগনেটাইট", "লিমোনাইট", "সিডারাইট"], 1, "ম্যাগনেটাইট (~72%) সর্বোত্তম মানের।"),
  prac("কোল ইন্ডিয়া লিমিটেড (CIL)-এর সদর দপ্তর কোথায়?", ["রাঁচি", "ধানবাদ", "কলকাতা", "নয়াদিল্লি"], 2, "CIL সদর দপ্তর কলকাতায় (ONGC দেরাদুন, NMDC হায়দরাবাদ)।"),
  prac("ভারতের কয়লার প্রায় কত শতাংশ গন্ডোয়ানা শিলায় পাওয়া যায়?", ["50%", "75%", "98%", "20%"], 2, "~98% গন্ডোয়ানা ও ~2% টারশিয়ারি শিলায়।"),
  prac("ওড়িশার কোন উপত্যকা ভারতের ~95% ক্রোমাইট উৎপাদন করে?", ["ইব উপত্যকা", "সুকিন্দা উপত্যকা", "সাইলেন্ট ভ্যালি", "কাংড়া উপত্যকা"], 1, "জাজপুর জেলার সুকিন্দা উপত্যকা।"),
];

export const INDGEO_CH7 = {
  id: "ch-indgeo-07",
  moduleId: "mod-indian-geography",
  slug: "mineral-resources",
  chapterNumber: 7,
  sortOrder: 70,
  readTimeMinutes: 28,
  title: "Mineral Resources of India",
  summary:
    "The Peninsular Plateau — especially the Chotanagpur Plateau ('Mineral Heartland of India') — holds India's richest mineral reserves. This chapter covers metallic, non-metallic, coal, petroleum, natural gas, and nuclear minerals with key PSUs and refineries.",
  contentHtml: CH7_EN_HTML,
  keyTakeaways: CH7_EN_TAKEAWAYS,
  quiz: CH7_QUIZ_EN,
  bnContent: {
    title: "ভারতের খনিজ সম্পদ",
    summary:
      "ছোটনাগপুর মালভূমি ('ভারতের খনিজ হৃদপিণ্ড') সহ উপদ্বীপীয় মালভূমি ভারতের খনিজ ভাণ্ডার। এই অধ্যায়ে ধাতব, অধাতব, কয়লা, পেট্রোলিয়াম, প্রাকৃতিক গ্যাস ও পারমাণবিক খনিজ সম্পদ আলোচনা করা হয়েছে।",
    contentHtml: CH7_BN_HTML,
    keyTakeaways: CH7_BN_TAKEAWAYS,
    quiz: CH7_QUIZ_BN,
  },
};

// ===========================================================================
// CHAPTER 8 — Major Industries of India (PDF p. 109–118, sections 8.1–8.8)
// FULL 1:1 EN + BN + ALL TABLES + FULL QUICK MCQ RECALL (p. 116–118)
// ===========================================================================

const CH8_EN_HTML = `<div class="hand-sheet">
  [[visual:indgeo-industries-map]]
  <h2 class="hand-sec">8.1 Iron &amp; Steel Industry — &lsquo;Mother Industry&rsquo;</h2>
  <div class="hand-sticky">
    <span class="hand-sticky-title">REMEMBER · Iron &amp; Steel Overview</span>
    Backbone of all industries. India = <strong>2nd largest steel producer</strong> (after China, surpassing Japan, 2023). Raw materials: iron ore, coking coal, limestone, manganese, dolomite, water. Public PSU: <strong>SAIL</strong>.
  </div>
  <h3 class="hand-sub">Public Sector Steel Plants (SAIL / RINL)</h3>
  <table class="hand-table">
    <thead><tr><th>Plant</th><th>Location</th><th>Foreign Collaboration</th><th>Special Note</th></tr></thead>
    <tbody>
      <tr><td><strong>Bhilai Steel Plant</strong></td><td>Durg, Chhattisgarh</td><td>Soviet (Russian) — 1959</td><td>Largest integrated steel plant; rails &amp; structural steel</td></tr>
      <tr><td><strong>Durgapur Steel Plant</strong></td><td>West Bengal</td><td>British — 1959</td><td>—</td></tr>
      <tr><td><strong>Rourkela Steel Plant</strong></td><td>Sundargarh, Odisha</td><td>German (W. German) — 1959</td><td>FIRST to use LD (oxygen) converter process</td></tr>
      <tr><td><strong>Bokaro Steel Plant</strong></td><td>Bokaro, Jharkhand</td><td>Soviet — 1964</td><td><strong>LARGEST SAIL plant</strong>; &ldquo;Steel City&rdquo;</td></tr>
      <tr><td><strong>IISCO Steel Plant</strong></td><td>Burnpur, Asansol, WB</td><td>Pre-independence</td><td><strong>OLDEST SAIL plant</strong></td></tr>
      <tr><td><strong>Visakhapatnam / RINL</strong></td><td>Andhra Pradesh</td><td>Soviet collaboration</td><td><strong>ONLY coastal steel plant in India</strong>; Bailadila iron ore</td></tr>
      <tr><td><strong>Salem Steel Plant</strong></td><td>Tamil Nadu</td><td>SAIL</td><td>Stainless steel</td></tr>
    </tbody>
  </table>
  <h3 class="hand-sub">Private Sector Steel Plants</h3>
  <table class="hand-table">
    <thead><tr><th>Company</th><th>Key Plants</th><th>Notable Facts</th></tr></thead>
    <tbody>
      <tr><td><strong>Tata Steel</strong></td><td>Jamshedpur, Jharkhand (&ldquo;Tatanagar / Steel City&rdquo;)</td><td><strong>Oldest (1907) &amp; first steel plant</strong> in India (Jamsetji Tata)</td></tr>
      <tr><td><strong>JSW Steel</strong></td><td>Bellary-Hospet, Vijayanagar (KA); Dolvi (MH)</td><td>Largest private steel company by capacity</td></tr>
      <tr><td><strong>AM/NS India</strong></td><td>Hazira, Surat, Gujarat (formerly Essar Steel)</td><td>Major flat steel producer</td></tr>
      <tr><td><strong>JSPL</strong></td><td>Raigarh (CG); Angul (OD); Patratu (JH)</td><td>Integrated steel and power</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">8.2 Textile Industry</h2>
  <p><strong>Largest industry by employment</strong> (after agriculture). India is <strong>2nd largest textile exporter</strong> (after China); ~7% industry output &amp; ~12% export earnings.</p>
  <h3 class="hand-sub">Cotton Textile — Key Centres</h3>
  <table class="hand-table">
    <thead><tr><th>Centre</th><th>State</th><th>Nickname / Notes</th></tr></thead>
    <tbody>
      <tr><td><strong>Mumbai</strong></td><td>Maharashtra</td><td>&ldquo;Manchester of India&rdquo; / &ldquo;Cottonopolis of India&rdquo;; 1st modern cotton mill (1854)</td></tr>
      <tr><td><strong>Ahmedabad</strong></td><td>Gujarat</td><td>&ldquo;Manchester of East&rdquo;; largest cotton centre (Sabarmati banks)</td></tr>
      <tr><td><strong>Coimbatore</strong></td><td>Tamil Nadu</td><td>&ldquo;Manchester of South India&rdquo;</td></tr>
      <tr><td><strong>Kanpur</strong></td><td>UP</td><td>Cotton and wool textiles</td></tr>
      <tr><td><strong>Surat, Bharuch</strong></td><td>Gujarat</td><td>Cotton and synthetic textile hub</td></tr>
      <tr><td><strong>Nagpur, Pune, Solapur</strong></td><td>Maharashtra</td><td>Important cotton centres</td></tr>
    </tbody>
  </table>
  <h3 class="hand-sub">Jute Textile Industry</h3>
  <ul class="hand-list hand-check">
    <li>India is world&apos;s <strong>LARGEST PRODUCER &amp; EXPORTER</strong> of jute products.</li>
    <li><strong>Golden Fibre Belt:</strong> Hugli River basin (WB) — Rishra, Serampore, Barrackpore, Uluberia, Hooghly, Naihati.</li>
    <li><strong>First jute mill:</strong> <strong>Rishra, West Bengal (1855)</strong>.</li>
  </ul>
  <h3 class="hand-sub">Silk Textile Industry</h3>
  <table class="hand-table">
    <thead><tr><th>Centre</th><th>State</th><th>Notable Features</th></tr></thead>
    <tbody>
      <tr><td><strong>Mysuru (Mysore)</strong></td><td>Karnataka</td><td>&ldquo;Silk City of India&rdquo;; largest silk state (Ramanagara)</td></tr>
      <tr><td><strong>Varanasi</strong></td><td>UP</td><td>Banarasi silk (GI tagged)</td></tr>
      <tr><td><strong>Murshidabad / Bishnupur</strong></td><td>WB</td><td>Murshidabad silk; Baluchari saree</td></tr>
      <tr><td><strong>Sualkuchi</strong></td><td>Assam</td><td><strong>Muga silk</strong> (golden silk — unique to Assam, GI tagged); Eri</td></tr>
      <tr><td><strong>Kanchipuram</strong></td><td>Tamil Nadu</td><td>Kanchipuram silk (GI tagged)</td></tr>
    </tbody>
  </table>
  <h3 class="hand-sub">Wool Textile Industry</h3>
  <table class="hand-table">
    <thead><tr><th>Centre</th><th>State / UT</th><th>Notable Features</th></tr></thead>
    <tbody>
      <tr><td><strong>Bikaner, Jodhpur, Jaipur</strong></td><td>Rajasthan</td><td>Largest wool-producing state; carpet exports</td></tr>
      <tr><td><strong>Amritsar, Ludhiana</strong></td><td>Punjab</td><td>Woollens and blankets</td></tr>
      <tr><td><strong>Ladakh (Changthangi Goat)</strong></td><td>J&amp;K / Ladakh</td><td><strong>PASHMINA</strong> (Cashmere) wool (GI tagged)</td></tr>
      <tr><td><strong>Agra, Mirzapur, Bhadohi</strong></td><td>UP</td><td>Hand-knotted carpet weaving export hub</td></tr>
      <tr><td><strong>Kullu</strong></td><td>Himachal Pradesh</td><td>Kullu shawls</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">8.3 Cement Industry</h2>
  <ul class="hand-list hand-arrow">
    <li>India = <strong>2nd largest cement producer</strong> (after China). Raw materials: limestone (primary), gypsum, coal, silica, alumina.</li>
    <li><strong>First cement factory:</strong> <strong>1904 at Chennai (Madras)</strong>. <strong>Largest cluster:</strong> <strong>Satna (MP)</strong>.</li>
    <li><strong>Major States:</strong> Rajasthan, MP, CG, AP, Telangana, Karnataka, Gujarat, TN. <strong>Largest company:</strong> <strong>UltraTech Cement</strong> (Aditya Birla); others: ACC, Ambuja, Shree, Ramco.</li>
  </ul>

  <h2 class="hand-sec">8.4 Sugar Industry</h2>
  <p>World&apos;s <strong>largest producer of sugarcane &amp; consumer of sugar</strong>; <strong>2nd largest sugar producer</strong> (after Brazil). Weight-losing raw material &rarr; mills located near sugarcane fields.</p>
  <table class="hand-table">
    <thead><tr><th>State</th><th>Region</th><th>Notes</th></tr></thead>
    <tbody>
      <tr><td><strong>Uttar Pradesh (Largest)</strong></td><td>Western UP (Saharanpur, Muzaffarnagar, Meerut, Ghaziabad)</td><td>Largest number of sugar mills</td></tr>
      <tr><td><strong>Maharashtra (2nd)</strong></td><td>Pune, Satara, Kolhapur, Solapur, Sangli, Nashik (&ldquo;Sugar Bowl of MH&rdquo;)</td><td>Higher productivity/ha; sometimes overtakes UP</td></tr>
      <tr><td><strong>Karnataka</strong></td><td>Belgaum, Bijapur, Mandya</td><td>—</td></tr>
      <tr><td><strong>Tamil Nadu</strong></td><td>Coimbatore, Tirunelveli, Thanjavur</td><td>—</td></tr>
      <tr><td><strong>Bihar</strong></td><td>Champaran, Muzaffarpur</td><td>Declining due to old mills</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">8.5 Petrochemical Industry</h2>
  <p>Petroleum/natural gas based (plastics, synthetic rubber, polyester/nylon, fertilizers, detergents, dyes, medicines).</p>
  <table class="hand-table">
    <thead><tr><th>Centre</th><th>State</th><th>Notes</th></tr></thead>
    <tbody>
      <tr><td><strong>Jamnagar</strong></td><td>Gujarat</td><td>Reliance; <strong>LARGEST PETROCHEMICAL COMPLEX IN ASIA</strong></td></tr>
      <tr><td><strong>Vadodara (Baroda)</strong></td><td>Gujarat</td><td>IPCL (now Reliance); major hub</td></tr>
      <tr><td><strong>Hazira (Surat)</strong></td><td>Gujarat</td><td>ONGC, Essar</td></tr>
      <tr><td><strong>Haldia</strong></td><td>West Bengal</td><td>HPCL, IOC; eastern India&apos;s petrochemical hub</td></tr>
      <tr><td><strong>Panvel / Thane</strong></td><td>Maharashtra</td><td>BPCL and major chemical units</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">8.6 Automobile Industry</h2>
  <p><strong>3rd largest automobile market</strong> (after USA &amp; China); <strong>LARGEST 2-wheeler producer</strong> globally; 3rd largest heavy vehicle producer.</p>
  <table class="hand-table">
    <thead><tr><th>Hub</th><th>State</th><th>Key Companies / Notes</th></tr></thead>
    <tbody>
      <tr><td><strong>Chennai</strong></td><td>Tamil Nadu</td><td><strong>&ldquo;DETROIT OF INDIA&rdquo;</strong>; Hyundai, BMW, Renault-Nissan, Ashok Leyland, Royal Enfield (Oragadam)</td></tr>
      <tr><td><strong>Pune</strong></td><td>Maharashtra</td><td>Tata Motors, Bajaj Auto, Mercedes-Benz, Volkswagen, Fiat</td></tr>
      <tr><td><strong>Gurgaon / Manesar</strong></td><td>Haryana</td><td><strong>MARUTI SUZUKI</strong> — largest passenger car plant</td></tr>
      <tr><td><strong>Jamshedpur</strong></td><td>Jharkhand</td><td>Tata Motors — commercial vehicles</td></tr>
      <tr><td><strong>Hosur</strong></td><td>Tamil Nadu</td><td>Royal Enfield; TVS Motors</td></tr>
      <tr><td><strong>Pithampur</strong></td><td>MP</td><td>Force Motors; Eicher</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">8.7 Information Technology (IT) Industry</h2>
  <p>India is world&apos;s <strong>largest IT services exporter</strong> (~8% of GDP).</p>
  <table class="hand-table">
    <thead><tr><th>Hub</th><th>State</th><th>Nickname / Notes</th></tr></thead>
    <tbody>
      <tr><td><strong>Bengaluru</strong></td><td>Karnataka</td><td><strong>&ldquo;Silicon Valley of India&rdquo;</strong>; Infosys, Wipro HQ</td></tr>
      <tr><td><strong>Hyderabad</strong></td><td>Telangana</td><td><strong>&ldquo;Cyberabad&rdquo;</strong>; HITEC City; Microsoft, Google, Amazon</td></tr>
      <tr><td><strong>Chennai</strong></td><td>Tamil Nadu</td><td>IT + auto hub; Cognizant India HQ</td></tr>
      <tr><td><strong>Pune</strong></td><td>Maharashtra</td><td>TCS, Infosys, Wipro campuses</td></tr>
      <tr><td><strong>Mumbai</strong></td><td>Maharashtra</td><td>Financial + IT hub; TCS HQ</td></tr>
      <tr><td><strong>NCR (Noida, Gurgaon)</strong></td><td>Delhi NCR</td><td>HCL, Adobe, Samsung R&amp;D; Cyber City</td></tr>
      <tr><td><strong>Thiruvananthapuram</strong></td><td>Kerala</td><td><strong>Technopark — FIRST IT Park in India</strong></td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">8.8 Pharmaceutical Industry</h2>
  <p>India is the <strong>&ldquo;Pharmacy of the World&rdquo;</strong> — largest generic medicine producer (~20% of global generic exports; 3rd by volume).</p>
  <table class="hand-table">
    <thead><tr><th>Hub</th><th>State</th><th>Notable Companies / Notes</th></tr></thead>
    <tbody>
      <tr><td><strong>Hyderabad</strong></td><td>Telangana</td><td><strong>&ldquo;Pharma Capital of India&rdquo;</strong>; Genome Valley; Dr. Reddy&apos;s, Aurobindo HQ</td></tr>
      <tr><td><strong>Ahmedabad</strong></td><td>Gujarat</td><td>Zydus Cadila, Torrent; Gujarat = largest pharma state by production</td></tr>
      <tr><td><strong>Mumbai</strong></td><td>Maharashtra</td><td>Cipla, Lupin, Wockhardt HQ</td></tr>
      <tr><td><strong>Bengaluru</strong></td><td>Karnataka</td><td><strong>Biocon</strong> (largest biopharma); Strides</td></tr>
      <tr><td><strong>Visakhapatnam</strong></td><td>AP</td><td>Major API (Active Pharmaceutical Ingredient) hub</td></tr>
      <tr><td><strong>Baddi</strong></td><td>Himachal Pradesh</td><td>Largest pharma manufacturing cluster (tax incentives)</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">&#9889; Quick MCQ Recall — Major Industries (p. 116–118)</h3>
  <table class="hand-table">
    <thead><tr><th>Fact / Question</th><th>Answer</th></tr></thead>
    <tbody>
      <tr><td>&ldquo;Mother Industry&rdquo; / India&apos;s steel rank</td><td>Iron &amp; Steel / 2nd (after China)</td></tr>
      <tr><td>First / Oldest private steel plant</td><td>Tata Steel, Jamshedpur (1907, Jamsetji Tata)</td></tr>
      <tr><td>Largest SAIL / Integrated plant</td><td>Bokaro (JH) / Bhilai (CG)</td></tr>
      <tr><td>Soviet / British / German SAIL plants</td><td>Bhilai + Bokaro / Durgapur / Rourkela</td></tr>
      <tr><td>First LD converter / Only coastal steel plant</td><td>Rourkela / Vizag Steel (RINL, AP)</td></tr>
      <tr><td>Largest private steel company</td><td>JSW Steel</td></tr>
      <tr><td>Largest industry by employment (after agri)</td><td>Textile industry</td></tr>
      <tr><td>Manchester of India / East / South</td><td>Mumbai / Ahmedabad / Coimbatore (TN)</td></tr>
      <tr><td>First jute mill / largest jute producer</td><td>Rishra, WB (1855) / India</td></tr>
      <tr><td>Silk City / Muga / Pashmina / Kanchipuram</td><td>Mysuru / Assam (GI) / Ladakh (GI) / Tamil Nadu (GI)</td></tr>
      <tr><td>Cement rank / 1st factory / largest cluster / co.</td><td>2nd / Chennai (1904) / Satna (MP) / UltraTech</td></tr>
      <tr><td>Sugarcane / sugar rank / top state</td><td>1st / 2nd (after Brazil) / Uttar Pradesh</td></tr>
      <tr><td>Largest petrochemical complex in Asia</td><td>Jamnagar, Gujarat (Reliance)</td></tr>
      <tr><td>Silicon Valley / Cyberabad / Detroit of India</td><td>Bengaluru / Hyderabad / Chennai</td></tr>
      <tr><td>First IT Park in India</td><td>Technopark, Thiruvananthapuram (Kerala)</td></tr>
      <tr><td>Pharmacy of the World / Pharma Capital</td><td>India / Hyderabad</td></tr>
      <tr><td>Largest biopharma company</td><td>Biocon (Bengaluru)</td></tr>
      <tr><td>Largest 2-wheeler producer / Auto market rank</td><td>India / 3rd (after USA, China)</td></tr>
      <tr><td>Largest passenger car company</td><td>Maruti Suzuki (Gurgaon/Manesar, Haryana)</td></tr>
    </tbody>
  </table>
</div>`;

const CH8_BN_HTML = `<div class="hand-sheet">
  [[visual:indgeo-industries-map]]
  <h2 class="hand-sec">8.1 লৌহ ও ইস্পাত শিল্প — &lsquo;মাদার ইন্ডাস্ট্রি&rsquo;</h2>
  <p>ভারত বিশ্বে <strong>২য় বৃহত্তম ইস্পাত উৎপাদক</strong> (চীনের পর, 2023)। সরকারি সংস্থা: <strong>SAIL</strong>।</p>
  <table class="hand-table">
    <thead><tr><th>কারখানা</th><th>অবস্থান</th><th>সহযোগিতা ও বিশেষত্ব</th></tr></thead>
    <tbody>
      <tr><td><strong>ভিলাই</strong></td><td>দুর্গ, ছত্তিশগড়</td><td>সোভিয়েত (1959) — বৃহত্তম সংহত ইস্পাত কারখানা</td></tr>
      <tr><td><strong>দুর্গাপুর</strong></td><td>পশ্চিমবঙ্গ</td><td>ব্রিটিশ (1959)</td></tr>
      <tr><td><strong>রাউরকেলা</strong></td><td>সুন্দরগড়, ওড়িশা</td><td>পশ্চিম জার্মান (1959) — ১ম LD অক্সিজেন কনভার্টার</td></tr>
      <tr><td><strong>বোকারো</strong></td><td>ঝাড়খণ্ড</td><td>সোভিয়েত (1964) — <strong>বৃহত্তম SAIL প্ল্যান্ট</strong></td></tr>
      <tr><td><strong>IISCO</strong></td><td>বার্নপুর, আসানসোল (WB)</td><td>প্রাচীনতম SAIL প্ল্যান্ট</td></tr>
      <tr><td><strong>বিশাখাপত্তনম / RINL</strong></td><td>অন্ধ্রপ্রদেশ</td><td>সোভিয়েত — <strong>একমাত্র উপকূলীয় ইস্পাত কারখানা</strong></td></tr>
      <tr><td><strong>সালেম</strong></td><td>তামিলনাড়ু</td><td>স্টেইনলেস স্টিল</td></tr>
      <tr><td><strong>টাটা স্টিল (বেসরকারি)</strong></td><td>জামশেদপুর, JH</td><td><strong>1907 — ভারতের ১ম ও প্রাচীনতম</strong></td></tr>
      <tr><td><strong>JSW / AM-NS / JSPL</strong></td><td>বিজয়নগর / হাজিরা / রায়গড়</td><td>JSW = বৃহত্তম বেসরকারি ইস্পাত সংস্থা</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">8.2 বস্ত্র শিল্প</h2>
  <table class="hand-table">
    <thead><tr><th>উপ-শিল্প</th><th>প্রধান কেন্দ্র ও বিশেষত্ব</th></tr></thead>
    <tbody>
      <tr><td><strong>কার্পাস বস্ত্র</strong></td><td><strong>মুম্বাই</strong> (&ldquo;ভারতের ম্যানচেস্টার/কটনোপলিস&rdquo;, ১ম মিল 1854), <strong>আহমেদাবাদ</strong> (&ldquo;প্রাচ্যের ম্যানচেস্টার&rdquo;), <strong>কোয়েম্বাটোর</strong> (&ldquo;দক্ষিণ ভারতের ম্যানচেস্টার&rdquo;), কানপুর, সুরাট</td></tr>
      <tr><td><strong>পাট শিল্প</strong></td><td>ভারত বিশ্বে ১ম; হুগলি নদীর তীরে <strong>গোল্ডেন ফাইবার বেল্ট</strong>; ১ম পাটকল: <strong>রিষড়া, WB (1855)</strong></td></tr>
      <tr><td><strong>রেশম শিল্প</strong></td><td><strong>মাইসুরু</strong> (&ldquo;সিল্ক সিটি&rdquo;), বারাণসী (GI), মুর্শিদাবাদ/বিষ্ণুপুর, সুয়ালকুচি (আসাম — <strong>মুগা সিল্ক GI</strong>), কাঞ্চিপুরম (GI)</td></tr>
      <tr><td><strong>পশম শিল্প</strong></td><td>রাজস্থান (১ম), লুধিয়ানা/অমৃতসর, লাদাখ (<strong>পশমিনা — চাংথাঙ্গি ছাগল, GI</strong>), আগ্রা/মির্জাপুর/ভাদোহি (কার্পেট), কুলু শাল</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">8.3 সিমেন্ট শিল্প</h2>
  <ul class="hand-list hand-arrow">
    <li>ভারত বিশ্বে <strong>২য় বৃহত্তম সিমেন্ট উৎপাদক</strong> (চীনের পর)। কাঁচামাল: চুনাপাথর (প্রধান), জিপসাম, কয়লা, সিলিকা ও অ্যালুমিনা।</li>
    <li><strong>১ম সিমেন্ট কারখানা:</strong> <strong>1904, চেন্নাই (মাদ্রাজ)</strong>। <strong>বৃহত্তম ক্লাস্টার:</strong> <strong>সাতনা (MP)</strong>।</li>
    <li><strong>প্রধান রাজ্য:</strong> রাজস্থান, MP, CG, AP, তেলেঙ্গানা, কর্ণাটক, গুজরাট, TN। <strong>বৃহত্তম সংস্থা:</strong> <strong>UltraTech Cement</strong>; অন্যান্য: ACC, Ambuja, Shree, Ramco।</li>
  </ul>

  <h2 class="hand-sec">8.4 চিনি শিল্প</h2>
  <p>ভারত বিশ্বে <strong>আখ উৎপাদন ও চিনি ভোগে ১ম</strong>; চিনি উৎপাদনে <strong>২য় বৃহত্তম</strong> (ব্রাজিলের পর)। ওজন-হ্রাসকারী কাঁচামাল হওয়ায় কলগুলো আখক্ষেতের কাছে গড়ে ওঠে।</p>
  <table class="hand-table">
    <thead><tr><th>রাজ্য</th><th>অঞ্চল</th><th>বিশেষত্ব</th></tr></thead>
    <tbody>
      <tr><td><strong>উত্তরপ্রদেশ (১ম)</strong></td><td>পশ্চিম UP (সাহারানপুর, মুজফফরনগর, মিরাট, গাজিয়াবাদ)</td><td>সর্বাধিক সংখ্যক চিনিকল</td></tr>
      <tr><td><strong>মহারাষ্ট্র (২য়)</strong></td><td>পুনে, সাতারা, কোলহাপুর, সোলাপুর, সাংলি, নাসিক</td><td>হেক্টর প্রতি অধিক উৎপাদনশীলতা; কখনও UP-কে অতিক্রম করে</td></tr>
      <tr><td><strong>কর্ণাটক</strong></td><td>বেলগাঁও, বিজাপুর, মান্ড্যা</td><td>—</td></tr>
      <tr><td><strong>তামিলনাড়ু</strong></td><td>কোয়েম্বাটোর, তিরুনেলভেলি, তাঞ্জাভুর</td><td>—</td></tr>
      <tr><td><strong>বিহার</strong></td><td>চম্পারণ, মুজফফরপুর</td><td>পুরনো কলের কারণে হ্রাসমান</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">8.5 পেট্রোরসায়ন শিল্প</h2>
  <p>পেট্রোলিয়াম ও প্রাকৃতিক গ্যাস ভিত্তিক (প্লাস্টিক, কৃত্রিম রবার, পলিয়েস্টার/নাইলন, সার, ডিটারজেন্ট, রং ও ওষুধ)।</p>
  <table class="hand-table">
    <thead><tr><th>কেন্দ্র</th><th>রাজ্য</th><th>বিশেষত্ব</th></tr></thead>
    <tbody>
      <tr><td><strong>জামনগর</strong></td><td>গুজরাট</td><td>রিলায়েন্স — <strong>এশিয়ার বৃহত্তম পেট্রোরসায়ন কমপ্লেক্স</strong></td></tr>
      <tr><td><strong>ভাদোদরা (বরোদা)</strong></td><td>গুজরাট</td><td>IPCL (বর্তমানে রিলায়েন্স); প্রধান কেন্দ্র</td></tr>
      <tr><td><strong>হাজিরা (সুরাট)</strong></td><td>গুজরাট</td><td>ONGC, Essar</td></tr>
      <tr><td><strong>হলদিয়া</strong></td><td>পশ্চিমবঙ্গ</td><td>HPCL, IOC; পূর্ব ভারতের প্রধান কেন্দ্র</td></tr>
      <tr><td><strong>পানভেল / থানে</strong></td><td>মহারাষ্ট্র</td><td>BPCL ও প্রধান রাসায়নিক ইউনিট</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">8.6 অটোমোবাইল শিল্প</h2>
  <p>বিশ্বে <strong>৩য় বৃহত্তম অটোমোবাইল বাজার</strong> (USA ও চীনের পর); <strong>বৃহত্তম ২-চাকা উৎপাদক</strong> ও ৩য় বৃহত্তম ভারী যানবাহন উৎপাদক।</p>
  <table class="hand-table">
    <thead><tr><th>কেন্দ্র</th><th>রাজ্য</th><th>প্রধান সংস্থা / বিশেষত্ব</th></tr></thead>
    <tbody>
      <tr><td><strong>চেন্নাই</strong></td><td>তামিলনাড়ু</td><td><strong>&ldquo;ভারতের ডেট্রয়েট&rdquo;</strong>; Hyundai, BMW, Renault-Nissan, Ashok Leyland, Royal Enfield</td></tr>
      <tr><td><strong>পুনে</strong></td><td>মহারাষ্ট্র</td><td>Tata Motors, Bajaj Auto, Mercedes-Benz, Volkswagen, Fiat</td></tr>
      <tr><td><strong>গুড়গাঁও / মানেসর</strong></td><td>হরিয়ানা</td><td><strong>মারুতি সুজুকি</strong> — বৃহত্তম যাত্রীবাহী গাড়ি কারখানা</td></tr>
      <tr><td><strong>জামশেদপুর</strong></td><td>ঝাড়খণ্ড</td><td>Tata Motors — বাণিজ্যিক যানবাহন</td></tr>
      <tr><td><strong>হোসুর</strong></td><td>তামিলনাড়ু</td><td>Royal Enfield, TVS Motors</td></tr>
      <tr><td><strong>পিথমপুর</strong></td><td>MP</td><td>Force Motors, Eicher</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">8.7 তথ্যপ্রযুক্তি (IT) শিল্প</h2>
  <p>ভারত বিশ্বের <strong>বৃহত্তম IT পরিষেবা রপ্তানিকারক</strong> (~8% GDP)।</p>
  <table class="hand-table">
    <thead><tr><th>কেন্দ্র</th><th>রাজ্য</th><th>উপনাম ও বিশেষত্ব</th></tr></thead>
    <tbody>
      <tr><td><strong>বেঙ্গালুরু</strong></td><td>কর্ণাটক</td><td><strong>&ldquo;ভারতের সিলিকন ভ্যালি&rdquo;</strong>; Infosys, Wipro HQ</td></tr>
      <tr><td><strong>হায়দরাবাদ</strong></td><td>তেলেঙ্গানা</td><td><strong>&ldquo;সাইবারাবাদ&rdquo;</strong>; HITEC City; Microsoft, Google, Amazon</td></tr>
      <tr><td><strong>চেন্নাই</strong></td><td>তামিলনাড়ু</td><td>IT ও অটো হাব; Cognizant India HQ</td></tr>
      <tr><td><strong>পুনে</strong></td><td>মহারাষ্ট্র</td><td>TCS, Infosys, Wipro ক্যাম্পাস</td></tr>
      <tr><td><strong>মুম্বাই</strong></td><td>মহারাষ্ট্র</td><td>অর্থনৈতিক ও IT হাব; TCS HQ</td></tr>
      <tr><td><strong>NCR (নয়ডা, গুড়গাঁও)</strong></td><td>দিল্লি NCR</td><td>HCL, Adobe, Samsung R&amp;D; Cyber City</td></tr>
      <tr><td><strong>তিরুবনন্তপুরম</strong></td><td>কেরালা</td><td><strong>টেকনোপার্ক — ভারতের ১ম IT পার্ক</strong></td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">8.8 ফার্মাসিউটিক্যাল শিল্প</h2>
  <p>ভারত হল <strong>&ldquo;বিশ্বের ফার্মেসি&rdquo;</strong> — বৃহত্তম জেনেরিক ওষুধ উৎপাদক (~20% বৈশ্বিক জেনেরিক রপ্তানি; পরিমাণে ৩য়)।</p>
  <table class="hand-table">
    <thead><tr><th>কেন্দ্র</th><th>রাজ্য</th><th>উল্লেখযোগ্য সংস্থা / বিশেষত্ব</th></tr></thead>
    <tbody>
      <tr><td><strong>হায়দরাবাদ</strong></td><td>তেলেঙ্গানা</td><td><strong>&ldquo;ভারতের ফার্মা রাজধানী&rdquo;</strong>; Genome Valley; Dr. Reddy&apos;s, Aurobindo HQ</td></tr>
      <tr><td><strong>আহমেদাবাদ</strong></td><td>গুজরাট</td><td>Zydus Cadila, Torrent; উৎপাদনে গুজরাট ১ম রাজ্য</td></tr>
      <tr><td><strong>মুম্বাই</strong></td><td>মহারাষ্ট্র</td><td>Cipla, Lupin, Wockhardt HQ</td></tr>
      <tr><td><strong>বেঙ্গালুরু</strong></td><td>কর্ণাটক</td><td><strong>বায়োকন (Biocon)</strong> (বৃহত্তম বায়োফার্মা); Strides</td></tr>
      <tr><td><strong>বিশাখাপত্তনম</strong></td><td>AP</td><td>প্রধান API কেন্দ্র</td></tr>
      <tr><td><strong>বদ্দি</strong></td><td>হিমাচল প্রদেশ</td><td>বৃহত্তম ফার্মা ম্যানুফ্যাকচারিং ক্লাস্টার</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">&#9889; দ্রুত MCQ পুনরাবৃত্তি (p. 116–118)</h3>
  <table class="hand-table">
    <thead><tr><th>তথ্য</th><th>উত্তর</th></tr></thead>
    <tbody>
      <tr><td>মাদার ইন্ডাস্ট্রি / ভারতের ১ম ইস্পাত কারখানা</td><td>লৌহ-ইস্পাত / টাটা স্টিল (1907)</td></tr>
      <tr><td>সোভিয়েত / ব্রিটিশ / জার্মান SAIL প্ল্যান্ট</td><td>ভিলাই-বোকারো / দুর্গাপুর / রাউরকেলা</td></tr>
      <tr><td>১ম পাটকল / ১ম সিমেন্ট / ১ম IT পার্ক</td><td>রিষড়া (1855) / চেন্নাই (1904) / টেকনোপার্ক (কেরালা)</td></tr>
      <tr><td>সিলিকন ভ্যালি / ডেট্রয়েট / ফার্মা রাজধানী</td><td>বেঙ্গালুরু / চেন্নাই / হায়দরাবাদ</td></tr>
    </tbody>
  </table>
</div>`;

const CH8_EN_TAKEAWAYS = [
  "Iron & steel = 'Mother Industry'; India = 2nd largest steel producer.",
  "First steel plant: Tata Steel, Jamshedpur (1907).",
  "Mumbai = 'Cottonopolis of India'; Ahmedabad = 'Manchester of the East'.",
  "Sugar: UP and Maharashtra lead production.",
  "Bengaluru = 'Silicon Valley of India' (IT hub).",
  "India = 'Pharmacy of the World' (largest generic drug supplier).",
];

const CH8_BN_TAKEAWAYS = [
  "লৌহ ও ইস্পাত = 'মাদার ইন্ডাস্ট্রি'; ভারত বিশ্বে ২য় বৃহত্তম ইস্পাত উৎপাদক।",
  "প্রথম ইস্পাত কারখানা: টাটা স্টিল, জামশেদপুর (1907)।",
  "মুম্বাই = 'ভারতের কটনোপলিস'; আহমেদাবাদ = 'প্রাচ্যের ম্যানচেস্টার'।",
  "চিনি: উত্তরপ্রদেশ ও মহারাষ্ট্র উৎপাদনে শীর্ষে।",
  "বেঙ্গালুরু = 'ভারতের সিলিকন ভ্যালি' (IT হাব)।",
  "ভারত = 'বিশ্বের ফার্মেসি' (জেনেরিক ওষুধের বৃহত্তম সরবরাহকারী)।",
];

const CH8_QUIZ_EN = [
  pyq("SSC CGL · 2023 · Shift 2", "Rourkela Steel Plant (Odisha) was established in 1959 with the collaboration of:", ["Soviet Union", "United Kingdom", "West Germany", "Japan"], 2, "Rourkela = German; Durgapur = British; Bhilai & Bokaro = Soviet."),
  pyq("RRB NTPC · 2021 · Shift 1", "Which is the ONLY coastal steel plant in India?", ["Salem", "Bokaro", "Visakhapatnam / RINL", "Durgapur"], 2, "Vizag Steel / RINL in Andhra Pradesh is India's only coastal steel plant."),
  pyq("SSC CHSL · 2022 · Shift 1", "Where was India's first jute mill established in 1855?", ["Howrah", "Rishra (WB)", "Serampore", "Barrackpore"], 1, "India's first jute mill opened at Rishra, West Bengal in 1855."),
  pyq("SSC CGL · 2022 · Shift 3", "Which city is known as the 'Detroit of India'?", ["Pune", "Gurgaon", "Chennai", "Jamshedpur"], 2, "Chennai is nicknamed the 'Detroit of India' for its massive auto cluster."),
  pyq("IB ACIO · 2021 · Shift 2", "India's FIRST IT Park, Technopark, is located in:", ["Bengaluru", "Hyderabad", "Thiruvananthapuram", "Pune"], 2, "Technopark in Thiruvananthapuram, Kerala is India's first IT park."),
  pyq("SSC MTS · 2023 · Shift 1", "Which city is nicknamed 'Manchester of South India'?", ["Madurai", "Coimbatore", "Salem", "Chennai"], 1, "Coimbatore (TN) = Manchester of South India; Ahmedabad = East; Mumbai = India."),
  pyq("RRB Group D · 2022 · Shift 1", "Muga silk (golden silk, GI tagged) is unique to which Indian state?", ["Karnataka", "West Bengal", "Assam", "Tamil Nadu"], 2, "Sualkuchi in Assam is famous for unique GI-tagged golden Muga silk."),
  pyq("SSC CPO · 2022 · Shift 2", "Which is the oldest (1907) steel plant in India?", ["IISCO Burnpur", "Tata Steel, Jamshedpur", "Bhilai", "Rourkela"], 1, "Tata Steel (1907) by Jamsetji Tata is India's first & oldest steel plant."),
  pyq("SSC CGL · 2021 · Shift 1", "Where was India's first cement factory established in 1904?", ["Satna", "Chennai (Madras)", "Porbandar", "Jaipur"], 1, "1904 at Chennai; Satna (MP) is now India's largest cement cluster."),
  pyq("SSC CHSL · 2023 · Shift 2", "Which city is known as the 'Pharma Capital of India'?", ["Ahmedabad", "Mumbai", "Hyderabad", "Baddi"], 2, "Hyderabad (Genome Valley) is the 'Pharma Capital of India'."),
  pyq("RRB NTPC · 2021 · Shift 2", "Which is the largest petrochemical complex in Asia?", ["Haldia", "Vadodara", "Jamnagar (Reliance)", "Hazira"], 2, "Reliance's Jamnagar complex in Gujarat is the largest in Asia."),
  pyq("SSC CGL · 2023 · Shift 1", "Pashmina (Cashmere) wool comes from the Changthangi goat found in:", ["Himachal Pradesh", "Ladakh", "Sikkim", "Arunachal Pradesh"], 1, "GI-tagged Pashmina comes from Changthangi goats of Ladakh."),
  pyq("SSC GD · 2023 · Shift 1", "Which SAIL plant is the largest in India?", ["Durgapur", "Rourkela", "Bokaro Steel Plant", "Salem"], 2, "Bokaro Steel Plant (Jharkhand, Soviet 1964) is the largest SAIL plant."),
  prac("Which steel plant was the first in India to adopt the LD (oxygen) converter process?", ["Bhilai", "Rourkela", "Bokaro", "IISCO"], 1, "Rourkela Steel Plant (Odisha) was the first to use the LD converter process."),
  prac("Which town in Himachal Pradesh is India's largest pharmaceutical manufacturing cluster?", ["Shimla", "Baddi", "Solan", "Dharamshala"], 1, "Baddi attracts major pharma manufacturers via tax incentives."),
  prac("What is India's global rank as a 2-wheeler automobile producer?", ["1st", "2nd", "3rd", "4th"], 0, "India is the world's largest 2-wheeler producer."),
  prac("Which is India's largest private sector steel company by capacity?", ["Tata Steel", "JSW Steel", "JSPL", "AM/NS India"], 1, "JSW Steel is India's largest private steel company by capacity."),
  prac("Which Indian state has the highest number of sugar mills?", ["Maharashtra", "Uttar Pradesh", "Karnataka", "Tamil Nadu"], 1, "Uttar Pradesh has the largest number of sugar mills in India."),
];

const CH8_QUIZ_BN = [
  pyq("SSC CGL · 2023 · Shift 2", "রাউরকেলা ইস্পাত কারখানা (1959) কোন দেশের সহযোগিতায় গড়ে ওঠে?", ["সোভিয়েত ইউনিয়ন", "ব্রিটেন", "পশ্চিম জার্মানি", "জাপান"], 2, "রাউরকেলা = জার্মানি; দুর্গাপুর = ব্রিটেন; ভিলাই ও বোকারো = সোভিয়েত।"),
  pyq("RRB NTPC · 2021 · Shift 1", "ভারতের একমাত্র উপকূলীয় ইস্পাত কারখানা কোনটি?", ["সালেম", "বোকারো", "বিশাখাপত্তনম / RINL", "দুর্গাপুর"], 2, "অন্ধ্রপ্রদেশের ভাইজাগ স্টিল / RINL।"),
  pyq("SSC CHSL · 2022 · Shift 1", "1855 সালে ভারতের প্রথম পাটকল কোথায় স্থাপিত হয়?", ["হাওড়া", "রিষড়া (WB)", "শ্রীরামপুর", "ব্যারাকপুর"], 1, "পশ্চিমবঙ্গের রিষড়ায়।"),
  pyq("SSC CGL · 2022 · Shift 3", "'ভারতের ডেট্রয়েট' নামে কোন শহর পরিচিত?", ["পুনে", "গুড়গাঁও", "চেন্নাই", "জামশেদপুর"], 2, "অটোমোবাইল হাব হিসেবে চেন্নাই পরিচিত।"),
  pyq("IB ACIO · 2021 · Shift 2", "ভারতের প্রথম IT পার্ক 'টেকনোপার্ক' কোথায়?", ["বেঙ্গালুরু", "হায়দরাবাদ", "তিরুবনন্তপুরম", "পুনে"], 2, "কেরালার তিরুবনন্তপুরমে।"),
  pyq("SSC MTS · 2023 · Shift 1", "'দক্ষিণ ভারতের ম্যানচেস্টার' কোন শহর?", ["মাদুরাই", "কোয়েম্বাটোর", "সালেম", "চেন্নাই"], 1, "তামিলনাড়ুর কোয়েম্বাটোর।"),
  pyq("RRB Group D · 2022 · Shift 1", "সোনালী 'মুগা সিল্ক' (GI) কোন রাজ্যের অনন্য সম্পদ?", ["কর্ণাটক", "পশ্চিমবঙ্গ", "আসাম", "তামিলনাড়ু"], 2, "আসামের সুয়ালকুচি মুগা সিল্কের জন্য বিখ্যাত।"),
  pyq("SSC CPO · 2022 · Shift 2", "ভারতের প্রাচীনতম (1907) ইস্পাত কারখানা কোনটি?", ["IISCO বার্নপুর", "টাটা স্টিল, জামশেদপুর", "ভিলাই", "রাউরকেলা"], 1, "জামশেদজি টাটা প্রতিষ্ঠিত টাটা স্টিল (1907)।"),
  pyq("SSC CGL · 2021 · Shift 1", "1904 সালে ভারতের প্রথম সিমেন্ট কারখানা কোথায় তৈরি হয়?", ["সাতনা", "চেন্নাই (মাদ্রাজ)", "পোরবন্দর", "জয়পুর"], 1, "1904 সালে চেন্নাইয়ে (মাদ্রাজ)।"),
  pyq("SSC CHSL · 2023 · Shift 2", "'ভারতের ফার্মা রাজধানী' কোন শহর?", ["আহমেদাবাদ", "মুম্বাই", "হায়দরাবাদ", "বদ্দি"], 2, "হায়দরাবাদ (জিনোম ভ্যালি)।"),
  pyq("RRB NTPC · 2021 · Shift 2", "এশিয়ার বৃহত্তম পেট্রোরসায়ন কমপ্লেক্স কোথায়?", ["হলদিয়া", "ভাদোদরা", "জামনগর (রিলায়েন্স)", "হাজিরা"], 2, "গুজরাটের জামনগর (রিলায়েন্স)।"),
  pyq("SSC CGL · 2023 · Shift 1", "পশমিনা উল পাওয়া যায় কোন অঞ্চলের চাংথাঙ্গি ছাগল থেকে?", ["হিমাচল", "লাদাখ", "সিকিম", "অরুণাচল"], 1, "লাদাখের চাংথাঙ্গি ছাগল থেকে।"),
  pyq("SSC GD · 2023 · Shift 1", "ভারতের বৃহত্তম SAIL ইস্পাত কারখানা কোনটি?", ["দুর্গাপুর", "রাউরকেলা", "বোকারো স্টিল প্ল্যান্ট", "সালেম"], 2, "ঝাড়খণ্ডের বোকারো স্টিল প্ল্যান্ট।"),
  prac("ভারতে প্রথম LD (অক্সিজেন) কনভার্টার প্রক্রিয়া ব্যবহার করে কোন প্ল্যান্ট?", ["ভিলাই", "রাউরকেলা", "বোকারো", "IISCO"], 1, "ওড়িশার রাউরকেলা প্ল্যান্ট।"),
  prac("হিমাচল প্রদেশের কোন শহর ভারতের বৃহত্তম ফার্মা ম্যানুফ্যাকচারিং ক্লাস্টার?", ["সিমলা", "বদ্দি", "সোলান", "ধর্মশালা"], 1, "বদ্দি।"),
  prac("২-চাকা গাড়ি উৎপাদনে বিশ্বে ভারতের স্থান কত?", ["1ম", "2য়", "3য়", "4র্থ"], 0, "ভারত বিশ্বের বৃহত্তম ২-চাকা উৎপাদক।"),
  prac("ক্ষমতার দিক থেকে ভারতের বৃহত্তম বেসরকারি ইস্পাত সংস্থা কোনটি?", ["টাটা স্টিল", "JSW স্টিল", "JSPL", "AM/NS"], 1, "JSW স্টিল।"),
  prac("কোন রাজ্যে চিনি কলের সংখ্যা সর্বাধিক?", ["মহারাষ্ট্র", "উত্তরপ্রদেশ", "কর্ণাটক", "তামিলনাড়ু"], 1, "উত্তরপ্রদেশে সর্বাধিক চিনি কল রয়েছে।"),
];

export const INDGEO_CH8 = {
  id: "ch-indgeo-08",
  moduleId: "mod-indian-geography",
  slug: "major-industries",
  chapterNumber: 8,
  sortOrder: 80,
  readTimeMinutes: 24,
  title: "Major Industries of India",
  summary:
    "India's industrial base spans heavy industries (steel, cement), resource-based industries (textiles, sugar), and knowledge/technology industries (IT, pharma). This chapter covers all 8 major industrial sectors with centres, nicknames, and key facts.",
  contentHtml: CH8_EN_HTML,
  keyTakeaways: CH8_EN_TAKEAWAYS,
  quiz: CH8_QUIZ_EN,
  bnContent: {
    title: "ভারতের প্রধান শিল্পসমূহ",
    summary:
      "ভারতের শিল্পভিত্তিতে ভারী শিল্প (ইস্পাত, সিমেন্ট), সম্পদভিত্তিক শিল্প (বস্ত্র, চিনি) এবং প্রযুক্তি শিল্প (IT, ফার্মা) অন্তর্ভুক্ত। এই অধ্যায়ে ৮টি প্রধান শিল্প ও কেন্দ্রসমূহ আলোচনা করা হয়েছে।",
    contentHtml: CH8_BN_HTML,
    keyTakeaways: CH8_BN_TAKEAWAYS,
    quiz: CH8_QUIZ_BN,
  },
};

// ===========================================================================
// CHAPTER 9 — National Parks, Sanctuaries & Biosphere Reserves (PDF p. 119–133)
// FULL 1:1 EN + BN + ALL STATE ROWS + ALL 34 SUPERLATIVES + FULL QUICK MCQ RECALL
// ===========================================================================

const CH9_EN_HTML = `<div class="hand-sheet">
  <div class="hand-sticky">
    <span class="hand-sticky-title">REMEMBER · Key Overview — Protected Areas in India</span>
    <ul class="hand-list hand-arrow">
      <li><strong>Project Tiger (1973):</strong> Launched at Jim Corbett NP; <strong>58 Tiger Reserves</strong> (58th: <strong>Madhav, MP, 2025</strong>).</li>
      <li><strong>Project Elephant (1992):</strong> Conserves elephants and corridors.</li>
      <li><strong>Biosphere Reserves:</strong> <strong>18 total</strong>; <strong>13 in UNESCO MAB</strong> (Cold Desert added <strong>September 2025</strong>).</li>
      <li><strong>Ramsar Sites:</strong> <strong>101</strong> (Aug 2026); <strong>107 National Parks</strong>; <strong>567 Wildlife Sanctuaries</strong>.</li>
      <li><strong>UNESCO WHS (Natural):</strong> Kaziranga, Manas, Sundarbans, Keoladeo Ghana, Nanda Devi &amp; Valley of Flowers, Khangchendzonga, Western Ghats, Great Himalayan NP.</li>
    </ul>
  </div>

  <h2 class="hand-sec">9.1 State-wise National Parks &amp; Wildlife Sanctuaries</h2>
  [[visual:indgeo-protected-areas]]
  [[visual:indgeo-parks-map]]
  <table class="hand-table">
    <thead><tr><th>State / UT</th><th>Protected Area</th><th>Key Features / Notes</th></tr></thead>
    <tbody>
      <tr><td><strong>AP / Telangana</strong></td><td><strong>Nagarjunasagar-Srisailam TR</strong></td><td><strong>LARGEST TR in India</strong> (spans both states; Amrabad = 2nd largest TR)</td></tr>
      <tr><td>AP</td><td>Coringa WLS</td><td>One of India&apos;s largest mangroves; near Kakinada; Godavari estuary</td></tr>
      <tr><td>AP</td><td>Papikonda NP</td><td>On Krishna river gorge; declared NP in 2008</td></tr>
      <tr><td>Telangana</td><td>Kawal TR</td><td>Northern Telangana</td></tr>
      <tr><td><strong>Arunachal Pradesh</strong></td><td><strong>Namdapha NP &amp; TR</strong></td><td>LARGEST NP in NE India; <strong>only park with ALL 4 BIG CATS</strong> (tiger, leopard, snow leopard, clouded leopard); Indo-Burma hotspot</td></tr>
      <tr><td>Arunachal Pradesh</td><td><strong>Dibang WLS</strong></td><td><strong>LARGEST Wildlife Sanctuary in India</strong> by area</td></tr>
      <tr><td>Arunachal Pradesh</td><td>Pakke (Pakhui) TR</td><td>Known for Great Hornbill conservation</td></tr>
      <tr><td><strong>Assam</strong></td><td><strong>Kaziranga NP</strong></td><td>UNESCO WHS; highest density of one-horned rhinos in world; TR; Brahmaputra floodplain</td></tr>
      <tr><td>Assam</td><td>Manas NP</td><td>UNESCO WHS; TR &amp; BR; Golden Langur &amp; Pygmy Hog</td></tr>
      <tr><td>Assam</td><td><strong>Pobitora WLS</strong></td><td><strong>Highest density of rhinos per sq. km in the world</strong> (higher than Kaziranga)</td></tr>
      <tr><td>Assam</td><td>Orang NP</td><td>Smallest NP in Assam; called &ldquo;Mini Kaziranga&rdquo;; rhinos &amp; tigers</td></tr>
      <tr><td>Assam</td><td>Dibru-Saikhowa NP</td><td>Feral horses &amp; Gangetic river dolphins</td></tr>
      <tr><td><strong>Bihar</strong></td><td>Valmiki NP &amp; TR</td><td>ONLY NP in Bihar; West Champaran; Nepal&apos;s Chitwan ecosystem</td></tr>
      <tr><td><strong>Chhattisgarh</strong></td><td>Indravati NP &amp; TR</td><td>Last refuge of wild water buffalo in India</td></tr>
      <tr><td>Chhattisgarh</td><td>Kanger Valley NP</td><td>Kotumsar cave (one of longest caves) &amp; Hill Myna</td></tr>
      <tr><td>Chhattisgarh</td><td>Udanti-Sitanadi TR</td><td>Important for wild buffalo</td></tr>
      <tr><td><strong>Gujarat</strong></td><td><strong>Gir NP &amp; WLS</strong></td><td><strong>ONLY habitat of Asiatic Lion</strong> in the world; Saurashtra</td></tr>
      <tr><td>Gujarat</td><td><strong>Marine NP, Gulf of Kutch</strong></td><td><strong>FIRST Marine NP in India (1982)</strong>; near Jamnagar</td></tr>
      <tr><td>Gujarat</td><td>Wild Ass WLS, Little Rann</td><td><strong>ONLY habitat of Indian Wild Ass (Khur)</strong></td></tr>
      <tr><td>Gujarat</td><td>Blackbuck NP, Velavadar</td><td>Blackbuck &amp; wolves; near Bhavnagar</td></tr>
      <tr><td><strong>Haryana</strong></td><td>Sultanpur NP · Kalesar NP</td><td>Ramsar, migratory birds (Gurugram) · Elephants &amp; leopards (Yamuna)</td></tr>
      <tr><td><strong>Himachal Pradesh</strong></td><td>Great Himalayan NP</td><td>UNESCO WHS (2014); source of Beas &amp; Tirthan; Western Tragopan</td></tr>
      <tr><td>Himachal Pradesh</td><td>Pin Valley NP · <strong>Kibber WLS</strong></td><td>Spiti cold desert (Snow Leopard, Ibex) · <strong>Highest altitude WLS in world</strong></td></tr>
      <tr><td><strong>J&amp;K / Ladakh</strong></td><td><strong>Hemis NP</strong> (Ladakh)</td><td><strong>LARGEST NP in India by area</strong>; Snow Leopard</td></tr>
      <tr><td>J&amp;K / Ladakh</td><td><strong>Dachigam NP</strong> (J&amp;K)</td><td>Near Srinagar; <strong>last refuge of Hangul (Kashmir Stag)</strong></td></tr>
      <tr><td>HP (Cold Desert)</td><td><strong>Cold Desert BR</strong></td><td>Pin Valley, Kibber, Chandratal; <strong>UNESCO MAB since Sept 2025</strong></td></tr>
      <tr><td><strong>Jharkhand</strong></td><td>Betla NP &amp; Palamau TR</td><td>ONLY NP in Jharkhand; 1st TR in eastern India</td></tr>
      <tr><td><strong>Karnataka</strong></td><td>Bandipur · Nagarhole · Kudremukh · Dandeli-Anshi (Kali)</td><td>Bandipur/Nagarhole in Nilgiri BR; Kudremukh (Lion-tailed Macaque, Shola)</td></tr>
      <tr><td>Karnataka / TN / KL</td><td><strong>Nilgiri Biosphere Reserve</strong></td><td><strong>FIRST BR in India (1986)</strong>; Bandipur, Nagarhole, Mudumalai, Silent Valley, Mukurthi</td></tr>
      <tr><td><strong>Kerala</strong></td><td>Periyar · <strong>Silent Valley</strong> · Eravikulam · Agasthyamalai BR</td><td>Silent Valley (no roads, last undisturbed W Ghats rainforest) · Eravikulam (Nilgiri Tahr) · Periyar (Mullaperiyar lake)</td></tr>
      <tr><td><strong>Madhya Pradesh</strong></td><td>Kanha · <strong>Bandhavgarh</strong> · Pench · Panna · Satpura · Pachmarhi BR · Amarkantak BR</td><td>Kanha (Jungle Book, Barasingha, largest Central India) · Bandhavgarh (<strong>highest tiger density</strong>) · Panna (reintroduction) · Satpura (walk/boat safaris)</td></tr>
      <tr><td><strong>Maharashtra</strong></td><td>Tadoba-Andhari · <strong>Sanjay Gandhi (Borivali)</strong> · Melghat TR · Sahyadri BR</td><td>Tadoba (largest/oldest in MH) · Sanjay Gandhi (<strong>only NP in a metro city</strong>) · Melghat (1st TR in MH, 1974)</td></tr>
      <tr><td><strong>Manipur</strong></td><td><strong>Keibul Lamjao NP</strong> · Siroi NP</td><td><strong>Only floating NP in world</strong> (Loktak Lake, <strong>Sangai / Dancing Deer</strong>) · Siroi Lily</td></tr>
      <tr><td><strong>Meghalaya</strong></td><td>Nokrek NP &amp; BR (MAB) · Balpakram NP</td><td>Nokrek (Red Panda, citrus origin) · Balpakram (&ldquo;Land of Spirits&rdquo;)</td></tr>
      <tr><td><strong>Mizoram</strong></td><td>Murlen NP · Phawngpui NP · Dampa TR</td><td>Phawngpui (Blue Mountain — highest peak) · Dampa (only TR)</td></tr>
      <tr><td><strong>Odisha</strong></td><td><strong>Simlipal NP &amp; TR</strong> · Bhitarkanika NP · <strong>Chilika WLS</strong></td><td>Simlipal (<strong>melanistic black tigers</strong>) · Bhitarkanika (saltwater crocs, Olive Ridley) · Chilika (1st Ramsar 1981, Irrawaddy dolphins)</td></tr>
      <tr><td><strong>Punjab</strong></td><td>Harike WLS</td><td>Ramsar site at Beas–Satluj confluence</td></tr>
      <tr><td><strong>Rajasthan</strong></td><td>Ranthambore · <strong>Sariska TR</strong> · Keoladeo Ghana · <strong>Desert NP</strong> · Tal Chhapar WLS</td><td>Sariska (1st disappearance &amp; reintroduction) · Keoladeo (UNESCO, Siberian Crane) · Desert NP (<strong>2nd largest NP</strong>, GIB) · Tal Chhapar (Blackbuck)</td></tr>
      <tr><td><strong>Sikkim</strong></td><td><strong>Khangchendzonga NP</strong> · Fambong Lho WLS</td><td><strong>1st mixed UNESCO WHS in India (2016)</strong>; MAB · Red Panda</td></tr>
      <tr><td><strong>Tamil Nadu</strong></td><td>Mudumalai · Anamalai · <strong>Kalakad-Mundanthurai TR</strong> · <strong>Gulf of Mannar Marine NP</strong> · Mukurthi NP</td><td>Kalakad-Mundanthurai (<strong>southernmost TR</strong>) · Gulf of Mannar (<strong>1st Marine BR in S/SE Asia</strong>; Dugong)</td></tr>
      <tr><td><strong>Uttarakhand</strong></td><td><strong>Jim Corbett NP &amp; TR</strong> · Valley of Flowers · Nanda Devi · Rajaji · Gangotri</td><td>Jim Corbett (<strong>oldest NP 1936 as Hailey NP; 1st TR 1973</strong>) · Nanda Devi &amp; Valley of Flowers (UNESCO)</td></tr>
      <tr><td><strong>West Bengal</strong></td><td><strong>Sundarbans NP/TR/BR</strong> · Gorumara · Singalila · Jaldapara · Neora Valley</td><td>Sundarbans (largest mangrove &amp; Ramsar site 2019) · Singalila (Sandakphu, Red Panda)</td></tr>
      <tr><td><strong>Union Territories</strong></td><td>Hemis (Ladakh) · <strong>Campbell Bay</strong> (A&amp;N) · Galathea · Mahatma Gandhi Marine · Great Nicobar BR</td><td>Campbell Bay (<strong>southernmost NP of India</strong>) · Galathea (Leatherback Turtle) · Wandoor (corals)</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">9.2 Key Facts Summary — National Parks (All 34 Superlatives)</h2>
  <table class="hand-table">
    <thead><tr><th>Superlative</th><th>Park / State</th></tr></thead>
    <tbody>
      <tr><td>Oldest NP in India</td><td><strong>Jim Corbett NP, Uttarakhand (est. 1936)</strong></td></tr>
      <tr><td>First Tiger Reserve (Project Tiger 1973)</td><td>Jim Corbett NP, Uttarakhand</td></tr>
      <tr><td>Largest NP in India (by area)</td><td><strong>Hemis NP, Ladakh</strong></td></tr>
      <tr><td>2nd Largest NP in India</td><td>Desert NP, Jaisalmer, Rajasthan</td></tr>
      <tr><td>Largest NP in Northeast India</td><td>Namdapha NP, Arunachal Pradesh</td></tr>
      <tr><td>Largest NP in Central India</td><td>Kanha NP, Madhya Pradesh</td></tr>
      <tr><td>Largest NP in Odisha</td><td>Simlipal NP</td></tr>
      <tr><td>Largest NP in Maharashtra</td><td>Tadoba-Andhari TR</td></tr>
      <tr><td>Largest Wildlife Sanctuary in India</td><td><strong>Dibang WLS, Arunachal Pradesh</strong></td></tr>
      <tr><td>Only Floating NP in world</td><td><strong>Keibul Lamjao NP, Manipur (Loktak Lake)</strong></td></tr>
      <tr><td>Only NP in a metropolitan city</td><td>Sanjay Gandhi (Borivali) NP, Mumbai</td></tr>
      <tr><td>First Marine NP in India</td><td>Marine NP, Gulf of Kutch, Gujarat (1982)</td></tr>
      <tr><td>Park with all 4 Big Cats</td><td>Namdapha NP, Arunachal Pradesh</td></tr>
      <tr><td>Only Asiatic Lion habitat</td><td>Gir NP, Gujarat</td></tr>
      <tr><td>Only Indian Wild Ass habitat</td><td>Little Rann of Kutch, Gujarat</td></tr>
      <tr><td>Highest Tiger Density</td><td><strong>Bandhavgarh NP, MP</strong></td></tr>
      <tr><td>Largest Tiger Reserve</td><td>Nagarjunasagar-Srisailam TR (AP/Telangana)</td></tr>
      <tr><td>2nd Largest Tiger Reserve</td><td>Amrabad TR, Telangana</td></tr>
      <tr><td>First Tiger Reserve in E India</td><td>Palamau / Betla TR, Jharkhand</td></tr>
      <tr><td>First Tiger Reserve in Maharashtra</td><td>Melghat TR (1974)</td></tr>
      <tr><td>Largest Coastal Lagoon / Ramsar Site</td><td>Chilika Lake (OD) / <strong>Sundarbans, WB (2019)</strong></td></tr>
      <tr><td>Largest Mangrove in India</td><td>Sundarbans, West Bengal</td></tr>
      <tr><td>2nd Largest Mangrove in India</td><td>Bhitarkanika (OD) or Coringa (AP)</td></tr>
      <tr><td>Highest density of Rhinos per sq km</td><td><strong>Pobitora WLS, Assam</strong></td></tr>
      <tr><td>Highest altitude WLS in world</td><td>Kibber WLS, Himachal Pradesh</td></tr>
      <tr><td>Tiger reserve with successful reintroduction</td><td>Sariska TR (from Ranthambore); Panna TR (MP)</td></tr>
      <tr><td>Site of Melanistic (Black) Tigers</td><td>Simlipal NP, Odisha</td></tr>
      <tr><td>Site of Sangai (Dancing Deer)</td><td>Keibul Lamjao NP, Manipur</td></tr>
      <tr><td>First mixed UNESCO Heritage site</td><td><strong>Khangchendzonga NP, Sikkim (2016)</strong></td></tr>
      <tr><td>Southernmost Tiger Reserve</td><td>Kalakad-Mundanthurai TR, Tamil Nadu</td></tr>
      <tr><td>Southernmost NP of India</td><td>Campbell Bay NP, Great Nicobar (A&amp;N)</td></tr>
      <tr><td>Last refuge of Hangul (Kashmir Stag)</td><td>Dachigam NP, J&amp;K</td></tr>
      <tr><td>Last refuge of Wild Buffalo</td><td>Indravati NP &amp; TR, Chhattisgarh</td></tr>
      <tr><td>Last undisturbed rainforest of W Ghats</td><td>Silent Valley NP, Kerala</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">9.3 UNESCO Biosphere Reserves — MAB List</h2>
  <p>India has <strong>18 Biosphere Reserves</strong> in total; <strong>13 are in the UNESCO MAB network</strong> (as of Sept 2025).</p>
  <table class="hand-table">
    <thead><tr><th>Year</th><th>Name</th><th>State(s) / UT</th></tr></thead>
    <tbody>
      <tr><td><strong>1986 (1st)</strong></td><td>Nilgiri Biosphere Reserve</td><td>Karnataka, Tamil Nadu, Kerala</td></tr>
      <tr><td><strong>2001</strong></td><td>Gulf of Mannar Biosphere Reserve</td><td>Tamil Nadu</td></tr>
      <tr><td><strong>2001</strong></td><td>Sundarbans Biosphere Reserve</td><td>West Bengal</td></tr>
      <tr><td><strong>2004</strong></td><td>Nanda Devi Biosphere Reserve</td><td>Uttarakhand</td></tr>
      <tr><td><strong>2009</strong></td><td>Nokrek Biosphere Reserve</td><td>Meghalaya</td></tr>
      <tr><td><strong>2009</strong></td><td>Pachmarhi Biosphere Reserve</td><td>Madhya Pradesh</td></tr>
      <tr><td><strong>2009</strong></td><td>Simlipal Biosphere Reserve</td><td>Odisha</td></tr>
      <tr><td><strong>2012</strong></td><td>Achanakmar-Amarkantak BR</td><td>MP and Chhattisgarh</td></tr>
      <tr><td><strong>2013</strong></td><td>Great Nicobar Biosphere Reserve</td><td>Andaman &amp; Nicobar Islands</td></tr>
      <tr><td><strong>2016</strong></td><td>Agasthyamalai Biosphere Reserve</td><td>Kerala and Tamil Nadu</td></tr>
      <tr><td><strong>2018</strong></td><td>Khangchendzonga Biosphere Reserve</td><td>Sikkim</td></tr>
      <tr><td><strong>2020</strong></td><td>Panna Biosphere Reserve</td><td>Madhya Pradesh</td></tr>
      <tr><td><strong>2025 (13th)</strong></td><td><strong>Cold Desert Biosphere Reserve</strong></td><td>Himachal Pradesh (Lahaul-Spiti)</td></tr>
    </tbody>
  </table>
  <p><strong>Remaining 5 Nationally Declared BRs (not yet in UNESCO MAB):</strong> Manas (Assam), Dibru-Saikhowa (Assam), Dehang-Dibang (Arunachal), Seshachalam (AP), Kachchh (Gujarat).</p>

  <h2 class="hand-sec">9.4 Important Ramsar Wetland Sites of India</h2>
  <table class="hand-table">
    <thead><tr><th>Ramsar Site</th><th>State/UT</th><th>Key Features</th></tr></thead>
    <tbody>
      <tr><td><strong>Chilika Lake</strong></td><td>Odisha</td><td>Largest coastal lagoon; 1st Ramsar site (1981); Irrawaddy Dolphins</td></tr>
      <tr><td><strong>Loktak Lake</strong></td><td>Manipur</td><td>Largest freshwater lake in NE; Phumdis; Keibul Lamjao NP</td></tr>
      <tr><td><strong>Wular Lake</strong></td><td>J&amp;K</td><td>Largest freshwater lake in India (Jhelum)</td></tr>
      <tr><td><strong>Sambhar Lake</strong></td><td>Rajasthan</td><td>Largest inland saltwater lake in India</td></tr>
      <tr><td><strong>Keoladeo Ghana</strong></td><td>Rajasthan</td><td>UNESCO WHS; 1st Ramsar site (1981 with Chilika); bird area</td></tr>
      <tr><td><strong>Sultanpur</strong></td><td>Haryana</td><td>Near Gurugram; migratory birds</td></tr>
      <tr><td><strong>Harike Wetland</strong></td><td>Punjab</td><td>Beas &amp; Satluj confluence</td></tr>
      <tr><td><strong>Bhitarkanika</strong></td><td>Odisha</td><td>Mangroves; saltwater crocodiles</td></tr>
      <tr><td><strong>Kanwar Tal / Kawar</strong></td><td>Bihar</td><td>Asia&apos;s largest freshwater oxbow lake</td></tr>
      <tr><td><strong>Vembanad Lake</strong></td><td>Kerala</td><td>Longest lake in India; kayals</td></tr>
      <tr><td><strong>National Chambal Sanctuary</strong></td><td>UP / MP / Rajasthan</td><td>Gharial, Gangetic Dolphin</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">&#9889; Quick MCQ Recall — National Parks &amp; Reserves (p. 131–133)</h3>
  <table class="hand-table">
    <thead><tr><th>Fact / Question</th><th>Answer</th></tr></thead>
    <tbody>
      <tr><td>Oldest NP / 1st Tiger Reserve (1973)</td><td>Jim Corbett NP, Uttarakhand (1936)</td></tr>
      <tr><td>Largest NP / Largest WLS in India</td><td>Hemis NP (Ladakh) / Dibang WLS (Arunachal)</td></tr>
      <tr><td>Largest / 2nd Largest Tiger Reserve</td><td>Nagarjunasagar-Srisailam (AP/TS) / Amrabad (TS)</td></tr>
      <tr><td>Highest Tiger Density</td><td>Bandhavgarh NP (MP)</td></tr>
      <tr><td>Only Floating NP / Sangai Deer</td><td>Keibul Lamjao NP, Manipur (Loktak Lake)</td></tr>
      <tr><td>Only NP in a metro city</td><td>Sanjay Gandhi NP, Mumbai</td></tr>
      <tr><td>First Marine NP in India</td><td>Gulf of Kutch Marine NP, Gujarat (1982)</td></tr>
      <tr><td>All 4 Big Cats / Black Tigers</td><td>Namdapha (AR) / Simlipal (OD)</td></tr>
      <tr><td>Only Asiatic Lion / Indian Wild Ass</td><td>Gir NP (GJ) / Little Rann of Kutch (GJ)</td></tr>
      <tr><td>Last undisturbed W Ghats rainforest</td><td>Silent Valley NP, Kerala</td></tr>
      <tr><td>Last refuge of Hangul / Wild Buffalo</td><td>Dachigam (J&amp;K) / Indravati (CG)</td></tr>
      <tr><td>First mixed UNESCO WHS</td><td>Khangchendzonga NP, Sikkim (2016)</td></tr>
      <tr><td>Jungle Book inspiration / Tiger reintroduction</td><td>Kanha NP (Barasingha) / Sariska &amp; Panna</td></tr>
      <tr><td>Southernmost TR / Southernmost NP</td><td>Kalakad-Mundanthurai (TN) / Campbell Bay (A&amp;N)</td></tr>
      <tr><td>First BR (1986) / MAB count</td><td>Nilgiri BR / 13 (since Sept 2025; total 18)</td></tr>
      <tr><td>Chilika / Kanwar Tal</td><td>Largest coastal lagoon / Asia&apos;s largest oxbow lake</td></tr>
      <tr><td>Highest rhino density / highest WLS</td><td>Pobitora WLS (Assam) / Kibber WLS (HP)</td></tr>
      <tr><td>1st Marine BR in SE Asia</td><td>Gulf of Mannar Marine NP (UNESCO MAB)</td></tr>
      <tr><td>NP near Nepal&apos;s Chitwan / &ldquo;Land of Spirits&rdquo;</td><td>Valmiki NP (Bihar) / Balpakram NP (Meghalaya)</td></tr>
    </tbody>
  </table>
</div>`;

const CH9_BN_HTML = `<div class="hand-sheet">
  <div class="hand-sticky">
    <span class="hand-sticky-title">মনে রাখুন · সংরক্ষিত অঞ্চল পরিসংখ্যান (2026)</span>
    <strong>107 জাতীয় উদ্যান</strong> &middot; <strong>567 অভয়ারণ্য</strong> &middot; <strong>58 ব্যাঘ্র প্রকল্প</strong> (58তম: মাধব, MP, 2025) &middot; <strong>101 রামসার সাইট</strong> (আগস্ট 2026) &middot; <strong>18 বায়োস্ফিয়ার রিজার্ভ</strong> (<strong>13টি UNESCO MAB</strong> — কোল্ড ডেজার্ট, সেপ্টেম্বর 2025)। প্রজেক্ট টাইগার: <strong>1973</strong> · প্রজেক্ট এলিফ্যান্ট: <strong>1992</strong>।
  </div>

  <h2 class="hand-sec">9.1 রাজ্যভিত্তিক জাতীয় উদ্যান ও অভয়ারণ্য</h2>
  [[visual:indgeo-protected-areas]]
  [[visual:indgeo-parks-map]]
  <table class="hand-table">
    <thead><tr><th>রাজ্য / UT</th><th>প্রধান সংরক্ষিত অঞ্চল</th><th>বিশেষত্ব</th></tr></thead>
    <tbody>
      <tr><td><strong>AP / তেলেঙ্গানা</strong></td><td>নাগার্জুনসাগর-শ্রীশৈলম, অমরাবাদ, কোরিঙ্গা, পাপিকোন্ডা, কাওয়াল</td><td>বৃহত্তম ও ২য় বৃহত্তম TR; ম্যানগ্রোভ</td></tr>
      <tr><td><strong>অরুণাচল</strong></td><td><strong>নামদাফা</strong>, <strong>দিবাং WLS</strong>, পাক্কে</td><td>৪টি বড় বিড়াল · ভারতের বৃহত্তম WLS · হর্নবিল</td></tr>
      <tr><td><strong>আসাম</strong></td><td><strong>কাজিরাঙা</strong>, মানস, <strong>পোবিতোরা WLS</strong>, ওরাং, ডিব্রু-শইখোয়া</td><td>একশৃঙ্গ গণ্ডার (পোবিতোরায় সর্বাধিক ঘনত্ব)</td></tr>
      <tr><td><strong>বিহার / ঝাড়খণ্ড</strong></td><td>বাল্মীকি / বেতলা ও পালামৌ TR</td><td>নিজ নিজ রাজ্যের একমাত্র NP</td></tr>
      <tr><td><strong>ছত্তিশগড়</strong></td><td>ইন্দ্রাবতী, কাঙ্গের ভ্যালি, উদান্তি-সীতানদী</td><td>বন্য মহিষ ও কোটুমসার গুহা</td></tr>
      <tr><td><strong>গুজরাট</strong></td><td><strong>গির</strong>, <strong>মেরিন NP</strong> (1982), ওয়াইল্ড অ্যাস, ভেলাভাদার</td><td>এশীয় সিংহ · ১ম সামুদ্রিক NP · বন্য গাধা</td></tr>
      <tr><td><strong>হিমাচল / J&amp;K / লাদাখ</strong></td><td>GHNP, পিন ভ্যালি, <strong>কিব্বর WLS</strong>, <strong>হেমিস</strong>, <strong>দাচিগাম</strong>, কোল্ড ডেজার্ট BR</td><td>সর্বোচ্চ WLS · বৃহত্তম NP · হাঙ্গুল · MAB 2025</td></tr>
      <tr><td><strong>কর্ণাটক / কেরালা / TN</strong></td><td>বান্দিপুর, নাগরহোল, কুদ্রেমুখ, <strong>নীলগিরি BR</strong>; পেরিয়ার, <strong>সাইলেন্ট ভ্যালি</strong>, ইরাভিকুলাম; মুদুমালাই, কালাকাড-মুন্ডানথুরাই, <strong>গালফ অব মান্নার</strong></td><td>১ম BR (1986) · অক্ষত অরণ্য · দক্ষিণতম TR · ১ম সামুদ্রিক BR</td></tr>
      <tr><td><strong>MP / মহারাষ্ট্র</strong></td><td>কানহা, <strong>বান্ধবগড়</strong>, পেঞ্চ, পান্না, সাতপুরা; তাডোবা, <strong>সঞ্জয় গান্ধী (মুম্বাই)</strong>, মেলঘাট</td><td>বারাসিংহা · সর্বাধিক বাঘের ঘনত্ব · মহানগরীর একমাত্র NP</td></tr>
      <tr><td><strong>মণিপুর / মেঘালয় / মিজোরাম</strong></td><td><strong>কেইবুল লামজাও</strong>, শিরোই; নোকরেক, বলপাকরাম; মুরলেন, ফাংপুই, ডাম্পা</td><td>বিশ্বের একমাত্র ভাসমান NP (সাংগাই) · &ldquo;আত্মার ভূমি&rdquo;</td></tr>
      <tr><td><strong>ওড়িশা / রাজস্থান / সিকিম</strong></td><td><strong>সিমলিপাল</strong>, ভিতরকণিকা, <strong>চিল্কা</strong>; রণথম্বোর, সারিস্কা, কেওলাদেও, <strong>ডেজার্ট NP</strong>; <strong>কাঞ্চনজঙ্ঘা</strong></td><td>কালো বাঘ · ১ম রামসার · ২য় বৃহত্তম NP · ১ম মিশ্র UNESCO WHS</td></tr>
      <tr><td><strong>উত্তরাখণ্ড / পশ্চিমবঙ্গ / UT</strong></td><td><strong>জিম করবেট</strong>, ভ্যালি অব ফ্লাওয়ার্স, নন্দা দেবী; <strong>সুন্দরবন</strong>, গোরুমারা, সিঙ্গালিলা, জলদাপাড়া; <strong>ক্যাম্পবেল বে</strong> (A&amp;N)</td><td>প্রাচীনতম NP ও ১ম TR · বৃহত্তম ম্যানগ্রোভ · দক্ষিণতম NP</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">9.2 গুরুত্বপূর্ণ সুপারলেটিভ সারসংক্ষেপ</h2>
  <table class="hand-table">
    <thead><tr><th>সুপারলেটিভ</th><th>পার্ক / রাজ্য</th></tr></thead>
    <tbody>
      <tr><td>প্রাচীনতম NP ও ১ম ব্যাঘ্র প্রকল্প (1973)</td><td><strong>জিম করবেট NP, উত্তরাখণ্ড (1936)</strong></td></tr>
      <tr><td>বৃহত্তম / ২য় বৃহত্তম NP</td><td><strong>হেমিস (লাদাখ)</strong> / ডেজার্ট NP (রাজস্থান)</td></tr>
      <tr><td>বৃহত্তম WLS / বৃহত্তম TR</td><td><strong>দিবাং WLS (AR)</strong> / <strong>নাগার্জুনসাগর-শ্রীশৈলম (AP/TS)</strong></td></tr>
      <tr><td>একমাত্র ভাসমান NP / মহানগরীর NP</td><td><strong>কেইবুল লামজাও (মণিপুর)</strong> / সঞ্জয় গান্ধী (মুম্বাই)</td></tr>
      <tr><td>৪টি বড় বিড়াল / কালো বাঘ</td><td>নামদাফা (AR) / সিমলিপাল (ওড়িশা)</td></tr>
      <tr><td>সর্বাধিক বাঘের ঘনত্ব / গণ্ডারের ঘনত্ব</td><td>বান্ধবগড় (MP) / পোবিতোরা WLS (আসাম)</td></tr>
      <tr><td>১ম মিশ্র UNESCO WHS (2016)</td><td><strong>কাঞ্চনজঙ্ঘা NP, সিকিম</strong></td></tr>
      <tr><td>দক্ষিণতম TR / দক্ষিণতম NP</td><td>কালাকাড-মুন্ডানথুরাই (TN) / ক্যাম্পবেল বে (A&amp;N)</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">9.3 UNESCO বায়োস্ফিয়ার রিজার্ভ — MAB তালিকা (13টি)</h2>
  <table class="hand-table">
    <thead><tr><th>সাল</th><th>নাম</th><th>রাজ্য / UT</th></tr></thead>
    <tbody>
      <tr><td><strong>1986 (১ম)</strong></td><td>নীলগিরি বায়োস্ফিয়ার রিজার্ভ</td><td>কর্ণাটক, তামিলনাড়ু, কেরালা</td></tr>
      <tr><td><strong>2001</strong></td><td>গালফ অব মান্নার / সুন্দরবন</td><td>তামিলনাড়ু / পশ্চিমবঙ্গ</td></tr>
      <tr><td><strong>2004</strong></td><td>নন্দা দেবী</td><td>উত্তরাখণ্ড</td></tr>
      <tr><td><strong>2009</strong></td><td>নোকরেক / পাঁচমারী / সিমলিপাল</td><td>মেঘালয় / MP / ওড়িশা</td></tr>
      <tr><td><strong>2012 / 2013</strong></td><td>অচানকমার-অমরকণ্টক / গ্রেট নিকোবর</td><td>MP ও CG / A&amp;N</td></tr>
      <tr><td><strong>2016 / 2018 / 2020</strong></td><td>অগস্ত্যমালাই / কাঞ্চনজঙ্ঘা / পান্না</td><td>KL ও TN / সিকিম / MP</td></tr>
      <tr><td><strong>2025 (১৩তম)</strong></td><td><strong>কোল্ড ডেজার্ট বায়োস্ফিয়ার রিজার্ভ</strong></td><td>হিমাচল প্রদেশ (লাহৌল-স্পিতি)</td></tr>
    </tbody>
  </table>
  <p><strong>বাকি ৫টি জাতীয় BR:</strong> মানস, ডিব্রু-শইখোয়া, দিহাং-দিবাং, শেষাচলম, কচ্ছ।</p>

  <h2 class="hand-sec">9.4 ভারতের গুরুত্বপূর্ণ রামসার জলাভূমি</h2>
  <table class="hand-table">
    <thead><tr><th>রামসার সাইট</th><th>রাজ্য / UT</th><th>বিশেষত্ব</th></tr></thead>
    <tbody>
      <tr><td><strong>চিল্কা / কেওলাদেও ঘানা</strong></td><td>ওড়িশা / রাজস্থান</td><td>ভারতের প্রথম রামসার সাইট (1981)</td></tr>
      <tr><td><strong>লোকটাক / উলার / সম্বর</strong></td><td>মণিপুর / J&amp;K / রাজস্থান</td><td>ফুমডি / বৃহত্তম মিষ্টি জল / বৃহত্তম লবণাক্ত</td></tr>
      <tr><td><strong>ভিতরকণিকা / কানওয়ার তাল / ভেম্বানাদ</strong></td><td>ওড়িশা / বিহার / কেরালা</td><td>ম্যানগ্রোভ / এশিয়ার বৃহত্তম অশ্বক্ষুরাকৃতি / দীর্ঘতম হ্রদ</td></tr>
      <tr><td><strong>সুলতানপুর / হরিকে / জাতীয় চম্বল</strong></td><td>হরিয়ানা / পাঞ্জাব / UP-MP-RJ</td><td>পরিযায়ী পাখি / বিয়াস-শতদ্রু মিলন / ঘড়িয়াল ও ডলফিন</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">&#9889; দ্রুত MCQ পুনরাবৃত্তি (p. 131–133)</h3>
  <table class="hand-table">
    <thead><tr><th>তথ্য</th><th>উত্তর</th></tr></thead>
    <tbody>
      <tr><td>প্রাচীনতম NP ও ১ম TR</td><td>জিম করবেট (1936 / 1973)</td></tr>
      <tr><td>৫৮তম ব্যাঘ্র প্রকল্প (2025)</td><td>মাধব TR, মধ্যপ্রদেশ</td></tr>
      <tr><td>বৃহত্তম রামসার সাইট (2019)</td><td>সুন্দরবন, পশ্চিমবঙ্গ</td></tr>
      <tr><td>&ldquo;আত্মার ভূমি&rdquo; / চিতোয়ান সংলগ্ন</td><td>বলপাকরাম (মেঘালয়) / বাল্মীকি (বিহার)</td></tr>
    </tbody>
  </table>
</div>`;

const CH9_EN_TAKEAWAYS = [
  "Jim Corbett = oldest NP (1936) and first Tiger Reserve (1973).",
  "Hemis (Ladakh) = largest NP; Nagarjunasagar-Srisailam = largest Tiger Reserve.",
  "Gir = only home of Asiatic lion; Keibul Lamjao = only floating NP.",
  "58 Tiger Reserves (58th: Madhav, MP, 2025).",
  "18 Biosphere Reserves; 13 in UNESCO MAB (Cold Desert added 2025); first = Nilgiri (1986).",
  "101 Ramsar sites; first = Chilika & Keoladeo (1981); largest = Sundarbans.",
];

const CH9_BN_TAKEAWAYS = [
  "জিম করবেট = প্রাচীনতম জাতীয় উদ্যান (1936) ও প্রথম ব্যাঘ্র প্রকল্প (1973)।",
  "হেমিস (লাদাখ) = বৃহত্তম NP; নাগার্জুনসাগর-শ্রীশৈলম = বৃহত্তম ব্যাঘ্র প্রকল্প।",
  "গির = এশীয় সিংহের একমাত্র আবাস; কেইবুল লামজাও = একমাত্র ভাসমান NP।",
  "58টি ব্যাঘ্র প্রকল্প (58তম: মাধব, MP, 2025)।",
  "18টি বায়োস্ফিয়ার রিজার্ভ; 13টি UNESCO MAB (কোল্ড ডেজার্ট 2025); প্রথম = নীলগিরি (1986)।",
  "101টি রামসার সাইট; প্রথম = চিল্কা ও কেওলাদেও (1981); বৃহত্তম = সুন্দরবন।",
];

const CH9_QUIZ_EN = [
  pyq("SSC CGL · 2023 · Shift 1", "Which is the oldest National Park (1936) and first Tiger Reserve (1973) in India?", ["Kaziranga", "Kanha", "Jim Corbett NP", "Gir NP"], 2, "Jim Corbett NP (Uttarakhand), originally Hailey NP (1936), launched Project Tiger in 1973."),
  pyq("RRB NTPC · 2021 · Shift 2", "Which is the only floating National Park in the world?", ["Sundarbans NP", "Keibul Lamjao NP", "Silent Valley NP", "Hemis NP"], 1, "Keibul Lamjao NP on Loktak Lake (Manipur) is home to the Sangai (dancing deer)."),
  pyq("SSC CHSL · 2022 · Shift 2", "Which is the largest National Park in India by area?", ["Desert NP", "Hemis NP (Ladakh)", "Namdapha NP", "Kanha NP"], 1, "Hemis NP (Ladakh) is India's largest; Desert NP (Rajasthan) is 2nd largest."),
  pyq("SSC CGL · 2022 · Shift 1", "Which National Park in Arunachal Pradesh hosts ALL four big cats (tiger, leopard, snow leopard, clouded leopard)?", ["Pakke", "Namdapha NP", "Kaziranga", "Manas"], 1, "Namdapha NP is also the largest NP in Northeast India."),
  pyq("IB ACIO · 2021 · Shift 1", "Which Biosphere Reserve became India's 13th UNESCO MAB site in September 2025?", ["Panna BR", "Kachchh BR", "Cold Desert BR", "Seshachalam BR"], 2, "Cold Desert BR (Lahaul-Spiti, HP) was added to UNESCO MAB in September 2025."),
  pyq("SSC MTS · 2023 · Shift 2", "Which was the FIRST Biosphere Reserve established in India (1986)?", ["Sundarbans", "Nanda Devi", "Nilgiri BR", "Gulf of Mannar"], 2, "Nilgiri BR (1986) spans Karnataka, Tamil Nadu, and Kerala."),
  pyq("RRB Group D · 2022 · Shift 1", "Which National Park is India's FIRST mixed UNESCO World Heritage Site (2016)?", ["Great Himalayan NP", "Khangchendzonga NP", "Keoladeo Ghana", "Nanda Devi"], 1, "Khangchendzonga NP in Sikkim (2016)."),
  pyq("SSC CPO · 2022 · Shift 2", "Simlipal NP in Odisha is uniquely known for which rare tigers?", ["White tigers", "Melanistic (Black) tigers", "Golden tigers", "Snow tigers"], 1, "Simlipal is famous for rare melanistic (black) tigers."),
  pyq("SSC CGL · 2021 · Shift 2", "Which is the LARGEST Tiger Reserve in India by area?", ["Bandhavgarh", "Jim Corbett", "Nagarjunasagar-Srisailam TR", "Sariska"], 2, "Nagarjunasagar-Srisailam (AP/Telangana) is largest; Amrabad is 2nd largest."),
  pyq("SSC CHSL · 2023 · Shift 1", "Dachigam NP in Jammu & Kashmir is the last refuge of which endangered animal?", ["Snow Leopard", "Hangul (Kashmir Stag)", "One-horned Rhino", "Sangai"], 1, "Dachigam NP near Srinagar protects the Hangul (Kashmir Stag)."),
  pyq("RRB NTPC · 2021 · Shift 1", "Which were India's FIRST Ramsar wetland sites designated in 1981?", ["Wular & Dal", "Chilika & Keoladeo Ghana", "Loktak & Sambhar", "Sundarbans & Bhitarkanika"], 1, "Chilika Lake (Odisha) and Keoladeo Ghana (Rajasthan) in 1981."),
  pyq("SSC CGL · 2024 · Shift 1", "Which is the 58th Tiger Reserve of India (notified in 2025)?", ["Ranipur TR", "Veerangana Durgavati TR", "Madhav TR (MP)", "Dholpur-Karauli TR"], 2, "Madhav Tiger Reserve in Madhya Pradesh (2025)."),
  pyq("SSC GD · 2023 · Shift 1", "Which wildlife sanctuary in Assam has the highest density of one-horned rhinos per sq. km in the world?", ["Kaziranga", "Manas", "Pobitora WLS", "Orang"], 2, "Pobitora WLS has higher rhino density per sq. km than Kaziranga."),
  prac("Which is the ONLY National Park located within a metropolitan city in India?", ["Sultanpur NP", "Sanjay Gandhi (Borivali) NP", "Guindy NP", "Bannerghatta NP"], 1, "Sanjay Gandhi (Borivali) NP in Mumbai, Maharashtra."),
  prac("Which is the largest Wildlife Sanctuary in India by area?", ["Kibber WLS", "Dibang WLS", "Wild Ass WLS", "Coringa WLS"], 1, "Dibang WLS in Arunachal Pradesh."),
  prac("Which is the southernmost Tiger Reserve in India?", ["Periyar TR", "Anamalai TR", "Kalakad-Mundanthurai TR", "Mudumalai TR"], 2, "Kalakad-Mundanthurai TR in Tamil Nadu (part of Agasthyamalai BR)."),
  prac("Which is the southernmost National Park in India?", ["Silent Valley NP", "Galathea NP", "Campbell Bay NP", "Eravikulam NP"], 2, "Campbell Bay NP on Great Nicobar Island (A&N)."),
  prac("Which National Park in Madhya Pradesh has the highest tiger density in India?", ["Kanha NP", "Pench NP", "Bandhavgarh NP", "Satpura NP"], 2, "Bandhavgarh NP has the highest tiger density in India."),
];

const CH9_QUIZ_BN = [
  pyq("SSC CGL · 2023 · Shift 1", "ভারতের প্রাচীনতম জাতীয় উদ্যান (1936) ও প্রথম ব্যাঘ্র প্রকল্প (1973) কোনটি?", ["কাজিরাঙা", "কানহা", "জিম করবেট NP", "গির NP"], 2, "উত্তরাখণ্ডের জিম করবেট (পূর্বনাম হেইলি NP, 1936)।"),
  pyq("RRB NTPC · 2021 · Shift 2", "বিশ্বের একমাত্র ভাসমান জাতীয় উদ্যান কোনটি?", ["সুন্দরবন", "কেইবুল লামজাও NP", "সাইলেন্ট ভ্যালি", "হেমিস"], 1, "মণিপুরের লোকটাক হ্রদে কেইবুল লামজাও (সাংগাই হরিণ)।"),
  pyq("SSC CHSL · 2022 · Shift 2", "আয়তনের দিক থেকে ভারতের বৃহত্তম জাতীয় উদ্যান কোনটি?", ["ডেজার্ট NP", "হেমিস NP (লাদাখ)", "নামদাফা", "কানহা"], 1, "লাদাখের হেমিস বৃহত্তম; রাজস্থানের ডেজার্ট NP ২য়।"),
  pyq("SSC CGL · 2022 · Shift 1", "অরুণাচল প্রদেশের কোন পার্কে ৪টি বড় বিড়ালই (বাঘ, চিতা, তুষার চিতা, ক্লাউডেড লেপার্ড) পাওয়া যায়?", ["পাক্কে", "নামদাফা NP", "কাজিরাঙা", "মানস"], 1, "নামদাফা উত্তর-পূর্ব ভারতের বৃহত্তম জাতীয় উদ্যানও।"),
  pyq("IB ACIO · 2021 · Shift 1", "সেপ্টেম্বর 2025-এ কোনটি ভারতের ১৩তম UNESCO MAB রিজার্ভ হয়েছে?", ["পান্না BR", "কচ্ছ BR", "কোল্ড ডেজার্ট BR", "শেষাচলম BR"], 2, "হিমাচল প্রদেশের কোল্ড ডেজার্ট বায়োস্ফিয়ার রিজার্ভ।"),
  pyq("SSC MTS · 2023 · Shift 2", "ভারতের প্রথম বায়োস্ফিয়ার রিজার্ভ (1986) কোনটি?", ["সুন্দরবন", "নন্দা দেবী", "নীলগিরি BR", "গালফ অব মান্নার"], 2, "নীলগিরি BR (1986) — কর্ণাটক, তামিলনাড়ু ও কেরালা।"),
  pyq("RRB Group D · 2022 · Shift 1", "ভারতের প্রথম মিশ্র UNESCO বিশ্ব ঐতিহ্য স্থান (2016) কোনটি?", ["গ্রেট হিমালয়ান NP", "কাঞ্চনজঙ্ঘা NP", "কেওলাদেও", "নন্দা দেবী"], 1, "সিকিমের কাঞ্চনজঙ্ঘা জাতীয় উদ্যান (2016)।"),
  pyq("SSC CPO · 2022 · Shift 2", "ওড়িশার সিমলিপাল জাতীয় উদ্যান কোন বিরল বাঘের জন্য বিখ্যাত?", ["সাদা বাঘ", "কালো (মেলানিস্টিক) বাঘ", "সোনালী বাঘ", "তুষার বাঘ"], 1, "বিরল কালো বা মেলানিস্টিক বাঘের জন্য সিমলিপাল বিখ্যাত।"),
  pyq("SSC CGL · 2021 · Shift 2", "আয়তনে ভারতের বৃহত্তম ব্যাঘ্র প্রকল্প কোনটি?", ["বান্ধবগড়", "জিম করবেট", "নাগার্জুনসাগর-শ্রীশৈলম TR", "সারিস্কা"], 2, "AP/তেলেঙ্গানার নাগার্জুনসাগর-শ্রীশৈলম (২য় অমরাবাদ)।"),
  pyq("SSC CHSL · 2023 · Shift 1", "জম্মু ও কাশ্মীরের দাচিগাম NP কোন প্রাণীর শেষ আশ্রয়স্থল?", ["তুষার চিতা", "হাঙ্গুল (কাশ্মীরি হরিণ)", "একশৃঙ্গ গণ্ডার", "সাংগাই"], 1, "শ্রীনগরের কাছে দাচিগাম হাঙ্গুল হরিণের শেষ আশ্রয়স্থল।"),
  pyq("RRB NTPC · 2021 · Shift 1", "1981 সালে ঘোষিত ভারতের প্রথম রামসার সাইট কোন দুটি?", ["উলার ও ডাল", "চিল্কা ও কেওলাদেও ঘানা", "লোকটাক ও সম্বর", "সুন্দরবন ও ভিতরকণিকা"], 1, "চিল্কা হ্রদ (ওড়িশা) ও কেওলাদেও ঘানা (রাজস্থান)।"),
  pyq("SSC CGL · 2024 · Shift 1", "ভারতের ৫৮তম ব্যাঘ্র প্রকল্প (2025) কোনটি?", ["রানিপুর TR", "বীরাঙ্গনা দুর্গাবতী TR", "মাধব TR (MP)", "ঢোলপুর-কারৌলি TR"], 2, "মধ্যপ্রদেশের মাধব টাইগার রিজার্ভ (2025)।"),
  pyq("SSC GD · 2023 · Shift 1", "প্রতি বর্গ কিমিতে একশৃঙ্গ গণ্ডারের ঘনত্ব বিশ্বে সর্বাধিক কোথায়?", ["কাজিরাঙা", "মানস", "পোবিতোরা WLS", "ওরাং"], 2, "আসামের পোবিতোরা অভয়ারণ্যে।"),
  prac("একটি মহানগরীর মধ্যে অবস্থিত ভারতের একমাত্র জাতীয় উদ্যান কোনটি?", ["সুলতানপুর", "সঞ্জয় গান্ধী (বোরিভালি) NP", "গুইন্ডি", "ব্যানারঘাটা"], 1, "মুম্বাইয়ের সঞ্জয় গান্ধী জাতীয় উদ্যান।"),
  prac("আয়তনে ভারতের বৃহত্তম বন্যপ্রাণ অভয়ারণ্য (WLS) কোনটি?", ["কিব্বর WLS", "দিবাং WLS", "ওয়াইল্ড অ্যাস WLS", "কোরিঙ্গা WLS"], 1, "অরুণাচল প্রদেশের দিবাং WLS।"),
  prac("ভারতের দক্ষিণতম ব্যাঘ্র প্রকল্প কোনটি?", ["পেরিয়ার TR", "আনাইমালাই TR", "কালাকাড-মুন্ডানথুরাই TR", "মুদুমালাই TR"], 2, "তামিলনাড়ুর কালাকাড-মুন্ডানথুরাই TR।"),
  prac("ভারতের দক্ষিণতম জাতীয় উদ্যান কোনটি?", ["সাইলেন্ট ভ্যালি", "গ্যালাথিয়া", "ক্যাম্পবেল বে NP", "ইরাভিকুলাম"], 2, "গ্রেট নিকোবরের ক্যাম্পবেল বে NP।"),
  prac("মধ্যপ্রদেশের কোন পার্কে বাঘের ঘনত্ব ভারতে সর্বাধিক?", ["কানহা", "পেঞ্চ", "বান্ধবগড় NP", "সাতপুরা"], 2, "বান্ধবগড় জাতীয় উদ্যানে বাঘের ঘনত্ব সর্বাধিক।"),
];

export const INDGEO_CH9 = {
  id: "ch-indgeo-09",
  moduleId: "mod-indian-geography",
  slug: "national-parks-and-reserves",
  chapterNumber: 9,
  sortOrder: 90,
  readTimeMinutes: 30,
  title: "National Parks, Sanctuaries & Biosphere Reserves",
  summary:
    "India has about 107 National Parks, 567 Wildlife Sanctuaries, 58 Tiger Reserves (2026), 18 Biosphere Reserves (13 UNESCO MAB), and 101 Ramsar sites (Aug 2026). This chapter covers state-wise protected areas, superlatives, the complete UNESCO MAB list, and key Ramsar wetlands.",
  contentHtml: CH9_EN_HTML,
  keyTakeaways: CH9_EN_TAKEAWAYS,
  quiz: CH9_QUIZ_EN,
  bnContent: {
    title: "জাতীয় উদ্যান, অভয়ারণ্য ও বায়োস্ফিয়ার রিজার্ভ",
    summary:
      "ভারতে প্রায় 107টি জাতীয় উদ্যান, 567টি অভয়ারণ্য, 58টি ব্যাঘ্র প্রকল্প (2026), 18টি বায়োস্ফিয়ার রিজার্ভ (13টি UNESCO MAB) এবং 101টি রামসার সাইট (আগস্ট 2026) রয়েছে। এই অধ্যায়ে রাজ্যভিত্তিক তালিকা ও সুপারলেটিভসমূহ সংকলিত।",
    contentHtml: CH9_BN_HTML,
    keyTakeaways: CH9_BN_TAKEAWAYS,
    quiz: CH9_QUIZ_BN,
  },
};
