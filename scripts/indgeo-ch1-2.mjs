import { pyq, prac } from "./indgeo-quiz-helper.mjs";

const fig = (src, alt, caption, w = 864, h = 1152) =>
  `<figure class="my-6 border-y border-[#e5e7eb] py-4"><img src="${src}" alt="${alt}" width="${w}" height="${h}" loading="eager" class="w-full h-auto block mx-auto" /><figcaption class="mt-2.5 text-[12px] leading-relaxed text-[#6b7280] text-center">${caption}</figcaption></figure>`;

// ===========================================================================
// CHAPTER 1 — India: Introduction & Location (PDF p. 5–12) — FULL EN + BN
// ===========================================================================

const CH1_EN_HTML = `<div class="hand-sheet">
  <h2 class="hand-sec">1.1 Basic Facts</h2>
  <h3 class="hand-sub">India — Key Statistics</h3>
  <table class="hand-table">
    <thead><tr><th>Parameter</th><th>Value</th></tr></thead>
    <tbody>
      <tr><td><strong>Total Area</strong></td><td>32,87,263 sq. km</td></tr>
      <tr><td><strong>Rank by Area (World)</strong></td><td>7th</td></tr>
      <tr><td><strong>Share of World Surface</strong></td><td>~2.4%</td></tr>
      <tr><td><strong>Population Rank (2023)</strong></td><td>1st (surpassed China)</td></tr>
      <tr><td><strong>Hemisphere</strong></td><td>Northern Hemisphere entirely</td></tr>
      <tr><td><strong>Shape</strong></td><td>Roughly triangular (southern Deccan Peninsula)</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">1.2 Latitudinal &amp; Longitudinal Extent</h2>
  <table class="hand-table">
    <thead><tr><th>Direction</th><th>Range</th><th>Points / Notes</th></tr></thead>
    <tbody>
      <tr><td><strong>Latitude (Mainland)</strong></td><td>8° 4&prime; N to 37° 6&prime; N</td><td>North–South extent: 3,214 km</td></tr>
      <tr><td><strong>Latitude (Islands)</strong></td><td>6° 45&prime; N (Indira Point)</td><td>Southernmost island point</td></tr>
      <tr><td><strong>Longitude</strong></td><td>68° 7&prime; E to 97° 25&prime; E</td><td>East–West width: 2,933 km</td></tr>
      <tr><td><strong>N–S Extent</strong></td><td>3,214 km</td><td>Indira Col (N) to Kanyakumari (S)</td></tr>
      <tr><td><strong>E–W Width</strong></td><td>2,933 km</td><td>Rann of Kutch (W) to Arunachal Pradesh (E)</td></tr>
    </tbody>
  </table>
  [[visual:indgeo-india-extent]]

  <h2 class="hand-sec">1.3 Important Latitudes &amp; Longitudes</h2>
  <h3 class="hand-sub">Tropic of Cancer (23° 30&prime; N)</h3>
  <p>Passes through the middle of India, dividing it into two broad latitudinal halves. The area north of it is nearly twice the area to its south. It passes through <strong>8 states</strong>:</p>
  <div class="hand-sticky">
    <span class="hand-sticky-title">REMEMBER · 8 States on Tropic of Cancer</span>
    <strong>Gujarat &rarr; Rajasthan &rarr; Madhya Pradesh &rarr; Chhattisgarh &rarr; Jharkhand &rarr; West Bengal &rarr; Tripura &rarr; Mizoram</strong><br/>
    Mnemonic: <em>G R M C J W T M</em> &rarr; &ldquo;Gujrat Rajasthan Mein Chhattisgarh Jharkhand West Bengal Tripura Mizoram&rdquo;
  </div>

  <h3 class="hand-sub">Standard Meridian of India — 82° 30&prime; E</h3>
  <ul class="hand-list hand-arrow">
    <li>Chosen as it lies approximately midway between the easternmost and westernmost longitudes (near Mirzapur, UP).</li>
    <li>Passes through <strong>5 states</strong> — Mnemonic: <em>&ldquo;U C My Old Aunt&rdquo;</em></li>
  </ul>
  <div class="hand-sticky">
    <span class="hand-sticky-title">REMEMBER · 5 States on Standard Meridian</span>
    <strong>Uttar Pradesh &rarr; Chhattisgarh &rarr; Madhya Pradesh &rarr; Odisha &rarr; Andhra Pradesh</strong>
  </div>

  <h3 class="hand-sub">Time Facts</h3>
  <ul class="hand-list hand-check">
    <li><strong>East–West Time Difference:</strong> ~30° longitude span &times; 4 min/degree = <strong>~2 hours difference</strong>.</li>
    <li><strong>IST (Indian Standard Time):</strong> UTC + 5:30, based on <strong>82° 30&prime; E</strong>.</li>
    <li><strong>Chai Bagan Time (Tea Garden Time):</strong> 1 hour ahead of IST — used in NE India tea gardens; introduced by the British to increase worker productivity.</li>
  </ul>

  <h2 class="hand-sec">1.4 Extremities of India</h2>
  <table class="hand-table">
    <thead><tr><th>Direction</th><th>Point</th><th>Location / State</th></tr></thead>
    <tbody>
      <tr><td><strong>Northernmost (Mainland)</strong></td><td>Indira Col</td><td>Siachen, Jammu &amp; Kashmir</td></tr>
      <tr><td><strong>Southernmost (Mainland)</strong></td><td>Kanyakumari</td><td>Tamil Nadu</td></tr>
      <tr><td><strong>Southernmost (All India incl. islands)</strong></td><td>Indira Point / Pygmalion Point</td><td>Great Nicobar Island (6° 45&prime; N) — partially submerged in 2004 Tsunami</td></tr>
      <tr><td><strong>Easternmost</strong></td><td>Kibithu</td><td>Arunachal Pradesh (near China border)</td></tr>
      <tr><td><strong>Westernmost</strong></td><td>Sir Creek / Guhar Moti</td><td>Gujarat (near Rann of Kutch)</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">1.5 Land Borders &amp; Coastline</h2>
  <table class="hand-table">
    <thead><tr><th>Parameter</th><th>Value / Detail</th></tr></thead>
    <tbody>
      <tr><td><strong>Total Land Border</strong></td><td>15,106.7 km (through 17 States/UTs)</td></tr>
      <tr><td><strong>Total Coastline</strong></td><td>11,098 km (mainland + islands, touching 13 States/UTs)</td></tr>
      <tr><td><strong>Number of Land Neighbours</strong></td><td>7 countries</td></tr>
      <tr><td><strong>Longest Land Border</strong></td><td>Bangladesh (~4,156 km)</td></tr>
      <tr><td><strong>Shortest Land Border</strong></td><td>Afghanistan (~106 km) — Wakhan Border, Ladakh</td></tr>
      <tr><td><strong>Longest State Coastline</strong></td><td>Gujarat (~2,340 km — revised figure, 2025)</td></tr>
      <tr><td><strong>Second Longest State Coastline</strong></td><td>Andhra Pradesh</td></tr>
    </tbody>
  </table>
  ${fig("/learn/indian-geography/ch1-borders-neighbours-map.jpg", "India international borders and neighbouring countries", "Fig 1.2 · India's 7 land neighbours (15,106.7 km land border), 3 maritime neighbours, and coastline (11,098 km).")}

  <h3 class="hand-sub">Neighbours and Bordering States</h3>
  <table class="hand-table">
    <thead><tr><th>Neighbour</th><th>Indian States/UTs Bordering</th></tr></thead>
    <tbody>
      <tr><td><strong>Pakistan</strong></td><td>J&amp;K, Ladakh, Punjab, Rajasthan, Gujarat</td></tr>
      <tr><td><strong>Afghanistan</strong></td><td>Ladakh only (Wakhan Border — very short, disputed)</td></tr>
      <tr><td><strong>China</strong></td><td>Ladakh, Himachal Pradesh, Uttarakhand, Sikkim, Arunachal Pradesh</td></tr>
      <tr><td><strong>Nepal</strong></td><td>Uttar Pradesh, Uttarakhand, Bihar, Sikkim, West Bengal</td></tr>
      <tr><td><strong>Bhutan</strong></td><td>Sikkim, West Bengal, Assam, Arunachal Pradesh</td></tr>
      <tr><td><strong>Bangladesh</strong></td><td>West Bengal, Assam, Meghalaya, Tripura, Mizoram</td></tr>
      <tr><td><strong>Myanmar</strong></td><td>Arunachal Pradesh, Nagaland, Manipur, Mizoram</td></tr>
      <tr><td><strong>Sri Lanka (Maritime)</strong></td><td>Separated from Tamil Nadu by Palk Strait &amp; Adam&apos;s Bridge (Rama Setu)</td></tr>
      <tr><td><strong>Maldives (Maritime)</strong></td><td>Nearest Indian territory is Minicoy Island (Lakshadweep)</td></tr>
      <tr><td><strong>Indonesia (Maritime)</strong></td><td>Maritime boundary in Andaman Sea; nearest — Indira Point, Great Nicobar</td></tr>
    </tbody>
  </table>

  <div class="hand-oval-green">
    <strong>REMEMBER · Entirely Landlocked Within India (No International Border or Coastline)</strong>
    Telangana | Madhya Pradesh | Chhattisgarh | Jharkhand | Delhi (NCT) | Chandigarh | Haryana
  </div>

  <h2 class="hand-sec">1.6 States and Capitals of India</h2>
  <h3 class="hand-sub">28 States</h3>
  <table class="hand-table">
    <thead><tr><th>State</th><th>Capital / Notes</th></tr></thead>
    <tbody>
      <tr><td><strong>Andhra Pradesh</strong></td><td>Amaravati (Hyderabad ceased to be the joint capital on 2 June 2024)</td></tr>
      <tr><td><strong>Arunachal Pradesh</strong></td><td>Itanagar</td></tr>
      <tr><td><strong>Assam</strong></td><td>Dispur</td></tr>
      <tr><td><strong>Bihar</strong></td><td>Patna</td></tr>
      <tr><td><strong>Chhattisgarh</strong></td><td>Raipur</td></tr>
      <tr><td><strong>Goa</strong></td><td>Panaji</td></tr>
      <tr><td><strong>Gujarat</strong></td><td>Gandhinagar</td></tr>
      <tr><td><strong>Haryana</strong></td><td>Chandigarh (shared with Punjab)</td></tr>
      <tr><td><strong>Himachal Pradesh</strong></td><td>Shimla (Summer); Dharamshala (Winter)</td></tr>
      <tr><td><strong>Jharkhand</strong></td><td>Ranchi</td></tr>
      <tr><td><strong>Karnataka</strong></td><td>Bengaluru</td></tr>
      <tr><td><strong>Kerala</strong></td><td>Thiruvananthapuram</td></tr>
      <tr><td><strong>Madhya Pradesh</strong></td><td>Bhopal</td></tr>
      <tr><td><strong>Maharashtra</strong></td><td>Mumbai</td></tr>
      <tr><td><strong>Manipur</strong></td><td>Imphal</td></tr>
      <tr><td><strong>Meghalaya</strong></td><td>Shillong</td></tr>
      <tr><td><strong>Mizoram</strong></td><td>Aizawl</td></tr>
      <tr><td><strong>Nagaland</strong></td><td>Kohima</td></tr>
      <tr><td><strong>Odisha</strong></td><td>Bhubaneswar</td></tr>
      <tr><td><strong>Punjab</strong></td><td>Chandigarh (shared with Haryana)</td></tr>
      <tr><td><strong>Rajasthan</strong></td><td>Jaipur</td></tr>
      <tr><td><strong>Sikkim</strong></td><td>Gangtok</td></tr>
      <tr><td><strong>Tamil Nadu</strong></td><td>Chennai</td></tr>
      <tr><td><strong>Telangana</strong></td><td>Hyderabad</td></tr>
      <tr><td><strong>Tripura</strong></td><td>Agartala</td></tr>
      <tr><td><strong>Uttar Pradesh</strong></td><td>Lucknow</td></tr>
      <tr><td><strong>Uttarakhand</strong></td><td>Dehradun (interim); Gairsain / Bhararisain (Summer)</td></tr>
      <tr><td><strong>West Bengal</strong></td><td>Kolkata</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">8 Union Territories</h3>
  <table class="hand-table">
    <thead><tr><th>UT</th><th>Capital / Notes</th></tr></thead>
    <tbody>
      <tr><td><strong>Andaman &amp; Nicobar Islands</strong></td><td>Port Blair (recently renamed <strong>Sri Vijaya Puram</strong>)</td></tr>
      <tr><td><strong>Chandigarh</strong></td><td>Chandigarh</td></tr>
      <tr><td><strong>Dadra &amp; Nagar Haveli and Daman &amp; Diu</strong></td><td>Daman (merged UT since 2020)</td></tr>
      <tr><td><strong>Delhi (NCT)</strong></td><td>New Delhi</td></tr>
      <tr><td><strong>Jammu &amp; Kashmir</strong></td><td>Srinagar (Summer); Jammu (Winter)</td></tr>
      <tr><td><strong>Ladakh</strong></td><td>Leh (administrative headquarters)</td></tr>
      <tr><td><strong>Lakshadweep</strong></td><td>Kavaratti</td></tr>
      <tr><td><strong>Puducherry</strong></td><td>Puducherry</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">&#9889; Quick MCQ Recall</h3>
  <table class="hand-table">
    <thead><tr><th>Question / Fact</th><th>Answer</th></tr></thead>
    <tbody>
      <tr><td>Area of India</td><td>32,87,263 sq. km</td></tr>
      <tr><td>India&apos;s rank by area in world</td><td>7th</td></tr>
      <tr><td>Share of world&apos;s surface area</td><td>2.4%</td></tr>
      <tr><td>Southernmost island point</td><td>Indira Point / Pygmalion Point (6° 45&prime; N)</td></tr>
      <tr><td>Standard Meridian of India</td><td>82° 30&prime; E</td></tr>
      <tr><td>Tropic of Cancer passes through</td><td>8 states: Guj, Raj, MP, CG, Jharkhand, WB, Tripura, Mizoram</td></tr>
      <tr><td>Longest land border</td><td>Bangladesh (~4,156 km)</td></tr>
      <tr><td>Shortest land border</td><td>Afghanistan (~106 km) — Wakhan Border</td></tr>
      <tr><td>Total land border length</td><td>15,106.7 km through 17 States/UTs</td></tr>
      <tr><td>Total coastline</td><td>11,098 km touching 13 States/UTs</td></tr>
      <tr><td>Longest state coastline</td><td>Gujarat (~2,340 km — revised figure, 2025)</td></tr>
      <tr><td>East–West time difference</td><td>~2 hours</td></tr>
      <tr><td>IST based on</td><td>82° 30&prime; E &rarr; UTC + 5:30</td></tr>
      <tr><td>Chai Bagan Time</td><td>1 hour ahead of IST (NE India tea gardens)</td></tr>
      <tr><td>Landlocked states (no border/coast)</td><td>Telangana, MP, CG, Jharkhand, Delhi, Chandigarh, Haryana</td></tr>
      <tr><td>Northernmost point</td><td>Indira Col, Kashmir</td></tr>
      <tr><td>Southernmost mainland point</td><td>Kanyakumari, Tamil Nadu</td></tr>
      <tr><td>Easternmost point</td><td>Kibithu, Arunachal Pradesh</td></tr>
      <tr><td>Westernmost point</td><td>Guhar Moti / Sir Creek, Gujarat</td></tr>
    </tbody>
  </table>
</div>`;

