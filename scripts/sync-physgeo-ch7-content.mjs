import fs from "node:fs";
import path from "node:path";
import pg from "pg";

function readEnvDatabaseUrl() {
  if (process.env.DATABASE_URL?.trim()) return process.env.DATABASE_URL.trim();
  const envPath = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) throw new Error(".env.local not found");
  const content = fs.readFileSync(envPath, "utf8");
  for (const line of content.split(/\r?\n/)) {
    const m = line.match(/^\s*DATABASE_URL\s*=\s*(.+)\s*$/);
    if (m) return m[1].trim().replace(/^['"]|['"]$/g, "");
  }
  throw new Error("DATABASE_URL not found in .env.local");
}

function buildPoolConfig(raw) {
  let connectionString = raw;
  let needsSsl = false;
  try {
    const parsed = new URL(raw);
    const sslMode = parsed.searchParams.get("sslmode");
    needsSsl =
      sslMode === "require" ||
      sslMode === "verify-full" ||
      sslMode === "verify-ca" ||
      /prisma\.io|neon\.tech|supabase\.co|render\.com|railway\.app/.test(parsed.hostname);
    parsed.searchParams.delete("sslmode");
    connectionString = parsed.toString();
  } catch {
    needsSsl = raw.includes("sslmode=require");
  }
  return {
    connectionString,
    ssl: needsSsl ? { rejectUnauthorized: false } : undefined,
    connectionTimeoutMillis: 30_000,
    idleTimeoutMillis: 10_000,
  };
}

const BN_CONTENT = {
  title: "বায়ুমণ্ডল — স্তরবিন্যাস, হিট বাজেট, বায়ুপ্রবাহ, মেঘ ও ঘূর্ণিঝড়",
  summary:
    "১৮টি বিষয়ের সম্পূর্ণ বাংলা নোট: শুষ্ক বায়ুর গঠন ও গ্রিনহাউস প্রভাব, ৫টি স্তর ও সমমণ্ডল/বিষমমণ্ডল, তাপীয় ভারসাম্য (Heat Budget), চাপ বলয়, ত্রি-কোষীয় সঞ্চালন, নিয়ত ও স্থানীয় বায়ু, জেট স্ট্রিম, আর্দ্রতা, ১০টি মেঘের ধরন, বৃষ্টিপাত, সীমান্ত, ক্রান্তীয় বনাম নাতিশীতোষ্ণ ঘূর্ণিঝড়, টর্নেডো ও প্রতিচক্রবাত।",
  contentHtml: `<div class="hand-sheet">
  <div class="hand-row">
    <div>
      <h2 class="hand-sec">7.1 বায়ুমণ্ডল কী? ও শুষ্ক বায়ুর গঠন</h2>
      <ul class="hand-list hand-arrow">
        <li><strong>সংজ্ঞা:</strong> পৃথিবীকে ঘিরে থাকা গ্যাসীয় আবরণ যা <strong>পৃথিবীর মাধ্যাকর্ষণ শক্তি</strong> দ্বারা আবদ্ধ; মোট ভরের প্রায় ~99% ভূ-পৃষ্ঠ থেকে <strong>32 km</strong> উচ্চতার মধ্যে থাকে।</li>
        <li><strong>প্রধান কাজ:</strong> ক্ষতিকর <strong>UV রশ্মি</strong> থেকে রক্ষা (স্ট্র্যাটোস্ফিয়ারের O₃); <strong>উল্কাপিণ্ড</strong> পুড়িয়ে ধ্বংস করে (মেসোস্ফিয়ার); শ্বাসকার্য ও দহনের জন্য <strong>O₂</strong> এবং সালোকসংশ্লেষণের জন্য <strong>CO₂</strong> জোগায়।</li>
        <li><mark>গ্রিনহাউস প্রভাব:</mark> আগত <strong>ক্ষুদ্র-তরঙ্গ সৌর বিকিরণকে</strong> প্রবেশ করতে দেয়, কিন্তু নির্গত <strong>দীর্ঘ-তরঙ্গ পার্থিব বিকিরণকে</strong> আটকে রাখে (CO₂, H₂O বাষ্প, CH₄) &rarr; ফলে পৃথিবীর গড় পৃষ্ঠ-তাপমাত্রা <strong>+15°C</strong> থাকে (না থাকলে <strong>-18°C</strong>-এ জমে যেত)।</li>
        <li><strong>পরিবর্তনশীল উপাদান:</strong> <strong>জলীয় বাষ্প</strong> (0–4%; নিরক্ষরেখা থেকে মেরুর দিকে ও উচ্চতা বাড়ার সাথে কমে) এবং <strong>ধূলিকণা/অ্যারোসল</strong> (ঘনীভবনের কেন্দ্র <em>hygroscopic nuclei</em> হিসাবে কাজ করে ও আলোর বিচ্ছুরণ ঘটায়)।</li>
      </ul>
    </div>
    <div class="hand-sticky">
      <span class="hand-sticky-title">পরীক্ষার ফাঁদ: গ্যাসের ক্রম!</span>
      <strong>1. N₂</strong> (78.084%) &gt; <strong>2. O₂</strong> (20.946%) &gt; <strong>3. আর্গন</strong> (0.934%) &gt; <strong>4. CO₂</strong> (~0.042%).<br />
      কখনই CO₂-কে আর্গনের উপরে রাখবেন না!<br />
      <strong>১–১১ পূর্ণ ক্রম:</strong> N₂ &rarr; O₂ &rarr; Ar &rarr; CO₂ &rarr; Ne &rarr; He &rarr; CH₄ &rarr; Kr &rarr; H₂ &rarr; Xe &rarr; O₃.
    </div>
  </div>

  <table class="hand-table">
    <thead>
      <tr>
        <th>ক্রম ও গ্যাস</th>
        <th>আয়তন % (শুষ্ক বায়ু)</th>
        <th>মূল বৈশিষ্ট্য ও পরীক্ষার নোট</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>1. নাইট্রোজেন (N₂)</strong></td><td><strong>78.084%</strong></td><td>সর্বাধিক; রাসায়নিকভাবে নিষ্ক্রিয়; অক্সিজেনের তীব্রতা কমিয়ে দ্রুত অগ্নিকাণ্ড রোধ করে; উদ্ভিদের প্রোটিন তৈরিতে প্রয়োজনীয়</td></tr>
      <tr><td><strong>2. অক্সিজেন (O₂)</strong></td><td><strong>20.946%</strong></td><td>শ্বাসকার্য ও দহনের জন্য অপরিহার্য; ~120 km উচ্চতার উপরে প্রায় নেই</td></tr>
      <tr><td><strong>3. আর্গন (Ar)</strong></td><td><strong>0.934%</strong></td><td>সর্বাধিক প্রাপ্ত <strong>নিষ্ক্রিয় (Noble) গ্যাস</strong>; পটাসিয়াম-40 এর তেজস্ক্রিয় ক্ষয়ে তৈরি</td></tr>
      <tr><td><strong>4. কার্বন ডাই অক্সাইড (CO₂)</strong></td><td><strong>~0.042%</strong> (2025)</td><td>অত্যন্ত গুরুত্বপূর্ণ গ্রিনহাউস গ্যাস; উদ্ভিদ শোষণ করে; ক্ষুদ্র তরঙ্গে স্বচ্ছ, দীর্ঘ তরঙ্গে অস্বচ্ছ</td></tr>
      <tr><td><strong>5–11. সূক্ষ্ম গ্যাসসমূহ</strong></td><td><strong>&lt; 0.01%</strong></td><td><strong>Neon (Ne), Helium (He), Methane (CH₄), Krypton (Kr), Hydrogen (H₂), Xenon (Xe), Ozone (O₃)</strong></td></tr>
    </tbody>
  </table>

  [[visual:geo-atmosphere-composition]]

  <h2 class="hand-sec">7.2 বায়ুমণ্ডলের স্তরসমূহ (তাপমাত্রা ও গঠন অনুযায়ী)</h2>
  <div class="hand-row">
    <div>
      <table class="hand-table">
        <thead>
          <tr>
            <th>স্তর</th>
            <th>উচ্চতা</th>
            <th>তাপমাত্রার প্রবণতা</th>
            <th>প্রধান ঘটনা ও পরীক্ষার তথ্য</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>1. ট্রপোস্ফিয়ার</strong></td>
            <td><strong>0–13 km</strong> (মেরুতে 8 · নিরক্ষরেখায় 18 km)</td>
            <td><strong>↓ 6.5°C/km</strong> হারে কমে (স্বাভাবিক হ্রাস হার)</td>
            <td>75% বায়ুভর ও 99% জলীয় বাষ্প; <strong>সব আবহাওয়া, মেঘ, বৃষ্টি, ঘূর্ণিঝড়</strong>; সীমা: <em>ট্রপোপজ</em></td>
          </tr>
          <tr>
            <td><strong>2. স্ট্র্যাটোস্ফিয়ার</strong></td>
            <td><strong>13–50 km</strong></td>
            <td><strong>↑ বাড়ে (~0°C)</strong> (তাপমাত্রা বিপরীত / Inversion)</td>
            <td><strong>ওজোন স্তর (15–35 km)</strong> UV শোষণ করে; মেঘমুক্ত শান্ত অঞ্চল &rarr; <strong>জেট বিমান চলাচলের আদর্শ</strong></td>
          </tr>
          <tr>
            <td><strong>3. মেসোস্ফিয়ার</strong></td>
            <td><strong>50–80 km</strong></td>
            <td><strong>↓ কমে (-90°C থেকে -100°C)</strong> (<em>শীতলতম</em>)</td>
            <td>বায়ুর ঘর্ষণে <strong>উল্কাপিণ্ড পুড়ে ছাই</strong> হয়; সীমা: <em>মেসোপজ</em></td>
          </tr>
          <tr>
            <td><strong>4. থার্মোস্ফিয়ার / আয়নোস্ফিয়ার</strong></td>
            <td><strong>80–640 km</strong></td>
            <td><strong>↑ দ্রুত বাড়ে (&gt;1000°C)</strong> (Inversion)</td>
            <td>আয়নিত <strong>D, E, F, G স্তর</strong> <strong>রেডিও তরঙ্গ প্রতিফলিত</strong> করে; <strong>অরোরা</strong>; <strong>ISS (~400 km)</strong>; <em>কারম্যান লাইন (100 km)</em></td>
          </tr>
          <tr>
            <td><strong>5. এক্সোস্ফিয়ার</strong></td>
            <td><strong>&gt; 640 km</strong></td>
            <td>মহাকাশে মিশে যায়</td>
            <td>হালকা গ্যাস (<strong>H₂, He</strong>); যোগাযোগ ও আবহাওয়া <strong>কৃত্রিম উপগ্রহের</strong> কক্ষপথ</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="hand-oval-blue">
      <strong>সমমণ্ডল বনাম বিষমমণ্ডল</strong>
      <b>Homosphere (0–88 km):</b> গ্যাসের সমান মিশ্রণ (ট্রপো + স্ট্র্যাটো + মেসো)।<br />
      <b>Heterosphere (88–10,000 km):</b> আণবিক ভরের ক্রমে স্তরবিন্যাস (N₂ ও O₂ &rarr; O পরমাণু &rarr; He &rarr; H)।<br />
      <b>তাপমাত্রার নিয়ম:</b><br />
      &bull; স্বাভাবিক (Height↑ Temp↓): <strong>Troposphere, Mesosphere</strong><br />
      &bull; বিপরীত (Height↑ Temp↑): <strong>Stratosphere, Thermosphere</strong><br />
      &bull; স্থির (=): <strong>Tropopause, Stratopause, Mesopause</strong><br />
      <b>ওজোন একক:</b> <strong>Dobson Unit (DU)</strong> · <em>মন্ট্রিল প্রোটোকল (1987)</em>।
    </div>
  </div>

  [[visual:geo-atmosphere-layers]]

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">7.3 সৌর বিকিরণ, সূর্যতাপ ও পৃথিবীর হিট বাজেট</h2>
      <ul class="hand-list hand-check">
        <li><strong>সূর্যতাপ (Insolation):</strong> পৃথিবী দ্বারা গৃহীত সৌরশক্তি (~<strong>1.94–2 cal/cm²/min</strong>, <em>Solar Constant</em>)।</li>
        <li><strong>নিয়ন্ত্রক:</strong> (1) সূর্যরশ্মির পতন কোণ; (2) দিনের দৈর্ঘ্য; (3) সূর্য–পৃথিবী দূরত্ব (<strong>অনুসূর: 3 জানুয়ারি</strong>; <strong>অপসূর: 4 জুলাই</strong>); (4) বায়ুমণ্ডলের স্বচ্ছতা।</li>
        <li><mark>হিট বাজেট (100 একক):</mark> <strong>35 একক প্রতিফলিত</strong> (<strong>অ্যালবেডো</strong>: মেঘ 27 + বায়ু 6 + বরফ 2)। বাকি <strong>65 একক শোষিত</strong> (বায়ুমণ্ডল 14 + ভূ-পৃষ্ঠ 51) এবং পরে দীর্ঘ-তরঙ্গ রূপে বিকিরিত হয়ে ভারসাম্য বজায় রাখে।</li>
        <li><strong>অ্যালবেডোর ক্রম:</strong> তাজা তুষার (80–90%) &gt; ঘন মেঘ (60–80%) &gt; মরুভূমি (30–40%) &gt; বনভূমি (10–15%) &gt; গভীর সমুদ্র (5–10%)।</li>
      </ul>
    </div>
    <div>
      <h2 class="hand-sec">7.4 তাপমাত্রার বণ্টন ও বৈপরীত্য উত্তাপ</h2>
      <ul class="hand-list">
        <li><strong>বায়ুমণ্ডল উত্তপ্ত হওয়ার প্রক্রিয়া:</strong> মূলত <strong>নিচ থেকে</strong> পার্থিব বিকিরণ, পরিবহন, পরিচলন ও অ্যাডভেকশন (যেমন <em>লু</em>) দ্বারা।</li>
        <li><strong>নিয়ন্ত্রক:</strong> অক্ষাংশ, উচ্চতা (-6.5°C/km), সমুদ্র থেকে দূরত্ব (মুম্বাই সমভাবাপন্ন, দিল্লি চরমভাবাপন্ন), সমুদ্রস্রোত (উষ্ণ গালফ স্ট্রিম)।</li>
        <li><strong>সমোষ্ণ রেখা (Isotherms):</strong> সমান তাপমাত্রার স্থান সংযোগকারী রেখা; দক্ষিণ গোলার্ধে (জলভাগ বেশি) এগুলি তুলনামূলক সরল।</li>
        <li><strong>বৈপরীত্য উত্তাপ (Inversion):</strong> উচ্চতার সাথে তাপমাত্রা <em>বাড়ে</em>। শর্ত: <strong>দীর্ঘ শীতের রাত + মেঘমুক্ত পরিষ্কার আকাশ + শান্ত বায়ু</strong> (উপত্যকায় কুয়াশা ও তুষারপাত ঘটায়)।</li>
      </ul>
    </div>
  </div>

  [[visual:geo-heat-budget]]

  <h2 class="hand-sec">7.5 বায়ুমণ্ডলীয় চাপ ও ৭টি চাপ বলয়</h2>
  <div class="hand-row">
    <div>
      <ul class="hand-list hand-arrow">
        <li><strong>প্রমাণ সমুদ্রপৃষ্ঠীয় চাপ:</strong> <strong>1013.25 mb</strong> (76 cm পারদ), পরিমাপক যন্ত্র <strong>ব্যারোমিটার</strong>; ব্যারোমিটারের হঠাৎ পতন <strong>ঝড় বা ঘূর্ণিঝড়ের</strong> সংকেত।</li>
        <li><strong>নিরক্ষীয় নিম্নচাপ (0°–5° N/S — তাপীয়):</strong> তীব্র উষ্ণতায় বায়ু ওপরে ওঠে; শান্ত অঞ্চল = <strong>ডোলড্রামস / ITCZ</strong>।</li>
        <li><strong>উপক্রান্তীয় উচ্চচাপ (30°–35° N/S — গতীয়):</strong> বায়ু নেমে আসে &rarr; শুষ্ক শান্ত অঞ্চল (<strong>অশ্ব অক্ষাংশ / Horse Latitudes</strong>); বিশ্বের প্রধান মরুভূমি (সাহারা, থর, আটাকামা) এখানেই অবস্থিত।</li>
        <li><strong>উপমেরু নিম্নচাপ (60°–65° N/S — গতীয়):</strong> উষ্ণ পশ্চিমা ও শীতল মেরু পূবালি বায়ুর সংঘর্ষ ও পৃথিবীর আবর্তনের ফলে সৃষ্ট।</li>
        <li><strong>মেরু উচ্চচাপ (90° N/S — তাপীয়):</strong> চরম শীতে ঘন বায়ু নিচে নামে।</li>
      </ul>
    </div>
    <div class="hand-sticky">
      <span class="hand-sticky-title">তাপীয় বনাম গতীয় বলয়!</span>
      <strong>তাপীয় (Thermal):</strong><br />
      &bull; নিরক্ষীয় নিম্নচাপ (0°)<br />
      &bull; মেরু উচ্চচাপ (90° N ও S)<br /><br />
      <strong>গতীয় (Dynamic):</strong><br />
      &bull; উপক্রান্তীয় উচ্চচাপ (30°–35°)<br />
      &bull; উপমেরু নিম্নচাপ (60°–65°)
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">7.6 বায়ু সঞ্চালন ও 7.7 নিয়ত বায়ুপ্রবাহ</h2>
      <ul class="hand-list">
        <li><strong>কোরিওলিস বল ও ফেরেলের সূত্র:</strong> পৃথিবীর আবর্তনের ফলে বায়ু <strong>উত্তর গোলার্ধে ডানদিকে</strong> এবং <strong>দক্ষিণ গোলার্ধে বামদিকে</strong> বেঁকে যায়। নিরক্ষরেখায় <strong>শূন্য</strong> ও মেরুতে <strong>সর্বাধিক</strong>।</li>
        <li><strong>ত্রি-কোষীয় সঞ্চালন:</strong> <strong>Hadley Cell</strong> (0°–30°), <strong>Ferrel Cell</strong> (30°–60°), <strong>Polar Cell</strong> (60°–90°)।</li>
        <li><strong>1. আয়ন বায়ু (30° &rarr; 0°):</strong> NE ও SE Trade Winds; মহাদেশের পূর্ব উপকূলে বৃষ্টি ঘটায়।</li>
        <li><strong>2. পশ্চিমা বায়ু (30° &rarr; 60°):</strong> দক্ষিণ গোলার্ধে বাধাহীন সমুদ্রে <mark>গর্জনশীল চল্লিশা (40°S)</mark>, <mark class="hand-blue">ক্রুদ্ধ পঞ্চাশা (50°S)</mark>, <mark class="hand-pink">তীক্ষ্ণ ষাটা (60°S)</mark>।</li>
        <li><strong>3. মেরু পূবালি বায়ু (90° &rarr; 60°):</strong> অতি শীতল ও শুষ্ক বায়ু।</li>
      </ul>
    </div>
    <div>
      <h2 class="hand-sec">7.8 মৌসুমি, দৈনিক ও স্থানীয় বায়ু</h2>
      <ul class="hand-list hand-check">
        <li><strong>মৌসুমি বায়ু:</strong> ঋতুভেদে দিকের সম্পূর্ণ পরিবর্তন (দক্ষিণ ও দক্ষিণ-পূর্ব এশিয়া)।</li>
        <li><strong>দৈনিক বায়ু:</strong> <strong>সমুদ্রবায়ু</strong> (দিনে সমুদ্র &rarr; স্থল), <strong>স্থলবায়ু</strong> (রাতে স্থল &rarr; সমুদ্র); <strong>উপত্যকা / Anabatic</strong> ও <strong>পার্বত্য / Katabatic</strong> বায়ু।</li>
        <li><strong>উষ্ণ স্থানীয় বায়ু:</strong> <strong>Chinook</strong> (রকি, &ldquo;তুষার ভক্ষক&rdquo;), <strong>Foehn</strong> (আল্পস), <strong>Harmattan</strong> (পশ্চিম আফ্রিকা, &ldquo;ডাক্তার বায়ু&rdquo;), <strong>Sirocco</strong> (ইতালি, &ldquo;রক্ত বৃষ্টি&rdquo;), <strong>Khamsin</strong> (মিশর), <strong>Loo</strong> (উত্তর ভারত), <strong>কালবৈশাখী</strong> (বাংলা/আসাম), <strong>Brickfielder</strong> (অস্ট্রেলিয়া), <strong>Santa Ana</strong> (ক্যালিফোর্নিয়া)।</li>
        <li><strong>শীতল স্থানীয় বায়ু:</strong> <strong>Mistral</strong> (ফ্রান্স), <strong>Bora</strong> (আড্রিয়াটিক উপকূল), <strong>Blizzard / Buran</strong> (উত্তর আমেরিকা / সাইবেরিয়া), <strong>Pampero</strong> (আর্জেন্টিনা)।</li>
      </ul>
    </div>
  </div>

  [[visual:geo-pressure-winds-map]]

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">7.9 জেট স্ট্রিম</h2>
      <ul class="hand-list">
        <li><strong>প্রকৃতি:</strong> ট্রপোপজের কাছে (9–14 km) পশ্চিম থেকে পূর্বে প্রবাহিত দ্রুতগতির সংকীর্ণ বায়ুপ্রবাহ (~150–400 km/h); আঁকাবাঁকা তরঙ্গকে <strong>Rossby Waves</strong> বলে।</li>
        <li><strong>Sub-Tropical Westerly Jet (STJ):</strong> শীতে হিমালয়ের দক্ষিণে প্রবাহিত হয়ে ভূমধ্যসাগর থেকে <strong>পশ্চিমী ঝঞ্ঝা (Western Disturbances)</strong> ভারতে এনে রবি শস্যের (গম) জন্য বৃষ্টি ঘটায়।</li>
        <li><strong>Tropical Easterly Jet (TEJ) ও Somali Jet:</strong> গ্রীষ্মে তিব্বত মালভূমির উত্তাপে পূর্ব থেকে পশ্চিমে প্রবাহিত হয়ে <strong>দক্ষিণ-পশ্চিম মৌসুমি বায়ুকে</strong> শক্তিশালী করে।</li>
      </ul>
    </div>
    <div>
      <h2 class="hand-sec">7.10 আর্দ্রতা ও 7.11 ঘনীভবনের রূপ</h2>
      <ul class="hand-list hand-arrow">
        <li><strong>পরম আর্দ্রতা (Absolute):</strong> একক আয়তনে জলীয় বাষ্পের ভর (g/m³)।</li>
        <li><strong>বিশিষ্ট আর্দ্রতা (Specific):</strong> একক ভরের বায়ুতে জলীয় বাষ্প (g/kg)।</li>
        <li><mark>আপেক্ষিক আর্দ্রতা (RH):</mark> তাপমাত্রার সাথে <strong>ব্যস্তানুপাতিক</strong>; পরিমাপক যন্ত্র <strong>হাইগ্রোমিটার</strong>। 100% RH = <strong>শিশিরাঙ্ক (Dew Point)</strong>।</li>
        <li><strong>রূপ:</strong> <strong>শিশির (Dew)</strong> (&gt;0°C), <strong>তুহিন (Frost)</strong> (&le;0°C), <strong>কুয়াশা (Fog)</strong> (দৃশ্যমানতা <strong>&lt; 1 km</strong>), <strong>কুহেলি (Mist)</strong> (1–2 km), <strong>ধোঁয়াশা (Smog)</strong> (লন্ডন = ধোঁয়া + SO₂; আলোক-রাসায়নিক = NOₓ + VOCs + সূর্যালোক)।</li>
      </ul>
    </div>
  </div>

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">7.12 মেঘ (10 WMO ধরন) ও 7.13 বৃষ্টিপাতের প্রকার</h2>
      <ul class="hand-list">
        <li><strong>উচ্চ মেঘ (&gt;6 km):</strong> <strong>Cirrus</strong>, <strong>Cirrocumulus</strong>, <strong>Cirrostratus</strong> (সূর্য/চন্দ্রের চারদিকে <strong>বলয় / Halo</strong> তৈরি করে)।</li>
        <li><strong>মধ্যম মেঘ (2–6 km):</strong> <strong>Altocumulus</strong>, <strong>Altostratus</strong>।</li>
        <li><strong>নিম্ন মেঘ (0–2 km):</strong> <strong>Stratus</strong>, <strong>Stratocumulus</strong>, <mark class="hand-pink">Nimbostratus</mark> (কালো ঘন মেঘ, <strong>একটানা স্থায়ী বৃষ্টি</strong>)।</li>
        <li><strong>উল্লম্ব মেঘ:</strong> <strong>Cumulus</strong> ও <mark>Cumulonimbus</mark> (<strong>বজ্রঝড়, শিলাবৃষ্টি ও টর্নেডো</strong>)।</li>
        <li><strong>বৃষ্টিপাত (Isohyets = সমবর্ষণ রেখা):</strong> (1) <strong>পরিচলন</strong> (নিরক্ষীয় &lsquo;৪টার বৃষ্টি&rsquo;); (2) <strong>শৈলোৎক্ষেপ</strong> (প্রতিবাত ঢালে প্রবল বৃষ্টি, অনুবাত ঢাল <em>বৃষ্টিচ্ছায় অঞ্চল</em> — যেমন পশ্চিমঘাট ও মৌসিনরাম); (3) <strong>ঘূর্ণিঝড়/সীমান্ত</strong> বৃষ্টি।</li>
      </ul>
    </div>
    <div class="hand-oval-green">
      <strong>মেঘের উপসর্গ চেনার সহজ উপায়</strong>
      <b>Cirro-</b> = উচ্চ (&gt;6 km, বরফ)<br />
      <b>Alto-</b> = মধ্যম (2–6 km)<br />
      <b>Strato-</b> = স্তরীভূত<br />
      <b>Cumulo-</b> = স্তূপাকার / পেঁজা তুলো<br />
      <b>Nimbo- / -nimbus</b> = বৃষ্টিদায়ী!
    </div>
  </div>

  [[visual:geo-clouds-rainfall]]

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">7.14 বায়ুপুঞ্জ ও আবহাওয়া সীমান্ত (Fronts)</h2>
      <ul class="hand-list hand-check">
        <li><strong>বায়ুপুঞ্জ (Air Mass):</strong> সমতাপীয় ও সমআর্দ্র বিশাল বায়ুস্তর (<em>cP</em>, <em>mT</em> ইত্যাদি)।</li>
        <li><strong>সীমান্ত (Front):</strong> দুই বিপরীত ধর্মী বায়ুপুঞ্জের ঢালু সংযোগস্থল (<strong>35°–65° অক্ষাংশে</strong> বেশি সক্রিয়)।</li>
        <li><strong>৪টি ধরন:</strong> (1) <strong>উষ্ণ সীমান্ত</strong> (স্থায়ী মৃদু বৃষ্টি); (2) <strong>শীতল সীমান্ত</strong> (Cb মেঘ, ঝড়ো বৃষ্টি ও তাপমাত্রা দ্রুত পতন); (3) <strong>স্থির সীমান্ত</strong>; (4) <strong>অন্তর্ধৃত সীমান্ত (Occluded)</strong>।</li>
      </ul>
    </div>
    <div>
      <h2 class="hand-sec">7.15 ক্রান্তীয় বনাম নাতিশীতোষ্ণ ঘূর্ণিঝড়</h2>
      <table class="hand-table">
        <thead>
          <tr>
            <th>বৈশিষ্ট্য</th>
            <th>ক্রান্তীয় ঘূর্ণিঝড়</th>
            <th>নাতিশীতোষ্ণ ঘূর্ণিঝড়</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><strong>অক্ষাংশ ও উৎস</strong></td><td><strong>5°–25°</strong>; উষ্ণ সমুদ্র (<strong>&gt;27°C</strong>)</td><td><strong>35°–65°</strong>; স্থল বা জল (মেরু সীমান্ত)</td></tr>
          <tr><td><strong>শক্তি ও সীমান্ত</strong></td><td>লীনতাপ; সীমান্ত <strong>নেই</strong></td><td>বায়ুপুঞ্জের সংঘর্ষ; উষ্ণ ও শীতল সীমান্ত <strong>আছে</strong></td></tr>
          <tr><td><strong>গঠন</strong></td><td>শান্ত <strong>চক্ষু (Eye)</strong> + দেয়াল</td><td>চক্ষু নেই; উপবৃত্তাকার</td></tr>
          <tr><td><strong>গতির দিক</strong></td><td><strong>পূর্ব &rarr; পশ্চিম</strong> (আয়ন বায়ু)</td><td><strong>পশ্চিম &rarr; পূর্ব</strong> (পশ্চিমা বায়ু)</td></tr>
          <tr><td><strong>স্থলভাগে</strong></td><td>দ্রুত দুর্বল হয়</td><td>দীর্ঘ দূরত্ব অতিক্রম করে</td></tr>
        </tbody>
      </table>
    </div>
  </div>

  [[visual:geo-fronts-cyclones]]

  <div class="hand-row">
    <div>
      <h2 class="hand-sec">7.16 আঞ্চলিক নাম ও জীবনচক্র</h2>
      <ul class="hand-list hand-arrow">
        <li><strong>আঞ্চলিক নাম:</strong> <strong>হারিকেন</strong> (আটলান্টিক, ক্যারিবিয়ান) &middot; <strong>টাইফুন</strong> (পশ্চিম প্রশান্ত/চীন সাগর) &middot; <strong>সাইক্লোন</strong> (ভারত মহাসাগর) &middot; <strong>উইলি-উইলি</strong> (উ.প. অস্ট্রেলিয়া) &middot; <strong>বাগুইও</strong> (ফিলিপাইন) &middot; <strong>তাইফু</strong> (জাপান)।</li>
        <li><strong>নিরক্ষরেখায় (0°–5°) ঘূর্ণিঝড় হয় না কেন?</strong> <strong>কোরিওলিস বল শূন্য</strong> থাকায় বায়ু ঘুরতে পারে না!</li>
        <li><strong>জীবনচক্র (Bjerknes তত্ত্ব):</strong> স্থির সীমান্ত &rarr; প্রাথমিক তরঙ্গ &rarr; পরিণত পর্যায় &rarr; অন্তর্ধৃতি (Occlusion) &rarr; বিলুপ্তি।</li>
      </ul>
    </div>
    <div>
      <h2 class="hand-sec">7.17 টর্নেডো ও 7.18 প্রতিচক্রবাত</h2>
      <ul class="hand-list">
        <li><strong>টর্নেডো:</strong> ক্ষুদ্রতম (~50–500 m) কিন্তু <strong>সর্বাধিক বিধ্বংসী</strong> ঘূর্ণি; <strong>Cumulonimbus</strong> মেঘ থেকে নামে; বেগ <strong>300–500 km/h</strong>; পরিমাপক: <strong>Enhanced Fujita (EF0–EF5)</strong> স্কেল (USA: <em>Tornado Alley</em>)।</li>
        <li><strong>প্রতিচক্রবাত (Anticyclone):</strong> উচ্চচাপ কেন্দ্রে বায়ু <strong>নিচে নামে</strong> &rarr; <strong>পরিষ্কার, শান্ত ও শুষ্ক আবহাওয়া</strong>।</li>
        <li><mark>ঘূর্ণনের নিয়ম:</mark> <strong>উত্তর গোলার্ধে:</strong> ঘূর্ণিঝড় = <strong>ঘড়ির কাঁটার বিপরীত</strong> (নিম্নচাপ), প্রতিচক্রবাত = <strong>ঘড়ির কাঁটার দিকে</strong> (উচ্চচাপ)। <strong>দক্ষিণ গোলার্ধে</strong> ঠিক উল্টো!</li>
      </ul>
    </div>
  </div>

  [[visual:geo-cyclone-names-map]]
</div>`,
  keyTakeaways: [
    "শুষ্ক বায়ুর গঠন (%): নাইট্রোজেন (78.084%) > অক্সিজেন (20.946%) > আর্গন (0.934%) > CO₂ (~0.042%) > Ne > He > CH₄ > Kr > H₂ > Xe > O₃। পরীক্ষার ফাঁদ: আর্গন ৩য় বৃহত্তম গ্যাস।",
    "বায়ুমণ্ডলের ৫টি স্তর: ট্রপোস্ফিয়ার (0–13 km; আবহাওয়া, -6.5°C/km) → স্ট্র্যাটোস্ফিয়ার (13–50 km; ওজোন, জেট বিমান) → মেসোস্ফিয়ার (50–80 km; শীতলতম -90°C, উল্কা পোড়ে) → থার্মোস্ফিয়ার/আয়নোস্ফিয়ার (80–640 km; রেডিও, অরোরা, ISS) → এক্সোস্ফিয়ার (>640 km)।",
    "সমমণ্ডল (0–88 km; সমান মিশ্রণ) বনাম বিষমমণ্ডল (88–10,000 km; N₂/O₂ → O → He → H)। স্বাভাবিক তাপ হ্রাস: ট্রপো ও মেসো; বিপরীত বৃদ্ধি (Inversion): স্ট্র্যাটো ও থার্মো; স্থির: ট্রপোপজ, স্ট্র্যাটোপজ ও মেসোপজ।",
    "হিট বাজেট (100 সৌর একক): 35 একক প্রতিফলিত (অ্যালবেডো: মেঘ 27 + বায়ু 6 + বরফ 2); 65 একক শোষিত (বায়ুমণ্ডল 14 + ভূ-পৃষ্ঠ 51) ও পরে বিকিরিত হয়ে ভারসাম্য বজায় থাকে।",
    "উত্তর গোলার্ধে ঘূর্ণনের নিয়ম: ঘূর্ণিঝড় = ঘড়ির কাঁটার বিপরীত (নিম্নচাপ), প্রতিচক্রবাত = ঘড়ির কাঁটার দিকে (উচ্চচাপ)। নিরক্ষরেখায় কোরিওলিস বল শূন্য হওয়ায় সেখানে ঘূর্ণিঝড় হয় না।",
  ],
  quiz: [
    {
      question: "আয়তনের শতাংশ অনুসারে শুষ্ক বায়ুর প্রথম চারটি গ্যাসকে বড় থেকে ছোট ক্রমে সাজান:",
      options: [
        "নাইট্রোজেন > অক্সিজেন > কার্বন ডাই অক্সাইড > আর্গন",
        "নাইট্রোজেন > অক্সিজেন > আর্গন > কার্বন ডাই অক্সাইড",
        "নাইট্রোজেন > আর্গন > অক্সিজেন > কার্বন ডাই অক্সাইড",
        "অক্সিজেন > নাইট্রোজেন > আর্গন > কার্বন ডাই অক্সাইড",
      ],
      correctIndex: 1,
      explanation: "শুষ্ক বায়ুতে নাইট্রোজেন 78.084%, অক্সিজেন 20.946%, আর্গন 0.934% এবং CO₂ প্রায় 0.042%। আর্গন তৃতীয় বৃহত্তম গ্যাস।",
    },
    {
      question: "CO₂ ও জলীয় বাষ্পের প্রাকৃতিক গ্রিনহাউস প্রভাব না থাকলে পৃথিবীর গড় পৃষ্ঠ-তাপমাত্রা কত হতো?",
      options: ["+5°C", "-18°C", "0°C", "-40°C"],
      correctIndex: 1,
      explanation: "গ্রিনহাউস প্রভাব নির্গত দীর্ঘ-তরঙ্গ বিকিরণ আটকে রেখে গড় তাপমাত্রা +15°C রাখে; এটি না থাকলে তা -18°C হতো।",
    },
    {
      question: "কোন স্তরে তাপমাত্রা সর্বনিম্ন (-90°C থেকে -100°C) হয় এবং বেশিরভাগ উল্কাপিণ্ড পুড়ে ছাই হয়?",
      options: ["স্ট্র্যাটোস্ফিয়ার", "ট্রপোস্ফিয়ার", "মেসোস্ফিয়ার", "থার্মোস্ফিয়ার"],
      correctIndex: 2,
      explanation: "মেসোস্ফিয়ারে (50–80 km) তাপমাত্রা মেসোপজে সর্বনিম্ন হয় এবং বায়ুর ঘর্ষণে উল্কাপিণ্ড পুড়ে যায়।",
    },
    {
      question: "স্ট্র্যাটোস্ফিয়ারে (13–50 km) উচ্চতা বাড়ার সাথে তাপমাত্রা বৃদ্ধি পায় কেন?",
      options: [
        "সুপারসনিক জেটের ঘর্ষণের ফলে",
        "ওজোন স্তর সূর্যের UV রশ্মি শোষণ করে বলে",
        "রেডিও তরঙ্গ প্রতিফলিত হয় বলে",
        "কিউমুলোনিম্বাস মেঘের লীনতাপের কারণে",
      ],
      correctIndex: 1,
      explanation: "15–35 km উচ্চতায় অবস্থিত ওজোন (O₃) স্তর সূর্যের অতিবেগুনি (UV) রশ্মি শোষণ করে বলে তাপমাত্রা বৃদ্ধি পায়।",
    },
    {
      question: "ট্রপোপজ সম্পর্কে কোন তথ্যটি সঠিক?",
      options: [
        "মেরুতে (~18 km) বেশি উঁচু, নিরক্ষরেখায় (~8 km) কম",
        "নিরক্ষরেখায় (~18 km) বেশি উঁচু, মেরুতে (~8 km) কম",
        "এখানে অরোরা দেখা যায়",
        "সর্বত্র এর উচ্চতা 50 km",
      ],
      correctIndex: 1,
      explanation: "নিরক্ষরেখায় প্রবল পরিচলনের কারণে ট্রপোস্ফিয়ার ~16–18 km পর্যন্ত ওঠে, কিন্তু মেরুতে ঠান্ডা ঘন বায়ু ~8 km-এ সীমাবদ্ধ।",
    },
    {
      question: "পৃথিবীর হিট বাজেটে (100 সৌর একক) অ্যালবেডো হিসাবে কত একক সরাসরি প্রতিফলিত হয়?",
      options: ["14 একক", "35 একক", "51 একক", "65 একক"],
      correctIndex: 1,
      explanation: "মেঘ (27) + বায়ু বিচ্ছুরণ (6) + বরফ/তুষার (2) = মোট 35 একক সরাসরি মহাকাশে প্রতিফলিত হয়।",
    },
    {
      question: "কোন পৃষ্ঠের অ্যালবেডো (প্রতিফলন ক্ষমতা) সর্বাধিক?",
      options: ["গভীর সমুদ্র", "ঘন নিরক্ষীয় বন", "তাজা তুষার", "মরুভূমির বালি"],
      correctIndex: 2,
      explanation: "তাজা তুষার 80–90% সৌররশ্মি প্রতিফলিত করে, যা অন্য সব পৃষ্ঠের তুলনায় অনেক বেশি।",
    },
    {
      question: "কোন দুটি চাপ বলয় তাপীয় (Thermal) কারণে সৃষ্টি হয়?",
      options: [
        "উপক্রান্তীয় উচ্চচাপ ও উপমেরু নিম্নচাপ",
        "নিরক্ষীয় নিম্নচাপ ও মেরু উচ্চচাপ",
        "নিরক্ষীয় নিম্নচাপ ও উপক্রান্তীয় উচ্চচাপ",
        "উপমেরু নিম্নচাপ ও মেরু উচ্চচাপ",
      ],
      correctIndex: 1,
      explanation: "নিরক্ষীয় নিম্নচাপ (তীব্র উষ্ণতা) এবং মেরু উচ্চচাপ (চরম শীতলতা) তাপীয় কারণে তৈরি।",
    },
    {
      question: "দক্ষিণ গোলার্ধে 40°S–60°S অঞ্চলে ‘গর্জনশীল চল্লিশা’, ‘ক্রুদ্ধ পঞ্চাশা’ ও ‘তীক্ষ্ণ ষাটা’ কোন বায়ুর নাম?",
      options: ["দক্ষিণ-পূর্ব আয়ন বায়ু", "মেরু পূবালি বায়ু", "পশ্চিমা বায়ু (Westerlies)", "জেট স্ট্রিম"],
      correctIndex: 2,
      explanation: "স্থলভাগ কম থাকায় দক্ষিণ গোলার্ধে পশ্চিমা বায়ু অত্যন্ত প্রবল বেগে প্রবাহিত হয়।",
    },
    {
      question: "কোন স্থানীয় বায়ুর প্রকৃতি ও অঞ্চল সঠিক?",
      options: [
        "মিস্ট্রাল — রকির উষ্ণ বায়ু",
        "চিনুক — রকির পূর্ব ঢালে উষ্ণ ‘তুষার ভক্ষক’ বায়ু",
        "হারমাট্টান — সাইবেরিয়ার শীতল বায়ু",
        "ফোন — আড্রিয়াটিক উপকূলের শীতল বায়ু",
      ],
      correctIndex: 1,
      explanation: "চিনুক রকি পর্বতের পূর্ব ঢালে প্রবাহিত উষ্ণ শুষ্ক বায়ু। মিস্ট্রাল ও বোরা শীতল; হারমাট্টান ও ফোন উষ্ণ।",
    },
    {
      question: "শীতকালে ভূমধ্যসাগরীয় পশ্চিমী ঝঞ্ঝাকে উত্তর-পশ্চিম ভারতে কোন জেট স্ট্রিম নিয়ে আসে?",
      options: [
        "Tropical Easterly Jet (TEJ)",
        "Sub-Tropical Westerly Jet (STJ)",
        "Somali Jet",
        "Polar Night Jet",
      ],
      correctIndex: 1,
      explanation: "শীতে STJ-এর দক্ষিণ শাখা হিমালয়ের দক্ষিণ দিক দিয়ে প্রবাহিত হয়ে পশ্চিমী ঝঞ্ঝা ভারতে আনে।",
    },
    {
      question: "কোন মেঘ একটানা স্থায়ী বৃষ্টি দেয় এবং কোন মেঘ সূর্য/চন্দ্রের চারদিকে বলয় (Halo) তৈরি করে?",
      options: [
        "কিউমুলাস ও স্ট্র্যাটোকিউমুলাস",
        "নিম্বোস্ট্র্যাটাস ও সিরোস্ট্র্যাটাস",
        "সিরাস ও অল্টোকিউমুলাস",
        "স্ট্র্যাটাস ও কিউমুলোনিম্বাস",
      ],
      correctIndex: 1,
      explanation: "নিম্বোস্ট্র্যাটাস ঘন বৃষ্টিদায়ী নিম্ন মেঘ, আর সিরোস্ট্র্যাটাস বরফকণার পাতলা চাদর যা হ্যালো তৈরি করে।",
    },
    {
      question: "নিরক্ষরেখার (0°–5°) ঠিক উপরে কখনোই ক্রান্তীয় ঘূর্ণিঝড় সৃষ্টি হয় না কেন?",
      options: [
        "সমুদ্রের তাপমাত্রা 27°C-এর কম বলে",
        "কোরিওলিস বল শূন্য হওয়ায় ঘূর্ণন তৈরি হয় না",
        "সেখানে সবসময় প্রতিচক্রবাত থাকে",
        "মেরু সীমান্ত বাধা দেয় বলে",
      ],
      correctIndex: 1,
      explanation: "নিরক্ষরেখায় কোরিওলিস বল শূন্য থাকায় বায়ু সোজা নিম্নচাপ কেন্দ্রে ঢুকে পড়ে, ঘুরপাক খায় না।",
    },
    {
      question: "কোন অঞ্চলের ঘূর্ণিঝড়ের নামটি সঠিক?",
      options: [
        "টাইফুন — উত্তর-পশ্চিম অস্ট্রেলিয়া",
        "উইলি-উইলি — চীন সাগর",
        "হারিকেন — উত্তর আটলান্টিক ও ক্যারিবিয়ান সাগর",
        "বাগুইও — বঙ্গোপসাগর",
      ],
      correctIndex: 2,
      explanation: "হারিকেন (আটলান্টিক/ক্যারিবিয়ান), টাইফুন (চীন সাগর), সাইক্লোন (ভারত মহাসাগর), উইলি-উইলি (অস্ট্রেলিয়া), বাগুইও (ফিলিপাইন)।",
    },
    {
      question: "উত্তর গোলার্ধে একটি প্রতিচক্রবাতের (Anticyclone) কেন্দ্রে বায়ুর প্রবাহ ও গতি কেমন?",
      options: [
        "নিম্নচাপ, ঊর্ধ্বমুখী ও ঘড়ির কাঁটার বিপরীত",
        "উচ্চচাপ, নিম্নমুখী (subsiding) ও ঘড়ির কাঁটার দিকে",
        "নিম্নচাপ, ঊর্ধ্বমুখী ও ঘড়ির কাঁটার দিকে",
        "উচ্চচাপ, নিম্নমুখী ও ঘড়ির কাঁটার বিপরীত",
      ],
      correctIndex: 1,
      explanation: "উত্তর গোলার্ধে প্রতিচক্রবাতে উচ্চচাপ কেন্দ্র থেকে বায়ু নিচে নেমে ঘড়ির কাঁটার দিকে ছড়িয়ে পড়ে এবং পরিষ্কার আবহাওয়া তৈরি করে।",
    },
  ],
};

async function main() {
  const pool = new pg.Pool(buildPoolConfig(readEnvDatabaseUrl()));
  try {
    const res = await pool.query(
      "SELECT content_html FROM learning_chapters WHERE id = 'ch-physgeo-07'"
    );
    if (!res.rows[0]) throw new Error("ch-physgeo-07 not found in DB");

    let html = res.rows[0].content_html;
    const oldBox = `<div class="hand-oval-blue">
      <strong>Homosphere vs. Heterosphere</strong>
      <b>Homosphere (0–80 km):</b> Gases uniformly mixed (Troposphere + Stratosphere + Mesosphere).<br />
      <b>Heterosphere (&gt;80 km):</b> Gases stratify by molecular weight (N₂ &rarr; O &rarr; He &rarr; H).<br />
      <b>Ozone unit:</b> <strong>Dobson Unit (DU)</strong>; protected by <em>Montreal Protocol (1987)</em> banning CFCs.
    </div>`;

    const newBox = `<div class="hand-oval-blue">
      <strong>Homosphere vs. Heterosphere &amp; Temp Rule</strong>
      <b>Homosphere (0–88 km):</b> Uniform gas composition (Troposphere + Stratosphere + Mesosphere).<br />
      <b>Heterosphere (88–10,000 km):</b> Non-uniform; layered by molecular mass (<strong>N₂ &amp; O₂ &rarr; O atoms &rarr; He &rarr; H</strong>; Ionosphere + Exosphere).<br />
      <b>Normal (Height&uarr;, Temp&darr;):</b> Troposphere, Mesosphere.<br />
      <b>Inversion (Height&uarr;, Temp&uarr;):</b> Stratosphere, Thermosphere.<br />
      <b>Constant (=):</b> Tropopause, Stratopause, Mesopause.<br />
      <b>Ozone unit:</b> <strong>Dobson Unit (DU)</strong> · <em>Montreal Protocol (1987)</em>.
    </div>`;

    if (html.includes("Homosphere (0–80 km)")) {
      html = html.replace(oldBox, newBox);
      console.log("Updated EN Section 7.2 Homosphere/Heterosphere + Temp Rule box.");
    } else if (html.includes("88–10,000 km")) {
      console.log("EN Section 7.2 already has 88–10,000 km details.");
    } else {
      console.warn("Could not exact-match oldBox; leaving EN html untouched.");
    }

    await pool.query(
      `UPDATE learning_chapters
          SET content_html = $1,
              bn_content = $2::jsonb,
              updated_at = NOW()
        WHERE id = 'ch-physgeo-07'`,
      [html, JSON.stringify(BN_CONTENT)]
    );
    console.log("Saved EN 7.2 update + full Bengali bn_content for ch-physgeo-07!");
  } finally {
    await pool.end();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