const CH1_BN_HTML = `<div class="hand-sheet">
  <h2 class="hand-sec">1.1 মৌলিক তথ্য</h2>
  <h3 class="hand-sub">ভারত — প্রধান পরিসংখ্যান</h3>
  <table class="hand-table">
    <thead><tr><th>পরিমাপ</th><th>মান</th></tr></thead>
    <tbody>
      <tr><td><strong>মোট আয়তন</strong></td><td>32,87,263 বর্গ কিমি</td></tr>
      <tr><td><strong>আয়তনে বিশ্বে স্থান</strong></td><td>7ম</td></tr>
      <tr><td><strong>বিশ্বের স্থলভাগের অংশ</strong></td><td>~2.4%</td></tr>
      <tr><td><strong>জনসংখ্যায় স্থান (2023)</strong></td><td>1ম (চীনকে অতিক্রম করে)</td></tr>
      <tr><td><strong>গোলার্ধ</strong></td><td>সম্পূর্ণভাবে উত্তর গোলার্ধ</td></tr>
      <tr><td><strong>আকৃতি</strong></td><td>মোটামুটি ত্রিভুজাকার (দক্ষিণে দাক্ষিণাত্য উপদ্বীপ)</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">1.2 অক্ষাংশীয় ও দ্রাঘিমাগত বিস্তার</h2>
  <table class="hand-table">
    <thead><tr><th>দিক</th><th>সীমা</th><th>বিন্দু / নোট</th></tr></thead>
    <tbody>
      <tr><td><strong>অক্ষাংশ (মূল ভূখণ্ড)</strong></td><td>8° 4&prime; N থেকে 37° 6&prime; N</td><td>উত্তর–দক্ষিণ বিস্তার: 3,214 কিমি</td></tr>
      <tr><td><strong>অক্ষাংশ (দ্বীপসহ)</strong></td><td>6° 45&prime; N (ইন্দিরা পয়েন্ট)</td><td>দক্ষিণতম দ্বীপ বিন্দু</td></tr>
      <tr><td><strong>দ্রাঘিমা</strong></td><td>68° 7&prime; E থেকে 97° 25&prime; E</td><td>পূর্ব–পশ্চিম বিস্তার: 2,933 কিমি</td></tr>
      <tr><td><strong>উত্তর–দক্ষিণ বিস্তার</strong></td><td>3,214 কিমি</td><td>ইন্দিরা কল (উ.) থেকে কন্যাকুমারী (দ.)</td></tr>
      <tr><td><strong>পূর্ব–পশ্চিম প্রস্থ</strong></td><td>2,933 কিমি</td><td>কচ্ছের রণ (প.) থেকে অরুণাচল প্রদেশ (পূ.)</td></tr>
    </tbody>
  </table>
  [[visual:indgeo-india-extent]]

  <h2 class="hand-sec">1.3 গুরুত্বপূর্ণ অক্ষরেখা ও দ্রাঘিমারেখা</h2>
  <h3 class="hand-sub">কর্কটক্রান্তি রেখা (23° 30&prime; N)</h3>
  <p>ভারতের মাঝামাঝি দিয়ে গিয়ে দেশটিকে দুটি অক্ষাংশীয় অর্ধে ভাগ করেছে। এর উত্তরের অংশ দক্ষিণের প্রায় দ্বিগুণ। এটি <strong>8টি রাজ্যের</strong> ওপর দিয়ে গেছে:</p>
  <div class="hand-sticky">
    <span class="hand-sticky-title">মনে রাখুন · কর্কটক্রান্তি রেখার 8টি রাজ্য</span>
    <strong>গুজরাট &rarr; রাজস্থান &rarr; মধ্যপ্রদেশ &rarr; ছত্তিশগড় &rarr; ঝাড়খণ্ড &rarr; পশ্চিমবঙ্গ &rarr; ত্রিপুরা &rarr; মিজোরাম</strong><br/>
    কৌশল: <em>G R M C J W T M</em>
  </div>

  <h3 class="hand-sub">ভারতের প্রমাণ দ্রাঘিমা — 82° 30&prime; E</h3>
  <ul class="hand-list hand-arrow">
    <li>পূর্বতম ও পশ্চিমতম দ্রাঘিমার মাঝামাঝি (উত্তরপ্রদেশের মির্জাপুরের কাছে) হওয়ায় এটি নির্বাচিত।</li>
    <li><strong>5টি রাজ্যের</strong> ওপর দিয়ে গেছে — কৌশল: <em>&ldquo;U C My Old Aunt&rdquo;</em></li>
  </ul>
  <div class="hand-sticky">
    <span class="hand-sticky-title">মনে রাখুন · প্রমাণ দ্রাঘিমার 5টি রাজ্য</span>
    <strong>উত্তরপ্রদেশ &rarr; ছত্তিশগড় &rarr; মধ্যপ্রদেশ &rarr; ওড়িশা &rarr; অন্ধ্রপ্রদেশ</strong>
  </div>

  <h3 class="hand-sub">সময় সংক্রান্ত তথ্য</h3>
  <ul class="hand-list hand-check">
    <li><strong>পূর্ব–পশ্চিম সময়ের পার্থক্য:</strong> ~30° &times; 4 মিনিট/ডিগ্রি = <strong>~2 ঘণ্টা</strong>।</li>
    <li><strong>IST (ভারতীয় প্রমাণ সময়):</strong> UTC + 5:30 (<strong>82° 30&prime; E</strong> ভিত্তিক)।</li>
    <li><strong>চাই বাগান টাইম:</strong> IST থেকে 1 ঘণ্টা এগিয়ে — উ.–পূ. ভারতের চা বাগানে ব্রিটিশরা শ্রমিকদের উৎপাদনশীলতা বাড়াতে চালু করে।</li>
  </ul>

  <h2 class="hand-sec">1.4 ভারতের চরম বিন্দুসমূহ</h2>
  <table class="hand-table">
    <thead><tr><th>দিক</th><th>বিন্দু</th><th>অবস্থান / রাজ্য</th></tr></thead>
    <tbody>
      <tr><td><strong>উত্তরতম (মূল ভূখণ্ড)</strong></td><td>ইন্দিরা কল</td><td>সিয়াচেন, জম্মু ও কাশ্মীর</td></tr>
      <tr><td><strong>দক্ষিণতম (মূল ভূখণ্ড)</strong></td><td>কন্যাকুমারী</td><td>তামিলনাড়ু</td></tr>
      <tr><td><strong>দক্ষিণতম (সমগ্র ভারত)</strong></td><td>ইন্দিরা পয়েন্ট / পিগম্যালিয়ন পয়েন্ট</td><td>গ্রেট নিকোবর দ্বীপ (6° 45&prime; N) — 2004 সুনামিতে আংশিক নিমজ্জিত</td></tr>
      <tr><td><strong>পূর্বতম</strong></td><td>কিবিথু (Kibithu)</td><td>অরুণাচল প্রদেশ (চীন সীমান্তের কাছে)</td></tr>
      <tr><td><strong>পশ্চিমতম</strong></td><td>স্যার ক্রিক / গুহার মোতি</td><td>গুজরাট (কচ্ছের রণের কাছে)</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">1.5 স্থল সীমান্ত ও উপকূলরেখা</h2>
  <table class="hand-table">
    <thead><tr><th>পরিমাপ</th><th>মান / বিবরণ</th></tr></thead>
    <tbody>
      <tr><td><strong>মোট স্থল সীমান্ত</strong></td><td>15,106.7 কিমি (17টি রাজ্য/UT)</td></tr>
      <tr><td><strong>মোট উপকূলরেখা</strong></td><td>11,098 কিমি (মূল ভূখণ্ড + দ্বীপপুঞ্জ, 13টি রাজ্য/UT)</td></tr>
      <tr><td><strong>স্থল প্রতিবেশী দেশ</strong></td><td>7টি দেশ</td></tr>
      <tr><td><strong>দীর্ঘতম স্থল সীমান্ত</strong></td><td>বাংলাদেশ (~4,156 কিমি)</td></tr>
      <tr><td><strong>ক্ষুদ্রতম স্থল সীমান্ত</strong></td><td>আফগানিস্তান (~106 কিমি) — ওয়াখান সীমান্ত, লাদাখ</td></tr>
      <tr><td><strong>দীর্ঘতম উপকূলরেখা (রাজ্য)</strong></td><td>গুজরাট (~2,340 কিমি — সংশোধিত, 2025)</td></tr>
      <tr><td><strong>২য় দীর্ঘতম উপকূলরেখা</strong></td><td>অন্ধ্রপ্রদেশ</td></tr>
    </tbody>
  </table>
  ${fig("/learn/indian-geography/ch1-borders-neighbours-map.jpg", "ভারতের আন্তর্জাতিক সীমান্ত ও প্রতিবেশী দেশসমূহ", "চিত্র ১.২ · ভারতের 7টি স্থল প্রতিবেশী (15,106.7 কিমি সীমান্ত), 3টি জলসীমা প্রতিবেশী এবং উপকূলরেখা (11,098 কিমি)।")}

  <h3 class="hand-sub">প্রতিবেশী দেশ ও সীমান্তবর্তী রাজ্য</h3>
  <table class="hand-table">
    <thead><tr><th>প্রতিবেশী দেশ</th><th>সীমান্তবর্তী ভারতীয় রাজ্য/UT</th></tr></thead>
    <tbody>
      <tr><td><strong>পাকিস্তান</strong></td><td>জম্মু ও কাশ্মীর, লাদাখ, পাঞ্জাব, রাজস্থান, গুজরাট</td></tr>
      <tr><td><strong>আফগানিস্তান</strong></td><td>শুধুমাত্র লাদাখ (ওয়াখান সীমান্ত — বিতর্কিত)</td></tr>
      <tr><td><strong>চীন</strong></td><td>লাদাখ, হিমাচল প্রদেশ, উত্তরাখণ্ড, সিকিম, অরুণাচল প্রদেশ</td></tr>
      <tr><td><strong>নেপাল</strong></td><td>উত্তরপ্রদেশ, উত্তরাখণ্ড, বিহার, সিকিম, পশ্চিমবঙ্গ</td></tr>
      <tr><td><strong>ভুটান</strong></td><td>সিকিম, পশ্চিমবঙ্গ, আসাম, অরুণাচল প্রদেশ</td></tr>
      <tr><td><strong>বাংলাদেশ</strong></td><td>পশ্চিমবঙ্গ, আসাম, মেঘালয়, ত্রিপুরা, মিজোরাম</td></tr>
      <tr><td><strong>মায়ানমার</strong></td><td>অরুণাচল প্রদেশ, নাগাল্যান্ড, মণিপুর, মিজোরাম</td></tr>
      <tr><td><strong>শ্রীলঙ্কা (জলসীমা)</strong></td><td>পক প্রণালী ও আদম&apos;স ব্রিজ (রাম সেতু) দ্বারা তামিলনাড়ু থেকে বিচ্ছিন্ন</td></tr>
      <tr><td><strong>মালদ্বীপ (জলসীমা)</strong></td><td>নিকটতম ভারতীয় ভূখণ্ড মিনিকয় দ্বীপ (লাক্ষাদ্বীপ)</td></tr>
      <tr><td><strong>ইন্দোনেশিয়া (জলসীমা)</strong></td><td>আন্দামান সাগরে জলসীমা; নিকটতম ইন্দিরা পয়েন্ট, গ্রেট নিকোবর</td></tr>
    </tbody>
  </table>

  <div class="hand-oval-green">
    <strong>মনে রাখুন · সম্পূর্ণ স্থলবেষ্টিত রাজ্য/UT (আন্তর্জাতিক সীমান্ত বা উপকূল নেই)</strong>
    তেলেঙ্গানা | মধ্যপ্রদেশ | ছত্তিশগড় | ঝাড়খণ্ড | দিল্লি (NCT) | চণ্ডীগড় | হরিয়ানা
  </div>

  <h2 class="hand-sec">1.6 ভারতের রাজ্য ও রাজধানী</h2>
  <h3 class="hand-sub">28টি রাজ্য</h3>
  <table class="hand-table">
    <thead><tr><th>রাজ্য</th><th>রাজধানী / নোট</th></tr></thead>
    <tbody>
      <tr><td><strong>অন্ধ্রপ্রদেশ</strong></td><td>অমরাবতী (2 জুন 2024 থেকে হায়দরাবাদ আর যৌথ রাজধানী নয়)</td></tr>
      <tr><td><strong>অরুণাচল প্রদেশ</strong></td><td>ইটানগর</td></tr>
      <tr><td><strong>আসাম</strong></td><td>দিসপুর</td></tr>
      <tr><td><strong>বিহার</strong></td><td>পাটনা</td></tr>
      <tr><td><strong>ছত্তিশগড়</strong></td><td>রায়পুর</td></tr>
      <tr><td><strong>গোয়া</strong></td><td>পানাজি</td></tr>
      <tr><td><strong>গুজরাট</strong></td><td>গান্ধীনগর</td></tr>
      <tr><td><strong>হরিয়ানা</strong></td><td>চণ্ডীগড় (পাঞ্জাবের সাথে যৌথ)</td></tr>
      <tr><td><strong>হিমাচল প্রদেশ</strong></td><td>সিমলা (গ্রীষ্ম); ধর্মশালা (শীত)</td></tr>
      <tr><td><strong>ঝাড়খণ্ড</strong></td><td>রাঁচি</td></tr>
      <tr><td><strong>কর্ণাটক</strong></td><td>বেঙ্গালুরু</td></tr>
      <tr><td><strong>কেরালা</strong></td><td>তিরুবনন্তপুরম</td></tr>
      <tr><td><strong>মধ্যপ্রদেশ</strong></td><td>ভোপাল</td></tr>
      <tr><td><strong>মহারাষ্ট্র</strong></td><td>মুম্বাই</td></tr>
      <tr><td><strong>মণিপুর</strong></td><td>ইম্ফল</td></tr>
      <tr><td><strong>মেঘালয়</strong></td><td>শিলং</td></tr>
      <tr><td><strong>মিজোরাম</strong></td><td>আইজল</td></tr>
      <tr><td><strong>নাগাল্যান্ড</strong></td><td>কোহিমা</td></tr>
      <tr><td><strong>ওড়িশা</strong></td><td>ভুবনেশ্বর</td></tr>
      <tr><td><strong>পাঞ্জাব</strong></td><td>চণ্ডীগড় (হরিয়ানার সাথে যৌথ)</td></tr>
      <tr><td><strong>রাজস্থান</strong></td><td>জয়পুর</td></tr>
      <tr><td><strong>সিকিম</strong></td><td>গ্যাংটক</td></tr>
      <tr><td><strong>তামিলনাড়ু</strong></td><td>চেন্নাই</td></tr>
      <tr><td><strong>তেলেঙ্গানা</strong></td><td>হায়দরাবাদ</td></tr>
      <tr><td><strong>ত্রিপুরা</strong></td><td>আগরতলা</td></tr>
      <tr><td><strong>উত্তরপ্রদেশ</strong></td><td>লখনউ</td></tr>
      <tr><td><strong>উত্তরাখণ্ড</strong></td><td>দেরাদুন (অন্তর্বর্তী); গৈরসৈন / ভরারিসৈন (গ্রীষ্ম)</td></tr>
      <tr><td><strong>পশ্চিমবঙ্গ</strong></td><td>কলকাতা</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">8টি কেন্দ্রশাসিত অঞ্চল (UT)</h3>
  <table class="hand-table">
    <thead><tr><th>কেন্দ্রশাসিত অঞ্চল</th><th>রাজধানী / নোট</th></tr></thead>
    <tbody>
      <tr><td><strong>আন্দামান ও নিকোবর দ্বীপপুঞ্জ</strong></td><td>পোর্ট ব্লেয়ার (নতুন নাম <strong>শ্রী বিজয় পুরম</strong>)</td></tr>
      <tr><td><strong>চণ্ডীগড়</strong></td><td>চণ্ডীগড়</td></tr>
      <tr><td><strong>দাদরা ও নগর হাভেলি এবং দমন ও দিউ</strong></td><td>দমন (2020 থেকে একীভূত)</td></tr>
      <tr><td><strong>দিল্লি (NCT)</strong></td><td>নয়াদিল্লি</td></tr>
      <tr><td><strong>জম্মু ও কাশ্মীর</strong></td><td>শ্রীনগর (গ্রীষ্ম); জম্মু (শীত)</td></tr>
      <tr><td><strong>লাদাখ</strong></td><td>লেহ (প্রশাসনিক সদর দপ্তর)</td></tr>
      <tr><td><strong>লাক্ষাদ্বীপ</strong></td><td>কাভারাত্তি</td></tr>
      <tr><td><strong>পুদুচেরি</strong></td><td>পুদুচেরি</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">&#9889; দ্রুত MCQ পুনরাবৃত্তি</h3>
  <table class="hand-table">
    <thead><tr><th>তথ্য / প্রশ্ন</th><th>উত্তর</th></tr></thead>
    <tbody>
      <tr><td>ভারতের মোট আয়তন</td><td>32,87,263 বর্গ কিমি</td></tr>
      <tr><td>আয়তনে বিশ্বে ভারতের স্থান</td><td>7ম</td></tr>
      <tr><td>বিশ্বের স্থলভাগের অংশ</td><td>2.4%</td></tr>
      <tr><td>দক্ষিণতম দ্বীপ বিন্দু</td><td>ইন্দিরা পয়েন্ট / পিগম্যালিয়ন পয়েন্ট (6° 45&prime; N)</td></tr>
      <tr><td>ভারতের প্রমাণ দ্রাঘিমা</td><td>82° 30&prime; E</td></tr>
      <tr><td>কর্কটক্রান্তি রেখা গেছে</td><td>8টি রাজ্য: গুজরাট, রাজস্থান, MP, CG, ঝাড়খণ্ড, WB, ত্রিপুরা, মিজোরাম</td></tr>
      <tr><td>দীর্ঘতম স্থল সীমান্ত</td><td>বাংলাদেশ (~4,156 কিমি)</td></tr>
      <tr><td>ক্ষুদ্রতম স্থল সীমান্ত</td><td>আফগানিস্তান (~106 কিমি) — ওয়াখান সীমান্ত</td></tr>
      <tr><td>মোট স্থল সীমান্তের দৈর্ঘ্য</td><td>15,106.7 কিমি (17টি রাজ্য/UT)</td></tr>
      <tr><td>মোট উপকূলরেখা</td><td>11,098 কিমি (13টি রাজ্য/UT)</td></tr>
      <tr><td>দীর্ঘতম রাজ্য উপকূলরেখা</td><td>গুজরাট (~2,340 কিমি — সংশোধিত 2025)</td></tr>
      <tr><td>পূর্ব–পশ্চিম সময়ের পার্থক্য</td><td>~2 ঘণ্টা</td></tr>
      <tr><td>IST ভিত্তি</td><td>82° 30&prime; E &rarr; UTC + 5:30</td></tr>
      <tr><td>চাই বাগান টাইম</td><td>IST থেকে 1 ঘণ্টা এগিয়ে (উ.–পূ. ভারতের চা বাগান)</td></tr>
      <tr><td>সম্পূর্ণ স্থলবেষ্টিত রাজ্য/UT</td><td>তেলেঙ্গানা, MP, CG, ঝাড়খণ্ড, দিল্লি, চণ্ডীগড়, হরিয়ানা</td></tr>
      <tr><td>উত্তরতম বিন্দু</td><td>ইন্দিরা কল, কাশ্মীর</td></tr>
      <tr><td>দক্ষিণতম মূল ভূখণ্ড বিন্দু</td><td>কন্যাকুমারী, তামিলনাড়ু</td></tr>
      <tr><td>পূর্বতম বিন্দু</td><td>কিবিথু, অরুণাচল প্রদেশ</td></tr>
      <tr><td>পশ্চিমতম বিন্দু</td><td>গুহার মোতি / স্যার ক্রিক, গুজরাট</td></tr>
    </tbody>
  </table>
</div>`;

const CH1_EN_TAKEAWAYS = [
  "India: 7th largest by area (2.4% of world area); most populous since 2023.",
  "Latitude 8°4′N–37°6′N; longitude 68°7′E–97°25′E.",
  "N–S 3,214 km; E–W 2,933 km; Tropic of Cancer crosses 8 states.",
  "Standard Meridian 82°30′E (near Mirzapur) → IST = UTC + 5:30.",
  "Southernmost point: Indira Point (Great Nicobar); mainland: Kanyakumari.",
  "Longest land border: Bangladesh; Gujarat has the longest coastline (~2,340 km).",
  "28 States and 8 Union Territories.",
];

const CH1_BN_TAKEAWAYS = [
  "ভারত: আয়তনে 7ম বৃহত্তম (বিশ্বের 2.4%); 2023 থেকে জনসংখ্যায় 1ম।",
  "অক্ষাংশ 8°4′N–37°6′N; দ্রাঘিমা 68°7′E–97°25′E।",
  "উ.–দ. 3,214 কিমি; পূ.–প. 2,933 কিমি; কর্কটক্রান্তি 8টি রাজ্যের ওপর দিয়ে গেছে।",
  "প্রমাণ দ্রাঘিমা 82°30′E (মির্জাপুরের কাছে) → IST = UTC + 5:30।",
  "দক্ষিণতম বিন্দু: ইন্দিরা পয়েন্ট (গ্রেট নিকোবর); মূল ভূখণ্ড: কন্যাকুমারী।",
  "দীর্ঘতম স্থল সীমান্ত: বাংলাদেশ; গুজরাটের উপকূলরেখা দীর্ঘতম (~2,340 কিমি)।",
  "28টি রাজ্য ও 8টি কেন্দ্রশাসিত অঞ্চল।",
];

const CH1_QUIZ_EN = [
  pyq("SSC CGL · 2023 · Shift 1", "What is the total geographical area of India?", ["32,87,263 sq. km", "29,73,190 sq. km", "35,12,450 sq. km", "30,45,600 sq. km"], 0, "India's area is 32,87,263 sq. km, ~2.4% of the world's surface (7th largest)."),
  pyq("SSC CHSL · 2022 · Shift 2", "The Tropic of Cancer (23°30′N) passes through how many Indian states?", ["6", "7", "8", "9"], 2, "8 states: Gujarat, Rajasthan, MP, Chhattisgarh, Jharkhand, West Bengal, Tripura, and Mizoram."),
  pyq("RRB NTPC · 2021 · Shift 1", "Which state has the longest coastline in India (revised 2025 figure)?", ["Andhra Pradesh", "Tamil Nadu", "Maharashtra", "Gujarat"], 3, "Gujarat has the longest coastline (~2,340 km revised figure, 2025), followed by Andhra Pradesh."),
  pyq("SSC CGL · 2022 · Shift 3", "India's Standard Meridian (82°30′E) passes through which of the following states?", ["Bihar", "Uttar Pradesh", "West Bengal", "Jharkhand"], 1, "It passes through 5 states: UP, Chhattisgarh, MP, Odisha, and Andhra Pradesh."),
  pyq("IB ACIO · 2021 · Shift 1", "Which country shares the longest land border with India?", ["China", "Pakistan", "Bangladesh", "Myanmar"], 2, "Bangladesh shares ~4,156 km — the longest land border with India."),
  pyq("SSC MTS · 2023 · Shift 2", "What is the southernmost point of India including islands?", ["Kanyakumari", "Indira Point", "Rameswaram", "Minicoy"], 1, "Indira Point / Pygmalion Point (6°45′N) in Great Nicobar Island."),
  pyq("RRB NTPC · 2021 · Shift 2", "What is the approximate east–west width of India?", ["3,214 km", "2,933 km", "2,500 km", "3,500 km"], 1, "East–West width is 2,933 km (Rann of Kutch to Arunachal Pradesh)."),
  pyq("SSC CPO · 2022 · Shift 1", "Which is the easternmost point of India?", ["Ziro", "Tawang", "Kibithu", "Dong"], 2, "Kibithu in Arunachal Pradesh near the China border."),
  pyq("SSC CGL · 2021 · Shift 2", "Which strait separates India from Sri Lanka?", ["Bering Strait", "Malacca Strait", "Palk Strait", "Hormuz Strait"], 2, "Palk Strait and Adam's Bridge (Rama Setu) separate Tamil Nadu from Sri Lanka."),
  pyq("SSC CHSL · 2023 · Shift 1", "Which country shares the shortest land border with India?", ["Bhutan", "Afghanistan", "Myanmar", "Nepal"], 1, "Afghanistan shares ~106 km along the Wakhan Border in Ladakh."),
  pyq("RRB Group D · 2022 · Shift 2", "What is the capital of Dadra & Nagar Haveli and Daman & Diu (merged UT since 2020)?", ["Silvassa", "Diu", "Daman", "Panaji"], 2, "Daman is the capital of the merged UT since 2020."),
  pyq("SSC CGL · 2024 · Shift 1", "Port Blair, the capital of Andaman & Nicobar Islands, was recently renamed as:", ["Swaraj Dweep", "Sri Vijaya Puram", "Shaheed Dweep", "Netaji Nagar"], 1, "Port Blair was renamed Sri Vijaya Puram."),
  pyq("SSC GD · 2023 · Shift 2", "Which Indian state/UT is entirely landlocked (no international border or coastline)?", ["Assam", "Rajasthan", "Telangana", "Gujarat"], 2, "Telangana, MP, Chhattisgarh, Jharkhand, Haryana, Delhi (NCT), and Chandigarh are completely landlocked."),
  prac("Chai Bagan Time used in Northeast India tea gardens is how far ahead of IST?", ["30 minutes", "1 hour", "1 hour 30 minutes", "2 hours"], 1, "Chai Bagan Time is 1 hour ahead of IST, introduced by the British."),
  prac("Which pair represents the westernmost and northernmost points of India?", ["Sir Creek & Siachen", "Guhar Moti & Indira Col", "Kutch & Kargil", "Dwarka & Leh"], 1, "Westernmost: Sir Creek / Guhar Moti (Gujarat); Northernmost: Indira Col (Siachen, J&K)."),
  prac("Hyderabad ceased to be the joint capital of Andhra Pradesh on:", ["2 June 2020", "15 August 2023", "2 June 2024", "1 January 2025"], 2, "Amaravati is Andhra Pradesh's capital; Hyderabad ceased to be joint capital on 2 June 2024."),
  prac("Which Indian territory lies closest to the Maldives?", ["Kavaratti", "Minicoy Island", "Great Nicobar", "Kanyakumari"], 1, "Minicoy Island in Lakshadweep is nearest to the Maldives."),
  prac("The summer capital of Uttarakhand is:", ["Nainital", "Mussoorie", "Gairsain (Bhararisain)", "Almora"], 2, "Dehradun is interim capital; Gairsain/Bhararisain is the summer capital."),
];

const CH1_QUIZ_BN = [
  pyq("SSC CGL · 2023 · Shift 1", "ভারতের মোট ভৌগোলিক আয়তন কত?", ["32,87,263 বর্গ কিমি", "29,73,190 বর্গ কিমি", "35,12,450 বর্গ কিমি", "30,45,600 বর্গ কিমি"], 0, "ভারতের আয়তন 32,87,263 বর্গ কিমি (বিশ্বের ~2.4%, 7ম বৃহত্তম)।"),
  pyq("SSC CHSL · 2022 · Shift 2", "কর্কটক্রান্তি রেখা (23°30′N) ভারতের কয়টি রাজ্যের ওপর দিয়ে গেছে?", ["6", "7", "8", "9"], 2, "8টি রাজ্য: গুজরাট, রাজস্থান, MP, ছত্তিশগড়, ঝাড়খণ্ড, পশ্চিমবঙ্গ, ত্রিপুরা ও মিজোরাম।"),
  pyq("RRB NTPC · 2021 · Shift 1", "ভারতের কোন রাজ্যের উপকূলরেখা দীর্ঘতম (2025 সংশোধিত তথ্য)?", ["অন্ধ্রপ্রদেশ", "তামিলনাড়ু", "মহারাষ্ট্র", "গুজরাট"], 3, "গুজরাটের উপকূলরেখা দীর্ঘতম (~2,340 কিমি), দ্বিতীয় অন্ধ্রপ্রদেশ।"),
  pyq("SSC CGL · 2022 · Shift 3", "ভারতের প্রমাণ দ্রাঘিমা (82°30′E) নিচের কোন রাজ্যের ওপর দিয়ে গেছে?", ["বিহার", "উত্তরপ্রদেশ", "পশ্চিমবঙ্গ", "ঝাড়খণ্ড"], 1, "এটি 5টি রাজ্যের ওপর দিয়ে গেছে: উত্তরপ্রদেশ, ছত্তিশগড়, মধ্যপ্রদেশ, ওড়িশা ও অন্ধ্রপ্রদেশ।"),
  pyq("IB ACIO · 2021 · Shift 1", "কোন দেশ ভারতের সাথে দীর্ঘতম স্থল সীমান্ত ভাগ করে?", ["চীন", "পাকিস্তান", "বাংলাদেশ", "মায়ানমার"], 2, "বাংলাদেশের সাথে ভারতের সীমান্ত ~4,156 কিমি — দীর্ঘতম।"),
  pyq("SSC MTS · 2023 · Shift 2", "দ্বীপপুঞ্জসহ ভারতের দক্ষিণতম বিন্দু কোনটি?", ["কন্যাকুমারী", "ইন্দিরা পয়েন্ট", "রামেশ্বরম", "মিনিকয়"], 1, "গ্রেট নিকোবর দ্বীপের ইন্দিরা পয়েন্ট / পিগম্যালিয়ন পয়েন্ট (6°45′N)।"),
  pyq("RRB NTPC · 2021 · Shift 2", "ভারতের পূর্ব–পশ্চিম প্রস্থ আনুমানিক কত?", ["3,214 কিমি", "2,933 কিমি", "2,500 কিমি", "3,500 কিমি"], 1, "পূর্ব–পশ্চিম প্রস্থ 2,933 কিমি।"),
  pyq("SSC CPO · 2022 · Shift 1", "ভারতের পূর্বতম বিন্দু কোনটি?", ["জিরো", "তাওয়াং", "কিবিথু", "ডং"], 2, "অরুণাচল প্রদেশের কিবিথু (চীন সীমান্তের কাছে)।"),
  pyq("SSC CGL · 2021 · Shift 2", "কোন প্রণালী ভারতকে শ্রীলঙ্কা থেকে বিচ্ছিন্ন করেছে?", ["বেরিং প্রণালী", "মালাক্কা প্রণালী", "পক প্রণালী", "হরমুজ প্রণালী"], 2, "পক প্রণালী ও রাম সেতু তামিলনাড়ুকে শ্রীলঙ্কা থেকে বিচ্ছিন্ন করেছে।"),
  pyq("SSC CHSL · 2023 · Shift 1", "কোন দেশ ভারতের সাথে ক্ষুদ্রতম স্থল সীমান্ত ভাগ করে?", ["ভুটান", "আফগানিস্তান", "মায়ানমার", "নেপাল"], 1, "আফগানিস্তান (ওয়াখান সীমান্ত, লাদাখ) ~106 কিমি।"),
  pyq("RRB Group D · 2022 · Shift 2", "দাদরা ও নগর হাভেলি এবং দমন ও দিউ-এর রাজধানী কী?", ["সিলভাসা", "দিউ", "দমন", "পানাজি"], 2, "2020 সালে একীভূত হওয়ার পর দমন এর রাজধানী।"),
  pyq("SSC CGL · 2024 · Shift 1", "পোর্ট ব্লেয়ারের নতুন নাম কী?", ["স্বরাজ দ্বীপ", "শ্রী বিজয় পুরম", "শহীদ দ্বীপ", "নেতাজি নগর"], 1, "পোর্ট ব্লেয়ারের নাম পরিবর্তন করে শ্রী বিজয় পুরম রাখা হয়েছে।"),
  pyq("SSC GD · 2023 · Shift 2", "নিচের কোন রাজ্য সম্পূর্ণ স্থলবেষ্টিত?", ["আসাম", "রাজস্থান", "তেলেঙ্গানা", "গুজরাট"], 2, "তেলেঙ্গানা, MP, ছত্তিশগড়, ঝাড়খণ্ড, হরিয়ানা, দিল্লি ও চণ্ডীগড় সম্পূর্ণ স্থলবেষ্টিত।"),
  prac("উত্তর-পূর্ব ভারতের চা বাগানে ব্যবহৃত চাই বাগান টাইম IST থেকে কত ঘণ্টা এগিয়ে?", ["30 মিনিট", "1 ঘণ্টা", "1 ঘণ্টা 30 মিনিট", "2 ঘণ্টা"], 1, "ব্রিটিশদের প্রবর্তিত চাই বাগান টাইম IST থেকে 1 ঘণ্টা এগিয়ে।"),
  prac("কোন জোড়াটি ভারতের পশ্চিমতম ও উত্তরতম বিন্দু নির্দেশ করে?", ["স্যার ক্রিক ও সিয়াচেন", "গুহার মোতি ও ইন্দিরা কল", "কচ্ছ ও কার্গিল", "দ্বারকা ও লেহ"], 1, "পশ্চিমতম গুহার মোতি/স্যার ক্রিক ও উত্তরতম ইন্দিরা কল।"),
  prac("কবে থেকে হায়দরাবাদ অন্ধ্রপ্রদেশের যৌথ রাজধানী থাকা বন্ধ হয়?", ["2 জুন 2020", "15 আগস্ট 2023", "2 জুন 2024", "1 জানুয়ারি 2025"], 2, "2 জুন 2024 থেকে অমরাবতী অন্ধ্রপ্রদেশের একমাত্র রাজধানী।"),
  prac("মালদ্বীপের সবচেয়ে কাছের ভারতীয় ভূখণ্ড কোনটি?", ["কাভারাত্তি", "মিনিকয় দ্বীপ", "গ্রেট নিকোবর", "কন্যাকুমারী"], 1, "লাক্ষাদ্বীপের মিনিকয় দ্বীপ মালদ্বীপের নিকটতম।"),
  prac("উত্তরাখণ্ডের গ্রীষ্মকালীন রাজধানী কোনটি?", ["নৈনিতাল", "মুসৌরি", "গৈরসৈন (ভরারিসৈন)", "আলমোড়া"], 2, "দেরাদুন অন্তর্বর্তী ও গৈরসৈন/ভরারিসৈন গ্রীষ্মকালীন রাজধানী।"),
];

export const INDGEO_CH1 = {
  id: "ch-indgeo-01",
  moduleId: "mod-indian-geography",
  slug: "introduction-and-location",
  chapterNumber: 1,
  sortOrder: 10,
  readTimeMinutes: 16,
  title: "India: Introduction & Location",
  summary:
    "India is the seventh largest country in the world by area and, as of 2023, the most populous nation, surpassing China. It occupies a unique geostrategic position in South Asia, jutting into the Indian Ocean between the Arabian Sea and the Bay of Bengal.",
  contentHtml: CH1_EN_HTML,
  keyTakeaways: CH1_EN_TAKEAWAYS,
  quiz: CH1_QUIZ_EN,
  bnContent: {
    title: "ভারত: পরিচিতি ও অবস্থান",
    summary:
      "আয়তনের দিক থেকে ভারত বিশ্বের সপ্তম বৃহত্তম দেশ এবং 2023 সাল থেকে চীনকে অতিক্রম করে সর্বাধিক জনবহুল দেশ। আরব সাগর ও বঙ্গোপসাগরের মাঝে ভারত মহাসাগরে প্রসারিত থাকায় দক্ষিণ এশিয়ায় এর ভৌগোলিক ও কৌশলগত অবস্থান অনন্য।",
    contentHtml: CH1_BN_HTML,
    keyTakeaways: CH1_BN_TAKEAWAYS,
    quiz: CH1_QUIZ_BN,
  },
};

// ===========================================================================
// CHAPTER 2 — Physiographic Divisions of India (PDF p. 13–40, sections 2.1–2.18)
// FULL 1:1 EN + BN + ALL 5 QUICK MCQ RECALL TABLES + 4 MAPS/DIAGRAMS
// ===========================================================================

const CH2_EN_HTML = `<div class="hand-sheet">
  [[visual:indgeo-physio-map]]
  <p><strong>THE HIMALAYAS &amp; TRANS-HIMALAYAS:</strong> The Himalayas are a young fold mountain system, the highest and most extensive in the world, formed by the convergence of the Indian and Eurasian tectonic plates and the closure of the ancient Tethys Sea. Multiple episodes of upliftment created parallel ranges running broadly west to east.</p>

  <h2 class="hand-sec">2.1 Origin &amp; Basic Facts</h2>
  <div class="hand-sticky">
    <span class="hand-sticky-title">REMEMBER · Key Physical Statistics</span>
    <ul class="hand-list hand-arrow">
      <li><strong>Formation:</strong> Convergence of Indian Plate &amp; Eurasian Plate (closure of Tethys Sea)</li>
      <li><strong>Total Spread:</strong> ~2,500 km | <strong>Width:</strong> 500 km in Kashmir | 200 km in Arunachal Pradesh</li>
      <li><strong>Western Syntaxial Bend:</strong> Nanga Parbat (Indus Gorge, Ladakh)</li>
      <li><strong>Eastern Syntaxial Bend:</strong> Namche Barwa (Brahmaputra Gorge, Arunachal Pradesh)</li>
      <li><strong>States/UTs covered (13):</strong> J&amp;K, Ladakh, HP, Uttarakhand, Sikkim, WB, Assam, Arunachal Pradesh, Nagaland, Manipur, Meghalaya, Tripura, Mizoram</li>
      <li><strong>Topography:</strong> Steep gradient to the South; Gentler slope to the North (Hogback topography)</li>
    </ul>
  </div>

  <h2 class="hand-sec">2.2 Longitudinal Divisions (North &rarr; South)</h2>
  <h3 class="hand-sub">A. Great Himalayas (Himadri / Inner Himalayas)</h3>
  <ul class="hand-list hand-check">
    <li>Northernmost and highest range; average height <strong>6,100 m</strong>; always snow-covered; core made of <strong>granite</strong>.</li>
    <li>Tallest peaks: <strong>Everest (8,849 m)</strong>, <strong>Kanchenjunga (8,586 m)</strong>, <strong>Nanda Devi (7,816 m — highest entirely within India)</strong>.</li>
  </ul>
  [[visual:indgeo-himalaya-cross-section]]

  <h3 class="hand-sub">B. Middle Himalayas (Himachal / Lesser Himalayas)</h3>
  <ul class="hand-list hand-check">
    <li>Average height: <strong>3,500–4,500 m</strong>.</li>
    <li><strong>Major Ranges:</strong> Pir Panjal, Dhaula Dhar, Kumaon &amp; Mussoorie ranges, Mahabharata range.</li>
    <li><strong>Karewas:</strong> Flat-topped mounds of clay, silt, sand, gravel between Pir Panjal and Zaskar ranges (Pleistocene epoch). Famous for <strong>Zafran (finest saffron)</strong>, walnuts, and almonds.</li>
    <li><strong>Bugyals:</strong> High-altitude alpine grasslands; site of <strong>transhumance</strong> (herders move up in summer, return to valleys in winter).</li>
    <li><strong>Transhumance Tribes:</strong> Bakarwals, Gaddis, Bhotiyas, Drokpas.</li>
  </ul>

  <h3 class="hand-sub">C. Outer Himalayas (Shivaliks)</h3>
  <ul class="hand-list hand-check">
    <li>Lowest and outermost range; average height <strong>600–1,500 m</strong>; almost unbroken from Himachal to Arunachal Pradesh.</li>
    <li><strong>Only major gap:</strong> ~80–90 km occupied by the <strong>Teesta Valley</strong>.</li>
    <li><strong>Local Names:</strong> Jammu Hills (J&amp;K) | Dafla, Miri, Abor Hills (Arunachal) | Dhang &amp; Dudhwa (Uttarakhand) | Churia Ghat (Nepal).</li>
  </ul>

  <h3 class="hand-sub">Key Landforms Between Shivaliks &amp; Himachals</h3>
  <table class="hand-table">
    <thead><tr><th>Landform</th><th>Location</th><th>Description</th></tr></thead>
    <tbody>
      <tr><td><strong>Duns (Doons)</strong></td><td>Western Himalayas</td><td>Longitudinal fertile valleys between Shivaliks and Himachals; e.g., Dehradun, Patli Dun, Kota Dun</td></tr>
      <tr><td><strong>Duars</strong></td><td>Eastern Himalayas (Assam, Arunachal)</td><td>Floodplains north of Brahmaputra; dense forests and wildlife; alluvial, agriculturally productive</td></tr>
      <tr><td><strong>Chos (Choes/Raos)</strong></td><td>Punjab Shivalik foothills</td><td>Seasonal streams with sandy riverbeds; less fertile; require irrigation</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">2.3 Trans-Himalayas</h2>
  <p>Located northernmost, beyond the main Himalayan range. High altitude, cold and dry climate, sparse vegetation, barren plateaus and deep valleys. Act as a climatic barrier and a source of freshwater via glaciers.</p>
  <table class="hand-table">
    <thead><tr><th>Range</th><th>Key Features</th></tr></thead>
    <tbody>
      <tr><td><strong>Karakoram Range</strong></td><td>Ladakh UT; <strong>K2 / Godwin-Austen (8,611 m — 2nd highest in world)</strong>; maximum number of glaciers in India (Siachen, Baltoro, Biafo); also called <strong>Krishnagiri range</strong></td></tr>
      <tr><td><strong>Ladakh Range</strong></td><td>Eastern Ladakh; highest plateau in India; high-altitude deserts, Buddhist monasteries</td></tr>
      <tr><td><strong>Zaskar Range</strong></td><td>South of Indus River, parallel to Great Himalayas; rugged, glaciers; home of Zanskar people</td></tr>
      <tr><td><strong>Kailash Range</strong></td><td>Entirely outside India (Tibet/China); Mount Kailash — sacred to Hindus, Buddhists, Jains, Bonpos</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">2.4 Purvanchals (Eastern Hills)</h2>
  <p>Crescent-shaped ranges, almost perpendicular to the Himalayas and convex to the west. Run North to South from Arunachal Pradesh to Mizoram. Very rough terrain with dense forests.</p>
  <table class="hand-table">
    <thead><tr><th>Range</th><th>State(s)</th><th>Notable Features</th></tr></thead>
    <tbody>
      <tr><td><strong>Mishmi Hills &amp; Patkai Bum</strong></td><td>Arunachal Pradesh</td><td>Forms the Indo-Myanmar boundary</td></tr>
      <tr><td><strong>Naga Hills</strong></td><td>Nagaland</td><td>Highest peak: <strong>Saramati</strong> (highest of Purvanchals); includes Kohima Hills</td></tr>
      <tr><td><strong>Barail Range</strong></td><td>Assam / Nagaland / Manipur</td><td>Separates Brahmaputra and Barak River basins</td></tr>
      <tr><td><strong>Manipur Hills</strong></td><td>Manipur</td><td>Contains <strong>Loktak Lake</strong> — largest freshwater lake in NE India</td></tr>
      <tr><td><strong>Mizo Hills</strong></td><td>Mizoram</td><td>Earlier called <strong>Lushai Hills</strong></td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">2.5 Regional Divisions of the Himalayas</h2>
  <table class="hand-table">
    <thead><tr><th>Division</th><th>Between Rivers</th><th>Major Peaks</th><th>Key Valleys / Rivers</th></tr></thead>
    <tbody>
      <tr><td><strong>Kashmir / Punjab / Himachal Himalayas</strong></td><td>Indus (W) to Sutlej (E)</td><td>Nanga Parbat (8,126 m), K2 (8,611 m)</td><td>Kashmir, Kullu, Kangra valleys; Indus, Jhelum, Chenab, Ravi, Beas, Sutlej</td></tr>
      <tr><td><strong>Kumaon Himalayas</strong></td><td>Sutlej (W) to Kali River (E)</td><td>Nanda Devi (7,816 m — highest entirely in India), Trishul (7,120 m)</td><td>Valley of Flowers (UNESCO); Sutlej, Yamuna, Ganga</td></tr>
      <tr><td><strong>Nepal Himalayas</strong></td><td>Kali River (W) to Teesta (E)</td><td>Mt. Everest (8,849 m), Kanchenjunga (8,586 m), Lhotse (8,516 m), Annapurna (8,091 m)</td><td>Karnali, Gandaki, Kosi rivers</td></tr>
      <tr><td><strong>Assam Himalayas</strong></td><td>East of Teesta, into Bhutan &amp; Arunachal</td><td>Namche Barwa (7,756 m)</td><td>Manas NP (UNESCO); Teesta, Brahmaputra</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">2.6 Important Himalayan Passes</h2>
  [[visual:indgeo-himalaya-passes-map]]
  <h3 class="hand-sub">Western Passes — J&amp;K, Ladakh &amp; Himachal Pradesh</h3>
  <table class="hand-table">
    <thead><tr><th>Pass</th><th>State/UT</th><th>Connects</th><th>Significance</th></tr></thead>
    <tbody>
      <tr><td><strong>Karakoram Pass</strong></td><td>Ladakh</td><td>India &harr; Xinjiang (China)</td><td>One of highest passes (~5,540 m); on ancient Silk Route</td></tr>
      <tr><td><strong>Zoji La</strong></td><td>J&amp;K</td><td>Srinagar &harr; Leh</td><td>Only all-season route to Ladakh (NH-1); in Great Himalayas</td></tr>
      <tr><td><strong>Banihal Pass</strong></td><td>J&amp;K</td><td>Jammu &harr; Srinagar</td><td>Jawahar Tunnel passes through it</td></tr>
      <tr><td><strong>Pir Panjal Pass</strong></td><td>J&amp;K</td><td>Kashmir Valley &harr; Himachal Pradesh</td><td>Pir Panjal range</td></tr>
      <tr><td><strong>Baralacha La</strong></td><td>Himachal Pradesh</td><td>Manali (Kullu) &harr; Leh (Ladakh)</td><td>In Zaskar range</td></tr>
      <tr><td><strong>Rohtang Pass</strong></td><td>Himachal Pradesh</td><td>Kullu Valley &harr; Lahaul-Spiti</td><td>Bypassed by <strong>Atal Tunnel</strong></td></tr>
      <tr><td><strong>Shipki La</strong></td><td>Himachal Pradesh</td><td>Shimla district &harr; Tibet</td><td><strong>Sutlej River enters India here</strong></td></tr>
    </tbody>
  </table>
  <h3 class="hand-sub">Central Passes — Uttarakhand</h3>
  <table class="hand-table">
    <thead><tr><th>Pass</th><th>Connects</th><th>Significance</th></tr></thead>
    <tbody>
      <tr><td><strong>Mana Pass</strong></td><td>India &harr; Tibet (near Badrinath)</td><td>Used by pilgrims historically</td></tr>
      <tr><td><strong>Niti Pass</strong></td><td>Kumaon region &harr; Tibet</td><td>—</td></tr>
      <tr><td><strong>Lipu Lekh Pass</strong></td><td>Tri-junction India, Nepal, China</td><td>Kailash Mansarovar Yatra; recently connected by road</td></tr>
    </tbody>
  </table>
  <h3 class="hand-sub">Eastern Passes — Sikkim &amp; Arunachal Pradesh</h3>
  <table class="hand-table">
    <thead><tr><th>Pass</th><th>State</th><th>Connects</th><th>Significance</th></tr></thead>
    <tbody>
      <tr><td><strong>Nathu La</strong></td><td>Sikkim</td><td>Gangtok &harr; Chumbi Valley (Tibet)</td><td>Reopened for trade in 2006; part of old Silk Route (~4,310 m)</td></tr>
      <tr><td><strong>Jelep La</strong></td><td>Sikkim/WB border</td><td>Darjeeling &harr; Chumbi Valley (China)</td><td>Historically more important than Nathu La</td></tr>
      <tr><td><strong>Bomdi La</strong></td><td>Arunachal Pradesh</td><td>Arunachal Pradesh &harr; Tibet</td><td>Strategically important — 1962 war</td></tr>
      <tr><td><strong>Diphu Pass (Kachin Pass)</strong></td><td>Arunachal Pradesh</td><td>Tri-junction: India, China, Myanmar</td><td>—</td></tr>
      <tr><td><strong>Pangsau Pass (Hellgate Pass)</strong></td><td>Arunachal Pradesh</td><td>Arunachal &harr; Myanmar</td><td>On Stilwell Road (Ledo Road)</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">&#9889; Quick MCQ Recall — Himalayas &amp; Passes (p. 20)</h3>
  <table class="hand-table">
    <thead><tr><th>Fact / Question</th><th>Answer</th></tr></thead>
    <tbody>
      <tr><td>Syntaxial bends</td><td>Nanga Parbat (W) and Namche Barwa (E)</td></tr>
      <tr><td>Highest peak entirely within India</td><td>Nanda Devi (7,816 m)</td></tr>
      <tr><td>World&apos;s highest peak</td><td>Mt. Everest (8,849 m)</td></tr>
      <tr><td>2nd highest peak in world</td><td>K2 / Godwin-Austen (8,611 m) — Karakoram</td></tr>
      <tr><td>3rd highest peak in world</td><td>Kanchenjunga (8,586 m) — India–Nepal border</td></tr>
      <tr><td>Range with most glaciers in India</td><td>Karakoram (Siachen is longest glacier)</td></tr>
      <tr><td>Highest plateau in India</td><td>Ladakh</td></tr>
      <tr><td>Karewas found between</td><td>Pir Panjal and Zaskar ranges</td></tr>
      <tr><td>Saffron grown in</td><td>Karewas of Kashmir</td></tr>
      <tr><td>Bugyals are in</td><td>Middle / Lesser Himalayas</td></tr>
      <tr><td>Transhumance tribes</td><td>Bakarwals, Gaddis, Bhotiyas, Drokpas</td></tr>
      <tr><td>Highest peak of Purvanchals</td><td>Saramati (Naga Hills)</td></tr>
      <tr><td>Loktak Lake located in</td><td>Manipur Hills</td></tr>
      <tr><td>Mizo Hills earlier called</td><td>Lushai Hills</td></tr>
      <tr><td>Barail range separates</td><td>Brahmaputra and Barak basins</td></tr>
      <tr><td>Only gap in Shivaliks</td><td>Teesta Valley (80–90 km)</td></tr>
      <tr><td>Nathu La connects</td><td>Gangtok to Tibet (reopened 2006)</td></tr>
      <tr><td>Lipu Lekh used for</td><td>Kailash Mansarovar Yatra</td></tr>
      <tr><td>Zoji La connects</td><td>Srinagar to Leh</td></tr>
      <tr><td>Rohtang bypassed by</td><td>Atal Tunnel</td></tr>
      <tr><td>Shipki La — river entering India</td><td>Sutlej River</td></tr>
      <tr><td>Pangsau Pass connects</td><td>Arunachal to Myanmar (Stilwell/Ledo Road)</td></tr>
    </tbody>
  </table>

  <p><strong>THE NORTHERN PLAINS:</strong> Also called the Indo-Gangetic-Brahmaputra Plains, formed by the filling of a great tectonic depression south of the Himalayas with alluvial deposits brought by the Indus, Ganga, and Brahmaputra river systems — the agricultural heartland of India.</p>

  <h2 class="hand-sec">2.7 Basic Facts</h2>
  <div class="hand-sticky">
    <span class="hand-sticky-title">REMEMBER · Key Statistics — Northern Plains</span>
    <ul class="hand-list hand-arrow">
      <li><strong>East–West Extent:</strong> ~3,200 km | <strong>Width:</strong> 150 km (east) to 300 km (west) | <strong>Total Area:</strong> ~7 lakh sq. km</li>
      <li><strong>Slope:</strong> Gentle, north to south | <strong>Rivers:</strong> Perennial Himalayan — Indus, Ganga, Brahmaputra</li>
      <li><strong>Climate:</strong> Semi-arid (western/Rajasthan) to humid subtropical (eastern/Bengal, Assam)</li>
      <li><strong>Significance:</strong> &ldquo;Food Bowl of India&rdquo; — produces most wheat, rice, and sugarcane</li>
    </ul>
  </div>

  <h2 class="hand-sec">2.8 Important Terminologies</h2>
  <table class="hand-table">
    <thead><tr><th>Term</th><th>Location / Zone</th><th>Description &amp; Significance</th></tr></thead>
    <tbody>
      <tr><td><strong>Bhabher</strong></td><td>Foothills of Himalayas (8–16 km wide)</td><td>Coarse alluvium (pebbles, boulders, gravel) forming alluvial cones; rivers go underground due to high porosity. Not suitable for agriculture.</td></tr>
      <tr><td><strong>Terai</strong></td><td>South of Bhabher (20–30 km wide)</td><td>Rivers re-emerge hitting impermeable clay. Swampy, marshy, dense forests; rich biodiversity (tigers, rhinos, elephants). Much now cultivated (Uttarakhand, UP).</td></tr>
      <tr><td><strong>Bhangar</strong></td><td>Elevated terraces away from active river</td><td>Older alluvium — coarser texture, less fertile. Contains <strong>Kankar particles (nodular CaCO₃ concretions)</strong>. Settlements and dry farming.</td></tr>
      <tr><td><strong>Khadar</strong></td><td>Active floodplains near river channels</td><td>Newer, finer alluvium; renewed annually by floods. Extremely fertile — ideal for wheat, rice, sugarcane.</td></tr>
      <tr><td><strong>Reh / Kallar (Usar)</strong></td><td>UP and Haryana</td><td>Barren, saline and alkaline patches caused by capillary rise of salts from waterlogging and excessive irrigation.</td></tr>
      <tr><td><strong>Bhur</strong></td><td>Ganga-Yamuna Doab</td><td>Elevated sandy stretches along Ganga banks formed by wind-blown sand. Less fertile; often mango orchards.</td></tr>
      <tr><td><strong>Bagar</strong></td><td>Foot of Aravallis &rarr; Rajasthan</td><td>Semi-arid plain; transition between fertile plains and Thar Desert. Low rainfall; groundwater-dependent.</td></tr>
      <tr><td><strong>Rohi</strong></td><td>Within Bagar region</td><td>Fertile patches within Bagar; supports agriculture where moisture is available.</td></tr>
      <tr><td><strong>Doab</strong></td><td>Punjab region &amp; Ganga plain</td><td>Land between two rivers (Persian: Do = two, Ab = water). Most famous: Ganga-Yamuna Doab.</td></tr>
      <tr><td><strong>Betlands</strong></td><td>Punjab</td><td>Local name for Khadar plains of Punjab — fertile floodplain strips along rivers.</td></tr>
      <tr><td><strong>Chars</strong></td><td>Brahmaputra Plains (Assam)</td><td>Riverine islands (point bars) in the Brahmaputra. <strong>Majuli Island</strong> = world&apos;s largest river island.</td></tr>
    </tbody>
  </table>
  <h3 class="hand-sub">Major Doabs of Punjab</h3>
  <table class="hand-table">
    <thead><tr><th>Doab Name</th><th>Between Rivers</th></tr></thead>
    <tbody>
      <tr><td><strong>Bari Doab</strong></td><td>Beas and Ravi</td></tr>
      <tr><td><strong>Bist Doab (Jullundur Doab)</strong></td><td>Beas and Sutlej</td></tr>
      <tr><td><strong>Rechna Doab</strong></td><td>Ravi and Chenab</td></tr>
      <tr><td><strong>Chaj Doab</strong></td><td>Chenab and Jhelum</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">2.9 Divisions of the Northern Plains</h2>
  <h3 class="hand-sub">A. Rajasthan Plains (Westernmost)</h3>
  <ul class="hand-list hand-check">
    <li>Extension into western Rajasthan merging with Thar Desert; includes Bagar and fertile Rohi patches.</li>
    <li>Semi-arid to arid climate; very low and erratic rainfall.</li>
    <li><strong>Saline Lakes:</strong> <strong>Sambhar Lake</strong> (largest inland saltwater lake in India), Didwana, Degana.</li>
    <li><strong>Ancient River:</strong> Saraswati/Ghaggar (now seasonal; called <em>Hakra</em> in Pakistan).</li>
    <li><strong>Indira Gandhi Canal (Rajasthan Canal):</strong> Transformed parts of this desert into farmland.</li>
  </ul>
  <h3 class="hand-sub">B. Punjab-Haryana Plains</h3>
  <ul class="hand-list hand-check">
    <li>Between Indus system (west) and Yamuna River (east); drained by five rivers: Jhelum, Chenab, Ravi, Beas, Sutlej.</li>
    <li>Green Revolution epicentre — wheat, rice, cotton; dense Bhakra-Nangal canal network.</li>
    <li>Major Cities: Chandigarh, Ludhiana, Amritsar, Ambala.</li>
  </ul>
  <h3 class="hand-sub">C. Ganga Plains (Largest Division)</h3>
  <table class="hand-table">
    <thead><tr><th>Sub-Division</th><th>Area</th><th>Key Cities</th></tr></thead>
    <tbody>
      <tr><td><strong>Rohilkhand Plains</strong></td><td>Western UP</td><td>Moradabad, Bareilly</td></tr>
      <tr><td><strong>Awadh Plains</strong></td><td>Central UP</td><td>Lucknow, Faizabad</td></tr>
      <tr><td><strong>Mithila Plains</strong></td><td>Northern Bihar</td><td>Darbhanga, Muzaffarpur</td></tr>
      <tr><td><strong>Magadha Plains</strong></td><td>Southern Bihar</td><td>Patna, Gaya</td></tr>
      <tr><td><strong>Bengal Plains</strong></td><td>West Bengal + Bangladesh</td><td>Kolkata — merges into Ganga-Brahmaputra Delta (Sundarbans)</td></tr>
    </tbody>
  </table>
  <ul class="hand-list hand-arrow">
    <li><strong>Ganga-Yamuna Doab:</strong> Most fertile tract between Haridwar and Prayagraj.</li>
    <li><strong>Eastern Bengal Plains:</strong> Merge into Sundarbans — world&apos;s largest delta.</li>
  </ul>
  <h3 class="hand-sub">D. Brahmaputra Plains (Easternmost)</h3>
  <ul class="hand-list hand-check">
    <li>Located in Assam; prone to severe annual flooding; contains <strong>Chars</strong> (Majuli Island = world&apos;s largest river island).</li>
    <li>Lush green due to very high rainfall; Duars foothills famous for Assam tea.</li>
    <li>Delta merges into Sundarbans (shared with Bangladesh) — UNESCO World Heritage Site; Royal Bengal Tiger.</li>
  </ul>

  <h2 class="hand-sec">2.10 Significance of the Northern Plains</h2>
  <ul class="hand-list hand-arrow">
    <li>Agricultural backbone of India — wheat, rice, and sugarcane; Green Revolution centred here (Punjab, Haryana, western UP).</li>
    <li>Perennial rivers ensure year-round water availability; flat topography makes canal irrigation and transport easy.</li>
    <li>Greatest concentration of population in India; historically seat of Gupta, Maurya, and Mughal empires.</li>
  </ul>

  <h3 class="hand-sub">&#9889; Quick MCQ Recall — Northern Plains (p. 25–26)</h3>
  <table class="hand-table">
    <thead><tr><th>Fact / Question</th><th>Answer</th></tr></thead>
    <tbody>
      <tr><td>Northern Plains formed by deposits of</td><td>Indus, Ganga, Brahmaputra</td></tr>
      <tr><td>East–west extent of Northern Plains</td><td>~3,200 km</td></tr>
      <tr><td>Rivers go underground in</td><td>Bhabher</td></tr>
      <tr><td>Rivers re-emerge in</td><td>Terai</td></tr>
      <tr><td>Older alluvium with Kankar nodules</td><td>Bhangar</td></tr>
      <tr><td>Newer, most fertile alluvium</td><td>Khadar</td></tr>
      <tr><td>Saline barren patches in UP/Haryana</td><td>Reh / Kallar / Usar</td></tr>
      <tr><td>Elevated sandy land along Ganga</td><td>Bhur (Ganga-Yamuna Doab)</td></tr>
      <tr><td>Semi-arid plain at foot of Aravallis</td><td>Bagar</td></tr>
      <tr><td>Fertile patches within Bagar</td><td>Rohi</td></tr>
      <tr><td>Doab = land between</td><td>Two rivers</td></tr>
      <tr><td>Largest inland saltwater lake in India</td><td>Sambhar Lake (Rajasthan)</td></tr>
      <tr><td>Green Revolution centre</td><td>Punjab-Haryana Plains</td></tr>
      <tr><td>Chars = riverine islands in</td><td>Brahmaputra Plains (Assam)</td></tr>
      <tr><td>Majuli Island</td><td>World&apos;s largest river island (Brahmaputra, Assam)</td></tr>
      <tr><td>Most fertile doab</td><td>Ganga-Yamuna Doab</td></tr>
      <tr><td>World&apos;s largest delta</td><td>Sundarbans / Ganga-Brahmaputra Delta</td></tr>
      <tr><td>Betlands</td><td>Khadar plains of Punjab</td></tr>
      <tr><td>Bari Doab</td><td>Between Beas and Ravi</td></tr>
      <tr><td>Bist Doab</td><td>Between Beas and Sutlej</td></tr>
      <tr><td>Rechna Doab</td><td>Between Ravi and Chenab</td></tr>
      <tr><td>Chaj Doab</td><td>Between Chenab and Jhelum</td></tr>
    </tbody>
  </table>

  <p><strong>THE PENINSULAR PLATEAU:</strong> The oldest and largest physiographic feature of India, formed by the breakup of Gondwanaland. Rich in metallic minerals; irregular triangular shape tapering southward.</p>

  <h2 class="hand-sec">2.11 Basic Facts</h2>
  <div class="hand-sticky">
    <span class="hand-sticky-title">REMEMBER · Key Features — Peninsular Plateau</span>
    <ul class="hand-list hand-arrow">
      <li><strong>Shape:</strong> Irregular triangle | <strong>Average Elevation:</strong> 600–900 m | <strong>Origin:</strong> Breakup of Gondwanaland (~200 million years old)</li>
      <li><strong>Deccan Traps:</strong> Massive volcanic eruptions ~65 mya (Cretaceous period) — layered lava formations</li>
      <li><strong>Meghalaya Plateau:</strong> Separated by <strong>Rajmahal-Garo Gap / Malda Gap / Ganga Suture Zone</strong></li>
      <li><strong>Mineral Wealth:</strong> Iron ore, bauxite, copper, mica, coal, manganese</li>
    </ul>
  </div>

  <h2 class="hand-sec">2.12 Parts of the Peninsular Plateau</h2>
  <table class="hand-table">
    <thead><tr><th>Region</th><th>Location</th><th>Key Features</th></tr></thead>
    <tbody>
      <tr><td><strong>Mewar / Marwar Uplands</strong></td><td>NW part — Rajasthan (near Aravallis)</td><td>Arid/semi-arid; scrub vegetation; Thar Desert borders western flank</td></tr>
      <tr><td><strong>Malwa Plateau</strong></td><td>MP and Rajasthan</td><td>Fertile black/regur soil; cotton; <strong>Chambal Badlands</strong> (deeply ravined terrain)</td></tr>
      <tr><td><strong>Bundelkhand Uplands</strong></td><td>Between Vindhyas &amp; Ganga Plains (MP &amp; UP)</td><td>Rugged terrain; mixed deciduous (sal, teak, kheria); Chandela &amp; Bundela kingdoms</td></tr>
      <tr><td><strong>Baghelkhand</strong></td><td>N part of Deccan — MP and CG</td><td>Dense sal, teak, bamboo forests; rich in coal</td></tr>
      <tr><td><strong>Chotanagpur Plateau</strong></td><td>Jharkhand, CG, Odisha, WB</td><td><strong>&ldquo;Ruhr of India&rdquo;</strong> — richest mineral belt; Damodar River = &ldquo;Sorrow of Bengal&rdquo;</td></tr>
      <tr><td><strong>Meghalaya Plateau</strong></td><td>Meghalaya &amp; Assam (NE tip)</td><td>Separated by Rajmahal-Garo Gap. Hills: Garo, Khasi, Jaintia, Mikir, Rengma. <strong>Mawsynram</strong> = wettest place on Earth</td></tr>
      <tr><td><strong>Deccan Plateau (Central / Largest)</strong></td><td>CG, Maharashtra, Karnataka, Telangana, AP</td><td>Avg elevation ~600 m; black cotton soil (Regur); Deccan Traps; <strong>Malnads</strong> (Karnataka) = hilly forested western part</td></tr>
      <tr><td><strong>Chhattisgarh Plateau &amp; Plains</strong></td><td>Eastern Deccan — CG &amp; Odisha border</td><td><strong>Dandakaranya</strong> (tribal forested region); Mahanadi basin; &ldquo;Rice Bowl of Central India&rdquo;</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">2.13 Important Hill Ranges</h2>
  <h3 class="hand-sub">Aravalli Range</h3>
  <ul class="hand-list hand-check">
    <li>World&apos;s oldest fold mountains (remnant/relict, highly eroded). Extent: Gujarat (SW) &rarr; Rajasthan &rarr; Haryana &rarr; Delhi (NE); NE edge = <strong>Delhi Ridge</strong>.</li>
    <li><strong>Highest Peak:</strong> <strong>Guru Shikhar (~1,722 m)</strong>, Mount Abu, Rajasthan.</li>
    <li>Acts as climatic divide; runs parallel to monsoon winds giving no orographic lift (key reason Thar Desert exists).</li>
  </ul>
  <h3 class="hand-sub">Vindhya Range</h3>
  <ul class="hand-list hand-check">
    <li>Extent: Jobat (Gujarat) to Sasaram (Bihar). Eastward extensions: <strong>Bharner Range</strong> and <strong>Kaimur Range</strong>.</li>
    <li>Traditional divide between North and South India. States: Gujarat, MP, UP, Chhattisgarh, Bihar.</li>
  </ul>
  <h3 class="hand-sub">Satpura Range</h3>
  <ul class="hand-list hand-check">
    <li>Higher than Vindhyas; runs parallel and south of them. Sub-ranges: <strong>Rajpipla</strong> (W), <strong>Mahadev Hills</strong> (central), <strong>Maikala</strong> (E).</li>
    <li><strong>Highest Peak:</strong> <strong>Dhupgarh (~1,350 m)</strong> in Mahadev Hills, MP. States: Gujarat, Maharashtra, MP, Chhattisgarh.</li>
    <li><strong>Pachmarhi:</strong> Only hill station of MP (Mahadev Hills). Narmada flows along the Vindhya–Satpura rift valley.</li>
  </ul>
  <h3 class="hand-sub">Western Ghats (Sahyadris)</h3>
  <ul class="hand-list hand-check">
    <li>Along western coast parallel to Arabian Sea; length <strong>~1,600 km</strong> (continuous, unbroken). States: Gujarat, Maharashtra, Goa, Karnataka, Kerala, Tamil Nadu.</li>
    <li><strong>UNESCO World Heritage Site</strong> — one of world&apos;s 8 hottest biodiversity hotspots.</li>
    <li><strong>Highest Peak:</strong> <strong>Anaimudi (2,695 m)</strong> — highest peak in India south of Himalayas (Anamalai Hills, Kerala).</li>
    <li><strong>Sub-ranges (N &rarr; S):</strong> Satmala &rarr; Harishchandra &rarr; Balaghat &rarr; Ajanta &rarr; Baba Budan Hills &rarr; Nilgiri &rarr; Annamalai &rarr; Cardamom Hills &rarr; Palani Hills.</li>
  </ul>
  <table class="hand-table">
    <thead><tr><th>Pass / Ghat</th><th>Connects</th><th>Significance</th></tr></thead>
    <tbody>
      <tr><td><strong>Thal Ghat (Kasara Ghat)</strong></td><td>Mumbai &harr; Nashik</td><td>Highway and railway line</td></tr>
      <tr><td><strong>Bhor Ghat</strong></td><td>Mumbai &harr; Pune</td><td>Highway and railway line</td></tr>
      <tr><td><strong>Chorla Ghat</strong></td><td>Goa &harr; Karnataka / Maharashtra</td><td>—</td></tr>
      <tr><td><strong>Palakkad (Palghat) Gap</strong></td><td>Kerala &harr; Tamil Nadu</td><td>Most important gap; gateway for NE Monsoon into TN; rail &amp; highway</td></tr>
      <tr><td><strong>Shenkotta Gap</strong></td><td>Kerala &harr; Tamil Nadu</td><td>Secondary monsoon gateway</td></tr>
    </tbody>
  </table>
  <h3 class="hand-sub">Eastern Ghats</h3>
  <ul class="hand-list hand-check">
    <li>Parallel to Bay of Bengal; highly dissected &amp; discontinuous (cut by rivers); avg height <strong>~600 m</strong>.</li>
    <li>States: Odisha, Telangana, AP, Karnataka, Tamil Nadu.</li>
    <li><strong>Highest Peak:</strong> <strong>Jindhagada (~1,690 m)</strong> — Araku Valley, Andhra Pradesh.</li>
    <li><strong>Sub-ranges (N &rarr; S):</strong> Garjhat Hills &rarr; Mahendragiri &rarr; Eramalla &rarr; Nallamalla &rarr; Sesachalam &rarr; Velikonda &rarr; Palkonda &rarr; Javadi Hills &rarr; Shevroy Hills &rarr; Kalrayan Hills &rarr; Biligiri Rangan Hills.</li>
    <li><strong>Meeting Point with Western Ghats:</strong> <strong>Nilgiri Range (Tamil Nadu)</strong> — Ooty (Udhagamandalam).</li>
  </ul>

  <h2 class="hand-sec">2.14 Western Ghats vs Eastern Ghats</h2>
  <table class="hand-table">
    <thead><tr><th>Western Ghats (Sahyadris)</th><th>Eastern Ghats</th></tr></thead>
    <tbody>
      <tr><td>Continuous, unbroken (~1,600 km)</td><td>Discontinuous and dissected by rivers</td></tr>
      <tr><td>Higher elevation (avg. 1,000–1,500 m)</td><td>Lower elevation (avg. ~600 m)</td></tr>
      <tr><td>Along the Arabian Sea</td><td>Along the Bay of Bengal</td></tr>
      <tr><td>Heavy SW Monsoon rain on windward (W) slope</td><td>Lower rainfall; leeward side</td></tr>
      <tr><td>UNESCO WHS + Biodiversity Hotspot</td><td>Important drainage divide for Peninsular rivers</td></tr>
      <tr><td>Short westward + major eastward rivers</td><td>Drains Peninsular rivers into Bay of Bengal</td></tr>
      <tr><td>Highest peak: <strong>Anaimudi (2,695 m)</strong></td><td>Highest peak: <strong>Jindhagada (~1,690 m)</strong></td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">&#9889; Quick MCQ Recall — Peninsular Plateau (p. 31–32)</h3>
  <table class="hand-table">
    <thead><tr><th>Fact / Question</th><th>Answer</th></tr></thead>
    <tbody>
      <tr><td>Oldest &amp; largest physiographic feature of India</td><td>Peninsular Plateau</td></tr>
      <tr><td>Peninsular Plateau formed from</td><td>Gondwanaland breakup</td></tr>
      <tr><td>Meghalaya separated from plateau by</td><td>Rajmahal-Garo Gap / Ganga Suture Zone</td></tr>
      <tr><td>Wettest place on Earth</td><td>Mawsynram (Khasi Hills, Meghalaya)</td></tr>
      <tr><td>World&apos;s oldest fold mountains</td><td>Aravallis</td></tr>
      <tr><td>Highest peak of Aravallis</td><td>Guru Shikhar, Mount Abu (Rajasthan)</td></tr>
      <tr><td>Delhi Ridge is the NE edge of</td><td>Aravallis</td></tr>
      <tr><td>Chambal Badlands are in</td><td>Malwa Plateau</td></tr>
      <tr><td>&ldquo;Ruhr of India&rdquo;</td><td>Chotanagpur Plateau (mineral wealth)</td></tr>
      <tr><td>Damodar River called</td><td>&ldquo;Sorrow of Bengal&rdquo;</td></tr>
      <tr><td>Highest peak of Satpura</td><td>Dhupgarh (Mahadev Hills, MP)</td></tr>
      <tr><td>Satpura sub-ranges</td><td>Rajpipla, Mahadev, Maikala</td></tr>
      <tr><td>Vindhyas extend eastward as</td><td>Bharner and Kaimur ranges</td></tr>
      <tr><td>Highest peak south of Himalayas</td><td>Anaimudi (2,695 m) — Western Ghats, Kerala</td></tr>
      <tr><td>Highest peak of Eastern Ghats</td><td>Jindhagada (Araku Valley, AP)</td></tr>
      <tr><td>Western and Eastern Ghats meet at</td><td>Nilgiri Range</td></tr>
      <tr><td>Palghat Gap connects</td><td>Kerala to Tamil Nadu (monsoon gateway)</td></tr>
      <tr><td>Western Ghats also called</td><td>Sahyadris</td></tr>
      <tr><td>Black cotton soil called</td><td>Regur</td></tr>
      <tr><td>Malnads = hilly forested part of</td><td>Western Ghats in Karnataka</td></tr>
      <tr><td>Dandakaranya covers</td><td>CG, Odisha, Telangana (tribal forested region)</td></tr>
      <tr><td>Rice Bowl of Central India</td><td>Chhattisgarh (Mahanadi plains)</td></tr>
      <tr><td>Pachmarhi is in</td><td>Mahadev Hills, Satpura (MP)</td></tr>
      <tr><td>Bhor Ghat connects</td><td>Mumbai and Pune</td></tr>
      <tr><td>Thal Ghat connects</td><td>Mumbai and Nashik</td></tr>
      <tr><td>Deccan Traps formed by</td><td>Volcanic eruptions (~65 mya, Cretaceous)</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">2.15 The Thar Desert (Great Indian Desert)</h2>
  <div class="hand-sticky">
    <span class="hand-sticky-title">REMEMBER · Thar Desert — Key Facts</span>
    Local Name: <strong>Marusthali (&ldquo;Land of Death&rdquo;)</strong> · Area: <strong>~2,00,000 sq. km</strong> · Distribution: <strong>~85% India, ~15% Pakistan</strong> · States: Rajasthan, Gujarat, Punjab, Haryana · Acts as natural border between India and Pakistan.
  </div>
  <ul class="hand-list hand-arrow">
    <li><strong>Boundaries:</strong> West — Indus plain (Pakistan) | N &amp; NE — Punjab Plains | SE — Aravalli Range | South — Rann of Kutch.</li>
  </ul>
  <table class="hand-table">
    <thead><tr><th>Landform</th><th>Description</th></tr></thead>
    <tbody>
      <tr><td><strong>Sand Dunes</strong></td><td>Constantly shifting; up to 150 m high. Types: <strong>Barchan</strong> (crescent, most common), Longitudinal, Transverse</td></tr>
      <tr><td><strong>Sandy Plains</strong></td><td>Separate dune fields; transformed by Indira Gandhi Canal into farmland</td></tr>
      <tr><td><strong>Bhakars</strong></td><td>Low barren rocky hills rising abruptly from surrounding plains</td></tr>
      <tr><td><strong>Saline Lakes</strong></td><td>Sambhar (largest inland saltwater lake in India), Didwana, Degana, Pachpadra</td></tr>
      <tr><td><strong>Luni River</strong></td><td>Flows into Rann of Kutch (inland drainage); saline below Balotra</td></tr>
      <tr><td><strong>Ghaggar (Hakra)</strong></td><td>Seasonal stream; possible ancient Saraswati; inland drainage</td></tr>
    </tbody>
  </table>
  <ul class="hand-list hand-check">
    <li><strong>Economic &amp; Ecology:</strong> Salt &amp; gypsum; wind &amp; solar energy hub; Indira Gandhi Canal irrigation.</li>
    <li><strong>Biodiversity:</strong> Great Indian Bustard (critically endangered), Blackbuck, Indian Wild Ass (Rann of Kutch), Desert Fox, Chinkara. Protected Area: <strong>Desert National Park (Jaisalmer)</strong>. State Tree of Rajasthan: <strong>Khejri</strong>.</li>
  </ul>

  <h2 class="hand-sec">2.16 Coastal Plains of India</h2>
  [[visual:indgeo-ghats-coasts-map]]
  <p>Two sets of coastal plains — Western (Arabian Sea) and Eastern (Bay of Bengal) — meeting at <strong>Kanyakumari</strong>.</p>
  <h3 class="hand-sub">Western Coastal Plains (avg. 10–25 km wide, N to S)</h3>
  <table class="hand-table">
    <thead><tr><th>Section</th><th>Extent</th><th>Shoreline Type</th><th>Key Features</th></tr></thead>
    <tbody>
      <tr><td><strong>Kachchh (Kutch) Peninsula</strong></td><td>Northernmost</td><td>Emergence (tectonic uplift)</td><td>Great Rann (largest salt marsh in world); Little Rann (Indian Wild Ass); Banni Grasslands; Banas &amp; Luni (inland)</td></tr>
      <tr><td><strong>Gujarat Plains (Kathiawar / Saurashtra)</strong></td><td>South of Kachchh</td><td>Emergence</td><td>Black/regur soil; Gir Forest (only Asiatic Lion habitat); Narmada &amp; Tapi estuaries</td></tr>
      <tr><td><strong>Konkan Plain</strong></td><td>Daman to Goa</td><td>Submergence (ria coastline)</td><td>Sea cliffs; short swift rivers (Dudhsagar Falls); Mumbai, Ratnagiri</td></tr>
      <tr><td><strong>Karnataka Plain</strong></td><td>Goa to Mangalore</td><td>Submergence</td><td>Narrow strip; spices, cashew, coconut</td></tr>
      <tr><td><strong>Malabar Coast</strong></td><td>Mangalore to Kanyakumari</td><td>Stable (marine deposition)</td><td><strong>Kayals</strong> (backwaters/lagoons); Vembanad Lake (longest in India); Ashtamudi Lake; heaviest W coast rain</td></tr>
    </tbody>
  </table>
  <h3 class="hand-sub">Eastern Coastal Plains (Subarnarekha to Kanyakumari, avg. 100–130 km wide)</h3>
  <ul class="hand-list hand-arrow">
    <li>Formed by alluvial deposits of Mahanadi, Godavari, Krishna, Kaveri; predominantly <strong>emergence</strong> shoreline (sand bars, lagoons, barrier beaches).</li>
    <li><strong>Northern Circars:</strong> Mahanadi to Krishna (coastal Odisha &amp; N Andhra Pradesh).</li>
    <li><strong>Coromandel Coast:</strong> South of Krishna to Kanyakumari; receives NE Monsoon (Oct–Dec); SW Monsoon rain shadow.</li>
  </ul>
  <table class="hand-table">
    <thead><tr><th>Region</th><th>Area</th><th>Key Features</th></tr></thead>
    <tbody>
      <tr><td><strong>Utkal Plain</strong></td><td>Odisha coast</td><td><strong>Chilika Lake</strong> (largest coastal lagoon in India, 2nd in world; Ramsar; Irrawaddy dolphins); Bhitarkanika mangroves</td></tr>
      <tr><td><strong>Andhra Plain</strong></td><td>South of Utkal to Pulicat</td><td>Kolleru Lake (freshwater, between Krishna &amp; Godavari deltas; Ramsar); Pulicat Lake (2nd largest brackish lagoon, AP–TN border)</td></tr>
      <tr><td><strong>Tamil Nadu Plain</strong></td><td>Pulicat to Kanyakumari</td><td>Kaveri Delta = &ldquo;Rice Bowl / Granary of South India&rdquo;; Chennai, Mahabalipuram; NE Monsoon rain</td></tr>
    </tbody>
  </table>
  <h3 class="hand-sub">Comparison: Western vs Eastern Coastal Plains</h3>
  <table class="hand-table">
    <thead><tr><th>Western Coastal Plains</th><th>Eastern Coastal Plains</th></tr></thead>
    <tbody>
      <tr><td>Narrower (10–25 km)</td><td>Wider (100–130 km)</td></tr>
      <tr><td>Submergence (Konkan, Karnataka) / Emergence (Malabar)</td><td>Predominantly Emergence</td></tr>
      <tr><td>Heavy SW Monsoon rainfall</td><td>NE Monsoon (south) &amp; SW Monsoon (north)</td></tr>
      <tr><td>Short, swift rivers; waterfalls; estuaries (Narmada, Tapi)</td><td>Long rivers forming large deltas (Mahanadi, Godavari, Krishna, Kaveri)</td></tr>
      <tr><td>Backwaters (Kayals) — Kerala</td><td>Large coastal lakes: Chilika, Pulicat, Kolleru</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">&#9889; Quick MCQ Recall — Thar Desert &amp; Coastal Plains (p. 36)</h3>
  <table class="hand-table">
    <thead><tr><th>Fact / Question</th><th>Answer</th></tr></thead>
    <tbody>
      <tr><td>Thar Desert local name</td><td>Marusthali (&ldquo;Land of Death&rdquo;)</td></tr>
      <tr><td>% of Thar in India</td><td>~85%</td></tr>
      <tr><td>Sambhar Lake</td><td>Largest inland saltwater lake in India</td></tr>
      <tr><td>Largest salt marsh in world</td><td>Great Rann of Kutch</td></tr>
      <tr><td>Indian Wild Ass habitat</td><td>Little Rann of Kutch</td></tr>
      <tr><td>Luni River drains into</td><td>Rann of Kachchh (inland drainage)</td></tr>
      <tr><td>Only habitat of Asiatic Lion</td><td>Gir National Park (Gujarat)</td></tr>
      <tr><td>Kayals are found in</td><td>Malabar Coast (Kerala backwaters)</td></tr>
      <tr><td>Vembanad Lake</td><td>Largest / longest lake in Kerala; Ramsar site</td></tr>
      <tr><td>Chilika Lake</td><td>Largest coastal lagoon in India (Odisha); Ramsar site</td></tr>
      <tr><td>Pulicat Lake</td><td>2nd largest brackish lagoon; on AP–TN border</td></tr>
      <tr><td>Kaveri Delta called</td><td>&ldquo;Rice Bowl of South India / Granary of South India&rdquo;</td></tr>
      <tr><td>Coromandel Coast rain season</td><td>NE Monsoon (Oct–Dec)</td></tr>
      <tr><td>Banni Grasslands</td><td>One of largest grasslands in India — Kachchh, Gujarat</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">2.17 Andaman &amp; Nicobar Islands</h2>
  <div class="hand-sticky">
    <span class="hand-sticky-title">REMEMBER · A&amp;N Islands — Key Facts</span>
    Bay of Bengal (6°N–13°N; 92°E–93°E) · <strong>500+ islands</strong> · Tectonic extension of Burmese <strong>Arakan Yoma</strong> · Capital: Port Blair (renamed <strong>Sri Vijaya Puram</strong>) · Near Strait of Malacca · Isolated Tribes: Sentinelese, Jarawa, Onge, Shompen · Historic: Cellular Jail (Kaala Paani).
  </div>
  <table class="hand-table">
    <thead><tr><th>Channel</th><th>Separates</th></tr></thead>
    <tbody>
      <tr><td><strong>10-Degree Channel</strong></td><td>Andaman Islands from Nicobar Islands</td></tr>
      <tr><td><strong>6-Degree Channel</strong></td><td>Great Nicobar from Sumatra (Indonesia)</td></tr>
      <tr><td><strong>Duncan Passage</strong></td><td>South Andaman from Little Andaman</td></tr>
    </tbody>
  </table>
  <table class="hand-table">
    <thead><tr><th>Notable Island</th><th>Significance</th></tr></thead>
    <tbody>
      <tr><td><strong>Havelock Island (Swaraj Dweep)</strong></td><td>Largest island of Ritchie&apos;s Archipelago; popular tourist island</td></tr>
      <tr><td><strong>Saddle Peak (North Andaman)</strong></td><td>Highest peak of the entire A&amp;N group</td></tr>
      <tr><td><strong>Barren Island</strong></td><td><strong>Only active lava volcano in South Asia</strong> (Indian Plate subducting under Burmese Plate)</td></tr>
      <tr><td><strong>Narcondam Island</strong></td><td>Extinct volcano</td></tr>
      <tr><td><strong>Baratang Island</strong></td><td><strong>India&apos;s only active mud volcano</strong></td></tr>
      <tr><td><strong>Indira Point (Pygmalion Point)</strong></td><td>Southernmost tip of India (Great Nicobar, 6°45&prime;N); partially submerged in 2004 Tsunami</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">2.18 Lakshadweep Islands</h2>
  <div class="hand-sticky">
    <span class="hand-sticky-title">REMEMBER · Lakshadweep — Key Facts</span>
    Arabian Sea (~400 km off Kerala) · <strong>36 islands</strong> · Coral atolls on <strong>Lakshadweep-Chagos Ridge</strong> · Capital: <strong>Kavaratti</strong> · Smallest UT of India (area &amp; population) · Flat sandy, no hills/rivers · Rainwater/groundwater dependent · Tuna fishing &amp; coconut (copra).
  </div>
  <table class="hand-table">
    <thead><tr><th>Feature</th><th>Details</th></tr></thead>
    <tbody>
      <tr><td><strong>Andrott Island</strong></td><td>Largest island of Lakshadweep</td></tr>
      <tr><td><strong>Minicoy Island (Maliku Atoll)</strong></td><td>Southernmost island; separated from rest by 9-Degree Channel</td></tr>
      <tr><td><strong>8-Degree Channel</strong></td><td>Separates Lakshadweep from Maldives</td></tr>
      <tr><td><strong>9-Degree Channel</strong></td><td>Separates Minicoy from the rest of Lakshadweep</td></tr>
    </tbody>
  </table>
  <h3 class="hand-sub">Comparison: A&amp;N Islands vs Lakshadweep</h3>
  <table class="hand-table">
    <thead><tr><th>Andaman &amp; Nicobar Islands</th><th>Lakshadweep</th></tr></thead>
    <tbody>
      <tr><td>Bay of Bengal</td><td>Arabian Sea</td></tr>
      <tr><td>Volcanic / tectonic origin (Arakan Yoma)</td><td>Coral atoll origin (Lakshadweep-Chagos Ridge)</td></tr>
      <tr><td>Hilly terrain with rivers &amp; rainforests</td><td>Flat sandy terrain; no rivers</td></tr>
      <tr><td>500+ islands · Near Strait of Malacca</td><td>36 islands · ~400 km off Kerala</td></tr>
      <tr><td>Capital: Sri Vijaya Puram (Port Blair)</td><td>Capital: Kavaratti</td></tr>
      <tr><td>Active volcano: Barren Island</td><td>No volcanoes</td></tr>
    </tbody>
  </table>

  <h3 class="hand-sub">&#9889; Quick MCQ Recall — Islands (p. 39–40)</h3>
  <table class="hand-table">
    <thead><tr><th>Fact / Question</th><th>Answer</th></tr></thead>
    <tbody>
      <tr><td>A&amp;N Islands extension of</td><td>Arakan Yoma (Burma/Myanmar mountain range)</td></tr>
      <tr><td>Only active lava volcano in South Asia</td><td>Barren Island (Andaman)</td></tr>
      <tr><td>Only active mud volcano in India</td><td>Baratang Island (Andaman)</td></tr>
      <tr><td>Extinct volcano in A&amp;N</td><td>Narcondam Island</td></tr>
      <tr><td>Andaman–Nicobar separated by</td><td>10-Degree Channel</td></tr>
      <tr><td>Great Nicobar–Sumatra separated by</td><td>6-Degree Channel</td></tr>
      <tr><td>Southernmost point of India</td><td>Indira Point, Great Nicobar (6°45&prime;N)</td></tr>
      <tr><td>Havelock Island renamed</td><td>Swaraj Dweep</td></tr>
      <tr><td>Highest peak of A&amp;N</td><td>Saddle Peak (North Andaman)</td></tr>
      <tr><td>Lakshadweep total islands</td><td>36</td></tr>
      <tr><td>Lakshadweep located off coast of</td><td>Kerala (~400 km)</td></tr>
      <tr><td>Largest island of Lakshadweep</td><td>Andrott Island</td></tr>
      <tr><td>Southernmost island of Lakshadweep</td><td>Minicoy (Maliku Atoll)</td></tr>
      <tr><td>Minicoy separated from rest by</td><td>9-Degree Channel</td></tr>
      <tr><td>Lakshadweep from Maldives by</td><td>8-Degree Channel</td></tr>
      <tr><td>Lakshadweep formed on</td><td>Lakshadweep-Chagos Ridge</td></tr>
      <tr><td>Smallest UT of India</td><td>Lakshadweep</td></tr>
      <tr><td>Port Blair renamed</td><td>Sri Vijaya Puram</td></tr>
    </tbody>
  </table>
</div>`;

// Full table-for-table Bengali mirror for Ch. 2
const CH2_BN_HTML = `<div class="hand-sheet">
  [[visual:indgeo-physio-map]]
  <p><strong>হিমালয় ও ট্রান্স-হিমালয়:</strong> ভারতীয় ও ইউরেশীয় প্লেটের সংঘর্ষ এবং প্রাচীন টেথিস সাগরের অবলুপ্তির ফলে সৃষ্ট বিশ্বের সর্বোচ্চ তরুণ ভঙ্গিল পর্বতমালা।</p>

  <h2 class="hand-sec">2.1 উৎপত্তি ও মৌলিক তথ্য</h2>
  <div class="hand-sticky">
    <span class="hand-sticky-title">মনে রাখুন · প্রধান পরিসংখ্যান</span>
    <ul class="hand-list hand-arrow">
      <li><strong>গঠন:</strong> ভারতীয় ও ইউরেশীয় প্লেটের সংঘর্ষ (টেথিস সাগরের অবলুপ্তি)</li>
      <li><strong>মোট বিস্তৃতি:</strong> ~2,500 কিমি | <strong>প্রস্থ:</strong> কাশ্মীরে 500 কিমি | অরুণাচলে 200 কিমি</li>
      <li><strong>পশ্চিম সিনট্যাক্সিয়াল বাঁক:</strong> নাঙ্গা পর্বত (সিন্ধু গিরিখাত, লাদাখ)</li>
      <li><strong>পূর্ব সিনট্যাক্সিয়াল বাঁক:</strong> নামচা বারওয়া (ব্রহ্মপুত্র গিরিখাত, অরুণাচল)</li>
      <li><strong>বিস্তৃত 13টি রাজ্য/UT:</strong> J&amp;K, লাদাখ, HP, উত্তরাখণ্ড, সিকিম, WB, আসাম, অরুণাচল, নাগাল্যান্ড, মণিপুর, মেঘালয়, ত্রিপুরা, মিজোরাম</li>
      <li><strong>ভূপ্রকৃতি:</strong> দক্ষিণে খাড়া ঢাল, উত্তরে মৃদু ঢাল (Hogback topography)</li>
    </ul>
  </div>

  <h2 class="hand-sec">2.2 অনুদৈর্ঘ্য বিভাগ (উত্তর &rarr; দক্ষিণ)</h2>
  <h3 class="hand-sub">A. বৃহৎ হিমালয় (হিমাদ্রি / অন্তঃ হিমালয়)</h3>
  <ul class="hand-list hand-check">
    <li>উত্তরতম ও সর্বোচ্চ শ্রেণি; গড় উচ্চতা <strong>6,100 মি</strong>; চিরতুষারাবৃত; মূল শিলা <strong>গ্রানাইট</strong>।</li>
    <li>সর্বোচ্চ শৃঙ্গ: <strong>এভারেস্ট (8,849 মি)</strong>, <strong>কাঞ্চনজঙ্ঘা (8,586 মি)</strong>, <strong>নন্দা দেবী (7,816 মি — সম্পূর্ণ ভারতে সর্বোচ্চ)</strong>।</li>
  </ul>
  [[visual:indgeo-himalaya-cross-section]]

  <h3 class="hand-sub">B. মধ্য হিমালয় (হিমাচল / ক্ষুদ্র হিমালয়)</h3>
  <ul class="hand-list hand-check">
    <li>গড় উচ্চতা: <strong>3,500–4,500 মি</strong>। প্রধান শ্রেণি: পীর পাঞ্জাল, ধৌলাধর, কুমাওন ও মুসৌরি, মহাভারত।</li>
    <li><strong>কারেওয়া (Karewas):</strong> পীর পাঞ্জাল ও জাস্কারের মাঝে প্লাইস্টোসিন কাদামাটি-নুড়ি স্তূপ — <strong>জাফরান (কেশর)</strong>, আখরোট ও বাদামের জন্য বিখ্যাত।</li>
    <li><strong>বুগিয়াল (Bugyals):</strong> উচ্চ পার্বত্য তৃণভূমি; <strong>মৌসুমি পশুপালন স্থানান্তর (Transhumance)</strong>। উপজাতি: বাকারওয়াল, গাদ্দি, ভোটিয়া, দ্রোকপা।</li>
  </ul>

  <h3 class="hand-sub">C. বহিঃ হিমালয় (শিবালিক)</h3>
  <ul class="hand-list hand-check">
    <li>সর্বনিম্ন ও বহিস্থ শ্রেণি; গড় উচ্চতা <strong>600–1,500 মি</strong>। একমাত্র বড় ফাঁক: <strong>তিস্তা উপত্যকা (80–90 কিমি)</strong>।</li>
    <li><strong>স্থানীয় নাম:</strong> জম্মু পাহাড় (J&amp;K) | ডাফলা, মিরি, অ্যাবর (অরুণাচল) | ধাং ও দুধওয়া (উত্তরাখণ্ড) | চুরিয়া ঘাট (নেপাল)।</li>
  </ul>

  <h3 class="hand-sub">শিবালিক ও হিমাচলের মধ্যবর্তী ভূমিরূপ</h3>
  <table class="hand-table">
    <thead><tr><th>ভূমিরূপ</th><th>অবস্থান</th><th>বৈশিষ্ট্য</th></tr></thead>
    <tbody>
      <tr><td><strong>দুন (Duns)</strong></td><td>পশ্চিম হিমালয়</td><td>শিবালিক ও হিমাচলের মাঝে উর্বর অনুদৈর্ঘ্য উপত্যকা (দেরাদুন, পাটলি দুন, কোটা দুন)</td></tr>
      <tr><td><strong>ডুয়ার্স (Duars)</strong></td><td>পূর্ব হিমালয় (আসাম, অরুণাচল)</td><td>ব্রহ্মপুত্রের উত্তরে ঘন অরণ্য ও উর্বর পলি সমভূমি</td></tr>
      <tr><td><strong>চোস (Chos)</strong></td><td>পাঞ্জাব শিবালিক পাদদেশ</td><td>বালুকাময় মৌসুমি জলধারা; কম উর্বর; সেচ প্রয়োজন</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">2.3 ট্রান্স-হিমালয়</h2>
  <table class="hand-table">
    <thead><tr><th>পর্বতশ্রেণি</th><th>বৈশিষ্ট্য</th></tr></thead>
    <tbody>
      <tr><td><strong>কারাকোরাম শ্রেণি</strong></td><td>লাদাখ UT; <strong>K2 / গডউইন-অস্টিন (8,611 মি — বিশ্বে ২য়)</strong>; সর্বাধিক হিমবাহ (সিয়াচেন, বাল্টোরো, বিয়াফো); <strong>কৃষ্ণগিরি শ্রেণি</strong></td></tr>
      <tr><td><strong>লাদাখ শ্রেণি</strong></td><td>পূর্ব লাদাখ; ভারতের সর্বোচ্চ মালভূমি; শীতল মরুভূমি ও বৌদ্ধ মঠ</td></tr>
      <tr><td><strong>জাস্কার শ্রেণি</strong></td><td>সিন্ধু নদের দক্ষিণে, বৃহৎ হিমালয়ের সমান্তরাল</td></tr>
      <tr><td><strong>কৈলাস শ্রেণি</strong></td><td>সম্পূর্ণ ভারতের বাইরে (তিব্বত/চীন); পবিত্র কৈলাস পর্বত</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">2.4 পূর্বাঞ্চল (পূর্ব পাহাড়সমূহ)</h2>
  <table class="hand-table">
    <thead><tr><th>পর্বতশ্রেণি</th><th>রাজ্য</th><th>বিশেষত্ব</th></tr></thead>
    <tbody>
      <tr><td><strong>মিশমি পাহাড় ও পাটকাই বুম</strong></td><td>অরুণাচল প্রদেশ</td><td>ভারত–মায়ানমার সীমান্ত গঠন করে</td></tr>
      <tr><td><strong>নাগা পাহাড়</strong></td><td>নাগাল্যান্ড</td><td>সর্বোচ্চ শৃঙ্গ: <strong>সরামতি</strong> (পূর্বাঞ্চলের সর্বোচ্চ); কোহিমা পাহাড় অন্তর্ভুক্ত</td></tr>
      <tr><td><strong>বরাইল শ্রেণি</strong></td><td>আসাম / নাগাল্যান্ড / মণিপুর</td><td>ব্রহ্মপুত্র ও বরাক নদী অববাহিকা পৃথক করে</td></tr>
      <tr><td><strong>মণিপুর পাহাড়</strong></td><td>মণিপুর</td><td><strong>লোকটাক হ্রদ</strong> — উত্তর-পূর্ব ভারতের বৃহত্তম মিষ্টি জলের হ্রদ</td></tr>
      <tr><td><strong>মিজো পাহাড়</strong></td><td>মিজোরাম</td><td>পূর্বে <strong>লুশাই পাহাড়</strong> নামে পরিচিত ছিল</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">2.5 হিমালয়ের আঞ্চলিক বিভাগ (পশ্চিম &rarr; পূর্ব)</h2>
  <table class="hand-table">
    <thead><tr><th>বিভাগ</th><th>নদী সীমা</th><th>প্রধান শৃঙ্গ</th><th>উপত্যকা / নদী</th></tr></thead>
    <tbody>
      <tr><td><strong>কাশ্মীর / পাঞ্জাব / হিমাচল</strong></td><td>সিন্ধু (প.) থেকে শতদ্রু (পূ.)</td><td>নাঙ্গা পর্বত (8,126 মি), K2 (8,611 মি)</td><td>কাশ্মীর, কুলু, কাংড়া; সিন্ধু, ঝিলাম, চেনাব, রবি, বিপাশা, শতদ্রু</td></tr>
      <tr><td><strong>কুমাওন হিমালয়</strong></td><td>শতদ্রু (প.) থেকে কালী (পূ.)</td><td>নন্দা দেবী (7,816 মি), ত্রিশূল (7,120 মি)</td><td>ভ্যালি অব ফ্লাওয়ার্স (UNESCO); শতদ্রু, যমুনা, গঙ্গা</td></tr>
      <tr><td><strong>নেপাল হিমালয়</strong></td><td>কালী (প.) থেকে তিস্তা (পূ.)</td><td>এভারেস্ট (8,849 মি), কাঞ্চনজঙ্ঘা (8,586 মি), লোৎসে, অন্নপূর্ণা</td><td>কর্ণালী, গণ্ডকী, কোশী নদী</td></tr>
      <tr><td><strong>আসাম হিমালয়</strong></td><td>তিস্তার পূর্বে (ভুটান ও অরুণাচল)</td><td>নামচা বারওয়া (7,756 মি)</td><td>মানস NP (UNESCO); তিস্তা, ব্রহ্মপুত্র</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">2.6 গুরুত্বপূর্ণ হিমালয়ান গিরিপথ</h2>
  [[visual:indgeo-himalaya-passes-map]]
  <h3 class="hand-sub">পশ্চিমের গিরিপথ (J&amp;K, লাদাখ ও হিমাচল)</h3>
  <table class="hand-table">
    <thead><tr><th>গিরিপথ</th><th>রাজ্য/UT</th><th>সংযোগ</th><th>গুরুত্ব</th></tr></thead>
    <tbody>
      <tr><td><strong>কারাকোরাম গিরিপথ</strong></td><td>লাদাখ</td><td>ভারত &harr; জিনজিয়াং (চীন)</td><td>~5,540 মি; প্রাচীন রেশম পথ</td></tr>
      <tr><td><strong>জোজি লা</strong></td><td>J&amp;K</td><td>শ্রীনগর &harr; লেহ</td><td>লাদাখের একমাত্র সর্বঋতু পথ (NH-1)</td></tr>
      <tr><td><strong>বানিহাল গিরিপথ</strong></td><td>J&amp;K</td><td>জম্মু &harr; শ্রীনগর</td><td>জওহর টানেল অবস্থিত</td></tr>
      <tr><td><strong>পীর পাঞ্জাল গিরিপথ</strong></td><td>J&amp;K</td><td>কাশ্মীর উপত্যকা &harr; হিমাচল</td><td>পীর পাঞ্জাল শ্রেণি</td></tr>
      <tr><td><strong>বারালাচা লা</strong></td><td>হিমাচল প্রদেশ</td><td>মানালি &harr; লেহ</td><td>জাস্কার শ্রেণি</td></tr>
      <tr><td><strong>রোহতাং গিরিপথ</strong></td><td>হিমাচল প্রদেশ</td><td>কুলু &harr; লাহৌল-স্পিতি</td><td><strong>অটল টানেল</strong> দ্বারা বাইপাস</td></tr>
      <tr><td><strong>শিপকি লা</strong></td><td>হিমাচল প্রদেশ</td><td>সিমলা &harr; তিব্বত</td><td><strong>শতদ্রু নদী ভারতে প্রবেশ করে</strong></td></tr>
    </tbody>
  </table>
  <h3 class="hand-sub">মধ্য ও পূর্বের গিরিপথ (উত্তরাখণ্ড, সিকিম ও অরুণাচল)</h3>
  <table class="hand-table">
    <thead><tr><th>গিরিপথ</th><th>রাজ্য</th><th>সংযোগ</th><th>গুরুত্ব</th></tr></thead>
    <tbody>
      <tr><td><strong>মানা গিরিপথ</strong></td><td>উত্তরাখণ্ড</td><td>ভারত &harr; তিব্বত (বদ্রীনাথ)</td><td>ঐতিহাসিক তীর্থপথ</td></tr>
      <tr><td><strong>নীতি গিরিপথ</strong></td><td>উত্তরাখণ্ড</td><td>কুমাওন &harr; তিব্বত</td><td>—</td></tr>
      <tr><td><strong>লিপু লেখ</strong></td><td>উত্তরাখণ্ড</td><td>ভারত–নেপাল–চীন ত্রিসংগম</td><td>কৈলাস মানস সরোবর যাত্রা</td></tr>
      <tr><td><strong>নাথু লা</strong></td><td>সিকিম</td><td>গ্যাংটক &harr; চুম্বি উপত্যকা</td><td>2006 সালে বাণিজ্যের জন্য পুনরায় খোলা হয়</td></tr>
      <tr><td><strong>জেলেপ লা</strong></td><td>সিকিম/WB</td><td>দার্জিলিং &harr; চুম্বি উপত্যকা</td><td>ঐতিহাসিকভাবে নাথু লা অপেক্ষা গুরুত্বপূর্ণ</td></tr>
      <tr><td><strong>বমডি লা</strong></td><td>অরুণাচল</td><td>অরুণাচল &harr; তিব্বত</td><td>কৌশলগত (1962 যুদ্ধ)</td></tr>
      <tr><td><strong>দিফু গিরিপথ</strong></td><td>অরুণাচল</td><td>ভারত–চীন–মায়ানমার ত্রিসংগম</td><td>—</td></tr>
      <tr><td><strong>পাংসাউ গিরিপথ</strong></td><td>অরুণাচল</td><td>অরুণাচল &harr; মায়ানমার</td><td>স্টিলওয়েল (লেডো) রোড</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">2.7 মৌলিক তথ্য (উত্তর সমভূমি)</h2>
  <div class="hand-sticky">
    <span class="hand-sticky-title">মনে রাখুন · উত্তর সমভূমির পরিসংখ্যান</span>
    পূর্ব–পশ্চিম বিস্তার: <strong>~3,200 কিমি</strong> · প্রস্থ: <strong>150 কিমি (পূ.) থেকে 300 কিমি (প.)</strong> · মোট আয়তন: <strong>~7 লক্ষ বর্গ কিমি</strong> · নদী: সিন্ধু, গঙ্গা ও ব্রহ্মপুত্র · &ldquo;ভারতের খাদ্যভাণ্ডার&rdquo; (গম, ধান, আখ)।
  </div>

  <h2 class="hand-sec">2.8 গুরুত্বপূর্ণ পরিভাষা (উত্তর সমভূমি)</h2>
  <table class="hand-table">
    <thead><tr><th>পরিভাষা</th><th>অবস্থান</th><th>বৈশিষ্ট্য ও গুরুত্ব</th></tr></thead>
    <tbody>
      <tr><td><strong>ভাবর (Bhabher)</strong></td><td>হিমালয় পাদদেশ (8–16 কিমি)</td><td>নুড়ি-পাথর; উচ্চ ছিদ্রতায় নদী ভূগর্ভে চলে যায়; কৃষির অনুপযোগী</td></tr>
      <tr><td><strong>তরাই (Terai)</strong></td><td>ভাবরের দক্ষিণে (20–30 কিমি)</td><td>নদী পুনরায় বের হয়; জলাভূমি ও ঘন অরণ্য; জীববৈচিত্র্যে সমৃদ্ধ</td></tr>
      <tr><td><strong>ভাঙর (Bhangar)</strong></td><td>উঁচু চত্বর</td><td>পুরনো পলি; <strong>কঙ্কর (CaCO₃)</strong> থাকে; কম উর্বর</td></tr>
      <tr><td><strong>খাদার (Khadar)</strong></td><td>সক্রিয় প্লাবনভূমি</td><td>নতুন পলি; প্রতি বছর বন্যায় নবায়ন; অত্যন্ত উর্বর</td></tr>
      <tr><td><strong>রেহ / কাল্লার / উসার</strong></td><td>UP ও হরিয়ানা</td><td>লবণাক্ত-ক্ষারীয় অনুর্বর জমি (অতিরিক্ত সেচ ও জলাবদ্ধতা)</td></tr>
      <tr><td><strong>ভুর (Bhur)</strong></td><td>গঙ্গা–যমুনা দোয়াব</td><td>বালুকাময় উঁচু তীরভূমি (আমবাগান)</td></tr>
      <tr><td><strong>বাগর (Bagar)</strong></td><td>আরাবল্লী পাদদেশ &rarr; রাজস্থান</td><td>অর্ধ-শুষ্ক সমভূমি (থর মরুভূমির সংযোগস্থল)</td></tr>
      <tr><td><strong>রোহি (Rohi)</strong></td><td>বাগর অঞ্চলে</td><td>বাগরের ভেতর উর্বর খণ্ডাঞ্চল</td></tr>
      <tr><td><strong>দোয়াব (Doab)</strong></td><td>পাঞ্জাব ও গঙ্গা সমভূমি</td><td>দুই নদীর মধ্যবর্তী ভূমি (ফার্সি: Do = দুই, Ab = জল)</td></tr>
      <tr><td><strong>বেটল্যান্ড (Betlands)</strong></td><td>পাঞ্জাব</td><td>পাঞ্জাবের খাদার সমভূমির স্থানীয় নাম</td></tr>
      <tr><td><strong>চর (Chars)</strong></td><td>ব্রহ্মপুত্র সমভূমি (আসাম)</td><td>নদীদ্বীপ; <strong>মাজুলি</strong> বিশ্বের বৃহত্তম নদীদ্বীপ</td></tr>
    </tbody>
  </table>
  <h3 class="hand-sub">পাঞ্জাবের প্রধান দোয়াবসমূহ</h3>
  <table class="hand-table">
    <thead><tr><th>দোয়াবের নাম</th><th>যে দুটি নদীর মাঝে</th></tr></thead>
    <tbody>
      <tr><td><strong>বারি দোয়াব</strong></td><td>বিপাশা ও রবি</td></tr>
      <tr><td><strong>বিস্ট দোয়াব (জলন্ধর)</strong></td><td>বিপাশা ও শতদ্রু</td></tr>
      <tr><td><strong>রেচনা দোয়াব</strong></td><td>রবি ও চেনাব</td></tr>
      <tr><td><strong>চাজ দোয়াব</strong></td><td>চেনাব ও ঝিলাম</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">2.9 উত্তর সমভূমির বিভাগসমূহ</h2>
  <ul class="hand-list hand-check">
    <li><strong>A. রাজস্থান সমভূমি (পশ্চিমতম):</strong> বাগর ও রোহি; লবণাক্ত হ্রদ — <strong>সম্বর</strong> (ভারতের বৃহত্তম অন্তর্দেশীয় লবণাক্ত হ্রদ), দিদওয়ানা, দেগানা; সরস্বতী/ঘগ্গর (হাকরা); ইন্দিরা গান্ধী খাল।</li>
    <li><strong>B. পাঞ্জাব–হরিয়ানা সমভূমি:</strong> পঞ্চনদ (ঝিলাম, চেনাব, রবি, বিপাশা, শতদ্রু); সবুজ বিপ্লবের কেন্দ্র; ভাকরা-নাঙ্গাল খাল; চণ্ডীগড়, লুধিয়ানা, অমৃতসর।</li>
    <li><strong>C. গঙ্গা সমভূমি (বৃহত্তম):</strong> <strong>রোহিলখণ্ড</strong> (প. UP — মোরাদাবাদ, বেরিলি) · <strong>অযোধ্যা</strong> (মধ্য UP — লখনউ) · <strong>মিথিলা</strong> (উ. বিহার — দ্বারভাঙ্গা, মুজাফফরপুর) · <strong>মগধ</strong> (দ. বিহার — পাটনা, গয়া) · <strong>বাংলা সমভূমি</strong> (কলকাতা, সুন্দরবন বদ্বীপ)।</li>
    <li><strong>D. ব্রহ্মপুত্র সমভূমি (পূর্বতম):</strong> আসাম; বার্ষিক বন্যা; <strong>মাজুলি</strong> নদীদ্বীপ; ডুয়ার্স চা বাগান; সুন্দরবন।</li>
  </ul>

  <h2 class="hand-sec">2.10 উত্তর সমভূমির গুরুত্ব</h2>
  <p>ভারতের কৃষি মেরুদণ্ড (গম, ধান, আখ); সবুজ বিপ্লব; নিত্যবহ নদী ও সমতল ভূমি; সর্বাধিক জনঘনত্ব; গুপ্ত, মৌর্য ও মুঘল সাম্রাজ্যের কেন্দ্র।</p>

  <h2 class="hand-sec">2.11 মৌলিক তথ্য (উপদ্বীপীয় মালভূমি)</h2>
  <p>ভারতের <strong>প্রাচীনতম ও বৃহত্তম</strong> ভূপ্রাকৃতিক অঞ্চল (~200 মিলিয়ন বছর, গন্ডোয়ানাল্যান্ড বিভাজন)। গড় উচ্চতা 600–900 মি; দাক্ষিণাত্য ট্র্যাপ (~65 mya ক্রিটেশিয়াস লাভা); <strong>রাজমহল–গারো / মালদা গ্যাপ</strong> দ্বারা মেঘালয় মালভূমি বিচ্ছিন্ন।</p>

  <h2 class="hand-sec">2.12 উপদ্বীপীয় মালভূমির অংশসমূহ</h2>
  <table class="hand-table">
    <thead><tr><th>অঞ্চল</th><th>অবস্থান</th><th>বৈশিষ্ট্য</th></tr></thead>
    <tbody>
      <tr><td><strong>মেওয়ার / মারওয়ার</strong></td><td>রাজস্থান</td><td>অর্ধ-শুষ্ক, কাঁটাঝোপ</td></tr>
      <tr><td><strong>মালব মালভূমি</strong></td><td>MP ও রাজস্থান</td><td>কৃষ্ণ/রেগুর মাটি, তুলা, <strong>চম্বল ব্যাডল্যান্ডস</strong></td></tr>
      <tr><td><strong>বুন্দেলখণ্ড</strong></td><td>MP ও UP</td><td>শাল, সেগুন; চান্দেলা ও বুন্দেলা রাজ্য</td></tr>
      <tr><td><strong>বাঘেলখণ্ড</strong></td><td>MP ও ছত্তিশগড়</td><td>ঘন শাল-বাঁশ অরণ্য, কয়লা সমৃদ্ধ</td></tr>
      <tr><td><strong>ছোটনাগপুর মালভূমি</strong></td><td>JH, CG, ওড়িশা, WB</td><td><strong>&ldquo;ভারতের রুঢ়&rdquo;</strong>; খনিজ ভাণ্ডার; দামোদর (&ldquo;বাংলার দুঃখ&rdquo;)</td></tr>
      <tr><td><strong>মেঘালয় মালভূমি</strong></td><td>মেঘালয় ও আসাম</td><td>গারো, খাসি, জয়ন্তিয়া, মিকির, রেংমা; <strong>মৌসিনরাম</strong> (বিশ্বের সর্বাধিক বৃষ্টি)</td></tr>
      <tr><td><strong>দাক্ষিণাত্য মালভূমি</strong></td><td>MH, KA, TS, AP, CG</td><td>বৃহত্তম; রেগুর মাটি; কর্ণাটকের পাহাড়ি অংশ <strong>মালনাদ</strong></td></tr>
      <tr><td><strong>ছত্তিশগড় সমভূমি</strong></td><td>CG ও ওড়িশা সীমান্ত</td><td>দণ্ডকারণ্য; মহানদী অববাহিকা (&ldquo;মধ্য ভারতের ধানের বাটি&rdquo;)</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">2.13 গুরুত্বপূর্ণ পাহাড় ও পর্বতশ্রেণি</h2>
  <ul class="hand-list hand-check">
    <li><strong>আরাবল্লী:</strong> বিশ্বের প্রাচীনতম ভঙ্গিল পর্বত; উ.–পূ. প্রান্ত <strong>দিল্লি রিজ</strong>; সর্বোচ্চ শৃঙ্গ <strong>গুরু শিখর (~1,722 মি, মাউন্ট আবু)</strong>।</li>
    <li><strong>বিন্ধ্য:</strong> জোবাট (গুজরাট) থেকে সাসারাম (বিহার); পূর্ব বিস্তৃতি <strong>ভার্নের ও কৈমুর</strong>।</li>
    <li><strong>সাতপুরা:</strong> রাজপিপলা (প.), মহাদেব (মধ্য), মৈকাল (পূ.); সর্বোচ্চ শৃঙ্গ <strong>ধূপগড় (~1,350 মি)</strong>; পাঁচমারী শৈলশহর।</li>
    <li><strong>পশ্চিমঘাট (সহ্যাদ্রি):</strong> ~1,600 কিমি অবিচ্ছিন্ন; UNESCO বায়োডাইভারসিটি হটস্পট; সর্বোচ্চ শৃঙ্গ <strong>আনাইমুদি (2,695 মি)</strong>। গিরিপথ: <strong>থাল ঘাট</strong> (মুম্বাই–নাসিক), <strong>ভোর ঘাট</strong> (মুম্বাই–পুনে), <strong>চোরলা ঘাট</strong>, <strong>পালঘাট / পালাক্কাড় গ্যাপ</strong> ও <strong>শেনকোটা গ্যাপ</strong> (কেরালা–TN)।</li>
    <li><strong>পূর্বঘাট:</strong> বিচ্ছিন্ন (গড় 600 মি); সর্বোচ্চ শৃঙ্গ <strong>জিন্ধগড়া (~1,690 মি, আরাকু উপত্যকা)</strong>। পশ্চিম ও পূর্বঘাটের মিলনস্থল: <strong>নীলগিরি (উটি)</strong>।</li>
  </ul>

  <h2 class="hand-sec">2.14 পশ্চিমঘাট বনাম পূর্বঘাট</h2>
  <table class="hand-table">
    <thead><tr><th>পশ্চিমঘাট (সহ্যাদ্রি)</th><th>পূর্বঘাট</th></tr></thead>
    <tbody>
      <tr><td>অবিচ্ছিন্ন (~1,600 কিমি)</td><td>নদী দ্বারা বিচ্ছিন্ন ও ভগ্ন</td></tr>
      <tr><td>গড় উচ্চতা 1,000–1,500 মি</td><td>গড় উচ্চতা ~600 মি</td></tr>
      <tr><td>আরব সাগরের পাশে; প্রবল দ.–প. মৌসুমি বৃষ্টি</td><td>বঙ্গোপসাগরের পাশে; কম বৃষ্টি</td></tr>
      <tr><td>UNESCO হটস্পট; সর্বোচ্চ <strong>আনাইমুদি (2,695 মি)</strong></td><td>সর্বোচ্চ <strong>জিন্ধগড়া (~1,690 মি)</strong></td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">2.15 থর মরুভূমি (গ্রেট ইন্ডিয়ান ডেজার্ট)</h2>
  <table class="hand-table">
    <thead><tr><th>ভূমিরূপ</th><th>বিবরণ</th></tr></thead>
    <tbody>
      <tr><td><strong>বালিয়ারি</strong></td><td><strong>বারখান</strong> (অর্ধচন্দ্রাকার, সর্বাধিক), অনুদৈর্ঘ্য, অনুপ্রস্থ</td></tr>
      <tr><td><strong>ভাকর (Bhakars)</strong></td><td>হঠাৎ উঁচু হয়ে ওঠা নিচু অনুর্বর পাথুরে পাহাড়</td></tr>
      <tr><td><strong>লবণাক্ত হ্রদ</strong></td><td>সম্বর (বৃহত্তম), দিদওয়ানা, দেগানা, পাঁচপাদ্রা</td></tr>
      <tr><td><strong>লুনি ও ঘগ্গর</strong></td><td>অন্তর্দেশীয় নিষ্কাশন (বালোত্রার নিচে লুনি লবণাক্ত)</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">2.16 ভারতের উপকূলীয় সমভূমি</h2>
  [[visual:indgeo-ghats-coasts-map]]
  <table class="hand-table">
    <thead><tr><th>পশ্চিম উপকূল (10–25 কিমি সংকীর্ণ)</th><th>পূর্ব উপকূল (100–130 কিমি প্রশস্ত)</th></tr></thead>
    <tbody>
      <tr><td><strong>কচ্ছ</strong> (বৃহৎ রণ, বন্নি) &rarr; <strong>গুজরাট/কাথিয়াওয়াড়</strong> (গির বন) &rarr; <strong>কোঙ্কন</strong> (দমন–গোয়া) &rarr; <strong>কর্ণাটক</strong> &rarr; <strong>মালাবার</strong> (কয়াল, ভেম্বানাদ)</td><td><strong>উৎকল</strong> (ওড়িশা, চিল্কা) &rarr; <strong>অন্ধ্র</strong> (কোলেরু, পুলিকট) &rarr; <strong>তামিলনাড়ু</strong> (কাবেরী বদ্বীপ, করমণ্ডল — NE মৌসুমি বৃষ্টি)</td></tr>
      <tr><td>খাঁড়ি (নর্মদা, তাপী) ও জলপ্রপাত (দুধসাগর)</td><td>বৃহৎ বদ্বীপ (মহানদী, গোদাবরী, কৃষ্ণা, কাবেরী)</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">2.17 আন্দামান ও নিকোবর দ্বীপপুঞ্জ</h2>
  <table class="hand-table">
    <thead><tr><th>প্রণালী / দ্বীপ</th><th>বিশেষত্ব</th></tr></thead>
    <tbody>
      <tr><td><strong>10° চ্যানেল / 6° চ্যানেল / ডানকান</strong></td><td>আন্দামান–নিকোবর / গ্রেট নিকোবর–সুমাত্রা / দ. আন্দামান–লিটল আন্দামান</td></tr>
      <tr><td><strong>স্যাডল পিক</strong></td><td>সমগ্র A&amp;N-এর সর্বোচ্চ শৃঙ্গ (উ. আন্দামান)</td></tr>
      <tr><td><strong>ব্যারেন দ্বীপ / নারকোন্ডাম / বারাতাং</strong></td><td>একমাত্র সক্রিয় লাভা আগ্নেয়গিরি / মৃত / একমাত্র কাদা আগ্নেয়গিরি</td></tr>
      <tr><td><strong>হ্যাভলক (স্বরাজ দ্বীপ) / ইন্দিরা পয়েন্ট</strong></td><td>রিচি দ্বীপপুঞ্জের বৃহত্তম / ভারতের দক্ষিণতম বিন্দু (6°45&prime;N)</td></tr>
    </tbody>
  </table>

  <h2 class="hand-sec">2.18 লাক্ষাদ্বীপ দ্বীপপুঞ্জ</h2>
  <table class="hand-table">
    <thead><tr><th>বৈশিষ্ট্য</th><th>বিবরণ</th></tr></thead>
    <tbody>
      <tr><td><strong>অবস্থান ও সংখ্যা</strong></td><td>আরব সাগর (~400 কিমি দূরে), <strong>36টি প্রবাল দ্বীপ</strong> (লাক্ষাদ্বীপ–চাগোস রিজ)</td></tr>
      <tr><td><strong>রাজধানী ও মর্যাদা</strong></td><td><strong>কাভারাত্তি</strong>; আয়তন ও জনসংখ্যায় ক্ষুদ্রতম UT</td></tr>
      <tr><td><strong>প্রধান দ্বীপ</strong></td><td><strong>অ্যান্ড্রট</strong> (বৃহত্তম), <strong>মিনিকয়</strong> (দক্ষিণতম)</td></tr>
      <tr><td><strong>8° চ্যানেল / 9° চ্যানেল</strong></td><td>লাক্ষাদ্বীপ–মালদ্বীপ / মিনিকয়–অবশিষ্ট লাক্ষাদ্বীপ</td></tr>
    </tbody>
  </table>
</div>`;

const CH2_EN_TAKEAWAYS = [
  "Himalayas = young fold mountains formed by collision of Indian and Eurasian plates.",
  "Himadri (avg 6,100 m) → Himachal (3,500–4,500 m) → Shivaliks (600–1,500 m).",
  "Duns lie between Shivaliks and Himachal; Karewas in Kashmir grow saffron.",
  "Northern Plains: Bhabar → Terai → Bhangar (old) → Khadar (new alluvium).",
  "Anaimudi (2,695 m) = highest peak of South India; Western Ghats continuous, Eastern Ghats broken.",
  "Barren Island = only active volcano of South Asia; Lakshadweep = coral islands.",
];

const CH2_BN_TAKEAWAYS = [
  "হিমালয় = ভারতীয় ও ইউরেশীয় প্লেটের সংঘর্ষে সৃষ্ট তরুণ ভঙ্গিল পর্বত।",
  "হিমাদ্রি (গড় 6,100 মি) → হিমাচল (3,500–4,500 মি) → শিবালিক (600–1,500 মি)।",
  "দুন শিবালিক ও হিমাচলের মাঝে অবস্থিত; কাশ্মীরের কারেওয়ায় জাফরান হয়।",
  "উত্তর সমভূমি: ভাবর → তরাই → ভাঙর (পুরনো) → খাদার (নতুন পলি)।",
  "আনাইমুদি (2,695 মি) = দক্ষিণ ভারতের সর্বোচ্চ শৃঙ্গ; পশ্চিমঘাট অবিচ্ছিন্ন, পূর্বঘাট বিচ্ছিন্ন।",
  "ব্যারেন দ্বীপ = দক্ষিণ এশিয়ার একমাত্র সক্রিয় আগ্নেয়গিরি; লাক্ষাদ্বীপ = প্রবাল দ্বীপ।",
];

const CH2_QUIZ_EN = [
  pyq("SSC CGL · 2023 · Shift 2", "Which is the highest mountain peak located entirely within India?", ["K2", "Kanchenjunga", "Nanda Devi", "Kamet"], 2, "Nanda Devi (7,816 m) in Uttarakhand is the highest peak entirely within India."),
  pyq("RRB NTPC · 2021 · Shift 1", "Karewas of Kashmir, famous for saffron (Zafran) cultivation, lie between which two ranges?", ["Himadri & Karakoram", "Pir Panjal & Zaskar", "Shivalik & Dhaula Dhar", "Ladakh & Kailash"], 1, "Karewas are Pleistocene deposits between Pir Panjal and Zaskar ranges."),
  pyq("SSC CHSL · 2022 · Shift 1", "Which pass connects Srinagar to Leh on NH-1?", ["Banihal Pass", "Zoji La", "Rohtang Pass", "Shipki La"], 1, "Zoji La in the Great Himalayas connects Srinagar and Leh."),
  pyq("SSC CGL · 2022 · Shift 1", "Through which Himalayan pass does the Sutlej River enter India?", ["Nathu La", "Jelep La", "Shipki La", "Lipu Lekh"], 2, "Sutlej enters Himachal Pradesh from Tibet via Shipki La."),
  pyq("IB ACIO · 2021 · Shift 2", "What is the highest peak of the Purvanchals (Eastern Hills)?", ["Phawngpui", "Saramati", "Nokrek", "Japfu"], 1, "Saramati in the Naga Hills is the highest peak of the Purvanchals."),
  pyq("SSC MTS · 2023 · Shift 1", "Which alluvial zone has rivers disappearing underground due to coarse pebbles and high porosity?", ["Terai", "Bhangar", "Bhabher", "Khadar"], 2, "Rivers vanish underground in the porous 8–16 km Bhabher belt and re-emerge in Terai."),
  pyq("RRB Group D · 2022 · Shift 1", "Bari Doab lies between which two rivers of Punjab?", ["Beas and Sutlej", "Beas and Ravi", "Ravi and Chenab", "Chenab and Jhelum"], 1, "Bari Doab = Beas + Ravi; Bist = Beas + Sutlej; Rechna = Ravi + Chenab; Chaj = Chenab + Jhelum."),
  pyq("SSC CGL · 2021 · Shift 3", "Which plateau is separated from the Peninsular Plateau by the Rajmahal-Garo (Malda) Gap?", ["Malwa Plateau", "Chotanagpur Plateau", "Meghalaya Plateau", "Bundelkhand Plateau"], 2, "The Meghalaya Plateau is separated by the Rajmahal-Garo / Malda Gap."),
  pyq("SSC CPO · 2023 · Shift 1", "What is the highest peak of the Aravalli Range?", ["Dhupgarh", "Guru Shikhar", "Anaimudi", "Jindhagada"], 1, "Guru Shikhar (~1,722 m) at Mount Abu, Rajasthan."),
  pyq("RRB NTPC · 2021 · Shift 2", "Which is the highest peak in India south of the Himalayas?", ["Doda Betta", "Anaimudi", "Mahendragiri", "Jindhagada"], 1, "Anaimudi (2,695 m) in the Anamalai Hills of Kerala."),
  pyq("SSC CHSL · 2023 · Shift 2", "Which channel separates the Andaman Islands from the Nicobar Islands?", ["6-Degree Channel", "8-Degree Channel", "9-Degree Channel", "10-Degree Channel"], 3, "The 10-Degree Channel separates Andaman from Nicobar."),
  pyq("SSC CGL · 2023 · Shift 3", "Which island is the only active lava volcano in South Asia?", ["Narcondam Island", "Baratang Island", "Barren Island", "Havelock Island"], 2, "Barren Island (Andaman) is South Asia's only active lava volcano; Baratang is a mud volcano."),
  pyq("SSC GD · 2022 · Shift 1", "Which channel separates Minicoy Island from the rest of Lakshadweep?", ["8-Degree Channel", "9-Degree Channel", "10-Degree Channel", "Duncan Passage"], 1, "9-Degree Channel separates Minicoy from rest of Lakshadweep; 8-Degree separates Lakshadweep from Maldives."),
  prac("What is the only major gap (~80–90 km) in the Shivalik range?", ["Kosi Valley", "Teesta Valley", "Manas Valley", "Spiti Valley"], 1, "The Teesta Valley forms the only major gap in the Shivaliks."),
  prac("Which mountain range separates the Brahmaputra and Barak river basins?", ["Patkai Bum", "Mizo Hills", "Barail Range", "Mishmi Hills"], 2, "The Barail Range divides the Brahmaputra and Barak basins."),
  prac("Which Western Ghats pass connects Mumbai and Pune?", ["Thal Ghat", "Bhor Ghat", "Palghat Gap", "Shenkotta Gap"], 1, "Bhor Ghat connects Mumbai–Pune; Thal Ghat connects Mumbai–Nashik."),
  prac("The world's largest river island, Majuli, is located in which plain?", ["Ganga Plains", "Punjab Plains", "Brahmaputra Plains", "Rajasthan Plains"], 2, "Majuli Island is a giant char (riverine island) in the Brahmaputra Plains, Assam."),
  prac("Which is the highest peak of the Eastern Ghats?", ["Mahendragiri", "Jindhagada", "Anaimudi", "Dhupgarh"], 1, "Jindhagada (~1,690 m) in Araku Valley, Andhra Pradesh."),
];

const CH2_QUIZ_BN = [
  pyq("SSC CGL · 2023 · Shift 2", "সম্পূর্ণ ভারতের মধ্যে অবস্থিত সর্বোচ্চ পর্বতশৃঙ্গ কোনটি?", ["K2", "কাঞ্চনজঙ্ঘা", "নন্দা দেবী", "কামেট"], 2, "উত্তরাখণ্ডের নন্দা দেবী (7,816 মি) সম্পূর্ণ ভারতে অবস্থিত সর্বোচ্চ শৃঙ্গ।"),
  pyq("RRB NTPC · 2021 · Shift 1", "জাফরান চাষের জন্য বিখ্যাত কাশ্মীরের কারেওয়া কোন দুটি শ্রেণির মাঝে অবস্থিত?", ["হিমাদ্রি ও কারাকোরাম", "পীর পাঞ্জাল ও জাস্কার", "শিবালিক ও ধৌলাধর", "লাদাখ ও কৈলাস"], 1, "পীর পাঞ্জাল ও জাস্কার শ্রেণির মাঝে কারেওয়া অবস্থিত।"),
  pyq("SSC CHSL · 2022 · Shift 1", "কোন গিরিপথ NH-1 দ্বারা শ্রীনগরকে লেহ-এর সাথে যুক্ত করে?", ["বানিহাল", "জোজি লা", "রোহতাং", "শিপকি লা"], 1, "বৃহৎ হিমালয়ের জোজি লা শ্রীনগর ও লেহ-কে যুক্ত করে।"),
  pyq("SSC CGL · 2022 · Shift 1", "কোন গিরিপথ দিয়ে শতদ্রু নদী ভারতে প্রবেশ করে?", ["নাথু লা", "জেলেপ লা", "শিপকি লা", "লিপু লেখ"], 2, "হিমাচল প্রদেশের শিপকি লা দিয়ে শতদ্রু ভারতে প্রবেশ করে।"),
  pyq("IB ACIO · 2021 · Shift 2", "পূর্বাঞ্চলের (পূর্ব পাহাড়) সর্বোচ্চ শৃঙ্গ কোনটি?", ["ফাংপুই", "সরামতি", "নোকরেক", "জাপফু"], 1, "নাগা পাহাড়ের সরামতি পূর্বাঞ্চলের সর্বোচ্চ শৃঙ্গ।"),
  pyq("SSC MTS · 2023 · Shift 1", "নুড়ি-পাথরের অধিক ছিদ্রতার কারণে কোন অঞ্চলে নদী ভূগর্ভে চলে যায়?", ["তরাই", "ভাঙর", "ভাবর", "খাদার"], 2, "8–16 কিমি প্রশস্ত ভাবর অঞ্চলে নদী ভূগর্ভে চলে যায় ও তরাইয়ে পুনরায় বের হয়।"),
  pyq("RRB Group D · 2022 · Shift 1", "বারি দোয়াব কোন দুটি নদীর মাঝে অবস্থিত?", ["বিপাশা ও শতদ্রু", "বিপাশা ও রবি", "রবি ও চেনাব", "চেনাব ও ঝিলাম"], 1, "বারি = বিপাশা ও রবি; বিস্ট = বিপাশা ও শতদ্রু; রেচনা = রবি ও চেনাব; চাজ = চেনাব ও ঝিলাম।"),
  pyq("SSC CGL · 2021 · Shift 3", "রাজমহল–গারো (মালদা) গ্যাপ দ্বারা কোন মালভূমি উপদ্বীপীয় মালভূমি থেকে বিচ্ছিন্ন?", ["মালব মালভূমি", "ছোটনাগপুর মালভূমি", "মেঘালয় মালভূমি", "বুন্দেলখণ্ড মালভূমি"], 2, "মেঘালয় মালভূমি রাজমহল–গারো গ্যাপ দ্বারা বিচ্ছিন্ন।"),
  pyq("SSC CPO · 2023 · Shift 1", "আরাবল্লী পর্বতের সর্বোচ্চ শৃঙ্গ কোনটি?", ["ধূপগড়", "গুরু শিখর", "আনাইমুদি", "জিন্ধগড়া"], 1, "রাজস্থানের মাউন্ট আবুর গুরু শিখর (~1,722 মি)।"),
  pyq("RRB NTPC · 2021 · Shift 2", "হিমালয়ের দক্ষিণে ভারতের সর্বোচ্চ শৃঙ্গ কোনটি?", ["দোদাবেত্তা", "আনাইমুদি", "মহেন্দ্রগিরি", "জিন্ধগড়া"], 1, "কেরালার আনাইমালাই পাহাড়ের আনাইমুদি (2,695 মি)।"),
  pyq("SSC CHSL · 2023 · Shift 2", "কোন চ্যানেল আন্দামান ও নিকোবর দ্বীপপুঞ্জকে পৃথক করে?", ["6° চ্যানেল", "8° চ্যানেল", "9° চ্যানেল", "10° চ্যানেল"], 3, "10-ডিগ্রি চ্যানেল আন্দামান ও নিকোবরকে পৃথক করে।"),
  pyq("SSC CGL · 2023 · Shift 3", "দক্ষিণ এশিয়ার একমাত্র সক্রিয় লাভা আগ্নেয়গিরি কোনটি?", ["নারকোন্ডাম", "বারাতাং", "ব্যারেন দ্বীপ", "হ্যাভলক"], 2, "আন্দামানের ব্যারেন দ্বীপ একমাত্র সক্রিয় লাভা আগ্নেয়গিরি।"),
  pyq("SSC GD · 2022 · Shift 1", "কোন চ্যানেল মিনিকয় দ্বীপকে অবশিষ্ট লাক্ষাদ্বীপ থেকে পৃথক করে?", ["8° চ্যানেল", "9° চ্যানেল", "10° চ্যানেল", "ডানকান প্যাসেজ"], 1, "9° চ্যানেল মিনিকয় ও লাক্ষাদ্বীপকে পৃথক করে।"),
  prac("শিবালিক পর্বতশ্রেণির একমাত্র বড় ফাঁক (~80–90 কিমি) কোনটি?", ["কোশী উপত্যকা", "তিস্তা উপত্যকা", "মানস উপত্যকা", "স্পিতি উপত্যকা"], 1, "তিস্তা উপত্যকা শিবালিকের একমাত্র বড় ফাঁক।"),
  prac("কোন পর্বতশ্রেণি ব্রহ্মপুত্র ও বরাক অববাহিকাকে পৃথক করে?", ["পাটকাই বুম", "মিজো পাহাড়", "বরাইল শ্রেণি", "মিশমি পাহাড়"], 2, "বরাইল শ্রেণি ব্রহ্মপুত্র ও বরাক অববাহিকা পৃথক করে।"),
  prac("কোন পশ্চিমঘাট গিরিপথ মুম্বাই ও পুনেকে যুক্ত করে?", ["থাল ঘাট", "ভোর ঘাট", "পালঘাট গ্যাপ", "শেনকোটা গ্যাপ"], 1, "ভোর ঘাট মুম্বাই–পুনে এবং থাল ঘাট মুম্বাই–নাসিক যুক্ত করে।"),
  prac("বিশ্বের বৃহত্তম নদীদ্বীপ মাজুলি কোন সমভূমিতে অবস্থিত?", ["গঙ্গা সমভূমি", "পাঞ্জাব সমভূমি", "ব্রহ্মপুত্র সমভূমি", "রাজস্থান সমভূমি"], 2, "আসামের ব্রহ্মপুত্র সমভূমিতে মাজুলি দ্বীপ অবস্থিত।"),
  prac("পূর্বঘাটের সর্বোচ্চ শৃঙ্গ কোনটি?", ["মহেন্দ্রগিরি", "জিন্ধগড়া", "আনাইমুদি", "ধূপগড়"], 1, "অন্ধ্রপ্রদেশের আরাকু উপত্যকার জিন্ধগড়া (~1,690 মি)।"),
];

export const INDGEO_CH2 = {
  id: "ch-indgeo-02",
  moduleId: "mod-indian-geography",
  slug: "physiographic-divisions",
  chapterNumber: 2,
  sortOrder: 20,
  readTimeMinutes: 35,
  title: "Physiographic Divisions of India",
  summary:
    "India's relief is divided into five physiographic units: the Himalayas and Trans-Himalayas in the north, the Northern Plains, the Peninsular Plateau, the Thar Desert and Coastal Plains, and the Island groups. This chapter covers each unit — its origin, divisions, ranges, passes and key landforms.",
  contentHtml: CH2_EN_HTML,
  keyTakeaways: CH2_EN_TAKEAWAYS,
  quiz: CH2_QUIZ_EN,
  bnContent: {
    title: "ভারতের ভূপ্রাকৃতিক বিভাগ",
    summary:
      "ভারতের ভূপ্রকৃতি পাঁচটি প্রধান বিভাগে বিভক্ত: উত্তরের হিমালয় ও ট্রান্স-হিমালয়, উত্তর সমভূমি, উপদ্বীপীয় মালভূমি, থর মরুভূমি ও উপকূলীয় সমভূমি এবং দ্বীপপুঞ্জ। এই অধ্যায়ে প্রতিটি বিভাগের উৎপত্তি, শ্রেণিবিভাগ, গিরিপথ ও প্রধান ভূমিরূপ আলোচনা করা হয়েছে।",
    contentHtml: CH2_BN_HTML,
    keyTakeaways: CH2_BN_TAKEAWAYS,
    quiz: CH2_QUIZ_BN,
  },
};
